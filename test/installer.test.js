import assert from 'node:assert/strict';
import { chmod, chown, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { installProject } from '../lib/install.js';
import { applyOperations, checkProjectPath, readProjectFile } from '../lib/install-files.js';
import { checkUpgrade, inspectInstallTarget } from '../lib/installer.js';
import { runCli } from '../lib/cli.js';

const packageVersion = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8')).version;
const incompatibleVersion = `${Number(packageVersion.split('.')[0]) + 1}.0.0`;

async function fixture(run) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'standards-installer-test-'));
  try { await run(root); } finally { await rm(root, { recursive: true, force: true }); }
}

const read = (root, relative) => readFile(path.join(root, relative), 'utf8');
const write = (root, relative, value) => writeFile(path.join(root, relative), value);

test('first install creates both client skills and a greenfield runtime', () => fixture(async (root) => {
  const result = await installProject({ projectRoot: root });
  assert.equal(result.action, 'Installed');
  assert.equal(result.mode, 'GREENFIELD');
  assert.deepEqual(result.clients, ['codex', 'claude']);
  assert.match(await read(root, '.standards/PROTOCOL.md'), /standards:framework-owned/);
  assert.equal(JSON.parse(await read(root, '.standards/VERSION.json')).version, packageVersion);
  assert.match(await read(root, '.standards/MODE.md'), /`GREENFIELD`/);
  assert.match(await read(root, '.standards/STATE.md'), /`WorkflowState`: `SCOPING`/);
  assert.match(await read(root, '.agents/skills/scoper/agents/openai.yaml'), /allow_implicit_invocation: false/);
  assert.match(await read(root, '.claude/skills/scoper/SKILL.md'), /standards:framework-owned/);
  assert.match(await read(root, 'CLAUDE.md'), /@AGENTS.md/);
  const manifest = JSON.parse(await read(root, '.standards/INSTALLATION.json'));
  const settings = JSON.parse(await read(root, '.claude/settings.json'));
  assert.deepEqual(manifest.createdPaths, [
    '.agents', '.agents/skills', '.claude', '.claude/skills', '.claude/settings.json', '.codex', '.codex/hooks.json',
  ]);
  assert.deepEqual(manifest.hooks, ['.codex/hooks.json', '.claude/settings.json']);
  assert.match(await read(root, '.codex/hooks.json'), /\.standards\/bin\/hook\.mjs\\" stop/);
  assert.match(JSON.stringify(settings.hooks), /\.standards\/bin\/hook\.mjs/);
  assert.equal(Object.keys(manifest.managedClientSettings['.claude/settings.json'].skillOverrides).length, 9);
  assert.equal(Object.keys(settings.skillOverrides).length, 9);
  assert.deepEqual((await readdir(root)).filter((name) => name.startsWith('.standards-install-')), []);
}));

test('CLI installs into the requested project with both clients by default', () => fixture(async (root) => {
  let output = '';
  const code = await runCli(['install', '--project', root], {
    cwd: path.dirname(root),
    stdout: { write(chunk) { output += chunk; } },
    stderr: { write(chunk) { throw new Error(chunk); } },
  });
  assert.equal(code, 0);
  assert.match(output, /clients: codex, claude/);
  assert.match(await read(root, '.agents/skills/scoper/SKILL.md'), /standards:framework-owned/);
  assert.match(await read(root, '.claude/skills/scoper/SKILL.md'), /standards:framework-owned/);
}));

test('brownfield install preserves project instructions and compatible unowned settings', () => fixture(async (root) => {
  await mkdir(path.join(root, 'src'));
  await write(root, 'src/app.js', 'export const app = true;\n');
  await write(root, 'AGENTS.md', '# Existing project guidance\nKeep this line.\n');
  await write(root, 'CLAUDE.md', '# Claude guidance\n@AGENTS.md\n');
  await mkdir(path.join(root, '.claude'));
  await write(root, '.claude/settings.json', JSON.stringify({ theme: 'dark', skillOverrides: {
    scoper: 'user-invocable-only',
  } }, null, 2));
  const result = await installProject({ projectRoot: root });
  assert.equal(result.mode, 'BROWNFIELD');
  assert.match(await read(root, 'AGENTS.md'), /^# Existing project guidance\nKeep this line\./);
  assert.equal(await read(root, 'CLAUDE.md'), '# Claude guidance\n@AGENTS.md\n');
  const settings = JSON.parse(await read(root, '.claude/settings.json'));
  assert.equal(settings.theme, 'dark');
  const owned = JSON.parse(await read(root, '.standards/INSTALLATION.json'))
    .managedClientSettings['.claude/settings.json'].skillOverrides;
  assert.equal(owned.scoper, undefined);
  assert.equal(Object.keys(owned).length, 8);
  assert.deepEqual(JSON.parse(await read(root, '.standards/INSTALLATION.json')).createdPaths,
    ['.agents', '.agents/skills', '.claude/skills', '.codex', '.codex/hooks.json']);
  assert.equal(await read(root, 'src/app.js'), 'export const app = true;\n');
}));

test('a program named standards-memory counts as an existing implementation on install', () => fixture(async (root) => {
  const program = '#!/bin/sh\necho labels\n';
  await writeFile(path.join(root, 'standards-memory'), program, { mode: 0o755 });
  const result = await installProject({ projectRoot: root });
  assert.equal(result.mode, 'BROWNFIELD');
  assert.match(await read(root, '.standards/MODE.md'), /`BROWNFIELD`/);
  assert.equal(await read(root, 'standards-memory'), program);
}));

test('a package manifest and lockfile alone do not imply a brownfield implementation', () => fixture(async (root) => {
  await write(root, 'package.json', '{"name":"new-project"}\n');
  await write(root, 'pnpm-lock.yaml', 'lockfileVersion: "9.0"\n');
  const result = await installProject({ projectRoot: root });
  assert.equal(result.mode, 'GREENFIELD');
}));

test('a project holding only coding-agent settings installs as greenfield', () => fixture(async (root) => {
  await mkdir(path.join(root, '.claude'));
  await write(root, '.claude/settings.local.json', '{}\n');
  await mkdir(path.join(root, '.codex'));
  await write(root, '.codex/config.toml', 'model = "x"\n');
  await mkdir(path.join(root, '.agents'));
  const result = await installProject({ projectRoot: root });
  assert.equal(result.mode, 'GREENFIELD');
}));

test('skills are installed without the evals used to develop them', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  for (const base of ['.agents/skills', '.claude/skills']) {
    assert.ok((await readdir(path.join(root, base, 'scoper'))).includes('SKILL.md'));
    assert.equal((await readdir(path.join(root, base, 'scoper'))).includes('evals'), false);
  }
  assert.equal((await installProject({ projectRoot: root })).action, 'Verified');
}));

