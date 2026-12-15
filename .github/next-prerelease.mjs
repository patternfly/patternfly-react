import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Deliberately exclude docs, ESLint, private tooling, and the separately released CSS package.
export const nextPrereleasePackages = Object.freeze([
  '@patternfly/react-charts',
  '@patternfly/react-code-editor',
  '@patternfly/react-core',
  '@patternfly/react-drag-drop',
  '@patternfly/react-icons',
  '@patternfly/react-styles',
  '@patternfly/react-table',
  '@patternfly/react-templates',
  '@patternfly/react-tokens'
]);

export const run = (command, args, options = {}) => execFileSync(command, args, { encoding: 'utf8', ...options });

export function prepareNextPrerelease(packages, execute = run) {
  // A retry of an old workflow must not advance the branch a second time.
  const branch = process.env.GITHUB_REF_NAME || execute('git', ['branch', '--show-current']).trim();
  if (branch !== 'main') {
    throw new Error('Next-minor prereleases must run on main');
  }
  if (execute('git', ['status', '--porcelain']).trim()) {
    throw new Error('Next-minor prereleases require a clean working tree');
  }
  const head = execute('git', ['rev-parse', 'HEAD']).trim();
  const remoteHead = execute('git', ['ls-remote', '--exit-code', 'origin', 'refs/heads/main']).split(/\s/)[0];
  if (head !== remoteHead) {
    throw new Error('main has moved; start a new workflow run at the current branch tip');
  }

  // Validate the entire plan before touching any package manifests or Git tags.
  const updates = nextPrereleasePackages.map((name) => {
    const matches = packages.filter((pkg) => pkg.name === name);
    if (matches.length !== 1) {
      throw new Error(`Expected exactly one workspace for ${name}`);
    }
    const pkg = matches[0];
    const path = resolve(pkg.location, 'package.json');
    const original = readFileSync(path, 'utf8');
    const manifest = JSON.parse(original);
    if (manifest.private || manifest.name !== name || manifest.version !== pkg.version) {
      throw new Error(`Invalid public workspace manifest for ${name}`);
    }
    const version = manifest.version.match(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-prerelease\.\d+)?$/);
    if (!version || !Number.isSafeInteger(Number(version[2]) + 1)) {
      throw new Error(`Expected a stable or prerelease version for ${name}: ${manifest.version}`);
    }
    const nextVersion = `${version[1]}.${Number(version[2]) + 1}.0-prerelease.0`;
    const tag = `${name}@${nextVersion}`;
    if (execute('git', ['tag', '--list', tag]).trim()) {
      throw new Error(`Release tag already exists: ${tag}`);
    }
    return { name, path, original, nextVersion, tag };
  });

  for (const { path, original, nextVersion } of updates) {
    // Preserve manifest formatting and every field other than the package version.
    writeFileSync(
      path,
      original.replace(
        /("version"\s*:\s*")[^"]+("[ \t]*[,}])/,
        (_match, prefix, suffix) => `${prefix}${nextVersion}${suffix}`
      )
    );
  }
  execute('git', ['add', '--', ...updates.map(({ path }) => path)]);
  execute(
    'git',
    [
      'commit',
      '-m',
      'chore(release): releasing packages [ci skip]',
      '-m',
      updates.map(({ name, nextVersion }) => ` - ${name}@${nextVersion}`).join('\n')
    ],
    { stdio: 'inherit' }
  );
  for (const { tag } of updates) {
    execute('git', ['tag', '-a', tag, '-m', tag]);
  }
  // Push only this release's tags, atomically with the version commit.
  execute(
    'git',
    ['push', '--atomic', 'origin', 'HEAD:refs/heads/main', ...updates.map(({ tag }) => `refs/tags/${tag}`)],
    {
      stdio: 'inherit'
    }
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const packages = JSON.parse(
    run('yarn', ['run', 'lerna', 'list', '--all', '--toposort', '--json', '--loglevel', 'silent'])
  );
  prepareNextPrerelease(packages);
}
