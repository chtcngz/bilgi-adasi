/* 7. Ara Oyun · 🎞️ Okul Günümün Fotoğraf Şeridi (Etap 7 → 8: Okulda Bir Gün)
   100% NON-STOP CINEMA ARKANOID / BREAKOUT ARCADE (3 hearts)!
   Zero quiz pauses! Slide the golden Cinema Projector Paddle to bounce Star Balls through
   popcorn bricks, catch Wide-Paddle (↔️) & Multi-Ball (⚡) capsules, and smash the matching
   School-Day Scene Brick while the ball stays live! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, PRAISE, clamp, pick, shuffled, resim, drawCover, rr, ellipse, drawStar, speechBubble, voiceBadge, drawPopcorn, drawShieldAura } = kit;

  const FRAMES = [
    { id: 'sabah', ad: 'Sabah kapıda', resim: 'hikaye/okul-1', ses: 'Good morning!', ikon: '🌅',
      soru: '“Good morning!”', alt: 'Sabah kapıda karesini topla kır!', ipucu: '🌅 Sabah kapıda = Good morning!' },
    { id: 'kalem', ad: 'Kalem isterken', resim: 'hikaye/okul-5', ses: 'Please.', ikon: '✏️',
      soru: '“Please.”', alt: 'Kalem isterken karesini topla kır!', ipucu: '✏️ Kalem isterken = Please.' },
    { id: 'tesekkur', ad: 'Topu alınca', resim: 'hikaye/okul-8', ses: 'Thank you!', ikon: '⚽',
      soru: '“Thank you!”', alt: 'Topu alınca karesini topla kır!', ipucu: '⚽ Yardıma teşekkür = Thank you!' },
    { id: 'tanistir', ad: 'Arkadaş tanıştırırken', resim: 'hikaye/okul-9', ses: 'This is my friend Efe.', ikon: '👫',
      soru: '“This is my friend Efe.”', alt: 'Tanışma karesini topla kır!', ipucu: '👫 Arkadaş tanıştırırken!' },
    { id: 'cikis', ad: 'Okul çıkışında', resim: 'hikaye/okul-11', ses: 'See you tomorrow!', ikon: '👋',
      soru: '“See you tomorrow!”', alt: 'Okul çıkışında karesini topla kır!', ipucu: '👋 Okul çıkışında = See you tomorrow!' }
  ];

  bolumler[6] = {
    id: 'gunseridi',
    ad: 'Okul Günümün Fotoğraf Şeridi',
    simge: '🎞️',
    renk: '#73426d',
    aciklama: 'Hiç durmadan projektör raketiyle yıldız topunu sektir! Mısır tuğlalarını kır, güçlendirmeleri kap ve duyduğun söze uyan okul karesini topla vur!',
    son: 'Arkanoid yönetmeni! Topu düşürmeden 5 okul karesini de ustaca kırdın!',
    baslat(api) {
      let roundIdx = 0;
      let phase = 'idle'; // idle | play | done
      let paddle = { x: 0, w: 124, tx: null, wideTimer: 0 };
      let balls = [], bricks = [], sceneCards = [], drops = [];
      let totalBricks = 0, keys = {}, cardBox = null, speechText = '', speechTimer = 0;

      FRAMES.forEach(f => resim(f.resim));
      api.setProgress(0, FRAMES.length);

      const paddleY = () => Math.round(api.H - 42);

      function spawnBall(x, y, vx, vy) {
        const spd = 420 + roundIdx * 32;
        const len = Math.max(1, Math.hypot(vx, vy));
        balls.push({ x, y, vx: (vx / len) * spd, vy: (vy / len) * spd, r: 12 });
      }

      function buildWave(resetBall = false) {
        const W = api.W, H = api.H;
        const target = FRAMES[roundIdx];
        const picks = shuffled([target, ...shuffled(FRAMES.filter(f => f.id !== target.id)).slice(0, 2)]);
        const cardW = clamp(W * 0.26, 126, 210), cardH = Math.round(cardW * 0.56);
        const cardY = clamp(H * 0.34, 184, 206);
        sceneCards = picks.map((f, i) => ({
          frame: f, right: f.id === target.id,
          x: [0.20, 0.50, 0.80][i] * W, y: cardY, w: cardW, h: cardH,
          wrong: false, shake: 0
        }));

        // 2 rows of breakable popcorn/film bricks right below the 3 scene cards!
        bricks = [];
        const cols = clamp(Math.floor((W - 60) / 86), 5, 9);
        const bw = (W - 64 - (cols - 1) * 8) / cols, bh = 26;
        const startY = cardY + cardH / 2 + 18;
        const bCols = ['#ff9f43', '#ff6b9a', '#4dabf7', '#51cf66', '#ffd43b'];
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < cols; c++) {
            // leave 1-2 openings so skilled bank shots can reach scene cards immediately!
            if (r === 1 && (c === 1 || c === cols - 2)) continue;
            bricks.push({
              x: 32 + c * (bw + 8) + bw / 2, y: startY + r * (bh + 8) + bh / 2,
              w: bw, h: bh, col: bCols[(c + r * 2) % bCols.length], alive: true
            });
          }
        }

        if (resetBall || balls.length === 0) {
          balls = [];
          spawnBall(paddle.x || W * 0.5, paddleY() - 22, (Math.random() < 0.5 ? -1 : 1) * 180, -360);
        }

        api.setProgress(roundIdx, FRAMES.length);
        api.setBanner({ show: false });
        api.askPrompt({ tr: 'Doğru okul sahnesini topla kır! Dinle!', en: target.ses });
      }

      let dragging = false;
      const setX = e => { paddle.tx = clamp(api.pt(e).x, paddle.w / 2 + 8, api.W - paddle.w / 2 - 8); };
      const onDown = e => {
        if (!api.started || api.ended || api.paused || phase !== 'play') return;
        const { x: mx, y: my } = api.pt(e);
        if (cardBox && mx >= cardBox.x && mx <= cardBox.x + cardBox.w && my >= cardBox.y && my <= cardBox.y + cardBox.h) {
          api.replayPrompt(); return;
        }
        dragging = true; api.canvas.setPointerCapture?.(e.pointerId); setX(e);
      };
      const onMove = e => { if (dragging && phase === 'play') setX(e); };
      const onUp = () => { dragging = false; };
      const onKeyDown = e => { keys[e.code] = true; };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      let bgGradH = 0, bgGrad = null;
      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, ctx = api.ctx, py = paddleY();
        if (!paddle.x) paddle.x = W * 0.5;
        if (paddle.wideTimer > 0) paddle.wideTimer = Math.max(0, paddle.wideTimer - dt);
        paddle.w = clamp(W * 0.17, 108, 158) * (paddle.wideTimer > 0 ? 1.4 : 1);
        if (speechTimer > 0) speechTimer = Math.max(0, speechTimer - dt);

        if (running && phase === 'play') {
          let ax = 0;
          if (keys.ArrowLeft || keys.KeyA) ax -= 1;
          if (keys.ArrowRight || keys.KeyD) ax += 1;
          if (ax) { paddle.tx = null; paddle.x += ax * 640 * dt; }
          else if (paddle.tx !== null) paddle.x += clamp((paddle.tx - paddle.x) * 16 * dt, -720 * dt, 720 * dt);
          paddle.x = clamp(paddle.x, paddle.w / 2 + 8, W - paddle.w / 2 - 8);

          // Falling powerup capsules
          for (let i = drops.length - 1; i >= 0; i--) {
            const d = drops[i];
            d.y += 175 * dt;
            if (Math.abs(d.x - paddle.x) < paddle.w / 2 + 16 && Math.abs(d.y - py) < 24) {
              drops.splice(i, 1);
              if (d.kind === 'wide') { paddle.wideTimer = 8; api.cue('star', { rate: 1.4 }); api.showToast('↔️ Geniş Raket!', 'iyi', 1200); }
              else if (d.kind === 'multi') {
                const src = balls[0];
                if (src && balls.length < 3) spawnBall(src.x, src.y, -src.vx, -Math.abs(src.vy));
                api.cue('star', { rate: 1.5 }); api.showToast('⚡ Çift Top!', 'iyi', 1200);
              } else api.grantShield();
              continue;
            }
            if (d.y > H + 20) drops.splice(i, 1);
          }

          // Update bouncing Star Balls!
          let waveWon = false;
          for (let i = balls.length - 1; i >= 0; i--) {
            const b = balls[i];
            b.x += b.vx * dt; b.y += b.vy * dt;

            // Wall bounces
            if (b.x < b.r + 6) { b.x = b.r + 6; b.vx = Math.abs(b.vx); api.cue('tap', { rate: 1.3, gain: 0.35 }); }
            if (b.x > W - b.r - 6) { b.x = W - b.r - 6; b.vx = -Math.abs(b.vx); api.cue('tap', { rate: 1.3, gain: 0.35 }); }
            if (b.y < 118) { b.y = 118; b.vy = Math.abs(b.vy); api.cue('tap', { rate: 1.4, gain: 0.35 }); }

            // Paddle bounce (angled by hit offset for true Arkanoid aiming!)
            if (b.vy > 0 && b.y + b.r >= py - 10 && b.y - b.r <= py + 12 && Math.abs(b.x - paddle.x) <= paddle.w / 2 + b.r) {
              const offset = clamp((b.x - paddle.x) / (paddle.w / 2), -0.92, 0.92);
              const spd = Math.hypot(b.vx, b.vy);
              const ang = -Math.PI / 2 + offset * 1.05;
              b.vx = Math.cos(ang) * spd; b.vy = Math.sin(ang) * spd;
              b.y = py - 11 - b.r;
              api.cue('tap', { rate: 1.05, gain: 0.55 });
              api.particles.spawn(b.x, py - 8, 'sparkle', 5, { color: '#ffd43b', speed: 80 });
            }

            // Popcorn brick collisions
            for (const br of bricks) {
              if (!br.alive) continue;
              if (Math.abs(b.x - br.x) < br.w / 2 + b.r && Math.abs(b.y - br.y) < br.h / 2 + b.r) {
                br.alive = false; totalBricks++;
                const dx = (b.x - br.x) / (br.w / 2), dy = (b.y - br.y) / (br.h / 2);
                if (Math.abs(dx) > Math.abs(dy)) b.vx = -b.vx; else b.vy = -b.vy;
                api.addBonus(1, 'Kırılan Tuğlalar 🍿'); api.addScore(15);
                api.cue('pop', { rate: 1.15 + (totalBricks % 6) * 0.08 });
                api.particles.spawn(br.x, br.y, 'star', 7, { color: br.col, speed: 110 });
                if (Math.random() < 0.22) drops.push({ x: br.x, y: br.y, kind: pick(['wide', 'multi', 'shield']) });
                break;
              }
            }

            // School-Day Scene Card collisions!
            for (const sc of sceneCards) {
              if (sc.shake > 0) sc.shake = Math.max(0, sc.shake - dt);
              if (sc.wrong) continue;
              if (Math.abs(b.x - sc.x) < sc.w / 2 + b.r && Math.abs(b.y - sc.y) < sc.h / 2 + b.r) {
                b.vy = Math.abs(b.vy); // bounce cleanly back down!
                b.y = sc.y + sc.h / 2 + b.r + 2;
                if (sc.right) {
                  waveWon = true;
                  const target = FRAMES[roundIdx];
                  speechText = target.ses; speechTimer = 1.4;
                  api.cue('correct'); api.say(target.ses);
                  api.addScore(60, true);
                  api.particles.spawn(sc.x, sc.y, 'confetti', 22, { speed: 175 });
                  api.particles.spawn(sc.x, sc.y - 16, 'text', 1, { text: '🎬 ' + pick(PRAISE), color: '#ffd43b', size: 22 });
                } else {
                  sc.wrong = true; sc.shake = 0.5;
                  api.addMistake();
                  api.loseLife(FRAMES[roundIdx].ipucu + ' -1 ❤️');
                  api.particles.spawn(sc.x, sc.y, 'sparkle', 10, { color: '#ff6b6b', speed: 130 });
                }
                break;
              }
            }

            // Missed ball at bottom
            if (b.y > H + 20) {
              balls.splice(i, 1);
              if (balls.length === 0 && !waveWon) {
                if (api.loseLife('Top kaçtı! -1 ❤️')) {
                  spawnBall(paddle.x, py - 24, (Math.random() < 0.5 ? -1 : 1) * 180, -360);
                }
              }
            }
          }

          if (waveWon) {
            roundIdx++;
            api.setProgress(roundIdx, FRAMES.length);
            if (roundIdx >= FRAMES.length) {
              phase = 'done';
              api.after(750, () => api.finishGame({ bonusAd: 'Kırılan Tuğlalar 🍿', bonusVal: totalBricks }));
            } else {
              // Keep ball moving downward cleanly & spawn next cinema wave!
              for (const b of balls) { b.y = Math.max(b.y, H * 0.55); b.vy = Math.abs(b.vy); }
              buildWave(false);
            }
          }
        }

        // Draw cinema hall arena (cached gradient)
        if (bgGradH !== H || !bgGrad) {
          bgGradH = H;
          bgGrad = ctx.createLinearGradient(0, 0, 0, H);
          bgGrad.addColorStop(0, '#2a1d35'); bgGrad.addColorStop(0.6, '#43294d'); bgGrad.addColorStop(1, '#1e1226');
        }
        ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
        // subtle film-strip side borders
        ctx.fillStyle = '#180f1e'; ctx.fillRect(0, 0, 8, H); ctx.fillRect(W - 8, 0, 8, H);

        // Draw 3 illustrated School-Day Scene Bricks
        for (const sc of sceneCards) {
          const sx = sc.x + (sc.shake > 0 ? Math.sin(t * 45) * 6 : 0);
          ctx.save();
          if (sc.wrong) ctx.globalAlpha = 0.28;
          rr(ctx, sx - sc.w / 2 - 4, sc.y - sc.h / 2 - 4, sc.w + 8, sc.h + 8, 10);
          ctx.fillStyle = '#ffd43b'; ctx.fill();
          ctx.save(); rr(ctx, sx - sc.w / 2, sc.y - sc.h / 2, sc.w, sc.h, 7); ctx.clip();
          drawCover(ctx, resim(sc.frame.resim), sx - sc.w / 2, sc.y - sc.h / 2, sc.w, sc.h); ctx.restore();
          rr(ctx, sx - sc.w / 2 + 5, sc.y + sc.h / 2 - 24, sc.w - 10, 22, 6);
          ctx.fillStyle = 'rgba(24,14,34,0.86)'; ctx.fill();
          ctx.font = '800 13.5px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(sc.frame.ad, sx, sc.y + sc.h / 2 - 13);
          ctx.restore();
        }

        // Draw popcorn bricks
        for (const br of bricks) {
          if (!br.alive) continue;
          rr(ctx, br.x - br.w / 2, br.y - br.h / 2, br.w, br.h, 8);
          ctx.fillStyle = br.col; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          rr(ctx, br.x - br.w / 2 + 5, br.y - br.h / 2 + 4, br.w - 10, 6, 3); ctx.fill();
        }

        // Falling powerup capsules
        for (const d of drops) {
          ellipse(ctx, d.x, d.y, 18, 18, d.kind === 'wide' ? '#51cf66' : d.kind === 'multi' ? '#ff9f43' : '#3b9ce6', '#fff', 2.4);
          ctx.font = '800 16px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(d.kind === 'wide' ? '↔️' : d.kind === 'multi' ? '⚡' : '🛡️', d.x, d.y + 1);
        }

        // Bouncing Golden Star Balls
        for (const b of balls) {
          ellipse(ctx, b.x, b.y, b.r + 3, b.r + 3, 'rgba(255,212,59,0.28)');
          drawStar(ctx, b.x, b.y, b.r + 1, '#ffe052', '#9c5c00');
        }

        // Cinema Projector Paddle
        ctx.save();
        if (api.shield) drawShieldAura(ctx, paddle.x, py, paddle.w * 0.54, t);
        rr(ctx, paddle.x - paddle.w / 2, py - 9, paddle.w, 18, 9);
        ctx.fillStyle = '#f6c343'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.fillStyle = '#73426d'; rr(ctx, paddle.x - 16, py - 5, 32, 10, 5); ctx.fill();
        ctx.restore();

        // Voice Badge cleanly mounted at top center above the 3 scene cards
        if (phase === 'play') {
          const curF = FRAMES[Math.min(roundIdx, FRAMES.length - 1)];
          cardBox = voiceBadge(ctx, W * 0.5, 82, {
            icon: curF.ikon, t, border: '#d9a45b', subColor: '#73426d',
            fallbackTitle: curF.soru, fallbackSub: curF.alt, maxW: Math.min(W - 24, 410)
          });
        } else cardBox = null;

        if (speechTimer > 0 && speechText) {
          speechBubble(ctx, W * 0.5, H * 0.56, 220, 42, speechText, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', tail: 'none', fontSize: 17 });
        }
      });

      this.onStart = () => { phase = 'play'; buildWave(true); };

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