test('reinstall and upgrade preserve workflow state, auditor context, user styles, and project references', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  await write(root, '.standards/CONTEXT.md', 'Auditor-owned context\n');
  await mkdir(path.join(root, '.standards/user-styles/developer'), { recursive: true });
  await write(root, '.standards/user-styles/developer/alex.md', '# Alex\n');
  await mkdir(path.join(root, '.standards/project-references/developer'), { recursive: true });
  await write(root, '.standards/project-references/developer/internal-auth.md', '# Internal Auth\n');
  const state = await read(root, '.standards/STATE.md');
  const unchanged = await installProject({ projectRoot: root });
  assert.equal(unchanged.action, 'Verified');
  assert.equal(unchanged.changed, 0);
  await write(root, '.standards/PROTOCOL.md', (await read(root, '.standards/PROTOCOL.md')) + '\nOld version\n');
  await write(root, '.agents/skills/scoper/SKILL.md', (await read(root, '.agents/skills/scoper/SKILL.md')) + '\nOld version\n');
  const upgraded = await installProject({ projectRoot: root, clients: ['codex'] });
  assert.equal(upgraded.action, 'Updated');
  assert.doesNotMatch(await read(root, '.standards/PROTOCOL.md'), /Old version/);
  assert.doesNotMatch(await read(root, '.agents/skills/scoper/SKILL.md'), /Old version/);
  assert.equal(await read(root, '.standards/STATE.md'), state);
  assert.equal(await read(root, '.standards/CONTEXT.md'), 'Auditor-owned context\n');
  assert.equal(await read(root, '.standards/user-styles/developer/alex.md'), '# Alex\n');
  assert.equal(await read(root, '.standards/project-references/developer/internal-auth.md'), '# Internal Auth\n');
}));

