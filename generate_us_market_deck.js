// 美股市场观察 2026-08-14 —— 由 research-to-slides 流程生成
// 遵循 .claude/skills/pptx/SKILL.md：pptxgenjs、LAYOUT_WIDE、无 # 色值、
// 无装饰条纹、原生图表、每页数据带来源脚注、末页来源清单。
// 每页内容页底部有「小白版」毒舌轻佻风格通俗解释条。
const pptxgen = require("pptxgenjs");
const path = require("path");

const OUT = path.join(__dirname, "us-market-briefing-2026-08-14.pptx");

// ---------- 调色板（金融主题：午夜深蓝主导 + 金色点缀） ----------
const NAVY = "1E2761";
const NAVY_DARK = "131A45";
const INK = "22283A";
const MUTED = "6B7280";
const ICE = "EEF3FB";
const BORDER = "D8E0F0";
const GREEN = "15825A";
const GREEN_BG = "E4F4EC";
const RED = "C0392B";
const RED_BG = "FBEAE8";
const GOLD = "D9A441";
const WHITE = "FFFFFF";
const FONT = "Microsoft YaHei";
const FOOTER = "数据截至 2026-08-13 美股收盘 · 今日(8/14)盘前信息另注 · 完整来源见末页";
const NOTE_Y = 7.5 - 1.35;   // 小白版注释条 y
const NOTE_H = 0.82;         // 注释条高

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pptx.author = "Claude";
pptx.title = "美股市场观察 2026-08-14";

const W = 13.333;
const H = 7.5;

function addFooter(slide, dark) {
  slide.addText(FOOTER, {
    x: 0.6, y: H - 0.44, w: W - 1.2, h: 0.32,
    fontSize: 9, color: dark ? "9AA6CE" : MUTED, fontFace: FONT, margin: 0, valign: "middle",
  });
}

// 小白版通俗解释条（毒舌风格 · 亮橙高亮）
function addPlainNote(slide, text, dark) {
  const y = NOTE_Y, h = NOTE_H;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y, w: W - 1.2, h, rectRadius: 0.08,
    fill: { color: "FF9F1C" }, line: { color: "E07E00", width: 1.0 },
  });
  slide.addText("小白版", {
    x: 0.78, y: y + 0.1, w: 1.1, h: 0.34,
    fontSize: 13, bold: true, color: "7A4B00", fontFace: FONT, margin: 0, valign: "middle",
  });
  slide.addText(text, {
    x: 1.98, y: y + 0.09, w: W - 2.65, h: h - 0.16,
    fontSize: 12, color: "1E2761", fontFace: FONT, margin: 0, valign: "middle", lineSpacingMultiple: 1.15,
  });
}

function addHeader(slide, title, sub) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 0.55, w: 0.16, h: 0.16, rectRadius: 0.03,
    fill: { color: GOLD }, line: { type: "none" },
  });
  slide.addText(title, {
    x: 0.88, y: 0.34, w: 11.9, h: 0.62,
    fontSize: 26, bold: true, color: NAVY, fontFace: FONT, margin: 0, valign: "middle",
  });
  if (sub) {
    slide.addText(sub, {
      x: 0.9, y: 0.98, w: 11.9, h: 0.38,
      fontSize: 12, color: MUTED, fontFace: FONT, margin: 0,
    });
  }
}

function statTile(slide, x, y, w, h, label, value, change, changeColor, note) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  slide.addText(label, {
    x: x + 0.18, y: y + 0.14, w: w - 0.36, h: 0.3,
    fontSize: 11, color: MUTED, fontFace: FONT, margin: 0,
  });
  slide.addText(value, {
    x: x + 0.18, y: y + 0.42, w: w - 0.36, h: 0.6,
    fontSize: 25, bold: true, color: NAVY, fontFace: FONT, margin: 0, valign: "middle",
  });
  slide.addText(change, {
    x: x + 0.18, y: y + 1.0, w: w - 0.36, h: 0.32,
    fontSize: 13, bold: true, color: changeColor, fontFace: FONT, margin: 0,
  });
  if (note) {
    slide.addText(note, {
      x: x + 0.18, y: y + 1.32, w: w - 0.36, h: 0.3,
      fontSize: 9, color: MUTED, fontFace: FONT, margin: 0,
    });
  }
}

function contentCard(slide, x, y, w, h, iconLabel, headline, body, accent) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.18, y: y + 0.2, w: 0.34, h: 0.34, rectRadius: 0.06,
    fill: { color: accent }, line: { type: "none" },
  });
  slide.addText(iconLabel, {
    x: x + 0.18, y: y + 0.23, w: 0.34, h: 0.28,
    fontSize: 11, bold: true, color: WHITE, fontFace: FONT, align: "center", valign: "middle", margin: 0,
  });
  slide.addText(headline, {
    x: x + 0.62, y: y + 0.16, w: w - 0.8, h: 0.5,
    fontSize: 14, bold: true, color: NAVY, fontFace: FONT, margin: 0, valign: "top",
  });
  slide.addText(body, {
    x: x + 0.62, y: y + 0.68, w: w - 0.86, h: h - 0.86,
    fontSize: 11.5, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.15,
  });
}

