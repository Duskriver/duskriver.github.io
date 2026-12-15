# 画面与声音

## 麦金塔

[机身与外设](src/machine.js)由 Three.js 几何体、轮廓放样和路径曲线生成。键帽、软盘标签、机身铭牌和图标用 Canvas 或 SVG 绘制。外形参考了 [RR Auction 的早期 Macintosh 实物照片](https://www.rrauction.com/auctions/lot-detail/350975307346061-apple-macintosh-128kmacintosh-plus-1mb-computer-user-upgraded-with-original-hardware-and-boxes/)。成品只包含本站实现的模型与材质，尺寸和外设为画面效果做了调整。

[灯光、阴影和玻璃](src/studio.js)使用 Three.js TSL 节点材质。[开机与项目画面](src/display.js)绘入 1440 × 1080 纹理，贴在双向弯曲的玻璃上。WebGPU 和 WebGL 2 模式下，循环手写动画单独使用 720 × 540 纹理。四张开场预览截取自本站三维场景的第一帧。屏幕菜单为装饰。可交互区域包括整块玻璃、项目标题下方的视图切换按钮与放大按钮。

## 书桌

鼠标线右侧的[木托](src/desk.js)由 Three.js 建模。墙上的[九张照片](dist/assets/photos)由作者提供，按原文件编号排列。[相纸](src/photo.js)与木托卡片共用飞行镜头和景深。[换片动作](src/flight.js)模拟手腕抖动，在纸边朝向镜头的瞬间替换照片。[木纹与百叶窗光影](src/studio.js)按场景坐标生成，运镜时保持在原处。

键盘左侧的[简历](src/resume.js)与星空卡片共用拿起、倾斜和放回的动作。纸张贴图和 [PDF](dist/assets/resume.pdf) 均由作者提供的[简历原稿](src/resume.html)按 A4 打印样式导出。

[红蓝掌机](src/ame.js)参照 Nintendo Switch OLED 的外形，用 Three.js 曲线、挤出和旋转几何体建模。屏幕上的[暮色小巷](src/ame.webp)取自作者的[《雨上がり》开场截图](https://github.com/Duskriver/ameagari/blob/main/ref/start.jpg)，居中裁到 16∶9。平面版的[掌机图](dist/assets/handheld.webp)由同一模型渲染。

## 星河之下

木托上的卡片来自作者提供的《星河之下.html》。原页的参考画作注明为 oexya。[封面](src/night.webp)取自该页面渲染的竖幅画面。原页中的 304,991 个高斯点按原顺序保存在 `dist/assets/night-data.js` 中。

[实时画面](src/night.js)和[星空投影](src/splats.js)沿用原页的银河旋转、星尘、流星、飘雪和辉光算法，与书桌共用 Three.js 渲染器。[卡片](src/card.js)使用带圆角和厚度的纸张模型。移动鼠标时，卡片转动，画内相机以雪丘为参照产生视差，书桌的[景深](src/aperture.js)随镜头和焦平面变化。

## 作品实机图

- agent-0.webp 至 agent-2.webp 依次来自 [dsh-opencode-go 的截图目录](https://github.com/Duskriver/dsh-opencode-go/tree/c8dbcd67ec23e27c82427727480ca5d8bfbe6515/assets/readme) 中的 console-overview.png、console-usage.png 和 dsh-desktop-overview.png，按原比例转为 WebP。附[原仓库许可证](dist/dsh-opencode-go-license.txt)。

- music-0.webp 和 music-1.webp 分别取自 [NSH 展示的音乐库](https://nsh.dev/apps/nsh-music/preview0.png)与[播放界面](https://nsh.dev/apps/nsh-music/preview1.png)。
- the-long-watch.webp 来自合作项目的[标题画面](https://github.com/eiddiedev/gamejam_mj/blob/main/assets/cinematics/vigil_title.webp)。watermill-day.webp 和 charcoal-kilns-night.webp 来自[地图截图](https://github.com/eiddiedev/gamejam_mj/tree/main/design/maps)。

## 字体与声音

[Instrument Serif](https://github.com/Instrument/instrument-serif)、[Outfit](https://github.com/Outfitio/Outfit-Fonts) 和 [IBM Plex Mono](https://github.com/IBM/plex) 使用本地 WOFF2 子集，许可证在 [dist/fonts](dist/fonts)。中文优先使用设备上的苹方或微软雅黑。Three.js 许可证在 [dist/three-license.txt](dist/three-license.txt)。

背景曲 Afterglow 由 [radio.py](tools/radio.py) 离线合成。插盘与开机的短音由 Web Audio 在浏览器内生成。[照片音效](src/chimes.js)使用带通滤波的噪声和多层正弦波，模拟纸张抖动和换片瞬间的轻响。背景音乐默认关闭，相册音效默认开启，可单独关闭。