test('unmarked runtime and skill collisions leave project files untouched', () => fixture(async (root) => {
  await mkdir(path.join(root, '.standards'));
  await write(root, '.standards/PROTOCOL.md', '# Unrelated protocol\n');
  await assert.rejects(installProject({ projectRoot: root }), /Path collision/);
  assert.equal(await read(root, '.standards/PROTOCOL.md'), '# Unrelated protocol\n');
  assert.equal((await readdir(root)).includes('AGENTS.md'), false);
  await rm(path.join(root, '.standards'), { recursive: true });
  await mkdir(path.join(root, '.agents/skills/scoper'), { recursive: true });
  await write(root, '.agents/skills/scoper/SKILL.md', '# Project-owned skill\n');
  await assert.rejects(installProject({ projectRoot: root }), /Skill collision/);
  assert.equal(await read(root, '.agents/skills/scoper/SKILL.md'), '# Project-owned skill\n');
  assert.equal((await readdir(root)).includes('.standards'), false);
}));

test('an incomplete runtime fails before mutation', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const agents = await read(root, 'AGENTS.md');
  await rm(path.join(root, '.standards/MODE.md'));
  await assert.rejects(installProject({ projectRoot: root }), /missing \.standards\/MODE\.md/);
  assert.equal(await read(root, 'AGENTS.md'), agents);
}));

test('reinstall restores changed or removed owned settings and hooks and reports them', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const installed = await read(root, '.claude/settings.json');
  const settings = JSON.parse(installed);
  settings.skillOverrides.scoper = 'auto';
  delete settings.skillOverrides.tester;
  delete settings.hooks;
  settings.theme = 'dark';
  await write(root, '.claude/settings.json', JSON.stringify(settings));
  await rm(path.join(root, '.codex/hooks.json'));
  const result = await installProject({ projectRoot: root });
  assert.deepEqual(result.restored, [
    '.claude/settings.json skillOverrides.scoper (was "auto")',
    '.claude/settings.json skillOverrides.tester (missing)',
    'STANDARDS hooks in .claude/settings.json',
    'STANDARDS hooks in .codex/hooks.json',
  ]);
  const restored = JSON.parse(await read(root, '.claude/settings.json'));
  assert.deepEqual(restored, { ...JSON.parse(installed), theme: 'dark' });
  assert.match(await read(root, '.codex/hooks.json'), /hook\.mjs/);
  assert.deepEqual((await installProject({ projectRoot: root })).restored, []);
}));

test('an unowned conflicting setting still fails before mutation', () => fixture(async (root) => {
  await mkdir(path.join(root, '.claude'));
  await write(root, '.claude/settings.json', JSON.stringify({ skillOverrides: { scoper: 'on' } }));
  await assert.rejects(installProject({ projectRoot: root }), /Conflicting \.claude\/settings\.json skillOverrides\.scoper/);
  assert.equal((await readdir(root)).includes('.standards'), false);
}));

test('adding Claude later records only settings newly created by the installer', () => fixture(async (root) => {
  const initial = await installProject({ projectRoot: root, clients: ['codex'], mode: 'GREENFIELD' });
  assert.deepEqual(initial.clients, ['codex']);
  assert.equal((await readdir(root)).includes('.claude'), false);
  const added = await installProject({ projectRoot: root, clients: ['claude'] });
  assert.deepEqual(added.clients, ['codex', 'claude']);
  const owned = JSON.parse(await read(root, '.standards/INSTALLATION.json'))
    .managedClientSettings['.claude/settings.json'].skillOverrides;
  assert.equal(Object.keys(owned).length, 9);
  await assert.rejects(
    installProject({ projectRoot: root, mode: 'BROWNFIELD' }),
    /installer cannot change it/,
  );
}));

test('install and uninstall preserve existing settings file permissions', { skip: process.platform === 'win32' }, () => fixture(async (root) => {
  const settings = path.join(root, '.claude/settings.json');
  await mkdir(path.dirname(settings));
  await writeFile(settings, '{"theme":"dark"}');
  await chmod(settings, 0o600);

  await installProject({ projectRoot: root, clients: ['claude'] });
  assert.ok(JSON.parse(await readFile(settings, 'utf8')).hooks.Stop);
  assert.equal((await stat(settings)).mode & 0o777, 0o600);

  // Respect the permissions the user chose after installation as well.
  await chmod(settings, 0o640);
  const { uninstallProject } = await import('../lib/uninstaller.js');
  await uninstallProject({ projectRoot: root });
  assert.equal(JSON.parse(await readFile(settings, 'utf8')).hooks, undefined);
  assert.equal((await stat(settings)).mode & 0o777, 0o640);
}));

