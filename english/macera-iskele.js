/* 2. Ara Oyun · 🦦 Su Samurunun Veda İskelesi (Etap 2 → 3: Vedalaşma)
   100% NON-STOP RIVER-RACING ARCADE (River Raid style, 3 hearts, LEFT/RIGHT steering)!
   Zero stops! Dodge logs, rocks & whirlpools, grab stars, shields, magnets & rapids, and blast
   straight THROUGH the approaching 3-lane Farewell Bridge Arches for turbo boosts! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, PRAISE, clamp, dist, pick, shuffled, rr, ellipse, drawStar, drawOtterBoat, speechBubble, voiceBadge, drawShieldAura } = kit;

  const POOL = [
    { id: 'yarin', kisi: 'ela', ikon: '📅', tr: 'Yarın görüşürüz kemerinden geç!',
      soru: 'Yarın okulda yine görüşeceksiniz!', alt: 'Doğru veda kemerinden geç!',
      evet: 'See you tomorrow!', diger: ['Good morning!', 'Welcome!'], ipucu: 'Yarın görüşürüz = See you tomorrow!' },
    { id: 'veda', kisi: 'efe', ikon: '👋', tr: 'Efe eve gidiyor, hoşça kal de!',
      soru: 'Efe eve gidiyor — hoşça kal de!', alt: 'Doğru veda kemerinden geç!',
      evet: 'Goodbye!', diger: ['Hello!', 'Welcome!'], ipucu: 'Hoşça kal = Goodbye!' },
    { id: 'iyi-gun', kisi: 'efe', ikon: '☀️', tr: 'Efe’ye iyi günler dile!',
      soru: 'Ayrılırken Efe’ye iyi günler dile!', alt: 'Doğru veda kemerinden geç!',
      evet: 'Have a nice day!', diger: ['Good morning!', 'Welcome!'], ipucu: 'İyi günler = Have a nice day!' },
    { id: 'sonra', kisi: 'ela', ikon: '🕒', tr: 'Biraz sonra görüşürüz de!',
      soru: 'Biraz sonra yeniden buluşacaksınız!', alt: 'Doğru veda kemerinden geç!',
      evet: 'See you later!', diger: ['Good morning!', 'Hello!'], ipucu: 'Sonra görüşürüz = See you later!' },
    { id: 'yakinda', kisi: 'zeynep', ikon: '🔜', tr: 'Yakında görüşürüz kemerinden geç!',
      soru: 'Zeynep’le yakında tekrar görüşeceksin!', alt: 'Doğru veda kemerinden geç!',
      evet: 'See you soon!', diger: ['Good evening!', 'Welcome!'], ipucu: 'Yakında görüşürüz = See you soon!' },
    { id: 'dikkat', kisi: 'efe', ikon: '💛', tr: 'Ayrılırken kendine iyi bak de!',
      soru: 'Ayrılırken “kendine iyi bak” de!', alt: 'Doğru veda kemerinden geç!',
      evet: 'Take care!', diger: ['Good morning!', 'Hello!'], ipucu: 'Kendine iyi bak = Take care!' }
  ];
  const BUOY_WORDS = ['Goodbye!', 'Bye-bye!', 'See you!', 'See you later!', 'See you tomorrow!', 'Take care!', 'Have a nice day!'];

  bolumler[1] = {
    id: 'iskele',
    ad: 'Su Samurunun Veda İskelesi',
    simge: '🦦',
    renk: '#1c6d88',
    aciklama: 'Hiç durmadan nehirde sağa sola süzül! Kütük, kaya ve girdaplardan kaç; yıldızları toplayıp doğru veda kemerinden turboyla geç!',
    son: 'Usta kaptan! Hiç durmadan bütün nehir engellerini ve veda kemerlerini aştın!',
    baslat(api) {
      const stops = shuffled(POOL).slice(0, 4);
      let stopIdx = 0;
      let state = 'idle'; // idle | voyage | gate | done
      let boat = { x: 0, vx: 0, dir: 1, tx: null, boost: 0 };
      let riverScroll = 0, archY = -100, archPassed = false;
      let starsForStop = 0;
      const NEED_STARS = 5;
      let totalStars = 0;
      let items = [], arches = [], wakes = [];
      let spawnCd = 0, keys = {}, cheerBubble = '', cheerTimer = 0;
      let heartSpawned = false, cardBox = null;

      api.setProgress(0, stops.length);
      const boatY = () => Math.round(api.H * 0.78);

      function resumeVoyage() {
        state = 'voyage';
        starsForStop = 0; spawnCd = 0.25; archPassed = false;
        const r = stops[Math.min(stopIdx, stops.length - 1)];
        api.setProgress(stopIdx, stops.length);
        api.setBanner({ text: '⛵ ' + starsForStop + '/' + NEED_STARS + ' ⭐ · ⬅️ ➡️ Sağa-sola sür', avatar: r.kisi, show: true });
      }

      function spawnBridgeGate() {
        state = 'gate';
        items = [];
        archY = 145; archPassed = false;
        const r = stops[stopIdx];
        api.cue('island', { gain: 0.7 });
        api.setBanner({ show: false });
        api.askPrompt({ tr: r.tr });
        arches = shuffled([r.evet, ...r.diger]).map((label, i) => ({
          fx: [0.2, 0.5, 0.8][i], label, right: label === r.evet, passed: false, wrong: false
        }));
      }

      function passArch(idx) {
        const a = arches[idx], r = stops[stopIdx];
        archPassed = true;
        if (a.right) {
          a.passed = true;
          boat.boost = 1.6;
          cheerBubble = r.evet; cheerTimer = 1.4;
          api.cue('correct'); api.say(r.evet);
          api.addScore(60, true);
          const px = a.fx * api.W;
          api.particles.spawn(px, archY, 'star', 18, { speed: 170, lift: 60 });
          api.particles.spawn(px, archY - 22, 'text', 1, { text: '⚡ ' + pick(PRAISE), color: '#fff3a8', size: 22 });
        } else {
          a.wrong = true;
          api.addMistake();
          api.loseLife(r.ipucu + ' -1 ❤️');
          api.particles.spawn(boat.x, boatY(), 'splash', 12, { color: '#ff8a8a', speed: 140 });
        }
        stopIdx++;
        api.setProgress(stopIdx, stops.length);
        if (stopIdx >= stops.length) {
          api.after(850, () => { state = 'done'; api.finishGame({ bonusAd: 'Nehir Yıldızları ✨', bonusVal: totalStars }); });
        } else {
          resumeVoyage();
        }
      }

      let dragging = false;
      function setTargetX(e) {
        boat.tx = clamp(api.pt(e).x, 56, api.W - 56);
      }
      const onDown = e => {
        if (!api.started || api.ended || api.paused || (state !== 'voyage' && state !== 'gate')) return;
        if (state === 'gate' && cardBox) {
          const { x: mx, y: my } = api.pt(e);
          if (mx >= cardBox.x && mx <= cardBox.x + cardBox.w && my >= cardBox.y && my <= cardBox.y + cardBox.h) {
            api.replayPrompt(); return;
          }
        }
        dragging = true; api.canvas.setPointerCapture?.(e.pointerId); setTargetX(e);
      };
      const onMove = e => { if (dragging && (state === 'voyage' || state === 'gate')) setTargetX(e); };
      const onUp = () => { dragging = false; };
      const onKeyDown = e => { keys[e.code] = true; };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      let waterGradH = 0, waterGrad = null;
      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, by = boatY(), ctx = api.ctx;
        if (!boat.x) boat.x = W * 0.5;
        if (boat.boost > 0) boat.boost = Math.max(0, boat.boost - dt);
        if (cheerTimer > 0) cheerTimer = Math.max(0, cheerTimer - dt);

        const bankW = clamp(W * 0.08, 22, 54);
        const baseFlow = 238 + stopIdx * 28;
        const flowSpeed = state === 'voyage' ? (boat.boost > 0 ? baseFlow * 1.48 : baseFlow) : state === 'gate' ? 112 : 40;
        riverScroll += flowSpeed * dt;

        if (running && (state === 'voyage' || state === 'gate')) {
          let ax = 0;
          if (keys.ArrowLeft || keys.KeyA) ax -= 1;
          if (keys.ArrowRight || keys.KeyD) ax += 1;
          const maxSpd = boat.boost > 0 ? 520 : 430;
          if (ax) { boat.tx = null; boat.vx = ax * maxSpd; }
          else if (boat.tx !== null) {
            const dx = boat.tx - boat.x;
            if (Math.abs(dx) > 6) boat.vx = clamp(dx * 8.5, -maxSpd, maxSpd);
            else { boat.vx *= 0.7; boat.tx = null; }
          } else boat.vx *= Math.pow(0.03, dt);

          boat.x = clamp(boat.x + boat.vx * dt, bankW + 38, W - bankW - 38);
          if (Math.abs(boat.vx) > 16) boat.dir = boat.vx > 0 ? 1 : -1;
          if (Math.random() < (api.lowPower ? 0.25 : 0.45)) wakes.push({ x: boat.x, y: by + 18, r: 5, a: 0.72 });

          if (state === 'voyage' && stopIdx < stops.length) {
            spawnCd -= dt;
            if (spawnCd <= 0) {
              spawnCd = Math.max(0.28, 0.44 - stopIdx * 0.04);
              const minX = bankW + 46, maxX = W - bankW - 46;
              const randX = () => minX + Math.random() * (maxX - minX);
              const roll = Math.random();
              const isHazard = roll >= 0.36 && roll < 0.85;
              // Bias 45% of river hazards near the boat's lane so the player actively steers & dodges!
              const laneX = isHazard && Math.random() < 0.45 ? clamp(boat.x + (Math.random() - 0.5) * 280, minX, maxX) : randX();
              if (!heartSpawned && stopIdx >= 2 && api.lives < 3 && roll < 0.12) {
                heartSpawned = true; items.push({ kind: 'heart', x: laneX, y: 100 });
              } else if (roll < 0.36) items.push({ kind: 'star', x: laneX, y: 100 });
              else if (roll < 0.57) items.push({ kind: 'log', x: laneX, y: 100, vx: (Math.random() - 0.5) * 85, hit: false });
              else if (roll < 0.74) items.push({ kind: 'rock', x: laneX, y: 100, r: 26, hit: false });
              else if (roll < 0.85) items.push({ kind: 'whirl', x: laneX, y: 100, r: 36, hit: false });
              else if (roll < 0.89) items.push({ kind: 'shield', x: laneX, y: 100 });
              else if (roll < 0.93) items.push({ kind: 'magnet', x: laneX, y: 100 });
              else if (roll < 0.97) items.push({ kind: 'boost', x: laneX, y: 100 });
              else items.push({ kind: 'buoy', x: laneX, y: 100, word: pick(BUOY_WORDS) });
            }

            for (let i = items.length - 1; i >= 0; i--) {
              const it = items[i];
              it.y += flowSpeed * dt;
              if (it.vx) {
                it.x += it.vx * dt;
                if (it.x < bankW + 42 || it.x > W - bankW - 42) it.vx = -it.vx;
              }
              if (api.magnet && it.kind === 'star' && dist(boat.x, by, it.x, it.y) < 220) {
                it.x += (boat.x - it.x) * Math.min(1, dt * 8);
              }
              if (it.y > H + 45) { items.splice(i, 1); continue; }

              if (it.kind === 'whirl') {
                const d = dist(boat.x, by, it.x, it.y);
                if (d < 110 && d > 1) boat.x = clamp(boat.x + ((it.x - boat.x) / d) * 105 * dt, bankW + 38, W - bankW - 38);
                if (!it.hit && d < 32) { it.hit = true; boat.boost = 0; api.loseLife('Girdap! -1 ❤️'); api.particles.spawn(it.x, it.y, 'splash', 12, { color: '#b5f3ff', speed: 140 }); }
              } else if (it.kind === 'rock' && !it.hit && dist(boat.x, by, it.x, it.y) < it.r + 22) {
                it.hit = true; boat.boost = 0; api.loseLife('Kaya! -1 ❤️'); api.particles.spawn(it.x, it.y, 'splash', 10, { color: '#d7f9ff', speed: 130 });
              } else if (it.kind === 'log' && !it.hit && Math.abs(boat.x - it.x) < 44 && Math.abs(by - it.y) < 24) {
                it.hit = true; boat.boost = 0; api.loseLife('Kütük! -1 ❤️'); api.particles.spawn(boat.x, by + 8, 'splash', 10, { color: '#d7f9ff', speed: 120 });
              } else if (it.kind === 'star' && dist(boat.x, by, it.x, it.y) < 42) {
                items.splice(i, 1); starsForStop++; totalStars++;
                api.addBonus(1, 'Nehir Yıldızları ✨'); api.addScore(15);
                api.cue('star', { rate: 1.0 + starsForStop * 0.09 });
                api.particles.spawn(it.x, it.y, 'star', 8, { color: '#ffd43b', speed: 100 });
                const rNow = stops[stopIdx];
                api.setBanner({ text: '⛵ ' + starsForStop + '/' + NEED_STARS + ' ⭐ · ⬅️ ➡️ Sağa-sola sür', avatar: rNow.kisi, show: true });
                if (starsForStop >= NEED_STARS) { spawnBridgeGate(); break; }
              } else if (it.kind === 'shield' && dist(boat.x, by, it.x, it.y) < 42) { items.splice(i, 1); api.grantShield(); api.addScore(20); }
              else if (it.kind === 'magnet' && dist(boat.x, by, it.x, it.y) < 42) { items.splice(i, 1); api.grantMagnet(7); api.addScore(20); }
              else if (it.kind === 'heart' && dist(boat.x, by, it.x, it.y) < 42) { items.splice(i, 1); api.gainLife(); api.addScore(25); }
              else if (it.kind === 'boost' && dist(boat.x, by, it.x, it.y) < 44) {
                items.splice(i, 1); boat.boost = 2.0; api.addScore(20); api.cue('start', { rate: 1.35, gain: 0.7 });
                api.particles.spawn(boat.x, by, 'sparkle', 10, { color: '#80ffea', speed: 140 });
              } else if (it.kind === 'buoy' && dist(boat.x, by, it.x, it.y) < 44) {
                items.splice(i, 1); api.addScore(25); api.cue('pop', { rate: 1.25 }); api.say(it.word);
                api.particles.spawn(it.x, it.y, 'star', 8, { color: '#fff', speed: 110 });
                api.particles.spawn(it.x, it.y - 16, 'text', 1, { text: '🔊 ' + it.word, color: '#fff8c4', size: 16 });
              }
            }
          }

          // Non-stop 3-lane glowing Bridge Arch passes straight over the boat!
          if (state === 'gate' && !archPassed) {
            const approachSpd = archY > by - 190 ? 64 : 104;
            archY += approachSpd * dt;
            if (archY >= by - 30) {
              let best = 0, bestD = 9999;
              arches.forEach((a, i) => { const d = Math.abs(boat.x - a.fx * W); if (d < bestD) { bestD = d; best = i; } });
              passArch(best);
            }
          }
        }

        for (let i = wakes.length - 1; i >= 0; i--) {
          wakes[i].y += flowSpeed * 0.4 * dt; wakes[i].r += 24 * dt; wakes[i].a -= 0.9 * dt;
          if (wakes[i].a <= 0) wakes.splice(i, 1);
        }

        // draw river (cached gradient)
        if (waterGradH !== H || !waterGrad) {
          waterGradH = H;
          waterGrad = ctx.createLinearGradient(0, 0, 0, H);
          waterGrad.addColorStop(0, '#1ab5c9'); waterGrad.addColorStop(0.5, '#158da8'); waterGrad.addColorStop(1, '#0e6986');
        }
        ctx.fillStyle = waterGrad; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const rx = bankW + 25 + ((i * 97) % Math.max(80, W - bankW * 2 - 50));
          const ry = ((i * 83 + riverScroll) % (H + 60)) - 30;
          ctx.moveTo(rx, ry); ctx.lineTo(rx, ry + 26);
        }
        ctx.stroke();
        ctx.fillStyle = '#4fb358'; ctx.fillRect(0, 0, bankW, H); ctx.fillRect(W - bankW, 0, bankW, H);
        for (let i = 0; i < 9; i++) {
          const gy = ((i * 110 + riverScroll * 0.85) % (H + 100)) - 50;
          ellipse(ctx, bankW * 0.5, gy, bankW * 0.65, 22, '#69c964');
          ellipse(ctx, W - bankW * 0.5, gy + 40, bankW * 0.65, 22, '#69c964');
        }

        // Non-stop 3-lane Wooden Bridge Arches!
        if (state === 'gate') {
          const signW = clamp(W * 0.27, 128, 235);
          ctx.fillStyle = '#7a4b25'; ctx.fillRect(bankW - 6, archY - 22, W - bankW * 2 + 12, 10);
          for (let i = 0; i < arches.length; i++) {
            const a = arches[i], px = a.fx * W;
            const aligned = Math.abs(boat.x - px) < W * 0.14;
            ctx.fillStyle = aligned ? 'rgba(255,244,160,0.26)' : 'rgba(255,255,255,0.06)';
            ctx.fillRect(px - 44, archY, 88, Math.max(0, by - archY));
            if (aligned) {
              ctx.font = '800 22px ' + FONT; ctx.fillStyle = '#fff8b8'; ctx.textAlign = 'center';
              ctx.fillText('↑', px, archY + 46 + Math.sin(t * 7) * 5);
            }
            // archway pillars
            rr(ctx, px - 46, archY - 26, 12, 42, 4); ctx.fillStyle = '#b9783e'; ctx.fill(); ctx.strokeStyle = '#5c3416'; ctx.lineWidth = 2; ctx.stroke();
            rr(ctx, px + 34, archY - 26, 12, 42, 4); ctx.fill(); ctx.stroke();
            speechBubble(ctx, px, archY - 20, signW, 44, a.label, { bg: '#fff8e6', border: '#6c421d', color: '#1b3f44', tail: 'none', fontSize: 18, r: 12 });
          }
          const rGate = stops[Math.min(stopIdx, stops.length - 1)];
          cardBox = voiceBadge(ctx, W * 0.5, Math.max(94, archY - 82), {
            avatar: rGate.kisi, icon: rGate.ikon, t,
            tail: 'down', border: '#1c6d88', subColor: '#135a70',
            fallbackTitle: rGate.soru, fallbackSub: rGate.alt, maxW: Math.min(W - 24, 430)
          });
        } else {
          cardBox = null;
        }

        for (const w of wakes) {
          ctx.strokeStyle = 'rgba(255,255,255,' + clamp(w.a, 0, 1) + ')'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke();
        }
        for (const it of items) {
          if (it.kind === 'star') drawStar(ctx, it.x, it.y, 16, '#ffe052', '#a86b00');
          else if (it.kind === 'shield' || it.kind === 'magnet') {
            ellipse(ctx, it.x, it.y, 20, 20, it.kind === 'shield' ? '#3b9ce6' : '#ff6b9a', '#fff', 2.4);
            ctx.font = '800 18px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(it.kind === 'shield' ? '🛡️' : '🧲', it.x, it.y + 1);
          } else if (it.kind === 'heart') { ctx.font = '26px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('💖', it.x, it.y + 6); }
          else if (it.kind === 'boost') {
            ellipse(ctx, it.x, it.y, 22, 22, 'rgba(128,255,234,0.45)', '#fff', 2.4);
            ctx.font = '800 20px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚡', it.x, it.y + 1);
          } else if (it.kind === 'buoy') {
            ellipse(ctx, it.x, it.y, 21, 21, '#ff7b54', '#fff', 2.6);
            ctx.font = '800 17px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🔊', it.x, it.y + 1);
          } else if (it.kind === 'rock') {
            ellipse(ctx, it.x, it.y, it.r, it.r * 0.85, '#7c8791', '#343c44', 2.6);
            ellipse(ctx, it.x - 6, it.y - 6, 8, 5, 'rgba(255,255,255,0.25)');
          } else if (it.kind === 'whirl') {
            ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(t * 5);
            for (let k = 0; k < 3; k++) { ctx.rotate((Math.PI * 2) / 3); ctx.strokeStyle = 'rgba(220,252,255,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 14 + k * 7, 0, Math.PI * 1.1); ctx.stroke(); }
            ellipse(ctx, 0, 0, 8, 8, '#08415c'); ctx.restore();
          } else if (it.kind === 'log') {
            ctx.save(); ctx.translate(it.x, it.y);
            rr(ctx, -34, -9, 68, 18, 9); ctx.fillStyle = '#8b5732'; ctx.fill(); ctx.strokeStyle = '#472812'; ctx.lineWidth = 2.2; ctx.stroke();
            ellipse(ctx, 32, 0, 5, 8, '#d9a56c', '#472812', 1.8); ctx.restore();
          }
        }

        const rNow = stops[Math.min(stopIdx, stops.length - 1)];
        const sc = clamp(W / 680, 0.85, 1.18);
        ctx.save();
        if (api.invuln && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        if (api.shield) drawShieldAura(ctx, boat.x, by, 48 * sc, t);
        if (boat.boost > 0) ellipse(ctx, boat.x, by + 6, 54, 24, 'rgba(128,255,234,0.35)');
        drawOtterBoat(ctx, boat.x, by, sc, { t, dir: boat.dir, yolcu: rNow.kisi });
        ctx.restore();

        if (cheerTimer > 0 && cheerBubble) {
          speechBubble(ctx, boat.x, by - 54 * sc, 185, 42, cheerBubble, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', fontSize: 17 });
        }
      });

      this.onStart = () => resumeVoyage();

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
