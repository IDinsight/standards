// Parsing for `.standards/STATE.md` and `.standards/MODE.md`. The installer
// imports the basic validators from here too, so installs, upgrades, and
// `check` read these files the same way.
import { DOCUMENTATION_PHASES, FULL_DELIVERABLE_PHASES, requiredCompletionPhases } from './completion.mjs';
import {
  COMPLETION_POLICIES, CYCLE_MODES, GENERATED_CYCLE_ID, HANDOFF_KINDS, MODES, STATES, TERMINAL_STATES, VERIFICATION_CADENCES,
  blankFieldValues, fieldPairs, fieldSpans, validStyleId, withoutBom, withoutComments, withoutFieldPairs, wrappedValue,
} from './core.mjs';

// The one non-empty value of a field, or an error naming the field.
export function field(text, name, relative) {
  const values = fieldPairs(text).filter(([key]) => key === name);
  if (values.length !== 1 || !values[0][1]) throw new Error(`Invalid or missing ${name} in ${relative}`);
  return values[0][1];
}

// The fields before the first section, without comments.
function stateHead(input) {
  const text = withoutComments(input);
  return text.slice(0, blankFieldValues(text).indexOf('## Active Work'));
}

// One section of STATE.md, without comments.
export function stateSection(input, name) {
  const text = withoutComments(input);
  const outline = blankFieldValues(text);
  const heading = `## ${name}`;
  const start = outline.indexOf(heading);
  if (start === -1 || outline.indexOf(heading, start + heading.length) !== -1) {
    throw new Error(`Missing or repeated ${name} in .standards/STATE.md`);
  }
  const next = outline.indexOf('\n## ', start + heading.length);
  return text.slice(start + heading.length, next === -1 ? undefined : next);
}

// The Active Work section split into its plain fields and the
// `BaselineReconciliation` value, which is `NONE` or a Markdown list whose
// entries repeat field names such as `Request`.
function splitActiveWork(section) {
  const outline = blankFieldValues(section);
  const label = '`BaselineReconciliation`:';
  const labelStart = outline.indexOf(label);
  if (labelStart === -1) return { fields: section, baseline: null };
  const valueStart = labelStart + label.length;
  const lines = outline.slice(valueStart).split('\n');
  let end = 1;
  let inList = false;
  for (; end < lines.length; end += 1) {
    const line = lines[end];
    if (!line.trim()) continue;
    if (/^\s*-\s/.test(line) || (inList && /^\s+\S/.test(line))) {
      inList = true;
      continue;
    }
    break;
  }
  const valueEnd = valueStart + lines.slice(0, end).join('\n').length;
  return {
    fields: `${section.slice(0, labelStart)}\n${section.slice(valueEnd)}`,
    baseline: section.slice(valueStart, valueEnd),
  };
}

// The file name of the style the user chose for the cycle, or `NONE`. This is
// the one optional Active Work field, and a missing field means `NONE`. A label
// without a readable value is therefore an error; treating it as missing would
// silently drop the user's choice.
function savedUserStyle(fields) {
  const values = fieldSpans(fields).filter(([name]) => name === 'UserStyle').map(([, code]) => wrappedValue(code));
  const unreadable = withoutFieldPairs(fields).includes('`UserStyle`:');
  if (!values.length && !unreadable) return 'NONE';
  if (values.length !== 1 || unreadable) {
    throw new Error('Repeated or unreadable UserStyle in .standards/STATE.md; use one value in backticks');
  }
  const [value] = values;
  if (value !== 'NONE' && !(value.endsWith('.md') && validStyleId(value.slice(0, -'.md'.length)))) {
    throw new Error('Invalid UserStyle in .standards/STATE.md; use NONE or a style file name such as tony.md');
  }
  return value;
}