test('replacement preserves the group that has read access', { skip: process.platform === 'win32' }, (t) => fixture(async (root) => {
  const settings = path.join(root, 'settings.json');
  await writeFile(settings, '{}');
  const { uid, gid } = await stat(settings);
  const otherGroup = process.getgroups().find((group) => group !== gid);
  if (otherGroup === undefined) {
    t.skip('Requires membership in a second group');
    return;
  }
  await chown(settings, uid, otherGroup);
  await chmod(settings, 0o640);
  await applyOperations(root, [{ kind: 'file', relative: 'settings.json', contents: '{"updated":true}' }]);
  const updated = await stat(settings);
  assert.equal(updated.gid, otherGroup);
  assert.equal(updated.mode & 0o777, 0o640);
}));

for (const [root, input, reason] of [
  ['C:\\proj', 'folder\\..\\keep.txt', /"\.\." segment/],
  ['\\\\server\\share\\proj', '\\\\server\\share\\proj\\inside.txt', /absolute/],
  ['C:\\proj', 'C:inside.txt', /drive/],
]) {
  test('Windows installer paths reject ' + input, () => {
    assert.throws(() => checkProjectPath(root, input, { pathRules: path.win32 }), (error) => {
      assert.equal(error.constructor, Error);
      assert.ok(error.message.includes('installer path "' + input + '"'), error.message);
      assert.match(error.message, reason);
      assert.match(error.message, /relative path below the project root/);
      return true;
    });
  });
}

test('mixed Windows separators expose every parent for link checks', () => {
  const checked = checkProjectPath('C:\\proj\\', '..dots/parent\\nested\\file.txt', { pathRules: path.win32 });
  assert.deepEqual(checked, {
    base: 'C:\\proj',
    destination: 'C:\\proj\\..dots\\parent\\nested\\file.txt',
    components: ['..dots', 'parent', 'nested', 'file.txt'],
  });
});

test('POSIX paths at the filesystem root preserve literal backslashes and colons', () => {
  const checked = checkProjectPath('/', './..dots//back\\slash/C:x', { pathRules: path.posix });
  assert.deepEqual(checked, {
    base: '/',
    destination: '/..dots/back\\slash/C:x',
    components: ['..dots', 'back\\slash', 'C:x'],
  });
});

test('a nested parent traversal cannot read a file outside the project', () => fixture(async (parent) => {
  const root = path.join(parent, 'proj');
  await mkdir(path.join(root, 'nested'), { recursive: true });
  await write(parent, 'outside.txt', 'Private outside contents');
  const input = 'nested/../../outside.txt';
  await assert.rejects(readProjectFile(root, input), (error) => {
    assert.ok(error.message.includes('installer path "' + input + '"'), error.message);
    assert.match(error.message, /"\.\." segment.*relative path/);
    assert.doesNotMatch(error.message, /Private outside contents/);
    return true;
  });
  assert.equal(await read(parent, 'outside.txt'), 'Private outside contents');
}));

test('transaction restores earlier files if a later operation fails', () => fixture(async (root) => {
  await write(root, 'keep.txt', 'original\n');
  await write(root, 'blocker', 'not a directory\n');
  await assert.rejects(applyOperations(root, [
    { kind: 'file', relative: 'keep.txt', contents: 'replacement\n' },
    { kind: 'file', relative: 'blocker/child.txt', contents: 'new\n' },
  ]), /parent is not a normal directory/);
  assert.equal(await read(root, 'keep.txt'), 'original\n');
  assert.deepEqual((await readdir(root)).filter((name) => name.startsWith('.standards-install-')), []);
}));

test('invalid managed blocks and symlinked destinations fail closed', () => fixture(async (root) => {
  await write(root, 'AGENTS.md', '<!-- standards:start -->\nUnclosed block\n');
  await assert.rejects(installProject({ projectRoot: root }), /Invalid STANDARDS block/);
  assert.equal((await readdir(root)).includes('.standards'), false);
  await rm(path.join(root, 'AGENTS.md'));
  await mkdir(path.join(root, 'elsewhere'));
  const { symlink } = await import('node:fs/promises');
  await symlink(path.join(root, 'elsewhere'), path.join(root, '.claude'));
  await assert.rejects(installProject({ projectRoot: root }), /Refusing symbolic link/);
  assert.equal((await readdir(root)).includes('.standards'), false);
}));

test('interrupted installer backups and malformed state block reinstall', () => fixture(async (root) => {
  await mkdir(path.join(root, '.standards-install-interrupted'));
  await assert.rejects(installProject({ projectRoot: root }), /Interrupted STANDARDS installer transaction/);
  assert.equal((await readdir(root)).includes('.standards'), false);
  await rm(path.join(root, '.standards-install-interrupted'), { recursive: true });
  await installProject({ projectRoot: root });
  const state = await read(root, '.standards/STATE.md');
  await write(root, '.standards/STATE.md', state.replace('`PendingCycleMode`: `UNSET`', '`PendingCycleMode`: `INVALID`'));
  await assert.rejects(installProject({ projectRoot: root }), /Inconsistent cycle or pending fields/);
  assert.match(await read(root, '.standards/STATE.md'), /`PendingCycleMode`: `INVALID`/);
}));