// ==================== 第 1 页 · 封面 ====================
{
  const s = pptx.addSlide();
  s.background = { color: NAVY_DARK };
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.9, y: 0.95, w: 0.5, h: 0.5, rectRadius: 0.1,
    fill: { color: GOLD }, line: { type: "none" },
  });
  s.addText("US", {
    x: 0.9, y: 1.03, w: 0.5, h: 0.34,
    fontSize: 15, bold: true, color: NAVY_DARK, fontFace: FONT, align: "center", valign: "middle", margin: 0,
  });
  s.addText("市场观察 · MARKET BRIEFING", {
    x: 1.6, y: 0.95, w: 8, h: 0.5,
    fontSize: 14, color: "9AA6CE", fontFace: FONT, margin: 0, valign: "middle",
  });
  s.addText("美股市场观察", {
    x: 0.88, y: 1.9, w: 11.5, h: 1.1,
    fontSize: 48, bold: true, color: WHITE, fontFace: FONT, margin: 0,
  });
  s.addText("标普500 再创历史新高 · 通胀降温支撑风险偏好", {
    x: 0.9, y: 3.0, w: 11.5, h: 0.6,
    fontSize: 20, color: "CADCFC", fontFace: FONT, margin: 0,
  });
  s.addText("数据截至 2026-08-13 美股收盘 ｜ 含 8月14日盘前要点", {
    x: 0.9, y: 3.62, w: 11.5, h: 0.4,
    fontSize: 13, color: "9AA6CE", fontFace: FONT, margin: 0,
  });
  const tiles = [
    { l: "标普 500", v: "7,798.99", c: "+0.65%", up: true },
    { l: "纳斯达克", v: "26,803.03", c: "+0.81%", up: true },
    { l: "道琼斯", v: "53,839.99", c: "+0.13%", up: true },
  ];
  tiles.forEach((t, i) => {
    const x = 0.9 + i * 4.0;
    s.addText(t.l, { x, y: 5.05, w: 3.7, h: 0.34, fontSize: 12, color: "9AA6CE", fontFace: FONT, margin: 0 });
    s.addText(t.v, { x, y: 5.38, w: 3.7, h: 0.55, fontSize: 26, bold: true, color: WHITE, fontFace: FONT, margin: 0 });
    s.addText(t.c, { x, y: 5.95, w: 3.7, h: 0.34, fontSize: 13, bold: true, color: t.up ? "5BD6A2" : "F29C9C", fontFace: FONT, margin: 0 });
  });
  s.addText("由 research-to-slides 生成 · 2026-08-14 · 每页含「小白版」毒舌版术语吐槽", {
    x: 0.9, y: 6.85, w: 11.5, h: 0.3, fontSize: 10, color: "6E79A8", fontFace: FONT, margin: 0,
  });
  s.addNotes("封面：标普500收于7,798.99点创历史新高（年内第27次），盘中首次突破7,800点。来源：Investopedia、东方网。");
}

// ==================== 第 2 页 · 今日要点速览 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "今日要点速览", "2026-08-13（周四）美股交易日 · 三大指数集体收涨");
  const cards = [
    { ic: "1", h: "标普500 创历史新高", b: "收于 7,798.99（+0.65%），盘中首破 7,800 点，年内第 27 次创收盘新高", a: GOLD },
    { ic: "2", h: "三大指数齐涨", b: "纳指 +0.81%、道指 +0.13%（结束三日连跌）、罗素2000 +0.24%", a: NAVY },
    { ic: "3", h: "通胀持续降温", b: "7月 PPI 环比持平（预期 +0.2%），同比降至 4.7%；CPI 同比 3.4%", a: GREEN },
    { ic: "4", h: "加息预期回落", b: "9月加息概率一周内从 55% 降至约 35%；按兵不动概率约 63%", a: GREEN },
    { ic: "5", h: "存储芯片领涨", b: "闪迪 +13.7%、SK海力士 +7.3%、西部数据 +7%、美光 +4.2%", a: GREEN },
    { ic: "6", h: "收益率与油价回落", b: "10年期美债 4.64%；WTI -2.43% 结束六连涨；金价 -1.03%", a: NAVY },
  ];
  cards.forEach((c, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    contentCard(s, 0.6 + col * 4.13, 1.5 + row * 1.86, 3.85, 1.68, c.ic, c.h, c.b, c.a);
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 5.28, w: W - 1.2, h: 0.74, rectRadius: 0.08,
    fill: { color: "E4F4EC" }, line: { color: GREEN, width: 0.75 },
  });
  s.addText([
    { text: "一句话总结：", options: { bold: true, color: GREEN } },
    { text: "通胀降温 + 油价回落 → 美股全面走高：指数创新高、广度改善、利率下行；但中概股与部分科技硬件股逆势回调。", options: {} },
  ], {
    x: 0.85, y: 5.38, w: W - 1.7, h: 0.52, fontSize: 13, color: INK, fontFace: FONT, margin: 0, valign: "middle",
  });
  addPlainNote(s, "小白版：PPI/CPI 就是物价的「温度计」，涨得少=通胀降温，很难懂吗？加息=央行给「借钱」涨价、给经济泼冷水。物价乖 + 不瞎加息，股市就咧嘴笑。");
  addFooter(s);
  s.addNotes("来源：Investopedia、Yahoo Finance、Economy Middle East、东方网。");
}

