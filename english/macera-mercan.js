/* 4. Ara Oyun · 🐢 Kaplumbağanın Mercan Telsizi (Etap 4 → 5: Hal Hatır)
   SIDE-SCROLLING UNDERWATER ARCADE SWIMMER featuring the Elif Ba Turtle (honeycomb shell, yellow
   scarf, big sparkling eyes) with authentic flipper-kick swim glides! Swim forward through coral
   pillars, bobbing jellyfish, pulsing spiky pufferfish & pearl arcs — and pass right through
   non-stop glowing Bubble-Ring Gates (3 vertical lanes!) with ultra-short voice/symbol cues! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, PRAISE, clamp, dist, pick, shuffled, rr, ellipse, drawTurtle, speechBubble, voiceBadge, drawCoralPillar, drawShieldAura, fitFont } = kit;

  const GATES = [
    {
      x: 1550, kisi: 'zeynep', ikon: '💬', tr: 'Zeynep soruyor:', ses: 'How are you?',
      soru: 'Zeynep: "How are you?"', alt: 'Harika olduğunu söyle!',
      evet: ['I am great!'], diger: ['Good night!', 'Goodbye!'],
      ipucu: 'Harikayım = I am great!'
    },
    {
      x: 3200, kisi: 'ela', ikon: '❓', tr: 'Ela’ya ya sen diye sor!',
      soru: 'Şimdi Ela’ya “Ya sen?” diye sor!', alt: 'Doğru baloncuktan yüz!',
      evet: ['And you?'], diger: ['Welcome!', 'Good morning!'],
      ipucu: 'Ya sen? = And you?'
    },
    {
      x: 4850, kisi: 'efe', ikon: '💬', tr: 'Efe’ye nasılsın diye sor!',
      soru: 'Efe’ye “Nasılsın?” diye sor!', alt: 'Doğru baloncuktan yüz!',
      evet: ['How are you?'], diger: ['What is your name?', 'How old are you?'],
      ipucu: 'Nasılsın? = How are you?'
    },
    {
      x: 6500, kisi: 'ela', ikon: '💬', tr: 'Ela soruyor:', ses: 'And you?',
      soru: 'Ela: "And you?"', alt: '“İyiyim, teşekkürler” diye cevapla!',
      evet: ['I am fine, thank you.'], diger: ['See you tomorrow!', 'Nice to meet you.'],
      ipucu: 'İyiyim, teşekkürler = I am fine, thank you.'
    }
  ];
  const ECHO_WORDS = ['How are you?', 'I am great!', 'I am good.', 'I am okay.', 'And you?'];
  const TOTAL_DIST = GATES[GATES.length - 1].x + 420;

  bolumler[3] = {
    id: 'mercan',
    ad: 'Kaplumbağanın Mercan Telsizi',
    simge: '🐢',
    renk: '#0e6e7d',
    aciklama: '3 canla mercan resifinde ileri doğru yüz! Mercan kemerleri, denizanası ve dikenli balon balıklarından kaç; ışıklı doğru söz geçitlerinden geç!',
    son: 'Harika yüzücü! Tek dalışta bütün mercan geçitlerini aşıp arkadaşlarına ulaştın!',
    baslat(api) {
      let scrollX = 0;
      let gateIdx = 0;
      let phase = 'idle'; // idle | swim | done
      // Authentic side-scrolling turtle swimming state (vertical buoyancy + rhythmic flipper stroke)
      let turtle = { y: 0, vy: 0, targetY: null, stroke: 0, tuck: 0, gladTimer: 0, turbo: 0 };
      let pillars = [], jellies = [], puffers = [], pearls = [], shells = [], hearts = [], powerups = [], turboRings = [], gateRings = [];
      let fishes = [], ambientBubbles = Array.from({ length: 22 }, () => ({ fx: Math.random(), fy: Math.random(), r: 3 + Math.random() * 5, spd: 20 + Math.random() * 24 }));
      let totalPearls = 0, keys = {}, speechText = '', speechTimer = 0;

      api.setProgress(0, GATES.length);

      function buildOcean() {
        pillars = []; jellies = []; puffers = []; pearls = []; shells = []; hearts = []; powerups = []; turboRings = []; gateRings = [];
        const laneFys = [0.34, 0.56, 0.78];

        // Build 4 non-stop Bubble-Ring Gates along the scrolling ocean
        GATES.forEach((g, idx) => {
          const opts = shuffled([...g.evet.slice(0, 1), ...g.diger.slice(0, 2)]);
          if (opts.length < 3 && g.evet.length > 1) opts.push(g.evet[1]);
          const rings = shuffled(opts).slice(0, 3).map((text, lane) => ({
            text, right: g.evet.includes(text), fy: laneFys[lane], hit: false, passed: false,
            hue: [195, 290, 38][lane]
          }));
          gateRings.push({ x: g.x, gate: g, idx, announced: false, cleared: false, rings });
        });

        // Build rich side-scrolling underwater obstacles & pearl streams with generous 420px gate buffers!
        for (let s = 0; s < GATES.length; s++) {
          const startX = s === 0 ? 520 : GATES[s - 1].x + 420;
          const endX = GATES[s].x - 420;
          let x = startX;
          let k = 0;
          while (x < endX) {
            const pat = ['pillar', 'jelly', 'puffer', 'arc'][k % 4];
            k++;
            if (pat === 'pillar') {
              const gapFy = 0.42 + (k % 3) * 0.14;
              pillars.push({ x, gapFy, gapH: 142, w: 50, hit: false });
              pearls.push({ x: x - 40, fy: gapFy, got: false }, { x, fy: gapFy, got: false }, { x: x + 40, fy: gapFy, got: false });
              x += 300;
            } else if (pat === 'jelly') {
              jellies.push({ x, baseFy: 0.48 + (k % 2 ? 0.12 : -0.10), amp: 70, phase: k * 1.4, hit: false });
              pearls.push({ x, fy: k % 2 ? 0.34 : 0.72, got: false }, { x: x + 55, fy: k % 2 ? 0.34 : 0.72, got: false });
              x += 250;
            } else if (pat === 'puffer') {
              puffers.push({ x, fy: 0.40 + (k % 3) * 0.16, phase: k * 1.8, hit: false });
              pearls.push({ x, fy: k % 3 === 0 ? 0.70 : 0.36, got: false });
              x += 255;
            } else {
              for (let i = 0; i < 4; i++) {
                pearls.push({ x: x + i * 48, fy: 0.54 + Math.sin(i * 0.9) * 0.16, got: false });
              }
              jellies.push({ x: x + 95, baseFy: 0.36, amp: 55, phase: k, hit: false });
              x += 290;
            }
            if (k === 2) shells.push({ x: x - 110, fy: 0.56, word: pick(ECHO_WORDS), got: false });
          }
          if (s === 2) hearts.push({ x: startX + 380, fy: 0.48, got: false });
          if (s === 1) powerups.push({ x: startX + 240, fy: 0.52, kind: 'shield', got: false });
          if (s === 3) powerups.push({ x: startX + 240, fy: 0.52, kind: 'magnet', got: false });
          turboRings.push({ x: startX + 120, fy: s % 2 ? 0.42 : 0.64, got: false });
        }

        fishes = Array.from({ length: 8 }, (_, i) => ({
          x: Math.random() * 800, fy: 0.28 + (i % 5) * 0.12, spd: 35 + i * 9, col: ['#ffb703', '#ff85b3', '#90e0ef'][i % 3]
        }));
      }

      buildOcean();

      const turtleScreenX = () => Math.round(clamp(api.W * 0.22, 82, 185));
      const minY = () => 136;
      const maxY = () => api.H - 46;

      let dragging = false;
      function steerTo(e) {
        turtle.targetY = clamp(api.pt(e).y, minY(), maxY());
      }
      const onDown = e => {
        if (!api.started || api.ended || phase !== 'swim') return;
        dragging = true;
        api.canvas.setPointerCapture?.(e.pointerId);
        steerTo(e);
        // playful upward/toward-finger flipper kick burst!
        const dir = turtle.targetY < turtle.y ? -1 : 1;
        turtle.vy += dir * 95;
        turtle.stroke += 1.4;
        api.cue('tap', { gain: 0.25, rate: 1.35 });
      };
      const onMove = e => { if (dragging && phase === 'swim') steerTo(e); };
      const onUp = () => { dragging = false; };
      const onKeyDown = e => { keys[e.code] = true; };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      let seaGradH = 0, seaGrad = null;
      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, ctx = api.ctx, tx = turtleScreenX();
        if (!turtle.y) turtle.y = H * 0.54;
        if (turtle.tuck > 0) turtle.tuck = Math.max(0, turtle.tuck - dt * 1.8);
        if (turtle.gladTimer > 0) turtle.gladTimer = Math.max(0, turtle.gladTimer - dt);
        if (turtle.turbo > 0) turtle.turbo = Math.max(0, turtle.turbo - dt);

        if (running && phase === 'swim') {
          // Check if approaching an uncleared Bubble-Ring Gate → gently ease speed for clean reading & steering
          const nextGate = gateRings[gateIdx];
          const distToGate = nextGate ? (nextGate.x - scrollX) : 9999;
          const nearGate = distToGate > -40 && distToGate < 520;

          if (nextGate && !nextGate.announced && distToGate < 640) {
            nextGate.announced = true;
            api.setBanner({ show: false });
            api.askPrompt({ tr: nextGate.gate.tr, en: nextGate.gate.ses });
          }

          // Side-scrolling forward speed with authentic rhythmic turtle flipper-kick surge!
          turtle.stroke += dt * (turtle.turbo > 0 ? 11.5 : 7.8);
          const kickSurge = 0.80 + Math.max(0, Math.sin(turtle.stroke)) * 0.36;
          const baseSpd = (198 + gateIdx * 20) * (nearGate ? 0.66 : 1) * (turtle.turbo > 0 ? 1.38 : 1);
          scrollX += baseSpd * kickSurge * dt;

          // Smooth turtle vertical swimming physics
          let ay = 0;
          if (keys.ArrowUp || keys.KeyW || keys.Space) { turtle.targetY = null; ay = -780; }
          else if (keys.ArrowDown || keys.KeyS) { turtle.targetY = null; ay = 780; }
          else if (turtle.targetY !== null) {
            const dy = turtle.targetY - turtle.y;
            ay = clamp(dy * 10.5, -780, 780);
            if (Math.abs(dy) < 6) turtle.targetY = null;
          } else {
            // gentle buoyant water float
            ay = Math.sin(t * 2.4) * 38;
          }
          turtle.vy = (turtle.vy + ay * dt) * Math.pow(0.08, dt);
          turtle.y = clamp(turtle.y + turtle.vy * dt, minY(), maxY());

          if (Math.sin(turtle.stroke) > 0.88 && Math.random() < 0.32) {
            api.particles.spawn(tx - 26, turtle.y + 4, 'bubble', 1, { size: 4 });
          }

          // Coral pillar collisions
          for (const pl of pillars) {
            const px = tx + (pl.x - scrollX);
            if (!pl.hit && Math.abs(px - tx) < pl.w * 0.5 + 20) {
              const gapY = pl.gapFy * H;
              if (turtle.y < gapY - pl.gapH / 2 + 14 || turtle.y > gapY + pl.gapH / 2 - 14) {
                pl.hit = true; turtle.tuck = 1;
                api.loseLife('Mercana çarptın! -1 ❤️');
                api.particles.spawn(tx, turtle.y, 'bubble', 10, { speed: 120 });
              }
            }
          }

          // Jellyfish collisions
          for (const j of jellies) {
            const jx = tx + (j.x - scrollX);
            const jy = j.baseFy * H + Math.sin(t * 2.6 + j.phase) * j.amp;
            if (!j.hit && dist(tx, turtle.y, jx, jy) < 38) {
              j.hit = true; turtle.tuck = 1;
              api.loseLife('Denizanası! -1 ❤️');
              api.particles.spawn(jx, jy, 'bubble', 10, { speed: 120 });
            }
          }

          // Pulsing spiky pufferfish collisions
          for (const pf of puffers) {
            const px = tx + (pf.x - scrollX), py = pf.fy * H;
            const puff = Math.max(0, Math.sin(t * 2.2 + pf.phase));
            const pr = 18 + puff * 18;
            if (!pf.hit && puff > 0.32 && dist(tx, turtle.y, px, py) < pr + 20) {
              pf.hit = true; turtle.tuck = 1;
              api.loseLife('Dikenli balon balığı! -1 ❤️');
              api.particles.spawn(px, py, 'sparkle', 10, { color: '#ffd43b', speed: 130 });
            }
          }

          // Pearls, Echo Shells & Hearts
          for (const pr of pearls) {
            if (pr.got) continue;
            if (api.magnet) {
              const px0 = tx + (pr.x - scrollX), py0 = pr.fy * H;
              if (dist(tx, turtle.y, px0, py0) < 220) {
                pr.x += (scrollX - pr.x) * Math.min(1, dt * 7);
                pr.fy += (turtle.y / H - pr.fy) * Math.min(1, dt * 7);
              }
            }
            const px = tx + (pr.x - scrollX), py = pr.fy * H + Math.sin(t * 3.5 + pr.x) * 5;
            if (dist(tx, turtle.y, px, py) < 42) {
              pr.got = true; totalPearls++;
              api.addBonus(1, 'İnciler 🫧'); api.addScore(15);
              api.cue('star', { rate: 1.05 + (totalPearls % 5) * 0.08 });
              api.particles.spawn(px, py, 'star', 7, { color: '#fff3a8', speed: 95 });
            }
          }
          for (const pw of powerups) {
            if (pw.got) continue;
            const px = tx + (pw.x - scrollX), py = pw.fy * H + Math.sin(t * 3.5) * 6;
            if (dist(tx, turtle.y, px, py) < 44) {
              pw.got = true;
              if (pw.kind === 'shield') api.grantShield(); else api.grantMagnet(7);
              api.particles.spawn(px, py, 'star', 10, { color: '#4dabf7', speed: 120 });
            }
          }
          for (const sh of shells) {
            if (sh.got) continue;
            const sx = tx + (sh.x - scrollX), sy = sh.fy * H + Math.sin(t * 3) * 6;
            if (dist(tx, turtle.y, sx, sy) < 44) {
              sh.got = true; turtle.turbo = 2.0; api.addScore(25);
              api.cue('pop', { rate: 1.3 }); api.say(sh.word);
              speechText = sh.word; speechTimer = 1.1;
              api.particles.spawn(sx, sy, 'star', 10, { color: '#80ffea', speed: 120 });
            }
          }
          for (const tr of turboRings) {
            if (tr.got) continue;
            const rx = tx + (tr.x - scrollX), ry = tr.fy * H;
            if (Math.abs(rx - tx) < 32 && Math.abs(ry - turtle.y) < 42) {
              tr.got = true; turtle.turbo = 2.0; api.addScore(25, true);
              api.cue('start', { rate: 1.4, gain: 0.7 });
              api.particles.spawn(rx, ry, 'sparkle', 12, { color: '#80ffea', speed: 150 });
              api.particles.spawn(rx, ry - 20, 'text', 1, { text: '⚡ TURBO! +25', color: '#80ffea', size: 18 });
            }
          }
          for (const ht of hearts) {
            if (ht.got) continue;
            const hx = tx + (ht.x - scrollX), hy = ht.fy * H + Math.sin(t * 3.5) * 6;
            if (dist(tx, turtle.y, hx, hy) < 44) { ht.got = true; api.gainLife(); api.addScore(25); }
          }

          // NON-STOP BUBBLE-RING GATES!
          for (const gr of gateRings) {
            if (gr.cleared) continue;
            const gx = tx + (gr.x - scrollX);
            if (Math.abs(gx - tx) < 46) {
              for (const ring of gr.rings) {
                const ry = ring.fy * H;
                if (!ring.hit && Math.abs(turtle.y - ry) < 46) {
                  ring.hit = true;
                  if (ring.right) {
                    gr.cleared = true;
                    ring.passed = true;
                    turtle.gladTimer = 1.2;
                    turtle.turbo = 1.2;
                    const spoken = gr.gate.turkce ? gr.gate.ses : ring.text;
                    speechText = ring.text; speechTimer = 1.4;
                    api.cue('correct'); api.say(spoken);
                    api.addScore(60, true);
                    api.particles.spawn(gx, ry, 'star', 16, { speed: 165, lift: 35 });
                    api.particles.spawn(gx, ry - 20, 'text', 1, { text: pick(PRAISE), color: '#fff3a8', size: 22 });
                    gateIdx = Math.max(gateIdx, gr.idx + 1);
                    api.setProgress(gateIdx, GATES.length);
                    api.setBanner({ text: '🐢 ' + gateIdx + '/' + GATES.length + ' · Yüzmeye devam!', show: true });
                  } else {
                    gr.cleared = true;
                    turtle.tuck = 1;
                    api.addMistake();
                    api.loseLife(gr.gate.ipucu + ' -1 ❤️');
                    gateIdx = Math.max(gateIdx, gr.idx + 1);
                    api.setProgress(gateIdx, GATES.length);
                  }
                  break;
                }
              }
            } else if (gx < tx - 65 && !gr.cleared) {
              // missed all rings -> gentle move on
              gr.cleared = true;
              gateIdx = Math.max(gateIdx, gr.idx + 1);
              api.setProgress(gateIdx, GATES.length);
              api.setBanner({ text: '🐢 ' + gateIdx + '/' + GATES.length + ' · İleri yüz!', show: true });
            }
          }

          if (scrollX >= TOTAL_DIST) {
            phase = 'done';
            api.finishGame({ bonusAd: 'İnciler 🫧', bonusVal: totalPearls });
          }
        } else if (!api.started) {
          turtle.stroke += dt * 4.5;
        }

        // --- DRAW SCROLLING OCEAN REEF (cached gradient + batched beams/bubbles) ---
        if (seaGradH !== H || !seaGrad) {
          seaGradH = H;
          seaGrad = ctx.createLinearGradient(0, 0, 0, H);
          seaGrad.addColorStop(0, '#1ab7c7'); seaGrad.addColorStop(0.55, '#0d7e99'); seaGrad.addColorStop(1, '#084b66');
        }
        ctx.fillStyle = seaGrad; ctx.fillRect(0, 0, W, H);

        // parallax sunbeams (single batched path, zero per-frame gradient allocations)
        ctx.fillStyle = 'rgba(210,255,255,0.09)';
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const bx = ((i * 260 - scrollX * 0.15) % (W + 260) + (W + 260)) % (W + 260) - 80;
          ctx.moveTo(bx - 18, 0); ctx.lineTo(bx + 26, 0); ctx.lineTo(bx + 95, H); ctx.lineTo(bx - 5, H); ctx.closePath();
        }
        ctx.fill();

        // background scrolling fish
        for (const f of fishes) {
          f.x -= (f.spd + (phase === 'swim' ? 40 : 0)) * dt;
          if (f.x < -30) f.x = W + 30;
          const fy = f.fy * H + Math.sin(t * 3 + f.spd) * 5;
          ctx.save(); ctx.translate(f.x, fy); ctx.fillStyle = f.col; ctx.globalAlpha = 0.65;
          ctx.beginPath(); ctx.ellipse(0, 0, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(18, -6); ctx.lineTo(18, 6); ctx.closePath(); ctx.fill();
          ctx.restore();
        }

        // scrolling seabed & swaying kelp
        ctx.fillStyle = '#d9be8b';
        ctx.beginPath(); ctx.moveTo(0, H - 24);
        for (let x = 0; x <= W + 40; x += 40) ctx.lineTo(x, H - 24 + Math.sin((x + scrollX * 0.5) * 0.02) * 8);
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
        for (let i = 0; i < 8; i++) {
          const kx = ((i * 150 - scrollX * 0.55) % (W + 150) + (W + 150)) % (W + 150) - 40;
          const sway = Math.sin(t * 2.4 + i) * 7;
          ctx.strokeStyle = i % 2 ? '#ff758f' : '#2ec4b6'; ctx.lineWidth = 8; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(kx, H - 16); ctx.quadraticCurveTo(kx + sway, H - 52, kx + sway * 1.4, H - 72 - (i % 3) * 14); ctx.stroke();
        }

        // ambient bubbles (single batched stroke)
        ctx.strokeStyle = 'rgba(255,255,255,0.38)'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        const bubCount = api.lowPower ? 12 : ambientBubbles.length;
        for (let i = 0; i < bubCount; i++) {
          const ab = ambientBubbles[i];
          ab.fy -= (ab.spd / H) * dt; if (ab.fy < -0.05) { ab.fy = 1.05; ab.fx = Math.random(); }
          const bx = ab.fx * W, by = ab.fy * H;
          ctx.moveTo(bx + ab.r, by);
          ctx.arc(bx, by, ab.r, 0, Math.PI * 2);
        }
        ctx.stroke();

        // organic branching coral reef arches!
        for (const pl of pillars) {
          const px = tx + (pl.x - scrollX); if (px < -70 || px > W + 70) continue;
          const gapY = pl.gapFy * H, topH = Math.max(0, gapY - pl.gapH / 2), botY = gapY + pl.gapH / 2;
          drawCoralPillar(ctx, px, topH, botY, pl.w, H, t);
        }
        for (const pw of powerups) {
          if (pw.got) continue; const px = tx + (pw.x - scrollX); if (px < -30 || px > W + 30) continue;
          const py = pw.fy * H + Math.sin(t * 3.5) * 6;
          ellipse(ctx, px, py, 20, 20, pw.kind === 'shield' ? '#3b9ce6' : '#ff6b9a', '#fff', 2.4);
          ctx.font = '800 18px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(pw.kind === 'shield' ? '🛡️' : '🧲', px, py + 1);
        }

        // golden turbo current rings!
        for (const tr of turboRings) {
          if (tr.got) continue; const rx = tx + (tr.x - scrollX); if (rx < -40 || rx > W + 40) continue;
          const ry = tr.fy * H;
          ctx.save(); ctx.translate(rx, ry);
          ctx.strokeStyle = '#80ffea'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.ellipse(0, 0, 14, 34, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(0, 0, 10, 28, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }
        // pearls, shells, hearts
        for (const pr of pearls) {
          if (pr.got) continue; const px = tx + (pr.x - scrollX); if (px < -25 || px > W + 25) continue;
          const py = pr.fy * H + Math.sin(t * 3.5 + pr.x) * 5;
          ellipse(ctx, px, py, 11, 11, '#fff9db', '#e2b73b', 2); ellipse(ctx, px - 3, py - 3, 3, 3, '#fff');
        }
        for (const sh of shells) {
          if (sh.got) continue; const sx = tx + (sh.x - scrollX); if (sx < -30 || sx > W + 30) continue;
          const sy = sh.fy * H + Math.sin(t * 3) * 6;
          ellipse(ctx, sx, sy, 22, 18, '#ffd6a5', '#9c5221', 2.2);
          ctx.font = '800 18px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🐚', sx, sy + 1);
        }
        for (const ht of hearts) {
          if (ht.got) continue; const hx = tx + (ht.x - scrollX); if (hx < -30 || hx > W + 30) continue;
          ctx.font = '26px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('💖', hx, ht.fy * H + Math.sin(t * 3.5) * 6);
        }

        // pulsing spiky pufferfish
        for (const pf of puffers) {
          const px = tx + (pf.x - scrollX); if (px < -60 || px > W + 60) continue;
          const py = pf.fy * H, puff = Math.max(0, Math.sin(t * 2.2 + pf.phase)), r = 17 + puff * 18;
          ctx.save(); ctx.translate(px, py);
          if (puff > 0.32) {
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.6;
            for (let k = 0; k < 10; k++) {
              const a = (k / 10) * Math.PI * 2 + t;
              ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r - 2), Math.sin(a) * (r - 2)); ctx.lineTo(Math.cos(a) * (r + 9), Math.sin(a) * (r + 9)); ctx.stroke();
            }
          }
          ellipse(ctx, 0, 0, r, r * 0.92, puff > 0.32 ? '#ffb703' : '#f4d35e', '#7a4b00', 2.2);
          ellipse(ctx, -r * 0.3, -r * 0.15, 3, 3, '#24140c'); ellipse(ctx, r * 0.3, -r * 0.15, 3, 3, '#24140c');
          ellipse(ctx, 0, r * 0.2, 4, 3, '#c8553d');
          ctx.restore();
        }

        // bobbing jellyfish
        for (const j of jellies) {
          const jx = tx + (j.x - scrollX); if (jx < -50 || jx > W + 50) continue;
          const jy = j.baseFy * H + Math.sin(t * 2.6 + j.phase) * j.amp;
          ctx.save(); ctx.translate(jx, jy);
          ctx.strokeStyle = 'rgba(255,160,210,0.85)'; ctx.lineWidth = 2.5;
          for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 9, 4); ctx.quadraticCurveTo(k * 9 + Math.sin(t * 6 + k) * 5, 16, k * 10, 26); ctx.stroke(); }
          ctx.beginPath(); ctx.arc(0, 4, 18, Math.PI, 0); ctx.closePath();
          ctx.fillStyle = 'rgba(255,130,195,0.85)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          ellipse(ctx, -5, -2, 2.2, 2.2, '#3a1630'); ellipse(ctx, 5, -2, 2.2, 2.2, '#3a1630');
          ctx.restore();
        }

        // NON-STOP BUBBLE-RING GATES with glowing coral lane dividers!
        for (const gr of gateRings) {
          const gx = tx + (gr.x - scrollX);
          if (gx >= -140 && gx <= W + 140) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
            for (const dy of [0.45, 0.67]) {
              ctx.beginPath(); ctx.moveTo(gx - 78, dy * H); ctx.lineTo(gx + 78, dy * H); ctx.stroke();
            }
            ctx.restore();
            for (const ring of gr.rings) {
              const ry = ring.fy * H;
              ctx.save(); ctx.translate(gx, ry);
              if (gr.cleared && !ring.passed) ctx.globalAlpha = 0.25;
              const bw = 176, bh = 56;
              rr(ctx, -bw / 2, -bh / 2, bw, bh, 28);
              ctx.fillStyle = ring.passed ? '#2fb36b' : 'hsla(' + ring.hue + ', 82%, 56%, 0.92)';
              ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.2; ctx.stroke();
              const fs = fitFont(ctx, ring.text, bw - 22, 18, 12, 1);
              ctx.font = '800 ' + fs + 'px ' + FONT;
              ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(ring.text, 0, 1);
              ctx.restore();
            }
          }
          // In-world voice badge riding directly above the 3 approaching bubble lanes!
          if (!gr.cleared && gr.announced && gx > tx - 40 && gx < W + 480) {
            const cardCx = clamp(gx, W * 0.36, W * 0.66);
            const cardCy = clamp(gr.rings[0].fy * H - 68, 92, 148);
            voiceBadge(ctx, cardCx, cardCy, {
              avatar: gr.gate.kisi, icon: gr.gate.ikon, t,
              tail: 'down', tailX: clamp(gx, cardCx - 100, cardCx + 100),
              border: '#19a9bd', subColor: '#0e6e7d',
              fallbackTitle: gr.gate.soru, fallbackSub: gr.gate.alt, maxW: Math.min(W - 24, 410)
            });
          }
        }

        // Bottom ocean progress bar
        if (api.started) {
          const bw = clamp(W * 0.5, 200, 360), bx = W * 0.5 - bw / 2, by = H - 22;
          rr(ctx, bx, by, bw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill();
          rr(ctx, bx + 2, by + 2, Math.max(8, (bw - 4) * clamp(scrollX / TOTAL_DIST, 0, 1)), 8, 4); ctx.fillStyle = '#51cf66'; ctx.fill();
          GATES.forEach(g => ellipse(ctx, bx + bw * (g.x / TOTAL_DIST), by + 6, 4.5, 4.5, scrollX >= g.x ? '#ffd43b' : '#fff', '#184c39', 1.4));
        }

        // Elif Ba Sea Turtle!
        const sc = clamp(W / 660, 0.88, 1.15);
        const pitchAngle = clamp(turtle.vy / 480, -0.45, 0.45);
        ctx.save();
        if (api.invuln && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        if (api.shield) drawShieldAura(ctx, tx + 4, turtle.y, 46 * sc, t);
        if (turtle.turbo > 0) ellipse(ctx, tx, turtle.y, 48, 30, 'rgba(128,255,234,0.34)');
        drawTurtle(ctx, tx, turtle.y, sc, {
          t, angle: pitchAngle, stroke: turtle.stroke, tuck: turtle.tuck,
          glad: turtle.gladTimer > 0, hurt: turtle.tuck > 0.2
        });
        ctx.restore();

        if (speechTimer > 0 && speechText) {
          speechTimer -= dt;
          speechBubble(ctx, tx + 42, turtle.y - 54 * sc, 190, 40, speechText, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', fontSize: 16 });
        }
      });

      this.onStart = () => {
        phase = 'swim';
        api.setBanner({ text: '🐢 0/' + GATES.length + ' · Dokun/↑↓ ile yüz!', show: true });
      };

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
