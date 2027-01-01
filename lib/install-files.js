import { chmod, chown, cp, lstat, mkdir, mkdtemp, readFile, readdir, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

// The two kinds of path that the installer checks, as error messages name them.
const PATH_PURPOSES = {
  target: {
    label: 'installer path',
    expected: 'a relative path below the project root, such as ".standards/STATE.md"',
  },
  prefix: {
    label: 'transaction folder prefix',
    expected: 'a single name without separators, such as ".standards-install-"',
  },
};

// Check that a path stays below the project root, and split it into the
// components to inspect. This does not access the disk. `purpose` is `target` for
// a file or folder in the project, or `prefix` for the start of a transaction
// folder's name. `pathRules` can be `path.win32` or `path.posix`, to apply the
// rules of one platform on another.
export function checkProjectPath(root, input, { purpose = 'target', pathRules = path } = {}) {
  const { label, expected } = PATH_PURPOSES[purpose];
  // Show the input unchanged, apart from making a NUL character visible.
  // JSON.stringify would double each backslash.
  const refusal = (reason) =>
    new Error(`Refusing ${label} "${input.replaceAll('\0', '\\0')}": ${reason}; expected ${expected}`);

  if (input === '') throw refusal('it is empty');
  if (pathRules.isAbsolute(input)) throw refusal('it is absolute');
  // Windows does not call `C:` or `C:x` absolute. Their meaning depends on the
  // current folder of that drive.
  if (pathRules.parse(input).root !== '') throw refusal('it starts with a drive');
  // Node.js accepts no path with a NUL character. Refuse it here, because a lookup
  // that stops at a missing parent folder never reaches the invalid name.
  if (input.includes('\0')) throw refusal('it contains a NUL character, shown here as \\0');
  // Examine the input itself, because resolving it removes each `..`.
  const segments = input.split(pathRules.sep === '\\' ? /[\\/]/ : '/');
  if (segments.includes('..')) throw refusal('it contains a ".." segment');
  if (purpose === 'prefix' && segments.length > 1) throw refusal('it contains a path separator');

  const base = pathRules.resolve(root);
  const destination = pathRules.resolve(base, input);
  // Compare components, not text. `/proj-sibling` starts with `/proj`.
  const relative = pathRules.relative(base, destination);
  if (relative === '') throw refusal('it names the project root itself');
  // On Windows, `./C:x` starts with a drive only after the `./` is removed.
  if (pathRules.parse(relative).root !== '') throw refusal('it starts with a drive');
  const components = relative.split(pathRules.sep);
  if (components[0] === '..') throw refusal('it leads outside the project root');
  return { base, destination, components };
}

// Inspect each component of a checked path, starting below the project root,
// which may itself be a link. Returns the last component's entry, or null when
// something is missing. `blocker` is a file found where a parent folder is
// needed. `allowLinkedLeaf` reports a link at the last component instead of
// refusing it.
async function walkProjectPath({ base, components }, { allowLinkedLeaf = false } = {}) {
  let current = base;
  let entry = null;
  for (const [index, component] of components.entries()) {
    if (entry && !entry.isDirectory()) return { entry: null, blocker: current };
    current = path.join(current, component);
    try {
      entry = await lstat(current);
    } catch (error) {
      if (error.code === 'ENOENT') return { entry: null };
      throw error;
    }
    const isLeaf = index === components.length - 1;
    if (entry.isSymbolicLink() && !(isLeaf && allowLinkedLeaf)) {
      throw new Error(`Refusing symbolic link in installer path: ${current}`);
    }
  }
  return { entry };
}

async function inspectChecked(checked, options) {
  const { entry, blocker } = await walkProjectPath(checked, options);
  if (blocker) throw new Error(`Installer path parent is not a directory: ${blocker}`);
  return entry;
}

export async function inspectPath(root, relative) {
  return inspectChecked(checkProjectPath(root, relative));
}

// Like `inspectPath`, but a link at the last component is reported as a link and
// not followed. Uninstall uses it to recognize entries that it must leave alone.
export async function inspectProjectLeaf(root, relative) {
  return inspectChecked(checkProjectPath(root, relative), { allowLinkedLeaf: true });
}

export async function readProjectFile(root, relative) {
  const checked = checkProjectPath(root, relative);
  const entry = await inspectChecked(checked);
  if (!entry) return null;
  if (!entry.isFile()) throw new Error(`Expected a file: ${checked.destination}`);
  return readFile(checked.destination, 'utf8');
}

async function treeEntries(directory, prefix = '') {
  const entries = new Map();
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, entry.name);
    const absolute = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) {
      throw new Error(`Refusing symbolic link inside framework directory: ${absolute}`);
    }
    if (entry.isDirectory()) {
      entries.set(relative, null);
      for (const [name, contents] of await treeEntries(absolute, relative)) entries.set(name, contents);
    } else if (entry.isFile()) {
      entries.set(relative, await readFile(absolute));
    } else {
      throw new Error(`Unsupported file inside framework directory: ${absolute}`);
    }
  }
  return entries;
}

// Files (not folders) in a framework source directory, as [relative path, contents].
// Framework assets are normally outside the project, so this takes any directory.
export async function sourceFiles(directory) {
  return [...(await treeEntries(directory))].filter(([, contents]) => contents !== null);
}

// Refuse links and unsupported files in a framework source directory.
export async function verifySourceDirectory(directory) {
  await treeEntries(directory);
}

// The location of an existing project folder, after checking the path to it.
async function projectDirectory(root, relative) {
  const checked = checkProjectPath(root, relative);
  const entry = await inspectChecked(checked);
  if (!entry?.isDirectory()) throw new Error(`Expected a directory: ${checked.destination}`);
  return checked.destination;
}

