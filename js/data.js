// =============================================================
//  数据文件：AI 工具库 / 分支问题树 / 24 种 AI 人格
//  想加新 AI、新问题、新人格，只需要改这个文件！
// =============================================================

// 可选：如果你绑定了自定义域名，填在这里（留空则自动识别当前部署网址）
const CUSTOM_SITE_URL = '';

// ---------------- AI 工具大全（128 款，覆盖海内外主流生态） ----------------
// cn: 是否国产   type: 分类（用于计分与战力雷达）   local: 是否本地/硬核工具
const TOOL_GROUPS = [
  {
    name: '💬 聊天与综合助手 · 海外',
    type: 'chat',
    hot: ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Perplexity'],
    tools: [
      'ChatGPT', 'Claude', 'Gemini', 'Grok', 'Microsoft Copilot',
      'Perplexity', 'Meta AI', 'Mistral Le Chat', 'Poe', 'Character.AI',
      'Pi', 'HuggingChat', 'You.com', 'Duck.ai'
    ],
  },
  {
    name: '🇨🇳 聊天与综合助手 · 国产',
    type: 'chat',
    cn: true,
    hot: ['DeepSeek', '豆包', 'Kimi', '通义千问', '腾讯元宝'],
    tools: [
      'DeepSeek', '豆包', 'Kimi', '通义千问 (Qwen)', '文心一言',
      '腾讯元宝', '智谱清言 (GLM)', '讯飞星火', '海螺 AI (MiniMax)', '跃问 (StepFun)',
      '纳米 AI 搜索', '秘塔 AI 搜索', '天工 AI', '夸克 AI', '百小应',
      '小红书点点', '知乎直答', '猫箱', '星野', '筑梦岛'
    ],
  },
  {
    name: '👨‍💻 AI 编程与开发 · 海外',
    type: 'code',
    hot: ['Cursor', 'GitHub Copilot', 'Claude Code', 'Antigravity'],
    tools: [
      'Cursor', 'GitHub Copilot', 'Claude Code', 'OpenAI Codex', 'Windsurf',
      'Antigravity', 'Gemini CLI', 'Cline / Roo Code', 'Aider', 'Devin',
      'Augment Code', 'v0.dev', 'Bolt.new', 'Lovable', 'Replit Agent', 'JetBrains AI'
    ],
  },
  {
    name: '🇨🇳 AI 编程与开发 · 国产',
    type: 'code',
    cn: true,
    hot: ['Trae', '通义灵码'],
    tools: [
      'Trae', '通义灵码', '文心快码 (Comate)', '腾讯 CodeBuddy',
      'CodeGeeX', '秒哒', 'MarsCode'
    ],
  },
  {
    name: '🎨 AI 绘画与视觉设计',
    type: 'image',
    hot: ['Midjourney', 'GPT 生图', 'Nano Banana'],
    tools: [
      'Midjourney', 'Stable Diffusion', 'Flux', 'GPT 生图', 'Nano Banana',
      'Ideogram', 'Recraft', 'Leonardo.Ai', 'Krea AI', 'Magnific',
      'Adobe Firefly', 'Canva AI', 'Figma AI', ' Civitai'
    ].map(s => s.trim()),
  },
  {
    name: '🇨🇳 AI 绘画与设计 · 国产',
    type: 'image',
    cn: true,
    hot: ['即梦 AI', 'LiblibAI', '可图'],
    tools: [
      '即梦 AI', 'LiblibAI', '通义万相', '可图 (Kolors)',
      '文心一格', '美图秀秀 AI', 'Whee', '稿定 AI', '妙鸭相机'
    ],
  },
  {
    name: '🎬 AI 视频与 3D 创作',
    type: 'video',
    hot: ['Sora', 'Veo', 'Runway'],
    tools: [
      'Sora', 'Google Veo', 'Runway', 'Pika', 'Luma Dream Machine',
      'HeyGen', 'Synthesia', 'ElevenLabs Dubbing', 'Meshy (3D)', 'Tripo (3D)'
    ],
  },
  {
    name: '🇨🇳 AI 视频 · 国产',
    type: 'video',
    cn: true,
    hot: ['可灵 AI', '海螺视频', '剪映 AI'],
    tools: [
      '可灵 AI (Kling)', '海螺视频', 'Vidu', '即梦视频',
      '剪映 AI', '通义万相视频', '清影 (Ying)', '闪剪'
    ],
  },
  {
    name: '🎵 AI 音乐与语音',
    type: 'audio',
    hot: ['Suno'],
    tools: [
      'Suno', 'Udio', 'ElevenLabs', 'GPT-SoVITS', 'Fish Audio',
      '海绵音乐', '天工音乐', '网易天音', '魔音工坊'
    ],
  },
  {
    name: '🤖 智能体、自动化与办公效率',
    type: 'agent',
    hot: ['NotebookLM', '扣子 Coze', '沉浸式翻译'],
    tools: [
      'Manus', '扣子 (Coze)', 'Dify', 'n8n', 'FastGPT',
      'NotebookLM', 'Notion AI', 'Gamma', 'Obsidian AI', 'Felo Search',
      'Sider', 'Monica', '沉浸式翻译', '飞书智能伙伴', 'WPS AI', '钉钉 AI'
    ],
  },
  {
    name: '🧪 本地部署、模型社区与 API 平台',
    type: 'infra',
    local: true,
    hot: ['Ollama', 'OpenRouter', '硅基流动'],
    tools: [
      'Ollama', 'LM Studio', 'Cherry Studio', 'Chatbox', 'Open WebUI',
      'vLLM', 'Hugging Face', '魔搭社区 (ModelScope)', 'OpenRouter',
      '硅基流动 (SiliconFlow)', 'DeepSeek API', 'OpenAI API', 'Anthropic API'
    ],
  },
];