// ==================== 第 3 页 · 三大指数与市场全貌 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "三大指数与市场全貌", "2026-08-13 收盘 · 涨跌幅为当日涨跌");
  statTile(s, 0.6, 1.5, 2.95, 1.62, "标普 500", "7,798.99", "+0.65%", GREEN, "YTD +14% · 盘中首破 7,800");
  statTile(s, 3.68, 1.5, 2.95, 1.62, "纳斯达克", "26,803.03", "+0.81%", GREEN, "YTD +15%");
  statTile(s, 6.76, 1.5, 2.95, 1.62, "道琼斯", "53,839.99", "+0.13%", GREEN, "结束三日连跌");
  statTile(s, 9.84, 1.5, 2.89, 1.62, "罗素 2000", "3,052.85", "+0.24%", GREEN, "小盘股同步走强");
  s.addChart(pptx.ChartType.bar, [
    {
      name: "当日涨跌幅",
      labels: ["标普500", "纳斯达克", "道琼斯", "罗素2000"],
      values: [0.65, 0.81, 0.13, 0.24],
    },
  ], {
    x: 0.6, y: 3.28, w: 7.0, h: 2.72,
    barDir: "col",
    chartColors: [GREEN],
    showTitle: true, title: "当日涨跌幅（%）", titleColor: NAVY, titleFontFace: FONT, titleFontSize: 13,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: INK, dataLabelFontSize: 11,
    dataLabelFontFace: FONT, dataLabelFormatCode: '0.00"%"',
    catAxisLabelColor: INK, catAxisLabelFontFace: FONT, catAxisLabelFontSize: 11,
    catGridLine: { style: "none" },
    valAxisLabelColor: MUTED, valAxisLabelFontSize: 10,
    valGridLine: { color: BORDER, size: 0.5 },
    valAxisMaxVal: 1.0, valAxisMinVal: 0,
  });
  const rx = 7.95, rw = 4.78;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 3.28, w: rw, h: 2.72, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  s.addText("市场情绪与结构", {
    x: rx + 0.25, y: 3.48, w: rw - 0.5, h: 0.4,
    fontSize: 14, bold: true, color: NAVY, fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "VIX 14.63", options: { bold: true, color: NAVY } },
    { text: "  —— 恐慌指数低位，市场情绪平稳", options: {} },
    { text: "通信服务 +1.56%", options: { bold: true, color: GREEN } },
    { text: " 领涨标普板块，房地产 +1.34% 居次", options: {} },
    { text: "上涨广度扩大", options: { bold: true, color: NAVY } },
    { text: "  —— 涨势不再集中于大盘科技", options: {} },
    { text: "27 次新高", options: { bold: true, color: GOLD } },
    { text: " 标普年内第 27 次创收盘新高", options: {} },
  ], {
    x: rx + 0.25, y: 3.92, w: rw - 0.5, h: 2.0,
    fontSize: 12, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.4, paraSpaceAfter: 5,
  });
  addPlainNote(s, "小白版：三大指数=一堆股票的「平均分」（标普500≈美国最强500家，纳指爱科技，道指就30家「贵族」）。VIX=恐慌指数，越低说明市场心不慌，别自己吓自己。");
  addFooter(s);
  s.addNotes("来源：Investopedia、Yahoo Finance、Yonhap Infomax。");
}

// ==================== 第 4 页 · 宏观驱动：通胀降温 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "宏观驱动：通胀降温", "7月 PPI / CPI 双双缓和 · 9月加息预期大幅回落");
  s.addChart(pptx.ChartType.bar, [
    { name: "预期", labels: ["PPI 环比", "核心 PPI 环比"], values: [0.2, 0.3] },
    { name: "实际", labels: ["PPI 环比", "核心 PPI 环比"], values: [0.0, 0.2] },
  ], {
    x: 0.6, y: 1.5, w: 6.6, h: 4.55,
    barDir: "col",
    chartColors: ["9AA6CE", GREEN],
    showTitle: true, title: "7月 PPI：实际 vs 预期（%）", titleColor: NAVY, titleFontFace: FONT, titleFontSize: 13,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: INK, dataLabelFontSize: 11,
    dataLabelFontFace: FONT, dataLabelFormatCode: '0.0"%"',
    catAxisLabelColor: INK, catAxisLabelFontFace: FONT, catAxisLabelFontSize: 11,
    catGridLine: { style: "none" },
    valAxisLabelColor: MUTED, valAxisLabelFontSize: 10,
    valGridLine: { color: BORDER, size: 0.5 },
    valAxisMaxVal: 0.4, valAxisMinVal: 0,
    legendPos: "b", legendFontSize: 11, legendFontFace: FONT, legendColor: INK,
  });
  const rx = 7.55, rw = 5.18;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 1.5, w: rw, h: 4.55, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  s.addText("关键数据", {
    x: rx + 0.25, y: 1.72, w: rw - 0.5, h: 0.4,
    fontSize: 14, bold: true, color: NAVY, fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "7月 PPI 同比 4.7%", options: { bold: true } },
    { text: "（6月 5.5%，明显回落）", options: {} },
    { text: "7月 CPI 同比 3.4%", options: { bold: true } },
    { text: "（前值 3.5%），核心 2.5%", options: {} },
    { text: "9月加息概率：55% → 约 35%", options: { bold: true, color: GREEN } },
    { text: "（一周内）；CME FedWatch 显示按兵不动概率约 63%", options: {} },
    { text: "新联储主席 Kevin Warsh", options: { bold: true } },
    { text: " 上任，市场关注其政策路径", options: {} },
  ], {
    x: rx + 0.25, y: 2.15, w: rw - 0.5, h: 3.7,
    fontSize: 12.5, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.45, paraSpaceAfter: 6,
    bullet: { characterCode: "2022", color: GOLD, indent: 12 },
  });
  addPlainNote(s, "小白版：「环比」=跟上个月比，「同比」=跟去年同月比，记牢就完事。加息概率=市场押注央行会加息的概率，跌了=大家觉得它「怂了」、不敢加。");
  addFooter(s);
  s.addNotes("来源：Economy Middle East、Investopedia、CME FedWatch 数据引述。");
}

