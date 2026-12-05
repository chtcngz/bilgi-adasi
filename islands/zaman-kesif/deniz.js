// 🧭 Pîrî Reis'in Haritası: directions, the compass, the Kıble and maps (facts: bilgiler.js › deniz).
//   🔍 Keşfet       the sun crosses the sea (sunrise in the east, noon's shadow to the north, sunset in the west), the
//                   Kutup Yıldızı at night, a compass, the letters K D G B (and KD GD GB KB) put on the rose by hand,
//                   the mosque's mihrab pointing to the Kâbe, and Pîrî Reis's map
//   🧭 Pusula Ustası a clue ("güneşin battığı yön") and the needle turned to it; the letters put on an empty rose
//   🦜 Papağan Nereye? the parrot flies to an islet and the child names the direction, or the other way round
//   🌲 Doğanın İpuçları  north found without a compass: a mossy rock, an anthill's door, the snow left on a roof, a
//                   pole's noon shadow, the sun, the Kutup Yıldızı, a mosque's mihrab (the K flag put on that edge)
//   🗺 Hazine Rotası the route to the treasure written with direction cards, then sailed (rocks wait on the wrong side)
//   🏘 Kroki (4th)  a kroki told from other drawings; buildings put to the school's north-east, south …
//   🔐 Sandığın Kilitleri every fact of the station as a question; each right answer opens a padlock of the chest
//   ⭐ Usta         Pîrî Reis'in Hazinesi: the ship sailed by clues square by square, then the captain's questions
(() => {
  const YON = ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'];
  const YONE = ['kuzeye', 'kuzeydoğuya', 'doğuya', 'güneydoğuya', 'güneye', 'güneybatıya', 'batıya', 'kuzeybatıya'];
  const YONDE = ['kuzeyde', 'kuzeydoğuda', 'doğuda', 'güneydoğuda', 'güneyde', 'güneybatıda', 'batıda', 'kuzeybatıda'];
  const YONUNE = ['kuzeyine', 'kuzeydoğusuna', 'doğusuna', 'güneydoğusuna', 'güneyine', 'güneybatısına', 'batısına', 'kuzeybatısına'];
  const YONUNDE = ['kuzeyinde', 'kuzeydoğusunda', 'doğusunda', 'güneydoğusunda', 'güneyinde', 'güneybatısında', 'batısında', 'kuzeybatısında'];
  const YERDE = ['yukarıdadır', 'sağ üsttedir', 'sağdadır', 'sağ alttadır', 'aşağıdadır', 'sol alttadır', 'soldadır', 'sol üsttedir'];
  const KISA = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  const OK = ['⬆', '⬈', '➡', '⬊', '⬇', '⬋', '⬅', '⬉'];
  const YON_BILGI = ['kuzey', 'kd', 'dogu', 'gd', 'guney', 'gb', 'bati', 'kb'];
  const dx = [0, 1, 1, 1, 0, -1, -1, -1], dy = [-1, -1, 0, 1, 1, 1, 0, -1];
  const yonler = g => g === 4 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6];
  const buyuk = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n);
  const sec = list => list[rnd(list.length)];
  const tik = e => new Promise(r => e.addEventListener('click', r, { once: true }));
  const ilkKez = new WeakSet();
  const ilk = ctx => !ilkKez.has(ctx) && !!ilkKez.add(ctx);

  /* ---------- The compass rose: letters, sockets for letters, a needle a finger turns ---------- */
  function gul(ctx, { harfler = [], yuvalar = [], gizli = [], ibre = false, adim = 2 } = {}) {
    const kutu = ctx.el('div', 'gul-kutu', null, cizim.gul());
    ctx.yer(kutu, 50, 50);
    const api = { kutu, harf: {}, yuva: {}, kabul: null };
    const konum = (e, d, r = 40) => {
      const f = d % 2 ? .71 : 1;
      e.style.left = 50 + r * f * dx[d] + '%'; e.style.top = 50 + r * f * dy[d] + '%';
    };
    api.konum = konum;
    for (const d of harfler) {
      const s = ctx.el('span', 'gul-harf' + (d % 2 ? ' ara' : '') + (d === 0 ? ' kuzey' : ''), kutu);
      s.textContent = KISA[d]; konum(s, d); api.harf[d] = s;
    }
    for (const d of yuvalar) {
      const s = ctx.btn(kutu, '', () => {}, 'gul-yuva' + (d % 2 ? ' ara' : '') + (gizli.includes(d) ? ' gizli' : ''));
      s.dataset.yon = d; s.setAttribute('aria-label', 'Harf yuvası');
      konum(s, d); api.yuva[d] = s;
      ctx.hedef(s, (v, p, h) => api.kabul?.(v, p, h));
    }
    api.doldur = d => { const s = api.yuva[d]; s.textContent = KISA[d]; s.classList.add('dolu'); s.classList.remove('gizli'); };
    api.etiket = d => {
      const s = ctx.el('span', 'yon-etiket', kutu); s.textContent = buyuk(YON[d]); konum(s, d, 60);
      return s;
    };
    if (ibre) {
      kutu.classList.add('soluk');
      const i = ctx.el('i', 'gul-ibre', kutu, '<svg viewBox="-12 -50 24 100" aria-hidden="true"><path d="M0-48L10 0H-10Z" fill="#d32f2f" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M0 46L10 0H-10Z" fill="#37474f" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><circle r="5.5" fill="#f2c14e" stroke="#6b4a12" stroke-width="1.5"/></svg>');
      let yon = 0, derece = 0;
      api.ayarla = d => {
        d = ((d % 8) + 8) % 8;
        const fark = ((((d - yon) * 45) % 360) + 540) % 360 - 180;
        derece += fark; yon = d; i.style.rotate = derece + 'deg';
        kutu.setAttribute('aria-valuetext', YON[yon]);
      };
      api.yon = () => yon;
      const nokta = e => {
        const r = kutu.getBoundingClientRect();
        const a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY);
        const d = Math.round(a / (Math.PI / 4) / adim) * adim;
        if (((d % 8) + 8) % 8 !== yon) { api.ayarla(d); playCue('key', { gain: .5 }); }
      };
      kutu.tabIndex = 0; kutu.setAttribute('role', 'slider'); kutu.setAttribute('aria-label', 'Pusula oku');
      kutu.onpointerdown = e => { if (e.target.closest('button')) return; kutu.setPointerCapture(e.pointerId); nokta(e); };
      kutu.onpointermove = e => { if (kutu.hasPointerCapture(e.pointerId)) nokta(e); };
      kutu.onkeydown = e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault(); api.ayarla(yon + (e.key === 'ArrowLeft' ? -adim : adim));
      };
    }
    return api;
  }

  // The ship sails off from the middle of the scene in direction d.
  function yelken(ctx, d) {
    const s = ctx.el('div', 'yelken-gemi', null, cizim.gemi());
    ctx.yer(s, 50, 50); s.style.rotate = d * 45 + 'deg';
    playCue('splash', { gain: .4 });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      s.style.left = 50 + 46 * dx[d] + '%'; s.style.top = 50 + 46 * dy[d] + '%'; s.classList.add('gidiyor');
    }));
  }

  function kuzeyRozeti(ctx, x = 95, y = 9) {
    const r = ctx.el('div', 'kuzey-rozet', null, '<b>⬆</b>K');
    r.title = 'Kuzey yukarıda';
    return ctx.yer(r, x, y);
  }

  /* ---------- 🔍 Keşfet ---------- */
  async function kesfet(ctx) {
    const g = ctx.g;
    ctx.yeni();
    const gok = ctx.el('div', 'gok', ctx.alan);
    const rozet = ctx.el('div', 'kz-tur-rozet', ctx.alan);
    const asamaYaz = m => { rozet.textContent = m; };
    asamaYaz('1 / 6 · Güneş');
    const golge = ctx.el('i', 'golge', ctx.alan);
    const G = gul(ctx, { yuvalar: g === 4 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6], gizli: [1, 3, 5, 7] });
    const direkEl = ctx.yer(ctx.el('div', 'kesfet-direk', null, cizim.direk()), 50, 50);

    // The sun: it rises in the east, a finger carries it over the sea (the south) to the west.
    const RX = 41, RY = 38;
    const gunes = ctx.el('button', 'kesfet-gunes', null, cizim.gunes());
    gunes.setAttribute('aria-label', 'Güneş');
    ctx.yer(gunes, 91, 50);
    let t = .04;
    function gunesKoy() {
      gunes.style.left = 50 + RX * Math.cos(t) + '%'; gunes.style.top = 50 + RY * Math.sin(t) + '%';
      golge.style.rotate = (t * 180 / Math.PI + 90) + 'deg';
      golge.style.height = 14 + 22 * Math.abs(Math.cos(t)) + '%';
      const sabah = Math.max(0, 1 - t / .6), aksam = Math.max(0, (t - (Math.PI - .7)) / .7);
      gok.style.background = sabah ? 'linear-gradient(270deg, rgba(255,170,80,' + (.35 * sabah) + '), transparent 60%)' : aksam ? 'linear-gradient(90deg, rgba(255,110,90,' + (.38 * aksam) + '), transparent 60%)' : 'transparent';
    }
    gunesKoy();
    gunes.classList.add('dogus');
    const doguBadge = ctx.yer(ctx.el('span', 'yon-etiket kesfet-ufuk', null, '🌅 Doğu'), 87, 34);
    await ctx.soyle('Sabah oldu, güneş doğuyor!');
    await ctx.ogren('gunes-dogu');
    doguBadge.remove();
    await new Promise(bitti => {
      let asama = 0, kilit = false;
      async function ilerlet(yeni) {
        if (kilit) return;
        t = Math.min(Math.PI - .02, Math.max(t, Math.min(t + .3, yeni)));
        gunesKoy();
        if (asama === 0 && t > Math.PI / 2 - .06) {
          asama = 1; kilit = true; gunes.classList.remove('parla');
          await ctx.de('Öğle vakti! Güneş en yükseğe çıktı. Ortadaki direğin gölgesine bak.');
          if (ctx.sinifta('golge')) await ctx.ogren('golge');
          kilit = false; gunes.classList.add('parla');
          ctx.soyle('Güneşi gezdirmeye devam et.', { sessiz: true });
        } else if (asama === 1 && t > Math.PI - .12) {
          asama = 2; kilit = true; gunes.classList.remove('parla'); ctx.tepsi.replaceChildren(); bitti();
        }
      }
      ctx.soyle('Güneşi parmağınla tut ve denizin üstünden yavaşça gezdir.');
      gunes.classList.add('parla');
      gunes.onpointerdown = e => gunes.setPointerCapture(e.pointerId);
      gunes.onpointermove = e => {
        if (!gunes.hasPointerCapture(e.pointerId)) return;
        const r = ctx.alan.getBoundingClientRect();
        const ux = ((e.clientX - r.left) / r.width * 100 - 50) / RX, uy = ((e.clientY - r.top) / r.height * 100 - 50) / RY;
        let a = Math.atan2(uy, ux);
        if (a < 0) a = a < -Math.PI / 2 ? Math.PI : 0;
        ilerlet(a);
      };
      ctx.btn(ctx.tepsi, '☀ Güneşi ilerlet', () => ilerlet(t + .3));
    });
    gunes.classList.add('batis');
    const batiBadge = ctx.yer(ctx.el('span', 'yon-etiket kesfet-ufuk', null, '🌇 Batı'), 13, 34);
    await ctx.ogren('gunes-bati');
    batiBadge.remove();
    await ctx.de('Akşam vakti girdi.');

    // Night: the Kutup Yıldızı shines in the north.
    asamaYaz('2 / 6 · Kutup Yıldızı');
    gunes.remove(); golge.remove(); direkEl.remove();
    gok.style.background = ''; gok.classList.add('gece');
    for (let i = 0; i < 16; i++) {
      const y = ctx.el('span', 'kucuk-yildiz', null, cizim.yildiz('#ffffff'));
      ctx.yer(y, 6 + Math.random() * 88, 6 + Math.random() * 38); y.style.animationDelay = Math.random() * 2 + 's';
    }
    const kutup = ctx.el('button', 'kutup-yildizi parla', null, cizim.yildiz('#fff59d'));
    kutup.setAttribute('aria-label', 'Parlak yıldız');
    ctx.yer(kutup, 50, 12);
    ctx.soyle('Gece oldu. Denizcilerin yolunu bulduğu, kuzeyde parlayan yıldıza dokun.');
    await tik(kutup);
    kutup.classList.remove('parla'); playCue('star');
    await ctx.ogren('kutup');
    gok.classList.remove('gece');
    ctx.alan.querySelectorAll('.kucuk-yildiz').forEach(y => y.remove());
    kutup.remove();

    // The compass.
    asamaYaz('3 / 6 · Pusula');
    const pus = ctx.el('button', 'kesfet-pusula parla', null, cizim.pusula());
    pus.setAttribute('aria-label', 'Pusula');
    ctx.yer(pus, 11, 80);
    ctx.soyle('Sabah oldu. Kıyıdaki pusulaya dokun.');
    await tik(pus);
    pus.classList.remove('parla'); pus.classList.add('sallan');
    await ctx.bekle(1400);
    await ctx.ogren('pusula');

    // The letters of the four directions, put on the rose by hand.
    asamaYaz('4 / 6 · Yönler');
    const harfler = [
      [0, 'Pusula kuzeyi gösterdi. K harfini pusula gülünün kuzeyine, kırmızı ucun yanına koy.', 'kuzey'],
      [2, 'Güneş nereden doğmuştu? D harfini doğuya, güneşin doğduğu yana koy.', 'dogu'],
      [6, 'Güneş nereden batmıştı? B harfini batıya, güneşin battığı yana koy.', 'bati'],
      [4, 'Son harf G. Onu kuzeyin tam karşısına, güneye koy.', 'guney']
    ];
    for (const [d, soz, id] of harfler) { await harfKoy(ctx, G, d, soz); await ctx.ogren(id); }
    await ctx.ogren('ana-yonler');

    if (ctx.sinifta('sag-sol')) {
      const etiketler = [[0, '⬆ Yüzün bu yönde', 62], [2, 'Sağ elin ➡', 68], [6, '⬅ Sol elin', 68]].map(([d, yazi, r]) => {
        const e = ctx.el('span', 'yon-etiket el', G.kutu); e.textContent = yazi; G.konum(e, d, r); return e;
      });
      await ctx.ogren('sag-sol');
      etiketler.forEach(e => e.remove());
    }
    if (ctx.sinifta('ara-yonler')) {
      const ara = [
        [1, 'Ana yönlerin arasında ara yönler var. KD harfini kuzey ile doğunun arasına koy.', 'kd'],
        [3, 'GD harfini güney ile doğunun arasına koy.', 'gd'],
        [5, 'GB harfini güney ile batının arasına koy.', 'gb'],
        [7, 'KB harfini kuzey ile batının arasına koy.', 'kb']
      ];
      for (const [d] of ara) G.yuva[d].classList.remove('gizli');
      for (const [d, soz, id] of ara) { await harfKoy(ctx, G, d, soz); await ctx.ogren(id); }
      await ctx.ogren('ara-yonler');
    }

    // The mosque's mihrab points to the Kâbe: the Kıble.
    asamaYaz('5 / 6 · Kıble');
    const cami = ctx.el('button', 'kesfet-cami parla', null, cizim.cami());
    cami.setAttribute('aria-label', 'Cami');
    ctx.yer(cami, 12, 24);
    ctx.soyle('Kıyıdaki camiye dokun.');
    await tik(cami);
    cami.classList.remove('parla');
    const kd = ctx.g === 4 ? 3 : 4;
    const kx = 50 + 36 * dx[kd], ky = 84;
    const kabe = ctx.el('div', 'kesfet-kabe', null, cizim.kabe() + '<small>Kâbe ' + OK[kd] + '</small>');
    ctx.yer(kabe, kx, ky);
    const cizgi = ctx.el('i', 'kible-cizgi', ctx.alan);
    const r = ctx.alan.getBoundingClientRect(), vx = ((kx - 50) / 100) * r.width, vy = ((ky - 50) / 100) * r.height;
    cizgi.style.height = Math.max(24, Math.hypot(vx, vy) - 22) + 'px';
    cizgi.style.rotate = Math.atan2(-vx, vy) * 180 / Math.PI + 'deg';
    playCue('star');
    await ctx.ogren('kible');
    await ctx.ogren(ctx.g === 4 ? 'kible-gd' : 'kible-guney');

    // Pîrî Reis's map.
    asamaYaz('6 / 6 · Pîrî Reis');
    const par = ctx.el('button', 'kesfet-parsomen parla', null, cizim.parsomen());
    par.setAttribute('aria-label', 'Eski harita');
    ctx.yer(par, 87, 20);
    ctx.soyle('Şu eski haritaya dokun.');
    await tik(par);
    par.remove();
    const acik = ctx.el('div', 'harita-acik', null, cizim.parsomen(true));
    ctx.yer(acik, 50, 50);
    playCue('pop');
    await ctx.ogren('piri-reis');
    await ctx.bekle(300);
    ctx.bitir();
  }

  // One letter tile in the tray, to be put in its socket on the rose (Keşfet: a wrong socket says its name).
  function harfKoy(ctx, G, d, soz) {
    return new Promise(resolve => {
      ctx.tepsi.replaceChildren();
      const t = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'harf-tas'), d);
      t.innerHTML = '<b>' + KISA[d] + '</b><small>' + buyuk(YON[d]) + '</small>';
      ctx.soyle(soz);
      G.kabul = (v, p, h) => {
        const yer = Number(h.dataset.yon);
        if (h.classList.contains('dolu')) return;
        if (yer !== d) { playCue('retry'); ctx.mesaj('Burası ' + YON[yer] + '. ' + buyuk(YON[d]) + ' başka yerde, bir daha dene.'); return; }
        playCue('pop'); G.doldur(d); t.remove(); ctx.mesaj(''); G.kabul = null; resolve();
      };
    });
  }

  /* ---------- 🧭 Pusula Ustası ---------- */
  const IPUCU = {
    'gunes-dogu': [2, 'Güneşin doğduğu yöne çevir.'],
    'gunes-bati': [6, 'Güneşin battığı yöne çevir.'],
    pusula: [0, 'Pusula ibresinin her zaman gösterdiği yöne çevir.'],
    kutup: [0, 'Kutup Yıldızı’nın gösterdiği yöne çevir.'],
    golge: [0, 'Öğle vakti gölgelerin düştüğü yöne çevir.'],
    guney: [4, 'Kuzeyin tam karşısındaki yöne çevir.'],
    'kible-guney': [4, 'Türkiye’deyiz. Kâbe’nin olduğu yöne, kıbleye çevir.'],
    'kible-gd': [3, 'İstanbul’dayız. Kâbe’nin olduğu yöne, kıbleye çevir.']
  };
  function pusulaGorev(ctx, id) {
    ctx.yeni();
    if (id === 'ana-yonler' || id === 'ara-yonler') return harfGorevi(ctx, id);
    const g = ctx.g, adim = g === 4 ? 1 : 2;
    const [d, ipucu] = id === 'sag-sol'
      ? (Math.random() < .5 ? [2, 'Yüzün kuzeye dönük. Sağ elinin gösterdiği yöne çevir.'] : [6, 'Yüzün kuzeye dönük. Sol elinin gösterdiği yöne çevir.'])
      : IPUCU[id];
    const G = gul(ctx, { harfler: g === 2 ? [0, 2, 4, 6] : [0], ibre: true, adim });
    G.ayarla(sec(yonler(g).filter(x => x !== d)));
    ctx.soyle(ipucu + (ilk(ctx) ? ' Oku parmağınla çevir, sonra ⛵ Yelken aç’a bas.' : ''));
    ctx.btn(ctx.tepsi, '↶', () => G.ayarla(G.yon() - adim), 'dondur').setAttribute('aria-label', 'Sola çevir');
    ctx.btn(ctx.tepsi, '↷', () => G.ayarla(G.yon() + adim), 'dondur').setAttribute('aria-label', 'Sağa çevir');
    ctx.btn(ctx.tepsi, '⛵ Yelken aç', () => {
      if (G.yon() === d) {
        G.etiket(d); yelken(ctx, d);
        ctx.cevap(true, { mesaj: buyuk(YON[d]) + '! Rüzgâr arkamızda.' });
      } else {
        ctx.cevap(false, {
          aciklama: buyuk(YON[d]) + ' olacaktı. ' + ctx.bilgi(id),
          duzelt: () => { G.ayarla(d); G.etiket(d); setTimeout(() => yelken(ctx, d), 800); }
        });
      }
    }, 'primary-action');
  }
  // The letters of the main (or in-between) directions put on an empty rose; one wrong socket is a wrong answer.
  function harfGorevi(ctx, id) {
    const ara = id === 'ara-yonler', hedefler = ara ? [1, 3, 5, 7] : [0, 2, 4, 6];
    const G = gul(ctx, { harfler: ara ? [0, 2, 4, 6] : [], yuvalar: hedefler });
    ctx.soyle(ara ? 'Ara yönlerin harflerini pusula gülünde yerlerine koy.' : 'Dört ana yönün harflerini pusula gülünde yerlerine koy.');
    for (const d of ctx.karistir(hedefler)) {
      const t = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'harf-tas'), d);
      t.innerHTML = '<b>' + KISA[d] + '</b><small>' + buyuk(YON[d]) + '</small>';
    }
    let kalan = hedefler.length;
    G.kabul = (v, p, h) => {
      const d = Number(v), yer = Number(h.dataset.yon);
      if (h.classList.contains('dolu')) return;
      if (d !== yer) {
        G.kabul = null;
        ctx.cevap(false, {
          aciklama: KISA[d] + ', ' + YON[d] + ' demek; kuzey yukarıdayken ' + YON[d] + ' ' + YERDE[d] + '. ' + ctx.bilgi(id),
          duzelt: () => { hedefler.forEach(x => G.doldur(x)); ctx.tepsi.replaceChildren(); }
        });
        return;
      }
      playCue('pop'); G.doldur(d); p.remove();
      if (--kalan === 0) ctx.cevap(true);
    };
  }

  /* ---------- 🦜 Papağan Nereye? ---------- */
  const ADACIK = ['palmiye', 'fener', 'cami', 'kaya', 'agac', 'ev', 'kule', 'cadir'];
  const papaganlar = new WeakMap();
  function papaganHazirla(ctx) {
    ctx.yeni();
    const s = { ada: {}, sayac: {}, tik: null };
    const turler = ctx.karistir(ADACIK);
    yonler(ctx.g).forEach((d, i) => {
      const a = ctx.el('button', 'adacik-btn', null, cizim.adacik(turler[i]));
      a.setAttribute('aria-label', 'Adacık');
      ctx.yer(a, 50 + 34 * dx[d], 50 + 38 * dy[d]);
      a.onclick = () => s.tik?.(d);
      s.ada[d] = a;
    });
    ctx.yer(ctx.el('div', 'papagan-gemi', null, cizim.gemi()), 50, 52);
    s.kus = ctx.yer(ctx.el('div', 'papagan-kus', null, cizim.papagan()), 50, 47);
    kuzeyRozeti(ctx, 5, 9);
    papaganlar.set(ctx, s);
  }
  function uc(s, d) {
    s.kus.classList.add('uctu');
    s.kus.style.left = (d == null ? 50 : 50 + 34 * dx[d]) + '%';
    s.kus.style.top = (d == null ? 47 : 50 + 38 * dy[d] - 6) + '%';
    playCue('pop', { gain: .5 });
  }
  function papaganGorev(ctx, id) {
    const s = papaganlar.get(ctx), d = YON_BILGI.indexOf(id), g = ctx.g;
    ctx.tepsi.replaceChildren(); ctx.mesaj('');
    s.kus.classList.remove('uctu'); s.kus.style.left = '50%'; s.kus.style.top = '47%';
    Object.values(s.ada).forEach(a => a.classList.remove('dogru', 'yanlis'));
    ctx.alan.querySelectorAll('.ada-etiket').forEach(e => e.remove());
    const etiket = x => {
      const e = ctx.el('span', 'ada-etiket', null); e.textContent = buyuk(YON[x]);
      ctx.yer(e, 50 + 34 * dx[x], 50 + 38 * dy[x] + 9);
    };
    s.sayac[id] = (s.sayac[id] || 0) + 1;
    if (s.sayac[id] % 2 === 1) {
      ctx.soyle('Papağan uçuyor! Hangi yöne uçtu?');
      setTimeout(() => uc(s, d), 500);
      for (const x of yonler(g)) {
        ctx.btn(ctx.tepsi, buyuk(YON[x]), e => {
          if (x === d) { e.currentTarget.classList.add('dogru'); etiket(d); ctx.cevap(true); return; }
          e.currentTarget.classList.add('yanlis');
          ctx.cevap(false, {
            aciklama: 'Papağan ' + YONE[d] + ' uçtu. ' + ctx.bilgi(id),
            duzelt: () => { [...ctx.tepsi.children].find(b => b.textContent === buyuk(YON[d]))?.classList.add('dogru'); etiket(d); }
          });
        }, 'yon-secenek');
      }
    } else {
      ctx.soyle('Papağan ' + YONE[d] + ' uçacak. Hangi adacığa konar? Adacığa dokun.');
      s.tik = x => {
        s.tik = null; uc(s, x); etiket(x);
        if (x === d) { s.ada[x].classList.add('dogru'); ctx.cevap(true); return; }
        s.ada[x].classList.add('yanlis');
        ctx.cevap(false, {
          aciklama: 'O adacık ' + YONDE[x] + '. Papağan ' + YONE[d] + ' uçacaktı. ' + ctx.bilgi(id),
          duzelt: () => setTimeout(() => { uc(s, d); s.ada[d].classList.add('dogru'); etiket(d); }, 900)
        });
      };
    }
  }

  /* ---------- A sea board (Hazine Rotası and the Usta görevi) ---------- */
  const SUT = 6, SAT = 5;
  function tahta(ctx) {
    const t = ctx.el('div', 'tahta', null);
    ctx.yer(t, 50, 50);
    const hucreler = [];
    for (let y = 0; y < SAT; y++) for (let x = 0; x < SUT; x++) {
      const h = ctx.btn(t, '', () => api.tik?.(x, y), 'hucre');
      h.setAttribute('aria-label', (y + 1) + '. sıra, ' + (x + 1) + '. kare');
      hucreler.push(h);
    }
    const konum = (e, x, y) => { e.style.left = (x + .5) / SUT * 100 + '%'; e.style.top = (y + .5) / SAT * 100 + '%'; };
    const gemi = ctx.el('div', 'tahta-gemi', t, cizim.gemi());
    const api = {
      el: t, gemi, tik: null,
      hucre: (x, y) => hucreler[y * SUT + x],
      icinde: (x, y) => x >= 0 && y >= 0 && x < SUT && y < SAT,
      koy(x, y, d) { konum(gemi, x, y); if (d != null) gemi.style.rotate = d * 45 + 'deg'; },
      nesne(x, y, html, cls) { const e = ctx.el('div', 'tahta-nesne ' + cls, t, html); konum(e, x, y); return e; },
      iz(x, y) { const e = ctx.el('i', 'tahta-iz', t); konum(e, x, y); return e; }
    };
    return api;
  }
  // A direction turned into its mirror (east ↔ west, north ↔ south, north-east ↔ north-west …).
  const ayna = d => d % 4 === 0 ? (d + 4) % 8 : (8 - d) % 8;

  /* ---------- 🗺 Hazine Rotası ---------- */
  function rotaUret(d, g) {
    const izinli = yonler(g);
    for (let n = 0; n < 400; n++) {
      const bacak = [[d, 1 + rnd(2)]];
      bacak.push([sec(izinli.filter(x => x !== d && x !== (d + 4) % 8)), 1 + rnd(2)]);
      if (Math.random() < .5) { const son = bacak[1][0]; bacak.push([sec(izinli.filter(x => x !== son && x !== (son + 4) % 8)), 1]); }
      if (Math.random() < .5) bacak.reverse();
      let x = rnd(SUT), y = rnd(SAT), ok = true;
      const yol = [[x, y]], adimlar = [];
      for (const [yon, k] of bacak) for (let i = 0; i < k && ok; i++) {
        x += dx[yon]; y += dy[yon];
        if (x < 0 || y < 0 || x >= SUT || y >= SAT || yol.some(([a, b]) => a === x && b === y)) ok = false;
        yol.push([x, y]); adimlar.push(yon);
      }
      if (ok && adimlar.length >= 3 && adimlar.length <= 5) return { yol, adimlar };
    }
    return { yol: [[0, 2], [1, 2], [2, 2], [3, 2]], adimlar: [2, 2, 2] };
  }
  function rotaGorev(ctx, id) {
    ctx.yeni();
    const g = ctx.g, d = YON_BILGI.indexOf(id), { yol, adimlar } = rotaUret(d, g);
    const T = tahta(ctx), [sx, sy] = yol[0], [ex, ey] = yol.at(-1);
    T.koy(sx, sy, adimlar[0]);
    const sandik = T.nesne(ex, ey, cizim.sandik(), 'sandik-n');
    const dolu = new Set(yol.map(([a, b]) => a + ',' + b)), kaya = new Set();
    const kayaKoy = (x, y) => { if (!T.icinde(x, y) || dolu.has(x + ',' + y) || kaya.has(x + ',' + y)) return; kaya.add(x + ',' + y); T.nesne(x, y, cizim.kaya(), 'kaya-n'); };
    const i = adimlar.indexOf(d), [ax, ay] = yol[i];
    kayaKoy(ax + dx[ayna(d)], ay + dy[ayna(d)]);
    for (let n = 0; kaya.size < 4 && n < 40; n++) kayaKoy(rnd(SUT), rnd(SAT));
    kuzeyRozeti(ctx, 6, 12);
    ctx.soyle(ilk(ctx) ? 'Gemiyi hazineye götür! Yön kartlarıyla rotayı yaz; her kart bir kare. Sonra ⛵ Yola çık’a bas.' : 'Hazineye giden rotayı yaz.');
    const program = [];
    const serit = ctx.el('div', 'program', ctx.tepsi);
    const ciz = () => {
      serit.replaceChildren();
      if (!program.length) { serit.textContent = 'Rota: yön kartlarına dokun'; return; }
      program.forEach(x => { ctx.el('span', 'program-adim', serit).textContent = (g === 2 ? OK[x] + ' ' : '') + buyuk(YON[x]); });
    };
    ciz();
    const kartlar = ctx.el('div', 'kartlar', ctx.tepsi);
    for (const x of yonler(g)) {
      ctx.btn(kartlar, (g === 2 ? OK[x] + ' ' : '') + buyuk(YON[x]), () => { if (program.length < 8) { program.push(x); ciz(); } }, 'yon-kart');
    }
    ctx.btn(ctx.tepsi, '↶ Sil', () => { program.pop(); ciz(); });
    ctx.btn(ctx.tepsi, '⛵ Yola çık', async () => {
      if (!program.length) { ctx.mesaj('Önce yön kartlarına dokunarak rotayı yaz.'); return; }
      ctx.alan.inert = true; ctx.tepsi.inert = true;
      let x = sx, y = sy, carpti = '';
      const adimEtiketler = [...serit.children];
      for (let stepIdx = 0; stepIdx < program.length; stepIdx++) {
        const yon = program[stepIdx];
        adimEtiketler.forEach((el2, idx) => el2.classList.toggle('aktif', idx === stepIdx));
        T.koy(x, y, yon);
        await ctx.bekle(150);
        const nx = x + dx[yon], ny = y + dy[yon];
        if (!T.icinde(nx, ny)) { carpti = 'Gemi haritanın dışına çıkıyordu. '; break; }
        if (kaya.has(nx + ',' + ny)) { carpti = 'Gemi kayaya çarptı. '; T.koy(x + dx[yon] * .4, y + dy[yon] * .4); await ctx.bekle(150); T.koy(x, y); break; }
        T.iz(x, y); x = nx; y = ny; T.koy(x, y); playCue('splash', { gain: .3 });
        await ctx.bekle(430);
      }
      if (carpti) { T.gemi.classList.add('carp'); playCue('crack'); }
      if (!carpti && x === ex && y === ey) {
        sandik.innerHTML = cizim.sandik(true); fx.burst(sandik, { count: 14 });
        ctx.cevap(true, { mesaj: 'Hazineyi buldun!' });
        return;
      }
      ctx.cevap(false, {
        aciklama: (carpti || 'Gemi hazineye varamadı. ') + 'Doğru rota: ' + adimlar.map(a => YON[a]).join(', ') + '. ' + ctx.bilgi(id),
        bekle: 900 + 500 * adimlar.length,
        duzelt: async () => {
          await ctx.bekle(600);
          T.gemi.classList.remove('carp');
          T.el.querySelectorAll('.tahta-iz').forEach(e => e.remove());
          let px = sx, py = sy; T.koy(px, py, adimlar[0]);
          for (const a of adimlar) {
            await ctx.bekle(450);
            T.iz(px, py).classList.add('dogru-iz'); px += dx[a]; py += dy[a]; T.koy(px, py, a);
          }
          sandik.innerHTML = cizim.sandik(true);
        }
      });
    }, 'primary-action');
  }

  /* ---------- 🏘 Kroki (4th grade) ---------- */
  const KROKI_NESNE = [['cami', 'Cami', 'Camiyi'], ['park', 'Park', 'Parkı'], ['ev', 'Ev', 'Evi'], ['carsi', 'Çarşı', 'Çarşıyı'], ['firin', 'Fırın', 'Fırını']];
  function krokiGorev(ctx, id) {
    ctx.yeni();
    if (id === 'kroki') {
      ctx.soyle('Bu üç resimden hangisi bir kroki? Dokun.');
      ctx.karistir(['kroki', 'on', 'manzara']).forEach((t, i) => {
        const b = ctx.el('button', 'kroki-secenek', null, cizim.krokiOrnek(t));
        b.dataset.tur = t; b.setAttribute('aria-label', (i + 1) + '. resim');
        ctx.yer(b, 20 + i * 30, 50);
        b.onclick = () => {
          if (t === 'kroki') { b.classList.add('dogru'); ctx.cevap(true, { mesaj: 'Evet! Yukarıdan, kuşbakışı çizilmiş.' }); return; }
          b.classList.add('yanlis');
          ctx.cevap(false, { duzelt: () => ctx.alan.querySelector('[data-tur="kroki"]').classList.add('dogru') });
        };
      });
      return;
    }
    const d = YON_BILGI.indexOf(id), [tur, adi, adiyi] = sec(KROKI_NESNE);
    const kagit = ctx.el('div', 'kroki-kagit', null);
    ctx.yer(kagit, 50, 50);
    const hucre = [];
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      const h = ctx.btn(kagit, '', () => {}, 'kroki-hucre');
      hucre.push(h);
      if (x === 2 && y === 2) { h.innerHTML = cizim.krokiSimge('okul') + '<small>Okul</small>'; h.classList.add('okul'); h.disabled = true; continue; }
      const yerlestir = () => {
        h.innerHTML = cizim.krokiSimge(tur) + '<small>' + adi + '</small>';
        const dogru = [1, 2].some(k => 2 + k * dx[d] === x && 2 + k * dy[d] === y);
        if (dogru) { h.classList.add('dogru'); ctx.cevap(true); return; }
        h.classList.add('yanlis');
        ctx.cevap(false, {
          aciklama: adi + ' okulun ' + YONUNDE[d] + ' olmalıydı. ' + ctx.bilgi(id),
          duzelt: () => { const c = hucre[(2 + dy[d]) * 5 + 2 + dx[d]]; c.innerHTML = cizim.krokiSimge(tur) + '<small>' + adi + '</small>'; c.classList.add('dogru'); }
        });
      };
      h.dataset.hedef = '';
      h.addEventListener('click', yerlestir);
    }
    const ok = ctx.el('div', 'kroki-kuzey', kagit, '<b>⬆</b>K');
    ok.title = 'Kuzey';
    ctx.soyle(adiyi + ' okulun ' + YONUNE[d] + ' yerleştir.' + (ilk(ctx) ? ' Bu bir kroki: mahalleye kuşbakışı bakıyoruz.' : ''));
    const p = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'kroki-tas'), tur);
    p.innerHTML = cizim.krokiSimge(tur) + '<span>' + adi + '</span>';
  }

  /* ---------- ⭐ Usta görevi: Pîrî Reis'in Hazinesi ---------- */
  const USTA = {
    2: [['gunes-dogu', 2, 2], ['kuzey', 0, 1], ['kible-guney', 4, 2], ['kible'], ['piri-reis']],
    3: [['gunes-dogu', 2, 2], ['kutup', 0, 1], ['gunes-bati', 6, 1], ['kible-guney', 4, 2], ['kible'], ['piri-reis']],
    4: [['gunes-bati', 6, 2], ['kutup', 0, 1], ['kible-gd', 3, 1], ['sag-sol', 2, 2], ['kible'], ['piri-reis']]
  };
  const USTA_SOZ = {
    'gunes-dogu': n => 'Gemiyi güneşin doğduğu yöne ' + n + ' kare sür.',
    'gunes-bati': n => 'Gemiyi güneşin battığı yöne ' + n + ' kare sür.',
    kuzey: n => 'Gemiyi kuzeye ' + n + ' kare sür.',
    kutup: n => 'Kutup Yıldızı’nın gösterdiği yöne ' + n + ' kare sür.',
    'kible-guney': n => 'Kâbe’nin olduğu yöne, kıbleye doğru ' + n + ' kare sür.',
    'kible-gd': n => 'Burası İstanbul’un açıkları. Kıbleye doğru ' + n + ' kare sür.',
    'sag-sol': n => 'Yüzün kuzeye dönükken sağ elinin gösterdiği yöne ' + n + ' kare sür.'
  };
  const SORU = {
    kible: ['Kaptanın sorusu: Kıble neresidir?', ['Kâbe’nin olduğu yön', 'Güneşin doğduğu yön', 'Kutup Yıldızı’nın yönü']],
    'piri-reis': ['Kaptanın sorusu: 1513’te ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?', ['Pîrî Reis', 'Cezerî', 'Takiyüddin']]
  };
  const ustalar = new WeakMap();
  function ustaHazirla(ctx) {
    ctx.yeni();
    const g = ctx.g, bacaklar = USTA[g].filter(b => b.length > 1);
    let bas = null, son = null;
    for (let n = 0; n < 500 && !bas; n++) {
      let x = rnd(SUT), y = rnd(SAT), ok = true;
      const sx = x, sy = y, gorulen = new Set([x + ',' + y]);
      for (const [, d, k] of bacaklar) for (let i = 0; i < k && ok; i++) {
        x += dx[d]; y += dy[d];
        if (x < 0 || y < 0 || x >= SUT || y >= SAT || gorulen.has(x + ',' + y)) ok = false;
        gorulen.add(x + ',' + y);
      }
      if (ok) { bas = [sx, sy]; son = [x, y]; }
    }
    bas ??= [0, 0]; son ??= [SUT - 1, SAT - 1];
    const T = tahta(ctx);
    T.koy(bas[0], bas[1], 0);
    const sandik = T.nesne(son[0], son[1], cizim.sandik(), 'sandik-n');
    kuzeyRozeti(ctx, 6, 12);
    ustalar.set(ctx, { T, x: bas[0], y: bas[1], sandik, son });
  }
  function ustaGorev(ctx, id) {
    const s = ustalar.get(ctx), g = ctx.g, bacak = USTA[g].find(b => b[0] === id) || USTA[4].find(b => b[0] === id);
    ctx.tepsi.replaceChildren(); ctx.mesaj('');
    if (SORU[id]) {
      const [soru, secenekler] = SORU[id];
      ctx.soyle(soru);
      for (const yazi of ctx.karistir(secenekler)) {
        ctx.btn(ctx.tepsi, yazi, e => {
          if (yazi === secenekler[0]) { e.currentTarget.classList.add('dogru'); ctx.cevap(true); return; }
          e.currentTarget.classList.add('yanlis');
          ctx.cevap(false, { duzelt: () => [...ctx.tepsi.children].find(b => b.textContent === secenekler[0])?.classList.add('dogru') });
        }, 'secenek');
      }
      return;
    }
    const [, d, n] = bacak, T = s.T;
    const sigar = (x, y) => [...Array(n)].every((_, i) => T.icinde(x + dx[d] * (i + 1), y + dy[d] * (i + 1)));
    if (!sigar(s.x, s.y)) {
      // Son Tekrar may ask a leg from anywhere: the ship first moves to a square where it fits.
      for (let n2 = 0; n2 < 100; n2++) { const x = rnd(SUT), y = rnd(SAT); if (sigar(x, y)) { s.x = x; s.y = y; break; } }
      T.koy(s.x, s.y);
    }
    const hx = s.x + dx[d] * n, hy = s.y + dy[d] * n;
    let x = s.x, y = s.y, atilan = 0;
    const kalan = ctx.el('span', 'kalan', ctx.tepsi);
    const yaz = () => { kalan.textContent = '⛵ ' + (n - atilan) + ' kare kaldı'; };
    yaz();
    ctx.soyle(USTA_SOZ[id](n) + (ilk(ctx) ? ' Gemiyi yanındaki karelere dokunarak sür.' : ''));
    const sandikKontrol = () => { if (s.x === s.son[0] && s.y === s.son[1]) { s.sandik.innerHTML = cizim.sandik(true); fx.burst(s.sandik, { count: 14 }); } };
    T.tik = (cx, cy) => {
      const ax = cx - x, ay = cy - y;
      if (Math.max(Math.abs(ax), Math.abs(ay)) !== 1 || (g < 4 && ax && ay)) { ctx.mesaj('Gemiyi hemen yanındaki bir kareye sür.'); return; }
      T.iz(x, y); x = cx; y = cy; atilan++;
      T.koy(x, y, dx.findIndex((v, i) => v === ax && dy[i] === ay)); playCue('splash', { gain: .3 }); yaz();
      if (atilan < n) return;
      T.tik = null;
      if (x === hx && y === hy) { s.x = x; s.y = y; sandikKontrol(); ctx.cevap(true, { mesaj: 'Doğru rota!' }); return; }
      ctx.cevap(false, {
        aciklama: buyuk(YONE[d]) + ' ' + n + ' kare gidecektin. ' + ctx.bilgi(id),
        duzelt: () => setTimeout(() => { T.koy(hx, hy, d); s.x = hx; s.y = hy; sandikKontrol(); }, 700)
      });
    };
  }

  /* ---------- 🌲 Doğanın İpuçları ---------- */
  // A clue in the middle of a clearing, on a side of its own (0 top, 1 right, 2 bottom, 3 left); the child puts the K
  // flag on the edge that is north. `kuzey(s)` gives that edge.
  const IPUCLARI = {
    yosun: { soz: 'Taşın bir yüzü yosunlu.', ciz: cizim.yosunluTas, kuzey: s => s },
    'kar-kuzey': { soz: 'Kışın bir gün: çatının bir yarısında kar hâlâ duruyor.', ciz: cizim.karliCati, kuzey: s => s },
    karinca: { soz: 'Karıncalar yuvalarına giriyor.', ciz: cizim.karincaYuvasi, kuzey: s => (s + 2) % 4 },
    golge: { soz: 'Öğle vakti. Direğin gölgesine bak.', ciz: cizim.direkGolge, kuzey: s => s },
    'kible-guney': { soz: 'Türkiye’de bir cami. Mihrabın baktığı yön kıble.', ciz: cizim.camiUstten, kuzey: s => (s + 2) % 4 },
    'gunes-ogle': { soz: 'Öğle vakti, güneş tepeden geçiyor.', gunes: 'ogle', kuzey: s => (s + 2) % 4 },
    'gunes-dogu': { soz: 'Sabah oldu, güneş doğuyor.', gunes: 'dogus', kuzey: s => (s + 3) % 4 },
    'gunes-bati': { soz: 'Akşam oluyor, güneş batıyor.', gunes: 'batis', kuzey: s => (s + 1) % 4 },
    kutup: { soz: 'Gece oldu. Kutup Yıldızı parlıyor.', gece: true, kuzey: s => s }
  };
  // where the K flag sockets sit (well clear of the horizon sun/star)
  const KENAR = [[50, 22], [81, 50], [50, 78], [19, 50]];
  const UFUK = [[50, 8], [93, 50], [50, 92], [7, 50]];
  const KENAR_HARF = ['K', 'D', 'G', 'B'];
  async function dogaGiris(ctx) {
    ctx.yeni();
    if (!ctx.sinifta('yosun')) { await ctx.soyle('Pusulan yoksa doğaya bak: güneş, kıble ve gölge sana yönü gösterir.'); return; }
    await ctx.soyle('Pusulan yoksa doğaya bak! Doğadaki ipuçları yönü gösterir.');
    for (const [id, ciz, etiket] of [
      ['yosun', cizim.yosunluTas, '⬆ Kuzey · Yosunlu yüz'],
      ['karinca', cizim.karincaYuvasi, '⬇ Güney · Yuva kapısı'],
      ['kar-kuzey', cizim.karliCati, '⬆ Kuzey · Kar geç erir']
    ]) {
      ctx.alan.replaceChildren();
      ctx.yer(ctx.el('div', 'doga-ipucu', null, ciz(id === 'karinca' ? 2 : 0)), 50, 48);
      ctx.yer(ctx.el('span', 'doga-harf', null, etiket), 50, 86);
      await ctx.ogren(id);
    }
    ctx.alan.replaceChildren();
    ctx.yer(ctx.el('div', 'doga-gunes', null, cizim.gunes()), 50, 76);
    ctx.yer(ctx.el('span', 'doga-harf', null, '⬇ Güney · Öğle güneşi'), 50, 46);
    await ctx.ogren('gunes-ogle');
  }
  function dogaGorev(ctx, id) {
    ctx.yeni();
    const ip = IPUCLARI[id], s = rnd(4), kuzey = ip.kuzey(s);
    if (ip.gece) ctx.el('div', 'gok gece', ctx.alan);
    if (ip.ciz) ctx.yer(ctx.el('div', 'doga-ipucu', null, ip.ciz(s)), 50, 50);
    if (ip.gunes) {
      const [x, y] = UFUK[s];
      ctx.el('div', 'doga-isik isik-' + ip.gunes + ' k' + s, ctx.alan);
      ctx.yer(ctx.el('div', 'doga-gunes', null, cizim.gunes()), x, y);
    }
    if (ip.gece) ctx.yer(ctx.el('div', 'doga-yildiz', null, cizim.yildiz('#fff59d')), ...UFUK[s]);
    const yuvalar = KENAR.map(([x, y], k) => {
      const h = ctx.yer(ctx.btn(ctx.alan, '?', () => {}, 'doga-yuva'), x, y);
      h.dataset.kenar = k; h.dataset.hedef = '';
      h.setAttribute('aria-label', ['Üst', 'Sağ', 'Alt', 'Sol'][k] + ' kenar');
      h.addEventListener('click', () => sec(k));
      return h;
    });
    const bayrak = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'doga-bayrak'), 'K');
    bayrak.innerHTML = cizim.kuzeyBayragi() + '<span>Kuzey bayrağı</span>';
    const harfler = k => yuvalar.forEach((h, i) => { h.textContent = KENAR_HARF[(i - k + 4) % 4]; h.classList.add(i === k ? 'kuzey' : 'harf'); });
    ctx.soyle(ip.soz + ' Kuzey hangi tarafta? K bayrağını o kenara sürükle ya da kenara dokun.');
    let bitti = false;
    function sec(k) {
      if (bitti) return;
      bitti = true;
      bayrak.remove();
      if (k === kuzey) { harfler(kuzey); ctx.cevap(true, { mesaj: 'Evet, kuzey burası!' }); return; }
      yuvalar[k].classList.add('yanlis');
      ctx.cevap(false, { duzelt: () => setTimeout(() => harfler(kuzey), 500) });
    }
    ctx.coz = d => sec(d ? kuzey : (kuzey + 1) % 4);
  }

  /* ---------- 🔐 Sandığın Kilitleri: every fact of the station as a question ---------- */
  const KILIT_SORU = {
    'gunes-dogu': ['Güneş hangi yönden doğar?', ['Doğudan', 'Batıdan', 'Kuzeyden']],
    'gunes-bati': ['Güneş hangi yönden batar?', ['Batıdan', 'Doğudan', 'Güneyden']],
    'ana-yonler': g => g === 4 ? ['Hangisi dört ana yönden biri *değildir*?', ['Kuzeydoğu', 'Güney', 'Doğu']] : ['Hangisi dört ana yönden biri *değildir*?', ['Sağ', 'Kuzey', 'Batı']],
    kuzey: ['Haritalarda kuzey hangi taraftadır?', ['Yukarıda', 'Aşağıda', 'Sağda']],
    guney: ['Kuzeyin tam karşısındaki yön hangisidir?', ['Güney', 'Doğu', 'Batı']],
    dogu: ['Kuzey yukarıdayken doğu hangi taraftadır?', ['Sağda', 'Solda', 'Aşağıda']],
    bati: ['Kuzey yukarıdayken batı hangi taraftadır?', ['Solda', 'Sağda', 'Yukarıda']],
    pusula: ['Pusulanın ibresi her zaman hangi yönü gösterir?', ['Kuzeyi', 'Güneyi', 'Doğuyu']],
    kible: ['Kıble neresidir?', ['Kâbe’nin olduğu yön', 'Güneşin doğduğu yön', 'Kutup Yıldızı’nın yönü']],
    'kible-guney': ['Türkiye’den bakınca Kâbe hangi yönde kalır?', ['Güneyde', 'Kuzeyde', 'Batıda']],
    'piri-reis': ['1513’te ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?', ['Pîrî Reis', 'Cezerî', 'Takiyüddin']],
    kutup: ['Geceleri kuzeyi hangi yıldız gösterir?', ['Kutup Yıldızı', 'Akşam Yıldızı', 'Kayan yıldız']],
    golge: ['Öğle vakti gölgeler hangi yöne düşer?', ['Kuzeye', 'Güneye', 'Doğuya']],
    'sag-sol': ['Yüzün kuzeye dönükken sağ elin hangi yönü gösterir?', ['Doğuyu', 'Batıyı', 'Güneyi']],
    'ara-yonler': ['Hangisi bir ara yöndür?', ['Güneybatı', 'Güney', 'Batı']],
    kd: ['Kuzey ile doğunun arasındaki yön hangisidir?', ['Kuzeydoğu', 'Kuzeybatı', 'Güneydoğu']],
    gd: ['Güney ile doğunun arasındaki yön hangisidir?', ['Güneydoğu', 'Güneybatı', 'Kuzeydoğu']],
    gb: ['Güney ile batının arasındaki yön hangisidir?', ['Güneybatı', 'Güneydoğu', 'Kuzeybatı']],
    kb: ['Kuzey ile batının arasındaki yön hangisidir?', ['Kuzeybatı', 'Kuzeydoğu', 'Güneybatı']],
    'kible-gd': ['İstanbul’dan bakınca kıble hangi yöndedir?', ['Güneydoğu', 'Kuzeybatı', 'Kuzeydoğu']],
    kroki: ['Bir yerin kuşbakışı çizilmiş basit planına ne denir?', ['Kroki', 'Resim', 'Fotoğraf']],
    'gunes-ogle': ['Öğle vakti güneş hangi yöndedir?', ['Güneyde', 'Kuzeyde', 'Doğuda']],
    yosun: ['Ağaçların ve taşların yosunlu yüzü çoğunlukla hangi yöne bakar?', ['Kuzeye', 'Güneye', 'Doğuya']],
    karinca: ['Karıncalar yuvalarının kapısını çoğunlukla hangi yöne açar?', ['Güneye', 'Kuzeye', 'Batıya']],
    'kar-kuzey': ['Çatıların hangi yüzündeki kar daha geç erir?', ['Kuzeye bakan', 'Güneye bakan', 'Doğuya bakan']]
  };
  zamanKesif.kaydet('deniz', {
    arka: 'deniz',
    adimlar: g => [
      { id: 'kesfet', ad: 'Keşfet', simge: '🔍', arka: 'deniz', arkaSecenek: { kiyi: true }, oyna: kesfet },
      {
        id: 'pusula', ad: 'Pusula Ustası', simge: '🧭', arka: 'deniz', gorev: pusulaGorev,
        bilgiler: () => ['ana-yonler', 'ara-yonler', ...kesifKaristir(['gunes-dogu', 'gunes-bati', 'pusula', 'kutup', 'golge', 'guney', 'sag-sol', 'kible-guney', 'kible-gd'])]
      },
      // every direction twice: the parrot flies and the child names it, then the other way round
      { id: 'papagan', ad: 'Papağan Nereye?', simge: '🦜', arka: 'deniz', hazirla: papaganHazirla, gorev: papaganGorev, bilgiler: () => [...kesifKaristir(YON_BILGI), ...kesifKaristir(YON_BILGI)] },
      {
        id: 'doga', ad: 'Doğanın İpuçları', simge: '🌲', arka: 'orman', giris: dogaGiris, gorev: dogaGorev,
        bilgiler: () => kesifKaristir(['gunes-dogu', 'gunes-bati', 'kible-guney', 'golge', 'kutup', 'gunes-ogle', 'yosun', 'karinca', 'kar-kuzey'])
      },
      { id: 'rota', ad: 'Hazine Rotası', simge: '🗺️', arka: 'deniz', gorev: rotaGorev, bilgiler: gg => kesifKaristir(gg === 4 ? ['kd', 'gd', 'gb', 'kb'] : ['kuzey', 'dogu', 'guney', 'bati']) },
      ...(g === 4 ? [{ id: 'kroki', ad: 'Kroki', simge: '🏘️', arka: 'masa', gorev: krokiGorev, bilgiler: () => ['kroki', ...kesifKaristir(['kd', 'gd', 'gb', 'kb'])] }] : []),
      zamanKesif.kilitAdimi(KILIT_SORU),
      { id: 'usta', ad: 'Pîrî Reis’in Hazinesi', simge: '⭐', tur: 'usta', arka: 'deniz', tekrarYok: true, hazirla: ustaHazirla, gorev: ustaGorev, bilgiler: gg => USTA[gg].map(b => b[0]) }
    ]
  });
  function kesifKaristir(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
})();
