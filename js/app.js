// =============================================================
//  主逻辑：选工具(支持搜索/预设/自定义) → 选本命 → 分支问答 → 六维与人格结算 → 图鉴与彩纸
// =============================================================
(function () {
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = 'ai_wrapped_2026_unlocked';

  // ---------------- 自动识别部署网址与仓库地址 ----------------
  function resolveLinks() {
    if (typeof CUSTOM_SITE_URL === 'string' && CUSTOM_SITE_URL.trim()) {
      const clean = CUSTOM_SITE_URL.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
      return { siteDisplay: clean, siteHref: 'https://' + clean, repoHref: 'https://github.com/' };
    }
    const host = location.hostname || '';
    const pathParts = (location.pathname || '').split('/').filter(Boolean);
    if (host.endsWith('.github.io')) {
      const user = host.replace(/\.github\.io$/, '');
      const repo = pathParts[0] && !pathParts[0].endsWith('.html') ? pathParts[0] : '';
      const disp = host + (repo ? '/' + repo : '');
      return {
        siteDisplay: disp,
        siteHref: 'https://' + disp,
        repoHref: 'https://github.com/' + user + (repo ? '/' + repo : ''),
      };
    }
    if (location.protocol.startsWith('http') && host !== '127.0.0.1' && host !== 'localhost') {
      const cleanPath = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
      return {
        siteDisplay: location.host + cleanPath,
        siteHref: location.origin + cleanPath,
        repoHref: 'https://github.com/',
      };
    }
    return {
      siteDisplay: 'GitHub 搜索：ai-wrapped-2026',
      siteHref: '',
      repoHref: 'https://github.com/',
    };
  }
  const LINKS = resolveLinks();

  // ---------------- 工具索引 ----------------
  const TOOL_INFO = {};
  const HOT_PRESET = [];
  const CN_PRESET = [];
  const DEV_PRESET = [];

  TOOL_GROUPS.forEach((g) => {
    (g.hot || []).forEach((t) => {
      if (!HOT_PRESET.includes(t)) HOT_PRESET.push(t);
      if (g.cn && !CN_PRESET.includes(t)) CN_PRESET.push(t);
    });
    g.tools.forEach((t) => {
      TOOL_INFO[t] = { type: g.type, cn: !!g.cn, local: !!g.local };
      if (g.cn && CN_PRESET.length < 12 && !CN_PRESET.includes(t)) CN_PRESET.push(t);
      if ((g.type === 'code' || g.type === 'infra') && DEV_PRESET.length < 10 && (g.hot || []).includes(t)) {
        DEV_PRESET.push(t);
      }
    });
  });

  const state = {
    nickname: '',
    tools: [],
    customTools: [],
    fav: null,
    history: [],
    current: 'start',
    filter: '',
  };
  const EST_TOTAL = 8;

  // ---------------- 图鉴解锁记录 ----------------
  function getUnlocked() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }
  function unlockPersona(key) {
    const list = getUnlocked();
    if (!list.includes(key)) {
      list.push(key);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (_) {}
    }
    updateUnlockBadge();
  }
  function updateUnlockBadge() {
    const total = Object.keys(PERSONAS).length;
    const count = getUnlocked().filter((k) => PERSONAS[k]).length;
    $('unlock-count').textContent = `${count}/${total}`;
  }

  function renderPokedex() {
    const unlocked = getUnlocked();
    const grid = $('pokedex-grid');
    grid.innerHTML = '';
    Object.entries(PERSONAS).forEach(([key, p]) => {
      const isOn = unlocked.includes(key);
      const div = document.createElement('div');
      div.className = 'poke-card' + (isOn ? ' unlocked' : '');
      div.innerHTML = `
        <div class="poke-top">
          <span class="poke-emoji">${p.emoji}</span>
          <span class="poke-badge">${p.rarity} · ${isOn ? '已解锁' : '待解锁'}</span>
        </div>
        <div class="poke-name">${p.name}</div>
        <div class="poke-tag">${p.tagline}</div>
      `;
      grid.appendChild(div);
    });
    $('pokedex-modal').classList.add('show');
  }

  // ---------------- 页面切换 & 轻提示 ----------------
  function show(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // ---------------- 第 1 步：选工具 ----------------
  function toggleTool(t) {
    const i = state.tools.indexOf(t);
    if (i >= 0) state.tools.splice(i, 1);
    else state.tools.push(t);
  }

  function renderTools() {
    const wrap = $('tool-groups');
    wrap.innerHTML = '';
    const q = state.filter.trim().toLowerCase();

    const groupsToRender = [...TOOL_GROUPS];
    if (state.customTools.length) {
      groupsToRender.unshift({
        name: '✨ 我自定义添加的 AI',
        type: 'custom',
        tools: state.customTools,
      });
    }

    let anyShown = false;
    groupsToRender.forEach((g) => {
      const matched = q ? g.tools.filter((t) => t.toLowerCase().includes(q)) : g.tools;
      if (!matched.length) return;
      anyShown = true;

      const box = document.createElement('div');
      box.className = 'group';
      box.innerHTML = `<div class="group-name">${g.name}</div>`;
      const chips = document.createElement('div');
      chips.className = 'chips';
      matched.forEach((t) => {
        const c = document.createElement('div');
        c.className = 'chip' + (state.tools.includes(t) ? ' on' : '');
        c.textContent = t;
        c.onclick = () => {
          toggleTool(t);
          c.classList.toggle('on');
          updateToolCount();
        };
        chips.appendChild(c);
      });
      box.appendChild(chips);
      wrap.appendChild(box);
    });

    if (!anyShown) {
      wrap.innerHTML = `<p class="hint" style="padding:28px 0;">没有搜到「${state.filter}」，可以直接在上方输入框点「+ 添加」加入你的清单！</p>`;
    }
    updateToolCount();
  }

  function updateToolCount() {
    $('tool-count').textContent = state.tools.length;
    $('btn-tools-next').disabled = state.tools.length === 0;
  }

  function applyPreset(kind) {
    if (kind === 'clear') {
      state.tools = [];
      toast('已清空所选工具');
    } else {
      const target = kind === 'hot' ? HOT_PRESET.slice(0, 10) : kind === 'cn' ? CN_PRESET : DEV_PRESET;
      target.forEach((t) => { if (!state.tools.includes(t)) state.tools.push(t); });
      toast(`已一键点亮 ${target.length} 款常用 AI`);
    }
    renderTools();
  }

  function addCustomTool() {
    const input = $('custom-tool-input');
    const name = input.value.trim();
    if (!name) return;
    if (!TOOL_INFO[name]) {
      TOOL_INFO[name] = { type: 'agent', cn: /[\u4e00-\u9fa5]/.test(name), local: false };
      if (!state.customTools.includes(name)) state.customTools.push(name);
    }
    if (!state.tools.includes(name)) state.tools.push(name);
    input.value = '';
    state.filter = '';
    $('tool-search').value = '';
    renderTools();
    toast(`已添加并选中「${name}」`);
  }

  // ---------------- 第 2 步：选本命 AI ----------------
  function renderFav() {
    if (state.tools.length === 1) {
      state.fav = state.tools[0];
      startQuiz();
      return;
    }
    const list = $('fav-list');
    list.innerHTML = '';
    state.tools.forEach((t) => {
      const c = document.createElement('div');
      c.className = 'chip' + (state.fav === t ? ' on' : '');
      c.textContent = t;
      c.onclick = () => {
        state.fav = t;
        list.querySelectorAll('.chip').forEach((el) => el.classList.remove('on'));
        c.classList.add('on');
        setTimeout(startQuiz, 220);
      };
      list.appendChild(c);
    });
    show('screen-fav');
  }

  // ---------------- 第 3 步：分支问答 ----------------
  function startQuiz() {
    state.history = [];
    state.current = 'start';
    renderQuestion();
    show('screen-quiz');
  }

  function renderQuestion() {
    const q = QUESTIONS[state.current];
    const n = state.history.length;
    $('quiz-step').textContent = `问题 ${n + 1} / ${EST_TOTAL}`;
    $('progress-bar').style.width = ((n + 0.3) / EST_TOTAL) * 100 + '%';
    $('quiz-title').textContent = q.title;
    const box = $('quiz-options');
    box.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'option';
      b.style.animationDelay = idx * 0.045 + 's';
      b.textContent = opt.text;
      b.onclick = () => choose(idx);
      box.appendChild(b);
    });
    $('btn-back').style.visibility = n > 0 ? 'visible' : 'hidden';
  }

  function choose(idx) {
    const opt = QUESTIONS[state.current].options[idx];
    state.history.push({ qid: state.current, idx });
    if (opt.next === 'END') {
      $('progress-bar').style.width = '100%';
      finish();
    } else {
      state.current = opt.next;
      renderQuestion();
    }
  }

  function back() {
    const last = state.history.pop();
    if (!last) return;
    state.current = last.qid;
    renderQuestion();
  }

  // ---------------- 结果计算 & 六维战力 ----------------
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function seeded(seed) {
    let x = seed || 12345;
    return () => {
      x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
      return ((x >>> 0) % 100000) / 100000;
    };
  }

  function compute() {
    const scores = {};
    Object.keys(PERSONAS).forEach((k) => (scores[k] = 0));
    const rawDim = { control: 42, prompt: 40, explore: 38, chill: 40, cyber: 42, output: 42 };
    let keyword = '互相成就';

    // 答题计分与战力维度累加
    state.history.forEach(({ qid, idx }) => {
      const opt = QUESTIONS[qid].options[idx];
      Object.entries(opt.score || {}).forEach(([k, v]) => {
        if (scores[k] !== undefined) scores[k] += v;
      });
      Object.entries(opt.dim || {}).forEach(([d, v]) => {
        if (rawDim[d] !== undefined) rawDim[d] += v;
      });
      if (opt.kw) keyword = opt.kw;
    });

    // 工具生态计分
    const n = state.tools.length;
    const types = {};
    let cn = 0;
    let localCount = 0;
    state.tools.forEach((t) => {
      const info = TOOL_INFO[t] || { type: 'chat', cn: false, local: false };
      types[info.type] = (types[info.type] || 0) + 1;
      if (info.cn) cn++;
      if (info.local) localCount++;
    });

    rawDim.explore += Math.min(40, n * 2.4);
    rawDim.cyber += Math.min(24, localCount * 6 + n * 1.2);
    rawDim.output += Math.min(22, ((types.code || 0) + (types.agent || 0) + (types.image || 0)) * 3);

    if (n >= 18) scores.collector += 4 + Math.floor((n - 18) / 4);
    else if (n >= 11) scores.collector += 2;
    if (n <= 2) scores.newbie += 5;

    if (cn >= 4 && cn / n >= 0.65) scores.patriot += 3 + Math.min(5, Math.floor(cn / 2));
    if (state.fav && TOOL_INFO[state.fav] && TOOL_INFO[state.fav].cn) scores.patriot += 1.5;

    if (localCount >= 3) { scores.geek += 3.5; scores.router += 2.5; }
    if ((types.code || 0) >= 3) { scores.coder += 1.5; scores.vibe += 1.5; scores.builder += 1.5; }
    if ((types.image || 0) >= 3) scores.artist += 2;
    if ((types.video || 0) + (types.audio || 0) >= 3) scores.director += 2.5;
    if ((types.agent || 0) >= 3) { scores.boss += 2; scores.builder += 1.5; }

    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const main = ranked[0][0];
    const hidden = ranked[1][0];

    const rnd = seeded(hashStr(state.tools.join('|') + JSON.stringify(state.history) + main));
    const clampDim = (val) => Math.max(52, Math.min(99, Math.round(val + rnd() * 7)));

    const dims = [
      { label: '驯服掌控', val: clampDim(rawDim.control) },
      { label: '咒语功力', val: clampDim(rawDim.prompt) },
      { label: '尝鲜广度', val: clampDim(rawDim.explore) },
      { label: '摸鱼松弛', val: clampDim(rawDim.chill) },
      { label: '赛博浓度', val: clampDim(rawDim.cyber) },
      { label: '实战产出', val: clampDim(rawDim.output) },
    ];

    const chats = Math.round((360 + n * 125 + rnd() * 980) / 10) * 10;
    const beat = Math.min(99, Math.floor(74 + rnd() * 22 + Math.min(n, 15) * 0.25));
    const nightOwl = ['lover', 'philosopher', 'juan', 'geek', 'mystic'].includes(main);
    const times = ['上午 10:30', '下午 15:00', '晚上 21:30', '深夜 23:40', '凌晨 01:15'];
    const peak = nightOwl ? '凌晨 02:00' : times[Math.floor(rnd() * times.length)];

    return {
      nickname: state.nickname,
      key: main,
      persona: PERSONAS[main],
      hidden: PERSONAS[hidden],
      keyword,
      fav: state.fav,
      tools: state.tools.slice(),
      dims,
      stats: [
        { num: n + ' 款', label: '年度点亮 AI' },
        { num: chats.toLocaleString() + '+', label: '年度对话（估）' },
        { num: beat + '%', label: '超越全网玩家' },
        { num: peak, label: '灵感高发时段' },
      ],
    };
  }

  // ---------------- 彩纸特效 ----------------
  function fireConfetti() {
    const canvas = $('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#7f5cff', '#ff5ca8', '#ffb35c', '#38ef7d', '#2fd3ff', '#ffffff'];
    const pieces = Array.from({ length: 70 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -8 - Math.random() * 11,
      size: 6 + Math.random() * 6,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.vx *= 0.99;
        p.rot += p.vr;
        if (frame > 45) p.alpha -= 0.022;
        if (p.alpha > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });
      frame++;
      if (alive && frame < 120) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // ---------------- 展示结果 ----------------
  let lastResult = null;

  function finish() {
    show('screen-loading');
    const msgs = [
      '正在解析你的 2026 赛博基因……',
      '正在测算你与大模型的默契指数……',
      '正在抽取 2027 专属硅基运势签……',
      '报告生成完毕，准备揭晓 ✨',
    ];
    let i = 0;
    $('loading-text').textContent = msgs[0];
    const timer = setInterval(() => {
      i = (i + 1) % msgs.length;
      $('loading-text').textContent = msgs[i];
    }, 520);
    setTimeout(() => {
      clearInterval(timer);
      lastResult = compute();
      unlockPersona(lastResult.key);
      renderResult(lastResult);
      show('screen-result');
      fireConfetti();
    }, 2000);
  }

  function renderResult(r) {
    const p = r.persona;
    const card = $('result-card');
    card.style.setProperty('--c1', p.colors[0]);
    card.style.setProperty('--c2', p.colors[1]);

    const ownerTitle = r.nickname ? `@${r.nickname} 的 2026 AI 年度报告` : '我的 2026 AI 年度报告';
    $('r-owner').textContent = ownerTitle;
    $('r-rarity').textContent = `${p.rarity} 稀有度`;
    $('r-emoji').textContent = p.emoji;
    $('r-name').textContent = p.name;
    $('r-tagline').textContent = '「' + p.tagline + '」';
    $('r-tags').innerHTML = p.tags.map((t) => `<span>#${t}</span>`).join('');
    $('r-desc').textContent = p.desc;

    $('r-stats').innerHTML =
      r.stats.map((s) => `<div class="stat"><div class="stat-num">${s.num}</div><div class="stat-label">${s.label}</div></div>`).join('') +
      `<div class="stat"><div class="stat-num">${r.fav}</div><div class="stat-label">年度本命 AI</div></div>` +
      `<div class="stat"><div class="stat-num">${r.keyword}</div><div class="stat-label">年度人机关键词</div></div>`;

    $('r-dims').innerHTML = r.dims
      .map(
        (d) => `
      <div class="dim-row">
        <div class="dim-head"><span>${d.label}</span><b>${d.val}</b></div>
        <div class="dim-track"><div class="dim-fill" style="width:${d.val}%"></div></div>
      </div>`
      )
      .join('');

    $('r-hidden').textContent = `${r.hidden.emoji} ${r.hidden.name}`;
    $('r-match').textContent = `✨ ${p.match}`;
    $('r-fortune').textContent = `🔮 ${p.fortune}`;

    $('r-tools').innerHTML = r.tools
      .map((t) => `<span class="${t === r.fav ? 'fav' : ''}">${t === r.fav ? '❤️ ' : ''}${t}</span>`)
      .join('');
  }

  function shareText(r) {
    const prefix = r.nickname ? `${r.nickname}的` : '我的';
    const linkPart = LINKS.siteHref ? `👉 ${LINKS.siteHref}` : `（${LINKS.siteDisplay}）`;
    return (
      `${prefix} 2026 AI 年度人格是【${r.persona.emoji} ${r.persona.name}】（${r.persona.rarity}）——「${r.persona.tagline}」！\n` +
      `今年点亮了 ${r.tools.length} 款 AI，年度本命是 ${r.fav}，关键词「${r.keyword}」，最佳拍档是「${r.persona.match}」。\n` +
      `测测你的 2026 AI 年度报告 ${linkPart}`
    );
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return Promise.resolve();
  }

  // ---------------- 事件绑定 ----------------
  $('btn-home-logo').onclick = () => show('screen-home');
  $('btn-pokedex').onclick = renderPokedex;
  $('btn-result-pokedex').onclick = renderPokedex;
  $('btn-close-pokedex').onclick = () => $('pokedex-modal').classList.remove('show');
  $('pokedex-modal').onclick = (e) => { if (e.target.id === 'pokedex-modal') e.currentTarget.classList.remove('show'); };

  $('btn-start').onclick = () => {
    state.nickname = $('nickname-input').value.trim();
    renderTools();
    show('screen-tools');
  };

  $('tool-search').oninput = (e) => {
    state.filter = e.target.value;
    renderTools();
  };

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.onclick = () => applyPreset(btn.dataset.preset);
  });

  $('btn-add-custom').onclick = addCustomTool;
  $('custom-tool-input').onkeydown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addCustomTool(); }
  };

  $('btn-tools-next').onclick = renderFav;
  $('btn-fav-back').onclick = () => show('screen-tools');
  $('btn-back').onclick = back;

  $('btn-restart').onclick = () => {
    state.fav = null;
    state.history = [];
    show('screen-home');
  };

  $('btn-copy').onclick = () => {
    if (!lastResult) return;
    copyText(shareText(lastResult)).then(
      () => toast('分享文案已复制，快去发圈吧！'),
      () => toast('复制失败，请手动截图分享')
    );
  };

  $('btn-poster').onclick = () => {
    if (!lastResult) return;
    const url = drawPoster(lastResult, LINKS.siteDisplay);
    $('poster-img').src = url;
    $('btn-download').href = url;
    const fname = (lastResult.nickname ? `${lastResult.nickname}_` : '我的') + '2026AI年度报告.png';
    $('btn-download').setAttribute('download', fname);
    $('poster-modal').classList.add('show');
  };

  $('btn-close-modal').onclick = () => $('poster-modal').classList.remove('show');
  $('poster-modal').onclick = (e) => { if (e.target.id === 'poster-modal') e.currentTarget.classList.remove('show'); };

  // 注入自动识别的 GitHub 仓库链接
  $('top-github-link').href = LINKS.repoHref;
  $('footer-link').href = LINKS.repoHref;
  updateUnlockBadge();
})();
