# 🤝 贡献指南 (Contributing Guide)

感谢你对 **我的 2026 AI 年度报告 (AI Wrapped 2026)** 的喜爱！🎉

无论你会不会编程，只要你有好玩的 **AI 工具推荐**、**扎心又有梗的问题**，或者 **脑洞大开的新赛博人格**，都可以在 3 分钟内为本项目贡献一份力量！

---

## 🛠️ 零代码修改说明（只需编辑 `js/data.js`）

本项目的所有工具清单、问题分支与人格文案全部集中在 [`js/data.js`](js/data.js) 文件中。你甚至不需要下载代码到本地，直接在 GitHub 网页上点开 `js/data.js` 点击右上角的 ✏️ **Edit** 按钮即可修改并提交 Pull Request！

### 1️⃣ 添加新的 AI 工具

在 `js/data.js` 中找到 `TOOL_GROUPS`，在对应的分类数组 `tools` 末尾加上工具名称：

```js
{
  name: '🇨🇳 聊天与综合助手 · 国产',
  type: 'chat',
  cn: true,
  tools: [
    'DeepSeek', '豆包', 'Kimi',
    '你新增的 AI 名称' // <-- 直接加在这里（注意用英文单引号包裹，前面加英文逗号）
  ],
}
```

### 2️⃣ 添加新的 AI 人格

在 `js/data.js` 底部的 `PERSONAS` 对象中按如下格式新增一项：

```js
your_persona_id: {
  name: '你的新人格名称',
  emoji: '🦄',
  rarity: 'SSR', // 可选：'UR' | 'SSR' | 'SR' | 'R'
  tagline: '一句话灵魂判词（建议 22 字以内）',
  desc: '一段 60~100 字的趣味人格画像解读……',
  fortune: '2027 签文：宜……',
  match: 'AI 驯兽师', // 最佳拍档人格名称
  tags: ['标签一', '标签二', '标签三'],
  colors: ['#7f5cff', '#ff5ca8'], // 卡片与海报的左上→右下渐变色
},
```

别忘了在 `QUESTIONS` 里的若干问题选项 `score` 中给你的 `your_persona_id` 加上分数权重（如 `score: { your_persona_id: 4 }`），这样玩家选到对应路线时就能解锁它啦！

### 3️⃣ 新增或优化分支题目

在 `QUESTIONS` 中，每一道题的结构如下：

```js
q_example: {
  title: '你的问题标题？',
  options: [
    {
      text: '选项 A 文案',
      next: 'q1', // 下一题的 ID（填 'END' 则直接结束进入结算）
      score: { tamer: 3, vibe: 1 }, // 给对应人格加分
      dim: { control: 18, chill: 12 }, // 可选：给六维战力加分（control/prompt/explore/chill/cyber/output）
    },
  ],
}
```

---

## ✅ 提交前的小检查

1. 双击打开 `index.html`，点一遍流程，确保浏览器没有白屏或卡住。
2. 生成一张分享海报，确认新增的文字没有超出卡片边界。
3. 提交你的 PR，简要说明新增了哪些 AI、题目或人格即可！
