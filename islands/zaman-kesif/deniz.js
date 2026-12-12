// Yönler ve Harita Adası (Pîrî Reis'in Haritası): directions, compass, Kıble, nature clues, maps & kroki (facts: bilgiler.js › deniz).
// Each topic is an independent 4-stage micro-lesson (deniz-dersler.js: Keşfet → Örnekler → Birlikte → Pekiştirme):
//   1. Güneş ve Ana Yönler  (pusula)   — Pusula Ustası
//   2. Harita ve Pîrî Reis  (papagan)  — Papağan Nereye?
//   3. Doğa İpuçları ve Kıble (doga)   — Doğanın İpuçları
//   4. Hazine Rotası / Ara Yönler ve Rota (rota) — Hazine Rotası
//   5. Kroki (4. sınıf)     (kroki)    — Kroki
//   6. Sandığın Kilitleri   (kilit)    — Tüm bilgilerden kilit soruları
//   7. Pîrî Reis'in Hazinesi (usta)    — Usta görevi
(() => {
  const YON = ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'];
  const YONE = ['kuzeye', 'kuzeydoğuya', 'doğuya', 'güneydoğuya', 'güneye', 'güneybatıya', 'batıya', 'kuzeybatıya'];
  const YONDE = ['kuzeyde', 'kuzeydoğuda', 'doğuda', 'güneydoğuda', 'güneyde', 'güneybatıda', 'batıda', 'kuzeybatıda'];
  const YONUNE = ['kuzeyine', 'kuzeydoğusuna', 'doğusuna', 'güneydoğusuna', 'güneyine', 'güneybatısına', 'batısına', 'kuzeybatısına'];
  const YONUNDE = ['kuzeyinde', 'kuzeydoğusunda', 'doğusunda', 'güneydoğusunda', 'güneyinde', 'güneybatısında', 'batısında', 'kuzeybatısında'];
  const YERDE = ['yukarıdadır', 'sağ üsttedir', 'sağdadır', 'sağ alttadır', 'aşağıdadır', 'sol alttadır', 'soldadır', 'sol üsttedir'];
  const KISA = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  const YON_BILGI = ['kuzey', 'kd', 'dogu', 'gd', 'guney', 'gb', 'bati', 'kb'];
  const dx = [0, 1, 1, 1, 0, -1, -1, -1], dy = [-1, -1, 0, 1, 1, 1, 0, -1];
  const BURST_SYM = ['◆', '•', '●'];
  const yonler = g => g === 4 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6];
  const buyuk = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  const rnd = n => Math.floor(Math.random() * n);
  const sec = list => list[rnd(list.length)];
  const ilkKez = new WeakSet();
  const ilk = ctx => !ilkKez.has(ctx) && !!ilkKez.add(ctx);
  const dersAl = (id, g) => (typeof denizDersler !== 'undefined' ? denizDersler.modul(id, g) : null);

  /* ---------- The compass rose: letters, sockets for letters, a needle a finger turns ---------- */
  function gul(ctx, { harfler = [], yuvalar = [], gizli = [], ibre = false, adim = 2 } = {}) {
    const kutu = ctx.el('div', 'gul-kutu', null, cizim.gul());
    ctx.yer(kutu, 50, 50);
    const api = { kutu, harf: {}, yuva: {}, kabul: null };
    // the rose's centre and radius in its drawing (the painted compass's dial sits below its ring)
    const M = cizim.gulMerkez ? cizim.gulMerkez() : { cx: 50, cy: 50, r: 40 };
    const konum = (e, d, r = 40) => {
      const f = d % 2 ? .71 : 1, k = r / 40 * M.r;
      e.style.left = M.cx + k * f * dx[d] + '%'; e.style.top = M.cy + k * f * dy[d] + '%';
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
      const i = ctx.el('i', 'gul-ibre', kutu, cizim.temali?.() ? '<img class="ba-compass-needle-img" src="' + cizim.ibreResmi() + '" alt="" draggable="false">' : '<svg viewBox="-12 -50 24 100" aria-hidden="true"><path d="M0-48L10 0H-10Z" fill="#E04F3E" stroke="#4A3222" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M0 46L10 0H-10Z" fill="#46636E" stroke="#4A3222" stroke-width="2.4" stroke-linejoin="round"/><circle r="5.5" fill="#F4B942" stroke="#4A3222" stroke-width="1.6"/></svg>');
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
        const a = Math.atan2(e.clientX - r.left - r.width * M.cx / 100, r.top + r.height * M.cy / 100 - e.clientY);
        const d = Math.round(a / (Math.PI / 4) / adim) * adim;
        if (((d % 8) + 8) % 8 !== yon) { api.ayarla(d); playCue('key', { gain: .5 }); }
      };
      kutu.tabIndex = 0; kutu.setAttribute('role', 'slider'); kutu.setAttribute('aria-label', 'Pusula oku');
      kutu.onpointerdown = e => { if (e.target.closest('button')) return; kutu.setPointerCapture(e.pointerId); kutu.classList.add('is-dragging'); nokta(e); };
      kutu.onpointermove = e => { if (kutu.hasPointerCapture(e.pointerId)) nokta(e); };
      // let go: the needle springs onto the direction it points nearest to
      kutu.onpointerup = kutu.onpointercancel = e => {
        if (!kutu.classList.contains('is-dragging')) return;
        kutu.classList.remove('is-dragging'); playCue('tap', { gain: .6 });
      };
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
    ctx.yer(s, 50, 50); cizim.yonla(s, d);
    playCue('splash', { gain: .4 });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      s.style.left = 50 + 46 * dx[d] + '%'; s.style.top = 50 + 46 * dy[d] + '%'; s.classList.add('gidiyor');
    }));
  }

  function kuzeyRozeti(ctx, x = 95, y = 9) {
    const r = ctx.el('div', 'kuzey-rozet', null, cizim.yonOk(0, '#D94536') + '<b>K</b>');
    r.title = 'Kuzey yukarıda';
    return ctx.yer(r, x, y);
  }

  /* ---------- Pusula Ustası (Güneş ve Ana Yönler) ---------- */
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
    ctx.soyle(ipucu + (ilk(ctx) ? ' Oku parmağınla çevir, sonra Yelken aç düğmesine dokun.' : ''));
    const solBtn = ctx.btn(ctx.tepsi, '', () => G.ayarla(G.yon() - adim), 'dondur');
    solBtn.setAttribute('aria-label', 'Sola çevir');
    solBtn.innerHTML = '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:auto" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
    const sagBtn = ctx.btn(ctx.tepsi, '', () => G.ayarla(G.yon() + adim), 'dondur');
    sagBtn.setAttribute('aria-label', 'Sağa çevir');
    sagBtn.innerHTML = '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:auto" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>';
    const baslaBtn = ctx.btnIkon(ctx.tepsi, 'Yelken aç', () => {
      if (G.yon() === d) {
        G.etiket(d); yelken(ctx, d);
        ctx.cevap(true, { mesaj: buyuk(YON[d]) + '! Rüzgâr arkamızda.' });
      } else {
        ctx.cevap(false, {
          aciklama: buyuk(YON[d]) + ' olacaktı. ' + ctx.bilgi(id),
          duzelt: () => { G.ayarla(d); G.etiket(d); setTimeout(() => yelken(ctx, d), 800); }
        });
      }
    }, { cls: 'primary-action', ikonSag: 'ileri' });
    ctx.coz = dogru => { G.ayarla(dogru ? d : (d + adim) % 8); baslaBtn.click(); };
  }

  // The letters of the main (or in-between) directions put on an empty rose.
  // Pedagogically gentle: a wrong socket never wipes the whole puzzle; Bilge gently names the socket and lets
  // the child retry that letter and finish the compass rose (still recording if help was needed so it gets another round).
  function harfGorevi(ctx, id) {
    const ara = id === 'ara-yonler', hedefler = ara ? [1, 3, 5, 7] : [0, 2, 4, 6];
    const G = gul(ctx, { harfler: ara ? [0, 2, 4, 6] : [], yuvalar: hedefler });
    ctx.soyle(ara ? 'Ara yönlerin harflerini pusula gülünde yerlerine koy.' : 'Dört ana yönün harflerini pusula gülünde yerlerine koy.');
    const taslar = {};
    for (const d of ctx.karistir(hedefler)) {
      const t = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'harf-tas'), d);
      t.innerHTML = '<b>' + KISA[d] + '</b><small>' + buyuk(YON[d]) + '</small>';
      taslar[d] = t;
    }
    let kalan = hedefler.length, hatali = false;
    G.kabul = (v, p, h) => {
      const d = Number(v), yer = Number(h.dataset.yon);
      if (h.classList.contains('dolu')) return;
      if (d !== yer) {
        hatali = true;
        playCue('retry');
        fx.bump(h, 'kz-salla');
        ctx.duygu('tesvik', true);
        ctx.mesaj('Burası ' + YON[yer] + '. ' + KISA[d] + ' (' + buyuk(YON[d]) + ') harfi ' + YERDE[d] + '. Bir daha dene!', 'duzelt', 'ipucu');
        return;
      }
      playCue('pop'); G.doldur(d); p.remove(); ctx.mesaj('');
      if (--kalan === 0) {
        G.kabul = null;
        if (!hatali) ctx.cevap(true, { mesaj: 'Harika! Bütün yön harflerini doğru yerleştirdin!' });
        else ctx.cevap(false, { aciklama: 'Harfleri tamamladın! ' + ctx.bilgi(id), bekle: 1800 });
      }
    };
    ctx.coz = dogru => {
      if (!dogru) hatali = true;
      hedefler.forEach(x => { G.doldur(x); taslar[x]?.remove(); });
      G.kabul = null;
      if (dogru) ctx.cevap(true); else ctx.cevap(false, { aciklama: ctx.bilgi(id), bekle: 1000 });
    };
  }

  /* ---------- Papağan Nereye? (Harita ve Pîrî Reis) ---------- */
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
    const s = papaganlar.get(ctx), g = ctx.g;
    ctx.tepsi.replaceChildren(); ctx.mesaj('');
    ctx.alan.querySelectorAll('.ada-etiket, .papagan-parsomen').forEach(e => e.remove());
    s.kus.classList.remove('uctu'); s.kus.style.left = '50%'; s.kus.style.top = '47%';
    Object.values(s.ada).forEach(a => a.classList.remove('dogru', 'yanlis'));

    if (id === 'piri-reis') {
      s.tik = null;
      const par = ctx.yer(ctx.el('div', 'papagan-parsomen', null, cizim.parsomen(true)), 50, 50);
      ctx.soyle('1513’te ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?');
      ctx.secenek('Pîrî Reis', ['Takiyüddin', 'Cezerî'], {
        dogru: () => par.classList.add('dogru')
      });
      return;
    }

    const d = YON_BILGI.indexOf(id);
    const etiket = x => {
      const e = ctx.el('span', 'ada-etiket', null); e.textContent = buyuk(YON[x]);
      ctx.yer(e, 50 + 34 * dx[x], 50 + 38 * dy[x] + 9);
    };
    s.sayac[id] = (s.sayac[id] || 0) + 1;
    if (s.sayac[id] % 2 === 1) {
      s.tik = null;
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
      ctx.coz = dogru => {
        const hedefYazi = buyuk(YON[d]);
        [...ctx.tepsi.children].find(b => (b.textContent === hedefYazi) === dogru)?.click();
      };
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
      ctx.coz = dogru => s.tik?.(dogru ? d : yonler(g).find(x => x !== d));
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
      koy(x, y, d) { konum(gemi, x, y); cizim.yonla(gemi, d); },
      nesne(x, y, html, cls) { const e = ctx.el('div', 'tahta-nesne ' + cls, t, html); konum(e, x, y); return e; },
      iz(x, y) { const e = ctx.el('i', 'tahta-iz', t); konum(e, x, y); return e; }
    };
    return api;
  }
  // A direction turned into its mirror (east ↔ west, north ↔ south, north-east ↔ north-west …).
  const ayna = d => d % 4 === 0 ? (d + 4) % 8 : (8 - d) % 8;

  /* ---------- Hazine Rotası / Ara Yönler ve Rota ---------- */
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
    if (id === 'ara-yonler') return harfGorevi(ctx, 'ara-yonler');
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
    ctx.soyle(ilk(ctx) ? 'Gemiyi hazineye götür! Yön kartlarıyla rotayı yaz; her kart bir kare. Sonra Yola çık düğmesine dokun.' : 'Hazineye giden rotayı yaz.');
    const program = [];
    const serit = ctx.el('div', 'program', ctx.tepsi);
    const ciz = () => {
      serit.replaceChildren();
      if (!program.length) { serit.textContent = 'Rota: yön kartlarına dokun'; return; }
      program.forEach(x => {
        ctx.el('span', 'program-adim', serit, (g === 2 ? cizim.yonOk(x, '#FFFFFF') : '') + '<span>' + buyuk(YON[x]) + '</span>');
      });
    };
    ciz();
    const kartlar = ctx.el('div', 'kartlar', ctx.tepsi);
    for (const x of yonler(g)) {
      const b = ctx.btn(kartlar, '', () => { if (program.length < 8) { program.push(x); ciz(); } }, 'yon-kart');
      b.innerHTML = (g === 2 ? cizim.yonOk(x, '#4A3222') : '') + '<span>' + buyuk(YON[x]) + '</span>';
    }
    ctx.btnIkon(ctx.tepsi, 'Sil', () => { program.pop(); ciz(); }, { ikonAd: 'tekrar' });
    const yolaCik = ctx.btnIkon(ctx.tepsi, 'Yola çık', async () => {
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
        sandik.innerHTML = cizim.sandik(true); fx.burst(sandik, { count: 14, symbols: BURST_SYM });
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
    }, { cls: 'primary-action', ikonSag: 'ileri' });
    ctx.coz = dogru => { program.splice(0, program.length, ...(dogru ? adimlar : [adimlar[0]])); ciz(); yolaCik.click(); };
  }

  /* ---------- Kroki (4th grade) ---------- */
  const KROKI_NESNE = [['cami', 'Cami', 'Camiyi'], ['park', 'Park', 'Parkı'], ['ev', 'Ev', 'Evi'], ['carsi', 'Çarşı', 'Çarşıyı'], ['firin', 'Fırın', 'Fırını']];
  function krokiGorev(ctx, id) {
    ctx.yeni();
    if (id === 'kroki') {
      ctx.soyle('Bu üç resimden hangisi bir kroki? Dokun.');
      const btns = [];
      ctx.karistir(['kroki', 'on', 'manzara']).forEach((t, i) => {
        const b = ctx.el('button', 'kroki-secenek', null, cizim.krokiOrnek(t));
        b.dataset.tur = t; b.setAttribute('aria-label', (i + 1) + '. resim');
        ctx.yer(b, 20 + i * 30, 50);
        b.onclick = () => {
          if (t === 'kroki') { b.classList.add('dogru'); ctx.cevap(true, { mesaj: 'Evet! Yukarıdan, kuşbakışı çizilmiş.' }); return; }
          b.classList.add('yanlis');
          ctx.cevap(false, { duzelt: () => ctx.alan.querySelector('[data-tur="kroki"]').classList.add('dogru') });
        };
        btns.push(b);
      });
      ctx.coz = dogru => btns.find(b => (b.dataset.tur === 'kroki') === dogru)?.click();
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
    const ok = ctx.el('div', 'kroki-kuzey', kagit, (cizim.temali?.() ? '<b>K</b>' + cizim.gul() : cizim.yonOk(0, '#D94536') + '<b>K</b>'));
    ok.title = 'Kuzey';
    ctx.soyle(adiyi + ' okulun ' + YONUNE[d] + ' yerleştir.' + (ilk(ctx) ? ' Bu bir kroki: mahalleye kuşbakışı bakıyoruz.' : ''));
    const p = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'kroki-tas'), tur);
    p.innerHTML = cizim.krokiSimge(tur) + '<span>' + adi + '</span>';
    ctx.coz = dogru => {
      const tx = dogru ? 2 + dx[d] : 2 - dx[d], ty = dogru ? 2 + dy[d] : 2 - dy[d];
      hucre[ty * 5 + tx]?.click();
    };
  }

  /* ---------- Usta görevi: Pîrî Reis'in Hazinesi ---------- */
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
      ctx.secenek(secenekler[0], secenekler.slice(1));
      return;
    }
    const [, d, n] = bacak, T = s.T;
    const sigar = (x, y) => [...Array(n)].every((_, i) => T.icinde(x + dx[d] * (i + 1), y + dy[d] * (i + 1)));
    if (!sigar(s.x, s.y)) {
      for (let n2 = 0; n2 < 100; n2++) { const x = rnd(SUT), y = rnd(SAT); if (sigar(x, y)) { s.x = x; s.y = y; break; } }
      T.koy(s.x, s.y);
    }
    const hx = s.x + dx[d] * n, hy = s.y + dy[d] * n;
    let x = s.x, y = s.y, atilan = 0;
    const kalan = ctx.el('span', 'kalan', ctx.tepsi);
    const yaz = () => { kalan.innerHTML = '<span class="kz-mini-gemi">' + cizim.gemi() + '</span><span>' + (n - atilan) + ' kare kaldı</span>'; };
    yaz();
    ctx.soyle(USTA_SOZ[id](n) + (ilk(ctx) ? ' Gemiyi yanındaki karelere dokunarak sür.' : ''));
    const sandikKontrol = () => { if (s.x === s.son[0] && s.y === s.son[1]) { s.sandik.innerHTML = cizim.sandik(true); fx.burst(s.sandik, { count: 14, symbols: BURST_SYM }); } };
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

  /* ---------- Doğanın İpuçları (Doğa İpuçları ve Kıble) ---------- */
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
  const KENAR = [[50, 22], [81, 50], [50, 78], [19, 50]];
  const UFUK = [[50, 8], [93, 50], [50, 92], [7, 50]];
  const KENAR_HARF = ['K', 'D', 'G', 'B'];

  function dogaGorev(ctx, id) {
    ctx.yeni();
    const ip = IPUCLARI[id], s = rnd(4), kuzey = ip.kuzey(s);
    // the painted forest has a sun of its own (top right): a clue that is the sun, the night sky or a shadow keeps the
    // flat drawn forest, so the picture never shows a sun where the clue says it is not
    ctx.arka('orman', ip.gunes || ip.gece || id === 'golge' ? { cizim: true } : {});
    if (ip.gece) ctx.el('div', 'gok gece', ctx.alan);
    if (ip.ciz) ctx.yer(ctx.el('div', 'doga-ipucu', null, ip.ciz(s)), 50, 50);
    if (ip.gunes) {
      const [x, y] = UFUK[s];
      ctx.el('div', 'doga-isik isik-' + ip.gunes + ' k' + s, ctx.alan);
      ctx.yer(ctx.el('div', 'doga-gunes', null, cizim.gunes()), x, y);
    }
    if (ip.gece) ctx.yer(ctx.el('div', 'doga-yildiz', null, cizim.yildiz('#FFE882')), ...UFUK[s]);
    const yuvalar = KENAR.map(([x, y], k) => {
      const h = ctx.yer(ctx.btn(ctx.alan, '?', () => {}, 'doga-yuva'), x, y);
      h.dataset.kenar = k; h.dataset.hedef = '';
      h.setAttribute('aria-label', ['Üst', 'Sağ', 'Alt', 'Sol'][k] + ' kenar');
      h.addEventListener('click', () => secKenar(k));
      return h;
    });
    const bayrak = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'doga-bayrak'), 'K');
    bayrak.innerHTML = cizim.kuzeyBayragi() + '<span>Kuzey bayrağı</span>';
    const harfler = k => yuvalar.forEach((h, i) => { h.textContent = KENAR_HARF[(i - k + 4) % 4]; h.classList.add(i === k ? 'kuzey' : 'harf'); });
    ctx.soyle(ip.soz + ' Kuzey hangi tarafta? K bayrağını o kenara sürükle ya da kenara dokun.');
    let bitti = false;
    function secKenar(k) {
      if (bitti) return;
      bitti = true;
      bayrak.remove();
      if (k === kuzey) { harfler(kuzey); ctx.cevap(true, { mesaj: 'Evet, kuzey burası!' }); return; }
      yuvalar[k].classList.add('yanlis');
      ctx.cevap(false, { duzelt: () => setTimeout(() => harfler(kuzey), 500) });
    }
    ctx.coz = d => secKenar(d ? kuzey : (kuzey + 1) % 4);
  }

  /* ---------- Sandığın Kilitleri: every fact of the station as a question ---------- */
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

  // Bölüm 3's painted badges: the island on the bay's map and its seven stations
  const RESIM = 'assets/images/genel-kultur/yonler-ve-harita/';
  const ROZET = id => RESIM + 'duraklar/' + { pusula: '01-pusula', papagan: '02-papagan', doga: '03-doga-ipuclari', rota: '04-hazine-rotasi',
    kroki: '05-kroki', kilit: '06-kilitler', usta: '07-piri-reis-hazinesi' }[id] + '.svg';
  const rozetli = adim => ({ ...adim, resim: ROZET(adim.id) });

  zamanKesif.kaydet('deniz', {
    arka: 'deniz', resim: RESIM + 'harita-yonler-ve-harita.webp',
    adimlar: g => [
      {
        id: 'pusula', ad: 'Güneş ve Ana Yönler', simge: '🧭', arka: 'deniz',
        ders: gg => dersAl('pusula', gg),
        gorev: pusulaGorev,
        bilgiler: () => ['ana-yonler', ...kesifKaristir(['gunes-dogu', 'gunes-bati', 'pusula', 'kutup', 'golge', 'guney', 'sag-sol', 'kible-guney', 'kible-gd'])]
      },
      {
        id: 'papagan', ad: 'Harita ve Pîrî Reis', simge: '🦜', arka: 'deniz',
        ders: gg => dersAl('papagan', gg),
        hazirla: papaganHazirla,
        gorev: papaganGorev,
        bilgiler: () => [...kesifKaristir(YON_BILGI), ...kesifKaristir(YON_BILGI), 'piri-reis']
      },
      {
        id: 'doga', ad: 'Doğa İpuçları ve Kıble', simge: '🌲', arka: 'orman',
        ders: gg => dersAl('doga', gg),
        gorev: dogaGorev,
        bilgiler: () => kesifKaristir(['gunes-dogu', 'gunes-bati', 'kible-guney', 'golge', 'kutup', 'gunes-ogle', 'yosun', 'karinca', 'kar-kuzey'])
      },
      {
        id: 'rota', ad: g === 4 ? 'Ara Yönler ve Rota' : 'Hazine Rotası', simge: '🗺️', arka: 'deniz',
        ders: gg => dersAl('rota', gg),
        gorev: rotaGorev,
        bilgiler: gg => gg === 4 ? ['ara-yonler', ...kesifKaristir(['kd', 'gd', 'gb', 'kb'])] : kesifKaristir(['kuzey', 'dogu', 'guney', 'bati'])
      },
      ...(g === 4 ? [{
        id: 'kroki', ad: 'Kroki', simge: '🏘️', arka: 'masa',
        ders: gg => dersAl('kroki', gg),
        gorev: krokiGorev,
        bilgiler: () => ['kroki', ...kesifKaristir(['kd', 'gd', 'gb', 'kb'])]
      }] : []),
      zamanKesif.kilitAdimi(KILIT_SORU),
      {
        id: 'usta', ad: 'Pîrî Reis’in Hazinesi', simge: '⭐', tur: 'usta', arka: 'deniz', tekrarYok: true,
        hazirla: ustaHazirla, gorev: ustaGorev,
        bilgiler: gg => USTA[gg].map(b => b[0])
      }
    ].map(rozetli)
  });

  function kesifKaristir(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
})();
