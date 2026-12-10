// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* global BigInt */
/* eslint-disable no-console */
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const name = 'grommet-theme-hpe';
const registry = `https://registry.npmjs.org/${name}`;
const alphaPattern = /^9\.0\.0-alpha\.([1-9]\d*)$/;
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');

function runNumber(version) {
  const match = alphaPattern.exec(version);
  if (!match) throw new Error(`Unexpected alpha version: ${version}`);
  return BigInt(match[1]);
}

function artifactPath(directory) {
  const files = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith('.tgz'));
  if (files.length !== 1)
    throw new Error('Expected exactly one candidate tarball.');
  return path.resolve(directory, files[0]);
}

function validateEvidence(metadata, bytes) {
  runNumber(metadata.version);
  if (
    metadata.package !== name ||
    metadata.sha256 !== hash(bytes) ||
    !/^[0-9a-f]{40}$/.test(metadata.commit_sha ?? '') ||
    !/^[1-9]\d*$/.test(metadata.run_id ?? '')
  ) {
    throw new Error('Candidate package, commit, run, or digest is invalid.');
  }
}

function validateRun(metadata) {
  if (
    metadata.version !== `9.0.0-alpha.${process.env.GITHUB_RUN_NUMBER}` ||
    metadata.run_id !== process.env.GITHUB_RUN_ID ||
    metadata.commit_sha !== process.env.GITHUB_SHA
  ) {
    throw new Error(
      'Candidate evidence does not match the current workflow run.',
    );
  }
}