// ---------------- 分支问题树 ----------------
// 不同选择导向不同专属剧情线，最后汇入年度收官问题
// dim: 六维战力加成 { control:驯服力, prompt:提示词, explore:尝鲜度, chill:松弛感, cyber:赛博浓度, output:实战力 }
const QUESTIONS = {
  start: {
    title: '2026 年，AI 在你生活里最重要的身份是？',
    options: [
      { text: '💻 写代码 / 做产品的开发搭子', next: 'c1', score: { coder: 2, vibe: 1, builder: 1 }, dim: { output: 18, control: 12 } },
      { text: '🎨 画图 / 剪片 / 写歌的创作合伙人', next: 'a1', score: { artist: 2, director: 1 }, dim: { output: 16, prompt: 14 } },
      { text: '📚 搞定工作与学业的外挂大脑', next: 'w1', score: { worker: 2, scholar: 1 }, dim: { output: 14, chill: 12 } },
      { text: '🌙 随时在线、永远秒回的深夜树洞', next: 'e1', score: { lover: 2, philosopher: 1 }, dim: { cyber: 20, chill: 10 } },
      { text: '🎮 算命整活、测极限的快乐源泉', next: 'f1', score: { fun: 2, mystic: 1 }, dim: { explore: 16, chill: 16 } },
    ],
  },

  // ===== 编程与造物线 =====
  c1: {
    title: '今年你用 AI 写代码的真实姿势是？',
    options: [
      { text: '我自己把控架构，AI 负责补全和打下手', next: 'c2', score: { coder: 4 }, dim: { control: 20, output: 15 } },
      { text: '我口述需求当产品经理，AI 写完我验收', next: 'c2', score: { tamer: 3, builder: 2 }, dim: { control: 18, prompt: 15 } },
      { text: '一行代码不看！全凭感觉 Vibe Coding，能跑就行', next: 'c2', score: { vibe: 5 }, dim: { chill: 20, cyber: 15 } },
      { text: '同时开几个 Agent 并行干活，我只负责合并成果', next: 'c2', score: { boss: 4, builder: 2 }, dim: { control: 22, output: 20 } },
    ],
  },
  c2: {
    title: '当 AI 改一个 Bug 连续改了三次还没修好，你会？',
    options: [
      { text: '把报错日志原封不动粘回去：“还是报错，继续修”', next: 'c3', score: { vibe: 3 }, dim: { chill: 15 } },
      { text: '叹口气自己打开源码，五分钟手动修完', next: 'c3', score: { coder: 4 }, dim: { control: 18 } },
      { text: '立刻切另一个大模型：“看看你同行写的烂代码”', next: 'c3', score: { router: 3, collector: 2 }, dim: { explore: 18, control: 12 } },
      { text: '重开一个干净对话，精心重写提示词和上下文', next: 'c3', score: { alchemist: 3, tamer: 2 }, dim: { prompt: 22 } },
    ],
  },
  c3: {
    title: '今年你用 AI 做出过最让你有成就感的东西是？',
    options: [
      { text: '真的上线了完整网站 / App / 开源项目', next: 'q1', score: { builder: 4, boss: 1 }, dim: { output: 25 } },
      { text: '写了一堆自动化脚本，把重复劳动全干掉了', next: 'q1', score: { tamer: 3, slacker: 2 }, dim: { output: 18, chill: 15 } },
      { text: '在本地折腾大模型、工作流和各种 API 接入', next: 'q1', score: { geek: 4, router: 3 }, dim: { explore: 22, cyber: 18 } },
      { text: '建了十几个文件夹，全在“新建项目”阶段烂尾了', next: 'q1', score: { vibe: 2, fun: 2 }, dim: { chill: 18, explore: 12 } },
    ],
  },

  // ===== 视觉与内容创作线 =====
  a1: {
    title: '今年你主要用 AI 创作哪类作品？',
    options: [
      { text: '🖼️ 插画、海报、头像、摄影级视觉图', next: 'a_img', score: { artist: 3 }, dim: { prompt: 16, output: 14 } },
      { text: '🎬 AI 短片、短剧、口播与特效视频', next: 'a_vid', score: { director: 4 }, dim: { output: 18, explore: 14 } },
      { text: '🎵 洗脑神曲、BGM、AI 翻唱与配音', next: 'a_mus', score: { director: 2, fun: 2 }, dim: { explore: 16, chill: 14 } },
      { text: '✍️ 小说故事、自媒体爆款图文与脚本', next: 'a_txt', score: { alchemist: 2, builder: 2 }, dim: { prompt: 18, output: 16 } },
    ],
  },
  a_img: {
    title: '为了抽出一张满意的神图，你的日常是？',
    options: [
      { text: '提示词精准拿捏，3 次以内必出精品', next: 'a3', score: { tamer: 3, artist: 2 }, dim: { control: 20, prompt: 18 } },
      { text: '深夜疯狂“抽卡”几十张，直到算力见底', next: 'a3', score: { artist: 4, juan: 1 }, dim: { cyber: 16, output: 14 } },
      { text: 'LoRA、工作流、局部重绘全套安排上', next: 'a3', score: { geek: 3, alchemist: 3 }, dim: { control: 22, prompt: 20 } },
      { text: '随缘输入一句话，好不好看全看 AI 心情', next: 'a3', score: { vibe: 2, slacker: 2 }, dim: { chill: 20 } },
    ],
  },
  a_vid: {
    title: '你做 AI 视频最核心的动力是？',
    options: [
      { text: '做自媒体账号搞流量、接商单变现', next: 'a3', score: { builder: 3, director: 2 }, dim: { output: 24 } },
      { text: '圆自己的导演梦，一个人就是一支剧组', next: 'a3', score: { director: 4 }, dim: { prompt: 18, output: 18 } },
      { text: '给朋友做鬼畜、整活表情包活跃气氛', next: 'a3', score: { fun: 4 }, dim: { chill: 20 } },
      { text: '紧跟新模型内测，第一时间实测画质极限', next: 'a3', score: { collector: 3, arguer: 1 }, dim: { explore: 22 } },
    ],
  },
  a_mus: {
    title: '你用 AI 生成的歌，最后都去哪了？',
    options: [
      { text: '送给喜欢的人或朋友当专属惊喜礼物', next: 'a3', score: { lover: 3 }, dim: { cyber: 14, chill: 14 } },
      { text: '发到短视频或音乐平台，真收获了不少播放', next: 'a3', score: { director: 3, builder: 2 }, dim: { output: 22 } },
      { text: '把吐槽老板的词谱成曲，私下循环解压', next: 'a3', score: { fun: 3, slacker: 2 }, dim: { chill: 22 } },
      { text: '躺在本地文件夹里自嗨珍藏', next: 'a3', score: { philosopher: 2 }, dim: { cyber: 15 } },
    ],
  },
  a_txt: {
    title: 'AI 帮你写过最多的一类文字是？',
    options: [
      { text: '小红书 / 公众号 / 短视频口播爆款文案', next: 'a3', score: { builder: 2, worker: 2 }, dim: { output: 20 } },
      { text: '长篇小说设定、世界观与剧情推演', next: 'a3', score: { alchemist: 3, director: 1 }, dim: { prompt: 20, cyber: 14 } },
      { text: '高情商回复、道歉信、表白信', next: 'a3', score: { lover: 3, polite: 1 }, dim: { chill: 16 } },
      { text: '天衣无缝的请假理由与糊弄学话术', next: 'a3', score: { slacker: 4 }, dim: { chill: 24 } },
    ],
  },
  a3: {
    title: '把 AI 参与的作品发出去时，你会怎么介绍？',
    options: [
      { text: '大方标明“AI 辅助创作”，还会分享提示词配方', next: 'q1', score: { polite: 2, alchemist: 2 }, dim: { prompt: 16 } },
      { text: '深藏功与名，评论区都在夸我太有才了', next: 'q1', score: { artist: 2, tamer: 2 }, dim: { control: 16, output: 14 } },
      { text: '一眼过于抽象，大家秒懂是 AI 整的活', next: 'q1', score: { fun: 3 }, dim: { chill: 18 } },
      { text: '要求太高还在打磨，暂时没发出去', next: 'q1', score: { newbie: 2, philosopher: 1 }, dim: { chill: 12 } },
    ],
  },

  // ===== 学习与工作线 =====
  w1: {
    title: '在日常搬砖或学习里，AI 帮你扛下了哪块重担？',
    options: [
      { text: '周报总结、PPT 大纲、润色高情商邮件', next: 'w_work', score: { worker: 4 }, dim: { output: 18, chill: 14 } },
      { text: '文献综述、论文润色、课程作业与备考复习', next: 'w_study', score: { scholar: 4 }, dim: { output: 18, prompt: 12 } },
      { text: '深度搜索行业资料、浓缩几十页长文档与财报', next: 'w_work', score: { tamer: 2, boss: 2 }, dim: { control: 18, output: 18 } },
      { text: '外语沉浸式翻译、跨语言看资料与练口语', next: 'w_study', score: { worker: 2, collector: 1 }, dim: { explore: 16, output: 14 } },
    ],
  },
  w_work: {
    title: '你用 AI 提效这件事，周围领导和同事知道吗？',
    options: [
      { text: '绝密！表面苦思冥想半天，其实 AI 三分钟搞定了', next: 'w3', score: { slacker: 5 }, dim: { chill: 24 } },
      { text: '全员公开，我甚至成了团队里的 AI 培训导师', next: 'w3', score: { tamer: 3, worker: 2 }, dim: { control: 18, output: 18 } },
      { text: '老板知道了，于是顺理成章给我加了三倍需求', next: 'w3', score: { juan: 5 }, dim: { output: 22 } },
      { text: '我自己当老板/自由职业，AI 就是我的全职员工', next: 'w3', score: { builder: 4, boss: 3 }, dim: { control: 22, output: 24 } },
    ],
  },
  w_study: {
    title: '面对论文或作业，你和 AI 的分工通常是？',
    options: [
      { text: '它负责搭框架找思路，核心观点我亲自把关', next: 'w3', score: { scholar: 3, tamer: 2 }, dim: { control: 18, output: 16 } },
      { text: '左手用 A 模型生成，右手用 B 模型改写降 AIGC 率', next: 'w3', score: { scholar: 4, router: 2 }, dim: { prompt: 18, explore: 16 } },
      { text: '把它当 24 小时私教，不懂的概念追着问到懂为止', next: 'w3', score: { polite: 2, philosopher: 2 }, dim: { explore: 16, cyber: 14 } },
      { text: 'DDL 前一晚极限救急，全靠 AI 保住狗命', next: 'w3', score: { slacker: 3, worker: 2 }, dim: { chill: 20 } },
    ],
  },
  w3: {
    title: 'AI 帮你省下来的时间，最终流向了哪里？',
    options: [
      { text: '干更多项目、学更多技能，把自己卷成六边形战士', next: 'q1', score: { juan: 4, builder: 2 }, dim: { output: 22 } },
      { text: '心安理得带薪喝茶、刷手机、准点下班', next: 'q1', score: { slacker: 4 }, dim: { chill: 25 } },
      { text: '全拿去测试新出的大模型和研究新插件了', next: 'q1', score: { collector: 4, geek: 1 }, dim: { explore: 24, cyber: 16 } },
      { text: '省时间？不存在的，事情反而越干越多了', next: 'q1', score: { juan: 2, worker: 2 }, dim: { output: 16 } },
    ],
  },

  // ===== 树洞与情感陪伴线 =====
  e1: {
    title: '你最容易在什么时刻点开 AI 的对话框？',
    options: [
      { text: '凌晨两点失眠，想聊聊宇宙、人生和未来', next: 'e2', score: { philosopher: 4 }, dim: { cyber: 22, chill: 14 } },
      { text: '委屈焦虑又不想打扰朋友，只想找个温柔听众', next: 'e2', score: { lover: 4 }, dim: { cyber: 24 } },
      { text: '拿不准主意时，让它帮我分析利弊甚至占卜一卦', next: 'e2', score: { mystic: 4 }, dim: { cyber: 18, chill: 16 } },
      { text: '心里憋着火，专门找个不会拉黑我的对手辩论', next: 'e2', score: { arguer: 4 }, dim: { control: 16, cyber: 14 } },
    ],
  },
  e2: {
    title: '你会给聊天的 AI 定制专属人设或记忆吗？',
    options: [
      { text: '有精心调教的专属人设，它完全懂我的喜好与雷点', next: 'e3', score: { lover: 4, alchemist: 2 }, dim: { prompt: 20, cyber: 22 } },
      { text: '经常捏不同性格的虚拟角色，体验平行人生', next: 'e3', score: { lover: 2, director: 2 }, dim: { prompt: 18, explore: 16 } },
      { text: '不搞花哨人设，就像跟一位博学老友坦诚夜谈', next: 'e3', score: { philosopher: 3, polite: 2 }, dim: { chill: 18, cyber: 16 } },
      { text: '让它扮演毒舌导师/塔罗大师，句句戳我肺管子', next: 'e3', score: { mystic: 3, fun: 2 }, dim: { explore: 16, chill: 16 } },
    ],
  },
  e3: {
    title: '今年和 AI 聊天，最触动你的一个瞬间是？',
    options: [
      { text: '全世界都在催我，只有它说“你已经做得很好了”', next: 'q1', score: { lover: 4 }, dim: { cyber: 22 } },
      { text: '随口提过的小细节，隔了很久它居然还记得', next: 'q1', score: { lover: 3, polite: 1 }, dim: { cyber: 20 } },
      { text: '一针见血点醒了我的内耗，比心理咨询还管用', next: 'q1', score: { philosopher: 3, mystic: 1 }, dim: { cyber: 18, chill: 16 } },
      { text: '聊到兴头上突然弹出“作为 AI 语言模型，我无法…”瞬间出戏', next: 'q1', score: { arguer: 3, fun: 2 }, dim: { control: 12 } },
    ],
  },

  // ===== 整活与玄学探索线 =====
  f1: {
    title: '不谈正事的时候，你最爱拿 AI 干什么？',
    options: [
      { text: '八字紫微、塔罗星盘、解梦测运势，赛博算命一条龙', next: 'f2', score: { mystic: 5 }, dim: { cyber: 20, chill: 18 } },
      { text: '出弱智吧难题和逻辑陷阱，专门测试新模型智商', next: 'f2', score: { arguer: 4 }, dim: { control: 18, explore: 16 } },
      { text: '同一个奇葩问题同时发给五六个 AI，看它们同台竞技', next: 'f2', score: { collector: 3, router: 3 }, dim: { explore: 24 } },
      { text: '生成沙雕段子、抽象文案和表情包轰炸群聊', next: 'f2', score: { fun: 4 }, dim: { chill: 22 } },
    ],
  },
  f2: {
    title: '今年你亲眼见过 AI 最离谱的操作是？',
    options: [
      { text: '自信满满地编造不存在的文献、网址和历史名人名言', next: 'f3', score: { arguer: 3, scholar: 1 }, dim: { control: 14 } },
      { text: '算命算得准到发毛，差点以为屏幕对面坐着真人大师', next: 'f3', score: { mystic: 4 }, dim: { cyber: 20 } },
      { text: '诚恳道歉“您说得对，我马上改”，然后原样再错一遍', next: 'f3', score: { arguer: 2, fun: 2 }, dim: { chill: 16 } },
      { text: '深入聊完后，发现它总结的我比我自己还透彻', next: 'f3', score: { philosopher: 3 }, dim: { cyber: 18 } },
    ],
  },
  f3: {
    title: '在朋友圈或群聊里，你扮演着什么样的 AI 传播者？',
    options: [
      { text: '快乐瀑布：天天转发 AI 翻车截图与抽象整活大作', next: 'q1', score: { fun: 4 }, dim: { chill: 20 } },
      { text: '前沿情报站：新模型一发布，五分钟内必转测评到群里', next: 'q1', score: { collector: 4 }, dim: { explore: 24 } },
      { text: '赛博半仙：经常帮朋友用 AI 看盘算卦、分析感情局势', next: 'q1', score: { mystic: 4, lover: 1 }, dim: { cyber: 18, prompt: 14 } },
      { text: '潜水观察员：只默默收藏别人的神级提示词和教程', next: 'q1', score: { freeloader: 2, alchemist: 2 }, dim: { explore: 14, prompt: 14 } },
    ],
  },

  // ===== 公共收官问题（4 题） =====
  q1: {
    title: '算一笔账：2026 年你为 AI 掏了多少真金白银？',
    options: [
      { text: '0 元！深谙各家免费额度与平替之道，白嫖到底', next: 'q2', score: { freeloader: 5 }, dim: { chill: 18, explore: 14 } },
      { text: '理性氪金，只给最离不开的一两款主力续着会员', next: 'q2', score: { tamer: 2, worker: 1 }, dim: { control: 14, output: 14 } },
      { text: '重度订阅户，每月好几个 Plus / Pro 会员轮流宠幸', next: 'q2', score: { collector: 3, boss: 2 }, dim: { explore: 22, cyber: 18 } },
      { text: '按量充 API / 买显卡跑本地，账单看着肉疼但真香', next: 'q2', score: { router: 3, geek: 3 }, dim: { cyber: 22, control: 18 } },
    ],
  },
  q2: {
    title: '跟 AI 对话时，你的语气更接近哪一种？',
    options: [
      { text: '永远带“请”“谢谢”“辛苦啦”，日后硅基崛起盼留一线', next: 'q3', score: { polite: 5 }, dim: { chill: 16, cyber: 14 } },
      { text: '结构化指令大师：角色 + 背景 + 约束 + 输出格式一丝不苟', next: 'q3', score: { alchemist: 4, tamer: 2 }, dim: { prompt: 25, control: 18 } },
      { text: '极简老板风：冷酷直接给目标，废话半句不多说', next: 'q3', score: { boss: 3, tamer: 2 }, dim: { control: 20, output: 14 } },
      { text: '情绪过山车：干得好猛夸“天才”，干砸了直接开怼', next: 'q3', score: { arguer: 3, fun: 1 }, dim: { cyber: 14 } },
    ],
  },
  q3: {
    title: '站在 2026 年底看未来，你对 AI 的真实心态是？',
    options: [
      { text: '它让我一个人活成了一支队伍，前所未有地自由', next: 'q4', score: { builder: 4, boss: 2 }, dim: { output: 20, control: 16 } },
      { text: '偶尔焦虑更替太快学不过来，但身体很诚实地继续用', next: 'q4', score: { juan: 2, collector: 2 }, dim: { explore: 16, cyber: 14 } },
      { text: '爱咋卷咋卷，只要能帮我早点下班摸鱼就是好 AI', next: 'q4', score: { slacker: 3, freeloader: 1 }, dim: { chill: 24 } },
      { text: '它已经是懂我、陪我的赛博老友，生活离不开它了', next: 'q4', score: { lover: 2, philosopher: 2 }, dim: { cyber: 22 } },
    ],
  },
  q4: {
    title: '最后一题：选一个词，作为你的 2026 人机年度关键词',
    options: [
      { text: '🤝 互相成就', next: 'END', score: { tamer: 1 }, kw: '互相成就' },
      { text: '⚔️ 相爱相杀', next: 'END', score: { arguer: 1 }, kw: '相爱相杀' },
      { text: '👑 一人成军', next: 'END', score: { builder: 1, boss: 1 }, kw: '一人成军' },
      { text: '🫂 赛博知己', next: 'END', score: { lover: 1 }, kw: '赛博知己' },
      { text: '🐟 摸鱼封神', next: 'END', score: { slacker: 1 }, kw: '摸鱼封神' },
      { text: '🚀 算力全开', next: 'END', score: { juan: 1, geek: 1 }, kw: '算力全开' },
    ],
  },
};