// ==================== 第 5 页 · 宏观驱动：利率与商品 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "宏观驱动：利率与商品", "收益率与大宗商品同步回落 · 美元基本持平");
  const rows = [
    { l: "10年期美债", v: "4.64%", c: "-5.1bp", n: "收益率下行" },
    { l: "2年期美债", v: "4.139%", c: "-5.9bp", n: "加息预期降温" },
    { l: "WTI 原油", v: "$81.25", c: "-2.43%", n: "结束六连涨" },
    { l: "布伦特原油", v: "$87.07", c: "-2.15%", n: "需求担忧" },
    { l: "黄金", v: "$4,363.60", c: "-1.03%", n: "两月高位回吐" },
    { l: "白银", v: "$64.87", c: "-1.04%", n: "随金价回落" },
  ];
  rows.forEach((r, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    statTile(s, 0.6 + col * 4.13, 1.5 + row * 1.9, 3.85, 1.72, r.l, r.v, r.c, RED, r.n);
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 5.32, w: W - 1.2, h: 0.72, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  s.addText([
    { text: "要点：", options: { bold: true, color: NAVY } },
    { text: "油价回落（需求担忧 + 霍尔木兹海峡谈判停滞）与通胀降温共振，压低利率与加息预期；金价自两月高位获利回吐。美元指数 99.96 基本持平。", options: {} },
  ], {
    x: 0.85, y: 5.42, w: W - 1.7, h: 0.56, fontSize: 12, color: INK, fontFace: FONT, margin: 0, valign: "middle",
  });
  addPlainNote(s, "小白版：美债收益率=买美国国债的利息回报，它跌=市场觉得没必要抢（自信得很）。油价金价跌=通胀压力小，对股市是利好，别一看跌就慌。");
  addFooter(s);
  s.addNotes("来源：Yahoo Finance、Benzinga、Yonhap Infomax。");
}

// ==================== 第 6 页 · 板块与上涨广度 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "板块与上涨广度", "涨势扩散：不再由大盘科技单独驱动");
  statTile(s, 0.6, 1.5, 5.95, 1.9, "标普板块 · 领涨", "通信服务", "+1.56%", GREEN, "当日表现最强的板块");
  statTile(s, 6.78, 1.5, 5.95, 1.9, "标普板块 · 次席", "房地产", "+1.34%", GREEN, "利率下行提振利率敏感板块");
  const items = [
    { ic: "广", h: "广度改善", b: "罗素2000 +0.24%，中盘与小盘同步上涨，市场上涨家数明显多于下跌家数", a: NAVY },
    { ic: "转", h: "风格切换", b: "资金由纯大盘科技向更多板块扩散，价值与成长齐涨", a: GOLD },
    { ic: "押", h: "主题驱动", b: "存储/AI 硬件链条一枝独秀，光通信与网络设备则遭抛售（思科 -8.4%）", a: GREEN },
  ];
  items.forEach((it, i) => {
    contentCard(s, 0.6 + i * 4.13, 3.58, 3.85, 2.42, it.ic, it.h, it.b, it.a);
  });
  addPlainNote(s, "小白版：板块=干同一行的公司抱团（通信、地产、芯片…）。「上涨广度」=涨的股票多不多，多=不是几个巨头硬撑指数，行情才健康，懂？");
  addFooter(s);
  s.addNotes("来源：Yahoo Finance、Yonhap Infomax、Investopedia。");
}

