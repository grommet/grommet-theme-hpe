// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
// Node requires the extension for relative ES module imports.
// eslint-disable-next-line import/extensions
import { publishAlpha } from './publish-alpha.mjs';

function fixture(current = '9.0.0-alpha.1') {
  const bytes = Buffer.from('candidate');
  const commits = ['a'.repeat(40), 'b'.repeat(40), 'c'.repeat(40)];
  const metadata = {
    package: 'grommet-theme-hpe',
    version: '9.0.0-alpha.2',
    run_id: '42',
    commit_sha: commits[1],
    sha256: createHash('sha256').update(bytes).digest('hex'),
  };
  const state = {
    versions: {
      [current]: {
        grommetThemeHpeAlpha: {
          commit: current === '9.0.0-alpha.3' ? commits[2] : commits[0],
        },
      },
    },
    'dist-tags': { latest: '8.3.2', alpha: current },
  };
  const commands = [];
  const options = {
    metadata,
    bytes,
    getPackage: async () => structuredClone(state),
    getTarball: async () => bytes,
    smokeArtifact: async () => {},
    wait: async () => {},
    isAncestor: async (a, b) => commits.indexOf(a) < commits.indexOf(b),
    npm: async (args) => {
      commands.push(args);
      if (args[0] === 'publish') {
        state.versions[metadata.version] = {
          dist: { tarball: 'registry-url' },
          grommetThemeHpeAlpha: {
            commit: metadata.commit_sha,
            runId: metadata.run_id,
          },
        };
        state['dist-tags']['ci-42'] = metadata.version;
      } else if (args[1] === 'add') {
        state['dist-tags'].alpha = metadata.version;
      } else if (args[1] === 'rm') {
        delete state['dist-tags']['ci-42'];
      }
    },
  };
  return { options, state, commands, commits };
}

