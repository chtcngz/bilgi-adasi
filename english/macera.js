/* Selamlaşma ara oyunları (English for Kids): shared arcade canvas engine, HUD, audio/voice,
   particle effects, and storybook character drawers for the 8 mini-games between Selamlaşma etaps.
   Each mini-game (macera-*.js) registers itself into englishMacera.bolumler[n]. */
const englishMacera = (() => {
  const bolumler = [];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const FONT = '"Baloo 2", Nunito, sans-serif';
  const RENKLER = ['#3b9ce6', '#f59f1c', '#8e6be0', '#e8649a'];
  const PRAISE = ['Harika!', 'Süper!', 'Aferin!', 'Bravo!', 'Şahane!', 'Müthiş!'];

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* ---------- images ---------- */
  const imgCache = new Map();
  const imgUrl = id => 'assets/images/english/' + id + '.webp?v=5';
  function resim(id) {
    const src = imgUrl(id);
    let im = imgCache.get(src);
    if (!im) {
      im = new Image();
      im.decoding = 'async';
      im.src = src;
      imgCache.set(src, im);
    }
    return im;
  }
  const hazir = im => !!(im && im.complete && im.naturalWidth > 0);

  function drawCover(ctx, im, x, y, w, h, alpha = 1) {
    if (!hazir(im)) return false;
    const ir = im.naturalWidth / im.naturalHeight;
    const tr = w / h;
    let sx = 0, sy = 0, sw = im.naturalWidth, sh = im.naturalHeight;
    if (ir > tr) {
      sw = im.naturalHeight * tr;
      sx = (im.naturalWidth - sw) / 2;
    } else {
      sh = im.naturalWidth / tr;
      sy = (im.naturalHeight - sh) / 2;
    }
    ctx.save();
    if (alpha < 1) ctx.globalAlpha = alpha;
    ctx.drawImage(im, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
    return true;
  }

  const lowPower = () => !!window.bilgiTV?.dusukGuc;
  const fontFitCache = new Map();
  function fitFont(ctx, text, maxW, maxFs, minFs = 11, step = 1) {
    const key = text + '|' + Math.round(maxW) + '|' + maxFs + '|' + minFs;
    let fs = fontFitCache.get(key);
    if (fs !== undefined) return fs;
    fs = maxFs;
    ctx.font = '800 ' + fs + 'px ' + FONT;
    while (fs > minFs && ctx.measureText(text).width > maxW) {
      fs -= step;
      ctx.font = '800 ' + fs + 'px ' + FONT;
    }
    if (fontFitCache.size > 240) fontFitCache.clear();
    fontFitCache.set(key, fs);
    return fs;
  }

  function drawAvatar(ctx, who, cx, cy, r, border = '#fff') {
    const im = resim('hikaye/avatar-' + who);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy + 3, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20,30,40,0.22)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8e8';
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
    ctx.clip();
    if (!drawCover(ctx, im, cx - r, cy - r, r * 2, r * 2)) {
      ctx.fillStyle = '#d8efe8';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    ctx.restore();
    ctx.lineWidth = Math.max(3, r * 0.11);
    ctx.strokeStyle = border;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 1.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- audio & voice (English Kokoro recordings + Turkish device voice chain) ---------- */
  let voiceRun = 0;
  let speakingPrompt = false;
  let trFailed = false;
  try { window.speechSynthesis?.getVoices(); } catch {}

  const soundMuted = () => typeof playCue === 'function' && playCue.isOn && !playCue.isOn();
  function turkishVoice() {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const tr = voices.filter(v => /^tr\b/i.test(v.lang));
    if (!tr.length) return voices.length ? null : { voice: null };
    const score = v => (/natural|neural|enhanced|premium|google|siri|emel|yelda/i.test(v.name) ? 4 : 0) + (/tr[-_]tr/i.test(v.lang) ? 1 : 0);
    tr.sort((a, b) => score(b) - score(a));
    return { voice: tr[0] };
  }
  function canSpeakTr() {
    if (soundMuted()) return false;
    if (typeof turkceSes !== 'undefined') return true;
    if (trFailed || !window.speechSynthesis) return false;
    return !!turkishVoice();
  }
  function isSpeaking() { return speakingPrompt; }

  function sayRaw(text) {
    if (!text) return Promise.resolve();
    if (typeof englishBalon !== 'undefined' && englishBalon.say) return englishBalon.say(text);
    if (typeof ingilizceSes !== 'undefined' && ingilizceSes.say) return ingilizceSes.say(text);
    return Promise.resolve();
  }
  function say(text) {
    stopVoice();
    return sayRaw(text);
  }
  function stopVoice() {
    voiceRun++;
    speakingPrompt = false;
    window.speechSynthesis?.cancel();
    if (typeof turkceSes !== 'undefined') turkceSes.stop();
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop();
  }
  function sayTr(text, mine) {
    if (!text || mine !== voiceRun || !canSpeakTr()) return Promise.resolve(false);
    if (typeof turkceSes !== 'undefined') {
      return turkceSes.say(text, { rate: 1.0, pitch: 1.04, respectMute: true }).then(ok => ok && mine === voiceRun);
    }
    return new Promise(resolve => {
      const tv = turkishVoice();
      if (!tv) return resolve(false);
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'tr-TR';
      if (tv.voice) msg.voice = tv.voice;
      msg.rate = 1.0;
      msg.pitch = 1.04;
      let over = false;
      const done = ok => { if (!over) { over = true; clearTimeout(guard); resolve(ok && mine === voiceRun); } };
      const guard = setTimeout(() => { if (mine === voiceRun) window.speechSynthesis?.cancel(); done(true); }, 1800 + text.length * 95);
      msg.onend = () => done(true);
      msg.onerror = e => {
        if (e && ['canceled', 'interrupted'].includes(e.error)) return done(false);
        trFailed = true;
        done(false);
      };
      try { window.speechSynthesis.speak(msg); } catch { trFailed = true; done(false); }
    });
  }
  async function sayPrompt(spec) {
    stopVoice();
    if (!spec || soundMuted()) return;
    const mine = voiceRun;
    speakingPrompt = true;
    try {
      if (spec.tr && canSpeakTr()) {
        await sayTr(spec.tr, mine);
        if (mine !== voiceRun) return;
      }
      if (spec.en) {
        if (spec.tr) await new Promise(r => setTimeout(r, 110));
        if (mine !== voiceRun) return;
        await sayRaw(spec.en);
        if (mine !== voiceRun) return;
      }
      if (spec.afterTr && canSpeakTr()) {
        await new Promise(r => setTimeout(r, 110));
        if (mine !== voiceRun) return;
        await sayTr(spec.afterTr, mine);
      }
    } finally {
      if (mine === voiceRun) speakingPrompt = false;
    }
  }
  function cue(name, opts) {
    if (typeof playCue === 'function') playCue(name, opts);
  }

  /* ---------- drawing helpers ---------- */
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function ellipse(ctx, x, y, rx, ry, fill, stroke, lw = 2) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function drawStar(ctx, x, y, r, fill = '#ffd43b', stroke = '#b87600') {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 === 0 ? r : r * 0.46;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(1.5, r * 0.14); ctx.lineJoin = 'round'; ctx.stroke(); }
    ctx.restore();
  }

  function drawHeart(ctx, x, y, r, fill = '#ff6b9a') {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, r * 0.6);
    ctx.bezierCurveTo(-r * 1.2, -r * 0.15, -r * 0.85, -r * 1.15, 0, -r * 0.35);
    ctx.bezierCurveTo(r * 0.85, -r * 1.15, r * 1.2, -r * 0.15, 0, r * 0.6);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function speechBubble(ctx, cx, cy, w, h, text, opts = {}) {
    const { bg = '#fffdf5', border = '#4a2b1b', color = '#1c3a3a', tail = 'down', tailX = cx, r = 16, shadow = true } = opts;
    const x = cx - w / 2, y = cy - h / 2;
    ctx.save();
    if (shadow) {
      rr(ctx, x, y + 3.5, w, h, r);
      ctx.fillStyle = 'rgba(20,30,45,0.18)';
      ctx.fill();
    }
    rr(ctx, x, y, w, h, r);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    if (tail === 'down') {
      const tx = clamp(tailX, x + 18, x + w - 18);
      ctx.beginPath();
      ctx.moveTo(tx - 9, y + h - 2);
      ctx.lineTo(tx, y + h + 11);
      ctx.lineTo(tx + 9, y + h - 2);
      ctx.closePath();
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(tx - 9, y + h - 1);
      ctx.lineTo(tx, y + h + 11);
      ctx.lineTo(tx + 9, y + h - 1);
      ctx.strokeStyle = border;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
    if (text) {
      const fs = fitFont(ctx, text, w - 18, opts.fontSize || Math.min(20, h * 0.44), 11, 1);
      ctx.font = '800 ' + fs + 'px ' + FONT;
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, cx, cy + 1);
    }
    ctx.restore();
  }

  /* Diegetic in-world question card rendered right next to the player's eyes & choices */
  function promptCard(ctx, cx, cy, maxW, opts = {}) {
    const title = opts.title || '';
    const sub = opts.sub || '';
    const avatar = opts.avatar || '';
    const hasAudio = !!opts.audio;
    const bg = opts.bg || '#fffdf5';
    const border = opts.border || '#e3a228';
    const color = opts.color || '#1b3b3d';
    const subColor = opts.subColor || '#b85c12';
    const tail = opts.tail || 'none';
    const tailX = opts.tailX ?? cx;

    const padL = avatar ? 54 : 18;
    const padR = hasAudio ? 44 : 18;
    const availMax = Math.max(120, maxW - padL - padR);

    ctx.save();
    const tfs = fitFont(ctx, title, availMax, opts.titleSize || 18, 12, 1);
    ctx.font = '800 ' + tfs + 'px ' + FONT;
    const tw = ctx.measureText(title).width;

    let sfs = opts.subSize || 13.5;
    let sw = 0;
    if (sub) {
      sfs = fitFont(ctx, sub, availMax, sfs, 10.5, 0.5);
      ctx.font = '800 ' + sfs + 'px ' + FONT;
      sw = ctx.measureText(sub).width;
    }

    const w = clamp(Math.max(tw, sw) + padL + padR, avatar ? 170 : 140, maxW);
    const h = sub ? 58 : 44;
    const x = cx - w / 2;
    const y = cy - h / 2;

    rr(ctx, x, y + 4, w, h, 18);
    ctx.fillStyle = 'rgba(14,28,42,0.20)';
    ctx.fill();
    rr(ctx, x, y, w, h, 18);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 3;
    ctx.stroke();

    if (tail === 'down') {
      const tx = clamp(tailX, x + 22, x + w - 22);
      ctx.beginPath();
      ctx.moveTo(tx - 9, y + h - 2);
      ctx.lineTo(tx, y + h + 11);
      ctx.lineTo(tx + 9, y + h - 2);
      ctx.closePath();
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(tx - 9, y + h - 1);
      ctx.lineTo(tx, y + h + 11);
      ctx.lineTo(tx + 9, y + h - 1);
      ctx.strokeStyle = border;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (tail === 'up') {
      const tx = clamp(tailX, x + 22, x + w - 22);
      ctx.beginPath();
      ctx.moveTo(tx - 9, y + 2);
      ctx.lineTo(tx, y - 11);
      ctx.lineTo(tx + 9, y + 2);
      ctx.closePath();
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(tx - 9, y + 1);
      ctx.lineTo(tx, y - 11);
      ctx.lineTo(tx + 9, y + 1);
      ctx.strokeStyle = border;
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    if (avatar) {
      drawAvatar(ctx, avatar, x + 28, cy, 20, border);
    }

    const textCx = x + padL + (w - padL - padR) / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (sub) {
      ctx.font = '800 ' + tfs + 'px ' + FONT;
      ctx.fillStyle = color;
      ctx.fillText(title, textCx, cy - 9);
      ctx.font = '800 ' + sfs + 'px ' + FONT;
      ctx.fillStyle = subColor;
      ctx.fillText(sub, textCx, cy + 12);
    } else {
      ctx.font = '800 ' + tfs + 'px ' + FONT;
      ctx.fillStyle = color;
      ctx.fillText(title, textCx, cy + 1);
    }

    if (hasAudio) {
      const ax = x + w - 23;
      ellipse(ctx, ax, cy, 15, 15, '#2b8a6e', '#fff', 2);
      ctx.font = '800 14px ' + FONT;
      ctx.fillStyle = '#fff';
      ctx.fillText('🔊', ax, cy + 1);
    }

    ctx.restore();
    return { x, y, w, h };
  }

  /* Compact textless voice badge (Avatar + visual icon + animated 🔊).
     Automatically falls back to readable promptCard if sound is muted or device lacks Turkish TTS! */
  function voiceBadge(ctx, cx, cy, opts = {}) {
    if (!canSpeakTr() && opts.fallbackTitle) {
      return promptCard(ctx, cx, cy, opts.maxW || 400, {
        avatar: opts.avatar || '', title: opts.fallbackTitle, sub: opts.fallbackSub || '',
        audio: true, border: opts.border || '#e3a228', subColor: opts.subColor || '#b85c12',
        tail: opts.tail || 'none', tailX: opts.tailX
      });
    }
    const avatar = opts.avatar || '';
    const icon = opts.icon || '';
    const t = opts.t || 0;
    const border = opts.border || '#e3a228';
    const bg = opts.bg || '#fffdf5';
    const tail = opts.tail || 'none';
    const tailX = opts.tailX ?? cx;

    ctx.save();
    let iconW = 0;
    if (icon) {
      ctx.font = '800 22px ' + FONT;
      iconW = ctx.measureText(icon).width + 14;
    }
    const avW = avatar ? 46 : 8;
    const spkW = 46;
    const w = clamp(avW + iconW + spkW + 14, 96, 220);
    const h = 52;
    const x = cx - w / 2;
    const y = cy - h / 2;

    rr(ctx, x, y + 4, w, h, 26);
    ctx.fillStyle = 'rgba(14,28,42,0.20)';
    ctx.fill();
    rr(ctx, x, y, w, h, 26);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 3;
    ctx.stroke();

    if (tail === 'down') {
      const tx = clamp(tailX, x + 22, x + w - 22);
      ctx.beginPath(); ctx.moveTo(tx - 8, y + h - 2); ctx.lineTo(tx, y + h + 10); ctx.lineTo(tx + 8, y + h - 2); ctx.closePath();
      ctx.fillStyle = bg; ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 8, y + h - 1); ctx.lineTo(tx, y + h + 10); ctx.lineTo(tx + 8, y + h - 1);
      ctx.strokeStyle = border; ctx.lineWidth = 3; ctx.stroke();
    } else if (tail === 'up') {
      const tx = clamp(tailX, x + 22, x + w - 22);
      ctx.beginPath(); ctx.moveTo(tx - 8, y + 2); ctx.lineTo(tx, y - 10); ctx.lineTo(tx + 8, y + 2); ctx.closePath();
      ctx.fillStyle = bg; ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx - 8, y + 1); ctx.lineTo(tx, y - 10); ctx.lineTo(tx + 8, y + 1);
      ctx.strokeStyle = border; ctx.lineWidth = 3; ctx.stroke();
    }

    if (avatar) drawAvatar(ctx, avatar, x + 28, cy, 20, border);
    if (icon) {
      ctx.font = '800 20px ' + FONT;
      ctx.fillStyle = '#1b3b3d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(icon, x + avW + iconW / 2 + 4, cy + 1);
    }

    const sx = x + w - 27;
    if (speakingPrompt) {
      const wave = (t * 2.4) % 1;
      ctx.strokeStyle = 'rgba(43, 138, 110, ' + (1 - wave) * 0.7 + ')';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sx, cy, 17 + wave * 13, 0, Math.PI * 2); ctx.stroke();
    }
    const pulse = speakingPrompt ? 1 + Math.sin(t * 14) * 0.08 : 1;
    ctx.save(); ctx.translate(sx, cy); ctx.scale(pulse, pulse);
    ellipse(ctx, 0, 0, 17, 17, '#2b8a6e', '#fff', 2.2);
    ctx.font = '800 16px ' + FONT;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🔊', 0, 1);
    ctx.restore();

    ctx.restore();
    return { x, y, w, h };
  }

  /* ---------- animated sky ---------- */
  const SKIES = {
    sabah:   { top: '#78b9ff', bot: '#ffd8b2', sun: [0.22, 0.45, '#ffd066'], moon: 0, stars: 0, cloud: '#fff5ee' },
    gunduz:  { top: '#4aa8ff', bot: '#c5ecff', sun: [0.52, 0.18, '#ffe67a'], moon: 0, stars: 0, cloud: '#ffffff' },
    ogleden: { top: '#68a6ea', bot: '#ffe0a3', sun: [0.75, 0.28, '#ffc552'], moon: 0, stars: 0, cloud: '#fff8e7' },
    aksam:   { top: '#4a4d9f', bot: '#ff965a', sun: [0.84, 0.62, '#ff7242'], moon: 0.35, stars: 0.35, cloud: '#ffc4a8' },
    gece:    { top: '#0d1947', bot: '#293e86', sun: null, moon: 1, stars: 1, cloud: '#49568a' }
  };
  let skyCacheKey = '', skyCacheGrad = null;
  function drawSky(ctx, W, H, saat = 'gunduz', t = 0) {
    const s = SKIES[saat] || SKIES.gunduz;
    const key = saat + ':' + H;
    if (key !== skyCacheKey || !skyCacheGrad) {
      skyCacheKey = key;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, s.top);
      g.addColorStop(1, s.bot);
      skyCacheGrad = g;
    }
    ctx.fillStyle = skyCacheGrad;
    ctx.fillRect(0, 0, W, H);
    if (s.stars > 0) {
      ctx.save();
      ctx.fillStyle = '#fff9d6';
      const starCount = lowPower() ? 20 : 36;
      for (let i = 0; i < starCount; i++) {
        const sx = ((i * 197.3) % 1) * W;
        const sy = ((i * 73.1) % 0.52) * H + 12;
        const tw = 0.45 + 0.55 * Math.sin(t * 2.5 + i * 1.9);
        ctx.globalAlpha = s.stars * tw;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3 === 0 ? 2.4 : 1.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (s.sun) {
      const [fx, fy, col] = s.sun;
      const sx = W * fx, sy = H * fy;
      ctx.fillStyle = col + '33';
      ctx.beginPath(); ctx.arc(sx, sy, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col + '55';
      ctx.beginPath(); ctx.arc(sx, sy, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(sx, sy, 26, 0, Math.PI * 2); ctx.fill();
    }
    if (s.moon > 0) {
      ctx.save();
      ctx.globalAlpha = s.moon;
      const mx = W * 0.78, my = H * 0.2;
      ctx.fillStyle = '#fff5be';
      ctx.beginPath();
      ctx.arc(mx, my, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.top;
      ctx.beginPath();
      ctx.arc(mx + 9, my - 5, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // drifting clouds
    ctx.save();
    ctx.fillStyle = s.cloud;
    ctx.globalAlpha = saat === 'gece' ? 0.35 : 0.88;
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 290 + t * (12 + i * 3)) % (W + 180)) - 90;
      const cy = H * (0.14 + (i % 2) * 0.11) + Math.sin(t + i) * 4;
      const sc = 0.75 + (i % 3) * 0.22;
      ctx.beginPath();
      ctx.arc(cx, cy, 22 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 22 * sc, cy - 8 * sc, 26 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 48 * sc, cy, 20 * sc, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- storybook characters ---------- */
  // Tarçın the Fox (origin at feet, faces right; flip scaleX for left)
  function drawFox(ctx, x, y, sc = 1, o = {}) {
    const t = o.t || 0, poz = o.poz || 'dur', faz = o.faz || 0, dir = o.dir || 1;
    const KURK = '#f2862e', KOYU = '#d4661b', KREM = '#fff2dd', KAHVE = '#4a2b1b', ATKI = '#1fa69a', ATKI2 = '#ffd166', CIZ = '#5a2a10';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc * dir, sc);
    const kos = poz === 'kos', hava = poz === 'hava', mutlu = poz === 'mutlu';
    const bob = kos ? -Math.abs(Math.sin(faz)) * 3.5 : mutlu ? -Math.abs(Math.sin(t * 9)) * 7 : Math.sin(t * 2.5) * 1;
    ctx.translate(0, bob);
    // kite-scarf gliding canopy above Tarçın!
    if (o.suzul) {
      const s = Math.sin(t * 9) * 2.5;
      ctx.strokeStyle = 'rgba(40,60,70,0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-30, -94 + s); ctx.lineTo(12, -36); ctx.moveTo(30, -94 - s); ctx.lineTo(14, -36); ctx.moveTo(0, -98); ctx.lineTo(13, -36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-40, -92 + s); ctx.quadraticCurveTo(0, -130, 40, -92 - s); ctx.quadraticCurveTo(0, -106, -40, -92 + s); ctx.closePath();
      ctx.fillStyle = ATKI; ctx.fill(); ctx.strokeStyle = CIZ; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = ATKI2;
      ctx.fillRect(-12, -110, 5, 11); ctx.fillRect(8, -110, 5, 11);
    }
    // shadow on ground
    if (!hava) ellipse(ctx, 2, 0, 26, 6, 'rgba(30,40,40,0.2)');
    // tail
    ctx.save();
    ctx.translate(-19, -26);
    ctx.rotate((kos ? Math.sin(faz) * 0.24 : Math.sin(t * 3.8) * 0.22) - 0.1);
    ctx.beginPath();
    ctx.moveTo(2, -5);
    ctx.bezierCurveTo(-15, -24, -37, -27, -45, -12);
    ctx.bezierCurveTo(-39, -1, -20, 6, 2, 5);
    ctx.closePath();
    ctx.fillStyle = KURK; ctx.fill(); ctx.strokeStyle = CIZ; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-31, -20); ctx.bezierCurveTo(-38, -21, -45, -18, -45, -12); ctx.bezierCurveTo(-41, -6, -34, -4, -29, -6); ctx.closePath();
    ctx.fillStyle = KREM; ctx.fill();
    ctx.restore();
    // legs
    const leg = (px, a, far) => {
      const ex = px + Math.sin(a) * 15, ey = -17 + Math.cos(a) * 15;
      ctx.lineCap = 'round';
      ctx.strokeStyle = CIZ; ctx.lineWidth = 9.5;
      ctx.beginPath(); ctx.moveTo(px, -19); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = far ? KOYU : KURK; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(px, -19); ctx.lineTo(px + Math.sin(a) * 9, -17 + Math.cos(a) * 9); ctx.stroke();
      ctx.strokeStyle = KAHVE;
      ctx.beginPath(); ctx.moveTo(px + Math.sin(a) * 9, -17 + Math.cos(a) * 9); ctx.lineTo(ex, ey); ctx.stroke();
    };
    const sw = kos ? 0.9 : 0;
    leg(13, kos ? Math.sin(faz + Math.PI) * sw : hava ? -0.75 : 0.05, true);
    leg(-11, kos ? Math.sin(faz) * sw : hava ? 1.0 : -0.05, true);
    // body
    ellipse(ctx, 0, -27, 23, 14, KURK, CIZ, 2);
    ellipse(ctx, 7, -22, 14, 8, KREM);
    leg(15, kos ? Math.sin(faz) * sw : hava ? -0.95 : 0.05, false);
    leg(-9, kos ? Math.sin(faz + Math.PI) * sw : hava ? 0.85 : -0.05, false);
    // scarf
    const fl = kos || hava ? Math.sin(t * 14) * 3.5 : Math.sin(t * 3) * 1.5;
    ctx.fillStyle = ATKI;
    ctx.beginPath();
    ctx.moveTo(8, -36); ctx.quadraticCurveTo(-5, -39 + fl, -18, -33 + fl * 1.3);
    ctx.lineTo(-15, -27 + fl); ctx.quadraticCurveTo(-3, -31, 9, -29); ctx.closePath();
    ctx.fill();
    rr(ctx, 6, -38, 15, 9, 4); ctx.fill();
    ctx.fillStyle = ATKI2; ctx.fillRect(10, -38, 2.5, 9); ctx.fillRect(15.5, -38, 2.5, 9);
    // head
    ctx.save();
    ctx.translate(22, -42);
    const ear = (ex, k) => {
      ctx.beginPath(); ctx.moveTo(ex - 6, -8); ctx.lineTo(ex + k, -26); ctx.lineTo(ex + 6, -8); ctx.closePath();
      ctx.fillStyle = KURK; ctx.fill(); ctx.strokeStyle = CIZ; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex - 3, -10); ctx.lineTo(ex + k * 0.78, -21); ctx.lineTo(ex + 3, -10); ctx.closePath();
      ctx.fillStyle = KAHVE; ctx.fill();
    };
    ear(-6, -3); ear(5, 2);
    ellipse(ctx, 0, 0, 14.5, 13.5, KURK, CIZ, 2);
    ctx.beginPath();
    ctx.moveTo(2, -3); ctx.quadraticCurveTo(14, -4, 19, 2); ctx.quadraticCurveTo(12, 9, -2, 8); ctx.quadraticCurveTo(-6, 4, 2, -3);
    ctx.fillStyle = KREM; ctx.fill();
    ellipse(ctx, 18.5, 1.2, 3.4, 2.8, '#2a1a12');
    ellipse(ctx, 17.6, 0.2, 1, 0.7, '#fff');
    const blink = (t % 4.1) > 3.96;
    if (mutlu) {
      ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(5, -3, 3.3, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    } else if (blink) {
      ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(2.4, -3); ctx.lineTo(8, -3); ctx.stroke();
    } else {
      ellipse(ctx, 5.2, -3.4, 2.8, 3.2, '#2a1a12');
      ellipse(ctx, 6.1, -4.6, 1.1, 1.1, '#fff');
    }
    ellipse(ctx, 1, 3.5, 3.4, 2.1, 'rgba(255,115,115,0.4)');
    ctx.beginPath(); ctx.arc(13, 4.2, 2.7, 0.1, Math.PI * 0.9); ctx.strokeStyle = KAHVE; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
    // optional picnic basket in front
    if (o.sepet) {
      ctx.save();
      ctx.translate(22, -16);
      rr(ctx, -20, -10, 40, 22, 6);
      ctx.fillStyle = '#d49547'; ctx.fill(); ctx.strokeStyle = '#6b4218'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.strokeStyle = '#8f5d24'; ctx.lineWidth = 1.5;
      for (let i = -12; i <= 12; i += 8) { ctx.beginPath(); ctx.moveTo(i, -10); ctx.lineTo(i, 12); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-20, 1); ctx.lineTo(20, 1); ctx.stroke();
      ctx.strokeStyle = '#75471a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -10, 14, Math.PI, 0); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // Su Samuru in Wooden Boat (origin at boat center)
  function drawOtterBoat(ctx, x, y, sc = 1, o = {}) {
    const t = o.t || 0, dir = o.dir || 1, bob = Math.sin(t * 4.5) * 2.8;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(sc * dir, sc);
    // water ripple ring
    ellipse(ctx, 0, 16, 46 + Math.sin(t * 5) * 3, 12, 'rgba(255,255,255,0.34)');
    // passenger avatar if aboard
    if (o.yolcu) drawAvatar(ctx, o.yolcu, 12, -16, 17, '#ffe082');
    // cute otter at helm
    ctx.save();
    ctx.translate(-14, -13);
    ellipse(ctx, 0, 2, 13, 12, '#8b5a36', '#4a2b1b', 2);
    ellipse(ctx, 0, -11, 12, 10.5, '#9d6840', '#4a2b1b', 2);
    ellipse(ctx, -10, -16, 4, 4, '#8b5a36', '#4a2b1b', 1.6);
    ellipse(ctx, 10, -16, 4, 4, '#8b5a36', '#4a2b1b', 1.6);
    ellipse(ctx, 2, -8, 7.5, 5.5, '#e8cda8');
    ellipse(ctx, 4, -10, 3, 2, '#2a1a12');
    ellipse(ctx, -3, -13, 2, 2.2, '#2a1a12');
    ellipse(ctx, 5.5, -13, 2, 2.2, '#2a1a12');
    ellipse(ctx, -2.5, -13.7, 0.7, 0.7, '#fff');
    ellipse(ctx, 6, -13.7, 0.7, 0.7, '#fff');
    ctx.restore();
    // wooden boat hull
    ctx.beginPath();
    ctx.moveTo(-40, -2);
    ctx.lineTo(42, -2);
    ctx.quadraticCurveTo(36, 19, 20, 20);
    ctx.lineTo(-24, 20);
    ctx.quadraticCurveTo(-38, 18, -40, -2);
    ctx.closePath();
    ctx.fillStyle = '#c98849'; ctx.fill();
    ctx.strokeStyle = '#5a3216'; ctx.lineWidth = 2.4; ctx.stroke();
    // teal stripe
    ctx.fillStyle = '#2d9398';
    ctx.fillRect(-35, 5, 70, 5);
    // life preserver
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-20, 9, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#e5484d'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-20, 9, 7, -0.5, 0.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(-20, 9, 7, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke();
    // bow lantern
    ctx.strokeStyle = '#5a3216'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(35, -2); ctx.lineTo(38, -22); ctx.lineTo(44, -22); ctx.stroke();
    ctx.fillStyle = 'rgba(255,235,130,0.32)'; ctx.beginPath(); ctx.arc(44, -16, 15, 0, Math.PI * 2); ctx.fill();
    rr(ctx, 40, -20, 8, 10, 3); ctx.fillStyle = '#ffd43b'; ctx.fill(); ctx.strokeStyle = '#5a3216'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }

  // Köstebek the Miner Mole (origin at center)
  function drawMole(ctx, x, y, sc = 1, o = {}) {
    const t = o.t || 0, angle = o.angle || 0, dig = o.dig ? Math.sin(t * 22) * 5 : 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    // headlamp light cone
    ctx.save();
    ctx.rotate(angle);
    ctx.fillStyle = 'rgba(255,244,170,0.22)';
    ctx.beginPath();
    ctx.moveTo(8, -8);
    ctx.lineTo(95, -42);
    ctx.lineTo(95, 42);
    ctx.lineTo(8, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // body
    const flip = Math.cos(angle) < -0.15 ? -1 : 1;
    ctx.scale(flip, 1);
    ellipse(ctx, 0, 5, 22, 19, '#5b4b56', '#2e222a', 2.4);
    ellipse(ctx, 4, 9, 13, 11, '#8c7884');
    // paws
    ellipse(ctx, 18, 8 + dig, 9, 6, '#f6b8a2', '#5a2e26', 1.8);
    ellipse(ctx, -14, 10 - dig, 8, 5.5, '#f6b8a2', '#5a2e26', 1.8);
    // pink nose
    ellipse(ctx, 21, -2, 6, 4.5, '#ff8598', '#7d3042', 1.6);
    // glasses
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#2d232a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(4, -5, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(14, -5, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ellipse(ctx, 5.2, -5, 2.5, 2.5, '#1d181c');
    ellipse(ctx, 15, -5, 2.3, 2.3, '#1d181c');
    // yellow helmet
    ctx.beginPath();
    ctx.arc(0, -11, 18, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#ffd13b'; ctx.fill();
    ctx.strokeStyle = '#7a5200'; ctx.lineWidth = 2.2; ctx.stroke();
    rr(ctx, -20, -13, 40, 5, 2.5); ctx.fillStyle = '#f5b316'; ctx.fill(); ctx.stroke();
    // helmet lamp
    ellipse(ctx, 12, -19, 6, 6, '#fff8c5', '#7a5200', 1.8);
    ctx.restore();
  }

  // Elif Ba style Sea Turtle (honeycomb hexagonal dome shell, yellow bandana scarf, sparkling big brown eyes,
  // dappled mint skin, graceful swimming flippers, happy/hurt/tuck states). Origin at center, facing right.
  function drawTurtle(ctx, x, y, sc = 1, o = {}) {
    const t = o.t || 0, angle = o.angle || 0, spin = o.spin || 0;
    const strokePhase = o.stroke !== undefined ? o.stroke : t * 4.2;
    const flap = Math.sin(strokePhase);
    const tuck = o.tuck ? clamp(o.tuck, 0, 1) : 0;
    const glad = !!o.glad;
    const hurt = !!o.hurt;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(spin);
    const flip = Math.cos(angle) < -0.2 ? -1 : 1;
    const tilt = clamp(Math.sin(angle) * 0.28, -0.32, 0.32);
    ctx.scale(sc * flip, sc);
    ctx.rotate(tilt);

    const skinG = '#a9e090';

    // back swimming flipper (subtle counter-kick)
    ctx.save();
    ctx.translate(-22, 11);
    ctx.rotate(0.28 - flap * 0.42);
    ctx.beginPath();
    ctx.ellipse(-6, 5, 13, 5.5, -0.25, 0, Math.PI * 2);
    ctx.fillStyle = '#8dcf77'; ctx.fill();
    ctx.strokeStyle = '#5da84b'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.restore();

    // far front flipper (behind body)
    ctx.save();
    ctx.translate(8, 10);
    ctx.rotate(0.15 + flap * 0.55);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(10, 14, -4, 22);
    ctx.quadraticCurveTo(-11, 14, -6, 0);
    ctx.closePath();
    ctx.fillStyle = '#8dcf77'; ctx.fill();
    ctx.strokeStyle = '#5da84b'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();

    // soft turtle belly under shell
    ellipse(ctx, -2, 8, 25, 9, '#f6df98', '#2a7545', 2);

    // Elif Ba domed honeycomb shell (batched hex scutes, zero per-frame gradient allocations)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-30, 8);
    ctx.bezierCurveTo(-30, -24, -12, -32, 2, -32);
    ctx.bezierCurveTo(18, -32, 28, -16, 26, 8);
    ctx.closePath();
    ctx.fillStyle = '#2d8a52';
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#62c278';
    ctx.beginPath();
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const cx = -22 + col * 15 + (row % 2) * 7.5, cy = -22 + row * 12.5, r = 6;
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k - Math.PI / 2;
          const hx = cx + r * Math.cos(a), hy = cy + r * Math.sin(a);
          if (k === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
      }
    }
    ctx.fill();
    ctx.save();
    ctx.translate(-6, -21);
    ctx.rotate(-0.28);
    ellipse(ctx, 0, 0, 13, 4.2, 'rgba(255,255,255,0.28)');
    ctx.restore();
    ctx.restore();

    // dark green shell outline
    ctx.strokeStyle = '#1b6a3e';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    // head (retracts slightly toward shell when tucked/bumped)
    const headShift = -tuck * 12;
    ctx.save();
    ctx.translate(headShift, 0);

    // yellow Elif Ba scarf / bandana around neck
    ctx.beginPath();
    ctx.moveTo(10, 4);
    ctx.quadraticCurveTo(22, 13, 32, 4);
    ctx.lineTo(31, 11);
    ctx.quadraticCurveTo(20, 20, 9, 11);
    ctx.closePath();
    ctx.fillStyle = '#f7c948'; ctx.fill();
    ctx.strokeStyle = '#d4941e'; ctx.lineWidth = 1.8; ctx.stroke();
    // fluttering scarf tail
    const scarfWave = Math.sin(t * 7) * 3;
    ctx.beginPath();
    ctx.moveTo(14, 10);
    ctx.lineTo(24, 11);
    ctx.lineTo(17 - scarfWave, 22);
    ctx.closePath();
    ctx.fillStyle = '#f2b636'; ctx.fill(); ctx.stroke();

    // big cute round head
    ellipse(ctx, 29, -8, 17, 15, skinG, '#5da84b', 2);
    // forehead spots (Elif Ba signature)
    ellipse(ctx, 26, -18, 3.2, 2.2, 'rgba(120,192,98,0.85)');
    ellipse(ctx, 34, -17, 2.4, 1.8, 'rgba(120,192,98,0.85)');
    ellipse(ctx, 20, -15, 2.2, 1.5, 'rgba(120,192,98,0.8)');

    // big expressive sparkling Elif Ba eyes
    const blink = !glad && !hurt && (t % 4.3) > 4.16;
    if (glad) {
      ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(26, -8, 4.2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(38, -8, 3.8, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    } else if (blink) {
      ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(22, -8); ctx.lineTo(30, -8); ctx.moveTo(34, -8); ctx.lineTo(41, -8); ctx.stroke();
    } else {
      const drawEye = (ex, ey, rx, ry) => {
        ellipse(ctx, ex, ey, rx, ry, '#fff');
        ellipse(ctx, ex + 0.6, ey + 0.5, rx * 0.78, ry * 0.78, '#5b3418');
        ellipse(ctx, ex + 0.8, ey + 0.6, rx * 0.46, ry * 0.46, '#1d120a');
        ellipse(ctx, ex - rx * 0.28, ey - ry * 0.28, rx * 0.28, rx * 0.28, '#fff');
        ellipse(ctx, ex + rx * 0.28, ey + ry * 0.34, rx * 0.14, rx * 0.14, '#fff');
      };
      drawEye(26, -9, 5.2, 6.0);
      drawEye(37.5, -9.2, 4.6, 5.4);
    }

    // rosy cheeks
    ellipse(ctx, 20, -1, 3.6, 2.2, 'rgba(255,154,139,0.65)');
    ellipse(ctx, 41, -1.5, 3.0, 2.0, 'rgba(255,154,139,0.65)');

    // mouth (happy smile with pink tongue, or worried frown when hurt)
    if (hurt) {
      ctx.strokeStyle = '#7c2d2a'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(32, 3, 4, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(27, -1); ctx.quadraticCurveTo(32.5, 6.5, 38, -1); ctx.quadraticCurveTo(32.5, 1.2, 27, -1);
      ctx.fillStyle = '#7c2d2a'; ctx.fill();
      ellipse(ctx, 32.5, 2.5, 2.4, 1.3, '#f07b7b');
    }
    ctx.restore();

    // main swimming front flipper (foreground, sweeping gracefully)
    ctx.save();
    ctx.translate(4, 10);
    ctx.rotate(-0.35 + flap * 0.72);
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.bezierCurveTo(12, 12, 2, 25, -8, 26);
    ctx.bezierCurveTo(-15, 24, -12, 10, -5, -2);
    ctx.closePath();
    ctx.fillStyle = skinG; ctx.fill();
    ctx.strokeStyle = '#5da84b'; ctx.lineWidth = 2; ctx.stroke();
    ellipse(ctx, -3, 14, 2.4, 1.6, '#78c062');
    ellipse(ctx, 1, 8, 2.0, 1.4, '#78c062');
    ctx.restore();

    ctx.restore();
  }

  // Sincap Photographer (origin at feet)
  function drawSquirrel(ctx, x, y, sc = 1, o = {}) {
    const t = o.t || 0, bob = Math.sin(t * 4) * 2;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(sc, sc);
    // giant fluffy tail
    ctx.save();
    ctx.translate(-14, -22);
    ctx.rotate(Math.sin(t * 3.2) * 0.1);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-30, 8, -36, -34, -12, -46);
    ctx.bezierCurveTo(6, -52, 12, -26, -2, -16);
    ctx.bezierCurveTo(-10, -10, -2, -2, 4, 2);
    ctx.closePath();
    ctx.fillStyle = '#d9722c'; ctx.fill(); ctx.strokeStyle = '#5c2d10'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
    // body
    ellipse(ctx, 2, -18, 14, 16, '#e27d32', '#5c2d10', 2);
    ellipse(ctx, 7, -16, 8, 11, '#fff0d6');
    // head
    ellipse(ctx, 4, -39, 13.5, 12.5, '#e27d32', '#5c2d10', 2);
    ellipse(ctx, -3, -51, 4.5, 7, '#d9722c', '#5c2d10', 1.8);
    ellipse(ctx, 8, -51, 4.5, 7, '#d9722c', '#5c2d10', 1.8);
    ellipse(ctx, 10, -41, 3, 3.4, '#24140c');
    ellipse(ctx, 11, -42.2, 1, 1, '#fff');
    ellipse(ctx, 17, -38, 2.5, 2, '#24140c');
    ellipse(ctx, 9, -35, 3, 1.8, 'rgba(255,110,120,0.45)');
    // retro camera held in paws
    rr(ctx, 14, -28, 20, 15, 4);
    ctx.fillStyle = '#5a4232'; ctx.fill(); ctx.strokeStyle = '#2c1e16'; ctx.lineWidth = 1.8; ctx.stroke();
    ellipse(ctx, 24, -20.5, 5.2, 5.2, '#ffd166', '#2c1e16', 1.6);
    ellipse(ctx, 24, -20.5, 2.6, 2.6, '#48cae4');
    ctx.restore();
  }

  /* ---------- custom storybook vector props (no raw system emojis!) ---------- */
  function drawShieldAura(ctx, x, y, r, t = 0) {
    ctx.save();
    const rr0 = r + Math.sin(t * 6) * 2.5;
    ctx.fillStyle = 'rgba(77,171,247,0.22)';
    ctx.beginPath(); ctx.arc(x, y, rr0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(210,242,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
  }

  function drawBee(ctx, x, y, t = 0, dir = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
    const wing = Math.sin(t * 28) * 5;
    ellipse(ctx, -3, -12 + wing * 0.4, 8, 5, 'rgba(225,248,255,0.85)', '#5c8299', 1.4);
    ellipse(ctx, 4, -12 - wing * 0.4, 8, 5, 'rgba(225,248,255,0.85)', '#5c8299', 1.4);
    // stinger
    ctx.fillStyle = '#2d231c';
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-21, 1); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fill();
    // striped oval body
    ellipse(ctx, 0, 1, 15, 11, '#ffd43b', '#3a2412', 2.2);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 1, 14, 10, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#2d231c'; ctx.fillRect(-8, -11, 5, 24); ctx.fillRect(1, -11, 5, 24);
    ctx.restore();
    ellipse(ctx, 0, 1, 15, 11, null, '#3a2412', 2.2);
    // angry little eye
    ellipse(ctx, 10, -2, 2.4, 2.6, '#1a1410');
    ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(13, -4); ctx.stroke();
    ctx.restore();
  }

  function drawPinecone(ctx, x, y, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ellipse(ctx, 0, 2, 13, 16, '#8b522a', '#42220d', 2.2);
    ctx.strokeStyle = '#5a3114'; ctx.lineWidth = 1.8;
    for (let row = -8; row <= 8; row += 6) {
      ctx.beginPath(); ctx.arc(-4, row, 5, 0.2, Math.PI - 0.2); ctx.arc(4, row, 5, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    rr(ctx, -3, -18, 6, 6, 2); ctx.fillStyle = '#5a3114'; ctx.fill();
    ctx.restore();
  }

  function drawCookie(ctx, x, y) {
    ctx.save(); ctx.translate(x, y);
    ellipse(ctx, 0, 0, 16, 16, '#e0a054', '#6b3e14', 2.2);
    for (const [cx, cy] of [[-5, -5], [5, -4], [-2, 4], [6, 5], [-7, 3]]) ellipse(ctx, cx, cy, 2.5, 2.5, '#4a260c');
    ctx.restore();
  }

  function drawCupcake(ctx, x, y) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#e8984c'; ctx.strokeStyle = '#6b3e14'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(12, 2); ctx.lineTo(9, 15); ctx.lineTo(-9, 15); ctx.closePath(); ctx.fill(); ctx.stroke();
    ellipse(ctx, 0, -2, 15, 9, '#ff85b3', '#9c2a58', 2);
    ellipse(ctx, 0, -9, 10, 7, '#ffa8c9', '#9c2a58', 1.8);
    ellipse(ctx, 0, -15, 4.5, 4.5, '#e5383b', '#7a1214', 1.6);
    ctx.restore();
  }

  function drawCup(ctx, x, y) {
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = '#2d5a80'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(12, 1, 6, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
    rr(ctx, -12, -10, 24, 22, 5); ctx.fillStyle = '#5bc0eb'; ctx.fill(); ctx.strokeStyle = '#1d4968'; ctx.lineWidth = 2.2; ctx.stroke();
    ellipse(ctx, -4, 0, 2.4, 2.4, '#fff'); ellipse(ctx, 5, 4, 2.4, 2.4, '#fff');
    ctx.restore();
  }

  function drawBomb(ctx, x, y, t = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = '#c98849'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(4, -14); ctx.quadraticCurveTo(12, -24, 18, -20); ctx.stroke();
    const sp = 4 + Math.sin(t * 28) * 2.5;
    drawStar(ctx, 19, -20, sp + 2, '#ffd43b', '#ff6b4a');
    ellipse(ctx, 0, 2, 17, 17, '#343a46', '#15181e', 2.6);
    ellipse(ctx, -6, -4, 5, 3, 'rgba(255,255,255,0.3)');
    rr(ctx, -6, -18, 12, 6, 2); ctx.fillStyle = '#5c6472'; ctx.fill(); ctx.strokeStyle = '#15181e'; ctx.lineWidth = 2; ctx.stroke();
    // danger cross
    ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-5, -1); ctx.lineTo(5, 9); ctx.moveTo(5, -1); ctx.lineTo(-5, 9); ctx.stroke();
    ctx.restore();
  }

  function drawPopcorn(ctx, x, y, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    for (const [px, py] of [[-9, -12], [0, -16], [9, -11], [-4, -9], [5, -9]]) {
      ellipse(ctx, px, py, 7, 6.5, '#fff6cc', '#d4a328', 1.6);
    }
    ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(14, -6); ctx.lineTo(10, 16); ctx.lineTo(-10, 16); ctx.closePath();
    ctx.fillStyle = '#fffdf5'; ctx.fill(); ctx.strokeStyle = '#7a2020'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = '#e5484d'; ctx.fillRect(-9, -5, 5, 20); ctx.fillRect(4, -5, 5, 20);
    ctx.restore();
  }

  function drawFilmReel(ctx, x, y, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ellipse(ctx, 0, 0, 18, 18, '#f6c343', '#7a5200', 2.4);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      ellipse(ctx, Math.cos(a) * 9, Math.sin(a) * 9, 4.2, 4.2, '#43294d', '#7a5200', 1.4);
    }
    ellipse(ctx, 0, 0, 4, 4, '#fff', '#7a5200', 1.5);
    ctx.restore();
  }

  function drawCritter(ctx, x, y, kind, t = 0) {
    ctx.save(); ctx.translate(x, y);
    if (kind === 'tavsan') {
      ellipse(ctx, -7, -20, 5, 13, '#fff6eb', '#6c5240', 2);
      ellipse(ctx, 7, -20, 5, 13, '#fff6eb', '#6c5240', 2);
      ellipse(ctx, -7, -19, 2.5, 8, '#ffb8c9'); ellipse(ctx, 7, -19, 2.5, 8, '#ffb8c9');
      ellipse(ctx, 0, 0, 17, 15, '#fff6eb', '#6c5240', 2.2);
      ellipse(ctx, -6, -2, 2.6, 3, '#2d1c14'); ellipse(ctx, 6, -2, 2.6, 3, '#2d1c14');
      ellipse(ctx, 0, 3, 3, 2, '#ff85a2');
    } else if (kind === 'baykus') {
      ellipse(ctx, 0, 2, 16, 17, '#a57249', '#4a2b16', 2.2);
      ellipse(ctx, 0, 6, 10, 10, '#f4dfc2');
      ellipse(ctx, -6, -4, 6, 6, '#fff', '#4a2b16', 1.8); ellipse(ctx, 6, -4, 6, 6, '#fff', '#4a2b16', 1.8);
      ellipse(ctx, -6, -4, 2.6, 2.6, '#1c1410'); ellipse(ctx, 6, -4, 2.6, 2.6, '#1c1410');
      ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
    } else if (kind === 'kelebek') {
      const w = 10 + Math.abs(Math.sin(t * 14)) * 9;
      ellipse(ctx, -w * 0.7, -4, w, 9, '#ff85b3', '#7a2048', 2);
      ellipse(ctx, w * 0.7, -4, w, 9, '#ff85b3', '#7a2048', 2);
      ellipse(ctx, -w * 0.5, 7, w * 0.7, 7, '#ffd43b', '#7a5200', 1.8);
      ellipse(ctx, w * 0.5, 7, w * 0.7, 7, '#ffd43b', '#7a5200', 1.8);
      rr(ctx, -3, -12, 6, 24, 3); ctx.fillStyle = '#4a2b1b'; ctx.fill();
    } else {
      // golden acorn
      ellipse(ctx, 0, 5, 13, 14, '#f5b82e', '#6e3f00', 2.2);
      ctx.beginPath(); ctx.arc(0, -3, 14, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = '#8c5319'; ctx.fill(); ctx.strokeStyle = '#4a2808'; ctx.lineWidth = 2; ctx.stroke();
      rr(ctx, -2.5, -21, 5, 7, 2); ctx.fillStyle = '#4a2808'; ctx.fill();
    }
    ctx.restore();
  }

  function drawCoralPillar(ctx, x, topH, botY, w, H, t = 0) {
    const drawHalf = (y0, y1, fromTop) => {
      const len = Math.abs(y1 - y0);
      if (len < 12) return;
      ctx.save();
      ctx.fillStyle = '#e06080'; ctx.strokeStyle = '#6e1d36'; ctx.lineWidth = 2.6;
      const tipY = fromTop ? y1 : y0;
      rr(ctx, x - w / 2, Math.min(y0, y1), w, len, 20);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,195,212,0.32)';
      rr(ctx, x - w * 0.2, Math.min(y0, y1) + 6, w * 0.34, Math.max(4, len - 12), 8);
      ctx.fill();
      // organic side coral branches
      ellipse(ctx, x - w * 0.48, tipY + (fromTop ? -36 : 36), 12, 18, '#f07593', '#6e1d36', 2.2);
      ellipse(ctx, x + w * 0.48, tipY + (fromTop ? -58 : 58), 11, 16, '#f07593', '#6e1d36', 2.2);
      // coral pore dots & cute starfish
      ellipse(ctx, x - 7, tipY + (fromTop ? -20 : 20), 4, 4, 'rgba(255,215,225,0.55)');
      ellipse(ctx, x + 8, tipY + (fromTop ? -42 : 42), 3.2, 3.2, 'rgba(255,215,225,0.55)');
      drawStar(ctx, x, tipY + (fromTop ? -22 : 22), 7.5, '#ffd43b', '#9c5200');
      ctx.restore();
    };
    drawHalf(0, topH, true);
    drawHalf(botY, H, false);
  }
  function createParticles() {
    const list = [];
    function spawn(x, y, type = 'star', count = 8, opts = {}) {
      if (calm.matches && type !== 'text') return;
      const lp = lowPower();
      const limit = lp ? 46 : 120;
      const n = lp && type !== 'text' ? Math.max(1, Math.ceil(count * 0.55)) : count;
      for (let i = 0; i < n; i++) {
        if (list.length >= limit) list.shift();
        const ang = opts.angle !== undefined ? opts.angle + (Math.random() - 0.5) * 1.1 : Math.random() * Math.PI * 2;
        const spd = (opts.speed || 110) * (0.45 + Math.random() * 0.8);
        list.push({
          type, x, y,
          vx: type === 'text' ? 0 : Math.cos(ang) * spd,
          vy: type === 'text' ? -52 : type === 'bubble' ? -(35 + Math.random() * 55) : Math.sin(ang) * spd - (opts.lift || 40),
          life: 0,
          maxLife: opts.life || (type === 'text' ? 1.05 : 0.75 + Math.random() * 0.35),
          size: opts.size || (type === 'text' ? 20 : 6 + Math.random() * 7),
          color: opts.color || pick(['#ffd43b', '#ff8a3d', '#51cf66', '#4dabf7', '#ff6b9a', '#fff']),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 7,
          text: opts.text || ''
        });
      }
    }
    function update(dt) {
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += dt;
        if (p.life >= p.maxLife) { list.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        if (p.type === 'dirt' || p.type === 'splash' || p.type === 'confetti') p.vy += 260 * dt;
        else if (p.type === 'star') p.vy += 90 * dt;
        else if (p.type === 'bubble') p.x += Math.sin(p.life * 8 + p.rot) * 14 * dt;
      }
    }
    function draw(ctx) {
      for (const p of list) {
        const a = clamp(1 - p.life / p.maxLife, 0, 1);
        ctx.save();
        ctx.globalAlpha = a;
        if (p.type === 'text') {
          ctx.font = '800 ' + p.size + 'px ' + FONT;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 4;
          ctx.strokeStyle = 'rgba(255,255,255,0.92)';
          ctx.strokeText(p.text, p.x, p.y);
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, p.x, p.y);
        } else if (p.type === 'star') {
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          drawStar(ctx, 0, 0, p.size * (0.5 + 0.5 * a), p.color, '#7a5200');
        } else if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.color);
        } else if (p.type === 'bubble') {
          ctx.strokeStyle = 'rgba(255,255,255,0.9)';
          ctx.lineWidth = 2;
          ctx.fillStyle = 'rgba(190,245,255,0.35)';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (p.type === 'confetti') {
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }
    function clear() { list.length = 0; }
    return { spawn, update, draw, clear };
  }

  /* ---------- main shell: oyna() ---------- */
  function oyna(stage, oyun, kayit, save, tamam, cik) {
    kayit.acik = true;
    save();
    let activeCleanup = null;
    let live = true;

    const root = document.createElement('section');
    root.className = 'ma';
    root.style.setProperty('--vurgu', oyun.renk || '#2b7a69');
    root.innerHTML =
      '<div class="ma-hud">' +
        '<h2 class="ma-baslik" id="eng1-prompt" tabindex="-1">' + oyun.simge + ' ' + oyun.ad + '</h2>' +
        '<div class="ma-canlar" aria-label="Canlar"></div>' +
        '<div class="ma-adimlar" aria-label="İlerleme"></div>' +
        '<span class="ma-guc" hidden></span>' +
        '<div class="ma-skor"><span>⭐ <b class="ma-puan">0</b></span><span class="ma-kombo" hidden></span></div>' +
        '<button type="button" class="ma-ses-btn" aria-label="Tekrar dinle" hidden>🔊</button>' +
        '<button type="button" class="ma-mola-btn" aria-label="Duraklat" hidden><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;margin:auto" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg></button>' +
      '</div>' +
      '<div class="ma-alan">' +
        '<canvas class="ma-tuval"></canvas>' +
        '<div class="ma-pano" hidden>' +
          '<img class="ma-pano-avatar" alt="" hidden>' +
          '<div class="ma-pano-metin"><strong></strong><small></small></div>' +
          '<button type="button" class="ma-pano-dinle" hidden>🔊 Dinle</button>' +
        '</div>' +
        '<div class="ma-toast" role="status" hidden></div>' +
      '</div>' +
      '<div class="ma-tepsi" hidden></div>' +
      '<div class="ma-ekran basla"></div>' +
      '<div class="ma-ekran mola" hidden></div>' +
      '<div class="ma-ekran sonuc" hidden></div>';
    stage.replaceChildren(root);

    const alan = root.querySelector('.ma-alan');
    const canvas = root.querySelector('.ma-tuval');
    const ctx = canvas.getContext('2d');
    const canEl = root.querySelector('.ma-canlar');
    const adimEl = root.querySelector('.ma-adimlar');
    const gucEl = root.querySelector('.ma-guc');
    const puanEl = root.querySelector('.ma-puan');
    const komboEl = root.querySelector('.ma-kombo');
    const sesBtn = root.querySelector('.ma-ses-btn');
    const molaBtn = root.querySelector('.ma-mola-btn');
    const pano = root.querySelector('.ma-pano');
    const panoAvatar = root.querySelector('.ma-pano-avatar');
    const panoStrong = root.querySelector('.ma-pano-metin strong');
    const panoSmall = root.querySelector('.ma-pano-metin small');
    const panoDinle = root.querySelector('.ma-pano-dinle');
    const toastEl = root.querySelector('.ma-toast');
    const tepsi = root.querySelector('.ma-tepsi');
    const startOverlay = root.querySelector('.ma-ekran.basla');
    const pauseOverlay = root.querySelector('.ma-ekran.mola');
    const endOverlay = root.querySelector('.ma-ekran.sonuc');

    let cssW = 800, cssH = 500, W = 800, H = 500, viewScale = 1, dpr = 1, sx = 1, sy = 1;
    let drawOnce = null;
    function resize() {
      const r = alan.getBoundingClientRect();
      cssW = Math.max(300, Math.round(r.width));
      cssH = Math.max(220, Math.round(r.height));
      // Keep the arcade playfield proportional on large monitors & 1920x1080/4K TVs (~960x540 virtual world),
      // so characters, obstacles, speeds and difficulty scale properly instead of shrinking into a huge empty canvas.
      viewScale = Math.max(1, Math.min(cssW / 960, cssH / 540));
      W = Math.max(300, Math.round(cssW / viewScale));
      H = Math.max(220, Math.round(cssH / viewScale));
      dpr = window.bilgiTV?.tuvalOlcek ? window.bilgiTV.tuvalOlcek(cssW, cssH) : Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      sx = canvas.width / W;
      sy = canvas.height / H;
      drawOnce?.();
    }
    function pt(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (W / Math.max(1, r.width)),
        y: (e.clientY - r.top) * (H / Math.max(1, r.height))
      };
    }
    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(alan);
    window.addEventListener('resize', resize);

    let score = 0, combo = 0, maxCombo = 0, mistakes = 0, totalRounds = 5, currentRound = 0;
    let maxLives = 3, lives = 3, invulnUntil = 0, ended = false, paused = false;
    let shieldOn = false, magnetUntil = 0;
    let bonusCount = 0, bonusLabel = 'Bonus';
    let lastAudio = '';
    let lastPrompt = null;
    let toastTimer = null;
    let lastPowerStr = '';
    const timers = new Set();

    function updatePowerBadge() {
      const magLeft = magnetUntil > 0 ? Math.max(0, Math.ceil((magnetUntil - performance.now()) / 1000)) : 0;
      const str = (shieldOn ? (magLeft > 0 ? '🛡️ Kalkan · 🧲 ' + magLeft + 's' : '🛡️ Kalkan') : (magLeft > 0 ? '🧲 ' + magLeft + 's' : ''));
      if (str === lastPowerStr) return;
      lastPowerStr = str;
      gucEl.textContent = str;
      gucEl.hidden = !str;
    }
    function grantShield() {
      shieldOn = true;
      updatePowerBadge();
      cue('star', { rate: 1.4 });
      showToast('🛡️ Kalkan aktif!', 'iyi', 1300);
    }
    function grantMagnet(sec = 6) {
      magnetUntil = performance.now() + sec * 1000;
      updatePowerBadge();
      cue('star', { rate: 1.55 });
      showToast('🧲 Mıknatıs aktif!', 'iyi', 1300);
    }

    let syncLoop = null;
    function setPaused(on) {
      if (ended || !live) return;
      paused = !!on;
      if (paused) {
        stopVoice();
        pauseOverlay.innerHTML =
          '<div class="ma-kart">' +
            '<div class="ma-kart-simge"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:inline-block;vertical-align:-.12em" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg></div>' +
            '<h2>Mola</h2>' +
            '<p>Hazır olduğunda maceraya devam et!</p>' +
            '<div class="ma-dugmeler">' +
              '<button type="button" class="ma-btn ana ma-devam">▶ Devam Et</button>' +
              '<button type="button" class="ma-btn ma-bastan">🔄 Baştan</button>' +
              '<button type="button" class="ma-btn ma-cik">Etaplar</button>' +
            '</div>' +
          '</div>';
        pauseOverlay.hidden = false;
        pauseOverlay.querySelector('.ma-devam').onclick = () => { cue('tap'); setPaused(false); };
        pauseOverlay.querySelector('.ma-bastan').onclick = () => { cue('tap'); pauseOverlay.hidden = true; paused = false; startSession(false); };
        pauseOverlay.querySelector('.ma-cik').onclick = () => { cue('tap'); cik(); };
        pauseOverlay.querySelector('.ma-devam').focus({ preventScroll: true });
      } else {
        pauseOverlay.hidden = true;
      }
      syncLoop?.();
    }
    molaBtn.onclick = () => { cue('tap'); setPaused(!paused); };
    const onVisChange = () => {
      if (document.hidden && !ended && startOverlay.hidden) setPaused(true);
      syncLoop?.();
    };
    const onPauseKey = e => { if ((e.key === 'Escape' || e.key === 'p' || e.key === 'P') && !ended && startOverlay.hidden) { e.preventDefault(); setPaused(!paused); } };
    document.addEventListener('visibilitychange', onVisChange);
    window.addEventListener('keydown', onPauseKey);

    function renderLives() {
      canEl.replaceChildren();
      for (let i = 0; i < maxLives; i++) {
        const h = document.createElement('i');
        h.textContent = i < lives ? '❤️' : '🤍';
        if (i >= lives) h.className = 'bos';
        canEl.append(h);
      }
    }
    function setLives(n = 3) {
      maxLives = Math.max(1, n);
      lives = maxLives;
      renderLives();
    }
    function gainLife() {
      if (ended || lives >= maxLives) return false;
      lives++;
      renderLives();
      cue('star', { rate: 1.35 });
      showToast('💖 +1 Can kazandın!', 'iyi', 1300);
      return true;
    }
    function loseLife(msg = 'Dikkat! -1 ❤️') {
      const now = performance.now();
      if (ended || paused || now < invulnUntil) return false;
      if (shieldOn) {
        shieldOn = false;
        invulnUntil = now + 900;
        updatePowerBadge();
        cue('glass', { rate: 1.2, gain: 0.7 });
        showToast('🛡️ Kalkan seni korudu!', 'iyi', 1300);
        return false;
      }
      invulnUntil = now + 1150;
      lives = Math.max(0, lives - 1);
      combo = 0;
      komboEl.hidden = true;
      renderLives();
      cue('oops', { gain: 0.85 });
      alan.classList.remove('ma-sars', 'ma-hasar');
      void alan.offsetWidth;
      alan.classList.add('ma-sars', 'ma-hasar');
      if (lives <= 0) {
        gameOver(msg);
      } else if (msg) {
        showToast(msg, 'ipucu', 1350);
      }
      return true;
    }
    function gameOver(reason) {
      if (!live || ended) return;
      ended = true;
      syncLoop?.();
      clearTimers();
      stopVoice();
      setBanner({ show: false });
      setTray(null, false);
      toastEl.hidden = true;
      cue('retry', { rate: 0.8 });
      endOverlay.innerHTML =
        '<div class="ma-kart">' +
          '<div class="ma-kart-simge">💔</div>' +
          '<h2>Canların Bitti!</h2>' +
          '<p>' + (reason || 'Engellere çok çarptın! Haydi baştan dene, bu kez başaracaksın!') + '</p>' +
          '<ul class="ma-ozet">' +
            '<li><span>Puan</span><b>' + score + '</b></li>' +
            '<li><span>Ulaşılan Durak</span><b>' + currentRound + ' / ' + totalRounds + '</b></li>' +
          '</ul>' +
          '<div class="ma-dugmeler">' +
            '<button type="button" class="ma-btn ana ma-tekrar">🔄 Baştan Başla</button>' +
            '<button type="button" class="ma-btn ma-don">Etaplara Dön</button>' +
          '</div>' +
        '</div>';
      endOverlay.hidden = false;
      endOverlay.querySelector('.ma-tekrar').onclick = () => { cue('tap'); startSession(false); };
      endOverlay.querySelector('.ma-don').onclick = () => { cue('tap'); cik(); };
      endOverlay.querySelector('.ma-tekrar').focus({ preventScroll: true });
    }

    function after(ms, fn) {
      const id = setTimeout(() => { timers.delete(id); if (live) fn(); }, ms);
      timers.add(id);
      return id;
    }
    function clearTimers() {
      for (const id of timers) clearTimeout(id);
      timers.clear();
      clearTimeout(toastTimer);
    }

    function renderSteps() {
      adimEl.replaceChildren();
      for (let i = 0; i < totalRounds; i++) {
        const dot = document.createElement('i');
        if (i < currentRound) dot.className = 'bitti';
        else if (i === currentRound) dot.className = 'simdi';
        adimEl.append(dot);
      }
    }
    function setProgress(cur, total) {
      currentRound = cur;
      if (total !== undefined) totalRounds = total;
      renderSteps();
    }
    function addScore(pts, withCombo = false) {
      if (withCombo) {
        combo++;
        if (combo > maxCombo) maxCombo = combo;
        const mult = combo >= 4 ? 3 : combo >= 2 ? 2 : 1;
        score += pts * mult;
        komboEl.textContent = '🔥 x' + combo;
        komboEl.hidden = combo < 2;
      } else {
        score += pts;
      }
      puanEl.textContent = String(score);
    }
    function addMistake() {
      mistakes++;
      combo = 0;
      komboEl.hidden = true;
      alan.classList.remove('ma-sars');
      void alan.offsetWidth;
      alan.classList.add('ma-sars');
    }
    function addBonus(n = 1, label) {
      bonusCount += n;
      if (label) bonusLabel = label;
    }
    function setBanner({ text = '', sub = '', avatar = '', audio = '', show = true } = {}) {
      lastAudio = audio || '';
      if (!audio) lastPrompt = null;
      sesBtn.hidden = !audio && !lastPrompt;
      pano.hidden = !show;
      if (!show) return;
      panoStrong.textContent = text;
      panoSmall.textContent = sub;
      if (avatar) {
        panoAvatar.src = imgUrl('hikaye/avatar-' + avatar);
        panoAvatar.hidden = false;
      } else {
        panoAvatar.hidden = true;
      }
      panoDinle.hidden = !audio;
    }
    function askPrompt(spec) {
      lastPrompt = spec || null;
      lastAudio = spec?.en || '';
      sesBtn.hidden = !spec;
      if (spec) sayPrompt(spec);
    }
    function replayPrompt() {
      if (lastPrompt) sayPrompt(lastPrompt);
      else if (lastAudio) say(lastAudio);
    }
    panoDinle.onclick = sesBtn.onclick = () => replayPrompt();

    function showToast(text, kind = '', ms = 1800) {
      clearTimeout(toastTimer);
      toastEl.textContent = text;
      toastEl.className = 'ma-toast' + (kind ? ' ' + kind : '');
      toastEl.hidden = false;
      toastTimer = setTimeout(() => { if (live) toastEl.hidden = true; }, ms);
    }

    function setTray(htmlOrNode, show = true) {
      tepsi.hidden = !show;
      if (!show) { tepsi.replaceChildren(); return; }
      if (typeof htmlOrNode === 'string') tepsi.innerHTML = htmlOrNode;
      else if (htmlOrNode) tepsi.replaceChildren(htmlOrNode);
      else tepsi.replaceChildren();
    }

    function finishGame(extra = {}) {
      if (!live || ended) return;
      ended = true;
      syncLoop?.();
      setBanner({ show: false });
      setTray(null, false);
      toastEl.hidden = true;
      setProgress(totalRounds, totalRounds);
      const stars = (lives === maxLives && mistakes <= 1) ? 3 : (lives >= 2 && mistakes <= 3) ? 2 : 1;
      const prevBest = kayit.rekor || 0;
      const isRecord = score > prevBest && prevBest > 0;
      kayit.yildiz = Math.max(kayit.yildiz || 0, stars);
      kayit.rekor = Math.max(prevBest, score);
      kayit.kez = (kayit.kez || 0) + 1;
      delete kayit.tur;
      tamam();
      cue('victory');
      const dlg = stage.closest('dialog');
      if (typeof fx !== 'undefined' && fx.confetti && dlg) fx.confetti(dlg);

      const starHtml = [0, 1, 2].map(i => '<i style="--i:' + i + '" class="' + (i < stars ? 'kazandi' : '') + '">★</i>').join('');
      const rows = [
        ['Puan', score + (isRecord ? ' 🎉 Yeni Rekor!' : '')],
        ['En İyi Puan', kayit.rekor],
        [extra.bonusAd || bonusLabel, extra.bonusVal !== undefined ? extra.bonusVal : bonusCount],
        ['Hatasız Tur', Math.max(0, totalRounds - mistakes) + ' / ' + totalRounds]
      ];
      const badges = [];
      if (lives === maxLives) badges.push('🛡️ Hasarsız');
      if (maxCombo >= 3) badges.push('🔥 x' + maxCombo + ' Kombo');
      if (bonusCount >= 10) badges.push('🌟 Süper Toplayıcı');
      if (isRecord) badges.push('🏆 Yeni Rekor');

      molaBtn.hidden = true;
      endOverlay.innerHTML =
        '<div class="ma-kart">' +
          '<div class="ma-kart-simge">' + oyun.simge + '</div>' +
          '<h2>' + (stars === 3 ? 'Şahane! 3 Yıldız!' : stars === 2 ? 'Harika Oynadın!' : 'Tebrikler!') + '</h2>' +
          '<div class="ma-yildizlar" aria-label="' + stars + ' yıldız">' + starHtml + '</div>' +
          '<div class="ma-rozetler">' + badges.map(b => '<span class="ma-rozet">' + b + '</span>').join('') + '</div>' +
          '<p>' + (extra.mesaj || oyun.son || 'Bölümü tamamladın!') + '</p>' +
          '<ul class="ma-ozet">' + rows.map(([k, v]) => '<li><span>' + k + '</span><b>' + v + '</b></li>').join('') + '</ul>' +
          '<div class="ma-dugmeler">' +
            '<button type="button" class="ma-btn ma-tekrar">🔄 Tekrar Oyna</button>' +
            '<button type="button" class="ma-btn ana ma-don">Etaplara Dön ▶</button>' +
          '</div>' +
        '</div>';
      endOverlay.hidden = false;
      endOverlay.querySelector('.ma-tekrar').onclick = () => { cue('tap'); startSession(false); };
      endOverlay.querySelector('.ma-don').onclick = () => { cue('tap'); cik(); };
      endOverlay.querySelector('.ma-don').focus({ preventScroll: true });
    }

    function startSession(showIntro) {
      activeCleanup?.();
      activeCleanup = null;
      clearTimers();
      stopVoice();
      score = 0; combo = 0; maxCombo = 0; mistakes = 0; bonusCount = 0; currentRound = 0;
      ended = false; paused = false; shieldOn = false; magnetUntil = 0; invulnUntil = 0; setLives(3);
      updatePowerBadge();
      pauseOverlay.hidden = true;
      puanEl.textContent = '0';
      komboEl.hidden = true;
      toastEl.hidden = true;
      endOverlay.hidden = true;
      setBanner({ show: false });
      setTray(null, false);
      resize();

      const particles = createParticles();
      let started = !showIntro;
      let rafId = 0;
      let lastTs = performance.now();
      let gameHandlers = null;

      const api = {
        canvas, ctx, alan, tepsi, particles, pt,
        get W() { return W; },
        get H() { return H; },
        get dpr() { return dpr; },
        get viewScale() { return viewScale; },
        get lowPower() { return lowPower(); },
        get started() { return started; },
        get score() { return score; },
        get lives() { return lives; },
        get ended() { return ended; },
        get paused() { return paused; },
        get shield() { return shieldOn; },
        get magnet() { return performance.now() < magnetUntil; },
        get invuln() { return performance.now() < invulnUntil; },
        setLives, gainLife, loseLife, gameOver, grantShield, grantMagnet,
        setProgress, addScore, addMistake, addBonus,
        setBanner, askPrompt, replayPrompt, showToast, setTray, after, finishGame,
        say, stopVoice, cue,
        onLoop(fn) { gameHandlers = fn; }
      };

      const gameDispose = oyun.baslat(api);

      function renderFrame(dt, sec, active) {
        ctx.save();
        ctx.setTransform(sx, 0, 0, sy, 0, 0);
        if (gameHandlers) gameHandlers(dt, sec, active);
        if (active) particles.update(dt);
        particles.draw(ctx);
        ctx.restore();
      }
      function shouldRun() {
        return live && started && !ended && !paused && !document.hidden;
      }
      function frame(now) {
        rafId = 0;
        if (!shouldRun()) return;
        if (lowPower() && now - lastTs < 28) { rafId = requestAnimationFrame(frame); return; }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        updatePowerBadge();
        renderFrame(dt, now / 1000, true);
        if (shouldRun()) rafId = requestAnimationFrame(frame);
      }
      syncLoop = () => {
        if (shouldRun()) {
          if (!rafId) { lastTs = performance.now(); rafId = requestAnimationFrame(frame); }
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };
      drawOnce = () => {
        if (!live || !gameHandlers) return;
        if (!shouldRun()) renderFrame(0, performance.now() / 1000, false);
      };
      // Paint a single static preview frame behind the start overlay instead of spinning 60fps idle!
      renderFrame(0, performance.now() / 1000, false);
      syncLoop();

      activeCleanup = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        syncLoop = null;
        drawOnce = null;
        gameDispose?.();
      };

      const COVER = {
        sokak: 'macera/sokak', iskele: 'macera/iskele', tunel: 'macera/tunel',
        mercan: 'macera/mercan', agac: 'macera/agac', piknik: 'macera/piknik',
        gunseridi: 'hikaye/okul-1', anialbumu: 'hikaye/gun-5'
      };
      if (showIntro) {
        molaBtn.hidden = true;
        const bestStars = kayit.yildiz || 0;
        const bestStr = bestStars ? ('★'.repeat(bestStars) + '☆'.repeat(3 - bestStars) + ' · En iyi: ' + (kayit.rekor || 0) + ' puan') : '';
        const cover = COVER[oyun.id];
        startOverlay.innerHTML =
          '<div class="ma-kart">' +
            (cover ? '<img class="ma-kart-kapak" src="' + imgUrl(cover) + '" alt="" draggable="false">' : '<div class="ma-kart-simge">' + oyun.simge + '</div>') +
            '<h2>' + oyun.simge + ' ' + oyun.ad + '</h2>' +
            '<p>' + (oyun.aciklama || 'Öğrendiğin sözlerle oyna ve yıldızları topla!') + '</p>' +
            (bestStr ? '<div class="ma-kart-rekor">' + bestStr + '</div>' : '') +
            '<div class="ma-dugmeler">' +
              '<button type="button" class="ma-btn ana ma-baslat">▶ Oyna</button>' +
            '</div>' +
          '</div>';
        startOverlay.hidden = false;
        const btn = startOverlay.querySelector('.ma-baslat');
        btn.onclick = () => {
          cue('start');
          startOverlay.hidden = true;
          molaBtn.hidden = false;
          started = true;
          oyun.onStart?.(api);
          syncLoop?.();
        };
        btn.focus({ preventScroll: true });
      } else {
        startOverlay.hidden = true;
        molaBtn.hidden = false;
        cue('start');
        oyun.onStart?.(api);
        syncLoop?.();
      }
    }

    startSession(true);

    return () => {
      live = false;
      activeCleanup?.();
      clearTimers();
      stopVoice();
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('keydown', onPauseKey);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }

  return {
    bolumler,
    oyna,
    kit: {
      FONT, RENKLER, PRAISE, calm, fitFont,
      clamp, lerp, dist, pick, shuffled,
      imgUrl, resim, hazir, drawCover, drawAvatar,
      say, stopVoice, cue, canSpeakTr, isSpeaking,
      rr, ellipse, drawStar, drawHeart, speechBubble, promptCard, voiceBadge, drawSky,
      drawFox, drawOtterBoat, drawMole, drawTurtle, drawSquirrel,
      drawShieldAura, drawBee, drawPinecone, drawCookie, drawCupcake, drawCup,
      drawBomb, drawPopcorn, drawFilmReel, drawCritter, drawCoralPillar,
      createParticles
    }
  };
})();