for (const cycleMode of ['EXPEDITED', 'DOCUMENTATION']) {
  for (const field of ['CycleMode', 'PendingCycleMode']) {
    test(`Greenfield inspection and reinstall reject ${field}: ${cycleMode}`, () => fixture(async (root) => {
      await installProject({ projectRoot: root, mode: 'GREENFIELD', clients: ['codex'], hooks: false });
      const initial = await read(root, '.standards/STATE.md');
      const fields = field === 'CycleMode'
        ? { CycleMode: cycleMode, WorkflowState: cycleMode === 'EXPEDITED' ? 'DEVELOPING' : 'AUDITING',
          Id: 'update-guide-20261004T120000Z-1234abcd', Request: 'Update the guide.' }
        : { PendingCycleMode: cycleMode };
      const state = Object.entries(fields).reduce((text, [name, value]) =>
        text.replace(new RegExp('`' + name + '`:\\s*`[^`]*`'), `\`${name}\`: \`${value}\``), initial);
      await write(root, '.standards/STATE.md', state);
      const protocol = await read(root, '.standards/PROTOCOL.md');
      await assert.rejects(inspectInstallTarget(root), /GREENFIELD/);
      await assert.rejects(installProject({ projectRoot: root }), /GREENFIELD/);
      assert.equal(await read(root, '.standards/STATE.md'), state);
      assert.equal(await read(root, '.standards/PROTOCOL.md'), protocol);
    }));
  }
}

for (const field of ['CycleMode', 'PendingCycleMode']) {
  test(`Brownfield inspection and reinstall preserve ${field}: DOCUMENTATION`, () => fixture(async (root) => {
    await installProject({ projectRoot: root, mode: 'BROWNFIELD', clients: ['codex'], hooks: false });
    const initial = await read(root, '.standards/STATE.md');
    const fields = field === 'CycleMode'
      ? { CycleMode: 'DOCUMENTATION', Id: 'update-guide-20261004T120000Z-1234abcd',
        Request: 'Standalone Documenter: update the guide in GUIDED mode.' }
      : { PendingCycleMode: 'DOCUMENTATION' };
    const state = Object.entries(fields).reduce((text, [name, value]) =>
      text.replace(new RegExp('`' + name + '`:\\s*`[^`]*`'), `\`${name}\`: \`${value}\``), initial);
    await write(root, '.standards/STATE.md', state);
    assert.equal((await inspectInstallTarget(root)).mode, 'BROWNFIELD');
    assert.equal((await installProject({ projectRoot: root })).mode, 'BROWNFIELD');
    assert.equal(await read(root, '.standards/STATE.md'), state);
  }));
}

test('compatible releases can upgrade, while downgrades and cross-major changes stop', () => {
  assert.doesNotThrow(() => checkUpgrade('1.2.3', '1.2.3'));
  assert.doesNotThrow(() => checkUpgrade('1.2.3', '1.3.0'));
  assert.doesNotThrow(() => checkUpgrade('1.2.3', '1.2.4'));
  assert.throws(() => checkUpgrade('1.2.3', '1.2.2'), /Downgrade/);
  assert.throws(() => checkUpgrade('1.2.3', '2.0.0'), /Cross-major upgrade/);
  assert.throws(() => checkUpgrade('0.2.0', '1.0.0'), /Cross-major upgrade/);
});

test('missing or incompatible version record blocks writes to an installed runtime', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const protocol = await read(root, '.standards/PROTOCOL.md');
  await rm(path.join(root, '.standards/VERSION.json'));
  await assert.rejects(installProject({ projectRoot: root }), /missing \.standards\/VERSION\.json/);
  assert.equal(await read(root, '.standards/PROTOCOL.md'), protocol);
  await write(root, '.standards/VERSION.json', JSON.stringify({
    framework: 'S.T.A.N.D.A.R.D.S.', version: incompatibleVersion,
  }));
  await assert.rejects(installProject({ projectRoot: root }), /Cross-major upgrade/);
  assert.equal(await read(root, '.standards/PROTOCOL.md'), protocol);
}));