// Structural check used by the installer before upgrades. `check` applies the
// stricter workflow rules on top of this.
export function validateState(input) {
  const text = withoutBom(input);
  const relative = '.standards/STATE.md';
  if (!text.startsWith('# S.T.A.N.D.A.R.D.S. Workflow State')) {
    throw new Error(`Invalid ${relative} header`);
  }
  const head = stateHead(text);
  const workflowState = field(head, 'WorkflowState', relative);
  const cycleMode = field(head, 'CycleMode', relative);
  if (!STATES.has(workflowState)) throw new Error(`Invalid WorkflowState in ${relative}`);
  if (!CYCLE_MODES.has(cycleMode)) {
    throw new Error(`Invalid CycleMode in ${relative}`);
  }
  const pendingMode = field(head, 'PendingCycleMode', relative);
  const pendingRequest = field(head, 'PendingCycleRequest', relative);
  const pendingBlockedOn = field(head, 'PendingCycleBlockedOn', relative);
  if (!CYCLE_MODES.has(pendingMode)
      || (pendingRequest === 'UNSET') !== (pendingBlockedOn === 'NONE')
      || (['SIGNED_OFF', 'CANCELLED'].includes(workflowState) && cycleMode !== 'UNSET')) {
    throw new Error(`Inconsistent cycle or pending fields in ${relative}`);
  }
  const { fields: activeFields, baseline } = splitActiveWork(stateSection(text, 'Active Work'));
  const id = field(activeFields, 'Id', relative);
  const completionPolicy = field(activeFields, 'CompletionPolicy', relative);
  if (!COMPLETION_POLICIES.includes(completionPolicy)) {
    throw new Error(`Invalid CompletionPolicy in ${relative}`);
  }
  for (const name of ['Request', 'Scope', 'Architecture', 'Development', 'PromotionReason', 'AuditTarget', 'BlockedOn']) {
    field(activeFields, name, relative);
  }
  const pendingCadence = field(activeFields, 'PendingVerificationCadence', relative);
  if (!['NONE', ...VERIFICATION_CADENCES].includes(pendingCadence)) {
    throw new Error(`Invalid PendingVerificationCadence in ${relative}`);
  }
  const userStyle = savedUserStyle(activeFields);
  if (id === 'UNSET' || ['SIGNED_OFF', 'CANCELLED'].includes(workflowState)) {
    if (pendingCadence !== 'NONE') {
      throw new Error(`Inactive cycles require PendingVerificationCadence NONE in ${relative}`);
    }
    if (userStyle !== 'NONE') throw new Error(`Inactive cycles require UserStyle NONE in ${relative}`);
  }
  if (baseline === null) throw new Error(`Missing BaselineReconciliation in ${relative}`);
  const handoff = stateSection(text, 'Handoff');
  for (const name of ['Kind', 'From', 'FailureType', 'Reason']) {
    if (!fieldPairs(handoff).some(([key, value]) => key === name && value)) {
      throw new Error(`Invalid or missing Handoff.${name} in ${relative}`);
    }
  }
  for (const name of ['Recovery', 'Outstanding Obligations']) {
    if (!['true', 'false'].includes(field(stateSection(text, name), 'Active', relative))) {
      throw new Error(`Invalid ${name}.Active in ${relative}`);
    }
  }
  return { workflowState, cycleMode, pendingMode, id, completionPolicy };
}

export function modeFromFile(text) {
  const mode = field(withoutBom(text), 'ProjectMode', '.standards/MODE.md');
  if (!MODES.has(mode)) throw new Error('Invalid ProjectMode in .standards/MODE.md');
  return mode;
}

// The fields of a piece of Markdown by name; the first occurrence wins.
function fieldsOf(text) {
  const fields = {};
  for (const [name, value] of fieldPairs(text)) if (!(name in fields)) fields[name] = value;
  return fields;
}

// Split a section into its `### <label> N` entries. Anything after the label
// is kept as the entry's number, so a heading such as `### Frame 1 (scope)` is
// still found, and then reported for not being numbered `1`, `2`, ...
function numberedEntries(section, label) {
  const headings = [...blankFieldValues(section).matchAll(new RegExp(`^###\\s+${label}\\b[ \\t]*(.*?)[ \\t]*$`, 'dgm'))];
  return headings.map((match, index) => ({
    label: section.slice(...match.indices[1]),
    fields: fieldsOf(section.slice(match.index + match[0].length, headings[index + 1]?.index)),
  }));
}

