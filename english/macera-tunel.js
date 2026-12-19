/* 3. Ara Oyun · ⛏️ Köstebeğin Tanışma Tünelleri (Etap 3 → 4: Tanışma)
   100% NON-STOP DIG DUG / PAC-MAN UNDERGROUND CHASE ARCADE (3 hearts)!
   Zero waiting for locked doors! Carve persistent tunnels, dodge chasing cave beetles, undermine
   heavy boulders to crush pursuing beetles (+50!), collect gems/shields, and tunnel straight into
   the glowing Friend Chamber matching the spoken introduction! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, PRAISE, clamp, dist, pick, shuffled, rr, ellipse, drawMole, drawAvatar, speechBubble, voiceBadge, drawShieldAura } = kit;

  function buildStops() {
    const who = pick(['efe', 'ela']);
    const whoName = who === 'efe' ? 'Efe' : 'Ela';
    const others = ['efe', 'ela', 'zeynep'].filter(k => k !== who);
    return [
      { id: 'sor', kisi: 'efe', ikon: '❓', tr: 'Yeni bir arkadaş gördün, adını sor!',
        soru: 'Yeni bir arkadaş gördün — adını sor!', alt: 'Doğru odaya doğru kaz!',
        evet: 'What is your name?', diger: ['How old are you?', 'Good night!'], ipucu: 'Adın ne? = What is your name?' },
      { id: 'dinle-ad', ikon: '👂', tr: 'Dinle! Konuşan arkadaşın odasını bul.',
        soru: 'Dinle! Konuşan arkadaşın odasını bul!', alt: 'Kimin sesini duydun?',
        ses: 'My name is ' + whoName + '.', avatarMode: true, evet: who, diger: others,
        etiketler: { efe: 'Efe', ela: 'Ela', zeynep: 'Zeynep' }, ipucu: 'Ses ' + whoName + ' diyor!' },
      { id: 'cevap', kisi: 'efe', ikon: '💬', tr: 'Efe soruyor:', ses: 'What is your name?',
        soru: 'Efe sordu: "What is your name?"', alt: 'Adını söyleyen odaya kaz!',
        evet: 'My name is Ela.', diger: ['Good night!', 'How are you?'], ipucu: 'Benim adım Ela = My name is Ela.' },
      { id: 'karsilik', kisi: 'zeynep', ikon: '🤝', tr: 'Zeynep söylüyor:', ses: 'Nice to meet you.', afterTr: 'Karşılık ver!',
        soru: 'Zeynep: "Nice to meet you."', alt: '“Ben de memnun oldum” odasını bul!',
        evet: 'Nice to meet you, too.', diger: ['What is your name?', 'Welcome!'], ipucu: 'Ben de = Nice to meet you, too.' }
    ];
  }
  const CHEST_WORDS = ['What is your name?', 'My name is Efe.', 'My name is Ela.', 'Nice to meet you.', 'Nice to meet you, too.'];

  bolumler[2] = {
    id: 'tunel',
    ad: 'Köstebeğin Tanışma Tünelleri',
    simge: '⛏️',
    renk: '#854b2c',
    aciklama: 'Hiç durmadan yeraltında tünel kaz! Peşindeki böceklerden kaç, altlarını kazıp kaya düşürerek böcekleri ez (+50) ve doğru tanışma odasına ulaş!',
    son: 'Efsane madenci! Böcekleri atlatıp bütün tanışma odalarını tek seferde birleştirdin!',
    baslat(api) {
      const STOPS = buildStops();
      let stopIdx = 0;
      let state = 'idle'; // idle | play | done
      let mole = { x: 0, y: 0, angle: -Math.PI / 2, tx: null, ty: null, digging: false, turbo: 0 };
      let rooms = [], gems = [], powerups = [], boulders = [], beetles = [], trail = [];
      let totalGems = 0, crushedCount = 0, keys = {}, cardBox = null, speechText = '', speechTimer = 0;

      api.setProgress(0, STOPS.length);

      function spawnWave() {
        const W = api.W, H = api.H;
        const r = STOPS[stopIdx];
        // Place 3 glowing chambers far from mole across the mine!
        const spots = stopIdx % 2 === 0
          ? [[0.18, 0.30], [0.50, 0.31], [0.82, 0.30]]
          : [[0.18, 0.78], [0.82, 0.78], [0.50, 0.31]];
        rooms = shuffled([r.evet, ...r.diger]).map((val, i) => ({
          fx: spots[i][0], fy: spots[i][1], val, right: val === r.evet, wrong: false,
          label: r.avatarMode ? r.etiketler[val] : val
        }));
        // Scatter shiny gems + 1 speaking chest + 1 shield/turbo powerup
        const gemPts = shuffled([
          [0.24, 0.48], [0.76, 0.48], [0.34, 0.68], [0.66, 0.68],
          [0.50, 0.52], [0.16, 0.60], [0.84, 0.60], [0.50, 0.84]
        ]).slice(0, 6);
        const cols = ['#c77dff', '#ffd43b', '#48cae4', '#ff85b3', '#51cf66'];
        gems = gemPts.map(([fx, fy], i) => ({ fx, fy, col: cols[i % cols.length], got: false }));
        powerups = [
          { fx: stopIdx % 2 ? 0.30 : 0.70, fy: 0.56, kind: stopIdx % 2 ? 'shield' : 'word', word: pick(CHEST_WORDS), got: false }
        ];
        // Dig-Dug boulders: dig directly under them to drop and crush chasing beetles!
        boulders = [
          { x: W * 0.34, y: H * 0.44, r: 22, state: 'still', timer: 0, vy: 0 },
          { x: W * 0.66, y: H * 0.44, r: 22, state: 'still', timer: 0, vy: 0 }
        ];
        // Chasing beetles respawn away from mole
        const bCount = Math.min(3, 2 + Math.floor(stopIdx / 2));
        beetles = [];
        for (let i = 0; i < bCount; i++) {
          const bx = i === 0 ? W * 0.14 : i === 1 ? W * 0.86 : W * 0.5;
          const by = i === 2 ? H * 0.38 : H * 0.62;
          beetles.push({ x: bx, y: by, vx: 0, vy: 0, stun: 0.75, spd: 112 + stopIdx * 15 + i * 13 });
        }

        api.setProgress(stopIdx, STOPS.length);
        api.setBanner({ show: false });
        api.askPrompt({ tr: r.tr, en: r.ses, afterTr: r.afterTr });
      }

      function initMine() {
        state = 'play';
        mole.x = api.W * 0.5; mole.y = api.H * 0.84;
        trail = [{ x: mole.x, y: mole.y }];
        spawnWave();
      }

      function hitRoom(rm) {
        const r = STOPS[stopIdx];
        if (!rm.right) {
          rm.wrong = true;
          api.addMistake();
          api.loseLife(r.ipucu + ' -1 ❤️');
          api.particles.spawn(rm.fx * api.W, rm.fy * api.H, 'dirt', 10, { color: '#ff8a8a', speed: 120 });
          return;
        }
        const spoken = r.avatarMode ? r.ses : r.evet;
        speechText = spoken; speechTimer = 1.4;
        mole.turbo = 1.4;
        api.cue('correct'); api.say(spoken);
        api.addScore(60, true);
        const rx = rm.fx * api.W, ry = rm.fy * api.H;
        api.particles.spawn(rx, ry, 'star', 18, { speed: 165, lift: 55 });
        api.particles.spawn(rx, ry - 24, 'text', 1, { text: pick(PRAISE), color: '#ffd43b', size: 22 });

        stopIdx++;
        api.setProgress(stopIdx, STOPS.length);
        if (stopIdx >= STOPS.length) {
          state = 'done';
          api.after(700, () => api.finishGame({ bonusAd: 'Kristal & Ezme 💎', bonusVal: totalGems + crushedCount }));
        } else {
          // Non-stop transition straight into next wave's glowing chambers!
          spawnWave();
        }
      }

      let dragging = false;
      function setTarget(e) {
        const p = api.pt(e);
        mole.tx = clamp(p.x, 32, api.W - 32);
        mole.ty = clamp(p.y, 128, api.H - 32);
      }
      const onDown = e => {
        if (!api.started || api.ended || api.paused || state !== 'play') return;
        const { x: mx, y: my } = api.pt(e);
        if (cardBox && mx >= cardBox.x && mx <= cardBox.x + cardBox.w && my >= cardBox.y && my <= cardBox.y + cardBox.h) {
          api.replayPrompt(); return;
        }
        dragging = true; api.canvas.setPointerCapture?.(e.pointerId); setTarget(e);
      };
      const onMove = e => { if (dragging && state === 'play') setTarget(e); };
      const onUp = () => { dragging = false; };
      const onKeyDown = e => { keys[e.code] = true; };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      let soilGradH = 0, soilGrad = null;
      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, ctx = api.ctx;
        if (!mole.x) { mole.x = W * 0.5; mole.y = H * 0.84; }
        if (mole.turbo > 0) mole.turbo = Math.max(0, mole.turbo - dt);
        if (speechTimer > 0) speechTimer = Math.max(0, speechTimer - dt);

        mole.digging = false;
        if (running && state === 'play') {
          let vx = 0, vy = 0;
          if (keys.ArrowLeft || keys.KeyA) vx -= 1;
          if (keys.ArrowRight || keys.KeyD) vx += 1;
          if (keys.ArrowUp || keys.KeyW) vy -= 1;
          if (keys.ArrowDown || keys.KeyS) vy += 1;
          const spd = mole.turbo > 0 ? 380 : 300;
          if (vx || vy) {
            mole.tx = null; mole.ty = null;
            const len = Math.hypot(vx, vy); vx = (vx / len) * spd; vy = (vy / len) * spd;
          } else if (mole.tx !== null) {
            const dx = mole.tx - mole.x, dy = mole.ty - mole.y, d = Math.hypot(dx, dy);
            if (d > 8) { vx = (dx / d) * Math.min(spd, d * 5.8); vy = (dy / d) * Math.min(spd, d * 5.8); }
            else { mole.tx = null; mole.ty = null; }
          }

          if (Math.hypot(vx, vy) > 12) {
            mole.digging = true; mole.angle = Math.atan2(vy, vx);
            mole.x = clamp(mole.x + vx * dt, 32, W - 32);
            mole.y = clamp(mole.y + vy * dt, 128, H - 32);
            const last = trail[trail.length - 1];
            if (!last || dist(last.x, last.y, mole.x, mole.y) > 20) {
              trail.push({ x: mole.x, y: mole.y });
              if (trail.length > 160) trail.shift();
              api.particles.spawn(mole.x, mole.y, 'dirt', 2, { color: '#9c6640', speed: 65, lift: 20, size: 5 });
            }
          }

          // Dig-Dug Boulders: undermine them to trigger drop & crush chasing beetles!
          for (let i = boulders.length - 1; i >= 0; i--) {
            const b = boulders[i];
            if (b.state === 'still') {
              // Trigger shake if mole digs right below boulder
              if (Math.abs(mole.x - b.x) < 34 && mole.y > b.y + 18 && mole.y < b.y + 62) {
                b.state = 'shake'; b.timer = 0.72;
                api.cue('tap', { rate: 0.7, gain: 0.5 });
              }
            } else if (b.state === 'shake') {
              b.timer -= dt;
              if (b.timer <= 0) { b.state = 'fall'; b.vy = 160; }
            } else if (b.state === 'fall') {
              b.vy += 680 * dt;
              b.y += b.vy * dt;
              // Crush beetles!
              for (let j = beetles.length - 1; j >= 0; j--) {
                const bt = beetles[j];
                if (dist(b.x, b.y, bt.x, bt.y) < b.r + 22) {
                  beetles.splice(j, 1); crushedCount++;
                  api.addScore(50, true); api.addBonus(1, 'Kristal & Ezme 💎');
                  api.cue('star', { rate: 1.5 });
                  api.particles.spawn(bt.x, bt.y, 'star', 14, { color: '#ffd43b', speed: 150 });
                  api.particles.spawn(bt.x, bt.y - 18, 'text', 1, { text: '💥 EZME! +50', color: '#ffd43b', size: 19 });
                }
              }
              if (dist(b.x, b.y, mole.x, mole.y) < b.r + 18) {
                api.loseLife('Kayadan kaç! -1 ❤️');
                boulders.splice(i, 1); continue;
              }
              if (b.y > H - 24) {
                api.particles.spawn(b.x, H - 24, 'dirt', 12, { color: '#868e96', speed: 120 });
                boulders.splice(i, 1);
              }
            }
          }

          // Chasing cave beetles (Pac-Man / Dig-Dug AI!)
          for (const bt of beetles) {
            if (bt.stun > 0) { bt.stun -= dt; continue; }
            const dx = mole.x - bt.x, dy = mole.y - bt.y, d = Math.max(1, Math.hypot(dx, dy));
            bt.vx = (dx / d) * bt.spd; bt.vy = (dy / d) * bt.spd;
            bt.x = clamp(bt.x + bt.vx * dt, 28, W - 28);
            bt.y = clamp(bt.y + bt.vy * dt, 134, H - 28);
            if (dist(mole.x, mole.y, bt.x, bt.y) < 32) {
              if (api.loseLife('Böcek yakaladı! -1 ❤️')) {
                bt.stun = 1.6;
                const ang = Math.atan2(bt.y - mole.y, bt.x - mole.x);
                bt.x = clamp(bt.x + Math.cos(ang) * 70, 30, W - 30);
                bt.y = clamp(bt.y + Math.sin(ang) * 70, 140, H - 30);
                api.particles.spawn(bt.x, bt.y, 'sparkle', 9, { color: '#ff85b3', speed: 110 });
              }
            }
          }

          // Collect gems & powerups
          for (const g of gems) {
            if (g.got) continue;
            const gx = g.fx * W, gy = g.fy * H;
            if (dist(mole.x, mole.y, gx, gy) < 38) {
              g.got = true; totalGems++;
              api.addBonus(1, 'Kristal & Ezme 💎'); api.addScore(15);
              api.cue('star', { rate: 1.05 + (totalGems % 6) * 0.08 });
              api.particles.spawn(gx, gy, 'star', 8, { color: g.col, speed: 100 });
            }
          }
          for (const pw of powerups) {
            if (pw.got) continue;
            const px = pw.fx * W, py = pw.fy * H;
            if (dist(mole.x, mole.y, px, py) < 40) {
              pw.got = true;
              if (pw.kind === 'shield') { api.grantShield(); api.addScore(20); }
              else {
                api.addScore(25); api.cue('pop', { rate: 1.3 }); api.say(pw.word);
                speechText = pw.word; speechTimer = 1.1;
                api.particles.spawn(px, py, 'star', 10, { color: '#ffd43b', speed: 115 });
              }
            }
          }

          // Check glowing Friend Chambers — always open & non-stop!
          for (const rm of rooms) {
            if (rm.wrong) continue;
            if (dist(mole.x, mole.y, rm.fx * W, rm.fy * H) < 46) { hitRoom(rm); break; }
          }
        }

        // Draw underground soil & persistent tunnels (cached gradient)
        if (soilGradH !== H || !soilGrad) {
          soilGradH = H;
          soilGrad = ctx.createLinearGradient(0, 0, 0, H);
          soilGrad.addColorStop(0, '#5a341d'); soilGrad.addColorStop(0.3, '#6e4024'); soilGrad.addColorStop(1, '#4c2915');
        }
        ctx.fillStyle = soilGrad; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#4e9b4a'; ctx.fillRect(0, 0, W, 16);

        if (trail.length > 0) {
          ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.beginPath();
          for (let i = 0; i < trail.length; i++) {
            const p = trail[i];
            if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = '#3b1e0e'; ctx.lineWidth = 58; ctx.stroke();
          ctx.strokeStyle = '#c98e55'; ctx.lineWidth = 48; ctx.stroke();
          ctx.strokeStyle = '#dfaa72'; ctx.lineWidth = 30; ctx.stroke();
          ctx.restore();
        }

        // Draw 3 always-open glowing Friend Chambers
        const rNow = STOPS[Math.min(stopIdx, STOPS.length - 1)];
        const signW = clamp(W * 0.26, 128, 225);
        for (const rm of rooms) {
          const rx = rm.fx * W, ry = rm.fy * H;
          ctx.save();
          if (rm.wrong) ctx.globalAlpha = 0.28;
          const pulse = 36 + Math.sin(t * 5) * 3;
          ellipse(ctx, rx, ry, pulse, pulse, 'rgba(255,212,59,0.22)');
          ellipse(ctx, rx, ry, 30, 30, rm.wrong ? '#5c312b' : '#945d34', '#ffd43b', 3);
          if (rNow.avatarMode) drawAvatar(ctx, rm.val, rx, ry, 23, '#ffd43b');
          else {
            ctx.font = '800 22px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🚪', rx, ry + 1);
          }
          speechBubble(ctx, rx, ry + 38, signW, 38, rm.label, { bg: '#fff8e6', border: '#4a2b1b', color: '#2d1c10', tail: 'none', fontSize: 17, r: 12 });
          ctx.restore();
        }

        // Draw Dig-Dug Boulders
        for (const b of boulders) {
          const sx = b.x + (b.state === 'shake' ? Math.sin(t * 48) * 5 : 0);
          ellipse(ctx, sx, b.y + 4, b.r, b.r * 0.85, 'rgba(0,0,0,0.28)');
          ellipse(ctx, sx, b.y, b.r, b.r * 0.85, b.state === 'shake' ? '#ff9f43' : '#868e96', '#2e3338', 2.6);
          if (b.state === 'shake') {
            ctx.font = '800 16px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('⚠️', sx, b.y - 24);
          }
        }

        for (const g of gems) {
          if (g.got) continue;
          const gx = g.fx * W, gy = g.fy * H + Math.sin(t * 4 + g.fx * 12) * 3;
          ctx.save(); ctx.translate(gx, gy);
          ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(11, -3); ctx.lineTo(7, 13); ctx.lineTo(-7, 13); ctx.lineTo(-11, -3); ctx.closePath();
          ctx.fillStyle = g.col; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        }
        for (const pw of powerups) {
          if (pw.got) continue;
          const px = pw.fx * W, py = pw.fy * H + Math.sin(t * 3.5) * 4;
          ellipse(ctx, px, py, 20, 20, pw.kind === 'shield' ? '#3b9ce6' : '#d48b28', '#fff', 2.4);
          ctx.font = '800 17px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(pw.kind === 'shield' ? '🛡️' : '🔊', px, py + 1);
        }

        // Chasing beetles
        for (const bt of beetles) {
          ctx.save(); ctx.translate(bt.x, bt.y);
          if (bt.stun > 0) ctx.globalAlpha = 0.55;
          ctx.rotate(Math.atan2(bt.vy || 0, bt.vx || 1));
          ellipse(ctx, 0, 0, 16, 12, '#e0316b', '#4d1527', 2.2);
          ellipse(ctx, 13, 0, 7, 7, '#2b0d17'); ellipse(ctx, 15, -2, 2.2, 2.2, '#fff');
          ctx.restore();
        }

        // Headlamp vignette (skip full-screen radial gradient on low-power TV GPU)
        if (!api.lowPower) {
          ctx.save();
          const veil = ctx.createRadialGradient(mole.x, mole.y, 75, mole.x, mole.y, clamp(W * 0.50, 230, 400));
          veil.addColorStop(0, 'rgba(18,9,4,0)');
          veil.addColorStop(0.7, 'rgba(18,9,4,0.18)');
          veil.addColorStop(1, 'rgba(18,9,4,0.46)');
          ctx.fillStyle = veil; ctx.fillRect(0, 0, W, H);
          ctx.restore();
        }

        // Mole
        const sc = clamp(W / 660, 0.88, 1.18);
        ctx.save();
        if (api.invuln && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        if (api.shield) drawShieldAura(ctx, mole.x, mole.y, 38 * sc, t);
        if (mole.turbo > 0) ellipse(ctx, mole.x, mole.y, 38, 38, 'rgba(128,255,234,0.3)');
        drawMole(ctx, mole.x, mole.y, sc, { t, angle: mole.angle, dig: mole.digging });
        ctx.restore();

        if (state === 'play') {
          cardBox = voiceBadge(ctx, W * 0.5, 90, {
            avatar: rNow.kisi || '', icon: rNow.ikon, t,
            border: '#d99126', subColor: '#854b2c',
            fallbackTitle: rNow.soru, fallbackSub: rNow.alt, maxW: Math.min(W - 24, 430)
          });
        } else cardBox = null;

        if (speechTimer > 0 && speechText) {
          speechBubble(ctx, mole.x, mole.y - 50 * sc, 200, 40, speechText, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', fontSize: 16 });
        }
      });

      this.onStart = () => initMine();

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