// ==================== 第 7 页 · 存储芯片行情爆发 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "存储芯片行情爆发", "闪迪领涨 · 存储涨价周期与 AI 需求共振");
  s.addChart(pptx.ChartType.bar, [
    {
      name: "当日涨幅",
      labels: ["闪迪", "SK海力士 ADR", "西部数据", "美光", "希捷", "英特尔"],
      values: [13.7, 7.3, 7.0, 4.2, 4.0, 3.6],
    },
  ], {
    x: 0.6, y: 1.5, w: 7.2, h: 4.55,
    barDir: "col",
    chartColors: [GREEN],
    showTitle: true, title: "存储芯片个股当日涨幅（%）", titleColor: NAVY, titleFontFace: FONT, titleFontSize: 13,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: INK, dataLabelFontSize: 11,
    dataLabelFontFace: FONT, dataLabelFormatCode: '0.0"%"',
    catAxisLabelColor: INK, catAxisLabelFontFace: FONT, catAxisLabelFontSize: 11,
    catGridLine: { style: "none" },
    valAxisLabelColor: MUTED, valAxisLabelFontSize: 10,
    valGridLine: { color: BORDER, size: 0.5 },
    valAxisMaxVal: 16, valAxisMinVal: 0,
  });
  const rx = 8.15, rw = 4.58;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 1.5, w: rw, h: 4.55, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  s.addText("为什么涨？", {
    x: rx + 0.25, y: 1.72, w: rw - 0.5, h: 0.4,
    fontSize: 14, bold: true, color: NAVY, fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "闪迪 +13.7%", options: { bold: true, color: GREEN } },
    { text: "：宣布长期供货合同与股东回报目标，点燃行情", options: {} },
    { text: "存储涨价周期", options: { bold: true } },
    { text: "叠加 AI 数据中心对 HBM/NAND 的旺盛需求", options: {} },
    { text: "供应链联动", options: { bold: true } },
    { text: "：海力士、西数、美光、希捷、英特尔集体走强", options: {} },
    { text: "逆势下跌", options: { bold: true, color: RED } },
    { text: "：思科 -8.4%、光通信（Coherent 等）-5% 以上", options: {} },
  ], {
    x: rx + 0.25, y: 2.15, w: rw - 0.5, h: 3.7,
    fontSize: 12.5, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.45, paraSpaceAfter: 6,
    bullet: { characterCode: "2022", color: GREEN, indent: 12 },
  });
  addPlainNote(s, "小白版：存储芯片=给手机电脑 AI 存数据的「仓库」（闪迪美光就干这活）。AI 一火→存储不够→涨价→公司赚钱预期起飞→股价咔咔涨，就这逻辑。");
  addFooter(s);
  s.addNotes("来源：Investopedia、东方网、Yahoo Finance。闪迪盘前再获 JPMorgan 上调 +5%。");
}

// ==================== 第 8 页 · 大型科技与异动个股 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "大型科技与异动个股", "龙头普涨 · 财报与事件驱动的个股分化");
  const lx = 0.6, lw = 5.95;
  s.addShape(pptx.ShapeType.roundRect, {
    x: lx, y: 1.5, w: lw, h: 4.5, rectRadius: 0.08,
    fill: { color: GREEN_BG }, line: { color: GREEN, width: 0.75 },
  });
  s.addText("领涨 / 事件驱动上涨", {
    x: lx + 0.25, y: 1.72, w: lw - 0.5, h: 0.42,
    fontSize: 15, bold: true, color: GREEN, fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "特斯拉 +3.8%", options: { bold: true, color: GREEN } },
    { text: " ｜ 大型科技领头", options: {} },
    { text: "Meta +2.8%", options: { bold: true, color: GREEN } },
    { text: " ｜ 平台股走强", options: {} },
    { text: "Netflix +5.4%", options: { bold: true, color: GREEN } },
    { text: " ｜ Pershing Square 建仓", options: {} },
    { text: "苹果 +1.0% · 微软 +0.9%", options: { bold: true, color: GREEN } },
    { text: " ｜ 稳中有升", options: {} },
    { text: "英伟达 +0.56% · Alphabet +0.46%", options: { bold: true, color: GREEN } },
    { text: " ｜ 温和上行", options: {} },
  ], {
    x: lx + 0.25, y: 2.2, w: lw - 0.5, h: 3.55,
    fontSize: 13, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.42, paraSpaceAfter: 5,
  });
  const rx2 = 6.78, rw2 = 5.95;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rx2, y: 1.5, w: rw2, h: 4.5, rectRadius: 0.08,
    fill: { color: RED_BG }, line: { color: RED, width: 0.75 },
  });
  s.addText("领跌 / 财报不及预期", {
    x: rx2 + 0.25, y: 1.72, w: rw2 - 0.5, h: 0.42,
    fontSize: 15, bold: true, color: RED, fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "思科 -8.4%", options: { bold: true, color: RED } },
    { text: " ｜ AI 需求见顶担忧，拖累光通信", options: {} },
    { text: "Tapestry -16%", options: { bold: true, color: RED } },
    { text: " ｜ 全年营收指引疲弱", options: {} },
    { text: "StubHub -10%+", options: { bold: true, color: RED } },
    { text: " ｜ 盈利与市占率担忧", options: {} },
    { text: "应用材料 -5%", options: { bold: true, color: RED } },
    { text: " ｜ 财报不及预期（盘前）", options: {} },
    { text: "亚马逊 -0.8%", options: { bold: true, color: RED } },
    { text: " ｜ 大型科技中唯一收跌", options: {} },
  ], {
    x: rx2 + 0.25, y: 2.2, w: rw2 - 0.5, h: 3.55,
    fontSize: 13, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.42, paraSpaceAfter: 5,
  });
  addPlainNote(s, "小白版：财报=公司交的「成绩单」，考砸了股价就跌，再正常不过。评级上调=机构拍胸脯喊「我看好它」，股价闻风就涨，套路满满。");
  addFooter(s);
  s.addNotes("来源：Investopedia、CNBC、Yahoo Finance。");
}

