import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, resolve } from 'node:path';
import test from 'node:test';
import yaml from 'js-yaml';
import { nextPrereleasePackages } from './next-prerelease.mjs';

const expected = {
  '@patternfly/react-charts': '8.8.0-prerelease.0',
  '@patternfly/react-code-editor': '6.8.0-prerelease.0',
  '@patternfly/react-core': '6.8.0-prerelease.0',
  '@patternfly/react-drag-drop': '6.8.0-prerelease.0',
  '@patternfly/react-icons': '6.8.0-prerelease.0',
  '@patternfly/react-styles': '6.8.0-prerelease.0',
  '@patternfly/react-table': '6.8.0-prerelease.0',
  '@patternfly/react-templates': '6.8.0-prerelease.0',
  '@patternfly/react-tokens': '6.8.0-prerelease.0'
};
const command = resolve(import.meta.dirname, 'prepare-release.mjs');
const git = (directory, args) =>
  execFileSync('git', args, { cwd: directory, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

function fixture(scenario = '') {
  const directory = mkdtempSync(resolve(process.env.RUNNER_TEMP || tmpdir(), 'next-prerelease-test-'));
  const repository = resolve(directory, 'repo');
  mkdirSync(repository);
  git(directory, ['init', '--bare', 'remote.git']);
  git(repository, ['init', '--initial-branch=main']);
  git(repository, ['config', 'user.email', 'release-test@example.com']);
  git(repository, ['config', 'user.name', 'Release test']);
  git(repository, ['config', 'commit.gpgsign', 'false']);
  git(repository, ['config', 'tag.gpgsign', 'false']);
  git(repository, ['config', 'core.hooksPath', '/dev/null']);
  git(repository, ['remote', 'add', 'origin', resolve(directory, 'remote.git')]);

  const packages = [];
  // Dependency-first order is intentionally different from the release allowlist.
  const names = [
    '@patternfly/react-styles',
    '@patternfly/react-tokens',
    '@patternfly/react-icons',
    ...Object.keys(expected).filter((name) => !/react-(styles|tokens|icons)$/.test(name)),
    '@patternfly/react-docs',
    'eslint-plugin-patternfly-react',
    '@patternfly/react-integration'
  ];
  for (const name of names) {
    const location = resolve(repository, 'packages', basename(name));
    mkdirSync(location, { recursive: true });
    const original = readFileSync(
      resolve(import.meta.dirname, '..', 'packages', basename(name), 'package.json'),
      'utf8'
    );
    const manifest = JSON.parse(original);
    if (name === '@patternfly/react-core' && scenario === 'invalid-version') manifest.version = 'not-a-version';
    if (name === '@patternfly/react-core' && scenario === 'private-package') manifest.private = true;
    writeFileSync(resolve(location, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    if (name !== '@patternfly/react-core' || scenario !== 'missing-package') packages.push({ name, location });
  }
  if (scenario === 'real-pack') {
    writeFileSync(
      resolve(repository, 'package.json'),
      JSON.stringify({ private: true, packageManager: 'yarn@4.7.0', workspaces: ['packages/*'] })
    );
    writeFileSync(resolve(repository, 'yarn.lock'), '');
  }
  writeFileSync(resolve(repository, 'fixture-packages.json'), JSON.stringify(packages));
  writeFileSync(resolve(repository, 'LICENSE'), 'test license');
  mkdirSync(resolve(repository, 'bin'));
  const yarn = resolve(repository, 'bin/yarn');
  const realYarn = scenario === 'real-pack' ? execFileSync('which', ['yarn'], { encoding: 'utf8' }).trim() : '';
  writeFileSync(
    yarn,
    `#!/usr/bin/env node
const fs = require('node:fs');
const args = process.argv.slice(2);
const packages = JSON.parse(fs.readFileSync('fixture-packages.json'));
if (args.includes('list')) {
  console.log(JSON.stringify(packages.map(pkg => ({ ...pkg, ...JSON.parse(fs.readFileSync(pkg.location + '/package.json')) }))));
} else if (args.includes('pack')) {
  const pkg = packages.find(pkg => pkg.name === args[1]);
  const manifest = JSON.parse(fs.readFileSync(pkg.location + '/package.json'));
  require('node:assert/strict').ok(manifest.gitHead);
  require('node:assert/strict').equal(fs.readFileSync(pkg.location + '/LICENSE', 'utf8'), 'test license');
  if (${JSON.stringify(scenario)} === 'real-pack') {
    require('node:child_process').execFileSync(${JSON.stringify(realYarn)}, args, { stdio: 'inherit' });
  } else {
    fs.writeFileSync(args.at(-1), JSON.stringify(manifest));
  }
} else {
  console.error('Unexpected Yarn invocation:', args);
  process.exit(99);
}
`
  );
  chmodSync(yarn, 0o755);
  git(repository, ['add', '.']);
  git(repository, ['commit', '-m', 'fix: fixture (#123)']);
  git(repository, ['push', 'origin', 'main']);
  if (scenario === 'dirty-tree') writeFileSync(resolve(repository, 'LICENSE'), 'uncommitted');
  if (scenario === 'stale-head') git(repository, ['commit', '--allow-empty', '-m', 'unpushed change']);
  if (scenario === 'existing-tag') {
    git(repository, ['tag', '-a', '@patternfly/react-core@6.8.0-prerelease.0', '-m', 'existing']);
  }
  return { directory, repository, packages };
}

function prepare({ directory, repository }, overrides = {}) {
  const release = mkdtempSync(resolve(directory, 'release-'));
  const result = spawnSync(process.execPath, [command], {
    cwd: repository,
    encoding: 'utf8',
    env: {
      ...process.env,
      PATH: `${resolve(repository, 'bin')}:${process.env.PATH}`,
      RELEASE_DIR: release,
      GITHUB_OUTPUT: resolve(directory, 'github-output'),
      GITHUB_REF_NAME: 'main',
      RELEASE_TYPE: 'next-minor',
      ...overrides
    }
  });
  return { ...result, release };
}

const manifests = ({ packages }) =>
  Object.fromEntries(
    packages.map(({ name, location }) => [name, readFileSync(resolve(location, 'package.json'), 'utf8')])
  );

test('the next-minor allowlist contains exactly the nine requested React packages', () => {
  assert.deepEqual(nextPrereleasePackages, Object.keys(expected));
});

test('next-minor prepares all nine archives, preserves excluded packages, and pushes scoped Git refs', () => {
  const state = fixture();
  const before = manifests(state);
  const initialHead = git(state.repository, ['rev-parse', 'HEAD']);
  const result = prepare(state);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  const head = git(state.repository, ['rev-parse', 'HEAD']);
  assert.notEqual(head, initialHead);
  assert.equal(git(state.repository, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s/)[0], head);
  const changed = git(state.repository, ['diff', '--name-only', initialHead, head]).split('\n');
  assert.deepEqual(
    changed.sort(),
    Object.keys(expected)
      .map((name) => `packages/${basename(name)}/package.json`)
      .sort()
  );
  for (const [name, original] of Object.entries(before)) {
    const after = readFileSync(resolve(state.repository, 'packages', basename(name), 'package.json'), 'utf8');
    if (!expected[name]) {
      assert.equal(after, original, name);
      continue;
    }
    assert.deepEqual(JSON.parse(after), { ...JSON.parse(original), version: expected[name] });
    assert.equal(git(state.repository, ['rev-parse', `${name}@${expected[name]}^{commit}`]), head);
    assert(git(state.repository, ['ls-remote', '--tags', 'origin', `refs/tags/${name}@${expected[name]}`]));
  }
  assert.equal(git(state.repository, ['tag', '--list']).split('\n').length, 9);
  assert.equal(git(state.repository, ['status', '--porcelain']), '');
  const files = readdirSync(result.release)
    .filter((file) => file.endsWith('.tgz'))
    .sort();
  assert.equal(files.length, 9);
  const archives = files.map((file) => JSON.parse(readFileSync(resolve(result.release, file))));
  assert.deepEqual(
    archives.map(({ name }) => name),
    state.packages.filter(({ name }) => expected[name]).map(({ name }) => name)
  );
  for (const archive of archives) {
    assert.equal(archive.version, expected[archive.name]);
    assert.equal(archive.gitHead, head);
  }
  assert.equal(readFileSync(resolve(state.directory, 'github-output'), 'utf8'), 'has-packages=true\npr-number=123\n');

  // A retry at the original workflow SHA must not increment the next minor again.
  git(state.repository, ['checkout', '--detach', initialHead]);
  const retry = prepare(state);
  assert.notEqual(retry.status, 0);
  assert.match(retry.stderr, /main has moved/);
  assert.equal(git(state.repository, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s/)[0], head);
});

test('real Yarn archives resolve all nine package versions and their workspace dependency ranges', () => {
  const state = fixture('real-pack');
  const before = manifests(state);
  const result = prepare(state);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  const archives = readdirSync(result.release)
    .filter((file) => file.endsWith('.tgz'))
    .sort();
  assert.equal(archives.length, 9);
  for (const file of archives) {
    const manifest = JSON.parse(
      execFileSync('tar', ['-xOf', resolve(result.release, file), 'package/package.json'], { encoding: 'utf8' })
    );
    assert.equal(manifest.version, expected[manifest.name]);
    assert.equal(manifest.gitHead, git(state.repository, ['rev-parse', 'HEAD']));
    const original = JSON.parse(before[manifest.name]);
    for (const section of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
      for (const [name, range] of Object.entries(original[section] || {})) {
        assert.equal(manifest[section][name], range === 'workspace:^' ? `^${expected[name]}` : range);
      }
    }
    assert.doesNotMatch(JSON.stringify(manifest), /workspace:/);
  }
  for (const [name, original] of Object.entries(before)) {
    if (!expected[name]) {
      assert.equal(
        readFileSync(resolve(state.repository, 'packages', basename(name), 'package.json'), 'utf8'),
        original
      );
    }
  }
  assert.equal(git(state.repository, ['status', '--porcelain']), '');
});

for (const [scenario, message, overrides] of [
  ['missing-package', /Expected exactly one workspace/],
  ['private-package', /Invalid public workspace manifest/],
  ['invalid-version', /Expected a stable or prerelease version/],
  ['dirty-tree', /clean working tree/],
  ['stale-head', /main has moved/],
  ['existing-tag', /Release tag already exists/],
  ['wrong-branch', /must run on main/, { GITHUB_REF_NAME: 'v5' }],
  ['unknown-type', /Unknown release type/, { RELEASE_TYPE: 'typo' }]
]) {
  test(`next-minor fails before changing manifests or refs: ${scenario}`, () => {
    const state = fixture(scenario);
    const before = manifests(state);
    const head = git(state.repository, ['rev-parse', 'HEAD']);
    const tags = git(state.repository, ['tag', '--list']);
    const result = prepare(state, overrides);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, message);
    assert.deepEqual(manifests(state), before);
    assert.equal(git(state.repository, ['rev-parse', 'HEAD']), head);
    assert.equal(git(state.repository, ['tag', '--list']), tags);
    assert.deepEqual(readdirSync(result.release), []);
  });
}

test('manual next-minor reuses prerelease publishing with no stable tag or additional OIDC access', () => {
  const workflow = yaml.load(readFileSync(new URL('./workflows/release.yml', import.meta.url), 'utf8'));
  const input = workflow.on.workflow_dispatch.inputs['release-type'];
  assert.equal(input.default, 'prerelease');
  assert.deepEqual(input.options, ['prerelease', 'next-minor']);
  assert.deepEqual(workflow.on.push.branches, ['main']);
  assert.equal(workflow.concurrency['cancel-in-progress'], false);
  const prepare = workflow.jobs.prepare.steps.find((step) => step.id === 'prepare');
  assert.equal(prepare.env.RELEASE_TYPE, "${{ inputs.release-type || 'prerelease' }}");
  assert.deepEqual(workflow.jobs.prepare.permissions, { contents: 'read' });
  assert.deepEqual(workflow.jobs.publish.permissions, { contents: 'read', 'id-token': 'write' });
  assert.match(workflow.jobs.publish.steps.at(-1).run, /--tag prerelease/);
  assert.doesNotMatch(workflow.jobs.publish.steps.at(-1).run, /--tag latest/);
});
