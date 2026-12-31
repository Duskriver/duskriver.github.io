# duskriver · 唐磊

以 3D 麦金塔为主角的中英双语作品集。滚轮或触控滑动驱动镜头靠近软驱、移向曲面屏、展示作品，再拉远到联系方式。反向滚动可以回放整个过程。

[访问网站](https://duskriver.github.io/) · [部署记录](https://github.com/Duskriver/duskriver.github.io/actions/workflows/deploy.yml)

## 预览

在项目根目录执行 `npm run dev`，打开[本地预览](http://127.0.0.1:4173/)。只预览已打包页面时，电脑有 Node.js 即可。端口占用时运行 `npm run dev -- --port 4174`。

- 点击底部进度条，或按左右方向键、Page Up 和 Page Down 跳转章节。点击左上角的电脑图标可回到首页。Home 和 End 分别回到开头和结尾。
- 点击麦金塔屏幕可以进入作品、放大项目实机图或切换开源仓库。大图支持左右方向键，按 Esc 关闭。
- 点击左上墙面的照片，或用 Tab 选中后按 Enter。点击照片可看下一张，也可使用两侧箭头、键盘左右键或左右滑动循环浏览。移动鼠标时照片会随指针轻微倾斜。点击背景、右上角的关闭按钮或按 Esc，当前照片会飞回墙上。再次打开时继续浏览，刷新页面后从第 1 张开始。切换时相纸轻晃，在侧面对着镜头的一刻换图。相册左上角可关闭默认开启的音效。
- 点击简历后方的红蓝掌机，或用 Tab 选中后按 Enter，在新标签页打开[《雨上がり》暮色小巷](https://duskriver.github.io/ameagari/)。掌机屏幕展示实机截图。
- 点击键盘左侧的简历，或用 Tab 选中后按 Enter。移动鼠标或用手指拖动可以倾斜纸张。再点纸面或按 Enter，在新标签页打开单页 PDF。点击背景、右上角的关闭按钮或按 Esc 放回。
- 点击鼠标线右侧木托上的《星河之下》，卡片会飞到屏幕中央。移动鼠标或用手指拖动可以转动卡片，双击切换近景，滚轮或双指缩放。点击背景、右上角的关闭按钮或按 Esc 可放回卡片。
- 键盘操作时，按 Tab 选中卡片，再按 Enter 打开。方向键改变倾角，空格暂停或继续星空动画，Enter 切换近景，R 复位。开启「减少动态效果」时，卡片直接居中并静止。
- 右下角可开启背景音乐和开机声。右上角可切换中英文，浏览器会记住语言选择。
- 首页屏幕循环手写 `hello.`。系统开启「减少动态效果」时显示完整字样，并直接切换到各章固定机位。完整运镜优先使用 WebGPU，不可用时自动切换到 WebGL 2。两者均不可用时才显示平面版。

## 渲染与验证

Three.js r187 的 `WebGPURenderer` 使用同一套 TSL 节点渲染 WebGPU 和 WebGL 2 画面。WebGPU 设备丢失时会更换画布，在原章节重建 WebGL 2 场景。检查浏览器开发者工具中 `#world` 的 `data-backend` 属性即可确认当前路径（`webgpu`、`webgl2` 或 `2d`）。`data-engine` 显示的是渲染器名称，两个 3D 后端都可能标记为 webgpu。

本地安装了可用 WebGPU 的 Chrome 时，构建后运行 `npm run test:render`。测试从本地文件打开成品，依次验证默认 WebGPU、禁用 WebGPU 后的 WebGL 2 回退和两者都不可用时的平面版。测试会对比两个 3D 后端的桌面、简历、相册和星空近景，检查页面和着色器报错。常规 `npm test` 不需要浏览器。

## 修改和发布

构建推荐使用与线上一致的 Node.js 24。首次修改脚本前运行 `npm ci`。更改源码或替换截图后运行 `npm run build`，再运行 `npm test`。后者检查文件引用、首屏资源大小、章节锚点、实机图、开源链接、PR 统计和镜头曲线。

首次使用时运行 `npm run build:resume`，用 Chrome 打开根目录生成的 `简历编辑器.html`，点击文字即可修改。浏览器会在本地暂存草稿，用「保存可编辑副本」把修改另存为独立文件。「刷新星数」会同时查询两个 GitHub 仓库并更新统计日期，PR 数量需另外核对。「导出 PDF」打开打印对话框，选择 A4 和「另存为 PDF」即可。

如需同步到作品集，用「下载网页稿」导出只读版，替换 `site/src/resume.html`。编辑器留在本地，不会打包进 `site/dist`。

修改简历后，在装有 Chrome 和中文字体的电脑上运行 `npm run build:resume`，从同一份打印稿导出 PDF、高清贴图并重新生成根目录的编辑器。再运行 `npm run build` 更新桌面缩略图和离线资源。

| 文件 | 用途 |
| --- | --- |
| [site/dist/index.html](site/dist/index.html) 和 [style.css](site/dist/style.css) | 双语文案、链接、排版和响应式适配，直接编辑后刷新 |
| [site/src/data.js](site/src/data.js) | 章节位置、实机图清单、仓库与贡献链接 |
| [site/src/app.js](site/src/app.js) | 滚动、章节跳转、键盘、音频和图集 |
| [site/src/direction.js](site/src/direction.js) | 手写节奏、镜头关键帧、转场停靠区间和曲线插值 |
| [site/src/display.js](site/src/display.js) | 手写笔迹、开机画面与屏幕内容 |
| [site/src/scene.js](site/src/scene.js) | 透视相机、软盘轨迹和屏幕点击判定 |
| [site/src/ame.js](site/src/ame.js) 和 [ame.webp](site/src/ame.webp) | 桌面掌机、屏幕截图与链接点击区域 |
| [site/src/desk.js](site/src/desk.js) | 书桌物件、墙上照片的阴影、接触阴影和横竖屏摆放 |
| [album.js](site/src/album.js)、[photo.js](site/src/photo.js) 和 [chimes.js](site/src/chimes.js) | 相册顺序与加载、照片材质、晃动换片和音效 |
| [resume.html](site/src/resume.html)、[resume.mjs](site/tools/resume.mjs) 和 [resume.js](site/src/resume.js) | A4 简历原稿、PDF 与纸张贴图导出、纸张模型 |
| [card.js](site/src/card.js) 和 [card-view.js](site/src/card-view.js) | 卡片材质、投影、点击区域和鼠标、触屏、键盘交互 |
| [flight.js](site/src/flight.js)、[projection.js](site/src/projection.js) 和 [aperture.js](site/src/aperture.js) | 拿起和放回的轨迹、相机跟拍、焦点和背景虚化 |
| [night.js](site/src/night.js)、[splats.js](site/src/splats.js) 和 [night.webp](site/src/night.webp) | 《星河之下》的高斯泼溅、星光动画和桌面封面 |
| [materials.js](site/src/materials.js) 和 [studio.js](site/src/studio.js) | TSL 材质、全屏渲染、墙面、窗影、木纹和灯光 |
| [site/ARTWORK.md](site/ARTWORK.md) | 三维模型、材质、字体、项目画面和音效来源 |
| [site/tools/radio.py](site/tools/radio.py) | 背景曲合成脚本。仅重新生成音频时需要 Python、NumPy、SciPy 与 FFmpeg |

将 [site/dist](site/dist) 内所有文件原样放入静态托管目录即可上线。保留 `assets` 和 `fonts` 子目录。构建命令会更新 `main.js`、本地文件模式的图片副本 `offline.js` 和 Three.js 许可证。HTTP 预览直接加载 WebP 和 JPEG，无需额外下载图片副本。发布后姓名、邮箱和 GitHub 资料将公开显示。

浏览器根据长宽比选择一张 `assets/intro-*.webp` 开场预览，等第一帧渲染后切换到实时场景。四张图来自开场机位，修改场景或墙面照片后如需更换，请同步更新这些静态预览。作品截图在接近对应章节时开始加载，首页停留时无需下载。

构建时使用 sharp 将掌机画面、第 1 张照片和卡片封面的缩略图打包到 `main.js`。鼠标移入、键盘聚焦或打开时加载高清图。墙上相册按 [assets/photos](site/dist/assets/photos) 下的 `1.jpg` 至 `9.jpg` 顺序展示，打开后预载相邻两张。发布后九张照片都可公开访问。开启「减少动态效果」时照片直接切换，平面版使用 CSS 变换实现相同的晃动动作。

支持 WebGPU 或浮点颜色缓冲 WebGL 2 的设备会在书桌初始化时，以低优先级后台加载 `assets/night-data.js`（约 6.2 MiB）。打开《星河之下》时会复用这次下载，解码星空数据并开启画内视差。如果后台下载失败，打开卡片时会重试。设备不支持或重试失败时，卡片会保留封面，仍可拿起、倾斜和放回。

## 自动更新 GitHub 统计

GitHub Actions 在推送到 `main`、手动发布和每 6 小时的定时任务中运行 [同步脚本](site/tools/sync-github.mjs)。脚本读取 dsh-opencode-go 的 GitHub 星数，并分页查询 Duskriver 在 longbridge/nsh 的所有 PR，按 GitHub 的合并时间字段统计已合并数量。每个已合并的 PR 按标题匹配一个分类，未匹配的归入 Other。分类为估算，不影响总数。

构建直接读取 [统计快照](site/src/github-stats.json)，浏览器无需请求 GitHub。定时任务使用最新统计构建并发布网站，不向仓库提交改动。查询失败或结果不完整时会停止发布并保留线上版本。若公开仓库连续 60 天没有活动，[GitHub 可能暂停定时任务](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)，可在 Actions 中重新启用。

本地需要刷新快照时运行 `npm run sync:github && npm run build && npm test`。普通本地构建和测试可离线使用已有快照。

## 更新线上网站

源码和网站均已公开。提交修改后，在项目根目录运行以下命令即可触发自动部署。

```sh
git push origin main
```

[Deploy portfolio](.github/workflows/deploy.yml) 在 `Duskriver/duskriver.github.io` 中安装依赖、更新统计、构建并测试。全部通过后，GitHub Actions 将 `site/dist` 直接发布到 GitHub Pages，再核对[线上版本](https://duskriver.github.io/version.txt)和 `main.js` 的 SHA-256 校验值。构建或测试失败时，线上版本保持不变。

GitHub Pages 的发布来源设为 GitHub Actions，`github-pages` 环境只允许 `main` 分支发布。需要手动发布时，在[工作流页面](https://github.com/Duskriver/duskriver.github.io/actions/workflows/deploy.yml)选择 `Run workflow` 和 `main`。

## 内容依据

个人简介结合了本人提供的信息和 [Duskriver 的 GitHub 简介](https://github.com/Duskriver)。第一人称措辞由本站撰写，可按个人口吻调整。

- [nsh-music](https://github.com/Duskriver/nsh-music) 的说明和截图依据 [Native Shell 应用案例](https://nsh.dev/zh-CN/apps/nsh-music/)。
- [《长夜守望者》](https://github.com/eiddiedev/gamejam_mj) 的[演示视频](https://www.bilibili.com/video/BV1qNCwzfECv/)发布在 B 站。参与内容参考了[寻路优化](https://github.com/eiddiedev/gamejam_mj/commit/14f6ca55a5e9141ad7f2c9ba01e52cf84af69bbc)和[渲染修复](https://github.com/eiddiedev/gamejam_mj/commit/4df803c8afe9375fa0b0740c4cef4f2f88943f76)。
- nsh 的[全部 PR](https://github.com/longbridge/nsh/pulls?q=is%3Apr+author%3ADuskriver)和[已合并 PR](https://github.com/longbridge/nsh/pulls?q=is%3Apr+author%3ADuskriver+is%3Amerged)均按 GitHub 作者 Duskriver 筛选。
- [公开协作记录](CONTRIBUTIONS.md)列出 MyGo Music 的问题复现、EDReading 的 3D 阅读排版、oil-oil/codex 的脚本清理和其他公开 PR 与 Issue。
- [Agent 工具](https://duskriver.github.io/#agent)单独展示 [dsh-opencode-go](https://github.com/Duskriver/dsh-opencode-go) 的控制台、用量趋势和会话界面。点击星标可查看 GitHub 加星记录，放大后上下滚动可查看完整长图。