// ==================== 第 9 页 · 中概股回调与风险 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "中概股回调与风险", "美股整体走强背景下，中概与港股逆势承压");
  const decl = [
    { x: 0.6, l: "京东 JD.com", v: "-7.31%", n: "财报后大幅下挫" },
    { x: 4.73, l: "拼多多 PDD", v: "-5.46%", n: "跟随中概整体回调" },
    { x: 8.86, l: "阿里巴巴 BABA", v: "-2.44%", n: "跌幅相对温和" },
  ];
  decl.forEach((t) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: t.x, y: 1.9, w: 3.85, h: 1.9, rectRadius: 0.08,
      fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
    });
    s.addText(t.l, { x: t.x + 0.18, y: 2.06, w: 3.49, h: 0.3, fontSize: 11, color: MUTED, fontFace: FONT, margin: 0 });
    s.addText(t.v, { x: t.x + 0.18, y: 2.4, w: 3.49, h: 0.75, fontSize: 30, bold: true, color: RED, fontFace: FONT, margin: 0, valign: "middle" });
    s.addText(t.n, { x: t.x + 0.18, y: 3.25, w: 3.49, h: 0.35, fontSize: 11, color: MUTED, fontFace: FONT, margin: 0 });
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 4.1, w: W - 1.2, h: 1.9, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  s.addText([
    { text: "整体表现：", options: { bold: true, color: NAVY } },
    { text: "纳斯达克金龙中国指数 -1.84%。在美股三大指数齐涨的背景下，中概股走弱主要受个别公司财报（京东）与市场结构因素影响，而非系统性风险信号。", options: {} },
  ], {
    x: 0.85, y: 4.32, w: W - 1.7, h: 0.85, fontSize: 13, color: INK, fontFace: FONT, margin: 0, valign: "top", lineSpacingMultiple: 1.25,
  });
  s.addText("港股：恒指半日跌 236 点，京东集团-SW 大跌约 10%、华虹半导体挫逾 12%", {
    x: 0.85, y: 5.35, w: W - 1.7, h: 0.4, fontSize: 11.5, color: MUTED, fontFace: FONT, margin: 0,
  });
  addPlainNote(s, "小白版：中概股=赚钱在中国、上市在海外（美/港）的公司。单家财报拉胯只跌它自己，别动不动就喊「整个行业完了」，戏别太多。");
  addFooter(s);
  s.addNotes("来源：Economy Middle East、Yahoo Finance、AAStocks（港股）。");
}

// ==================== 第 10 页 · 今日看点（8/14 周五） ====================
{
  const s = pptx.addSlide();
  addHeader(s, "今日看点（8月14日 周五）", "零售销售略超预期 · 盘前异动 · 周线三连阳在望");
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: W - 1.2, h: 1.15, rectRadius: 0.08,
    fill: { color: "E4F4EC" }, line: { color: GREEN, width: 0.75 },
  });
  s.addText([
    { text: "7月零售销售 +0.2%", options: { bold: true, color: GREEN, fontSize: 16 } },
    { text: "（预期 +0.1%，略超预期）—— 消费者韧性未破；扣除汽车 -0.2%，扣除汽车与汽油 +0.4%。", options: {} },
  ], {
    x: 0.85, y: 1.66, w: W - 1.7, h: 0.8, fontSize: 13, color: INK, fontFace: FONT, margin: 0, valign: "middle",
  });
  contentCard(s, 0.6, 2.85, 5.95, 1.6, "信", "密歇根消费者信心", "8月初值预期 54.9（7月终值 55.2）—— 反映消费者对通胀与利率的感受", NAVY);
  contentCard(s, 0.6, 4.6, 5.95, 1.4, "周", "周线表现", "标普/纳指连续第三周上涨（本周 +0.5% / +0.4%），道指周跌 0.4%", GOLD);
  const rx = 6.78, rw = 5.95;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 2.85, w: rw, h: 3.15, rectRadius: 0.08,
    fill: { color: ICE }, line: { color: BORDER, width: 0.75 },
  });
  s.addText("盘前异动（8/14）", {
    x: rx + 0.25, y: 3.05, w: rw - 0.5, h: 0.4,
    fontSize: 14, bold: true, color: NAVY, fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "Reddit +12%", options: { bold: true, color: GREEN } },
    { text: " ｜ 将被纳入标普500", options: {} },
    { text: "闪迪 +5%", options: { bold: true, color: GREEN } },
    { text: " ｜ JPMorgan 上调评级", options: {} },
    { text: "Wayfair +4%", options: { bold: true, color: GREEN } },
    { text: " ｜ Bernstein 上调评级", options: {} },
    { text: "应用材料 -5%", options: { bold: true, color: RED } },
    { text: " ｜ 财报不及预期", options: {} },
    { text: "Workday +2%", options: { bold: true, color: GREEN } },
    { text: " ｜ 收购传闻发酵", options: {} },
  ], {
    x: rx + 0.25, y: 3.5, w: rw - 0.5, h: 2.42,
    fontSize: 12.5, color: INK, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.42, paraSpaceAfter: 4,
  });
  addPlainNote(s, "小白版：零售销售=老百姓花钱的总账本，花得多=消费给力；消费者信心=老百姓给经济打的分；盘前=开盘前的「热身赛」，能看出当天是怂是勇。");
  addFooter(s);
  s.addNotes("来源：CME Econoday（零售销售）、CNBC、Yahoo Finance、Investopedia。");
}

