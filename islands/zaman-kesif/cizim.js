// The drawings of Genel Kültür Koyu's topic islands (islands/zaman-kesif/): crisp, warm storybook SVGs matching
// Bilgi Adası's sunlit Mediterranean island aesthetic. Every scene background keeps a calm, uncluttered center stage
// with rich perimeter detail so game pieces always stand out clearly.
const cizim = (() => {
  let n = 0;
  const id = name => name + (++n);
  const svg = (vb, body, cls = '') => '<svg class="cz ' + cls + '" viewBox="' + vb + '" aria-hidden="true">' + body + '</svg>';
  const hilal = (x, y, r, renk = '#f2c14e') =>
    '<path d="M' + (x + r * .25) + ' ' + (y - r) + 'a' + r + ' ' + r + ' 0 1 0 0 ' + 2 * r + 'a' + r * .78 + ' ' + r * .78 + ' 0 1 1 0-' + 2 * r + 'z" fill="' + renk + '"/>';

  /* ---------- Yönler ve Harita ---------- */
  // A sailing ship seen from above, bow pointing up, red crescent pennant at stern.
  function gemi() {
    const g = id('gk'), y = id('gy');
    return svg('-34 -50 68 100',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="#6b3b1a"/><stop offset=".5" stop-color="#bd7a3e"/><stop offset="1" stop-color="#6b3b1a"/></linearGradient>' +
      '<linearGradient id="' + y + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#efe3c8"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="3" cy="8" rx="18" ry="42" fill="#093847" opacity=".22"/>' +
      '<path d="M0-45C16-26 18 8 13 39H-13C-18 8-16-26 0-45Z" fill="url(#' + g + ')" stroke="#3e200e" stroke-width="2.2"/>' +
      '<path d="M0-37C10-22 12 6 8 33H-8C-12 6-10-22 0-37Z" fill="#dfa96e"/>' +
      '<path d="M-8-11H8M-9 3H9M-8 17H8M0-34V32" stroke="#a66c38" stroke-width="1.4" opacity=".65"/>' +
      '<path d="M-27-9Q0 8 27-9L25 0Q0 16-25 0Z" fill="url(#' + y + ')" stroke="#bda986" stroke-width="1.6"/>' +
      '<path d="M-21 15Q0 26 21 15L19 22Q0 32-19 22Z" fill="url(#' + y + ')" stroke="#bda986" stroke-width="1.6"/>' +
      '<circle cx="0" cy="-2" r="3.2" fill="#4a2810"/><circle cx="0" cy="19" r="2.6" fill="#4a2810"/>' +
      '<rect x="-7.5" y="37" width="15" height="9.5" rx="1.5" fill="#c92a2a" stroke="#7f1d1d" stroke-width="1"/>' + hilal(-1.5, 41.8, 3, '#fff'), 'gemi');
  }

  // A cheerful tropical parrot, side view.
  function papagan() {
    const g = id('pg');
    return svg('-30 -36 62 72',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38b85c"/><stop offset="1" stop-color="#1e7d3c"/></linearGradient></defs>' +
      '<path d="M-6 14L-16 33L-7 30L-2 35L3 18Z" fill="#1e63b5" stroke="#134078" stroke-width="1.2"/>' +
      '<path d="M-2 14L-7 34L3 31Z" fill="#e53935"/>' +
      '<ellipse cx="0" cy="2" rx="13.5" ry="17.5" fill="url(#' + g + ')" stroke="#165a2b" stroke-width="1.5"/>' +
      '<path d="M-12-2C-19 8-14 19-3 20C-10 12-10 4-12-2Z" fill="#1e63b5" stroke="#134078" stroke-width="1.2"/>' +
      '<path d="M-11 1C-14 7-12 13-5 16" stroke="#f6c94c" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="4" cy="-16" r="11.5" fill="#e53935" stroke="#9e1c1c" stroke-width="1.4"/>' +
      '<path d="M13-20C21-18 21-8 14-5C15-10 14-13 11-14Z" fill="#f7c948" stroke="#9a6b12" stroke-width="1.3"/>' +
      '<circle cx="7.5" cy="-18" r="3.8" fill="#fff"/><circle cx="8.5" cy="-18" r="2" fill="#1b1b1b"/><circle cx="9.2" cy="-18.8" r=".7" fill="#fff"/>' +
      '<path d="M-4 19L-6 23M3 19L4 23" stroke="#8d6e63" stroke-width="2.6" stroke-linecap="round"/>', 'papagan');
  }

  function gunes() {
    const g = id('gg'), h = id('gh');
    let isinlar = '';
    for (let i = 0; i < 12; i++) {
      isinlar += '<path d="M0-47L5.5-31H-5.5Z" fill="' + (i % 2 ? '#ffd54f' : '#ffa726') + '" transform="rotate(' + i * 30 + ')"/>';
    }
    return svg('-52 -52 104 104',
      '<defs>' +
      '<radialGradient id="' + h + '"><stop offset="0" stop-color="#fff59d" stop-opacity=".75"/><stop offset="1" stop-color="#ffca28" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + g + '" cx=".38" cy=".35"><stop offset="0" stop-color="#fffde0"/><stop offset=".55" stop-color="#ffd54f"/><stop offset="1" stop-color="#fb8c00"/></radialGradient>' +
      '</defs>' +
      '<circle r="48" fill="url(#' + h + ')"/>' +
      '<g class="isinlar">' + isinlar + '</g>' +
      '<circle r="27" fill="url(#' + g + ')" stroke="#ef6c00" stroke-width="2.2"/>' +
      '<ellipse cx="-8" cy="-9" rx="7" ry="4" fill="#fff" opacity=".45" transform="rotate(-25 -8 -9)"/>', 'gunes');
  }

  function yildiz(renk = '#fff6b0') {
    const g = id('yg');
    return svg('-24 -24 48 48',
      '<defs><radialGradient id="' + g + '"><stop offset="0" stop-color="#fffde7" stop-opacity=".8"/><stop offset="1" stop-color="#ffe082" stop-opacity="0"/></radialGradient></defs>' +
      '<circle r="22" fill="url(#' + g + ')"/>' +
      '<path d="M0-19L4.8-6H18.5L7.4 2.6L11.5 16.2L0 7.8L-11.5 16.2L-7.4 2.6L-18.5-6H-4.8Z" fill="' + renk + '" stroke="#d49600" stroke-width="1.3" stroke-linejoin="round"/>', 'yildiz');
  }

  // A wooden sundial / marker pole seen from above (used in Keşfet when demonstrating noon shadow).
  function direk() {
    return svg('-22 -22 44 44',
      '<circle r="15" fill="#e8cfa0" stroke="#b3894c" stroke-width="2.5"/>' +
      '<circle r="9" fill="#8d5524" stroke="#4a2810" stroke-width="2.5"/>' +
      '<circle cx="-2" cy="-2" r="3.5" fill="#c98d50"/>', 'direk');
  }

  function kaya() {
    const g = id('kg');
    return svg('-32 -24 64 48',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a59481"/><stop offset="1" stop-color="#6e5e4f"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="11" rx="29" ry="9" fill="#093847" opacity=".24"/>' +
      '<path d="M-24 10C-26-5-14-15-4-11C3-19 19-16 23-4C29 3 26 13 18 14H-18C-22 14-24 12-24 10Z" fill="url(#' + g + ')" stroke="#4a3c30" stroke-width="2.2"/>' +
      '<path d="M-14-6C-8-10-3-7-2-3M6-11C12-12 17-8 18-3" stroke="#d5c8b8" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-22 13C-10 17 10 17 22 13" stroke="#e6fbff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".85"/>', 'kaya');
  }

  function sandik(acik = false) {
    const g = id('sg'), gl = id('sgl');
    const kapak = acik
      ? '<circle cx="0" cy="-12" r="24" fill="url(#' + gl + ')"/>' +
        '<path d="M-23-6L-19-30H19L23-6Z" fill="#7c481c" stroke="#42230d" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M-19-10L-16-26H16L19-10" stroke="#f5c852" stroke-width="3" fill="none"/>' +
        '<ellipse cx="0" cy="-4" rx="19" ry="6.5" fill="#ffd54f"/>' +
        '<g stroke="#b87e00" stroke-width="1.2"><circle cx="-10" cy="-7" r="4.2" fill="#ffca28"/><circle cx="7" cy="-8" r="4.2" fill="#ffca28"/><circle cx="-1" cy="-11" r="4.5" fill="#ffe082"/><circle cx="12" cy="-5" r="3.5" fill="#ffd54f"/><circle cx="-13" cy="-4" r="3.2" fill="#ffd54f"/></g>'
      : '<path d="M-23-4C-23-22 23-22 23-4Z" fill="#8b5222" stroke="#42230d" stroke-width="2.2"/>' +
        '<path d="M-16-12C-8-16 8-16 16-12" stroke="#b6783e" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M-8-18V-4M8-18V-4" stroke="#f2c14e" stroke-width="3.5"/>';
    return svg('-28 -36 56 60',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b57131"/><stop offset="1" stop-color="#7c471b"/></linearGradient>' +
      '<radialGradient id="' + gl + '"><stop offset="0" stop-color="#fff59d" stop-opacity=".85"/><stop offset="1" stop-color="#ffd54f" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<ellipse cx="0" cy="20" rx="23" ry="4.5" fill="#2a1608" opacity=".24"/>' +
      '<rect x="-23" y="-4" width="46" height="23" rx="3" fill="url(#' + g + ')" stroke="#42230d" stroke-width="2.2"/>' +
      '<path d="M-22 4H22M-22 12H22" stroke="#5b3112" stroke-width="1.3" opacity=".45"/>' +
      '<path d="M-8-4V19M8-4V19" stroke="#f2c14e" stroke-width="3.5"/>' + kapak +
      '<rect x="-5" y="-3" width="10" height="10" rx="2" fill="#f7cf62" stroke="#8a5d10" stroke-width="1.6"/>' +
      '<circle cx="0" cy="1.5" r="1.8" fill="#42230d"/>', 'sandik' + (acik ? ' acik' : ''));
  }

  // A mosque from the side: turquoise dome, warm limestone walls, minaret & golden crescents.
  function cami() {
    const g = id('cg');
    return svg('0 -6 102 92',
      '<defs><linearGradient id="' + g + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#86c6d8"/><stop offset="1" stop-color="#357a91"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="83" rx="46" ry="4" fill="#173b3e" opacity=".18"/>' +
      '<rect x="76" y="14" width="9" height="67" rx="1" fill="#f6ebd0" stroke="#8c724c" stroke-width="1.6"/>' +
      '<rect x="72.5" y="32" width="16" height="4.5" rx="1.5" fill="#e6d2a4" stroke="#8c724c" stroke-width="1.2"/>' +
      '<path d="M76 14L80.5 0L85 14Z" fill="url(#' + g + ')" stroke="#255767" stroke-width="1.3"/>' + hilal(81, -2.5, 2.8) +
      '<path d="M13 52A27 27 0 0 1 67 52Z" fill="url(#' + g + ')" stroke="#255767" stroke-width="1.8"/>' +
      '<path d="M26 36A18 18 0 0 1 42 29" stroke="#c3e7f2" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".65"/>' +
      '<rect x="38.5" y="19" width="3" height="8" fill="#c99b32"/>' + hilal(40.5, 16.5, 3.4) +
      '<rect x="7" y="50" width="66" height="31" rx="2" fill="#f6ebd0" stroke="#8c724c" stroke-width="1.7"/>' +
      '<path d="M7 50H73" stroke="#c0664a" stroke-width="3.5"/>' +
      '<path d="M17 81V66A5 5 0 0 1 27 66V81M35 81V62A5 5 0 0 1 45 62V81M53 81V66A5 5 0 0 1 63 66V81" fill="#5c3a28"/>' +
      '<path d="M2 82H98" stroke="#8c724c" stroke-width="3" stroke-linecap="round"/>', 'cami');
  }

  // The Kâbe: black kiswah with golden belt and door.
  function kabe() {
    return svg('0 0 48 46',
      '<path d="M4 12L20 6L44 10L28 17Z" fill="#3a3a3a"/>' +
      '<path d="M4 12L28 17V44L4 38Z" fill="#171717"/><path d="M28 17L44 10V37L28 44Z" fill="#2b2b2b"/>' +
      '<path d="M4 17L28 22V25.5L4 20.5Z" fill="#e2b43b"/><path d="M28 22L44 15V18.5L28 25.5Z" fill="#be9220"/>' +
      '<path d="M32 30L38 27.5V38L32 40.5Z" fill="#e2b43b"/>', 'kabe');
  }

  // A little tropical islet seen from above (for Papağan Nereye?).
  function adacik(tur) {
    const ust = {
      palmiye: '<path d="M0 6C-2-4 2-12 0-20" stroke="#7c522d" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M0-20C-10-26-18-20-20-14C-12-20-6-18 0-20ZM0-20C10-26 18-20 20-14C12-20 6-18 0-20ZM0-20C-4-30 4-32 8-30C2-28 1-24 0-20ZM0-20C-8-28-14-28-16-26C-8-26-4-23 0-20Z" fill="#349a48" stroke="#1d5e28" stroke-width="1.1"/>',
      fener: '<rect x="-5.5" y="-22" width="11" height="26" rx="1" fill="#fffdf8" stroke="#6d4c41" stroke-width="1.3"/><path d="M-5.5-14H5.5M-5.5-4H5.5" stroke="#d93838" stroke-width="4.2"/>' +
        '<rect x="-6.5" y="-28" width="13" height="6" rx="1" fill="#ffd859" stroke="#6d4c41" stroke-width="1.1"/><path d="M-7-28L0-35L7-28Z" fill="#c62828"/>',
      cami: '<path d="M-12 2V-8A12 12 0 0 1 12-8V2Z" fill="#7fc1d4" stroke="#2d5d6d" stroke-width="1.3"/><rect x="13" y="-26" width="4.2" height="28" fill="#f6ebd0" stroke="#8a7350" stroke-width="1.1"/>' +
        '<path d="M13-26L15.1-32L17.2-26Z" fill="#3f7f95"/>' + hilal(0.4, -23, 2.4) + '<rect x="-14" y="-2" width="28" height="7.5" rx="1" fill="#f6ebd0" stroke="#8a7350" stroke-width="1.2"/>',
      kaya: '<path d="M-14 4C-16-6-6-14 2-10C8-16 16-10 15-2C16 4 10 6 4 6H-10Z" fill="#8f7e6c" stroke="#4e4034" stroke-width="1.5"/><path d="M-6-6C-2-8 0-6 1-3" stroke="#cfc1b0" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
      agac: '<rect x="-2.2" y="-6" width="4.4" height="10" rx="1" fill="#7a5230"/><circle cx="0" cy="-14" r="11.5" fill="#43a854" stroke="#246b33" stroke-width="1.5"/><circle cx="-4" cy="-17" r="4.2" fill="#78cf7d"/>',
      ev: '<rect x="-11" y="-10" width="22" height="15" rx="1.5" fill="#f7e4bc" stroke="#8a6a3c" stroke-width="1.3"/><path d="M-14-9L0-23L14-9Z" fill="#c8533b" stroke="#7c2f1f" stroke-width="1.3"/><rect x="-3" y="-3" width="6" height="8" rx="1" fill="#6d4c41"/>',
      kule: '<rect x="-8" y="-24" width="16" height="28" rx="1" fill="#d3c0a2" stroke="#6b5a40" stroke-width="1.3"/><path d="M-8-24V-29H-4V-26H-1V-29H2V-26H5V-29H8V-24" fill="#d3c0a2" stroke="#6b5a40" stroke-width="1.2"/><rect x="-2.5" y="-14" width="5" height="7" rx="2.5" fill="#4e3b28"/>',
      cadir: '<path d="M-14 4L0-21L14 4Z" fill="#e56b6b" stroke="#8e2f2f" stroke-width="1.4" stroke-linejoin="round"/><path d="M0-21V4M-4 4L0-6L4 4" stroke="#fff3e0" stroke-width="2" fill="none"/>'
    }[tur] || '';
    return svg('-32 -38 64 60',
      '<ellipse cx="0" cy="9" rx="29" ry="12.5" fill="#92e3e0" opacity=".72"/>' +
      '<ellipse cx="0" cy="7" rx="24" ry="10" fill="#f5dca4" stroke="#d8b064" stroke-width="1.6"/>' +
      '<ellipse cx="-1" cy="5" rx="16" ry="6" fill="#8bc943" opacity=".88"/>' + ust, 'adacik');
  }

  // A brass compass; its needle (.ibre) can be turned with CSS.
  function pusula() {
    const g = id('ps');
    return svg('-32 -32 64 64',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2cf70"/><stop offset=".5" stop-color="#c9932c"/><stop offset="1" stop-color="#8a5f14"/></linearGradient></defs>' +
      '<circle r="29" fill="url(#' + g + ')" stroke="#62420e" stroke-width="2"/>' +
      '<circle r="22.5" fill="#fffdf6" stroke="#a67c25" stroke-width="1.5"/>' +
      '<text y="-12.5" text-anchor="middle" font-size="9" font-weight="950" fill="#c62828" font-family="Nunito,sans-serif">K</text>' +
      '<g class="ibre"><path d="M0-17L4.2 0H-4.2Z" fill="#d32f2f"/><path d="M0 17L4.2 0H-4.2Z" fill="#37474f"/></g>' +
      '<circle r="3" fill="#e8be4a" stroke="#62420e" stroke-width="1.2"/>', 'pusula');
  }

  // A crisp compass rose: brass rim, warm parchment dial, red north star point.
  function gul() {
    const g = id('gl'), r = id('gr');
    let uclar = '';
    for (let i = 0; i < 8; i++) {
      const uzun = i % 2 === 0, l = uzun ? 40 : 25, w = uzun ? 6.5 : 4.2;
      const koyu = i === 0 ? '#b71c1c' : '#583c2c', acik = i === 0 ? '#ef5350' : '#d2ad6e';
      uclar += '<g transform="rotate(' + i * 45 + ')"><path d="M0-' + l + 'L' + w + '-' + w + 'L0 0Z" fill="' + koyu + '"/><path d="M0-' + l + 'L-' + w + '-' + w + 'L0 0Z" fill="' + acik + '"/></g>';
    }
    let cizgiler = '';
    for (let i = 0; i < 32; i++) cizgiler += '<path d="M0-45.5V-' + (i % 4 ? 42.5 : 39.5) + '" stroke="#8a6a3c" stroke-width="' + (i % 4 ? 1 : 1.6) + '" transform="rotate(' + i * 11.25 + ')"/>';
    return svg('-52 -52 104 104',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2ce6e"/><stop offset="1" stop-color="#9e6d1c"/></linearGradient>' +
      '<radialGradient id="' + r + '" cx=".45" cy=".4"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#f3dfae"/></radialGradient>' +
      '</defs>' +
      '<circle r="50" fill="url(#' + g + ')" stroke="#6e4b14" stroke-width="1.8"/>' +
      '<circle r="46" fill="url(#' + r + ')" stroke="#b38c4c" stroke-width="1.2"/>' +
      '<circle r="35" fill="none" stroke="#d9be8b" stroke-width="1" stroke-dasharray="3 3"/>' +
      cizgiler + uclar + '<circle r="4.5" fill="#f7cf62" stroke="#6b4a12" stroke-width="1.4"/>', 'gul');
  }

  // Pîrî Reis's map as a scroll: closed, or open with coastline, rhumb lines & little ship.
  function parsomen(acik = false) {
    const pc = id('pc');
    if (!acik) return svg('0 0 84 44',
      '<rect x="9" y="9" width="66" height="26" rx="4" fill="#f0d8a5" stroke="#8a6838" stroke-width="2"/>' +
      '<ellipse cx="9" cy="22" rx="6" ry="13" fill="#dcb978" stroke="#8a6838" stroke-width="2"/>' +
      '<ellipse cx="75" cy="22" rx="6" ry="13" fill="#dcb978" stroke="#8a6838" stroke-width="2"/>' +
      '<path d="M32 9V35" stroke="#c62828" stroke-width="5"/><circle cx="32" cy="22" r="5" fill="#e53935" stroke="#8e1c1c" stroke-width="1.5"/>', 'parsomen');
    let cizgi = '';
    for (let i = 0; i < 16; i++) cizgi += '<path d="M60 40L' + (60 + 70 * Math.cos(i * Math.PI / 8)).toFixed(1) + ' ' + (40 + 70 * Math.sin(i * Math.PI / 8)).toFixed(1) + '" stroke="#b5654a" stroke-width=".75" opacity=".45"/>';
    return svg('0 0 120 80',
      '<defs><clipPath id="' + pc + '"><rect x="6" y="4" width="108" height="72"/></clipPath></defs>' +
      '<rect x="6" y="4" width="108" height="72" fill="#f4e3b8" stroke="#8a6a3c" stroke-width="2"/>' +
      '<g clip-path="url(#' + pc + ')">' + cizgi +
      '<path d="M6 10C21 16 23 30 17 42C13 52 22 64 18 76H6Z" fill="#c9a564" stroke="#7a5a2c" stroke-width="1.2"/>' +
      '<path d="M114 20C99 26 95 40 101 50C107 60 98 70 100 76H114Z" fill="#c9a564" stroke="#7a5a2c" stroke-width="1.2"/>' +
      '<circle cx="60" cy="40" r="6" fill="#fff8e1" stroke="#b71c1c" stroke-width="1.5"/><circle cx="60" cy="40" r="2" fill="#b71c1c"/>' +
      '<path d="M44 58L52 58L50 62H46Z" fill="#8d5524"/><path d="M48 58V50L53 56Z" fill="#fffaf0" stroke="#8a6a3c" stroke-width=".7"/></g>' +
      '<ellipse cx="6" cy="40" rx="4.2" ry="37" fill="#dcb978" stroke="#8a6a3c" stroke-width="1.6"/>' +
      '<ellipse cx="114" cy="40" rx="4.2" ry="37" fill="#dcb978" stroke="#8a6a3c" stroke-width="1.6"/>',
      'parsomen acik');
  }

  // Bird's-eye symbols for Kroki.
  function krokiSimge(tur) {
    const s = {
      okul: '<rect x="-14" y="-10" width="28" height="20" rx="2" fill="#ffe0b2" stroke="#6d4c41" stroke-width="2"/><path d="M-14-10L14 10M14-10L-14 10" stroke="#e0b98a" stroke-width="1.2"/><path d="M0-10V-22" stroke="#6d4c41" stroke-width="1.8"/><path d="M0-22H9L7-19L9-16H0" fill="#d32f2f"/>',
      cami: '<rect x="-14" y="-12" width="28" height="24" rx="2" fill="#e3f2fd" stroke="#2d5d6d" stroke-width="2"/><circle r="8.5" fill="#7fc1d4" stroke="#2d5d6d" stroke-width="1.5"/><circle cx="11" cy="-9" r="3" fill="#f3e6c8" stroke="#8a7350"/>' + hilal(0.6, 0, 3.2),
      park: '<rect x="-14" y="-12" width="28" height="24" rx="5" fill="#c5e1a5" stroke="#558b2f" stroke-width="2"/><circle cx="-6" cy="-4" r="5" fill="#43a047"/><circle cx="6" cy="4" r="5" fill="#43a047"/><circle cx="6" cy="-6" r="3.5" fill="#66bb6a"/>',
      ev: '<rect x="-12" y="-12" width="24" height="24" rx="2" fill="#ffccbc" stroke="#8d4a33" stroke-width="2"/><path d="M-12-12L12 12M12-12L-12 12" stroke="#8d4a33" stroke-width="1.4"/>',
      carsi: '<rect x="-15" y="-11" width="30" height="22" rx="2" fill="#fff59d" stroke="#a1887f" stroke-width="2"/><path d="M-15-3H15M-5-11V11M5-11V11" stroke="#a1887f" stroke-width="1.4"/>',
      firin: '<rect x="-12" y="-12" width="24" height="24" rx="2" fill="#ffe082" stroke="#8d6e63" stroke-width="2"/><circle r="6" fill="#ff8a65" stroke="#8d6e63" stroke-width="1.4"/>'
    }[tur] || '';
    return svg('-20 -24 40 40', s, 'kroki-simge');
  }

  function krokiOrnek(tur) {
    if (tur === 'kroki') return svg('0 0 100 80',
      '<rect width="100" height="80" fill="#fffdf4" stroke="#8a6a3c" stroke-width="2"/>' +
      '<path d="M0 44H100M54 0V80" stroke="#d5d5d5" stroke-width="11"/>' +
      '<path d="M0 44H100M54 0V80" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 4"/>' +
      '<rect x="10" y="10" width="28" height="22" rx="2" fill="#ffe0b2" stroke="#6d4c41" stroke-width="2"/>' +
      '<rect x="66" y="8" width="24" height="24" rx="2" fill="#e3f2fd" stroke="#2d5d6d" stroke-width="2"/><circle cx="78" cy="20" r="6" fill="#7fb7c9"/>' +
      '<rect x="12" y="54" width="28" height="18" rx="4" fill="#c5e1a5" stroke="#558b2f" stroke-width="2"/><circle cx="22" cy="63" r="4" fill="#43a047"/><circle cx="32" cy="62" r="4" fill="#43a047"/>' +
      '<rect x="66" y="54" width="22" height="18" rx="2" fill="#ffccbc" stroke="#8d4a33" stroke-width="2"/>', 'ornek');
    if (tur === 'on') return svg('0 0 100 80',
      '<rect width="100" height="80" fill="#dff4fe"/><rect y="64" width="100" height="16" fill="#9bd39e"/>' +
      '<rect x="24" y="30" width="52" height="36" fill="#ffccbc" stroke="#8d4a33" stroke-width="2"/><path d="M18 32L50 8L82 32Z" fill="#c0533a" stroke="#7c2f1f" stroke-width="2"/>' +
      '<rect x="44" y="45" width="12" height="21" fill="#6d4c41"/><rect x="30" y="40" width="10" height="10" fill="#bbdefb" stroke="#8d4a33"/><rect x="60" y="40" width="10" height="10" fill="#bbdefb" stroke="#8d4a33"/>', 'ornek');
    return svg('0 0 100 80',
      '<rect width="100" height="80" fill="#fff2db"/><path d="M0 62L26 28L44 48L62 20L100 64V80H0Z" fill="#889ba6"/><path d="M26 28L20 36H32ZM62 20L56 29H68Z" fill="#fff"/>' +
      '<circle cx="82" cy="16" r="9" fill="#ffca28"/><rect y="64" width="100" height="16" fill="#7ec681"/>', 'ornek');
  }

  /* ---------- Nature Clues (Doğanın İpuçları), seen from above ---------- */
  const donus = yon => ' transform="rotate(' + yon * 90 + ')"';
  function yosunluTas(yon) {
    return svg('-64 -64 128 128',
      '<circle r="56" fill="#fffdf4" opacity=".32"/>' +
      '<ellipse cx="4" cy="9" rx="46" ry="40" fill="#234d20" opacity=".24"/>' +
      '<g' + donus(yon) + '><path d="M-44 6C-46-22-20-42 4-40C30-38 46-18 44 8C42 32 20 44-4 42C-28 40-42 30-44 6Z" fill="#aea69b" stroke="#665e54" stroke-width="3"/>' +
      '<path d="M-38-14C-30-36-6-44 14-40C30-36 42-24 44-8C30-20 12-22-4-20C-20-18-32-12-38-14Z" fill="#4f9931"/>' +
      '<g fill="#7ad145"><circle cx="-24" cy="-26" r="6.5"/><circle cx="-6" cy="-32" r="7.5"/><circle cx="14" cy="-30" r="6.5"/><circle cx="30" cy="-20" r="5.5"/><circle cx="-34" cy="-14" r="4.5"/></g>' +
      '<path d="M-18 10C-8 4 8 6 14 16" stroke="#d4cdc1" stroke-width="4" fill="none" stroke-linecap="round"/></g>', 'ipucu');
  }
  function karincaYuvasi(yon) {
    let karinca = '';
    for (const [x, y, a] of [[-7, -34, -80], [9, -46, -100], [-2, -55, -85]]) karinca += '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><ellipse rx="4.2" ry="2.2" fill="#3b2412"/><circle cx="5.2" r="2.4" fill="#3b2412"/></g>';
    return svg('-64 -64 128 128',
      '<circle r="56" fill="#fffdf4" opacity=".28"/>' +
      '<g' + donus(yon) + '><circle r="41" fill="#c29252" stroke="#8e6530" stroke-width="2"/><circle r="32" fill="#d7a864"/><circle r="21" fill="#e5be7e"/>' +
      '<g fill="#a6773d"><circle cx="-18" cy="-10" r="3"/><circle cx="12" cy="-20" r="2.5"/><circle cx="20" cy="4" r="3"/><circle cx="-8" cy="14" r="2.5"/><circle cx="-26" cy="8" r="2"/></g>' +
      '<ellipse cx="0" cy="-30" rx="9.5" ry="7.2" fill="#2e1a0c"/>' + karinca + '</g>', 'ipucu');
  }
  function karliCati(yon) {
    return svg('-64 -64 128 128',
      '<circle r="58" fill="#fffdf4" opacity=".28"/>' +
      '<rect x="-46" y="-40" width="92" height="84" rx="5" fill="#4e301e" opacity=".24" transform="translate(4 6)"/>' +
      '<g' + donus(yon) + '><rect x="-44" y="-40" width="88" height="80" rx="4" fill="#c6533a" stroke="#7c2f1f" stroke-width="3"/>' +
      '<path d="M-44 0H44" stroke="#7c2f1f" stroke-width="3"/>' +
      '<path d="M-44-40H44V0C30 5 18-4 4 2C-10 8-24 0-44 4Z" fill="#ffffff" stroke="#b9d4e6" stroke-width="2.2"/>' +
      '<g fill="#e1eff8"><circle cx="-22" cy="-22" r="5"/><circle cx="12" cy="-26" r="6"/><circle cx="28" cy="-12" r="4"/></g>' +
      '<g stroke="#9c3d27" stroke-width="2.2"><path d="M-30 12V36M-10 12V36M10 12V36M30 12V36"/></g>' +
      '<rect x="22" y="-36" width="12" height="12" rx="1.5" fill="#8d6e63" stroke="#5d4037" stroke-width="1.4"/></g>', 'ipucu');
  }
  function direkGolge(yon) {
    return svg('-64 -64 128 128',
      '<circle r="56" fill="#fffdf4" opacity=".32"/>' +
      '<g' + donus(yon) + '><path d="M-6 0L-3.5-52H3.5L6 0Z" fill="#183625" opacity=".46"/>' +
      '<circle r="10.5" fill="#8d6e63" stroke="#4e342e" stroke-width="2.6"/><circle r="4.5" fill="#d7ccc8"/></g>', 'ipucu');
  }
  function camiUstten(yon) {
    return svg('-64 -64 128 128',
      '<circle r="56" fill="#fffdf4" opacity=".3"/>' +
      '<g' + donus(yon) + '><rect x="-40" y="-36" width="80" height="72" rx="5" fill="#f6ebd0" stroke="#8a7350" stroke-width="3"/>' +
      '<circle r="26" fill="#7fc1d4" stroke="#2d5d6d" stroke-width="3"/><circle r="10" fill="#b3dfec"/>' + hilal(1.5, 0, 5) +
      '<path d="M-11-36A11 11 0 0 1 11-36" fill="#e0b23c" stroke="#8a6a1c" stroke-width="2.8"/>' +
      '<circle cx="32" cy="28" r="7.5" fill="#f6ebd0" stroke="#8a7350" stroke-width="2.5"/><circle cx="32" cy="28" r="3.2" fill="#3f7f95"/></g>', 'ipucu');
  }
  function kuzeyBayragi() {
    return svg('-24 -30 48 60',
      '<path d="M-10-26V26" stroke="#5d4037" stroke-width="4.2" stroke-linecap="round"/>' +
      '<path d="M-8-26H19L13-14L19-2H-8Z" fill="#d93025" stroke="#8e1c1c" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<text x="4" y="-9" text-anchor="middle" font-size="13" font-weight="950" fill="#fff" font-family="Nunito,sans-serif">K</text>', 'bayrak');
  }
  function kilit(acik = false) {
    const g = id('kl');
    return svg('-22 -28 44 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + (acik ? '#ffe680' : '#eac15a') + '"/><stop offset="1" stop-color="' + (acik ? '#e6a825' : '#b87f1e') + '"/></linearGradient></defs>' +
      '<path d="' + (acik ? 'M-10-2V-13A10 10 0 0 1 10-13V-22' : 'M-10-2V-13A10 10 0 0 1 10-13V-2') + '" fill="none" stroke="' + (acik ? '#a8b8c0' : '#78848c') + '" stroke-width="5.2" stroke-linecap="round"/>' +
      '<rect x="-15.5" y="-4" width="31" height="27" rx="6" fill="url(#' + g + ')" stroke="#6b4a12" stroke-width="2"/>' +
      '<circle cy="6.5" r="3.6" fill="#4a2f14"/><path d="M0 9V16" stroke="#4a2f14" stroke-width="3.2" stroke-linecap="round"/>', 'kilit' + (acik ? ' acik' : ''));
  }

  /* ---------- Paralar ve Ölçme ---------- */
  // Crisp, authentic Turkish Lira coins & banknotes with unmistakable colors and large legible numerals.
  function para(kurus) {
    const yazi = kurus < 100 ? String(kurus) : String(kurus / 100);
    if (kurus <= 100) {
      const cfg = {
        5:   { r: 17.5, dis: '#d6955b', dis2: '#b67038', ic: '#e6ae7a', rim: '#7c4820', unit: 'Kr', fs: 13.5 },
        10:  { r: 18.5, dis: '#ebd071', dis2: '#c9a038', ic: '#f5df8c', rim: '#7e6018', unit: 'Kr', fs: 13 },
        25:  { r: 19.5, dis: '#dde4ea', dis2: '#b2bec8', ic: '#eef3f7', rim: '#5b6872', unit: 'Kr', fs: 13 },
        50:  { r: 21,   dis: '#dce3e9', dis2: '#aeb9c4', ic: '#ecc860', rim: '#5d6770', unit: 'Kr', fs: 13.5 },
        100: { r: 22.5, dis: '#ecc554', dis2: '#c59224', ic: '#e8eef2', rim: '#7a5612', unit: 'LİRA', fs: 15 }
      }[kurus] || { r: 20, dis: '#e9c46a', dis2: '#c99738', ic: '#f5df8c', rim: '#7a5612', unit: 'Kr', fs: 13 };
      const g = id('mc');
      return svg('-25 -25 50 50',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + cfg.dis + '"/><stop offset="1" stop-color="' + cfg.dis2 + '"/></linearGradient></defs>' +
        '<circle r="' + cfg.r + '" fill="url(#' + g + ')" stroke="' + cfg.rim + '" stroke-width="1.8"/>' +
        '<circle r="' + (cfg.r - 4.2) + '" fill="' + cfg.ic + '" stroke="' + cfg.rim + '" stroke-width="1" stroke-opacity=".55"/>' +
        '<path d="M' + (-cfg.r * .65).toFixed(1) + ' ' + (-cfg.r * .45).toFixed(1) + 'A' + (cfg.r * .8).toFixed(1) + ' ' + (cfg.r * .8).toFixed(1) + ' 0 0 1 ' + (cfg.r * .5).toFixed(1) + ' ' + (-cfg.r * .6).toFixed(1) + '" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>' +
        '<text y="3" text-anchor="middle" font-size="' + cfg.fs + '" font-weight="950" fill="#2c2216" font-family="Nunito,sans-serif">' + yazi + '</text>' +
        '<text y="12.5" text-anchor="middle" font-size="' + (kurus === 100 ? 6.4 : 7.5) + '" font-weight="900" fill="#4a3a24" font-family="Nunito,sans-serif">' + cfg.unit + '</text>', 'para madeni');
    }
    const pal = {
      500:   ['#d1b8e6', '#a884c7', '#5a3a7a', '#f7effd'],
      1000:  ['#f7b4b4', '#df7676', '#8a2525', '#fff0f0'],
      2000:  ['#a8dfb2', '#64b375', '#1d5e2e', '#eefaf0'],
      5000:  ['#ffd199', '#ea9d46', '#8a460b', '#fff5e8'],
      10000: ['#9fd1f7', '#589fda', '#164d7d', '#eef7ff'],
      20000: ['#f5b4d0', '#d876a2', '#7d224c', '#fff0f7']
    }[kurus] || ['#dcedc8', '#a5c988', '#335920', '#f4fae9'];
    const g = id('bn');
    return svg('0 0 108 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>' +
      '<rect x="1" y="1" width="106" height="52" rx="6" fill="url(#' + g + ')" stroke="' + pal[2] + '" stroke-width="1.8"/>' +
      '<rect x="5.5" y="5.5" width="97" height="43" rx="3.5" fill="none" stroke="' + pal[3] + '" stroke-width="1.6" opacity=".85"/>' +
      '<rect x="5.5" y="5.5" width="97" height="43" rx="3.5" fill="none" stroke="' + pal[2] + '" stroke-width=".7" stroke-dasharray="3 2" opacity=".35"/>' +
      '<circle cx="79" cy="27" r="15.5" fill="' + pal[3] + '" opacity=".62"/>' +
      '<circle cx="79" cy="27" r="12" fill="none" stroke="' + pal[2] + '" stroke-width="1" stroke-dasharray="2.5 2" opacity=".45"/>' +
      '<text x="79" y="33" text-anchor="middle" font-size="18" font-weight="950" fill="' + pal[2] + '" opacity=".8" font-family="Nunito,sans-serif">₺</text>' +
      '<text x="97" y="16" text-anchor="end" font-size="9.5" font-weight="950" fill="' + pal[2] + '" opacity=".75" font-family="Nunito,sans-serif">' + yazi + '</text>' +
      '<text x="12" y="32" font-size="' + (yazi.length >= 3 ? 21 : 24) + '" font-weight="950" fill="#1e272c" font-family="Nunito,sans-serif">' + yazi + '</text>' +
      '<text x="12" y="43.5" font-size="7.2" font-weight="900" fill="' + pal[2] + '" letter-spacing=".4" font-family="Nunito,sans-serif">TÜRK LİRASI</text>', 'para kagit');
  }

  // Vintage brass-and-walnut bazaar cash till (for Çarşı Turu).
  function kasa() {
    const g = id('ks');
    return svg('-60 -52 120 100',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2cd6b"/><stop offset="1" stop-color="#b88122"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="40" rx="52" ry="7" fill="#3a220e" opacity=".2"/>' +
      '<rect x="-48" y="10" width="96" height="28" rx="5" fill="#8b5526" stroke="#4a2810" stroke-width="2.4"/>' +
      '<rect x="-40" y="16" width="80" height="16" rx="3" fill="#6b3e19" stroke="#4a2810" stroke-width="1.6"/>' +
      '<circle cx="0" cy="24" r="4" fill="#f7cf62" stroke="#6b4a12" stroke-width="1.5"/>' +
      '<path d="M-42 10L-34-26H34L42 10Z" fill="url(#' + g + ')" stroke="#6b4a12" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<rect x="-26" y="-44" width="52" height="18" rx="4" fill="#fffdf6" stroke="#6b4a12" stroke-width="2.2"/>' +
      '<text x="0" y="-31" text-anchor="middle" font-size="11.5" font-weight="950" fill="#176d6b" font-family="Nunito,sans-serif">KASA · ₺</text>' +
      '<g fill="#fff8e1" stroke="#7c5616" stroke-width="1.3">' +
      '<circle cx="-18" cy="-12" r="5"/><circle cx="-6" cy="-12" r="5"/><circle cx="6" cy="-12" r="5"/><circle cx="18" cy="-12" r="5"/>' +
      '<circle cx="-12" cy="0" r="5"/><circle cx="0" cy="0" r="5"/><circle cx="12" cy="0" r="5"/></g>', 'kasa');
  }

  // Sculpted cast-iron/brass market weights with color-coded collars & high-contrast labels.
  function agirlik(gram) {
    const cfg = {
      100:  { w: 18, h: 20, c1: '#8ca2b0', c2: '#566a78', band: '#4db6ac', fs: 10.5 },
      250:  { w: 21, h: 23, c1: '#7f96a6', c2: '#4b5f6e', band: '#26a69a', fs: 11 },
      500:  { w: 24, h: 26, c1: '#6e8496', c2: '#3f5160', band: '#42a5f5', fs: 11.5 },
      1000: { w: 27, h: 29, c1: '#5c6f7e', c2: '#32414d', band: '#f5b83d', fs: 13 },
      2000: { w: 30, h: 31, c1: '#4d5d6b', c2: '#27333d', band: '#ef6c00', fs: 13 }
    }[gram] || { w: 24, h: 26, c1: '#6e8496', c2: '#3f5160', band: '#f5b83d', fs: 11.5 };
    const yazi = gram >= 1000 ? (gram / 1000) + ' kg' : gram + ' g';
    const g = id('ag');
    const topY = -cfg.h + 14;
    return svg('-36 -38 72 58',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + cfg.c1 + '"/><stop offset=".35" stop-color="' + cfg.c1 + '"/><stop offset="1" stop-color="' + cfg.c2 + '"/></linearGradient></defs>' +
      '<path d="M-9 ' + (topY + 2) + 'A9 8 0 0 1 9 ' + (topY + 2) + '" fill="none" stroke="#455563" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-8 ' + (topY + 2) + 'A8 7 0 0 1 8 ' + (topY + 2) + '" fill="none" stroke="#9eb2c0" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M-' + (cfg.w - 4) + ' ' + topY + 'H' + (cfg.w - 4) + 'L' + (cfg.w + 3) + ' 16H-' + (cfg.w + 3) + 'Z" fill="url(#' + g + ')" stroke="#26323c" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect x="-' + (cfg.w - 3) + '" y="' + (topY + 3) + '" width="' + ((cfg.w - 3) * 2) + '" height="4.5" rx="2" fill="' + cfg.band + '"/>' +
      '<path d="M-' + (cfg.w - 7) + ' ' + (topY + 9) + 'L-' + (cfg.w - 3) + ' 13" stroke="#ffffff44" stroke-width="2.4" stroke-linecap="round"/>' +
      '<text y="' + (topY + cfg.h * .68).toFixed(1) + '" text-anchor="middle" font-size="' + cfg.fs + '" font-weight="950" fill="#ffffff" font-family="Nunito,sans-serif">' + yazi + '</text>', 'agirlik');
  }

  function meyve(tur) {
    const g = id('mv');
    if (tur === 'karpuz') return svg('-36 -28 72 56',
      '<defs><radialGradient id="' + g + '" cx=".35" cy=".3"><stop offset="0" stop-color="#4caf50"/><stop offset="1" stop-color="#1b5e20"/></radialGradient></defs>' +
      '<ellipse rx="31" ry="22" fill="url(#' + g + ')" stroke="#134517" stroke-width="2.4"/>' +
      '<path d="M-24-8C-10-15 10-15 24-8M-28 4C-10-1 10-1 28 4M-22 14C-8 10 8 10 22 14" stroke="#8fd892" stroke-width="3.2" fill="none" stroke-linecap="round"/>', 'meyve');
    if (tur === 'portakal') return svg('-22 -24 44 46',
      '<defs><radialGradient id="' + g + '" cx=".35" cy=".3"><stop offset="0" stop-color="#ffb74d"/><stop offset="1" stop-color="#ef6c00"/></radialGradient></defs>' +
      '<circle cy="2" r="17.5" fill="url(#' + g + ')" stroke="#b85000" stroke-width="2"/><circle cx="-6" cy="-4" r="4" fill="#ffe0b2" opacity=".7"/>' +
      '<path d="M0-15L5-21" stroke="#2e7d32" stroke-width="3" stroke-linecap="round"/>', 'meyve');
    return svg('-22 -24 44 46',
      '<defs><radialGradient id="' + g + '" cx=".35" cy=".3"><stop offset="0" stop-color="#ff6b63"/><stop offset=".6" stop-color="#e53935"/><stop offset="1" stop-color="#a81b1b"/></radialGradient></defs>' +
      '<path d="M0-10C-8-17-18-10-17 2C-16 14-8 20 0 16C8 20 16 14 17 2C18-10 8-17 0-10Z" fill="url(#' + g + ')" stroke="#8c1616" stroke-width="2"/>' +
      '<ellipse cx="-7" cy="-3" rx="3.5" ry="5" fill="#ffb3ad" opacity=".65" transform="rotate(-18 -7 -3)"/>' +
      '<path d="M0-10C0-14 2-19 4-21" stroke="#5d4037" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M2-16C9-21 15-18 15-14C10-13 5-13 2-16Z" fill="#43a047" stroke="#256b2a" stroke-width="1"/>', 'meyve');
  }

  // A neat wicker basket holding 1 kg of crisp red apples (keeps multi-kg scale pans super clean & uncluttered).
  function elmaSepeti() {
    const g = id('es');
    const a = (cx, cy, r = 9.5) =>
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e53935" stroke="#8e1818" stroke-width="1.6"/>' +
      '<circle cx="' + (cx - r * .32).toFixed(1) + '" cy="' + (cy - r * .3).toFixed(1) + '" r="' + (r * .26).toFixed(1) + '" fill="#ff9e99" opacity=".75"/>';
    return svg('-32 -30 64 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b068"/><stop offset="1" stop-color="#b57d38"/></linearGradient></defs>' +
      a(-11, -13, 9) + a(11, -13, 9) + a(0, -17, 9.5) + a(-16, -4, 8.5) + a(16, -4, 8.5) + a(-5, -5, 9) + a(6, -5, 9) +
      '<path d="M0-26L3-30" stroke="#43a047" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M-26-4H26L21 20H-21Z" fill="url(#' + g + ')" stroke="#7a4e1d" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-24 4H24M-22 12H22M-12-4L-10 20M0-4V20M12-4L10 20" stroke="#8f5d24" stroke-width="1.5" opacity=".65"/>' +
      '<rect x="-28" y="-7" width="56" height="6" rx="3" fill="#ecc27d" stroke="#7a4e1d" stroke-width="2"/>', 'meyve sepet');
  }

  // Crisp glossy glass lemonade pitcher.
  function surahi() {
    const g = id('sr');
    return svg('-44 -44 88 88',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3f7ff"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#cbeaf7"/></linearGradient></defs>' +
      '<path d="M18-20C34-20 36 8 18 14" fill="none" stroke="#6aa0b8" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M-28-26L-18-28H16C20-28 22-22 20-12L17 30C17 34 12 36 0 36C-12 36-17 34-17 30L-20-14Z" fill="url(#' + g + ')" stroke="#5b91a8" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M-17 0H17L15 28C15 31 10 33 0 33C-10 33-15 31-15 28Z" fill="#ffe054" opacity=".92"/>' +
      '<ellipse cx="0" cy="0" rx="16.5" ry="3.5" fill="#fff59d"/>' +
      '<circle cx="-5" cy="14" r="7" fill="#fdd835" stroke="#f9a825" stroke-width="1.5"/><circle cx="-5" cy="14" r="4.5" fill="#fff9c4"/>' +
      '<path d="M-12-18L-11 22" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>', 'surahi');
  }

  // Things to measure (Hangi Birim?)
  function esya(tur) {
    const e = {
      kalem: '<g transform="rotate(-35)"><rect x="-26" y="-5.5" width="44" height="11" rx="1.5" fill="#ffca28" stroke="#8a6a12" stroke-width="2"/><path d="M18-5.5L29 0L18 5.5Z" fill="#ffe0b2" stroke="#8a6a12" stroke-width="2"/><path d="M25-1.8L29 0L25 1.8Z" fill="#263238"/><rect x="-31" y="-5.5" width="6" height="11" rx="1.5" fill="#ef7a7a" stroke="#8a6a12" stroke-width="2"/></g>',
      cuval: '<path d="M-20-21C-25-9-26 16-20 24H20C26 16 25-9 20-21C10-25-10-25-20-21Z" fill="#eedcb3" stroke="#8a6a3c" stroke-width="2.4"/><path d="M-13-26L0-19L13-26" stroke="#8a6a3c" stroke-width="3" fill="none" stroke-linecap="round"/><text y="7" text-anchor="middle" font-size="12" font-weight="950" fill="#7a582c" font-family="Nunito,sans-serif">UN</text>',
      bardak: '<path d="M-13-19H13L9.5 21H-9.5Z" fill="#e6f7ff" stroke="#5b91a8" stroke-width="2.4" stroke-linejoin="round"/><path d="M-11-3H11L9 19H-9Z" fill="#4fc3f7" opacity=".78"/><ellipse cx="0" cy="-3" rx="10.5" ry="2.2" fill="#b3e5fc"/>',
      kova: '<path d="M-20-12H20L15 22H-15Z" fill="#5aaee8" stroke="#1e5f8f" stroke-width="2.4" stroke-linejoin="round"/><path d="M-20-12C-20-31 20-31 20-12" fill="none" stroke="#5f6b73" stroke-width="3.2"/><ellipse cx="0" cy="-12" rx="19.5" ry="4" fill="#90d0fa" stroke="#1e5f8f" stroke-width="2"/>',
      sise: '<path d="M-6-26H6V-16C14-12 15-6 15 0V22H-15V0C-15-6-14-12-6-16Z" fill="#fffdf8" stroke="#7c96a3" stroke-width="2.4"/><rect x="-7" y="-30" width="14" height="6" rx="2" fill="#1e88e5"/><rect x="-15" y="1" width="30" height="11" fill="#90caf9"/><text y="9.5" text-anchor="middle" font-size="7.5" font-weight="950" fill="#154d7a" font-family="Nunito,sans-serif">SÜT</text>',
      tabela: '<rect x="-3.5" y="-4" width="7" height="30" rx="1.5" fill="#8d6e63" stroke="#5d4037" stroke-width="1.4"/><path d="M-27-26H19L29-16L19-6H-27Z" fill="#ffd54f" stroke="#8a6a12" stroke-width="2.4" stroke-linejoin="round"/><text x="-2" y="-12.5" text-anchor="middle" font-size="9" font-weight="950" fill="#2c2418" font-family="Nunito,sans-serif">KÖY 3 km</text>',
      kumas: '<rect x="-24" y="-11" width="40" height="23" rx="10" fill="#7e57c2" stroke="#4527a0" stroke-width="2.4"/><path d="M16-11C30-11 30 12 16 12" fill="#9575cd" stroke="#4527a0" stroke-width="2.4"/><path d="M-20-3H14M-20 5H14" stroke="#d1c4e9" stroke-width="2" stroke-linecap="round"/>',
      kasik: '<g transform="rotate(-30)"><ellipse cx="-14" rx="11" ry="7.5" fill="#d7e0e5" stroke="#546e7a" stroke-width="2.2"/><ellipse cx="-14" rx="6" ry="3.5" fill="#ef5350" opacity=".8"/><rect x="-3" y="-2.2" width="31" height="4.4" rx="2.2" fill="#d7e0e5" stroke="#546e7a" stroke-width="1.6"/></g>',
      hali: '<rect x="-26" y="-16" width="52" height="32" rx="2" fill="#c62828" stroke="#7f1d1d" stroke-width="2.4"/><rect x="-20" y="-10" width="40" height="20" fill="none" stroke="#ffd54f" stroke-width="2.2"/><path d="M0-7L9 0L0 7L-9 0Z" fill="#176d6b" stroke="#ffd54f" stroke-width="1.2"/>'
    }[tur] || '';
    if (tur === 'elma' || tur === 'karpuz') return meyve(tur);
    return svg('-34 -34 68 68', e, 'esya');
  }

  // Sculpted Ottoman limestone Sadaka Taşı.
  function sadakaTasi() {
    const g = id('st');
    return svg('-36 -66 72 120',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e5dcc8"/><stop offset=".45" stop-color="#f2ead9"/><stop offset="1" stop-color="#bfb39c"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="47" rx="28" ry="6" fill="#2d261c" opacity=".2"/>' +
      '<rect x="-22" y="34" width="44" height="12" rx="3" fill="#c8bca6" stroke="#786d5c" stroke-width="2.2"/>' +
      '<rect x="-17" y="-42" width="34" height="78" rx="3" fill="url(#' + g + ')" stroke="#786d5c" stroke-width="2.2"/>' +
      '<path d="M-22-42H22L17-53H-17Z" fill="#d8cdb8" stroke="#786d5c" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<ellipse cx="0" cy="-53" rx="11.5" ry="3.5" fill="#5e5546"/>' +
      '<path d="M-17 24H17M-17-30H17" stroke="#a69a84" stroke-width="2"/>' +
      '<path d="M0-14L9-4L0 6L-9-4Z" fill="none" stroke="#9e917b" stroke-width="1.8"/>' +
      '<circle cx="0" cy="-4" r="3" fill="#b3a68e"/>' +
      '<circle cx="-4.5" cy="-55" r="3.4" fill="#ecc554" stroke="#8a6012" stroke-width="1"/>' +
      '<circle cx="4" cy="-54" r="3" fill="#dce3e9" stroke="#5d6770" stroke-width="1"/>' +
      '<circle cx="0" cy="-56.5" r="2.6" fill="#f5df8c" stroke="#8a6012" stroke-width=".9"/>', 'sadaka-tasi');
  }

  /* ---------- Scene Backgrounds ---------- */
  // Deterministic seeded PRNG so each scene renders identically across resizes.
  const tohum = n => () => (n = (n * 16807) % 2147483647) / 2147483647;

  function dalga(r, w, h, n, renk = '#ffffff') {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h, l = 16 + r() * 20;
      s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + 'q' + (l / 4).toFixed(1) + '-5 ' + (l / 2).toFixed(1) + ' 0t' + (l / 2).toFixed(1) + ' 0" fill="none" stroke="' + renk + '" stroke-width="2.6" stroke-linecap="round" opacity=".36"/>';
    }
    return s;
  }

  const palmiye = (x, y, s = 1) => '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s + ')"><ellipse cx="6" cy="6" rx="24" ry="9" fill="#184d22" opacity=".18"/>' +
    '<path d="M0 0C-4-16 4-30 0-46" stroke="#8a5a30" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<g fill="#3ba352" stroke="#236b32" stroke-width="1.8"><path d="M0-46C-20-58-38-46-42-34C-26-44-14-42 0-46Z"/><path d="M0-46C20-58 38-46 42-34C26-44 14-42 0-46Z"/>' +
    '<path d="M0-46C-6-66 10-72 20-66C8-62 4-56 0-46Z"/><path d="M0-46C-16-64-30-62-34-56C-20-56-10-52 0-46Z"/></g></g>';

  const agac = (x, y, r, renk = '#4caf50') => '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"><circle cx="4" cy="7" r="' + r.toFixed(0) + '" fill="#1b4d21" opacity=".18"/>' +
    '<circle r="' + r.toFixed(0) + '" fill="' + renk + '" stroke="#286e2d" stroke-width="2.6"/><circle cx="' + (-r * .28).toFixed(0) + '" cy="' + (-r * .28).toFixed(0) + '" r="' + (r * .42).toFixed(0) + '" fill="#97db8f" opacity=".55"/></g>';

  const camAgac = (x, y, s = 1) => '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + s.toFixed(2) + ')">' +
    '<circle cx="4" cy="6" r="24" fill="#17441d" opacity=".16"/>' +
    '<polygon points="0,-28 22,12 -22,12" fill="#2e7d32" stroke="#1d5622" stroke-width="2" stroke-linejoin="round"/>' +
    '<polygon points="0,-24 16,6 -16,6" fill="#43a047" opacity=".85"/>' +
    '<circle r="6" fill="#76c776" opacity=".6"/></g>';

  const kum = (d, renk = '#f4dba4', kenar = '#dfba70') => '<path d="' + d + '" fill="' + renk + '" stroke="' + kenar + '" stroke-width="4"/>';
  const cimen = d => '<path d="' + d + '" fill="#89c949" opacity=".92"/>';

  // Scalloped bazaar awning along the top edge (clean, compact, never overlaps center).
  function tenteCiz(w, tenteH, renk1, renk2, kenar) {
    const n = Math.max(8, Math.round(w / 78)), tw = w / n;
    let serit = '', etek = '';
    for (let i = 0; i < n; i++) {
      const x = i * tw, renk = i % 2 ? renk2 : renk1;
      serit += '<rect x="' + x.toFixed(1) + '" width="' + (tw + .6).toFixed(1) + '" height="' + tenteH.toFixed(1) + '" fill="' + renk + '"/>';
      etek += '<path d="M' + x.toFixed(1) + ' ' + tenteH.toFixed(1) + 'h' + tw.toFixed(1) + 'a' + (tw / 2).toFixed(1) + ' ' + (tenteH * .34).toFixed(1) + ' 0 0 1-' + tw.toFixed(1) + ' 0Z" fill="' + renk + '" stroke="' + kenar + '" stroke-width="1.3"/>';
    }
    return '<g filter="drop-shadow(0 4px 5px rgba(45,28,12,.14))">' + serit + etek +
      '<path d="M0 ' + tenteH.toFixed(1) + 'H' + w + '" stroke="' + kenar + '" stroke-width="1.6" opacity=".7"/></g>';
  }

  // Clean warm wooden shop counter along the bottom of bazaar scenes.
  function tezgahCiz(w, h, ustY, gId, { ustRenk = '#d9a162', govde1 = '#c68a4d', govde2 = '#9f6633', kenar = '#754820', cizgi = '#845428' } = {}) {
    let tahta = '';
    for (let y = ustY + 28; y < h; y += 38) {
      tahta += '<path d="M0 ' + y.toFixed(0) + 'H' + w + '" stroke="' + cizgi + '" stroke-width="1.8" opacity=".32"/>';
    }
    return '<defs><linearGradient id="' + gId + '" x2="0" y2="1"><stop offset="0" stop-color="' + govde1 + '"/><stop offset="1" stop-color="' + govde2 + '"/></linearGradient></defs>' +
      '<rect y="' + ustY.toFixed(0) + '" width="' + w + '" height="' + (h - ustY).toFixed(0) + '" fill="url(#' + gId + ')"/>' + tahta +
      '<rect y="' + (ustY - 6).toFixed(0) + '" width="' + w + '" height="13" fill="' + ustRenk + '" stroke="' + kenar + '" stroke-width="2"/>' +
      '<path d="M0 ' + (ustY - 3).toFixed(0) + 'H' + w + '" stroke="#fff4dc" stroke-width="2" opacity=".45"/>' +
      '<rect y="' + (ustY + 7).toFixed(0) + '" width="' + w + '" height="7" fill="#3a200c" opacity=".12"/>';
  }

  // Soft low-contrast Ottoman courtyard/bazaar arches in the background wall.
  function kemerDuvar(w, ustY, renk = '#e6d4b3') {
    const k = Math.max(3, Math.round(w / 240)), kw = w / k;
    let out = '';
    for (let i = 0; i < k; i++) {
      const cx = (i + .5) * kw, rw = kw * .38, top = ustY * .26;
      out += '<path d="M' + (cx - rw).toFixed(0) + ' ' + ustY.toFixed(0) + 'V' + (top + rw * .7).toFixed(0) +
        'Q' + (cx - rw).toFixed(0) + ' ' + top.toFixed(0) + ' ' + cx.toFixed(0) + ' ' + (top - 10).toFixed(0) +
        'Q' + (cx + rw).toFixed(0) + ' ' + top.toFixed(0) + ' ' + (cx + rw).toFixed(0) + ' ' + (top + rw * .7).toFixed(0) +
        'V' + ustY.toFixed(0) + 'Z" fill="' + renk + '" opacity=".42"/>';
    }
    return out;
  }

  function sahne(tur, w = 1000, h = 500, secenek = {}) {
    const r = tohum(tur.length * 7919 + (secenek.bolum || '').length * 313 + 17);
    const v = '0 0 ' + w.toFixed(0) + ' ' + h.toFixed(0);
    const g = id('s'), g2 = id('s');

    if (tur === 'deniz') {
      // Subtle nautical chart lines & faint rose watermark in the center
      let cizgi = '';
      for (let x = w * .125; x < w; x += w * .125) cizgi += '<path d="M' + x.toFixed(0) + ' 0V' + h + '" stroke="#ffffff" stroke-width="1" opacity=".09"/>';
      for (let y = h * .2; y < h; y += h * .2) cizgi += '<path d="M0 ' + y.toFixed(0) + 'H' + w + '" stroke="#ffffff" stroke-width="1" opacity=".09"/>';
      const cx = w / 2, cy = h / 2, rr = Math.min(w, h) * .42;
      cizgi += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr.toFixed(0) + '" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="8 8" opacity=".16"/>';
      let kiyi = '';
      if (secenek.kiyi) {
        const kx = Math.min(w * .24, 250), ky = Math.min(h * .38, 220);
        // Shallow turquoise lagoon halos under each sandy cove
        kiyi += '<path d="M0 0H' + (kx * 1.15).toFixed(0) + 'C' + kx.toFixed(0) + ' ' + (ky * .55).toFixed(0) + ' ' + (kx * .72).toFixed(0) + ' ' + (ky * 1.05).toFixed(0) + ' 0 ' + (ky * 1.12).toFixed(0) + 'Z" fill="#a2ecef" opacity=".45"/>' +
          kum('M0 0H' + kx + 'C' + (kx * .88) + ' ' + (ky * .4) + ' ' + (kx * .68) + ' ' + (ky * .88) + ' ' + (kx * .28) + ' ' + ky + 'C' + (kx * .14) + ' ' + (ky * 1.04) + ' 0 ' + (ky * .9) + ' 0 ' + ky + 'Z') +
          cimen('M0 0H' + (kx * .66) + 'C' + (kx * .56) + ' ' + (ky * .3) + ' ' + (kx * .38) + ' ' + (ky * .54) + ' 0 ' + (ky * .58) + 'Z');
        kiyi += '<path d="M0 ' + (h - ky * 1.12).toFixed(0) + 'C' + (kx * .6).toFixed(0) + ' ' + (h - ky * 1.1).toFixed(0) + ' ' + (kx * 1.08).toFixed(0) + ' ' + (h - ky * .55).toFixed(0) + ' ' + (kx * 1.14).toFixed(0) + ' ' + h + 'H0Z" fill="#a2ecef" opacity=".45"/>' +
          kum('M0 ' + (h - ky) + 'C' + (kx * .48) + ' ' + (h - ky * 1.02) + ' ' + (kx * .92) + ' ' + (h - ky * .5) + ' ' + kx + ' ' + h + 'H0Z');
        kiyi += '<path d="M' + (w - kx * 1.04).toFixed(0) + ' ' + h + 'C' + (w - kx * .92).toFixed(0) + ' ' + (h - ky * .7).toFixed(0) + ' ' + (w - kx * .34).toFixed(0) + ' ' + (h - ky * .92).toFixed(0) + ' ' + w + ' ' + (h - ky * .82).toFixed(0) + 'V' + h + 'Z" fill="#a2ecef" opacity=".45"/>' +
          kum('M' + (w - kx * .88) + ' ' + h + 'C' + (w - kx * .78) + ' ' + (h - ky * .58) + ' ' + (w - kx * .3) + ' ' + (h - ky * .78) + ' ' + w + ' ' + (h - ky * .68) + 'V' + h + 'Z');
        kiyi += kum('M' + (w - kx * .76) + ' 0C' + (w - kx * .66) + ' ' + (ky * .48) + ' ' + (w - kx * .22) + ' ' + (ky * .7) + ' ' + w + ' ' + (ky * .56) + 'V0Z');
        kiyi += palmiye(kx * .78, ky * .3, .82) + palmiye(w - kx * .24, h - ky * .22, .9) + palmiye(w - kx * .5, ky * .2, .72);
        kiyi += agac(kx * .16, h - ky * .26, 18) + agac(kx * .38, h - ky * .12, 14, '#66bb6a');
      } else {
        for (let i = 0; i < 4; i++) {
          const x = i % 2 ? w - 45 - r() * 30 : 45 + r() * 30, y = i < 2 ? 34 + r() * 20 : h - 34 - r() * 20;
          kiyi += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + (34 + r() * 22).toFixed(0) + '" ry="16" fill="#aef0f2" opacity=".42"/>';
        }
      }
      return svg(v,
        '<defs><radialGradient id="' + g + '" cx=".5" cy=".42" r=".78"><stop offset="0" stop-color="#89e0ea"/><stop offset=".6" stop-color="#4eb8cf"/><stop offset="1" stop-color="#2f91b3"/></radialGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' + cizgi + dalga(r, w, h, Math.round(w * h / 11000)) + kiyi, 'sahne-arka');
    }

    if (tur === 'orman') {
      // Sunlit forest clearing: calm luminous center meadow, layered pines & oaks around the perimeter only.
      let agaclar = '';
      const kenar = Math.round((w + h) / 62);
      for (let i = 0; i < kenar; i++) {
        const t = r(), taraf = i % 4, rr = 22 + r() * 20;
        const x = taraf === 1 ? w - 12 - r() * 40 : taraf === 3 ? 12 + r() * 40 : t * w;
        const y = taraf === 0 ? 10 + r() * 36 : taraf === 2 ? h - 10 - r() * 36 : t * h;
        // keep the 4 cardinal edge spots clear for the K flag sockets
        if (Math.hypot(x - w / 2, y - h * .15) < 68 || Math.hypot(x - w / 2, y - h * .85) < 68 ||
            Math.hypot(x - w * .12, y - h / 2) < 68 || Math.hypot(x - w * .88, y - h / 2) < 68) continue;
        agaclar += i % 3 === 0 ? camAgac(x, y, .85 + r() * .45) : agac(x, y, rr, ['#43a047', '#4caf50', '#66bb6a', '#2e7d32'][i % 4]);
      }
      let cicek = '';
      for (let i = 0; i < 28; i++) {
        const x = r() * w, y = r() * h;
        if (Math.hypot(x - w / 2, y - h / 2) < Math.min(w, h) * .28) continue;
        cicek += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (2.2 + r() * 2).toFixed(1) + '" fill="' + ['#fff59d', '#f8bbd0', '#ffffff', '#ffe082'][i % 4] + '" opacity=".85"/>';
      }
      return svg(v,
        '<defs><radialGradient id="' + g + '" cx=".5" cy=".5" r=".68"><stop offset="0" stop-color="#dcf2b2"/><stop offset=".62" stop-color="#b4df80"/><stop offset="1" stop-color="#7ebb5c"/></radialGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
        '<ellipse cx="' + (w / 2) + '" cy="' + (h / 2) + '" rx="' + (w * .28).toFixed(0) + '" ry="' + (h * .34).toFixed(0) + '" fill="#f4f9d2" opacity=".36"/>' +
        cicek + agaclar, 'sahne-arka');
    }

    if (tur === 'masa') {
      // Warm artisan honey-oak study desk with subtle wood grain and a soft central spotlight.
      let tahtalar = '';
      const adim = 84, n = Math.ceil(h / adim);
      for (let i = 0; i < n; i++) {
        const y = i * adim;
        tahtalar += '<rect y="' + y + '" width="' + w + '" height="' + adim + '" fill="' + (i % 2 ? '#c7935b' : '#be8951') + '"/>' +
          '<path d="M0 ' + y + 'H' + w + '" stroke="#9c6a38" stroke-width="1.6" opacity=".5"/>';
        for (let k = 0; k < 4; k++) {
          const x = r() * w, len = 70 + r() * 140;
          tahtalar += '<path d="M' + x.toFixed(0) + ' ' + (y + 18 + r() * (adim - 36)).toFixed(0) + 'q' + (len / 2).toFixed(0) + ' ' + ((r() - .5) * 8).toFixed(0) + ' ' + len.toFixed(0) + ' 0" fill="none" stroke="#9e6d3b" stroke-width="1.6" opacity=".32" stroke-linecap="round"/>';
        }
      }
      const padX = w * .045, padY = h * .06;
      return svg(v,
        '<defs><radialGradient id="' + g + '" cx=".5" cy=".45" r=".72"><stop offset="0" stop-color="#fff8e0" stop-opacity=".28"/><stop offset=".65" stop-color="#5a3412" stop-opacity="0"/><stop offset="1" stop-color="#3a1e08" stop-opacity=".34"/></radialGradient></defs>' +
        tahtalar +
        '<rect x="' + padX.toFixed(0) + '" y="' + padY.toFixed(0) + '" width="' + (w - padX * 2).toFixed(0) + '" height="' + (h - padY * 2).toFixed(0) + '" rx="18" fill="#fffaf0" opacity=".16" stroke="#fff3d6" stroke-width="2" stroke-dasharray="10 6" stroke-opacity=".35"/>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>', 'sahne-arka');
    }

    if (tur === 'carsi') {
      const bolum = secenek.bolum || 'genel';
      const tenteH = Math.min(h * .095, 48);

      if (bolum === 'limonata') {
        const ust = h * .76;
        // Sunny coastal lemonade kiosk: airy sky-cream backdrop, cheerful citrus pennant bunting, crisp whitewashed counter.
        let bayrak = '';
        const bn = Math.max(10, Math.round(w / 68)), bw = w / bn;
        for (let i = 0; i < bn; i++) {
          const x1 = i * bw, x2 = x1 + bw, xm = x1 + bw / 2;
          const renk = ['#ffd54f', '#fffdf6', '#81d4fa', '#a5d6a7'][i % 4];
          bayrak += '<polygon points="' + x1.toFixed(1) + ',14 ' + x2.toFixed(1) + ',14 ' + xm.toFixed(1) + ',' + (14 + Math.min(34, h * .075)).toFixed(1) + '" fill="' + renk + '" stroke="#d4b04a" stroke-width="1"/>';
        }
        return svg(v,
          '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#dff5ff"/><stop offset=".55" stop-color="#f8fcff"/><stop offset="1" stop-color="#fff7da"/></linearGradient></defs>' +
          '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
          '<circle cx="' + (w * .88).toFixed(0) + '" cy="' + (h * .24).toFixed(0) + '" r="' + Math.min(w, h) * .09 + '" fill="#fff199" opacity=".6"/>' +
          '<g opacity=".55" fill="#ffffff"><ellipse cx="' + (w * .16).toFixed(0) + '" cy="' + (h * .25).toFixed(0) + '" rx="54" ry="18"/><ellipse cx="' + (w * .2).toFixed(0) + '" cy="' + (h * .22).toFixed(0) + '" rx="34" ry="15"/></g>' +
          tezgahCiz(w, h, ust, g2, { ustRenk: '#f2e4c4', govde1: '#e4cfa5', govde2: '#c8ac7a', kenar: '#9b7e4f', cizgi: '#aa8e5e' }) +
          '<path d="M0 14H' + w + '" stroke="#c79e3b" stroke-width="2.5"/>' + bayrak, 'sahne-arka');
      }

      if (bolum === 'kumas') {
        // Tailor's sunlit studio: bright warm linen table & subtle soft pastel fabric rolls tucked neatly at the top corners.
        const ust = h * .78;
        return svg(v,
          '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#fcf4e4"/><stop offset="1" stop-color="#f3e5c8"/></linearGradient></defs>' +
          '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
          '<g opacity=".32">' +
          '<rect x="18" y="18" width="120" height="22" rx="11" fill="#b39ddb"/><rect x="18" y="44" width="96" height="20" rx="10" fill="#80cbc4"/>' +
          '<rect x="' + (w - 138) + '" y="18" width="120" height="22" rx="11" fill="#f48fb1"/><rect x="' + (w - 114) + '" y="44" width="96" height="20" rx="10" fill="#ffcc80"/>' +
          '</g>' +
          '<rect x="' + (w * .03).toFixed(0) + '" y="' + (h * .16).toFixed(0) + '" width="' + (w * .94).toFixed(0) + '" height="' + (ust - h * .2).toFixed(0) + '" rx="16" fill="#fffdf8" opacity=".68" stroke="#dfcfa8" stroke-width="2"/>' +
          tezgahCiz(w, h, ust, g2, { ustRenk: '#dcb47a', govde1: '#c8995e', govde2: '#a6763f', kenar: '#7d5426', cizgi: '#8f6330' }), 'sahne-arka');
      }

      if (bolum === 'sadaka') {
        // Peaceful sunlit Ottoman courtyard with warm sky, limestone arches, cypresses & clean stone floor.
        const yerY = h * .76;
        return svg(v,
          '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#cfeaf8"/><stop offset=".6" stop-color="#f6efe0"/><stop offset="1" stop-color="#f7e3be"/></linearGradient></defs>' +
          '<rect width="' + w + '" height="' + yerY.toFixed(0) + '" fill="url(#' + g + ')"/>' +
          kemerDuvar(w, yerY, '#e9dac0') +
          '<g opacity=".45">' +
          '<ellipse cx="' + (w * .1).toFixed(0) + '" cy="' + (yerY - h * .28).toFixed(0) + '" rx="22" ry="' + (h * .28).toFixed(0) + '" fill="#3c6e47"/>' +
          '<ellipse cx="' + (w * .9).toFixed(0) + '" cy="' + (yerY - h * .28).toFixed(0) + '" rx="22" ry="' + (h * .28).toFixed(0) + '" fill="#3c6e47"/>' +
          '</g>' +
          '<rect y="' + yerY.toFixed(0) + '" width="' + w + '" height="' + (h - yerY).toFixed(0) + '" fill="#ded2bc"/>' +
          '<path d="M0 ' + yerY.toFixed(0) + 'H' + w + '" stroke="#b2a38a" stroke-width="2.5"/>' +
          '<path d="M0 ' + (yerY + 34).toFixed(0) + 'H' + w + 'M' + (w * .25).toFixed(0) + ' ' + yerY.toFixed(0) + 'L' + (w * .18).toFixed(0) + ' ' + h + 'M' + (w * .75).toFixed(0) + ' ' + yerY.toFixed(0) + 'L' + (w * .82).toFixed(0) + ' ' + h + '" stroke="#c5b89f" stroke-width="1.6" opacity=".6"/>', 'sahne-arka');
      }

      if (bolum === 'terazi') {
        // Airy greengrocer scale stall: soft olive-cream awning at top, calm sunlit cream wall, wide wood counter at bottom so the brass scale gleams!
        const ust = h * .77;
        return svg(v,
          '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#fdf9ee"/><stop offset="1" stop-color="#f2e6cb"/></linearGradient></defs>' +
          '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
          kemerDuvar(w, ust, '#e5d4b0') +
          tezgahCiz(w, h, ust, g2, { ustRenk: '#d9a466', govde1: '#bd8348', govde2: '#96602e', kenar: '#6e421c', cizgi: '#7c4c22' }) +
          tenteCiz(w, tenteH, '#4b8f5c', '#fff7e6', '#336b41'), 'sahne-arka');
      }

      if (bolum === 'birim') {
        // Clean bazaar sorting stall: calm warm cream backdrop, teal-cream top awning, low counter for the baskets.
        const ust = h * .72;
        return svg(v,
          '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#fbf8ef"/><stop offset="1" stop-color="#f0e4ca"/></linearGradient></defs>' +
          '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
          kemerDuvar(w, ust, '#e3d2b0') +
          tezgahCiz(w, h, ust, g2, { ustRenk: '#ddb073', govde1: '#c48d50', govde2: '#9e6934', kenar: '#70451d', cizgi: '#805125' }) +
          tenteCiz(w, tenteH, '#257d7a', '#fff7e6', '#175a58'), 'sahne-arka');
      }

      // Default 'carsi' / 'kasa': warm inviting bazaar shop with coral-cream canopy at top, calm stucco arch wall, clean honey-oak counter.
      const ust = h * .72;
      return svg(v,
        '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#fdf8ec"/><stop offset="1" stop-color="#f2e4c7"/></linearGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
        kemerDuvar(w, ust, '#e5d2ae') +
        tezgahCiz(w, h, ust, g2, { ustRenk: '#dda768', govde1: '#c4884c', govde2: '#9c6430', kenar: '#6e421b', cizgi: '#804f24' }) +
        tenteCiz(w, tenteH, '#d45445', '#fff6e3', '#9e3529'), 'sahne-arka');
    }

    return '';
  }

  return {
    gemi, papagan, gunes, yildiz, direk, kaya, sandik, cami, kabe, adacik, pusula, gul, parsomen, krokiSimge, krokiOrnek,
    yosunluTas, karincaYuvasi, karliCati, direkGolge, camiUstten, kuzeyBayragi, kilit, sahne,
    para, kasa, agirlik, meyve, elmaSepeti, surahi, esya, sadakaTasi
  };
})();
