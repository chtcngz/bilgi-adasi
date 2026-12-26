// The scene's shared code (the owner's plan, 24.12.2026): a background picture laid into the window, and what gives it depth. A new game with a
// scene uses this one, with evde.css's look (.ev, .derin); the older games (evde.js, kuyruk.js, doga.js) still have their own copy.
// How a scene is planned and looked over: .claude/skills/oyun-sahnesi/. Used by: hareketler.js, yakin.js, daha.js.
// M, a picture's plan: { w, h: its size; x: [left, right], ust, alt: what must be seen, in its pixels; ufuk: the horizon, for the clouds' shadows }
//   katman(bulanik)            the picture, (true: its blurred twin) and the clouds' shadows (HTML; inside the layer the camera moves, if one does)
//   zemin()                    the floor under the picture (HTML; before katman, in the same layer, or a seam shows when the camera is near)
//   bitki(resim)               the two corner plants (HTML; outside that layer). resim(side): the plant's address
//   yer(M, W, H, G, ust)       the picture in a window W × H with G px of buttons below and ust px of bars above: { s, ox, oy, sw, sh, dar }
//   ser(sahne, M, g, W, H, G)  puts all of these layers there
//   pus(p)                     the haze (a css filter): 1 far … 0 the middle … −1 near
//   kutu(e, l, t, w, h)        an element's box, in px
const englishSahne = (() => {
  const kutu = (e, l, t, w, h) => Object.assign(e.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' });
  const katman = bulanik => '<div class="ev-oda"></div>' + (bulanik ? '<div class="ev-oda ev-bulanik"></div>' : '') + '<i class="ev-bulut" aria-hidden="true"><b></b><b></b></i>';
  const zemin = () => '<i class="ev-zemin" aria-hidden="true"></i>';
  const bitki = resim => ['sol', 'sag'].map(y => '<i class="ev-on ' + y + '" style="background-image:url(\'' + resim(y) + '\')" aria-hidden="true"></i>').join('');
  // as wide as the window, what must be seen always in sight and over the buttons; in a low window all of its height fits (dar: it is narrower)
  function yer(M, W, H, G, ust) {
    const [xa, xb] = M.x, boy = M.alt - M.ust;
    const s = Math.min(Math.max(W / M.w, Math.min(W / (xb - xa), (H - G - ust) / boy)), (H - G - 12) / boy), sw = M.w * s, sh = M.h * s;
    return { s, sw, sh, dar: sw < W - 1, ox: sw < W ? (W - sw) / 2 : Math.max(W - sw, Math.min(0, W / 2 - (xa + xb) / 2 * s)),
      oy: Math.max(Math.min(H - G - M.alt * s, (H - sh) * .7), 12 - M.ust * s) };
  }
  function ser(sahne, M, { s, ox, oy, sw, sh, dar }, W, H, G) {
    const dik = W / H < 1.15, $ = q => sahne.querySelector(q);
    for (const e of sahne.querySelectorAll('.ev-oda')) kutu(e, ox, oy, sw, sh);
    kutu($('.ev-zemin'), ox, oy + sh - 3, sw, sh);      // 3: less leaves a line of the sky between them on some phones
    kutu($('.ev-bulut'), Math.max(0, ox + (dar ? sw * .03 : 0)), oy + M.ufuk * s, dar ? sw * .94 : W, Math.max(0, H - oy - M.ufuk * s));
    const gw = dik ? W * .4 : Math.min(W * .25, H * .4), gh = gw * 560 / 820, y = H - G + gh * (dik ? .34 : .3);     // their feet behind the buttons
    kutu($('.ev-on.sol'), -gw * .2, y - gh, gw, gh); kutu($('.ev-on.sag'), W - gw * .8, y - gh, gw, gh);
    sahne.classList.toggle('dar', dar);
    sahne.classList.toggle('yatay', !dik);
  }
  const pus = p => p > 0 ? 'contrast(' + (1 - .13 * p) + ') brightness(' + (1 + .06 * p) + ') saturate(' + (1 - .14 * p) + ')' : p < 0 ? 'contrast(' + (1 - .06 * p) + ') saturate(' + (1 - .16 * p) + ')' : 'none';
  return { katman, zemin, bitki, yer, ser, pus, kutu };
})();
