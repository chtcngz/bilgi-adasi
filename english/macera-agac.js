/* 5. Ara Oyun · 🐿️ Sincabın Ağaç Ev Şenliği (Etap 5 → 6: Arkadaş ve Yaş)
   100% NON-STOP DOODLE-JUMP TREE CLIMBER ARCADE (3 hearts)!
   Zero quiz pauses! Bounce endlessly upward from branch to branch (springy mushrooms, moving twigs,
   cracking branches), dodge buzzing bees, collect golden acorns, and land on the right glowing
   Friend/Age canopy branch for a Rocket Super-Bounce! */
(() => {
  const { bolumler, kit } = englishMacera;
  const { FONT, PRAISE, clamp, dist, pick, shuffled, rr, ellipse, drawSquirrel, drawAvatar, speechBubble, voiceBadge, drawCritter, drawBee, drawShieldAura } = kit;

  function buildGates() {
    const friendId = pick(['efe', 'zeynep']);
    const friendName = friendId === 'efe' ? 'Efe' : 'Zeynep';
    const otherFriends = ['efe', 'ela', 'zeynep'].filter(k => k !== friendId);
    const agePick = pick([
      { kisi: 'efe', ad: 'Efe', yas: '9', diger: ['8', '10'], ses: 'I’m 9 years old.', ipucu: 'Nine = 9' },
      { kisi: 'ela', ad: 'Ela', yas: '10', diger: ['8', '9'], ses: 'I am 10 years old.', ipucu: 'Ten = 10' }
    ]);
    return shuffled([
      { id: 'dinle-arkadas', ikon: '👂', tr: 'Dinle! Tanıtılan arkadaşın dalına zıpla!',
        soru: 'Dinle! Tanıtılan arkadaşı bul!', alt: 'Doğru dala zıpla!',
        ses: 'This is my friend ' + friendName + '.', kind: 'avatar', evet: friendId, diger: otherFriends,
        adlar: { efe: 'Efe', ela: 'Ela', zeynep: 'Zeynep' }, ipucu: 'Ses ' + friendName + ' diyor!' },
      { id: 'sor-yas', kisi: 'efe', ikon: '🎂 ?', tr: 'Efe’nin yaşını soran dala zıpla!',
        soru: '🎂 Efe’nin yaşını sor!', alt: 'Doğru dala zıpla!',
        kind: 'text', evet: 'How old are you?', diger: ['What is your name?', 'How are you?'], ipucu: 'Kaç yaşındasın? = How old are you?' },
      { id: 'dinle-yas', kisi: agePick.kisi, ikon: '🎂 👂', tr: 'Dinle! ' + agePick.ad + ' kaç yaşında?',
        soru: 'Dinle! ' + agePick.ad + ' kaç yaşında?', alt: 'Doğru yaş dalına zıpla!',
        ses: agePick.ses, kind: 'badge', evet: agePick.yas, diger: agePick.diger, ipucu: agePick.ipucu },
      { id: 'cevap-yas', kisi: 'ela', ikon: '🎂', tr: 'Ela soruyor:', ses: 'How old are you?',
        soru: 'Ela: "How old are you?"', alt: 'Yaşını söyleyen dala zıpla!',
        kind: 'text', evet: 'I’m 9 years old.', diger: ['My name is Efe.', 'Nice to meet you.'], ipucu: '9 yaşındayım = I’m 9 years old.' },
      { id: 'birlikte', ikon: '👫', tr: 'Efe ve Ela ikisi birlikte ne? Doğru dala zıpla!',
        soru: '👫 Efe ve Ela birlikte ne?', alt: 'Doğru dala zıpla!',
        kind: 'text', evet: 'Friends', diger: ['Friend', 'Name'], ipucu: 'Arkadaşlar = Friends' }
    ]).slice(0, 4);
  }

  bolumler[4] = {
    id: 'agac',
    ad: 'Sincabın Ağaç Ev Şenliği',
    simge: '🐿️',
    renk: '#536d27',
    aciklama: 'Hiç durmadan dallardan gökyüzüne tırman! Mantarlarda yüksek zıpla, arılardan kaç ve her katmanda doğru arkadaş/yaş dalına konup roket gibi fırlat!',
    son: 'Ağaç tepesi şampiyonu! Gökyüzüne kadar zıplayıp şenlik bayrağını diktin!',
    baslat(api) {
      const gates = buildGates();
      const GATE_STEP = 980;
      const TOP_Y = -(gates.length * GATE_STEP + 380);

      let state = 'idle'; // idle | climb | done
      let gateIdx = 0;
      let sq = { x: 0, y: 0, vx: 0, vy: 0, dir: 1, tx: null, rocket: 0 };
      let camY = 0;
      let platforms = [], acorns = [], bees = [], powerups = [], gateRows = [];
      let totalAcorns = 0, keys = {}, speechText = '', speechTimer = 0;

      api.setProgress(0, gates.length);

      function buildTree() {
        platforms = []; acorns = []; bees = []; powerups = []; gateRows = [];
        // Ground safety branch
        platforms.push({ fx: 0.5, y: 0, w: 0.85, kind: 'solid' });

        // Create 4 milestone 3-branch answer canopies
        gates.forEach((g, idx) => {
          const gy = -(idx + 1) * GATE_STEP;
          const opts = shuffled([g.evet, ...g.diger]);
          const pads = opts.map((val, lane) => ({
            fx: [0.20, 0.50, 0.80][lane], y: gy, val,
            label: g.kind === 'avatar' ? g.adlar[val] : g.kind === 'badge' ? '🏅 ' + val : val,
            right: val === g.evet, hit: false, passed: false, wrong: false
          }));
          gateRows.push({ y: gy, gate: g, idx, announced: false, cleared: false, pads });
        });

        // Fill climbable branches smoothly from y = -85 all the way to TOP_Y
        let y = -85, prevFx = 0.5;
        let k = 0;
        while (y > TOP_Y) {
          // Leave clean space right at each milestone canopy (95px below & above)
          const nearGate = gateRows.some(gr => Math.abs(y - gr.y) < 95);
          if (!nearGate) {
            const delta = (k % 2 ? 1 : -1) * (0.16 + Math.random() * 0.22);
            const fx = clamp(prevFx + delta, 0.16, 0.84);
            prevFx = fx;
            const roll = Math.random();
            const kind = roll < 0.16 ? 'spring' : roll < 0.38 ? 'move' : roll < 0.52 ? 'crack' : 'solid';
            platforms.push({ fx, y, w: 0.18, kind, vx: kind === 'move' ? (k % 2 ? 0.26 : -0.26) : 0, broken: false });
            if (k % 2 === 0) acorns.push({ fx, y: y - 34, got: false });
            if (k % 6 === 3 && y < -240) bees.push({ fx: 0.5, y: y - 42, phase: k * 1.3, amp: 0.34, hit: false });
            if (k === 11) powerups.push({ fx, y: y - 40, kind: 'shield', got: false });
            if (k === 22) powerups.push({ fx, y: y - 40, kind: 'heart', got: false });
          }
          y -= 86 + (k % 3) * 10;
          k++;
        }
      }

      buildTree();

      let dragging = false;
      function setTargetX(e) {
        sq.tx = clamp(api.pt(e).x, 24, api.W - 24);
      }
      const onDown = e => {
        if (!api.started || api.ended || api.paused || state !== 'climb') return;
        dragging = true; api.canvas.setPointerCapture?.(e.pointerId); setTargetX(e);
      };
      const onMove = e => { if (dragging && state === 'climb') setTargetX(e); };
      const onUp = () => { dragging = false; };
      const onKeyDown = e => { keys[e.code] = true; };
      const onKeyUp = e => { keys[e.code] = false; };

      api.canvas.addEventListener('pointerdown', onDown);
      api.canvas.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      function startClimb() {
        state = 'climb';
        sq.x = api.W * 0.5; sq.y = -32; sq.vx = 0; sq.vy = -660; sq.rocket = 0;
        camY = -api.H * 0.65;
        api.setBanner({ text: '🐿️ Sağa-sola sür · Yukarı tırman!', show: true });
      }

      let skyKey = '', skyGrad = null, rocketSparkCd = 0;
      api.onLoop((dt, t, running) => {
        const W = api.W, H = api.H, ctx = api.ctx;
        if (!sq.x) { sq.x = W * 0.5; sq.y = -32; camY = -H * 0.65; }
        if (sq.rocket > 0) sq.rocket = Math.max(0, sq.rocket - dt);
        if (speechTimer > 0) speechTimer = Math.max(0, speechTimer - dt);

        if (running && state === 'climb') {
          // Horizontal steering (wrap around edges like classic Doodle Jump!)
          let ax = 0;
          if (keys.ArrowLeft || keys.KeyA) ax -= 1;
          if (keys.ArrowRight || keys.KeyD) ax += 1;
          if (ax) { sq.tx = null; sq.vx = ax * 450; }
          else if (sq.tx !== null) {
            const dx = sq.tx - sq.x;
            sq.vx = clamp(dx * 9.5, -480, 480);
            if (Math.abs(dx) < 5) sq.tx = null;
          } else sq.vx *= Math.pow(0.05, dt);

          sq.x += sq.vx * dt;
          if (sq.x < -18) sq.x = W + 18;
          if (sq.x > W + 18) sq.x = -18;
          if (Math.abs(sq.vx) > 15) sq.dir = sq.vx > 0 ? 1 : -1;

          // Gravity & rocket boost
          const prevY = sq.y;
          if (sq.rocket > 0) {
            sq.vy = -740;
            rocketSparkCd -= dt;
            if (rocketSparkCd <= 0) {
              rocketSparkCd = 0.05;
              api.particles.spawn(sq.x, sq.y - camY + 18, 'sparkle', 1, { color: '#ffd43b', speed: 60 });
            }
          } else {
            sq.vy += 1260 * dt;
          }
          sq.y += sq.vy * dt;

          // Moving branches
          for (const pl of platforms) {
            if (pl.vx) {
              pl.fx += pl.vx * dt;
              if (pl.fx < 0.14 || pl.fx > 0.86) pl.vx = -pl.vx;
            }
          }

          // Landing on regular branches (only when falling!)
          if (sq.vy > 0) {
            for (const pl of platforms) {
              if (pl.broken) continue;
              const px = pl.fx * W, pw = clamp(pl.w * W, 92, 160);
              if (Math.abs(sq.x - px) < pw * 0.56 && prevY <= pl.y + 8 && sq.y >= pl.y - 6) {
                sq.y = pl.y - 2;
                if (pl.kind === 'spring') {
                  sq.vy = -940;
                  api.cue('star', { rate: 1.45 });
                  api.particles.spawn(px, pl.y - camY, 'star', 10, { color: '#ff6b9a', speed: 130 });
                } else {
                  sq.vy = -660;
                  api.cue('tap', { rate: 1.15, gain: 0.45 });
                  if (pl.kind === 'crack') {
                    pl.broken = true;
                    api.particles.spawn(px, pl.y - camY, 'dirt', 8, { color: '#9c6640', speed: 110 });
                  }
                }
                break;
              }
            }

            // Landing on 3-Branch Milestone Canopy!
            for (const gr of gateRows) {
              if (gr.cleared) continue;
              if (prevY <= gr.y + 10 && sq.y >= gr.y - 8) {
                // Find closest pad
                let hitPad = null;
                for (const p of gr.pads) {
                  if (Math.abs(sq.x - p.fx * W) < W * 0.16) { hitPad = p; break; }
                }
                if (hitPad && !hitPad.hit) {
                  hitPad.hit = true;
                  sq.y = gr.y - 2;
                  if (hitPad.right) {
                    gr.cleared = true; hitPad.passed = true;
                    sq.vy = -780; sq.rocket = 0.85;
                    const spoken = gr.gate.kind === 'avatar' || gr.gate.kind === 'badge' ? gr.gate.ses : hitPad.val;
                    speechText = hitPad.label; speechTimer = 1.4;
                    api.cue('correct'); api.say(spoken);
                    api.addScore(60, true);
                    api.particles.spawn(hitPad.fx * W, gr.y - camY, 'star', 18, { speed: 170 });
                    api.particles.spawn(hitPad.fx * W, gr.y - camY - 24, 'text', 1, { text: '🚀 ' + pick(PRAISE), color: '#208a4c', size: 22 });
                    gateIdx = Math.max(gateIdx, gr.idx + 1);
                    api.setProgress(gateIdx, gates.length);
                  } else {
                    hitPad.wrong = true;
                    sq.vy = -640; // gentle safety bounce so player can still pick the right branch!
                    api.addMistake();
                    api.loseLife(gr.gate.ipucu + ' -1 ❤️');
                  }
                  break;
                }
              }
            }
          }

          // Announce upcoming canopy smoothly as squirrel approaches!
          const nextGr = gateRows[gateIdx];
          if (nextGr && !nextGr.announced && sq.y < nextGr.y + 440) {
            nextGr.announced = true;
            api.setBanner({ show: false });
            api.askPrompt({ tr: nextGr.gate.tr, en: nextGr.gate.ses });
          }

          // Camera tracks upward smoothly
          const targetCam = sq.y - H * 0.56;
          if (targetCam < camY) camY = targetCam;

          // Collect acorns & powerups
          for (const ac of acorns) {
            if (ac.got) continue;
            if (dist(sq.x, sq.y - 16, ac.fx * W, ac.y) < 40) {
              ac.got = true; totalAcorns++;
              api.addBonus(1, 'Altın Palamutlar 🌰'); api.addScore(15);
              api.cue('star', { rate: 1.05 + (totalAcorns % 6) * 0.08 });
              api.particles.spawn(ac.fx * W, ac.y - camY, 'star', 7, { color: '#ffd43b', speed: 95 });
            }
          }
          for (const pw of powerups) {
            if (pw.got) continue;
            if (dist(sq.x, sq.y - 16, pw.fx * W, pw.y) < 42) {
              pw.got = true;
              if (pw.kind === 'shield') api.grantShield(); else api.gainLife();
              api.addScore(25);
            }
          }

          // Buzzing bees
          for (const b of bees) {
            if (b.hit) continue;
            const bx = (b.fx + Math.sin(t * 2.6 + b.phase) * b.amp) * W;
            if (dist(sq.x, sq.y - 16, bx, b.y) < 34) {
              b.hit = true;
              if (sq.vy > 0 && sq.y < b.y) {
                // Mario stomp bounce on bee!
                sq.vy = -720; api.addScore(30, true); api.cue('pop', { rate: 1.4 });
                api.particles.spawn(bx, b.y - camY, 'star', 10, { color: '#ffd43b', speed: 120 });
              } else {
                api.loseLife('Kızgın arı! -1 ❤️');
                api.particles.spawn(bx, b.y - camY, 'sparkle', 10, { color: '#ff6b6b', speed: 120 });
              }
            }
          }

          // Rescue bounce if fallen below bottom of camera (-1 heart, keeps game flowing!)
          if (sq.y - camY > H + 30) {
            if (api.loseLife('Düşme! -1 ❤️')) {
              sq.y = camY + H - 80;
              sq.vy = -880;
            }
          }

          // Win at top of giant treehouse!
          if (sq.y <= TOP_Y + 90 || gateIdx >= gates.length) {
            state = 'done';
            api.finishGame({ bonusAd: 'Altın Palamutlar 🌰', bonusVal: totalAcorns });
          }
        }

        // Draw climbing sky & giant tree trunks (cached gradient)
        const prog = clamp(-camY / Math.abs(TOP_Y), 0, 1);
        const hi = prog > 0.65 ? 'hi' : 'lo';
        const kSky = hi + ':' + H;
        if (kSky !== skyKey || !skyGrad) {
          skyKey = kSky;
          skyGrad = ctx.createLinearGradient(0, 0, 0, H);
          skyGrad.addColorStop(0, prog > 0.65 ? '#3588e8' : '#6cc4f7');
          skyGrad.addColorStop(1, prog > 0.65 ? '#bfe7ff' : '#c9efb1');
        }
        ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, W, H);

        // Scrolling tree trunk edges
        const trW = clamp(W * 0.08, 22, 54);
        ctx.fillStyle = '#6f4728'; ctx.fillRect(0, 0, trW, H); ctx.fillRect(W - trW, 0, trW, H);
        ctx.fillStyle = '#8b5a34';
        for (let i = 0; i < 10; i++) {
          const by = ((i * 110 - camY * 0.6) % (H + 110) + (H + 110)) % (H + 110) - 55;
          rr(ctx, 4, by, trW - 10, 44, 6); ctx.fill();
          rr(ctx, W - trW + 6, by + 35, trW - 10, 44, 6); ctx.fill();
        }

        // Draw platforms
        for (const pl of platforms) {
          if (pl.broken) continue;
          const sy = pl.y - camY; if (sy < -40 || sy > H + 40) continue;
          const px = pl.fx * W, pw = clamp(pl.w * W, 92, 160);
          rr(ctx, px - pw / 2, sy, pw, 16, 8);
          ctx.fillStyle = pl.kind === 'crack' ? '#c89b6e' : pl.kind === 'move' ? '#4fb3c9' : '#58a846';
          ctx.fill(); ctx.strokeStyle = '#2d5724'; ctx.lineWidth = 2.4; ctx.stroke();
          if (pl.kind === 'spring') {
            // Red spotted bounce mushroom on branch!
            ctx.fillStyle = '#fff5df'; ctx.fillRect(px - 6, sy - 10, 12, 12);
            ctx.beginPath(); ctx.arc(px, sy - 10, 18, Math.PI, 0); ctx.closePath();
            ctx.fillStyle = '#e5484d'; ctx.fill(); ctx.strokeStyle = '#7a1214'; ctx.lineWidth = 2; ctx.stroke();
            ellipse(ctx, px - 7, sy - 18, 3, 3, '#fff'); ellipse(ctx, px + 6, sy - 16, 3, 3, '#fff');
          }
        }

        // Draw 3-Branch Milestone Canopies + voiceBadge!
        for (const gr of gateRows) {
          const sy = gr.y - camY;
          if (sy >= -80 && sy <= H + 80) {
            for (const p of gr.pads) {
              const px = p.fx * W, pw = clamp(W * 0.27, 118, 215);
              ctx.save();
              if (p.wrong) ctx.globalAlpha = 0.3;
              rr(ctx, px - pw / 2, sy, pw, 22, 11);
              ctx.fillStyle = p.passed ? '#2fb36b' : '#e6a832'; ctx.fill();
              ctx.strokeStyle = '#5c3416'; ctx.lineWidth = 2.6; ctx.stroke();
              if (gr.gate.kind === 'avatar') {
                drawAvatar(ctx, p.val, px, sy - 24, 24, '#fff');
              }
              speechBubble(ctx, px, sy + 11, pw - 4, 36, p.label, { bg: p.passed ? '#2fb36b' : '#fffdf4', border: '#6c421d', color: p.passed ? '#fff' : '#1c3a3a', tail: 'none', fontSize: 17, r: 12 });
              ctx.restore();
            }
          }
          if (!gr.cleared && gr.announced && sy > -240 && sy < H + 260) {
            voiceBadge(ctx, W * 0.5, clamp(sy - 68, 90, H - 140), {
              avatar: gr.gate.kisi || '', icon: gr.gate.ikon, t,
              tail: 'down', border: '#536d27', subColor: '#3f5a1a',
              fallbackTitle: gr.gate.soru, fallbackSub: gr.gate.alt, maxW: Math.min(W - 24, 420)
            });
          }
        }

        // Acorns, powerups & buzzing bees
        for (const ac of acorns) {
          if (ac.got) continue; const sy = ac.y - camY; if (sy < -30 || sy > H + 30) continue;
          drawCritter(ctx, ac.fx * W, sy, 'palamut', t);
        }
        for (const pw of powerups) {
          if (pw.got) continue; const sy = pw.y - camY; if (sy < -30 || sy > H + 30) continue;
          const px = pw.fx * W;
          ellipse(ctx, px, sy, 20, 20, pw.kind === 'shield' ? '#3b9ce6' : '#ff6b9a', '#fff', 2.4);
          ctx.font = '800 18px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(pw.kind === 'shield' ? '🛡️' : '💖', px, sy + 1);
        }
        for (const b of bees) {
          if (b.hit) continue; const sy = b.y - camY; if (sy < -30 || sy > H + 30) continue;
          const bx = (b.fx + Math.sin(t * 2.6 + b.phase) * b.amp) * W;
          drawBee(ctx, bx, sy, t, Math.cos(t * 2.6 + b.phase) >= 0 ? 1 : -1);
        }

        // Squirrel hero!
        const sqSy = sq.y - camY;
        const sc = clamp(W / 680, 0.85, 1.12);
        ctx.save();
        if (api.invuln && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        if (api.shield) drawShieldAura(ctx, sq.x, sqSy - 18 * sc, 42 * sc, t);
        if (sq.rocket > 0) ellipse(ctx, sq.x, sqSy - 12 * sc, 40, 40, 'rgba(255,212,59,0.36)');
        ctx.translate(sq.x, sqSy); ctx.scale(sq.dir, 1);
        drawSquirrel(ctx, 0, 0, sc, { t });
        ctx.restore();

        if (speechTimer > 0 && speechText) {
          speechBubble(ctx, sq.x, sqSy - 66 * sc, 175, 38, speechText, { bg: '#fffdf2', border: '#229958', color: '#1b6e42', fontSize: 16 });
        }
      });

      this.onStart = () => startClimb();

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
