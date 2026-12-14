// =============================================================
//  高清分享海报绘制（1080 × 1920）：纯原生 Canvas，零第三方库依赖
// =============================================================
function drawPoster(r, siteDisplay) {
  const W = 1080, H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif';
  const EMOJI_FONT = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  const p = r.persona;

  function rr(x, y, w, h, rad) {
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function wrap(str, maxW) {
    const lines = [];
    let line = '';
    for (const ch of str) {
      if (ctx.measureText(line + ch).width > maxW && line && !'，。！？、；：」）…,.!?'.includes(ch)) {
        lines.push(line);
        line = ch;
      } else {
        line += ch;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function text(str, x, y, size, opts = {}) {
    ctx.font = `${opts.weight || 400} ${size}px ${opts.emoji ? EMOJI_FONT : FONT}`;
    ctx.fillStyle = opts.color || '#ffffff';
    ctx.textAlign = opts.align || 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.globalAlpha = opts.alpha ?? 1;
    ctx.fillText(str, x, y);
    ctx.globalAlpha = 1;
  }

  // ---- 1. 渐变背景与极光光斑 ----
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, p.colors[0]);
  g.addColorStop(1, p.colors[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  [[920, 160, 380, 0.22], [120, 1460, 440, 0.14], [960, 1220, 280, 0.12]].forEach(([x, y, rad, a]) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, `rgba(255,255,255,${a})`);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
  });

  // ---- 2. 顶部抬头与稀有度徽章 ----
  const ownerTitle = r.nickname ? `@${r.nickname} 的 2026 AI 年度报告` : '2026 · 我的 AI 年度报告';
  text(ownerTitle, 70, 112, 34, { weight: 800, align: 'left', alpha: 0.94 });

  const rarityStr = `${p.rarity} 稀有度`;
  ctx.font = `800 26px ${FONT}`;
  const rwBadge = ctx.measureText(rarityStr).width + 44;
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  rr(W - 70 - rwBadge, 74, rwBadge, 50, 25);
  ctx.fill();
  text(rarityStr, W - 70 - rwBadge / 2, 108, 26, { weight: 800 });

  // ---- 3. 核心人格主视觉 ----
  text(p.emoji, W / 2, 320, 166, { emoji: true });
  text(p.name, W / 2, 446, 92, { weight: 900 });
  text('「' + p.tagline + '」', W / 2, 508, 34, { weight: 600, alpha: 0.94 });

  // 标签
  ctx.font = `600 27px ${FONT}`;
  const tagW = p.tags.map((t) => ctx.measureText('#' + t).width + 42);
  const totalTagW = tagW.reduce((a, b) => a + b, 0) + (p.tags.length - 1) * 14;
  let tx = (W - totalTagW) / 2;
  p.tags.forEach((t, i) => {
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    rr(tx, 540, tagW[i], 50, 25);
    ctx.fill();
    text('#' + t, tx + tagW[i] / 2, 574, 27, { weight: 600 });
    tx += tagW[i] + 14;
  });

  // ---- 4. 人格解读框 ----
  let y = 616;
  ctx.font = `400 30px ${FONT}`;
  const descLines = wrap(p.desc, W - 200).slice(0, 4);
  const descH = descLines.length * 46 + 44;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  rr(70, y, W - 140, descH, 28);
  ctx.fill();
  descLines.forEach((l, i) => text(l, 100, y + 52 + i * 46, 30, { align: 'left' }));
  y += descH + 22;

  // ---- 5. 核心数据 2×3 矩阵 ----
  const cells = [
    ...r.stats,
    { num: r.fav, label: '年度本命 AI' },
    { num: r.keyword, label: '年度人机关键词' },
  ];
  const cw = (W - 140 - 20) / 2, ch = 112;
  cells.forEach((c, i) => {
    const cx = 70 + (i % 2) * (cw + 20);
    const cy = y + Math.floor(i / 2) * (ch + 14);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    rr(cx, cy, cw, ch, 24);
    ctx.fill();
    let size = 44;
    ctx.font = `900 ${size}px ${FONT}`;
    while (ctx.measureText(c.num).width > cw - 36 && size > 24) {
      size -= 2;
      ctx.font = `900 ${size}px ${FONT}`;
    }
    text(c.num, cx + cw / 2, cy + 62, size, { weight: 900 });
    text(c.label, cx + cw / 2, cy + 95, 23, { alpha: 0.82 });
  });
  y += 3 * (ch + 14) + 8;

  // ---- 6. 六维战力进度面板 ----
  const dimBoxH = 186;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  rr(70, y, W - 140, dimBoxH, 26);
  ctx.fill();
  const dw = (W - 140 - 80 - 36) / 2;
  (r.dims || []).forEach((d, i) => {
    const dx = 110 + (i % 2) * (dw + 36);
    const dy = y + 38 + Math.floor(i / 2) * 50;
    text(d.label, dx, dy, 23, { align: 'left', weight: 600, alpha: 0.92 });
    text(String(d.val), dx + dw, dy, 23, { align: 'right', weight: 800 });
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    rr(dx, dy + 10, dw, 11, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    rr(dx, dy + 10, Math.round((dw * d.val) / 100), 11, 6);
    ctx.fill();
  });
  y += dimBoxH + 18;

  // ---- 7. 隐藏人格 + 最佳拍档 + 2027 运势签 ----
  const fortuneBoxH = 132;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  rr(70, y, W - 140, fortuneBoxH, 24);
  ctx.fill();
  text(`隐藏副人格：${r.hidden.emoji} ${r.hidden.name}    |    最佳拍档：✨ ${p.match}`, W / 2, y + 48, 26, { weight: 700 });

  ctx.font = `500 24px ${FONT}`;
  const fLine = wrap('🔮 ' + p.fortune, W - 200)[0] || '';
  text(fLine, W / 2, y + 98, 24, { weight: 500, alpha: 0.92 });
  y += fortuneBoxH + 22;

  // ---- 8. 已选工具胶囊（最多 2 行） ----
  ctx.font = `600 24px ${FONT}`;
  const maxRowW = W - 140;
  const rows = [[]];
  let rowW = 0;
  const pills = r.tools.map((t) => {
    const label = (t === r.fav ? '❤ ' : '') + t;
    return { t: label, w: ctx.measureText(label).width + 32, fav: t === r.fav };
  });
  let shown = 0;
  for (const pl of pills) {
    if (rowW + pl.w > maxRowW) {
      if (rows.length === 2) break;
      rows.push([]);
      rowW = 0;
    }
    rows[rows.length - 1].push(pl);
    rowW += pl.w + 10;
    shown++;
  }
  if (shown < pills.length) {
    const more = { t: `+${pills.length - shown}`, w: 84, fav: false };
    const last = rows[rows.length - 1];
    let lastW = last.reduce((a, b) => a + b.w + 10, 0);
    while (lastW + more.w > maxRowW && last.length) {
      const removed = last.pop();
      lastW -= removed.w + 10;
      shown--;
      more.t = `+${pills.length - shown}`;
    }
    last.push(more);
  }
  rows.forEach((row) => {
    if (!row.length) return;
    const rw = row.reduce((a, b) => a + b.w, 0) + (row.length - 1) * 10;
    let x = (W - rw) / 2;
    row.forEach((pl) => {
      ctx.fillStyle = pl.fav ? '#ffffff' : 'rgba(255,255,255,0.22)';
      rr(x, y, pl.w, 44, 22);
      ctx.fill();
      text(pl.t, x + pl.w / 2, y + 30, 24, {
        weight: pl.fav ? 800 : 600,
        color: pl.fav ? '#1a1a2e' : '#ffffff',
      });
      x += pl.w + 10;
    });
    y += 54;
  });

  // ---- 9. 底部引流栏 ----
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(0, H - 142, W, 142);
  text('测测你的 2026 AI 年度人格与六维战力 👉', W / 2, H - 84, 32, { weight: 800 });
  text(siteDisplay, W / 2, H - 38, 28, { alpha: 0.88 });

  return canvas.toDataURL('image/png');
}
