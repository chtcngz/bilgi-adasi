/* 8. Ara Oyun · 📖 Efe’nin Hafta Sonu Albümü (Etap 8 → 9: Efe’nin Hafta Sonu Macerası)
   100% NON-STOP SLINGSHOT BALLOON DEFENSE ARCADE (Space Invaders / Bubble Shooter, 3 hearts)!
   Zero quiz pauses! Continuous waves of party balloons, armored 2-hit rainbow balloons, sparking
   bombs (-1 ❤️), and 3 giant Hot-Air Answer Balloons descend together — stretch the slingshot
   (or quick-tap!) and ricochet off side walls (+25!) to pop the right story balloon before it lands! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, RENKLER, PRAISE, clamp, dist, pick, shuffled, resim, drawCover, rr, ellipse, drawStar, speechBubble, voiceBadge, drawBomb, fitFont } = kit;

  const PAGES = [
    { id: 'sabah', resim: 'hikaye/gun-1', kisi: 'anne', ikon: '🏠',
      tr: 'Annesi söylüyor:', ses: 'Have a nice day!', afterTr: 'Efe ne der? Doğru balonu vur!',
      soru: 'Anne: "Have a nice day!"', alt: 'Efe’nin cevabını vur!',
      evet: 'Take care!', diger: ['Good night!', 'I am sorry.'], ipucu: 'Kendine iyi bak = Take care!' },
    { id: 'babaanne', resim: 'hikaye/gun-5', kisi: 'babaanne', ikon: '🏠',
      tr: 'Babaanne kapıyı açtı! Hoş geldin balonunu vur!',
      soru: 'Babaanne kapıda karşılıyor!', alt: 'Hoş geldin balonunu vur!',
      evet: 'Welcome!', diger: ['Goodbye!', 'I am sorry.'], ipucu: 'Hoş geldin = Welcome!' },
    { id: 'kitap', resim: 'hikaye/gun-6', kisi: 'efe', ikon: '📚💥',
      tr: 'Efe kitabı yere düşürdü! Özür balonunu vur!',
      soru: 'Efe kitabı yere düşürdü!', alt: 'Özür balonunu vur!',
      evet: 'I am sorry.', diger: ['Thank you!', 'Good morning!'], ipucu: 'Özür dilerim = I am sorry.' },
    { id: 'halhatir', resim: 'hikaye/gun-8', kisi: 'efe', ikon: '💬',
      tr: 'Efe soruyor:', ses: 'How are you?', afterTr: 'Babaannenin cevabını vur!',
      soru: 'Efe: "How are you?"', alt: 'Babaannenin cevabını vur!',
      evet: 'I am fine, thank you.', diger: ['Good evening!', 'See you!'], ipucu: 'İyiyim, teşekkürler = I am fine, thank you.' },
    { id: 'gece', resim: 'hikaye/gun-15', kisi: 'anne', ikon: '🌙',
      tr: 'Gece oldu, uyku vakti! İyi geceler balonunu vur!',
      soru: 'Gece oldu, uyku vakti!', alt: 'İyi geceler balonunu vur!',
      evet: 'Good night!', diger: ['Good morning!', 'Good afternoon!'], ipucu: 'İyi geceler = Good night!' }
  ];
  const ECHO_LINES = ['Welcome!', 'Good afternoon!', 'Good night!', 'I am fine, thank you.', 'Take care!', 'I am sorry.'];

  bolumler[7] = {
    id: 'anialbumu',
    ad: 'Efe’nin Hafta Sonu Albümü',
    simge: '📖',
    renk: '#8a5932',
    aciklama: 'Hiç durmadan gökyüzünden inen balon dalgalarını sapanla vur! Fitilli bombalardan kaç (-1 ❤️), duvardan sektir (+25) ve doğru cevap balonunu yere inmeden patlat!',
    son: 'Süper sapancı! Bütün balon dalgalarını temizleyip hafta sonu albümünü mühürledin!',
    baslat(api) {
      let pageIdx = 0;
      let state = 'idle'; // idle | play | done
      let drones = [], speechBalloons = [], balls = [];
      let totalPopped = 0, spawnCd = 0, cardBox = null, speechText = '', speechTimer = 0;
      let pull = { active: false, x: 0, y: 0, startX: 0, startY: 0, mode: 'tap' };
      let aimAngle = 0, keyAimOn = false, fireCd = 0, sparkCd = 0, keys = {};

      PAGES.forEach(p => resim(p.resim));
      api.setProgress(0, PAGES.length);

      const slingPos = () => ({ x: api.W * 0.5, y: api.H - 52 });

      function spawnDrone() {
        const W = api.W;
        const roll = Math.random();
        const isBomb = roll < 0.30 + pageIdx * 0.025;
        const isRainbow = !isBomb && roll < 0.50;
        const isWord = !isBomb && !isRainbow && roll < 0.64;
        drones.push({
          x: clamp(60 + Math.random() * (W - 120), 50, W - 50),
          y: 126,
          vx: (Math.random() - 0.5) * (105 + pageIdx * 18),
          vy: 38 + pageIdx * 7 + Math.random() * 16,
          r: isRainbow ? 32 : 26,
          hp: isRainbow ? 2 : 1,
          bad: isBomb,
          rainbow: isRainbow,
          word: isWord ? pick(ECHO_LINES) : '',
          col: isWord ? '#4dabf7' : pick(RENKLER),
          pts: isRainbow ? 35 : isWord ? 25 : 15,
          phase: Math.random() * 6
        });
      }

      function spawnWave() {
        const W = api.W, p = PAGES[pageIdx];
        speechBalloons = shuffled([p.evet, ...p.diger]).map((text, i) => ({
          text, right: text === p.evet,
          x: [0.22, 0.50, 0.78][i] * W, y: 164 + (i % 2 ? 22 : 0),
          vx: (i === 1 ? (Math.random() < 0.5 ? 52 : -52) : (i === 0 ? 44 : -44)),
          vy: 22 + pageIdx * 4,
          phase: i * 2.1, color: RENKLER[i % RENKLER.length], popped: false
        }));
        spawnCd = 0.4;
        if (drones.length < 3) { spawnDrone(); spawnDrone(); }
        api.setProgress(pageIdx, PAGES.length);
        api.setBanner({ show: false });
        api.askPrompt({ tr: p.tr, en: p.ses, afterTr: p.afterTr });
      }

      function launchBall(vx, vy) {
        const sp = slingPos();
        balls.push({ x: sp.x, y: sp.y - 12, vx, vy, bounces: 0 });
        api.cue('tap', { rate: 1.45 });
      }

      function hitSpeechBalloon(b, trick) {
        if (b.popped || state !== 'play') return;
        const p = PAGES[pageIdx];
        b.popped = true;
        if (!b.right) {
          api.addMistake();
          api.loseLife(p.ipucu + ' -1 ❤️');
          api.particles.spawn(b.x, b.y, 'confetti', 10, { color: b.color, speed: 120 });
          return;
        }
        // Star shockwave clears descending hazards & launches next wave non-stop!
        speechText = b.text; speechTimer = 1.4;
        totalPopped++;
        const pts = 60 + (trick ? 25 : 0);
        api.cue('correct'); api.say(b.text);
        api.addScore(pts, true);
        api.particles.spawn(b.x, b.y, 'confetti', 24, { speed: 185, lift: 50 });
        api.particles.spawn(b.x, b.y, 'star', 16, { color: '#ffd43b', speed: 155 });
        api.particles.spawn(b.x, b.y - 24, 'text', 1, { text: trick ? '✨ SEKME! +' + pts : '★ ' + pick(PRAISE), color: '#ffd43b', size: 22 });
        // Clear nearby bombs as a rewarding shockwave!
        for (let j = drones.length - 1; j >= 0; j--) {
          if (drones[j].bad) {
            api.particles.spawn(drones[j].x, drones[j].y, 'sparkle', 8, { color: '#ffd43b', speed: 110 });
            drones.splice(j, 1);
          }
        }

        pageIdx++;
        api.setProgress(pageIdx, PAGES.length);
        if (pageIdx >= PAGES.length) {
          state = 'done';
          api.after(750, () => api.finishGame({ bonusAd: 'Patlatılan Balonlar 🎈', bonusVal: totalPopped }));
        } else {
          spawnWave();
        }
      }

      const onDown = e => {
        if (!api.started || api.ended || api.paused || state !== 'play') return;
        keyAimOn = false;
        const { x: mx, y: my } = api.pt(e);
        if (cardBox && mx >= cardBox.x && mx <= cardBox.x + cardBox.w && my >= cardBox.y && my <= cardBox.y + cardBox.h) {
          api.replayPrompt(); return;
        }
        const sp = slingPos();
        api.canvas.setPointerCapture?.(e.pointerId);
        pull.active = true; pull.startX = mx; pull.startY = my; pull.x = mx; pull.y = my;
        pull.mode = dist(mx, my, sp.x, sp.y) < 95 ? 'sling' : 'tap';
      };
      const onMove = e => {
        if (!pull.active) return;
        const p = api.pt(e);
        pull.x = p.x; pull.y = p.y;
        if (dist(pull.x, pull.y, pull.startX, pull.startY) > 18) pull.mode = 'sling';
      };
      const onUp = () => {
        if (!pull.active) return;
        pull.active = false;
        const sp = slingPos();
        if (pull.mode === 'sling') {
          const dx = sp.x - pull.x, dy = (sp.y - 12) - pull.y;
          const raw = Math.max(1, Math.hypot(dx, dy));
          const len = Math.min(130, raw);
          if (len > 14) launchBall((dx / raw) * len * 7.6, Math.min(-340, (dy / raw) * len * 7.6));
        } else {
          const dx = pull.x - sp.x, dy = pull.y - (sp.y - 12), d = Math.max(1, Math.hypot(dx, dy));
          launchBall((dx / d) * 880, (dy / d) * 880);
        }
      };
      const onKeyDown = e => {
        if (!api.started || api.ended || api.paused || state !== 'play') return;
        keys[e.code] = true;
        if (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'KeyA' || e.code === 'KeyD') {
          e.preventDefault();
          keyAimOn = true;
        } else if (e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          e.preventDefault();
          keyAimOn = true;
          if (fireCd <= 0) {
            fireCd = 0.24;
            launchBall(Math.sin(aimAngle) * 880, -Math.cos(aimAngle) * 880);
          }
        }
      };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      let bgGradH = 0, bgGrad = null;
      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, ctx = api.ctx;
        const p = PAGES[Math.min(pageIdx, PAGES.length - 1)];
        const dangerY = H - 102;
        if (speechTimer > 0) speechTimer = Math.max(0, speechTimer - dt);
        if (fireCd > 0) fireCd = Math.max(0, fireCd - dt);

        if (running && state === 'play') {
          let turn = 0;
          if (keys.ArrowLeft || keys.KeyA) turn -= 1;
          if (keys.ArrowRight || keys.KeyD) turn += 1;
          if (turn) { keyAimOn = true; aimAngle = clamp(aimAngle + turn * 1.85 * dt, -1.12, 1.12); }

          spawnCd -= dt;
          if (spawnCd <= 0 && drones.length < 5) {
            spawnDrone(); spawnCd = Math.max(0.7, 1.25 - pageIdx * 0.12);
          }

          // Update descending drones (balloons + bombs)
          for (let i = drones.length - 1; i >= 0; i--) {
            const c = drones[i];
            c.x += c.vx * dt; c.y += c.vy * dt;
            if (c.x < 34 || c.x > W - 34) { c.vx = -c.vx; c.x = clamp(c.x, 34, W - 34); }
            if (c.y > dangerY + 26) drones.splice(i, 1);
          }

          // Update descending 3 Hot-Air Answer Balloons (with pairwise separation so they NEVER overlap!)
          for (const b of speechBalloons) {
            if (b.popped) continue;
            b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.x < 82 || b.x > W - 82) { b.vx = -b.vx; b.x = clamp(b.x, 82, W - 82); }
            if (b.y > dangerY) {
              if (b.right) {
                api.loseLife('Doğru balon yere indi! -1 ❤️');
                b.y = 148;
              } else {
                b.y = 148;
              }
            }
          }
          for (let a = 0; a < speechBalloons.length; a++) {
            for (let c = a + 1; c < speechBalloons.length; c++) {
              const b1 = speechBalloons[a], b2 = speechBalloons[c];
              if (b1.popped || b2.popped) continue;
              const dx = b2.x - b1.x;
              const minGap = Math.min(168, W * 0.29);
              if (Math.abs(dx) < minGap) {
                const push = (minGap - Math.abs(dx)) * 0.5;
                const dir = dx >= 0 ? 1 : -1;
                b1.x = clamp(b1.x - dir * push, 82, W - 82);
                b2.x = clamp(b2.x + dir * push, 82, W - 82);
                const tmp = b1.vx; b1.vx = -Math.abs(b2.vx || 34) * dir; b2.vx = Math.abs(tmp || 34) * dir;
              }
            }
          }

          // Update bouncing Star Balls!
          sparkCd -= dt;
          const doSpark = sparkCd <= 0;
          if (doSpark) sparkCd = 0.045;
          for (let i = balls.length - 1; i >= 0; i--) {
            const d = balls[i];
            d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 240 * dt;
            if ((d.x < 16 && d.vx < 0) || (d.x > W - 16 && d.vx > 0)) {
              d.vx = -d.vx; d.bounces++;
              api.cue('tap', { rate: 1.65, gain: 0.5 });
              api.particles.spawn(d.x, d.y, 'sparkle', 6, { color: '#ffd43b', speed: 95 });
            }
            if (doSpark) api.particles.spawn(d.x, d.y, 'sparkle', 1, { color: '#ffe066', speed: 20, size: 4, life: 0.22 });

            let removeBall = false;
            for (const b of speechBalloons) {
              if (!b.popped && Math.abs(d.x - b.x) < 84 && Math.abs(d.y - b.y) < 44) {
                hitSpeechBalloon(b, d.bounces > 0); removeBall = true; break;
              }
            }
            if (!removeBall) {
              for (let j = drones.length - 1; j >= 0; j--) {
                const c = drones[j];
                if (dist(d.x, d.y, c.x, c.y) < c.r + 16) {
                  removeBall = true;
                  if (c.bad) {
                    drones.splice(j, 1);
                    api.loseLife('Fitilli bomba patladı! -1 ❤️');
                    api.particles.spawn(c.x, c.y, 'sparkle', 14, { color: '#ff6b6b', speed: 160 });
                    break;
                  }
                  c.hp--;
                  if (c.hp > 0) {
                    c.r -= 4; api.cue('tap', { rate: 1.7 });
                    api.particles.spawn(c.x, c.y, 'sparkle', 8, { color: '#fff', speed: 110 });
                    break;
                  }
                  drones.splice(j, 1); totalPopped++;
                  const trick = d.bounces > 0;
                  const pts = c.pts + (trick ? 25 : 0);
                  api.addBonus(1, 'Patlatılan Balonlar 🎈'); api.addScore(pts, trick);
                  api.cue('pop', { rate: trick ? 1.5 : 1.15 });
                  if (c.word) api.say(c.word);
                  api.particles.spawn(c.x, c.y, 'confetti', 14, { color: c.col, speed: 150 });
                  if (trick) api.particles.spawn(c.x, c.y - 20, 'text', 1, { text: '✨ SEKME! +' + pts, color: '#ffd43b', size: 19 });
                  break;
                }
              }
            }
            if (removeBall || d.bounces > 2 || d.y < -30 || d.y > H + 30) balls.splice(i, 1);
          }
        }

        // Sky & wooden defense parapet (cached gradient)
        if (bgGradH !== H || !bgGrad) {
          bgGradH = H;
          bgGrad = ctx.createLinearGradient(0, 0, 0, H);
          bgGrad.addColorStop(0, '#44629c'); bgGrad.addColorStop(0.78, '#89b4d8'); bgGrad.addColorStop(0.79, '#c28c58'); bgGrad.addColorStop(1, '#8d5b30');
        }
        ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(0, dangerY + 24); ctx.lineTo(W, dangerY + 24); ctx.stroke(); ctx.setLineDash([]);

        // Mini Story Polaroid tucked cleanly at bottom-left so sky stays wide open for arcade action!
        const polW = clamp(W * 0.19, 108, 152), polH = Math.round(polW * 0.72);
        const polX = 16, polY = H - polH - 16;
        rr(ctx, polX - 5, polY - 5, polW + 10, polH + 10, 12); ctx.fillStyle = '#fff9eb'; ctx.fill(); ctx.strokeStyle = '#6c421d'; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.save(); rr(ctx, polX, polY, polW, polH, 8); ctx.clip();
        drawCover(ctx, resim(p.resim), polX, polY, polW, polH); ctx.restore();

        // Descending drones & bombs
        for (const c of drones) {
          if (c.bad) { drawBomb(ctx, c.x, c.y, t); continue; }
          ctx.save(); ctx.translate(c.x, c.y);
          ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(0, c.r); ctx.quadraticCurveTo(Math.sin(t * 5 + c.phase) * 6, c.r + 16, 0, c.r + 28); ctx.stroke();
          if (c.rainbow) {
            const rg = ctx.createLinearGradient(-c.r, -c.r, c.r, c.r);
            rg.addColorStop(0, '#ff6b6b'); rg.addColorStop(0.35, '#ffd43b'); rg.addColorStop(0.7, '#51cf66'); rg.addColorStop(1, '#4dabf7');
            ellipse(ctx, 0, 0, c.r, c.r * 1.12, rg, '#fff', c.hp > 1 ? 4 : 2.2);
            if (c.hp === 1) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-8, -8); ctx.lineTo(2, 0); ctx.lineTo(-4, 9); ctx.stroke(); }
            drawStar(ctx, 0, 0, 10, '#fff', '#b87600');
          } else {
            ellipse(ctx, 0, 0, c.r, c.r * 1.12, c.col, '#fff', 2.8);
            ellipse(ctx, -c.r * 0.3, -c.r * 0.3, c.r * 0.24, c.r * 0.14, 'rgba(255,255,255,0.45)');
            if (c.word) { ctx.font = '800 16px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🔊', 0, 1); }
          }
          ctx.restore();
        }

        // Descending 3 Hot-Air Answer Balloons
        for (const b of speechBalloons) {
          if (b.popped) continue;
          ctx.save(); ctx.translate(b.x, b.y);
          ctx.strokeStyle = '#6c4420'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(-12, 37); ctx.lineTo(-7, 48); ctx.moveTo(12, 37); ctx.lineTo(7, 48); ctx.stroke();
          rr(ctx, -10, 47, 20, 11, 3); ctx.fillStyle = '#c28340'; ctx.fill(); ctx.stroke();
          ellipse(ctx, 0, 0, 84, 40, b.color, '#fff', 3.2);
          const fs = fitFont(ctx, b.text, 146, 18, 12, 1);
          ctx.font = '800 ' + fs + 'px ' + FONT;
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,30,45,0.45)';
          ctx.strokeText(b.text, 0, 1); ctx.fillText(b.text, 0, 1);
          ctx.restore();
        }

        for (const d of balls) drawStar(ctx, d.x, d.y, 13, '#ffd43b', '#9c5c00');

        // Wooden Pull-Back Slingshot + Dotted Trajectory Arc (pointer pull OR keyboard/TV remote aim!)
        const sp = slingPos();
        ctx.save();
        ctx.strokeStyle = '#5c3414'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sp.x, sp.y + 24); ctx.lineTo(sp.x, sp.y - 4);
        ctx.moveTo(sp.x, sp.y - 4); ctx.lineTo(sp.x - 18, sp.y - 26);
        ctx.moveTo(sp.x, sp.y - 4); ctx.lineTo(sp.x + 18, sp.y - 26); ctx.stroke();

        const drawAimArc = (vx, vy) => {
          ctx.fillStyle = 'rgba(255,244,160,0.92)';
          for (let step = 1; step <= 10; step++) {
            const st = step * 0.052;
            let tx = sp.x + vx * st, ty = (sp.y - 12) + vy * st + 0.5 * 240 * st * st;
            if (tx < 16) tx = 32 - tx; if (tx > W - 16) tx = 2 * (W - 16) - tx;
            ctx.beginPath(); ctx.arc(tx, ty, 5.5 - step * 0.35, 0, Math.PI * 2); ctx.fill();
          }
        };

        if (pull.active && pull.mode === 'sling') {
          const dx = sp.x - pull.x, dy = (sp.y - 12) - pull.y;
          const rawLen = Math.max(1, Math.hypot(dx, dy));
          const len = Math.min(130, rawLen);
          const px = sp.x - (dx / rawLen) * len * 0.55, py = (sp.y - 12) - (dy / rawLen) * len * 0.55;
          ctx.strokeStyle = '#e85d5d'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(sp.x - 18, sp.y - 26); ctx.lineTo(px, py); ctx.lineTo(sp.x + 18, sp.y - 26); ctx.stroke();
          drawStar(ctx, px, py, 13, '#ffd43b', '#9c5c00');
          drawAimArc((dx / rawLen) * len * 7.6, Math.min(-340, (dy / rawLen) * len * 7.6));
        } else if (keyAimOn && state === 'play') {
          const px = sp.x - Math.sin(aimAngle) * 34, py = (sp.y - 12) + Math.cos(aimAngle) * 34;
          ctx.strokeStyle = '#e85d5d'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(sp.x - 18, sp.y - 26); ctx.lineTo(px, py); ctx.lineTo(sp.x + 18, sp.y - 26); ctx.stroke();
          drawStar(ctx, px, py, 13, '#ffd43b', '#9c5c00');
          drawAimArc(Math.sin(aimAngle) * 880, -Math.cos(aimAngle) * 880);
        } else {
          ctx.strokeStyle = '#e85d5d'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(sp.x - 18, sp.y - 26); ctx.lineTo(sp.x, sp.y - 18); ctx.lineTo(sp.x + 18, sp.y - 26); ctx.stroke();
          drawStar(ctx, sp.x, sp.y - 18, 12, '#ffd43b', '#9c5c00');
        }
        ctx.restore();

        // Voice badge cleanly positioned at top center above the balloon sky
        if (state === 'play') {
          cardBox = voiceBadge(ctx, W * 0.5, 86, {
            avatar: p.kisi, icon: p.ikon, t, border: '#8a5932', subColor: '#7a451a',
            fallbackTitle: p.soru, fallbackSub: p.alt, maxW: Math.min(W - 24, 410)
          });
        } else cardBox = null;

        if (speechTimer > 0 && speechText) {
          speechBubble(ctx, W * 0.5, dangerY - 30, 210, 42, speechText, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', tail: 'none', fontSize: 17 });
        }
      });

      this.onStart = () => { state = 'play'; spawnWave(); };

      return () => {
        api.canvas.removeEventListener('pointerdown', onDown);
        api.canvas.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      };
    }
  };
})();