test('reinstall keeps files a user added inside installed skill folders', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  await write(root, '.claude/skills/developer/NOTES.md', '# Notes\n');
  await write(root, '.claude/skills/developer/template.md', 'Edited\n');
  const result = await installProject({ projectRoot: root });
  assert.deepEqual(result.paths, [{ action: 'update skill', path: '.claude/skills/developer' }]);
  assert.equal(await read(root, '.claude/skills/developer/NOTES.md'), '# Notes\n');
  assert.match(await read(root, '.claude/skills/developer/template.md'), /Developer Artifact Template/);
}));

test('reinstall keeps the installed clients unless another is added', () => fixture(async (root) => {
  await installProject({ projectRoot: root, clients: ['codex'] });
  const reinstall = await installProject({ projectRoot: root });
  assert.deepEqual(reinstall.clients, ['codex']);
  assert.equal(reinstall.changed, 0);
  assert.equal((await readdir(root)).includes('.claude'), false);
  assert.deepEqual((await installProject({ projectRoot: root, clients: ['claude'] })).clients, ['codex', 'claude']);
}));

test('hooks can be left out, kept off on reinstall, added later, and removed again', () => fixture(async (root) => {
  const off = await installProject({ projectRoot: root, hooks: false });
  assert.equal(off.hooks, false);
  assert.equal((await readdir(root)).includes('.codex'), false);
  assert.equal(JSON.parse(await read(root, '.claude/settings.json')).hooks, undefined);
  assert.deepEqual(JSON.parse(await read(root, '.standards/INSTALLATION.json')).hooks, []);
  assert.equal((await installProject({ projectRoot: root })).hooks, false);

  const on = await installProject({ projectRoot: root, hooks: true });
  assert.equal(on.hooks, true);
  assert.deepEqual(on.notices, ['Codex runs new or changed hooks only after you trust them: open Codex in this project and run /hooks.']);
  assert.match(await read(root, '.codex/hooks.json'), /hook\.mjs/);
  assert.equal((await installProject({ projectRoot: root })).hooks, true);

  await installProject({ projectRoot: root, hooks: false });
  assert.doesNotMatch(await read(root, '.codex/hooks.json'), /hook\.mjs/);
  assert.equal(JSON.parse(await read(root, '.claude/settings.json')).hooks, undefined);
}));

test('install and uninstall leave a project\'s own hooks alone', () => fixture(async (root) => {
  const own = { type: 'command', command: 'node scripts/check-integrity.mjs .standards/bin/hook.mjs' };
  await mkdir(path.join(root, '.claude'));
  await write(root, '.claude/settings.json', JSON.stringify({ hooks: { Stop: [{ hooks: [own] }] } }));
  await mkdir(path.join(root, '.codex'));
  await write(root, '.codex/config.toml', 'model = "x"\n');
  await write(root, '.codex/hooks.json', JSON.stringify({ hooks: { PreToolUse: [{ matcher: 'Bash', hooks: [own] }] } }));
  await installProject({ projectRoot: root });
  const claude = JSON.parse(await read(root, '.claude/settings.json'));
  assert.deepEqual(claude.hooks.Stop[0], { hooks: [own] });
  assert.equal(claude.hooks.Stop.length, 2);
  const codex = JSON.parse(await read(root, '.codex/hooks.json'));
  assert.deepEqual(codex.hooks.PreToolUse[0], { matcher: 'Bash', hooks: [own] });

  const { uninstallProject } = await import('../lib/uninstaller.js');
  await uninstallProject({ projectRoot: root });
  assert.deepEqual(JSON.parse(await read(root, '.claude/settings.json')).hooks, { Stop: [{ hooks: [own] }] });
  assert.deepEqual(JSON.parse(await read(root, '.codex/hooks.json')), { hooks: { PreToolUse: [{ matcher: 'Bash', hooks: [own] }] } });
  assert.equal(await read(root, '.codex/config.toml'), 'model = "x"\n');
}));

