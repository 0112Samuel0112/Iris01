# 世诺 SRNO · 门墙柜 精致家

山东世诺家居有限公司的单页品牌宣传站，基于 React + TypeScript + Tailwind CSS + Vite。

## 运行

```bash
npm install
npm run dev      # 本地开发 http://localhost:5173
npm run build    # 产物输出到 dist/
npm run preview  # 预览构建产物
```

## 结构与素材

- 图片放在 `public/images/`（`p1.jpg` ~ `p4.jpg`，来自老板朋友圈四张图）。
- 所有动画逻辑集中在 `src/App.tsx`（预加载打字机 → 上滑 → 产品图从底部升起并滚动放大 → 深色宣言 + 数字滚动 → 手风琴画廊）。
- 样式在 `src/index.css`（字体、关键帧、响应式断点）。

## 上线前建议替换

1. **产品图**：`p1~p4.jpg` 是带 Logo / 电话 / 日历的朋友圈海报。Hero 背景和浮起的产品图最好换成**不带文字的干净产品照**（透明底抠图更佳）。
2. **数据**：`STATS` 里的 `20+ / 5000+ / 98%` 是占位值，请换成真实数据。
3. **联系方式**：电话 `400-632-6016`、公司名「山东世诺家居有限公司」取自海报，确认无误后即可。
4. **文案**：Hero、宣言、标签的文案都集中在 `App.tsx` 顶部常量与 JSX 中，按需修改。

## 部署

`npm run build` 后把 `dist/` 上传到任意静态托管（Vercel / Netlify / 阿里云 OSS / 腾讯 COS 等）即可，无需后端。