export async function listProjectDirectory(root, relative) {
  return readdir(await projectDirectory(root, relative), { withFileTypes: true });
}

// Refuse links and unsupported files in a project folder.
export async function verifyProjectDirectory(root, relative) {
  await treeEntries(await projectDirectory(root, relative));
}

// Whether a project folder holds the same files as a framework source directory.
export async function sameDirectory(source, root, relative) {
  const right = await treeEntries(await projectDirectory(root, relative));
  const left = await treeEntries(source);
  if (left.size !== right.size) return false;
  for (const [name, contents] of left) {
    if (!right.has(name)) return false;
    const other = right.get(name);
    if (contents === null ? other !== null : other === null || !contents.equals(other)) return false;
  }
  return true;
}

async function ensureParents({ base, components }, created) {
  let current = base;
  for (const component of components.slice(0, -1)) {
    current = path.join(current, component);
    let entry;
    try {
      entry = await lstat(current);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      await mkdir(current);
      created.add(current);
      continue;
    }
    if (!entry.isDirectory() || entry.isSymbolicLink()) {
      throw new Error(`Installer path parent is not a normal directory: ${current}`);
    }
  }
}

async function countMarkdownBelow(directory) {
  let count = 0;
  // The entry types come from the listing itself, which does not follow links.
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) count += await countMarkdownBelow(path.join(directory, entry.name));
    else if (entry.isFile() && entry.name.endsWith('.md')) count += 1;
  }
  return count;
}

// Markdown files anywhere under a project folder, or 0 when it does not exist.
// Used to warn how many cycle records, user styles, or project references an
// operation deletes.
export async function countMarkdownFiles(root, relative) {
  const checked = checkProjectPath(root, relative);
  const { entry } = await walkProjectPath(checked);
  return entry?.isDirectory() ? countMarkdownBelow(checked.destination) : 0;
}

export async function assertNoInterruptedTransaction(root) {
  const pending = (await readdir(root)).find((name) =>
    ['.standards-install-', '.standards-uninstall-', '.standards-reset-'].some((prefix) => name.startsWith(prefix)));
  if (pending) {
    throw new Error(`Interrupted STANDARDS installer transaction found at ${path.join(root, pending)}; inspect its backups before retrying`);
  }
}

export async function applyOperations(root, operations, { scratchPrefix = '.standards-install-' } = {}) {
  if (operations.length === 0) return 0;
  // Check every path before the first change, so that an invalid one leaves the
  // project untouched and does not depend on rollback.
  const scratchStart = checkProjectPath(root, scratchPrefix, { purpose: 'prefix' }).destination;
  const targets = operations.map((operation) => checkProjectPath(root, operation.relative));
  // This refuses links. A missing parent, or a file in its place, is left to the
  // operation itself, because an earlier operation can create or replace it.
  for (const target of targets) await walkProjectPath(target);

  const scratch = await mkdtemp(scratchStart);
  const stages = [];
  const applied = [];
  const created = new Set();
  let rollbackFailed = false;
  try {
    for (let index = 0; index < operations.length; index += 1) {
      const staged = path.join(scratch, `stage-${index}`);
      const operation = operations[index];
      if (operation.kind === 'file') {
        await writeFile(staged, operation.contents);
      } else if (operation.kind === 'directory') {
        await cp(operation.source, staged, { recursive: true, errorOnExist: true, force: false });
      } else if (operation.kind !== 'remove') {
        throw new Error(`Unsupported file operation: ${operation.kind}`);
      }
      stages.push(staged);
    }

    // Map backups to their original paths if the process is interrupted.
    await writeFile(path.join(scratch, 'operations.json'), JSON.stringify(operations.map((operation, index) => ({
      kind: operation.kind, relative: operation.relative, backup: `backup-${index}`,
    })), null, 2));

    for (let index = 0; index < operations.length; index += 1) {
      const operation = operations[index];
      const target = targets[index].destination;
      const backup = path.join(scratch, `backup-${index}`);
      const state = { target, backup, backedUp: false, installed: false };
      applied.push(state);
      // Inspect the path again, because earlier operations may have changed it.
      if (operation.kind !== 'remove') await ensureParents(targets[index], created);
      const existing = await inspectChecked(targets[index]);
      if (existing) {
        if (operation.kind === 'file' && existing.isFile()) {
          // The mode grants access to the original owner and group.
          const staged = stages[index];
          const { uid, gid } = await lstat(staged);
          if (uid !== existing.uid || gid !== existing.gid) {
            await chown(staged, existing.uid, existing.gid);
          }
          await chmod(staged, existing.mode & 0o777);
        }
        await rename(target, backup);
        state.backedUp = true;
      }
      if (operation.kind !== 'remove') {
        await rename(stages[index], target);
        state.installed = true;
      }
    }
    return operations.length;
  } catch (error) {
    const rollbackErrors = [];
    for (const state of applied.reverse()) {
      try {
        if (state.installed) await rm(state.target, { recursive: true, force: true });
        if (state.backedUp) await rename(state.backup, state.target);
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError.message);
      }
    }
    for (const directory of [...created].reverse()) {
      try {
        await rmdir(directory);
      } catch (cleanupError) {
        if (cleanupError.code !== 'ENOTEMPTY' && cleanupError.code !== 'ENOENT') {
          rollbackErrors.push(cleanupError.message);
        }
      }
    }
    if (rollbackErrors.length > 0) {
      rollbackFailed = true;
      throw new Error(`${error.message}; rollback incomplete: ${rollbackErrors.join('; ')}; backups remain at ${scratch}`,
        { cause: error });
    }
    throw error;
  } finally {
    // Keep backups if rollback failed, so the user can recover the originals.
    if (!rollbackFailed) await rm(scratch, { recursive: true, force: true });
  }
}