describe('alpha publication', () => {
  it('publishes the tested artifact and advances only alpha', async () => {
    const { options, state, commands } = fixture();
    await publishAlpha(options);
    assert.equal(state['dist-tags'].alpha, options.metadata.version);
    assert.equal(state['dist-tags'].latest, '8.3.2');
    assert.equal(state['dist-tags']['ci-42'], undefined);
    assert.deepEqual(
      commands.map((args) => args.slice(0, 2)),
      [
        ['publish', '--ignore-scripts'],
        ['dist-tag', 'add'],
        ['dist-tag', 'rm'],
      ],
    );
  });

  it('orders candidates by commit ancestry instead of completion or run number', async () => {
    const older = fixture('9.0.0-alpha.3');
    await publishAlpha(older.options);
    assert.equal(older.state['dist-tags'].alpha, '9.0.0-alpha.3');
    assert.equal(older.state['dist-tags']['ci-42'], undefined);

    const newer = fixture('9.0.0-alpha.3');
    const [previousCommit] = newer.commits;
    newer.state.versions['9.0.0-alpha.3'].grommetThemeHpeAlpha.commit =
      previousCommit;
    await publishAlpha(newer.options);
    assert.equal(newer.state['dist-tags'].alpha, '9.0.0-alpha.2');
  });

  it('creates the first alpha tag and handles reruns of the same commit', async () => {
    const first = fixture();
    delete first.state['dist-tags'].alpha;
    await publishAlpha(first.options);
    assert.equal(
      first.state['dist-tags'].alpha,
      first.options.metadata.version,
    );

    const rerun = fixture('9.0.0-alpha.3');
    rerun.state.versions['9.0.0-alpha.3'].grommetThemeHpeAlpha.commit =
      rerun.options.metadata.commit_sha;
    await publishAlpha(rerun.options);
    assert.equal(rerun.state['dist-tags'].alpha, '9.0.0-alpha.3');
  });

  it('reuses an identical published candidate after partial failure', async () => {
    const { options, state, commands } = fixture();
    state.versions[options.metadata.version] = {
      dist: { tarball: 'registry-url' },
      grommetThemeHpeAlpha: {
        commit: options.metadata.commit_sha,
        runId: options.metadata.run_id,
      },
    };
    state['dist-tags']['ci-42'] = options.metadata.version;
    await publishAlpha(options);
    assert.equal(
      commands.some((args) => args[0] === 'publish'),
      false,
    );
    assert.equal(state['dist-tags'].alpha, options.metadata.version);
    assert.equal(state['dist-tags']['ci-42'], undefined);
  });

  it('waits for registry propagation after publication and alpha promotion', async () => {
    const { options, state } = fixture();
    const { getPackage, npm } = options;
    let publishedReads = 0;
    let promotedReads = 0;
    let phase = 'initial';
    options.npm = async (args) => {
      await npm(args);
      if (args[0] === 'publish') phase = 'published';
      if (args[1] === 'add') phase = 'promoted';
    };
    options.getPackage = async () => {
      const result = await getPackage();
      if (phase === 'published') {
        if (publishedReads < 10)
          delete result.versions[options.metadata.version];
        publishedReads += 1;
      }
      if (phase === 'promoted') {
        if (promotedReads < 2) result['dist-tags'].alpha = '9.0.0-alpha.1';
        promotedReads += 1;
      }
      return result;
    };
    await publishAlpha(options);
    assert.ok(publishedReads >= 11);
    assert.ok(promotedReads >= 3);
    assert.equal(state['dist-tags'].alpha, options.metadata.version);
    assert.equal(state['dist-tags']['ci-42'], undefined);
  });

  it('fails without removing the temporary tag if alpha never becomes visible', async () => {
    const { options, state, commands } = fixture();
    const { getPackage, npm } = options;
    let promoted = false;
    options.npm = async (args) => {
      await npm(args);
      if (args[1] === 'add') promoted = true;
    };
    options.getPackage = async () => {
      const result = await getPackage();
      if (promoted) result['dist-tags'].alpha = '9.0.0-alpha.1';
      return result;
    };
    await assert.rejects(publishAlpha(options), /after five minutes/);
    assert.equal(state['dist-tags']['ci-42'], options.metadata.version);
    assert.equal(
      commands.some((args) => args[1] === 'rm'),
      false,
    );
  });

  it('does not promote a candidate that never becomes visible', async () => {
    const { options, state, commands } = fixture();
    const { getPackage } = options;
    options.getPackage = async () => {
      const result = await getPackage();
      delete result.versions[options.metadata.version];
      return result;
    };
    await assert.rejects(publishAlpha(options), /not visible.*five minutes/);
    assert.equal(state['dist-tags'].alpha, '9.0.0-alpha.1');
    assert.equal(state['dist-tags']['ci-42'], options.metadata.version);
    assert.equal(
      commands.some((args) => args[1] === 'add'),
      false,
    );
  });

  ['bytes', 'metadata', 'consumer'].forEach((failure) => {
    it(`does not promote a candidate with a ${failure} failure`, async () => {
      const { options, state, commands } = fixture();
      if (failure === 'bytes')
        options.getTarball = async () => Buffer.from('different');
      if (failure === 'metadata') {
        state.versions[options.metadata.version] = {
          dist: { tarball: 'registry-url' },
          grommetThemeHpeAlpha: { commit: 'a'.repeat(40), runId: '42' },
        };
      }
      if (failure === 'consumer')
        options.smokeArtifact = async () => {
          throw new Error('consumer failed');
        };
      await assert.rejects(publishAlpha(options));
      assert.equal(state['dist-tags'].alpha, '9.0.0-alpha.1');
      assert.equal(
        commands.some((args) => args[1] === 'add'),
        false,
      );
    });
  });

  it('fails closed on invalid evidence, registry errors, or unrelated histories', async () => {
    const invalid = fixture();
    invalid.options.metadata.sha256 = 'wrong';
    await assert.rejects(publishAlpha(invalid.options), /invalid/);
    assert.deepEqual(invalid.commands, []);

    const missing = fixture();
    missing.options.getPackage = async () => ({ versions: {} });
    await assert.rejects(
      publishAlpha(missing.options),
      /missing versions or dist-tags/,
    );
    assert.deepEqual(missing.commands, []);

    const badTag = fixture('9.0.0-beta.1');
    await assert.rejects(
      publishAlpha(badTag.options),
      /Unexpected alpha version/,
    );
    assert.equal(badTag.state['dist-tags'].alpha, '9.0.0-beta.1');

    const unrelated = fixture();
    unrelated.options.isAncestor = async () => false;
    await assert.rejects(
      publishAlpha(unrelated.options),
      /unrelated commit histories/,
    );
    assert.equal(unrelated.state['dist-tags'].alpha, '9.0.0-alpha.1');
  });

  it('does not replace a temporary tag belonging to another version', async () => {
    const { options, state, commands } = fixture();
    state['dist-tags']['ci-42'] = '9.0.0-alpha.9';
    await assert.rejects(publishAlpha(options), /points to another version/);
    assert.deepEqual(commands, []);
  });
});

it('keeps publication gated and separate from candidate creation', () => {
  const workflow = readFileSync(
    new URL('../.github/workflows/publish-alpha.yml', import.meta.url),
    'utf8',
  );
  const [candidate, publish] = workflow.split('\n  publish:\n');
  assert.match(candidate, /push:\s+branches:\s+- v9\.0\.0-alpha/);
  assert.doesNotMatch(candidate, /id-token: write/);
  assert.match(publish, /needs: candidate/);
  assert.match(publish, /vars\.THEME_ALPHA_PUBLISH_ENABLED == 'true'/);
  assert.match(publish, /github\.ref == 'refs\/heads\/v9\.0\.0-alpha'/);
  assert.match(publish, /queue: max/);
  assert.match(publish, /id-token: write/);
});