// ==================== 第 11 页 · 基本面（深色） ====================
{
  const s = pptx.addSlide();
  s.background = { color: NAVY_DARK };
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 0.55, w: 0.16, h: 0.16, rectRadius: 0.03,
    fill: { color: GOLD }, line: { type: "none" },
  });
  s.addText("基本面：盈利与长期趋势", {
    x: 0.88, y: 0.34, w: 11.9, h: 0.62,
    fontSize: 26, bold: true, color: WHITE, fontFace: FONT, margin: 0, valign: "middle",
  });
  const stats = [
    { l: "Q2 盈利同比", v: "+50%", n: "2021 年以来最快增速 · 主要由 AI 驱动" },
    { l: "标普 500 · YTD", v: "+14%", n: "年内第 27 次创收盘新高" },
    { l: "纳斯达克 · YTD", v: "+15%", n: "科技成长持续领跑" },
  ];
  stats.forEach((st, i) => {
    const x = 0.6 + i * 4.13;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.7, w: 3.85, h: 2.3, rectRadius: 0.1,
      fill: { color: "1B2452" }, line: { color: "2C3A76", width: 0.75 },
    });
    s.addText(st.l, { x: x + 0.25, y: 1.95, w: 3.35, h: 0.35, fontSize: 12, color: "9AA6CE", fontFace: FONT, margin: 0 });
    s.addText(st.v, { x: x + 0.25, y: 2.35, w: 3.35, h: 0.9, fontSize: 38, bold: true, color: "5BD6A2", fontFace: FONT, margin: 0 });
    s.addText(st.n, { x: x + 0.25, y: 3.35, w: 3.35, h: 0.5, fontSize: 10.5, color: "9AA6CE", fontFace: FONT, margin: 0, lineSpacingMultiple: 1.15 });
  });
  s.addText("核心矛盾：盈利强劲扩张 vs 估值处于高位", {
    x: 0.6, y: 4.35, w: W - 1.2, h: 0.5,
    fontSize: 18, bold: true, color: "CADCFC", fontFace: FONT, margin: 0,
  });
  s.addText("标普已站上 7,800 点，估值与盈利同步走高。若通胀再度反复或 AI 资本开支不及预期，高位的指数将更易放大波动。", {
    x: 0.6, y: 4.9, w: W - 1.2, h: 0.55,
    fontSize: 13, color: "CADCFC", fontFace: FONT, margin: 0, lineSpacingMultiple: 1.3,
  });
  addPlainNote(s, "小白版：盈利同比=赚的钱跟去年比多了多少；YTD=今年以来的涨跌，别问。估值=股价跟赚钱能力比贵不贵，越贵越要业绩撑，撑不住就跳水。");
  addFooter(s, true);
  s.addNotes("来源：Yonhap Infomax、Investopedia。");
}

// ==================== 第 12 页 · 展望与风险（深色） ====================
{
  const s = pptx.addSlide();
  s.background = { color: NAVY_DARK };
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 0.55, w: 0.16, h: 0.16, rectRadius: 0.03,
    fill: { color: GOLD }, line: { type: "none" },
  });
  s.addText("展望与风险", {
    x: 0.88, y: 0.34, w: 11.9, h: 0.62,
    fontSize: 26, bold: true, color: WHITE, fontFace: FONT, margin: 0, valign: "middle",
  });
  const lx = 0.6, lw = 5.95;
  s.addShape(pptx.ShapeType.roundRect, {
    x: lx, y: 1.35, w: lw, h: 4.7, rectRadius: 0.1,
    fill: { color: "133521" }, line: { color: "2C6A4F", width: 0.75 },
  });
  s.addText("乐观面", {
    x: lx + 0.3, y: 1.6, w: lw - 0.6, h: 0.45,
    fontSize: 16, bold: true, color: "5BD6A2", fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "通胀降温", options: {} },
    { text: " ｜ PPI/CPI 双双回落，紧缩压力缓解", options: { color: "9AA6CE" } },
    { text: "加息预期回落", options: {} },
    { text: " ｜ 9月按兵不动概率约 63%", options: { color: "9AA6CE" } },
    { text: "盈利强劲", options: {} },
    { text: " ｜ Q2 同比 +50%，AI 驱动", options: { color: "9AA6CE" } },
    { text: "上涨广度扩大", options: {} },
    { text: " ｜ 中小盘参与上涨", options: { color: "9AA6CE" } },
    { text: "油价回落", options: {} },
    { text: " ｜ 通胀与消费利好", options: { color: "9AA6CE" } },
  ], {
    x: lx + 0.3, y: 2.15, w: lw - 0.6, h: 3.7,
    fontSize: 13, color: WHITE, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.5, paraSpaceAfter: 7,
  });
  const rx = 6.78, rw = 5.95;
  s.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 1.35, w: rw, h: 4.7, rectRadius: 0.1,
    fill: { color: "3A1522" }, line: { color: "8A3342", width: 0.75 },
  });
  s.addText("风险面", {
    x: rx + 0.3, y: 1.6, w: rw - 0.6, h: 0.45,
    fontSize: 16, bold: true, color: "F29C9C", fontFace: FONT, margin: 0,
  });
  s.addText([
    { text: "9月加息路径", options: {} },
    { text: " ｜ 概率仍有约 35%，若数据反复易生波动", options: { color: "9AA6CE" } },
    { text: "地缘风险", options: {} },
    { text: " ｜ 霍尔木兹海峡局势推升油价（已现反弹迹象）", options: { color: "9AA6CE" } },
    { text: "AI 资本开支可持续性", options: {} },
    { text: " ｜ 思科「需求见顶」信号或为预警", options: { color: "9AA6CE" } },
    { text: "估值高位", options: {} },
    { text: " ｜ 标普站上 7,800，回调空间被放大", options: { color: "9AA6CE" } },
    { text: "联储换届", options: {} },
    { text: " ｜ 新主席 Warsh 政策路径存在不确定性", options: { color: "9AA6CE" } },
  ], {
    x: rx + 0.3, y: 2.15, w: rw - 0.6, h: 3.7,
    fontSize: 13, color: WHITE, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.5, paraSpaceAfter: 7,
  });
  addPlainNote(s, "小白版：加息路径=央行「加不加、加多少」的剧本；地缘风险=国际掐架（如霍尔木兹海峡）把油价顶上去；估值高=好处提前吃完，一有风吹草动就大跳水。");
  addFooter(s, true);
  s.addNotes("来源：Investopedia、Benzinga、Yahoo Finance。");
}

