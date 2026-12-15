import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const repo = 'longbridge/nsh';
const author = 'Duskriver';
const plugin = author + '/dsh-opencode-go';
const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;

export async function fetchStars(request = fetch) {
  const response = await request('https://api.github.com/repos/' + plugin, {
    headers, signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw Error('GitHub repository returned HTTP ' + response.status);
  const { full_name, stargazers_count: stars } = await response.json();
  if (full_name !== plugin || !Number.isSafeInteger(stars) || stars < 0) {
    throw Error('Invalid GitHub star count for ' + plugin);
  }
  return stars;
}

// First match wins. Keep the totals independent of how PRs are categorized.
const areas = [
  ['Testing & i18n', /\b(testing|tests?|i18n|translations?|locales?)\b/i],
  ['Performance', /\b(perf|performance|optimi[sz]e|reuse|redundant|rescanning|one pass|once per|skip unchanged|reduce peak|pre-render)\b|^plot: index|^bundler: follow importers/i],
  ['Build & CLI', /\b(build|cli|bundler|toolchain|packaging|quickjs bindings)\b/i],
  ['Platform & UI', /\b(android|ios|macos|windows|linux|mobile|desktop|platform|ui|menu|slider|text|animation|list|views?|controls?|rust extensions)\b/i],
];

export async function fetchStats(request = fetch) {
  const url = new URL('https://api.github.com/search/issues');
  const query = `repo:${repo} is:pr author:${author}`;
  url.search = new URLSearchParams({
    q: query,
    sort: 'created',
    order: 'asc',
    per_page: '100',
  });

  const seen = new Set();
  const groups = { Performance: 0, 'Platform & UI': 0, 'Build & CLI': 0, 'Testing & i18n': 0 };
  let submitted;
  let merged = 0;
  let offset = 0;
  for (let page = 1; ; page++) {
    url.searchParams.set('page', page);
    const response = await request(url.href, { headers, signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw Error('GitHub search returned HTTP ' + response.status);
    const { total_count, incomplete_results, items } = await response.json();
    submitted ??= total_count;
    if (
      !Number.isInteger(submitted) || submitted < 1 || total_count !== submitted - offset ||
      incomplete_results !== false || !Array.isArray(items) || !items.length
    ) {
      throw Error('Incomplete or inconsistent GitHub search results');
    }
    for (const pr of items) {
      const mergedAt = pr.pull_request?.merged_at;
      if (
        !Number.isInteger(pr.number) || seen.has(pr.number) || typeof pr.title !== 'string' ||
        pr.user?.login !== author || pr.html_url !== `https://github.com/${repo}/pull/${pr.number}` ||
        (mergedAt !== null && !Number.isFinite(Date.parse(mergedAt)))
      ) {
        throw Error('Unexpected or duplicate PR #' + pr.number);
      }
      seen.add(pr.number);
      if (!mergedAt) continue;
      merged++;
      const area = areas.find(([, pattern]) => pattern.test(pr.title))?.[0] ?? 'Other';
      groups[area] = (groups[area] ?? 0) + 1;
    }
    if (seen.size === submitted) break;
    if (seen.size > submitted) throw Error('Unexpected PR count');
    // GitHub Search only exposes the first 1,000 results per query.
    if (page === 10) {
      url.searchParams.set('q', query + ' created:>' + items.at(-1).created_at);
      offset = seen.size;
      page = 0;
    }
  }
  return { submitted, merged, groups };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [nsh, stars] = await Promise.all([fetchStats(), fetchStars()]);
  const stats = { nsh, agent: { stars } };
  await writeFile(new URL('../src/github-stats.json', import.meta.url), JSON.stringify(stats, null, 2) + '\n');
  console.log(repo, author, nsh, plugin, stars, 'stars');
}
