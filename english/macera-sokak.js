/* 1. Ara Oyun · 🦊 Tarçın’ın Günaydın Sokağı (Etap 1 → 2: Selamlaşma)
   100% NON-STOP PLATFORM-RUNNER ARCADE (Subway Surfers / Mario style, 3 hearts)!
   Zero quiz stops! Tarçın runs continuously from dawn to night — jump, double-jump kite-glide,
   and duck under lines while passing right through 3-height glowing Greeting Rings! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, PRAISE, clamp, pick, shuffled, rr, ellipse, drawSky, drawFox, drawAvatar, speechBubble, voiceBadge, drawShieldAura, fitFont } = kit;

  const GATES = [
    {
      x: 1650, saat: 'sabah', ikon: '🌅 08:00', kisi: 'efe', renk: '#38a39d',
      tr: 'Sabah oldu! Efe’ye günaydın de!',
      soru: 'Sabah 08:00 · Günaydın de!', alt: 'Doğru halkadan geç!',
      evet: 'Good morning!', diger: ['Good afternoon!', 'Good night!'],
      ipucu: '🌅 Sabah = Good morning!'
    },
    {
      x: 3400, saat: 'gunduz', ikon: '🏠', kisi: 'zeynep', renk: '#e6b446',
      tr: 'Zeynep misafir geldi! Hoş geldin de!',
      soru: 'Eve misafir geldi!', alt: 'Doğru halkadan geç!',
      evet: 'Welcome!', diger: ['Good afternoon!', 'Good night!'],
      ipucu: '🏠 Misafir = Welcome!'
    },
    {
      x: 5150, saat: 'ogleden', ikon: '🌤️ 14:00', kisi: 'ela', renk: '#e27456',
      tr: 'Öğleden sonra! Ela’ya selam ver!',
      soru: 'Saat 14:00 · Öğleden sonra!', alt: 'Doğru halkadan geç!',
      evet: 'Good afternoon!', diger: ['Good morning!', 'Good night!'],
      ipucu: '🌤️ Öğleden sonra = Good afternoon!'
    },
    {
      x: 6900, saat: 'aksam', ikon: '🌇 19:00', kisi: 'zeynep', renk: '#8b68b8',
      tr: 'Akşam oldu! İyi akşamlar de!',
      soru: 'Saat 19:00 · Akşam oldu!', alt: 'Doğru halkadan geç!',
      evet: 'Good evening!', diger: ['Good morning!', 'Good afternoon!'],
      ipucu: '🌇 Akşam = Good evening!'
    },
    {
      x: 8650, saat: 'gece', ikon: '🌙 22:00', kisi: 'efe', renk: '#3f76b5',
      tr: 'Gece oldu! İyi geceler de!',
      soru: 'Saat 22:00 · Uyku vakti!', alt: 'Doğru halkadan geç!',
      evet: 'Good night!', diger: ['Good morning!', 'Good afternoon!'],
      ipucu: '🌙 Uyku vakti = Good night!'
    }
  ];
  const ORB_WORDS = ['Good morning!', 'Hello!', 'Hi!', 'Welcome!', 'Good afternoon!', 'Good evening!', 'Good night!'];
  const TOTAL_DIST = GATES[GATES.length - 1].x + 360;

  bolumler[0] = {
    id: 'sokak',
    ad: 'Tarçın’ın Günaydın Sokağı',
    simge: '🦊',
    renk: '#2d7a62',
    aciklama: 'Hiç durmadan sabahtan geceye koş! Engellerden zıpla, atkınla süzül, iplerin altından eğil ve doğru yükseklikteki selam halkasından geç!',
    son: 'Süper koşucu! Sabahtan geceye durmadan bütün sokağı tamamladın. Good night!',
    baslat(api) {
      let gateIdx = 0;
      let phase = 'idle'; // idle | run | done
      let dist = 0;
      let foxY = 0, foxVy = 0, jumpsLeft = 2, runPhase = 0, gliding = false, turbo = 0;
      let ducking = false, duckTimer = 0;
      let speechText = '', speechTimer = 0;
      let totalLeaves = 0;
      let swipeStartY = null;

      const obstacles = [], lows = [], ditches = [], crates = [], awnings = [], leaves = [], wordOrbs = [], hearts = [], powerups = [], gateGroups = [];

      function buildCourse() {
        obstacles.length = lows.length = ditches.length = crates.length = awnings.length = leaves.length = wordOrbs.length = hearts.length = powerups.length = gateGroups.length = 0;
        const heights = [36, 114, 192]; // ground, single-jump, double-jump/glide!

        GATES.forEach((g, idx) => {
          const opts = shuffled([g.evet, ...g.diger]);
          const rings = opts.map((text, tier) => ({
            text, right: text === g.evet, y: heights[tier],
            hue: [168, 38, 272][tier], hit: false, passed: false
          }));
          gateGroups.push({ x: g.x, gate: g, idx, announced: false, cleared: false, rings });
        });

        for (let s = 0; s < GATES.length; s++) {
          const startX = s === 0 ? 440 : GATES[s - 1].x + 380;
          const endX = GATES[s].x - 420;
          let x = startX;
          const deck = shuffled(['hop', 'low', 'ditch', 'crate', 'awning']);
          let k = 0;
          while (x < endX) {
            const pat = deck[k % deck.length];
            k++;
            if (pat === 'hop') {
              obstacles.push({ x, kind: pick(['kedi', 'saksi', 'top']), hit: false });
              leaves.push({ x: x - 40, y: 78, got: false }, { x, y: 132, got: false }, { x: x + 40, y: 78, got: false });
              x += 310;
            } else if (pat === 'low') {
              lows.push({ x, kind: k % 2 ? 'ip' : 'kus', hit: false });
              leaves.push({ x: x - 26, y: 24, got: false }, { x: x + 24, y: 24, got: false });
              x += 320;
            } else if (pat === 'ditch') {
              ditches.push({ x, w: 98, hit: false });
              leaves.push({ x: x + 49, y: 128, got: false });
              x += 320;
            } else if (pat === 'crate') {
              crates.push({ x, w: 58, h: 46, hit: false }, { x: x + 58, w: 58, h: 86, hit: false });
              leaves.push({ x: x + 29, y: 106, got: false }, { x: x + 87, y: 148, got: false }, { x: x + 150, y: 166, got: false });
              x += 365;
            } else {
              awnings.push({ x, w: 94, h: 64, bounce: 0 });
              ditches.push({ x: x + 76, w: 110, hit: false });
              leaves.push({ x: x + 88, y: 192, got: false }, { x: x + 146, y: 214, got: false });
              x += 385;
            }
            if (k === 2) wordOrbs.push({ x: x - 140, y: 108, word: ORB_WORDS[(s * 2 + k) % ORB_WORDS.length], got: false });
          }
          if (s === 2 || s === 4) hearts.push({ x: startX + 380, y: 142, got: false });
          if (s === 1) powerups.push({ x: startX + 310, y: 125, kind: 'shield', got: false });
          if (s === 3) powerups.push({ x: startX + 310, y: 125, kind: 'magnet', got: false });
        }
      }

      api.setProgress(0, GATES.length);
      buildCourse();

      function showRunControls() {
        const duckBtn = document.createElement('button');
        duckBtn.type = 'button';
        duckBtn.className = 'ma-aksiyon-btn';
        duckBtn.style.background = '#3b9ce6';
        duckBtn.style.boxShadow = '0 5px 0 #21669b';
        duckBtn.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-.16em;margin-right:4px" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"/></svg>Eğil';
        duckBtn.onpointerdown = e => { e.preventDefault(); startDuck(); };
        duckBtn.onpointerup = duckBtn.onpointerleave = () => { ducking = false; };

        const jumpBtn = document.createElement('button');
        jumpBtn.type = 'button';
        jumpBtn.className = 'ma-aksiyon-btn';
        jumpBtn.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-.16em;margin-right:4px" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>Zıpla';
        jumpBtn.onpointerdown = e => { e.preventDefault(); doJump(); };

        const tip = document.createElement('p');
        tip.className = 'ma-tepsi-ipucu';
        tip.textContent = '↑ Zıpla · 2x Süzül · ↓ Eğil';
        const box = document.createDocumentFragment();
        box.append(duckBtn, tip, jumpBtn);
        api.setTray(box, true);
      }

      function doJump() {
        if (phase !== 'run') return;
        ducking = false;
        if (jumpsLeft === 2) {
          foxVy = 565; jumpsLeft = 1; gliding = false;
          api.cue('tap', { rate: 1.15, gain: 0.7 });
          api.particles.spawn(foxScreenX(), groundY() - foxY - 12, 'sparkle', 5, { color: '#fff3b0', speed: 75, lift: 10 });
        } else if (jumpsLeft === 1) {
          foxVy = Math.max(foxVy, 390); jumpsLeft = 0; gliding = true;
          api.cue('tap', { rate: 1.5, gain: 0.65 });
          api.particles.spawn(foxScreenX(), groundY() - foxY - 24, 'sparkle', 6, { color: '#80ffea', speed: 80 });
        }
      }

      function startDuck() {
        if (phase !== 'run') return;
        ducking = true; duckTimer = 0.6;
        if (foxY > 8) foxVy = Math.min(foxVy, -520);
        api.cue('tap', { rate: 0.78, gain: 0.45 });
      }

      const groundY = () => Math.round(api.H * 0.82);
      const foxScreenX = () => Math.round(clamp(api.W * 0.20, 78, 180));

      const onPointerDown = e => {
        if (!api.started || api.ended || api.paused || phase !== 'run') return;
        swipeStartY = api.pt(e).y; doJump();
      };
      const onPointerMove = e => { if (swipeStartY !== null && api.pt(e).y - swipeStartY > 32) { swipeStartY = null; startDuck(); } };
      const onPointerUp = () => { swipeStartY = null; };
      const onKeyDown = e => {
        if (!api.started || api.ended || api.paused || phase !== 'run') return;
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Enter' || e.code === 'NumpadEnter') { e.preventDefault(); doJump(); }
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); startDuck(); }
      };
      const onKeyUp = e => { if (e.code === 'ArrowDown' || e.code === 'KeyS') ducking = false; };
      api.canvas.addEventListener('pointerdown', onPointerDown);
      api.canvas.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      function drawObstacle(ctx, sx, gy, kind, t) {
        ctx.save(); ctx.translate(sx, gy);
        if (kind === 'kedi') {
          ellipse(ctx, 0, -2, 24, 6, 'rgba(20,30,30,0.2)');
          ellipse(ctx, 0, -14, 20, 13, '#f3a447', '#5a2e12', 2.2);
          ellipse(ctx, -14, -17, 10, 9, '#f3a447', '#5a2e12', 2);
          ctx.fillStyle = '#5a2e12';
          ctx.beginPath(); ctx.moveTo(-21, -24); ctx.lineTo(-17, -33); ctx.lineTo(-12, -25); ctx.fill();
          ctx.beginPath(); ctx.moveTo(-12, -25); ctx.lineTo(-7, -33); ctx.lineTo(-5, -23); ctx.fill();
          ctx.font = '800 13px ' + FONT; ctx.fillStyle = '#fff'; ctx.fillText('zZ', -20, -34 - Math.sin(t * 3) * 4);
        } else if (kind === 'saksi') {
          ellipse(ctx, 0, -2, 20, 5, 'rgba(20,30,30,0.2)');
          ctx.fillStyle = '#d16b3b'; ctx.strokeStyle = '#5c2c16'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-15, -24); ctx.lineTo(15, -24); ctx.lineTo(11, -2); ctx.lineTo(-11, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
          rr(ctx, -18, -30, 36, 7, 3); ctx.fillStyle = '#e07a47'; ctx.fill(); ctx.stroke();
          ellipse(ctx, -7, -38, 8, 8, '#4fb35e', '#245c2c', 1.8); ellipse(ctx, 7, -37, 8, 8, '#4fb35e', '#245c2c', 1.8);
          ellipse(ctx, 0, -45, 7, 7, '#ff6b9a', '#8c2246', 1.8); ellipse(ctx, 0, -45, 3, 3, '#ffd43b');
        } else {
          ellipse(ctx, 0, -2, 18, 5, 'rgba(20,30,30,0.2)');
          ctx.translate(0, -18); ctx.rotate(-t * 5);
          ellipse(ctx, 0, 0, 17, 17, '#ff6b6b', '#5a2323', 2.2);
          ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 0.6); ctx.lineTo(0, 0); ctx.fill();
          ctx.fillStyle = '#4dabf7'; ctx.beginPath(); ctx.arc(0, 0, 17, Math.PI, Math.PI * 1.6); ctx.lineTo(0, 0); ctx.fill();
          ctx.strokeStyle = '#5a2323'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }

      function drawLow(ctx, sx, gy, kind, t) {
        ctx.save(); ctx.translate(sx, gy);
        if (kind === 'ip') {
          ctx.fillStyle = '#7a4a24'; ctx.strokeStyle = '#42240e'; ctx.lineWidth = 2;
          rr(ctx, -50, -122, 8, 122, 3); ctx.fill(); ctx.stroke();
          rr(ctx, 42, -122, 8, 122, 3); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#fff5df'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(-46, -108); ctx.quadraticCurveTo(0, -96, 46, -108); ctx.stroke();
          ['#ff6b9a', '#4dabf7', '#ffd43b'].forEach((col, i) => {
            ctx.save(); ctx.translate((i - 1) * 26, -101); ctx.rotate(Math.sin(t * 4 + i) * 0.12);
            rr(ctx, -11, 0, 22, 42, 4); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#4a2b1b'; ctx.lineWidth = 1.8; ctx.stroke();
            ctx.restore();
          });
          ctx.font = '800 14px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('↓', 0, -40);
        } else {
          for (let i = 0; i < 2; i++) {
            const px = (i - 0.5) * 44, py = -74 + Math.sin(t * 7 + i * 2) * 7, wing = Math.sin(t * 16 + i) * 10;
            ctx.save(); ctx.translate(px, py);
            ellipse(ctx, 0, 0, 14, 9, '#9ab3d5', '#324866', 2);
            ctx.strokeStyle = '#324866'; ctx.lineWidth = 3; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(-4, -3); ctx.quadraticCurveTo(4, -14 + wing, 14, -6 + wing); ctx.stroke();
            ellipse(ctx, -11, -4, 7, 6, '#b0c7e6', '#324866', 1.8);
            ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(-17, -4); ctx.lineTo(-23, -2); ctx.lineTo(-17, 0); ctx.fill();
            ctx.restore();
          }
        }
        ctx.restore();
      }

      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, gy = groundY(), fx = foxScreenX(), ctx = api.ctx;
        const curGate = GATES[Math.min(gateIdx, GATES.length - 1)];
        if (turbo > 0) turbo = Math.max(0, turbo - dt);

        if (running && phase === 'run') {
          const nextG = gateGroups[gateIdx];
          const distToGate = nextG ? (nextG.x - dist) : 9999;
          const nearGate = distToGate > -40 && distToGate < 560;

          if (nextG && !nextG.announced && distToGate < 640) {
            nextG.announced = true;
            api.setBanner({ show: false });
            api.askPrompt({ tr: nextG.gate.tr });
          }

          const spd = (232 + gateIdx * 18) * (nearGate ? 0.72 : 1) * (turbo > 0 ? 1.38 : 1);
          const prevY = foxY;
          dist += spd * dt;
          runPhase += dt * (10 + gateIdx * 0.7) * (turbo > 0 ? 1.3 : 1);
          if (duckTimer > 0) { duckTimer -= dt; if (duckTimer <= 0 && !ducking) duckTimer = 0; }
          const isDuck = ducking || duckTimer > 0;

          let floorH = 0;
          for (const cr of crates) {
            const cx = fx + (cr.x - dist);
            if (fx > cx - 14 && fx < cx + cr.w + 14) {
              if (prevY >= cr.h - 14 && foxVy <= 0) floorH = Math.max(floorH, cr.h);
              else if (!cr.hit && foxY < cr.h - 16 && fx > cx - 18 && fx < cx + 14) {
                cr.hit = true; foxVy = 270;
                api.loseLife('Kasa! Üstüne zıpla -1 ❤️');
                api.particles.spawn(cx, gy - cr.h * 0.5, 'dirt', 8, { color: '#c98849', speed: 120 });
              }
            }
          }

          if (foxY > floorH || foxVy !== 0) {
            const grav = (gliding && foxVy < 0) ? 260 : 1400;
            foxY += foxVy * dt; foxVy -= grav * dt;
            if (gliding && foxVy < -105) foxVy = -105;
            if (foxY <= floorH) { foxY = floorH; foxVy = 0; jumpsLeft = 2; gliding = false; }
          }

          for (const dtc of ditches) {
            const dx = fx + (dtc.x - dist);
            if (!dtc.hit && fx > dx + 14 && fx < dx + dtc.w - 14 && foxY <= 4) {
              dtc.hit = true; foxVy = 460; jumpsLeft = 1;
              api.loseLife('Hendek! -1 ❤️');
              api.particles.spawn(fx, gy, 'splash', 10, { color: '#74c0fc', speed: 130 });
            }
          }
          for (const aw of awnings) {
            if (aw.bounce > 0) aw.bounce = Math.max(0, aw.bounce - dt * 4);
            const ax = fx + (aw.x - dist);
            if (Math.abs(ax - fx) < aw.w * 0.56 && foxVy <= 40 && foxY >= aw.h - 24 && foxY <= aw.h + 26) {
              foxVy = 720; jumpsLeft = 1; aw.bounce = 1;
              api.cue('star', { rate: 1.4 });
              api.particles.spawn(ax, gy - aw.h, 'star', 8, { color: '#ffd43b', speed: 120 });
            }
          }

          const foxMidY = gy - foxY - (isDuck ? 16 : 30);
          for (const lf of leaves) {
            if (lf.got) continue;
            if (api.magnet) {
              const lx0 = fx + (lf.x - dist), ly0 = gy - lf.y;
              if (Math.hypot(lx0 - fx, ly0 - foxMidY) < 220) {
                lf.x += (dist - lf.x) * Math.min(1, dt * 8);
                lf.y += ((gy - foxMidY) - lf.y) * Math.min(1, dt * 8);
              }
            }
            const lx = fx + (lf.x - dist), ly = gy - lf.y + Math.sin(t * 4 + lf.x) * 5;
            if (Math.hypot(lx - fx, ly - foxMidY) < 42) {
              lf.got = true; totalLeaves++; api.addBonus(1, 'Altın Yapraklar 🍂'); api.addScore(15);
              api.cue('star', { rate: 1.05 + (totalLeaves % 5) * 0.08 });
              api.particles.spawn(lx, ly, 'star', 6, { color: '#ffd43b', speed: 90 });
            }
          }
          for (const pw of powerups) {
            if (pw.got) continue;
            const px = fx + (pw.x - dist), py = gy - pw.y + Math.sin(t * 4) * 6;
            if (Math.hypot(px - fx, py - foxMidY) < 44) {
              pw.got = true;
              if (pw.kind === 'shield') api.grantShield(); else api.grantMagnet(7);
              api.particles.spawn(px, py, 'star', 10, { color: '#4dabf7', speed: 120 });
            }
          }
          for (const ht of hearts) {
            if (ht.got) continue;
            const hx = fx + (ht.x - dist), hy = gy - ht.y + Math.sin(t * 4) * 6;
            if (Math.hypot(hx - fx, hy - foxMidY) < 44) { ht.got = true; api.gainLife(); api.addScore(25); }
          }
          for (const orb of wordOrbs) {
            if (orb.got) continue;
            const ox = fx + (orb.x - dist), oy = gy - orb.y + Math.sin(t * 3 + orb.x) * 7;
            if (Math.hypot(ox - fx, oy - foxMidY) < 48) {
              orb.got = true; api.addScore(25); api.cue('pop', { rate: 1.25 }); api.say(orb.word);
              speechText = orb.word; speechTimer = 1.2;
              api.particles.spawn(ox, oy, 'star', 9, { color: '#4dabf7', speed: 120 });
            }
          }
          for (const ob of obstacles) {
            if (ob.hit) continue;
            const ox = fx + (ob.x - dist);
            if (Math.abs(ox - fx) < 25 && foxY < 26) {
              ob.hit = true; foxVy = 250;
              api.loseLife('Engel! -1 ❤️');
              api.particles.spawn(ox, gy - 20, 'sparkle', 8, { color: '#ff8a5c', speed: 115 });
            }
          }
          for (const lw of lows) {
            if (lw.hit) continue;
            const lx = fx + (lw.x - dist);
            if (Math.abs(lx - fx) < 30 && !isDuck && foxY < 94) {
              lw.hit = true;
              api.loseLife('Eğil! ↓ -1 ❤️');
              api.particles.spawn(lx, gy - 64, 'sparkle', 8, { color: '#ff6b9a', speed: 105 });
            }
          }

          // NON-STOP 3-HEIGHT GREETING RINGS!
          for (const gg of gateGroups) {
            if (gg.cleared) continue;
            const gx = fx + (gg.x - dist);
            if (Math.abs(gx - fx) < 48) {
              for (const ring of gg.rings) {
                const ry = gy - ring.y;
                if (!ring.hit && Math.abs(foxMidY - ry) < 42) {
                  ring.hit = true; gg.cleared = true;
                  if (ring.right) {
                    ring.passed = true; turbo = 1.4;
                    speechText = ring.text; speechTimer = 1.4;
                    api.cue('correct'); api.say(ring.text);
                    api.addScore(60, true);
                    api.particles.spawn(gx, ry, 'star', 18, { speed: 175, lift: 55 });
                    api.particles.spawn(gx, ry - 20, 'text', 1, { text: pick(PRAISE), color: '#208a4c', size: 22 });
                  } else {
                    api.addMistake();
                    api.loseLife(gg.gate.ipucu + ' -1 ❤️');
                  }
                  gateIdx = Math.max(gateIdx, gg.idx + 1);
                  api.setProgress(gateIdx, GATES.length);
                  break;
                }
              }
            } else if (gx < fx - 72 && !gg.cleared) {
              gg.cleared = true;
              gateIdx = Math.max(gateIdx, gg.idx + 1);
              api.setProgress(gateIdx, GATES.length);
            }
          }

          if (dist >= TOTAL_DIST) {
            phase = 'done';
            api.finishGame({ bonusAd: 'Altın Yapraklar 🍂', bonusVal: totalLeaves });
          }
        } else if (!api.started) {
          runPhase += dt * 7;
        }

        // sky & scenery
        drawSky(ctx, W, H, curGate.saat, t);
        const isNight = curGate.saat === 'gece';
        ctx.fillStyle = isNight ? '#28455d' : '#9ed48d';
        ctx.beginPath(); ctx.moveTo(0, gy);
        for (let x = 0; x <= W + 60; x += 60) ctx.lineTo(x, gy - 58 - Math.sin((x + dist * 0.15) * 0.008) * 26);
        ctx.lineTo(W, gy); ctx.closePath(); ctx.fill();
        for (let i = 0; i < 6; i++) {
          const tx = ((i * 230 - dist * 0.45) % (W + 240) + (W + 240)) % (W + 240) - 90;
          ctx.fillStyle = isNight ? '#3d2c20' : '#7b5134'; ctx.fillRect(tx - 8, gy - 62, 16, 62);
          ellipse(ctx, tx, gy - 76, 36, 30, isNight ? '#275948' : '#5bb35c');
        }
        ctx.fillStyle = isNight ? '#2c5b43' : '#6dc058'; ctx.fillRect(0, gy - 12, W, 20);
        ctx.fillStyle = isNight ? '#4c5468' : '#d8c5a0'; ctx.fillRect(0, gy, W, H - gy);
        ctx.fillStyle = isNight ? '#3d4558' : '#c4ad86'; ctx.fillRect(0, gy, W, 6);

        for (const dtc of ditches) {
          const dx = fx + (dtc.x - dist); if (dx > W + 40 || dx + dtc.w < -40) continue;
          rr(ctx, dx, gy - 4, dtc.w, 34, 8); ctx.fillStyle = '#24587a'; ctx.fill(); ctx.strokeStyle = '#143347'; ctx.lineWidth = 2.5; ctx.stroke();
          ctx.fillStyle = '#5bc0eb'; rr(ctx, dx + 6, gy + 8, dtc.w - 12, 16, 6); ctx.fill();
        }

        if (api.started) {
          const bw = clamp(W * 0.5, 200, 360), bx = W * 0.5 - bw / 2, by = gy + 30;
          rr(ctx, bx, by, bw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
          rr(ctx, bx + 2, by + 2, Math.max(10, (bw - 4) * clamp(dist / TOTAL_DIST, 0, 1)), 8, 4); ctx.fillStyle = '#ff9f1c'; ctx.fill();
          GATES.forEach(st => ellipse(ctx, bx + bw * (st.x / TOTAL_DIST), by + 6, 4.5, 4.5, dist >= st.x ? '#2fb36b' : '#fff', '#5a3a22', 1.5));
        }

        for (const cr of crates) {
          const cx = fx + (cr.x - dist); if (cx > W + 40 || cx + cr.w < -40) continue;
          rr(ctx, cx, gy - cr.h, cr.w, cr.h, 5); ctx.fillStyle = '#c88746'; ctx.fill(); ctx.strokeStyle = '#5a3216'; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx + 6, gy - cr.h + 6); ctx.lineTo(cx + cr.w - 6, gy - 6); ctx.moveTo(cx + cr.w - 6, gy - cr.h + 6); ctx.lineTo(cx + 6, gy - 6); ctx.stroke();
        }
        for (const aw of awnings) {
          const ax = fx + (aw.x - dist); if (ax < -80 || ax > W + 80) continue;
          ctx.save(); ctx.translate(ax, gy + Math.sin(aw.bounce * Math.PI) * 9);
          ctx.fillStyle = '#7a4a24'; ctx.fillRect(-aw.w / 2 + 6, -aw.h, 7, aw.h); ctx.fillRect(aw.w / 2 - 13, -aw.h, 7, aw.h);
          const sw = aw.w / 5;
          for (let i = 0; i < 5; i++) { rr(ctx, -aw.w / 2 + i * sw, -aw.h - 14, sw + 1, 22, 6); ctx.fillStyle = i % 2 ? '#fff6e5' : '#ff6b4a'; ctx.fill(); ctx.strokeStyle = '#5a2a10'; ctx.lineWidth = 2; ctx.stroke(); }
          ctx.restore();
        }
        for (const lw of lows) { const lx = fx + (lw.x - dist); if (lx > -80 && lx < W + 80) drawLow(ctx, lx, gy, lw.kind, t); }
        for (const ob of obstacles) { const ox = fx + (ob.x - dist); if (ox > -50 && ox < W + 50) drawObstacle(ctx, ox, gy, ob.kind, t); }
        for (const lf of leaves) {
          if (lf.got) continue; const lx = fx + (lf.x - dist); if (lx < -30 || lx > W + 30) continue;
          const ly = gy - lf.y + Math.sin(t * 4 + lf.x) * 5;
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.sin(t * 3 + lf.x) * 0.25);
          ctx.beginPath(); ctx.moveTo(0, -13); ctx.quadraticCurveTo(14, -2, 0, 13); ctx.quadraticCurveTo(-14, -2, 0, -13);
          ctx.fillStyle = '#ffbf2e'; ctx.fill(); ctx.strokeStyle = '#8c4c00'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        }
        for (const pw of powerups) {
          if (pw.got) continue; const px = fx + (pw.x - dist); if (px < -30 || px > W + 30) continue;
          const py = gy - pw.y + Math.sin(t * 4) * 6;
          ellipse(ctx, px, py, 20, 20, pw.kind === 'shield' ? '#3b9ce6' : '#ff6b9a', '#fff', 2.4);
          ctx.font = '800 18px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(pw.kind === 'shield' ? '🛡️' : '🧲', px, py + 1);
        }
        for (const ht of hearts) {
          if (ht.got) continue; const hx = fx + (ht.x - dist); if (hx < -30 || hx > W + 30) continue;
          ctx.font = '26px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('💖', hx, gy - ht.y + Math.sin(t * 4) * 6);
        }
        for (const orb of wordOrbs) {
          if (orb.got) continue; const ox = fx + (orb.x - dist); if (ox < -50 || ox > W + 50) continue;
          const oy = gy - orb.y + Math.sin(t * 3 + orb.x) * 7;
          ellipse(ctx, ox, oy, 20, 20, '#3b9ce6', '#fff', 2.4);
          ctx.font = '800 16px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🔊', ox, oy + 1);
        }

        // Draw NON-STOP 3-HEIGHT GREETING RINGS + floating voiceBadge!
        for (const gg of gateGroups) {
          const gx = fx + (gg.x - dist);
          if (gx >= -140 && gx <= W + 140) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
            ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy - 235); ctx.stroke();
            ctx.restore();
            for (const ring of gg.rings) {
              const ry = gy - ring.y;
              ctx.save(); ctx.translate(gx, ry);
              if (gg.cleared && !ring.passed) ctx.globalAlpha = 0.25;
              const bw = 176, bh = 50;
              rr(ctx, -bw / 2, -bh / 2, bw, bh, 25);
              ctx.fillStyle = ring.passed ? '#2fb36b' : 'hsla(' + ring.hue + ', 78%, 50%, 0.94)';
              ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.2; ctx.stroke();
              const fs = fitFont(ctx, ring.text, bw - 20, 18, 12, 1);
              ctx.font = '800 ' + fs + 'px ' + FONT;
              ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(ring.text, 0, 1);
              ctx.restore();
            }
          }
          if (!gg.cleared && gg.announced && gx > fx - 40 && gx < W + 480) {
            const cardCx = clamp(gx, W * 0.34, W * 0.68);
            const cardCy = clamp(gy - 252, 86, gy - 236);
            voiceBadge(ctx, cardCx, cardCy, {
              avatar: gg.gate.kisi, icon: gg.gate.ikon, t,
              tail: 'down', tailX: clamp(gx, cardCx - 90, cardCx + 90), border: gg.gate.renk,
              fallbackTitle: gg.gate.soru, fallbackSub: gg.gate.alt, maxW: Math.min(W - 24, 400)
            });
          }
        }

        const isDuck = (ducking || duckTimer > 0) && foxY <= 4 && phase === 'run';
        const poz = turbo > 0 ? 'mutlu' : foxY > 4 ? 'hava' : phase === 'run' || !api.started ? 'kos' : 'dur';
        const foxScale = clamp(W / 620, 0.9, 1.2);
        ctx.save();
        if (api.invuln && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        if (api.shield) drawShieldAura(ctx, fx + 4, gy - foxY - 28 * foxScale, 44 * foxScale, t);
        if (turbo > 0) ellipse(ctx, fx, gy - foxY - 24 * foxScale, 46, 26, 'rgba(128,255,234,0.34)');
        if (isDuck) { ctx.translate(fx, gy); ctx.scale(1.18, 0.56); drawFox(ctx, 0, 0, foxScale, { t, poz: 'kos', faz: runPhase * 1.4 }); }
        else drawFox(ctx, fx, gy - foxY, foxScale, { t, poz, faz: runPhase, suzul: gliding && foxY > 8 });
        ctx.restore();

        if (speechTimer > 0 && speechText) {
          speechTimer -= dt;
          speechBubble(ctx, fx + 45, gy - 108 * foxScale, 175, 44, speechText, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', tailX: fx + 24, fontSize: 17 });
        }
      });

      this.onStart = () => { phase = 'run'; showRunControls(); };

      return () => {
        api.canvas.removeEventListener('pointerdown', onPointerDown);
        api.canvas.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      };
    }
  };
})();