// ==================== 第 13 页 · 数据来源 ====================
{
  const s = pptx.addSlide();
  addHeader(s, "数据来源", "检索时间 2026-08-14 · 收盘数据为 2026-08-13 交易日");
  const sources = [
    "Investopedia — Stock Market Today（8/14）：https://www.investopedia.com/stock-market-today-dow-jones-s-and-p-500-08142026-12059818",
    "CNBC — Stocks making the biggest moves premarket：https://www.cnbc.com/2026/08/14/stocks-making-the-biggest-moves-premarket-rddt-amat-sndk-w.html",
    "Yahoo Finance — S&P 500, Nasdaq futures pause near record highs：https://finance.yahoo.com/markets/stocks/articles/p-500-nasdaq-futures-pause-084921844.html",
    "CME Group / Econoday — U.S. July Retail Sales：https://cmegroup.econoday.com/byevent?fid=667192&year=2026&cty=US",
    "Economy Middle East — Stock market today：https://economymiddleeast.com/news/stock-market-today-sp-500-kospi-gain-and-ftse-100-falls-as-softer-u-s-inflation-supports-sentiment/",
    "Yonhap Infomax — New York Market Briefing（14th）：https://en.infomaxai.com/news/articleView.html?idxno=135020",
    "TipRanks — Stock Futures Steady after S&P 500’s Record Gain：https://www.tipranks.com/news/stock-futures-steady-after-sp-500s-record-gain",
    "Benzinga — Stock market today（Dow futures）：https://www.benzinga.com/markets/equities/26/08/61202103/stock-market-today-dow-jones-futures-slip-sp-500-gains-as-us-says-it-can-maintain-iran-blockade-indefinitely-sandisk-workday-jd-com-applied-materials-in-focus",
    "Infomoney — S&P 500 e Nasdaq futuro caminham para 3ª alta semanal：https://www.infomoney.com.br/mercados/sp-500-e-nasdaq-futuro-caminham-para-3a-alta-semanal-dow-jones-fica-para-tras/",
    "东方网 — 标普迎里程碑！存储芯片爆发：https://nw.eastday.com/zq/zh/20260814/43e43be75d709ad6a9f2265f01923d71.html",
  ];
  const lines = sources.map((t) => ({ text: t, options: { bullet: true, breakLine: true, color: INK } }));
  lines[lines.length - 1].options.breakLine = false;
  s.addText(lines, {
    x: 0.6, y: 1.5, w: W - 1.2, h: 5.0,
    fontSize: 11, fontFace: FONT, margin: 0, valign: "top",
    lineSpacingMultiple: 1.3, paraSpaceAfter: 5,
    bullet: { characterCode: "2022", color: GOLD, indent: 12 },
  });
  s.addText("注：上方数据点均经 ≥2 个独立来源交叉核对；今日（8/14）盘前/盘中信息单独标注。正文中出现的专业术语，每页下方都有「小白版」毒舌版吐槽。", {
    x: 0.6, y: 6.6, w: W - 1.2, h: 0.5, fontSize: 10, color: MUTED, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.2,
  });
  s.addNotes("来源清单即本页内容。");
}

// ---------- 输出 ----------
pptx.writeFile({ fileName: OUT }).then(() => {
  console.log("OK -> " + OUT);
}).catch((err) => {
  console.error("FAILED:", err);
  process.exit(1);
});
