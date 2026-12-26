/* 6. Ara Oyun · 🧺 Tarçın’ın Piknik Sofrası (Etap 6 → 7: Nezaket)
   100% NON-STOP PARACHUTE CATCHER ARCADE (Kaboom style, 3 hearts)!
   Zero bottom buttons, zero quiz pauses! Dash across the windy meadow catching vector cookies,
   cupcakes & mugs while dodging bees and pinecones — every 6 treats, 3 giant Polite Parachutes
   drift down through the sky so you catch the right polite phrase right in Tarçın's basket! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, RENKLER, PRAISE, clamp, pick, shuffled, ellipse, rr, drawSky, drawFox, drawAvatar, speechBubble, voiceBadge,
    drawCookie, drawCupcake, drawCup, drawBee, drawPinecone, drawShieldAura, fitFont } = kit;

  const POOL = [
    { id: 'iste', kisi: 'ela', simge: '🍪', tr: 'Ela’dan nazikçe kurabiye iste! Doğru paraşütü yakala.',
      soru: 'Ela’dan nazikçe kurabiye iste!', alt: 'Doğru paraşütü sepete yakala!',
      evet: 'Please.', diger: ['Sorry.', 'Goodbye!'], ipucu: 'Lütfen = Please.' },
    { id: 'al', kisi: 'ela', simge: '☕', tr: 'İkram için teşekkür et! Doğru paraşütü yakala.',
      soru: 'Ela sana sıcak içecek ikram etti!', alt: 'Teşekkür paraşütünü yakala!',
      evet: 'Thank you!', diger: ['Sorry.', 'Excuse me.'], ipucu: 'Teşekkür ederim = Thank you!' },
    { id: 'ver', kisi: 'efe', simge: '🧁', tr: 'Efe söylüyor:', ses: 'Thank you!', afterTr: 'Karşılık paraşütünü yakala!',
      soru: 'Efe: "Thank you!"', alt: 'Rica ederim paraşütünü yakala!',
      evet: 'You’re welcome!', diger: ['Please.', 'Excuse me.'], ipucu: 'Rica ederim = You’re welcome!' },
    { id: 'dok', kisi: 'zeynep', simge: '💧', tr: 'Eyvah, içecek döküldü! Özür paraşütünü yakala.',
      soru: 'Eyvah! İçecek yere döküldü!', alt: 'Özür paraşütünü yakala!',
      evet: 'I am sorry.', diger: ['Please.', 'Thank you!'], ipucu: 'Özür dilerim = I am sorry.' },
    { id: 'dikkat', kisi: 'zeynep', simge: '🙋', tr: 'Zeynep’in dikkatini çek, affedersiniz paraşütünü yakala!',
      soru: 'Zeynep’in dikkatini nazikçe çek!', alt: 'Affedersiniz paraşütünü yakala!',
      evet: 'Excuse me.', diger: ['Thank you!', 'Good night!'], ipucu: 'Affedersiniz = Excuse me.' }
  ];
  const POLITE_WORDS = ['Please.', 'Thank you!', 'Thanks!', 'You’re welcome!', 'Sorry.', 'Excuse me.'];

  bolumler[5] = {
    id: 'piknik',
    ad: 'Tarçın’ın Piknik Sofrası',
    simge: '🧺',
    renk: '#9c5228',
    aciklama: 'Hiç durmadan rüzgârda uçuşan kurabiye ve pastaları sepete yakala! Arı ve kozalaklardan kaç, gökyüzünden inen doğru nezaket paraşütünü havada kap!',
    son: 'Süper piknik şefi! Hiç durmadan bütün ikramları ve nezaket paraşütlerini topladın!',
    baslat(api) {
      const STOPS = shuffled(POOL).slice(0, 4);
      let stopIdx = 0;
      let phase = 'idle'; // idle | catch | chute | done
      let foxX = 0, foxDir = 1, targetX = null;
      let treats = [], chutes = [], streak = 0;
      let spawnTimer = 0, waveCaught = 0;
      const NEED_CATCH = 6;
      let totalTreats = 0, keys = {}, cheerBubble = '', cheerTimer = 0, heartDropped = false, cardBox = null;

      api.setProgress(0, STOPS.length);

      function resumeCatch() {
        phase = 'catch';
        waveCaught = 0; chutes = []; spawnTimer = 0.15;
        api.setProgress(stopIdx, STOPS.length);
        api.setBanner({ text: '🧺 0/' + NEED_CATCH + ' · Arı ve kozalaktan kaç!', show: true });
      }

      function dropPoliteChutes() {
        phase = 'chute';
        treats = [];
        const r = STOPS[stopIdx];
        api.cue('island', { gain: 0.7 });
        api.setBanner({ show: false });
        api.askPrompt({ tr: r.tr, en: r.ses, afterTr: r.afterTr });
        const opts = shuffled([r.evet, ...r.diger]);
        chutes = opts.map((text, i) => ({
          text, right: text === r.evet,
          fx: [0.20, 0.50, 0.80][i], y: 155 + (i % 2) * 18,
          vy: 74 + stopIdx * 8, col: RENKLER[i % RENKLER.length],
          sway: i * 1.9, hit: false
        }));
      }

      let dragging = false;
      const setX = e => { targetX = clamp(api.pt(e).x, 56, api.W - 56); };
      const onDown = e => {
        if (!api.started || api.ended || api.paused || (phase !== 'catch' && phase !== 'chute')) return;
        if (phase === 'chute' && cardBox) {
          const { x: mx, y: my } = api.pt(e);
          if (mx >= cardBox.x && mx <= cardBox.x + cardBox.w && my >= cardBox.y && my <= cardBox.y + cardBox.h) {
            api.replayPrompt(); return;
          }
        }
        dragging = true; api.canvas.setPointerCapture?.(e.pointerId); setX(e);
      };
      const onMove = e => { if (dragging && (phase === 'catch' || phase === 'chute')) setX(e); };
      const onUp = () => { dragging = false; };
      const onKeyDown = e => { keys[e.code] = true; };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, ctx = api.ctx, gy = Math.round(H * 0.82);
        if (!foxX) foxX = W * 0.5;
        if (cheerTimer > 0) cheerTimer = Math.max(0, cheerTimer - dt);
        const wind = Math.sin(t * 0.9) * (26 + stopIdx * 14);

        if (running && (phase === 'catch' || phase === 'chute')) {
          const spd = 590;
          let dx = 0;
          if (keys.ArrowLeft || keys.KeyA) { dx = -spd * dt; targetX = null; }
          else if (keys.ArrowRight || keys.KeyD) { dx = spd * dt; targetX = null; }
          else if (targetX !== null) dx = clamp((targetX - foxX) * 13 * dt, -spd * dt, spd * dt);
          if (Math.abs(dx) > 0.5) foxDir = dx > 0 ? 1 : -1;
          foxX = clamp(foxX + dx, 56, W - 56);

          const bx = foxX + foxDir * 24, by = gy - 24;

          if (phase === 'catch') {
            spawnTimer -= dt;
            if (spawnTimer <= 0) {
              spawnTimer = Math.max(0.28, 0.46 - stopIdx * 0.05);
              const roll = Math.random();
              let item;
              if (!heartDropped && stopIdx >= 2 && api.lives < 3 && roll < 0.08) { heartDropped = true; item = { shape: 'heart', kind: 'heart', vy: 170 }; }
              else if (roll < 0.14) item = { shape: 'shield', kind: 'shield', vy: 180 };
              else if (roll < 0.32) item = { shape: 'bee', kind: 'hazard', vy: 205 + stopIdx * 20 };
              else if (roll < 0.46) item = { shape: 'pinecone', kind: 'hazard', vy: 245 + stopIdx * 22 };
              else if (roll < 0.56) item = { shape: 'cupcake', kind: 'mega', vy: 225, pts: 30 };
              else if (roll < 0.66) item = { shape: 'word', kind: 'word', word: pick(POLITE_WORDS), vy: 180, pts: 25 };
              else item = { shape: pick(['cookie', 'cup']), kind: 'treat', vy: 185 + stopIdx * 18 + Math.random() * 55, pts: 10 };
              const randX = clamp(70 + Math.random() * (W - 140), 60, W - 60);
              const dropX = item.kind === 'hazard' && Math.random() < 0.42 ? clamp(foxX + (Math.random() - 0.5) * 260, 60, W - 60) : randX;
              treats.push({ ...item, x: dropX, y: 112, sway: Math.random() * 6 });
            }

            for (let i = treats.length - 1; i >= 0; i--) {
              const tr = treats[i];
              tr.y += tr.vy * dt;
              tr.x = clamp(tr.x + wind * dt, 36, W - 36);
              if (api.magnet && tr.kind !== 'hazard' && Math.hypot(tr.x - bx, tr.y - by) < 220) {
                tr.x += (bx - tr.x) * Math.min(1, dt * 8);
              }
              const tx = tr.x + Math.sin(t * 3.4 + tr.sway) * 16;
              if (Math.hypot(tx - bx, tr.y - by) < 50 || Math.hypot(tx - foxX, tr.y - by) < 44) {
                treats.splice(i, 1);
                if (tr.kind === 'hazard') {
                  streak = 0;
                  api.loseLife(tr.shape === 'bee' ? 'Arı! -1 ❤️' : 'Kozalak! -1 ❤️');
                  api.particles.spawn(tx, by, 'sparkle', 9, { color: '#ff6b6b', speed: 125 });
                  continue;
                }
                if (tr.kind === 'heart') { api.gainLife(); api.addScore(25); continue; }
                if (tr.kind === 'shield') { api.grantShield(); api.addScore(20); continue; }
                waveCaught++; totalTreats++; streak++;
                if (streak === 5 && !api.magnet) { streak = 0; api.grantMagnet(5); }
                api.addBonus(1, 'Yakalanan İkramlar 🍪'); api.addScore(tr.pts || 10);
                api.cue('star', { rate: 1.0 + (waveCaught % 6) * 0.09 });
                if (tr.word) api.say(tr.word);
                api.particles.spawn(tx, by, 'star', tr.kind === 'mega' ? 14 : 8, { color: '#ffd43b', speed: 110 });
                api.setBanner({ text: '🧺 ' + waveCaught + '/' + NEED_CATCH + ' · Arı ve kozalaktan kaç!', show: true });
                if (waveCaught >= NEED_CATCH) { dropPoliteChutes(); break; }
              } else if (tr.y > H + 20) treats.splice(i, 1);
            }
          }

          // NON-STOP DRIFTING POLITE PARACHUTES!
          if (phase === 'chute') {
            const r = STOPS[stopIdx];
            let allPast = true;
            for (const ch of chutes) {
              if (ch.hit) continue;
              ch.y += ch.vy * dt;
              const cx = ch.fx * W + Math.sin(t * 2.2 + ch.sway) * 18;
              if (ch.y < H + 30) allPast = false;
              if (Math.abs(cx - foxX) < 68 && Math.abs(ch.y - (gy - 30)) < 46) {
                ch.hit = true;
                if (ch.right) {
                  cheerBubble = ch.text; cheerTimer = 1.4;
                  api.cue('correct'); api.say(ch.text);
                  api.addScore(60, true);
                  api.grantMagnet(4);
                  api.particles.spawn(cx, gy - 40, 'star', 18, { speed: 165, lift: 65 });
                  api.particles.spawn(cx, gy - 72, 'text', 1, { text: pick(PRAISE), color: '#208a4c', size: 22 });
                  stopIdx++;
                  api.setProgress(stopIdx, STOPS.length);
                  if (stopIdx >= STOPS.length) {
                    phase = 'done';
                    api.after(700, () => api.finishGame({ bonusAd: 'Yakalanan İkramlar 🍪', bonusVal: totalTreats }));
                  } else resumeCatch();
                  break;
                } else {
                  api.addMistake();
                  api.loseLife(r.ipucu + ' -1 ❤️');
                  api.particles.spawn(cx, gy - 30, 'sparkle', 10, { color: '#ff6b6b', speed: 120 });
                }
              }
            }
            if (phase === 'chute' && allPast) {
              // Missed right parachute -> float a fresh drop smoothly!
              dropPoliteChutes();
            }
          }
        }

        // Draw meadow + wind streaks
        drawSky(ctx, W, H, 'gunduz', t);
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.38)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const wx = ((i * 190 + t * wind * 2.5) % (W + 140) + (W + 140)) % (W + 140) - 70;
          const wy = 140 + i * 56;
          ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.sign(wind || 1) * 32, wy + 2); ctx.stroke();
        }
        ctx.restore();

        ctx.fillStyle = '#8ad16e';
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.quadraticCurveTo(W * 0.25, gy - 70, W * 0.55, gy - 32);
        ctx.quadraticCurveTo(W * 0.82, gy - 68, W, gy - 20); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#68ba54'; ctx.fillRect(0, gy - 12, W, H - gy + 12);

        const bw = clamp(W * 0.56, 220, 420), bx0 = W * 0.5 - bw / 2;
        ctx.save();
        ctx.beginPath(); ctx.moveTo(bx0 + 20, gy - 6); ctx.lineTo(bx0 + bw - 20, gy - 6); ctx.lineTo(bx0 + bw + 18, H - 6); ctx.lineTo(bx0 - 18, H - 6); ctx.closePath();
        ctx.fillStyle = '#fff5ee'; ctx.fill(); ctx.clip(); ctx.fillStyle = '#e85d5d';
        const tile = Math.max(32, Math.round(bw / 11));
        for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) if ((r + c) % 2 === 0) ctx.fillRect(bx0 - 20 + c * tile, gy - 8 + r * tile, tile, tile);
        ctx.restore();

        // Draw falling treats
        for (const tr of treats) {
          const tx = tr.x + Math.sin(t * 3.4 + tr.sway) * 16;
          ctx.save();
          if (tr.kind !== 'hazard') {
            ctx.strokeStyle = 'rgba(90,60,30,0.55)'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(tx - 16, tr.y - 24); ctx.lineTo(tx - 4, tr.y - 6); ctx.moveTo(tx + 16, tr.y - 24); ctx.lineTo(tx + 4, tr.y - 6); ctx.stroke();
            ctx.beginPath(); ctx.arc(tx, tr.y - 24, 18, Math.PI, 0); ctx.closePath();
            ctx.fillStyle = tr.kind === 'mega' ? '#ff6b9a' : tr.kind === 'word' || tr.kind === 'shield' ? '#4dabf7' : '#ff9f43';
            ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          }
          if (tr.shape === 'cookie') drawCookie(ctx, tx, tr.y);
          else if (tr.shape === 'cupcake') drawCupcake(ctx, tx, tr.y);
          else if (tr.shape === 'cup') drawCup(ctx, tx, tr.y);
          else if (tr.shape === 'bee') drawBee(ctx, tx, tr.y, t, wind >= 0 ? 1 : -1);
          else if (tr.shape === 'pinecone') drawPinecone(ctx, tx, tr.y, t * 2 + tr.sway);
          else if (tr.shape === 'word' || tr.shape === 'shield') {
            ellipse(ctx, tx, tr.y, 17, 17, '#3b9ce6', '#fff', 2.2);
            ctx.font = '800 15px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(tr.shape === 'word' ? '🔊' : '🛡️', tx, tr.y + 1);
          } else { ctx.font = '24px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💖', tx, tr.y); }
          ctx.restore();
        }

        // Draw drifting Polite Parachutes + voiceBadge!
        if (phase === 'chute') {
          const rNow = STOPS[Math.min(stopIdx, STOPS.length - 1)];
          const pw = clamp(W * 0.28, 126, 220);
          for (const ch of chutes) {
            if (ch.hit) continue;
            const cx = ch.fx * W + Math.sin(t * 2.2 + ch.sway) * 18;
            ctx.save();
            // big colorful parachute canopy
            ctx.strokeStyle = 'rgba(70,40,15,0.55)'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(cx - 28, ch.y - 34); ctx.lineTo(cx - 10, ch.y - 12); ctx.moveTo(cx + 28, ch.y - 34); ctx.lineTo(cx + 10, ch.y - 12); ctx.stroke();
            ctx.beginPath(); ctx.arc(cx, ch.y - 34, 30, Math.PI, 0); ctx.closePath();
            ctx.fillStyle = ch.col; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.stroke();
            rr(ctx, cx - pw / 2, ch.y - 21, pw, 44, 22);
            ctx.fillStyle = '#fffdf4'; ctx.fill(); ctx.strokeStyle = ch.col; ctx.lineWidth = 3; ctx.stroke();
            const fs = fitFont(ctx, ch.text, pw - 18, 18, 12, 1);
            ctx.font = '800 ' + fs + 'px ' + FONT;
            ctx.fillStyle = '#1b3b3d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(ch.text, cx, ch.y + 2);
            ctx.restore();
          }
          cardBox = voiceBadge(ctx, W * 0.5, 92, {
            avatar: rNow.kisi, icon: rNow.simge, t,
            tail: 'down', border: '#c46a2c', subColor: '#9c5228',
            fallbackTitle: rNow.soru, fallbackSub: rNow.alt, maxW: Math.min(W - 24, 420)
          });
        } else cardBox = null;

        // Tarçın with basket
        const sc = clamp(W / 640, 0.9, 1.18);
        ctx.save();
        if (api.invuln && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        if (api.shield) drawShieldAura(ctx, foxX + 4, gy - 26 * sc, 44 * sc, t);
        drawFox(ctx, foxX, gy + 4, sc, { t, dir: foxDir, poz: cheerTimer > 0 ? 'mutlu' : 'kos', faz: t * 12, sepet: true });
        ctx.restore();

        if (cheerTimer > 0 && cheerBubble) {
          speechBubble(ctx, foxX + 24, gy - 104 * sc, 185, 42, cheerBubble, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', fontSize: 17 });
        }
      });

      this.onStart = () => resumeCatch();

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
