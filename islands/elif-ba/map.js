// Elif Ba Adası's map, built on the shared GenelKulturHarita diorama engine (core/js/genel-kultur-harita-yeni.js)
// so all three levels match Genel Kültür Koyu's exact spacing, sea/path stepping stones, village houses and full-screen layout:
//  1. bays  : Harf, Bitişik, Cezm, Tenvin, Şedde, Uzatma, Âyet Koyu (koyCiz)
//  2. bay   : the 7 islets of a bay (koyCiz)
//  3. islet : the stations/steps inside an islet (adaCiz, village cottages on a painted path)
const elifMap = (() => {
  const { coves, coveGlyphs, LETTER_COVES, bays, bayCoves, bayOf } = elifData;
  const DIORAMA = {
    ortak: 'assets/images/genel-kultur/harita-ortak',
    adalar: 'assets/images/genel-kultur',
    zeminler: 'assets/images/genel-kultur/harita-zeminler',
    svg: 'assets/images/genel-kultur/harita-svg'
  };
  const BAY_ART = [
    'assets/images/liman/koyler/koy-elif-ba.webp',
    'assets/images/liman/adalar/ada-din-1.webp',
    'assets/images/liman/adalar/ada-din-2.webp',
    'assets/images/genel-kultur/romen-rakamlari/harita-romen-rakamlari.webp',
    'assets/images/liman/koyler/koy-din-bilgisi.webp',
    'assets/images/genel-kultur/mevsimler/harita-mevsimler.webp',
    'assets/images/liman/adalar/elif-ayet.webp'
  ];
  const BAY_PATIKA = [
    'patika-romen-rakamlari.webp',
    'patika-mevsimler.webp',
    'patika-takvim.webp',
    'patika-paralar-ve-olcme.webp',
    'patika-dijital-saat.webp',
    'patika-yonler-ve-harita.webp',
    'patika-analog-saat.webp'
  ];
  const gkh = () => window.GenelKulturHarita;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  let host = null;
  let handlers = {};
  let model = null;
  let level = 'bays';
  let shownBay = 0;
  let shownIslet = 0;
  let at = 0;
  let moving = false;

  const stateMap = s => (s === 'done' ? 'done' : s === 'current' || s === 'now' ? 'now' : 'locked');
  const gkhRoot = () => host && host.querySelector('.gkh-root');

  function paint(keepScroll = false) {
    if (!host || !model || !gkh()) return;
    const prevView = host.querySelector('.gkh-viewport');
    const prevTop = prevView ? prevView.scrollTop : 0;
    const keep = keepScroll && !!prevView;

    if (level === 'bays') {
      const doneCount = bays.filter((_, b) => model.bay(b) === 'done').length;
      gkh().koyCiz(host, {
        paths: DIORAMA,
        tema: 'elif-ba',
        baslik: 'Elif Ba Adası',
        geriEtiket: 'Keşif Limanı',
        sayacMetni: doneCount + ' / ' + bays.length,
        konum: Math.min(bays.length - 1, Math.max(0, bayOf(at))),
        otomatikOdak: !keep,
        items: bays.map((bay, b) => {
          const st = model.bay(b);
          return {
            id: 'elif-bay-' + b,
            ad: bay.name,
            kisa: bay.name,
            tamAd: bay.name,
            resim: BAY_ART[b % BAY_ART.length],
            durum: stateMap(st),
            not: bay.soon ? 'Yakında' : (bay.sample + ' · ' + bay.lead)
          };
        }),
        onGeri: () => { const back = $('elif-back'); if (back) back.click(); },
        onSec: (_item, b) => { if (!moving) handlers.bay?.(b); },
        onKilitliTikla: (_item, b) => { if (!moving) handlers.bay?.(b); },
        kilitMesaji: (_item, b) => bays[b]?.soon ? '🔒 Yakında açılacak' : '🔒 Önce önceki koyu tamamla'
      });
    } else if (level === 'bay') {
      const list = bayCoves(shownBay);
      const doneCount = list.filter(k => model.islet(k) === 'done').length;
      const locInBay = Math.max(0, list.indexOf(at));
      gkh().koyCiz(host, {
        paths: DIORAMA,
        tema: 'elif-ba',
        baslik: bays[shownBay].name,
        geriEtiket: 'Koylara dön',
        sayacMetni: doneCount + ' / ' + list.length,
        konum: locInBay,
        otomatikOdak: !keep,
        items: list.map((k, idx) => {
          const st = model.islet(k);
          return {
            id: 'elif-isle-' + k,
            ad: coves[k],
            kisa: coves[k].replace(' Adacığı', ''),
            tamAd: coves[k],
            resim: BAY_ART[(shownBay + idx) % BAY_ART.length],
            durum: stateMap(st),
            not: coveGlyphs(k).join(' ')
          };
        }),
        onGeri: () => { if (!moving) handlers.up?.(); },
        onSec: (_item, idx) => { if (!moving) handlers.islet?.(list[idx]); },
        onKilitliTikla: (_item, idx) => { if (!moving) handlers.islet?.(list[idx]); },
        kilitMesaji: () => '🔒 Önce sıradaki adacığı tamamla'
      });
    } else {
      const stations = model.stations(shownIslet);
      const b = bayOf(shownIslet);
      const idxInBay = shownIslet % LETTER_COVES;
      const doneCount = stations.filter(s => s.state === 'done').length;
      const nowIdx = stations.findIndex(s => s.state === 'now');
      const konum = nowIdx >= 0 ? nowIdx : Math.max(0, doneCount - 1);
      gkh().adaCiz(host, {
        paths: DIORAMA,
        tema: 'elif-ba',
        baslik: coves[shownIslet],
        geriEtiket: bays[b].name,
        sayacYildiz: false,
        sayacMetni: doneCount + ' / ' + stations.length,
        zemin: DIORAMA.zeminler + '/' + BAY_PATIKA[b % BAY_PATIKA.length],
        zirveResim: BAY_ART[(b + idxInBay) % BAY_ART.length],
        konum,
        otomatikOdak: !keep,
        items: stations.map((st, n) => ({
          id: 'elif-station-' + n,
          ad: st.name,
          tamAd: st.label || st.name,
          simge: st.icon || '⭐',
          durum: stateMap(st.state),
          not: st.game ? 'Oyun' : ''
        })),
        onGeri: () => { if (!moving) handlers.up?.(); },
        onSec: (_item, n) => { if (!moving) handlers.station?.(shownIslet, n); },
        onKilitliTikla: (_item, n) => { if (!moving) handlers.station?.(shownIslet, n); },
        kilitMesaji: () => '🔒 Önce sıradaki adımı bitir'
      });
    }

    if (keep) {
      const v = host.querySelector('.gkh-viewport');
      if (v) v.scrollTop = prevTop;
    }
  }

  function build(container, h) {
    host = container;
    handlers = h || {};
    host.classList.add('is-diorama');
    if (model) paint(false);
  }

  function render(nextModel) {
    model = nextModel;
    paint(true);
  }

  function reset(k) {
    at = k;
    level = 'bays';
    shownBay = bayOf(k);
    shownIslet = k;
    if (model) paint(false);
  }

  const busy = async task => { moving = true; try { await task(); } finally { moving = false; } };

  const enterBay = b => busy(async () => {
    shownBay = b;
    level = 'bay';
    playCue('splash', { gain: 0.5 });
    paint(false);
    await wait(120);
  });

  const leaveBay = () => busy(async () => {
    level = 'bays';
    paint(false);
    await wait(120);
  });

  const enterIslet = k => busy(async () => {
    shownBay = bayOf(k);
    shownIslet = k;
    level = 'islet';
    playCue('pop', { gain: 0.6 });
    paint(false);
    await wait(120);
  });

  const leaveIslet = () => busy(async () => {
    level = 'bay';
    paint(false);
    await wait(120);
  });

  const walk = k => busy(async () => {
    const g = gkhRoot();
    const list = bayCoves(shownBay);
    const targetIdx = list.indexOf(k);
    at = k;
    if (g && level === 'bay' && targetIdx >= 0) {
      await gkh().bilgeTasi(g, targetIdx, { gerekirse: true });
    }
    paint(true);
  });

  const board = () => busy(async () => {
    playCue('splash', { gain: 0.5 });
    await wait(250);
  });

  const sail = (b, landing) => busy(async () => {
    const g = gkhRoot();
    if (g && level === 'bays') {
      await gkh().bilgeTasi(g, b, { gerekirse: true });
    }
    at = landing;
    shownBay = b;
    paint(true);
  });

  const celebrate = b => busy(async () => {
    const g = gkhRoot();
    if (g && level === 'bays') {
      gkh().kilitAc(g, b);
      gkh().yildizDoldur(g, b, 3);
    }
    playCue('island');
    await wait(600);
  });

  function nudge(kind, index, className = 'denied') {
    if (!host) return;
    let node = null;
    if (kind === 'now') node = host.querySelector('.gkh-node.is-now');
    else if (kind === 'bay' || kind === 'station') node = host.querySelector('.gkh-node[data-idx="' + index + '"]');
    else if (kind === 'islet') {
      const idx = bayCoves(shownBay).indexOf(index);
      if (idx >= 0) node = host.querySelector('.gkh-node[data-idx="' + idx + '"]');
    }
    if (node) fx.bump(node, className);
  }

  return {
    build, render, reset, enterBay, leaveBay, enterIslet, leaveIslet, walk, board, sail, celebrate, nudge,
    level: () => level,
    shown: () => level === 'islet' ? shownIslet : shownBay,
    at: () => at,
    moving: () => moving,
    station: n => host ? host.querySelector('.gkh-node[data-idx="' + n + '"]') : null
  };
})();
