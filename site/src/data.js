import stats from './github-stats.json' with { type: 'json' };

export const photos = Array.from({ length: 9 }, (_, i) => 'photos/' + (i + 1) + '.jpg');
export const scenes = [
  { id: 'home', at: 0, name: ['首页', 'Home'] },
  { id: 'music', at: 2.82, name: ['nsh-music', 'nsh-music'] },
  { id: 'game', at: 4.91, name: ['长夜守望者', 'The Long Watch'] },
  { id: 'source', at: 6.84, name: ['开源贡献', 'Open source'] },
  { id: 'agent', at: 8.84, name: ['Agent 工具', 'Agent tools'] },
  { id: 'about', at: 10.83, name: ['关于我', 'About'] },
];
export const projects = [
  {
    ...scenes[1],
    url: 'https://github.com/Duskriver/nsh-music',
    shots: [
      ['music-0', '音乐库', 'Library'],
      ['music-1', '正在播放', 'Now playing'],
    ],
  },
  {
    ...scenes[2],
    url: 'https://github.com/eiddiedev/gamejam_mj',
    shots: [
      ['the-long-watch', '标题画面', 'Title screen'],
      ['watermill-day', '白天整备', 'Daybreak'],
      ['charcoal-kilns-night', '夜里守火', 'Night watch'],
    ],
  },
  {
    ...scenes[4],
    name: ['dsh-opencode-go', 'dsh-opencode-go'],
    url: 'https://github.com/Duskriver/dsh-opencode-go',
    stars: stats.agent.stars,
    shots: [
      ['agent-0', '控制台', 'Console'],
      ['agent-1', '用量趋势', 'Usage'],
      ['agent-2', '会话界面', 'Chat'],
    ],
  },
];
const { submitted, merged, groups } = stats.nsh;
const nshPRs = 'https://github.com/longbridge/nsh/pulls?q=is%3Apr+author%3ADuskriver';

export const repos = [
  {
    name: 'nsh',
    owner: 'longbridge',
    mergedGroups: Object.entries(groups),
    summary: `${merged} merged PRs`,
    author: 'Duskriver',
    related: ['Issues', 'https://github.com/longbridge/nsh/issues?q=is%3Aissue+author%3ADuskriver'],
    description: [
      '我优化了编辑器和终端的性能，改进了跨平台交互，也完善了构建工具、自动化测试和翻译检查。',
      'I improved editor and terminal performance, refined desktop and mobile controls, and worked on build tools, testing and translation checks.',
    ],
    links: [
      [`全部 PR (${submitted})`, nshPRs, `All PRs (${submitted})`],
      [`已合并 (${merged})`, nshPRs + '+is%3Amerged', `Merged (${merged})`],
    ],
  },
  {
    name: 'mygo',
    slug: 'mygo-music',
    owner: 'egoist',
    related: ['全部 Issue', 'https://github.com/egoist/mygo-music/issues?q=is%3Aissue+author%3ADuskriver', 'All issues'],
    description: [
      '我在 MyGo Music 中复现了搜索建议错位、封面重复下载和长音频频谱占用过多内存等问题，提交了复现步骤。',
      'I reported stale search suggestions, duplicate cover downloads and high memory use during long audio playback in MyGo Music.',
    ],
    links: [
      ['Issue #18', 'https://github.com/egoist/mygo-music/issues/18'],
      ['Issue #19', 'https://github.com/egoist/mygo-music/issues/19'],
    ],
    notes: ['Artwork · Cache reuse', 'Audio · Spectrum history'],
  },
  {
    name: 'EDReading',
    owner: 'eiddiedev',
    description: [
      '我把 3D 模型放进精选文章，让正文沿着模型的轮廓重新排版，并优化了阅读时的渲染性能。',
      'I added 3D models to featured articles, made the text wrap around their contours and improved rendering performance.',
    ],
    links: [
      ['8621fe9', 'https://github.com/eiddiedev/EDReading/commit/8621fe962e441010e3c5e5a19932be31b2532794'],
      ['bba9545', 'https://github.com/eiddiedev/EDReading/commit/bba95453f8fced7053acaff32957cbd60fe223a7'],
    ],
    related: ['GitHub', 'https://github.com/eiddiedev/EDReading'],
    notes: ['3D · Text wrapping', 'Reading · Performance'],
  },
  {
    name: 'codex',
    owner: 'oil-oil',
    description: [
      '我在 oil-oil/codex 中提出并完成了脚本清理，移除闲置的抠图脚本和对应说明，保留了截图对比功能。',
      'I removed an unused background removal script and its instructions from oil-oil/codex while keeping screenshot comparisons intact.',
    ],
    links: [
      ['PR #5', 'https://github.com/oil-oil/codex/pull/5'],
      ['Issue #4', 'https://github.com/oil-oil/codex/issues/4'],
    ],
    notes: ['Scripts · Cleanup', 'Docs · Skill workflow'],
  },
];
