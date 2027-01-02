// Genel Kültür Koyu · the no-scroll window of the seven islands (with core/css/bilgi-adasi-ortak-ui.css).
// The CSS lets a lesson's or a game's scene give up height first. When even the shrunk scene cannot make the window
// fit (a phone like 375 × 667, a lesson with many cards), the window's content is scaled down as one piece with CSS
// zoom, just enough to fit: the bars, the scene and the buttons keep their proportions, nothing is cut and nothing
// scrolls. On a big screen it is scaled up the same way, as far as it fits. Measured again whenever the content, the window's size or the screen changes.
(() => {
  const PENCERELER = ['genel-game', 'kesif-game'];
  const ALT_SINIR = 0.55;
  // a big monitor or a TV: the content may also grow
  const ustSinir = () => innerWidth >= 1500 && innerHeight >= 850 ? 1.35 : 1;

  // the part of a window that is scaled: the clock islands' stage, the topic islands' lesson or game
  const hedefi = d => d.id === 'genel-game' ? d.querySelector('#genel-stage')
    : [d.querySelector('#kz-ders'), d.querySelector('#kz-oyun')].find(e => e && !e.hidden);

  function sigiyor(d, h) {
    if (d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1) return false;
    if (h.scrollHeight > h.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1) return false;
    // a lesson's shell hides what does not fit, so its parts are measured too: by their layout boxes, because a part
    // that jumps or shakes at that moment (scrollHeight counts it) must not shrink the window
    for (const k of h.querySelectorAll('.gk-kabuk, .gk-kabuk > .gk-alan')) {
      if (!k.offsetParent) continue;
      for (const c of k.children) {
        const ust = c.offsetParent === k ? c.offsetTop : c.offsetTop - k.offsetTop;
        if (c.offsetParent && ust + c.offsetHeight > k.offsetHeight + 1) return false;
      }
    }
    // a scene must keep a size the child can play in
    const enAz = Math.min(150, d.clientHeight * 0.26);
    for (const s of h.querySelectorAll('.gk-sahne, #kz-sahne')) {
      if (!s.offsetParent) continue;
      if (s.getBoundingClientRect().height < enAz - 1) return false;
    }
    for (const ic of h.querySelectorAll('.gk-sahne-icerik')) {
      if (ic.offsetParent && (ic.scrollHeight > ic.clientHeight + 2 || ic.scrollWidth > ic.clientWidth + 2)) return false;
    }
    return true;
  }

  function sigdir(d) {
    if (!d.open) return;
    const h = hedefi(d);
    for (const e of d.querySelectorAll('#genel-stage, #kz-ders, #kz-oyun')) if (e !== h) e.style.zoom = '';
    if (!h) return;
    // the confetti's canvas is as big as the screen: it must not count as content while the window is measured
    const konfeti = [...d.querySelectorAll('.fx-confetti')];
    for (const c of konfeti) c.style.height = c.style.width = '0';
    const oldu = z => { h.style.zoom = z === 1 ? '' : z.toFixed(3); return sigiyor(d, h); };
    const enCok = ustSinir();
    if (!oldu(enCok)) {
      let alt = enCok > 1 && oldu(1) ? 1 : ALT_SINIR, ust = alt === 1 ? enCok : 1;
      for (let i = 0; i < 7; i++) {
        const z = (alt + ust) / 2;
        if (oldu(z)) alt = z; else ust = z;
      }
      oldu(alt);
    }
    for (const c of konfeti) c.style.height = c.style.width = '';
  }

  const bekleyen = new Set();
  let kare = 0;
  function planla(d) {
    bekleyen.add(d);
    if (kare) return;
    kare = requestAnimationFrame(() => {
      kare = 0;
      const liste = [...bekleyen]; bekleyen.clear();
      liste.forEach(sigdir);
    });
  }

  function izle(d) {
    new MutationObserver(kayitlar => {
      // the window's own confetti and stickers do not change its layout
      if (kayitlar.every(k => [...k.addedNodes, ...k.removedNodes].every(n => n.nodeType === 1 && n.matches?.('.fx-confetti, .kz-cikartma, .fx-burst')))) return;
      planla(d);
    }).observe(d, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'hidden'] });
    new ResizeObserver(() => planla(d)).observe(d);
    // a picture that arrives later can change the content's height
    d.addEventListener('load', () => planla(d), true);
  }

  function kur() {
    for (const id of PENCERELER) { const d = document.getElementById(id); if (d) izle(d); }
    addEventListener('resize', () => PENCERELER.forEach(id => { const d = document.getElementById(id); if (d?.open) planla(d); }));
    document.fonts?.ready?.then(() => PENCERELER.forEach(id => { const d = document.getElementById(id); if (d?.open) planla(d); }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
  window.ortakUi = { sigdir: id => { const d = document.getElementById(id); if (d) sigdir(d); } };
})();
