# Claude 剪视频过程 · Remotion 复刻

用 React、SVG 和 Remotion 重建的 30 秒手绘剪辑动画。包含可编辑的素材库、手机预览、四组插画、剪辑时间线、波形、转场、字幕、参数调节、伸缩机械臂及导出收尾。

![结尾预览](docs/preview.jpg)

## 运行

需要 Node.js 22 或更新版本和 npm。首次渲染会下载 Remotion 使用的 Chrome Headless Shell。

```sh
npm ci
npm start
```

Remotion Studio 中选择 `ClaudeEditing`，可以逐帧预览和调整代码。

## 渲染

```sh
npx remotion browser ensure
npm run typecheck
npm run render
```

输出：`out/claude-editing.mp4`，1280 × 720，30 fps，900 帧 / 30 秒，H.264 + AAC。

```sh
npm run still
npm run render:mute
```

分别生成第 600 帧预览图和静音版本。自定义输出和抽帧：

```sh
npx remotion render src/index.ts ClaudeEditing out/custom.mp4 --crf=18
npx remotion still src/index.ts ClaudeEditing out/frame.png --frame=870
```

## 文件与编辑入口

| 文件 | 内容 |
| --- | --- |
| `src/ClaudeEditing.tsx` | 主时间轴、镜头移动、编辑器组件、机械臂、结尾 |
| `src/Artwork.tsx` | 夜景、拉面、柴犬、舞池四组可编辑 SVG 插画 |
| `src/Root.tsx` | 画幅、帧率、时长、合成注册 |
| `public/fonts/` | 随项目分发的 Long Cang 手写字体及 OFL 许可 |
| `scripts/generate-audio.mjs` | 从零合成原创配乐与操作音效，无外部音频素材 |
| `docs/reconstruction.md` | 参考分析、各段时序、复刻范围和验证方法 |
| `props/muted.json` | 静音渲染参数 |

所有动画由帧号决定，没有随机时钟，也没有嵌入原视频或依赖远程素材。`t` 的单位是秒；修改 `actionRobot`、镜头关键帧和各组件中的时间范围即可调整节奏。运行和渲染前会自动生成 `public/soundtrack.wav`，音频可通过 `audio` 输入参数关闭。直接运行 `npx remotion` 命令前，请先执行一次 `npm run audio`。

## 复刻说明

参考片段：[claude_剪视频过程motion](https://motionface.cc/?recording=e3ee409a-50f7-4b4a-af27-288226e47a57)。本项目以主要构图、操作流程和节奏为目标，字体、插画和微小笔触是重新绘制的近似还原，非逐像素匹配。配乐与音效由本工程原创合成，不使用参考中的音轨。

源码和程序合成的音频以 MIT 许可发布；Long Cang 字体以 SIL Open Font License 发布。Remotion 的使用遵循其[许可条款](https://www.remotion.dev/license)。

本仓库不包含临时下载地址或网站绑定凭证，安装和渲染无需 Motionface 登录。