test('reinstall preserves the placement of intact hooks and reports repairs to edited groups', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const files = ['.claude/settings.json', '.codex/hooks.json'];
  const own = { type: 'command', command: 'node scripts/audit.mjs' };
  const originals = new Map();
  for (const relative of files) {
    const config = JSON.parse(await read(root, relative));
    config.hooks.Stop[0].hooks.push(own);
    config.hooks.Stop.push({ hooks: [own] });
    const original = JSON.stringify(config);
    await write(root, relative, original);
    originals.set(relative, original);
  }
  const intact = await installProject({ projectRoot: root });
  assert.equal(intact.changed, 0);
  assert.deepEqual(intact.restored, []);
  for (const relative of files) {
    assert.equal(await read(root, relative), originals.get(relative));
    const config = JSON.parse(originals.get(relative));
    config.hooks.Stop[0].matcher = 'project-filter';
    await write(root, relative, JSON.stringify(config));
  }
  const repaired = await installProject({ projectRoot: root });
  assert.deepEqual(repaired.restored, files.map((relative) => `STANDARDS hooks in ${relative}`));
  for (const relative of files) {
    const shipped = JSON.parse(originals.get(relative)).hooks.Stop[0].hooks[0];
    assert.deepEqual(JSON.parse(await read(root, relative)).hooks.Stop, [
      { hooks: [own], matcher: 'project-filter' }, { hooks: [own] }, { hooks: [shipped] },
    ]);
  }
}));

test('upgrade removes retired hooks while preserving custom handlers through disable and uninstall', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const version = JSON.parse(await read(root, '.standards/VERSION.json'));
  await write(root, '.standards/VERSION.json', JSON.stringify({ ...version, version: '0.5.1' }));

  const manifest = JSON.parse(await read(root, '.standards/INSTALLATION.json'));
  delete manifest.codexHookRoot;
  await write(root, '.standards/INSTALLATION.json', JSON.stringify(manifest));
  const expected = new Map();
  for (const [relative, retiredCommand] of [
    ['.claude/settings.json', 'node "${CLAUDE_PROJECT_DIR}/.standards/bin/hook.mjs" pre-tool-use'],
    ['.codex/hooks.json', 'd="$PWD"; while [ ! -f "$d/.standards/bin/hook.mjs" ] && [ "$d" != / ]; do d=$(dirname "$d"); done; node "$d/.standards/bin/hook.mjs" pre-tool-use'],
  ]) {
    const config = JSON.parse(await read(root, relative));
    const shipped = config.hooks.Stop[0].hooks[0];
    const oldStop = relative === '.codex/hooks.json'
      ? { ...shipped, command: retiredCommand.replace(/pre-tool-use$/, 'stop') } : shipped;
    const wrapper = { type: 'command', command: oldStop.command + ' && npm run audit' };
    const audit = { type: 'command', command: 'node scripts/audit.mjs .standards/bin/hook.mjs' };
    const userHooks = {
      Stop: [{ hooks: [wrapper] }],
      PreToolUse: [{ matcher: 'Bash', hooks: [audit, shipped] }],
      PostToolUse: [],
    };
    expected.set(relative, { hooks: userHooks, shipped });
    config.hooks = structuredClone(userHooks);
    config.hooks.Stop.push({ hooks: [oldStop] });
    config.hooks.PreToolUse[0].hooks.unshift({ type: 'command', command: retiredCommand, timeout: 30 });
    await write(root, relative, JSON.stringify(config));
  }

  async function assertUserHooks(withStop) {
    for (const [relative, { hooks, shipped }] of expected) {
      const config = JSON.parse(await read(root, relative));
      assert.deepEqual(config.hooks, withStop ? { ...hooks, Stop: [...hooks.Stop, { hooks: [shipped] }] } : hooks);
    }
  }
  await installProject({ projectRoot: root });
  await assertUserHooks(true);
  assert.equal((await installProject({ projectRoot: root })).changed, 0);
  await installProject({ projectRoot: root, hooks: false });
  await assertUserHooks(false);
  await installProject({ projectRoot: root, hooks: true });
  const { uninstallProject } = await import('../lib/uninstaller.js');
  await uninstallProject({ projectRoot: root });
  await assertUserHooks(false);
}));

test('the cross-major error explains that uninstall and reinstall is the only route', () => {
  assert.throws(() => checkUpgrade('1.4.0', '2.0.0'), /no migration between major versions[\s\S]*standards uninstall[\s\S]*install again/);
});