function smoke(tarball, version) {
  const directory = fs.mkdtempSync(
    path.join(os.tmpdir(), 'theme-alpha-consumer-'),
  );
  try {
    fs.writeFileSync(
      path.join(directory, 'package.json'),
      '{"private":true}\n',
    );
    execFileSync(
      'npm',
      ['install', '--ignore-scripts', '--no-audit', '--no-fund', tarball],
      { cwd: directory, stdio: 'inherit' },
    );
    execFileSync(
      process.execPath,
      [
        '-e',
        `const p = require('${name}'); if (p.hpe?.version !== process.argv[1]) throw new Error('Unexpected theme version: ' + p.hpe?.version);`,
        version,
      ],
      { cwd: directory, stdio: 'inherit' },
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

function candidate(directory) {
  const tarball = artifactPath(directory);
  const bytes = fs.readFileSync(tarball);
  const manifest = JSON.parse(
    execFileSync('tar', ['-xOf', tarball, 'package/package.json'], {
      encoding: 'utf8',
    }),
  );
  const metadata = {
    package: manifest.name,
    version: manifest.version,
    commit_sha: manifest.grommetThemeHpeAlpha?.commit,
    run_id: manifest.grommetThemeHpeAlpha?.runId,
    sha256: hash(bytes),
  };
  validateEvidence(metadata, bytes);
  validateRun(metadata);
  const entries = new Set(
    execFileSync('tar', ['-tzf', tarball], {
      encoding: 'utf8',
    })
      .trim()
      .split('\n'),
  );
  [
    'package/dist/index.js',
    'package/dist/index.d.ts',
    'package/dist/es6/index.js',
    'package/dist/grommet-theme-hpe.json',
  ].forEach((entry) => {
    if (!entries.has(entry)) throw new Error(`Candidate is missing ${entry}.`);
  });
  smoke(tarball, metadata.version);
  fs.writeFileSync(
    path.join(directory, 'release-metadata.json'),
    `${JSON.stringify(metadata, null, 2)}\n`,
  );
  console.log(JSON.stringify(metadata));
}

export async function publishAlpha({
  metadata,
  bytes,
  getPackage,
  getTarball,
  npm,
  smokeArtifact,
  isAncestor,
  wait = (milliseconds) =>
    new Promise((resolve) => {
      setTimeout(resolve, milliseconds);
    }),
}) {
  validateEvidence(metadata, bytes);
  const number = runNumber(metadata.version);
  const temporaryTag = `ci-${metadata.run_id}`;
  const readState = async () => {
    const state = await getPackage();
    if (!state.versions || !state['dist-tags']) {
      throw new Error('Registry metadata is missing versions or dist-tags.');
    }
    return state;
  };
  const waitForState = async (matches, message) => {
    for (let attempt = 0; attempt <= 60; attempt += 1) {
      // Registry checks and delays must run sequentially.
      // eslint-disable-next-line no-await-in-loop
      const state = await readState();
      if (matches(state)) return state;
      // eslint-disable-next-line no-await-in-loop
      if (attempt < 60) await wait(5000);
    }
    throw new Error(message);
  };
  let state = await readState();
  if (
    state['dist-tags'][temporaryTag] &&
    state['dist-tags'][temporaryTag] !== metadata.version
  ) {
    throw new Error(`Temporary tag ${temporaryTag} points to another version.`);
  }
  if (!state.versions[metadata.version]) {
    await npm([
      'publish',
      '--ignore-scripts',
      '--access',
      'public',
      '--tag',
      temporaryTag,
    ]);
  }
  if (!state.versions[metadata.version]?.dist?.tarball)
    state = await waitForState(
      (next) => !!next.versions[metadata.version]?.dist?.tarball,
      'Published candidate is not visible in the registry after five minutes.',
    );
  const published = state.versions[metadata.version];
  if (
    published.grommetThemeHpeAlpha?.commit !== metadata.commit_sha ||
    published.grommetThemeHpeAlpha?.runId !== metadata.run_id
  ) {
    throw new Error(
      'Registry metadata does not match the candidate commit and run.',
    );
  }
  const registryBytes = await getTarball(published.dist.tarball);
  if (hash(registryBytes) !== metadata.sha256) {
    throw new Error('Registry tarball does not match the candidate artifact.');
  }
  await smokeArtifact(registryBytes, metadata.version);

  state = await readState();
  const current = state['dist-tags'].alpha;
  let advance = !current;
  if (current) {
    const currentNumber = runNumber(current);
    const currentCommit = state.versions[current]?.grommetThemeHpeAlpha?.commit;
    if (!/^[0-9a-f]{40}$/.test(currentCommit ?? '')) {
      throw new Error('Current alpha version has no valid source commit.');
    }
    if (currentCommit === metadata.commit_sha) {
      advance = currentNumber < number;
    } else if (await isAncestor(currentCommit, metadata.commit_sha)) {
      advance = true;
    } else if (!(await isAncestor(metadata.commit_sha, currentCommit))) {
      throw new Error(
        'Alpha candidate and current tag have unrelated commit histories.',
      );
    }
  }
  if (advance) {
    await npm(['dist-tag', 'add', `${name}@${metadata.version}`, 'alpha']);
    state = await waitForState(
      (next) => next['dist-tags'].alpha === metadata.version,
      'Registry alpha tag does not point to the published version after five minutes.',
    );
  }
  if (state['dist-tags'][temporaryTag] === metadata.version) {
    await npm(['dist-tag', 'rm', name, temporaryTag]);
  } else if (state['dist-tags'][temporaryTag]) {
    throw new Error(`Temporary tag ${temporaryTag} changed unexpectedly.`);
  }
  return { version: metadata.version, alpha: state['dist-tags'].alpha };
}

async function request(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok)
    throw new Error(`Registry request failed: ${response.status} ${url}`);
  return response;
}

async function publish(directory) {
  const metadata = JSON.parse(
    fs.readFileSync(path.join(directory, 'release-metadata.json')),
  );
  const tarball = artifactPath(directory);
  validateRun(metadata);
  const result = await publishAlpha({
    metadata,
    bytes: fs.readFileSync(tarball),
    getPackage: async () => (await request(registry)).json(),
    getTarball: async (url) => {
      const parsed = new URL(url);
      if (
        parsed.protocol !== 'https:' ||
        parsed.hostname !== 'registry.npmjs.org'
      ) {
        throw new Error(`Unexpected registry tarball URL: ${url}`);
      }
      return Buffer.from(await (await request(url)).arrayBuffer());
    },
    isAncestor: async (ancestor, descendant) => {
      const gitResult = spawnSync('git', [
        'merge-base',
        '--is-ancestor',
        ancestor,
        descendant,
      ]);
      if (gitResult.status === 0) return true;
      if (gitResult.status === 1) return false;
      throw new Error(
        `Unable to compare commits: ${gitResult.stderr?.toString() || gitResult.error}`,
      );
    },
    npm: async (args) => {
      execFileSync('npm', args[0] === 'publish' ? [...args, tarball] : args, {
        stdio: 'inherit',
      });
    },
    smokeArtifact: async (bytes, version) => {
      const smokeDirectory = fs.mkdtempSync(
        path.join(os.tmpdir(), 'theme-alpha-tarball-'),
      );
      try {
        const downloaded = path.join(smokeDirectory, 'package.tgz');
        fs.writeFileSync(downloaded, bytes);
        smoke(downloaded, version);
      } finally {
        fs.rmSync(smokeDirectory, { recursive: true, force: true });
      }
    },
  });
  console.log(
    JSON.stringify({
      ...result,
      commit_sha: metadata.commit_sha,
      sha256: metadata.sha256,
    }),
  );
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      `## Theme alpha\n\n- Version: ${result.version}\n- Alpha tag: ${result.alpha}\n- Commit: ${metadata.commit_sha}\n- SHA-256: ${metadata.sha256}\n`,
    );
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const [action, directory] = process.argv.slice(2);
  Promise.resolve()
    .then(() => {
      if (!directory) throw new Error('An artifact directory is required.');
      if (action === 'candidate') return candidate(directory);
      if (action === 'publish') return publish(directory);
      throw new Error(`Unknown action: ${action}`);
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}
