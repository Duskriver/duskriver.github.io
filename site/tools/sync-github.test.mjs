import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchStats, fetchStars } from './sync-github.mjs';

test('reads stars from the plugin repository and rejects missing or invalid values', async () => {
  const full_name = 'Duskriver/dsh-opencode-go';
  for (const stars of [0, 438, 1500]) {
    assert.equal(await fetchStars(async (url) => {
      assert.equal(url, 'https://api.github.com/repos/' + full_name);
      return Response.json({ full_name, stargazers_count: stars });
    }), stars);
  }
  await assert.rejects(fetchStars(async () => Response.json({ full_name })), /Invalid/);
  await assert.rejects(fetchStars(async () => new Response(null, { status: 403 })), /HTTP 403/);
});

function pr(number, title, merged = true) {
  return {
    number, title,
    user: { login: 'Duskriver' },
    html_url: 'https://github.com/longbridge/nsh/pull/' + number,
    pull_request: { merged_at: merged ? '2026-12-12T09:00:36Z' : null },
  };
}

function page(items, total = items.length, incomplete = false) {
  return Response.json({ items, total_count: total, incomplete_results: incomplete });
}

test('counts new submissions separately from merges and handles multiple pages', async () => {
  const first = Array.from({ length: 100 }, (_, i) => pr(i + 1, 'editor: Skip unchanged rope chunks'));
  const next = [pr(101, 'cli: Build packages', false), pr(102, 'macos: Fix Tab order', false)];
  const pages = [];
  const request = async (address) => {
    const query = new URL(address).searchParams;
    assert.equal(query.get('q'), 'repo:longbridge/nsh is:pr author:Duskriver');
    assert.equal(query.get('per_page'), '100');
    pages.push(query.get('page'));
    return page(query.get('page') === '1' ? first : next, 102);
  };
  const before = await fetchStats(request);
  assert.deepEqual(pages, ['1', '2']);
  assert.equal(before.submitted, 102);
  assert.equal(before.merged, 100);
  assert.equal(before.groups.Performance, 100);
  next[1] = pr(102, 'macos: Fix Tab order');
  const after = await fetchStats(request);
  assert.equal(after.submitted, 102);
  assert.equal(after.merged, 101);
  assert.equal(after.groups['Platform & UI'], 1);
});

test('continues past the 1,000-result search limit', async () => {
  const created = '2026-12-12T08:12:12Z';
  const stats = await fetchStats(async (address) => {
    const params = new URL(address).searchParams;
    const start = (Number(params.get('page')) - 1) * 100;
    if (params.get('q').endsWith(' created:>' + created)) {
      assert.equal(start, 0);
      return page([pr(1001, 'macos: New UI')]);
    }
    return page(Array.from({ length: 100 }, (_, i) => ({
      ...pr(start + i + 1, 'cli: Build packages'), created_at: created,
    })), 1001);
  });
  assert.equal(stats.submitted, 1001);
  assert.equal(stats.merged, 1001);
});

test('each merged PR contributes to exactly one area even with an unfamiliar title', async () => {
  const stats = await fetchStats(async () => page([
    pr(1, 'cli: Support Android IDs'), pr(2, 'ios: Run tests'),
    pr(3, 'editor: Reuse unchanged lines'), pr(4, 'new feature'),
  ]));
  assert.deepEqual(stats.groups, {
    Performance: 1, 'Platform & UI': 0, 'Build & CLI': 1, 'Testing & i18n': 1, Other: 1,
  });
});

test('rejects API failures, partial results, duplicate PRs and missing merge status', async () => {
  const row = pr(1, 'test');
  await assert.rejects(fetchStats(async () => new Response(null, { status: 403 })), /HTTP 403/);
  await assert.rejects(fetchStats(async () => page([row], 1, true)), /Incomplete/);
  await assert.rejects(fetchStats(async () => page([row, row])), /duplicate/);
  await assert.rejects(fetchStats(async () => page([{ ...row, pull_request: {} }])), /Unexpected/);
  await assert.rejects(fetchStats(async () => page([])), /Incomplete/);
});
