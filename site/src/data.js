export const photos = Array.from({ length: 9 }, (_, i) => 'photos/' + (i + 1) + '.jpg');
export const scenes = [
  { id: 'home', at: 0, name: ['首页', 'Home'] },
  { id: 'music', at: 2.82, name: ['nsh-music', 'nsh-music'] },
  { id: 'game', at: 4.91, name: ['长夜守望者', 'The Long Watch'] },
  { id: 'source', at: 6.84, name: ['开源贡献', 'Open source'] },
  { id: 'about', at: 8.83, name: ['关于我', 'About'] },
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
];
export const repos = [
  {
    name: 'nsh',
    owner: 'longbridge',
    description: [
      '为 macOS 浮窗修复键盘焦点顺序，并给 nsh check 增加漏译和占位符检查。',
      'I fixed keyboard navigation in macOS popovers and added translation checks to nsh check.',
    ],
    links: [
      ['PR #5774', 'https://github.com/longbridge/nsh/pull/5774'],
      ['PR #3521', 'https://github.com/longbridge/nsh/pull/3521'],
    ],
    notes: ['macOS · Tab order', 'i18n · Missing keys'],
  },
  {
    name: 'mygo',
    slug: 'mygo-music',
    owner: 'egoist',
    related: ['MyGo', 'https://github.com/egoist/mygo'],
    description: [
      '在 MyGo Music 中复现封面重复下载和长音频频谱占用过多内存的问题，并提交测试方法。',
      'I documented duplicate artwork downloads and excessive memory use for long audio in MyGo Music.',
    ],
    links: [
      ['Issue #18', 'https://github.com/egoist/mygo-music/issues/18'],
      ['Issue #19', 'https://github.com/egoist/mygo-music/issues/19'],
    ],
    notes: ['Artwork · Cache reuse', 'Audio · Spectrum history'],
  },
  {
    name: 'dsh-opencode-go',
    owner: 'Duskriver',
    description: [
      '把 OpenCode Go 接入 DeepSeek Harness。在会话里看剩余额度，在侧边栏切换账号、回顾用量。',
      'My DeepSeek Harness plugin connects OpenCode Go and puts quota estimates and account switching inside the editor.',
    ],
    links: [
      ['GitHub', 'https://github.com/Duskriver/dsh-opencode-go'],
      ['PR #31', 'https://github.com/Duskriver/dsh-opencode-go/pull/31'],
    ],
    notes: ['OpenCode Go · Models', 'DSH · Usage & accounts'],
  },
];