// Check the installed entry points. These assertions cover which instructions
// reach the clients. Following those instructions takes a separate live trial.
test('both clients receive the shared memory rules and the instructions for each role', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const instructions = async (file) => (await read(root, file)).replace(/\s+/g, ' ');
  const agents = await instructions('AGENTS.md');
  assert.match(agents, /standards-memory\/cycles\/.*standards-memory\/notes\//);
  assert.match(agents, /Git ignores.*Still applies.*Rejected/);
  assert.match(agents, /Project Memory.*\.standards\/PROTOCOL\.md/);
  assert.match(await instructions('CLAUDE.md'), /@AGENTS\.md/);

  const protocol = await instructions('.standards/PROTOCOL.md');
  assert.match(protocol, /## Project Memory .*### Checking Memory .*### Adding to Memory .*### End-of-Cycle Draft /);
  assert.match(protocol, /memory\.mjs new --title/);
  assert.match(protocol, /<!-- standards:memory-draft -->.*<!-- standards:memory-draft-end -->/);
  assert.match(protocol, /Navigator's only write.*standards-memory\//);
  assert.match(await instructions('.standards/protocol/expedited.md'), /Project Memory.*resumes/);
  const decisions = await instructions('.standards/protocol/user-decisions.md');
  assert.match(decisions, /## Sign off .*End-of-Cycle Draft/);
  assert.match(decisions, /## Cancel an active cycle .*offer once.*project memory/i);
  assert.match(decisions, /## Greenfield Bootstrap Cancellation .*memory offer/);
  assert.match(await instructions('.standards/protocol/installation.md'), /offer once.*project memory.*End-of-Cycle Draft/);

  for (const base of ['.agents/skills', '.claude/skills']) {
    const skill = (role) => instructions(`${base}/${role}/SKILL.md`);
    assert.match(await skill('auditor'), /Every audit.*standards-memory\/.*Conventions and Constraints.*path.*conflict/);
    assert.match(await skill('developer'), /expedited cycle.*standards-memory\/.*resume.*planning or editing/);
    assert.match(await skill('navigator'), /only in `standards-memory\/`.*Ask before.*replaced.*Never rewrite/);
    assert.match(await instructions(`${base}/navigator/modes/assess.md`), /assessment is informal and read-only/);
    assert.match(await instructions(`${base}/navigator/modes/catch-up.md`), /Checking Memory.*replaced.*gap/);
    for (const role of ['reviewer', 'synchronizer']) {
      const text = await skill(role);
      assert.match(text, /standards-memory\/.*untracked files/, role);
      assert.match(text, /End-of-Cycle Draft.*correct, accept, or skip.*signing off/, role);
    }
  }
}));

test('both clients receive instructions for writing memory from existing files', () => fixture(async (root) => {
  await installProject({ projectRoot: root });
  const instructions = async (file) => (await read(root, file)).replace(/\s+/g, ' ');
  assert.match(await instructions('AGENTS.md'), /project memory from existing files that they name/);
  const protocol = await instructions('.standards/PROTOCOL.md');
  const [procedure, draft] = protocol.split('#### Memory from Existing Files ')[1]?.split('### End-of-Cycle Draft ') ?? [];
  assert.ok(procedure && draft, 'Missing instructions for existing files or the cycle draft');
  assert.match(procedure, /all six labels.*ask before you save either side.*memory\.mjs new --title "[^"]+" --note/i);
  assert.match(procedure, /leave out a fact that memory already holds\. [^.]*includes [^.]*draft [^.]*whether or not the user has accepted the draft/i,
    'A draft fact must count as saved even in a chat that has no record of acceptance.');
  assert.match(procedure, /leave the draft as it is[^.]*do not copy or move the fact/i,
    'Importing a matching fact must leave its only copy in the draft.');
  assert.match(procedure, /skips the draft[^.]*fact is removed with it\. [^.]*every chat, including Navigator/i,
    'A skip must remove the matched fact regardless of which chat imported the file.');
  assert.doesNotMatch(procedure, /draft holds it[^.]*saved outside the draft/i);
  assert.doesNotMatch(draft, /draft holds one of its facts|Navigator [^.]*outside the draft/i,
    'The draft instructions must not require a second copy after an import.');
  assert.match(draft, /skipping it removes the two comments and the text between them[^.]*\. [^.]*added outside the comments stays/i,
    'A separate addition must survive a skip.');
  assert.match(procedure, /add `Source`.*Never change, move, or delete a named file/);
  const guide = await instructions('.standards/bin/project-memory.md');
  assert.match(guide, /--note.*Source: `[^`]+`/);
  assert.match(guide, /do not write it in a note, even if nobody has accepted the proposal/i,
    'The project memory guide must also exclude draft facts from new notes.');
  assert.match(guide, /leave the proposal as it is\. [^.]*proposal is removed[^.]*fact goes with it/i);
  assert.match(guide, /do not create a note for a file with nothing to save/i);
  for (const base of ['.agents/skills', '.claude/skills']) {
    assert.match(await instructions(`${base}/navigator/SKILL.md`), /writing notes.*Memory from Existing Files/);
    assert.match(await instructions(`${base}/navigator/modes/catch-up.md`), /`Source`.*when the note was saved/);
  }
}));
