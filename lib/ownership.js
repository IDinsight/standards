import claudeHooks from '../templates/claude/settings-hooks.json' with { type: 'json' };
import codexHooks from '../templates/codex/.codex/hooks.json' with { type: 'json' };

export const MARKER = '<!-- standards:framework-owned -->';
export const END = '<!-- standards:end -->';
export const CLIENT_PATHS = { codex: '.agents/skills', claude: '.claude/skills' };
export const TRACKED_CREATED_PATHS = new Set([
  '.agents', '.agents/skills', '.claude', '.claude/skills', '.claude/settings.json', '.codex', '.codex/hooks.json',
]);
export const HOOK_FILES = { claude: '.claude/settings.json', codex: '.codex/hooks.json' };
export const HOOK_TEMPLATES = { [HOOK_FILES.claude]: claudeHooks, [HOOK_FILES.codex]: codexHooks };

// Commands shipped in 0.4 and 0.5, before the PreToolUse hooks were retired.
const LEGACY_PRE_TOOL_USE = {
  [HOOK_FILES.claude]: 'node "${CLAUDE_PROJECT_DIR}/.standards/bin/hook.mjs" pre-tool-use',
  [HOOK_FILES.codex]: 'd="$PWD"; while [ ! -f "$d/.standards/bin/hook.mjs" ] && [ "$d" != / ]; do d=$(dirname "$d"); done; node "$d/.standards/bin/hook.mjs" pre-tool-use',
};

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export function jsonObject(text, relative) {
  let value;
  try { value = JSON.parse(text); } catch (error) {
    throw new Error(`Invalid JSON in ${relative}: ${error.message}`, { cause: error });
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`Expected JSON object in ${relative}`);
  }
  return value;
}

export function validateManifest(text) {
  const manifest = jsonObject(text, '.standards/INSTALLATION.json');
  const settings = manifest.managedClientSettings;
  const entry = settings?.['.claude/settings.json'];
  const owned = entry?.skillOverrides;
  if (manifest.framework !== 'S.T.A.N.D.A.R.D.S.'
      || !settings || typeof settings !== 'object' || Array.isArray(settings)
      || !entry || typeof entry !== 'object' || Array.isArray(entry)
      || !owned || typeof owned !== 'object' || Array.isArray(owned)) {
    throw new Error('Invalid .standards/INSTALLATION.json');
  }
  for (const [role, value] of Object.entries(owned)) {
    if (!role || value !== 'user-invocable-only') {
      throw new Error(`Invalid owned Claude setting: ${role}`);
    }
  }
  const hookFiles = new Set(Object.values(HOOK_FILES));
  if (manifest.hooks !== undefined && (!Array.isArray(manifest.hooks)
      || manifest.hooks.some((item) => !hookFiles.has(item)) || new Set(manifest.hooks).size !== manifest.hooks.length)) {
    throw new Error('Invalid hooks in .standards/INSTALLATION.json');
  }
  if (manifest.createdPaths !== undefined) {
    if (!Array.isArray(manifest.createdPaths)
        || manifest.createdPaths.some((item) => !TRACKED_CREATED_PATHS.has(item))
        || new Set(manifest.createdPaths).size !== manifest.createdPaths.length) {
      throw new Error('Invalid createdPaths in .standards/INSTALLATION.json');
    }
  }
  return manifest;
}

export function blockRange(text, relative) {
  const starts = [...text.matchAll(/<!-- standards:start -->/g)];
  const ends = [...text.matchAll(/<!-- standards:end -->/g)];
  if (starts.length !== ends.length || starts.length > 1
      || (starts.length === 1 && starts[0].index > ends[0].index)) {
    throw new Error(`Invalid STANDARDS block in ${relative}`);
  }
  return starts.length === 0 ? null : { start: starts[0].index, end: ends[0].index + END.length };
}

function isStandardsHandler(handler, relative, event) {
  if (!isObject(handler) || handler.type !== 'command' || typeof handler.command !== 'string') return false;
  if (event === 'PreToolUse' && handler.command === LEGACY_PRE_TOOL_USE[relative]) return true;
  const events = HOOK_TEMPLATES[relative]?.hooks;
  return events && Object.hasOwn(events, event)
    && events[event].some((group) => group.hooks.some((owned) => owned.command === handler.command));
}

// Remove every STANDARDS hook handler from a Claude settings or Codex hooks
// object, dropping groups and events left empty. Other hooks are kept as they
// are. Returns the original object when it had no STANDARDS handlers.
export function withoutStandardsHooks(config, relative) {
  if (config.hooks === undefined) return { config, found: false, removed: {} };
  if (!isObject(config.hooks)) throw new Error(`Invalid hooks in ${relative}`);
  const hooks = { ...config.hooks };
  const removed = {};
  for (const [event, groups] of Object.entries(config.hooks)) {
    if (!Array.isArray(groups)) throw new Error(`Invalid hooks.${event} in ${relative}`);
    const kept = [];
    const ownedGroups = [];
    for (const group of groups) {
      if (!isObject(group) || !Array.isArray(group.hooks)) {
        kept.push(group);
        continue;
      }
      const owned = [];
      const other = [];
      for (const handler of group.hooks) {
        if (isStandardsHandler(handler, relative, event)) owned.push(handler);
        else other.push(handler);
      }
      if (!owned.length) {
        kept.push(group);
        continue;
      }
      ownedGroups.push({ ...group, hooks: owned });
      if (other.length) kept.push({ ...group, hooks: other });
    }
    if (ownedGroups.length) removed[event] = ownedGroups;
    if (kept.length) hooks[event] = kept;
    else if (groups.length) delete hooks[event];
  }
  if (!Object.keys(removed).length) return { config, found: false, removed };
  const next = { ...config, hooks };
  if (Object.keys(hooks).length === 0) delete next.hooks;
  return { config: next, found: true, removed };
}

// Add the STANDARDS hook groups from a template after any existing groups.
export function withStandardsHooks(config, template) {
  const hooks = { ...(config.hooks ?? {}) };
  for (const [event, groups] of Object.entries(template.hooks)) hooks[event] = [...(hooks[event] ?? []), ...groups];
  return { ...config, hooks };
}