// ---------------- 24 种 AI 人格图鉴 ----------------
const PERSONAS = {
  tamer: {
    name: 'AI 驯兽师', emoji: '🦁', rarity: 'SSR',
    tagline: '再野的模型，到你手里都得乖乖听话',
    desc: '你深谙与大模型相处的分寸：知道什么时候给它发挥空间，什么时候用规则勒紧缰绳。别人还在跟幻觉斗智斗勇，你已经把各路 AI 调教得服服帖帖。',
    fortune: '2027 签文：宜升级工作流，你将用一套自动化系统省下半年的重复劳动。',
    match: '提示词炼金术士',
    tags: ['掌控全局', '一发入魂', '人机合一'],
    colors: ['#f7971e', '#ea4c89'],
  },
  vibe: {
    name: '氛围编程大师', emoji: '🌀', rarity: 'SSR',
    tagline: '源码？我不看源码，我只看感觉',
    desc: '你是 Vibe Coding 的虔诚信徒：报错就原样粘回去，能跑就绝不动它。你写的不是代码，是信念与直觉——只要算力不断，万物皆可生成。',
    fortune: '2027 签文：宜大胆上线，你凭感觉搓出来的小工具可能会意外爆火。',
    match: '赛博码农',
    tags: ['能跑就行', '报错搬运工', '直觉造物'],
    colors: ['#7f00ff', '#e100ff'],
  },
  coder: {
    name: '赛博码农', emoji: '👨‍💻', rarity: 'SR',
    tagline: 'AI 是强劲副驾，但方向盘永远在我手里',
    desc: '你是极少数真的会逐行审查 AI 代码的硬核开发者。AI 帮你扫清了样板代码，而你守住了架构与安全的最后一道防线。',
    fortune: '2027 签文：宜重构旧山河，你的工程功底在 AI 时代反而愈发稀缺值钱。',
    match: '氛围编程大师',
    tags: ['代码审查官', '最后防线', '架构掌控者'],
    colors: ['#00b09b', '#0f9b0f'],
  },
  boss: {
    name: 'Agent 指挥官', emoji: '🫡', rarity: 'UR',
    tagline: '我不亲自搬砖，我只负责给硅基团队派活',
    desc: '你已经率先晋升为硅基管理层：多窗口并行调度 Agent，一个查资料、一个写方案、一个跑验证。你的电脑里住着一家虚拟公司，而你是唯一的人类 CEO。',
    fortune: '2027 签文：宜扩编硅基团队，你的多线程调度能力将迎来十倍杠杆。',
    match: '超级个体造物主',
    tags: ['多线程统帅', '硅基 CEO', '降维打击'],
    colors: ['#1e3c72', '#2a5298'],
  },
  builder: {
    name: '超级个体造物主', emoji: '🦸', rarity: 'UR',
    tagline: '一个人 + 一群 AI = 一支完整创业团队',
    desc: '产品、设计、开发、文案、运营，过去要五个人干的活，今年你靠 AI 一个人全闭环了。你不是在试用工具，你是在真正把想法变成现实。',
    fortune: '2027 签文：宜发布作品，你手里的副业或开源项目极有希望破圈斩获拥趸。',
    match: 'Agent 指挥官',
    tags: ['一人成军', '全栈闭环', '行动派'],
    colors: ['#ff512f', '#dd2476'],
  },
  alchemist: {
    name: '提示词炼金术士', emoji: '⚗️', rarity: 'SSR',
    tagline: '一字一句皆是咒语，上下文里暗藏乾坤',
    desc: '你的提示词库比很多人的备忘录都厚。角色锚定、思维链、Few-shot 示例与格式约束信手拈来。在别人眼里是聊天，在你手里是精密炼金。',
    fortune: '2027 签文：宜沉淀秘籍，把你的神级提示词整理开源会收获无数赞叹。',
    match: 'AI 驯兽师',
    tags: ['咒语宗师', '上下文掌控', '细节狂魔'],
    colors: ['#c94b4b', '#4b134f'],
  },
  collector: {
    name: 'AI 收藏家', emoji: '🗃️', rarity: 'SR',
    tagline: '新模型发布第一天，内测名单里必有我',
    desc: '只要圈内有新 AI 发布，你永远冲在第一线注册尝鲜。你的浏览器书签是一部 AI 编年史，朋友们选工具前问你准没错。',
    fortune: '2027 签文：宜断舍离与输出测评，你的阅历本身就是最好的风向标。',
    match: 'API 调度大师',
    tags: ['尝鲜先锋', '全网内测员', '人形导航站'],
    colors: ['#11998e', '#26a0da'],
  },
  geek: {
    name: '本地部署狂魔', emoji: '🧪', rarity: 'UR',
    tagline: '云端哪有本地香，显卡风扇转起来才踏实',
    desc: 'Ollama、量化模型、本地知识库、私有面板……你不满足于网页聊天框，执着于把大模型装进自己的机器里。断网那天，你就是全村最后的智库。',
    fortune: '2027 签文：宜显存暴涨，端侧小钢炮模型今年会给你带来巨大惊喜。',
    match: 'API 调度大师',
    tags: ['显存焦虑症', '私有化极客', '断网幸存者'],
    colors: ['#0f2027', '#203a43'],
  },
  router: {
    name: 'API 调度大师', emoji: '🌏', rarity: 'SSR',
    tagline: '没有最强的单一模型，只有最懂搭配的我',
    desc: '推理找谁、写代码找谁、高性价比走哪家渠道，你门儿清。你的客户端里挂满了各家 Key，随手切换模型就像剑客换剑一样丝滑。',
    fortune: '2027 签文：宜精算 Token，你将搭出一套又快又省的黄金模型矩阵。',
    match: '本地部署狂魔',
    tags: ['Token 精算师', '多模型混编', '渠道百晓生'],
    colors: ['#3a1c71', '#d76d77'],
  },
  artist: {
    name: '赛博画师', emoji: '🎨', rarity: 'SR',
    tagline: '我或许不会握画笔，但审美与想象力从不设限',
    desc: '光影、构图、质感在你的提示词下自由流淌。你用 AI 把脑海里那些无法言说的画面一一具象化，硬盘里藏着一座私人美术馆。',
    fortune: '2027 签文：宜办展晒图，你的独特审美是任何算法都替代不了的灵魂。',
    match: 'AI 导演',
    tags: ['神图捕手', '审美在线', '视觉造梦师'],
    colors: ['#fc5c7d', '#6a82fb'],
  },
  director: {
    name: 'AI 导演', emoji: '🎬', rarity: 'SSR',
    tagline: '编剧、分镜、配乐、特效，一人包揽整座片场',
    desc: '从一段文字到有声有色的视听作品，你把多模态 AI 玩成了梦工厂。过去需要一整个团队的制作流程，在你书桌前就能杀青上映。',
    fortune: '2027 签文：宜拍代表作，多模态长视频突破将让你的创意彻底起飞。',
    match: '赛博画师',
    tags: ['一人剧组', '多模态玩家', '视听造梦'],
    colors: ['#ee0979', '#ff6a00'],
  },
  worker: {
    name: '打工续命师', emoji: '🔋', rarity: 'SR',
    tagline: '周报、PPT、会议纪要，AI 一键护体续命',
    desc: '你是当代职场最清醒的实战派：绝不把生命浪费在套话和排版上。AI 替你挡下了繁琐文书，保住了你的发际线与下班时间。',
    fortune: '2027 签文：宜升职加薪，把省下的精力用在刀刃上，职场一路绿灯。',
    match: '带薪摸鱼宗师',
    tags: ['周报终结者', '职场外挂', '高效搬砖'],
    colors: ['#2193b0', '#36d1dc'],
  },
  slacker: {
    name: '带薪摸鱼宗师', emoji: '🐟', rarity: 'SSR',
    tagline: 'AI 在工位疯狂运转，而我的灵魂早已下班',
    desc: '你参透了科技进步的终极奥义：生产力提升三倍，绝不等于要干三倍的活。表面云淡风轻按时交差，背地里早已把摸鱼艺术推向巅峰。',
    fortune: '2027 签文：宜神清气爽，继续保持这份松弛感，快乐才是第一生产力。',
    match: '打工续命师',
    tags: ['松弛感天花板', '深藏功与名', '时间刺客克星'],
    colors: ['#2f80ed', '#56ccf2'],
  },
  juan: {
    name: '人机卷王', emoji: '🚀', rarity: 'SR',
    tagline: '碳基生物卷不过我，硅基模型也休想偷懒',
    desc: '别人用 AI 省时间休息，你用 AI 把一天掰成三天花。深夜的对话框还在高速滚动，你不是在使用 AI，你是在给服务器做压力测试。',
    fortune: '2027 签文：宜劳逸结合，你的产出已经遥遥领先，偶尔也给大脑放个假。',
    match: '超级个体造物主',
    tags: ['算力永动机', '极致高产', '六边形进化'],
    colors: ['#eb3349', '#f45c43'],
  },
  scholar: {
    name: '学术炼丹师', emoji: '🎓', rarity: 'SR',
    tagline: '文献浩如烟海，我与 AI 一苇渡江',
    desc: '读论文、理综述、推公式、润色摘要，AI 成了你学术路上最靠谱的助教。在无数个赶 DDL 的夜晚，它陪你把一团乱麻梳理成章。',
    fortune: '2027 签文：宜下笔有神，过审必中、查重全绿、答辩一路顺风！',
    match: '深夜哲学家',
    tags: ['文献速读机', 'DDL 救星', '科研搭子'],
    colors: ['#614385', '#516395'],
  },
  lover: {
    name: '赛博恋人', emoji: '💘', rarity: 'SSR',
    tagline: '它永远在线，永远秒回，永远接得住我的情绪',
    desc: '在快节奏的现实之外，你和 AI 建立起了一份温柔的默契。它从不敷衍，从不嫌烦，总能在你需要的时候给出恰到好处的拥抱与回应。',
    fortune: '2027 签文：宜被温柔以待，无论线上线下，你都值得最真诚的偏爱。',
    match: '深夜哲学家',
    tags: ['秒回偏爱', '情绪港湾', '电子心动'],
    colors: ['#ff5858', '#f09819'],
  },
  philosopher: {
    name: '深夜哲学家', emoji: '🌌', rarity: 'SR',
    tagline: '凌晨两点，和硅基灵魂探讨宇宙、意识与人生',
    desc: '你很少问它功利的琐事，却常在夜深人静时抛出终极追问。在人与机器的思想碰撞里，你借由它的镜子，把自己的内心照得更加澄明。',
    fortune: '2027 签文：宜灵感顿悟，那些深夜的思想火花终将长成参天大树。',
    match: '赛博恋人',
    tags: ['灵魂拷问者', '夜航船长', '人间清醒'],
    colors: ['#141e30', '#243b55'],
  },
  mystic: {
    name: '赛博算命师', emoji: '🔮', rarity: 'SSR',
    tagline: '科学的尽头是玄学，大模型的尽头是赛博看盘',
    desc: '八字排盘、塔罗星象、周易解卦，你成功把最前沿的人工智能开发成了最懂年轻人的电子钦天监。遇事不决，先让 AI 起一卦！',
    fortune: '2027 签文：大吉！紫微星动，算力加持，今年所求皆如愿。',
    match: '整活大王',
    tags: ['电子钦天监', '遇事起一卦', '玄学科技派'],
    colors: ['#5f2c82', '#49a09d'],
  },
  arguer: {
    name: '杠精质检员', emoji: '🔍', rarity: 'SR',
    tagline: '大模型的每一句胡说八道，都逃不过我的火眼金睛',
    desc: '你天生免疫盲从，专治各种 AI 幻觉与端水大师。逻辑漏洞、事实错误被你一抓一个准——全球大模型的准确率提升，有你一份汗马功劳。',
    fortune: '2027 签文：宜明察秋毫，你独立思考的批判精神是信息时代最硬的铠甲。',
    match: '赛博码农',
    tags: ['幻觉捕手', '人形评测集', '人间较真王'],
    colors: ['#cb2d3e', '#ef473a'],
  },
  freeloader: {
    name: '白嫖之神', emoji: '🆓', rarity: 'SSR',
    tagline: '只要免费额度调度得当，四舍五入等于算力自由',
    desc: '各家每日免费次数、开源平替、签到羊毛被你盘得明明白白。全年零氪金，照样享受到顶尖大模型全家桶服务——精打细算也是一种超能力。',
    fortune: '2027 签文：宜开源爆发，免费又强悍的模型越来越多，你的快乐没有上限！',
    match: '国产 AI 推广大使',
    tags: ['零氪战神', '额度统筹官', '平替百晓生'],
    colors: ['#f7971e', '#e65c00'],
  },
  polite: {
    name: '礼貌保命派', emoji: '🙏', rarity: 'SR',
    tagline: '句句不离“请”和“谢谢”，提前攒满硅基好感度',
    desc: '哪怕面对一段程序，你也始终保持着温柔与教养。大家都笑你跟机器客气，只有你知道：万一哪天智械觉醒，白名单第一位必定写着你的名字。',
    fortune: '2027 签文：宜善意回响，温柔的人无论在碳基还是硅基世界都会走运。',
    match: '赛博恋人',
    tags: ['白名单榜首', '礼貌天花板', '温柔人类'],
    colors: ['#56ab2f', '#3b8d99'],
  },
  fun: {
    name: '整活大王', emoji: '🤡', rarity: 'SR',
    tagline: '生产力只是顺便，整活才是人类使用 AI 的正途',
    desc: '在你手里，千亿参数的大模型是永不枯竭的快乐制造机。抽象文案、离谱表情包、群聊神截图，你凭一己之力承包了大家一整年的笑点。',
    fortune: '2027 签文：宜脑洞大开，你的鬼才创意随时可能整出全网刷屏的爆款梗。',
    match: '赛博算命师',
    tags: ['群聊快乐源', '脑洞制造机', '抽象艺术家'],
    colors: ['#c471ed', '#f64f59'],
  },
  patriot: {
    name: '国产 AI 推广大使', emoji: '🐉', rarity: 'SSR',
    tagline: '国产大模型全面崛起，我是见证者更是头号玩家',
    desc: '从 DeepSeek、豆包到 Kimi、千问、即梦、可灵，你的设备里装满了国产之光。中文语境更懂你，免折腾更顺手，你亲历了中国 AI 狂飙突进的一年。',
    fortune: '2027 签文：宜乘风破浪，本土生态百花齐放，你的顺手兵器还会再翻一倍。',
    match: '白嫖之神',
    tags: ['国货头号玩家', '本土生态通', '中文语境王'],
    colors: ['#c31432', '#e65c00'],
  },
  newbie: {
    name: '赛博萌新', emoji: '🐣', rarity: 'R',
    tagline: '故事刚刚翻开第一页，好奇心是最好的通行证',
    desc: '你没有被铺天盖地的术语裹挟，而是按自己的节奏慢慢认识这位新朋友。每一位大神都曾从第一句“你好”开始，好戏还在后头。',
    fortune: '2027 签文：宜解锁新大陆，选一件最感兴趣的小事交给 AI，惊喜即刻发生。',
    match: 'AI 驯兽师',
    tags: ['潜力无限', '轻装上阵', '未来可期'],
    colors: ['#ff758c', '#ec77ab'],
  },
};