// `BaselineReconciliation` is either `NONE` or a Markdown list of
// `SourceCycle`/`Request` pairs (PROTOCOL.md, Baseline Reconciliation Format).
function parseBaseline(value) {
  const body = value.trim();
  if (/^`NONE`$/.test(body)) return { entries: [] };
  if (!body.startsWith('- ')) return { error: 'must be `NONE` or a list of `SourceCycle`/`Request` entries' };
  const starts = [...blankFieldValues(body).matchAll(/^\s*- /gm)].map((match) => match.index);
  const entries = [];
  for (const [index, start] of starts.entries()) {
    const fields = fieldsOf(body.slice(start, starts[index + 1]));
    if (!fields.SourceCycle || !fields.Request) {
      return { error: 'every entry needs both `SourceCycle` and `Request`' };
    }
    entries.push({ sourceCycle: fields.SourceCycle, request: fields.Request });
  }
  return { entries };
}

// Full read of STATE.md for `check`. Call validateState first; this assumes the
// basic structure is valid.
export function parseState(input) {
  const text = withoutBom(input);
  const head = stateHead(text);
  const { fields, baseline } = splitActiveWork(stateSection(text, 'Active Work'));
  const activeFields = fieldsOf(fields);
  const recovery = stateSection(text, 'Recovery');
  const obligations = stateSection(text, 'Outstanding Obligations');
  return {
    ...fieldsOf(head),
    active: {
      id: activeFields.Id,
      request: activeFields.Request,
      completionPolicy: activeFields.CompletionPolicy,
      blockedOn: activeFields.BlockedOn,
      scope: activeFields.Scope,
      architecture: activeFields.Architecture,
      development: activeFields.Development,
      promotionReason: activeFields.PromotionReason,
      pendingVerificationCadence: activeFields.PendingVerificationCadence,
      userStyle: savedUserStyle(fields),
      baseline: parseBaseline(baseline),
    },
    handoff: fieldsOf(stateSection(text, 'Handoff')),
    recovery: { active: fieldsOf(recovery).Active === 'true', frames: numberedEntries(recovery, 'Frame') },
    obligations: {
      active: fieldsOf(obligations).Active === 'true',
      items: numberedEntries(obligations, 'Obligation'),
    },
  };
}

// Stop when STATE.md does not describe a possible cycle. validateState accepts
// each value on its own. Here the cycle ID, workflow state, modes, and
// completion policy must also fit together, including the ID that a finished
// cycle leaves behind. `result` comes from validateState and `parsed` from
// parseState. `check` reports the same problems one by one.
export function requireConsistentState({ text, result, parsed }, projectMode) {
  const { id, workflowState, cycleMode, pendingMode, completionPolicy } = result;
  const kind = field(stateSection(text, 'Handoff'), 'Kind', '.standards/STATE.md');
  if (!HANDOFF_KINDS.has(kind)) throw new Error('Invalid Handoff.Kind');
  const terminal = TERMINAL_STATES.has(workflowState);
  if ((projectMode === 'GREENFIELD' && [cycleMode, pendingMode].some((value) => ['EXPEDITED', 'DOCUMENTATION'].includes(value)))
      || (id === 'UNSET' && workflowState !== (projectMode === 'GREENFIELD' ? 'SCOPING' : 'AUDITING'))) {
    throw new Error('Project mode conflicts with the cycle state');
  }
  if ((id !== 'UNSET' && !GENERATED_CYCLE_ID.test(id))
      || (id === 'UNSET' && (cycleMode !== 'UNSET' || completionPolicy !== 'NONE'))
      || (id !== 'UNSET' && !terminal && cycleMode === 'UNSET')
      || requiredCompletionPhases(cycleMode, completionPolicy) === null) {
    throw new Error('Inconsistent cycle identity, state, or completion policy');
  }
  if ((cycleMode === 'DOCUMENTATION' && ![...DOCUMENTATION_PHASES, 'AWAITING_USER_SIGNOFF'].includes(workflowState))
      || (cycleMode === 'EXPEDITED' && !['DEVELOPING', 'REVIEWING_IMPLEMENTATION', 'AWAITING_USER_SIGNOFF'].includes(workflowState))
      || (cycleMode === 'STANDARD' && completionPolicy === 'IMPLEMENTATION_REVIEWED'
        && FULL_DELIVERABLE_PHASES.includes(workflowState) && !parsed.recovery.active)) {
    throw new Error('WorkflowState is outside the cycle route');
  }
  return { kind, terminal };
}
