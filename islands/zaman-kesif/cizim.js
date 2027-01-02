// The drawings of Genel Kültür Koyu's topic islands (islands/zaman-kesif/): crisp, warm storybook SVGs matching
// Bilgi Adası's sunlit Mediterranean island aesthetic. Every scene background keeps a calm, uncluttered center stage
// with rich perimeter detail so game pieces always stand out clearly.
const cizim = (() => {
  let n = 0;
  const id = name => name + (++n);
  const svg = (vb, body, cls = '') => '<svg class="cz ' + cls + '" viewBox="' + vb + '" aria-hidden="true">' + body + '</svg>';
  const hilal = (x, y, r, renk = '#f2c14e') =>
    '<path d="M' + (x + r * .25) + ' ' + (y - r) + 'a' + r + ' ' + r + ' 0 1 0 0 ' + 2 * r + 'a' + r * .78 + ' ' + r * .78 + ' 0 1 1 0-' + 2 * r + 'z" fill="' + renk + '"/>';

  const OUT = '#4A3222';
  const ciz = (w = 2.4, c = OUT) => 'stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"';

  /* ---------- Yönler ve Harita ---------- */
  // Crisp storybook direction arrow for 0..7 (0=K/up, 1=KD, 2=D, 3=GD, 4=G, 5=GB, 6=B, 7=KB). Zero emoji!
  function yonOk(d = 0, renk = 'currentColor') {
    const deg = (((d % 8) + 8) % 8) * 45;
    return svg('0 0 24 24',
      '<g transform="rotate(' + deg + ' 12 12)">' +
      '<path d="M12 3.2L19.2 11.2H14.8V20.2H9.2V11.2H4.8Z" fill="' + renk + '" ' + ciz(1.9) + '/>' +
      '<path d="M12 5.6L15.6 9.8" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".45"/>' +
      '</g>', 'yon-ok-svg');
  }

  // A warm storybook sailing ship seen from above, bow pointing up, red crescent pennant at stern.
  function gemi() {
    const g = id('gk'), d = id('gd'), y = id('gy');
    return svg('-34 -50 68 100',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="#8C5328"/><stop offset=".5" stop-color="#CC894A"/><stop offset="1" stop-color="#7B4620"/></linearGradient>' +
      '<linearGradient id="' + d + '" x1="0" x2="1"><stop offset="0" stop-color="#E8B97A"/><stop offset=".5" stop-color="#F5D39E"/><stop offset="1" stop-color="#D7A160"/></linearGradient>' +
      '<linearGradient id="' + y + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#F2E2BD"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="3" cy="8" rx="19" ry="43" fill="#184752" opacity=".2"/>' +
      '<path d="M0-45C17-26 19 8 13.5 39H-13.5C-19 8-17-26 0-45Z" fill="url(#' + g + ')" ' + ciz(2.6) + '/>' +
      '<path d="M0-37C10.5-22 12 6 8.5 33H-8.5C-12 6-10.5-22 0-37Z" fill="url(#' + d + ')" stroke="#8A572A" stroke-width="1.2"/>' +
      '<path d="M-8-11H8M-9 3H9M-8 17H8M0-34V32" stroke="#A86E39" stroke-width="1.4" opacity=".6"/>' +
      '<path d="M-27-9Q0 8 27-9L25 1Q0 17-25 1Z" fill="url(#' + y + ')" ' + ciz(2.2) + '/>' +
      '<path d="M-18-3Q0 7 18-3" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M-21 15Q0 27 21 15L19 23Q0 33-19 23Z" fill="url(#' + y + ')" ' + ciz(2) + '/>' +
      '<circle cx="0" cy="-2" r="3.8" fill="#F4B942" ' + ciz(1.8) + '/><circle cx="0" cy="19" r="3.1" fill="#F4B942" ' + ciz(1.6) + '/>' +
      '<rect x="-8" y="37" width="16" height="10" rx="2" fill="#E04F3E" ' + ciz(1.8) + '/>' + hilal(-1.4, 42, 3.1, '#FFFDF6'), 'gemi');
  }

  // A cheerful 2D picture-book tropical parrot with warm brown outlines & bright glossy eye.
  function papagan() {
    const g = id('pg'), k = id('pk'), b = id('pb'), gag = id('pgg');
    return svg('-32 -38 66 76',
      '<defs>' +
      '<radialGradient id="' + g + '" cx=".38" cy=".32"><stop offset="0" stop-color="#60CE74"/><stop offset=".65" stop-color="#2F9E4F"/><stop offset="1" stop-color="#1E763B"/></radialGradient>' +
      '<linearGradient id="' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4AB8C4"/><stop offset="1" stop-color="#1B6D8C"/></linearGradient>' +
      '<radialGradient id="' + b + '" cx=".38" cy=".32"><stop offset="0" stop-color="#F77B63"/><stop offset=".65" stop-color="#E54D3D"/><stop offset="1" stop-color="#BC3126"/></radialGradient>' +
      '<linearGradient id="' + gag + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE182"/><stop offset="1" stop-color="#F0A52B"/></linearGradient>' +
      '</defs>' +
      '<path d="M-7 13L-19 33L-8 29L-2 35L4 17Z" fill="url(#' + k + ')" ' + ciz(2.2) + '/>' +
      '<path d="M-2 15L-7 33L3 29Z" fill="#E86A4A" ' + ciz(1.8) + '/>' +
      '<ellipse cx="0" cy="3" rx="14" ry="18" fill="url(#' + g + ')" ' + ciz(2.5) + '/>' +
      '<path d="M-11-1C-20 8-15 20-2 21C-9 13-9 5-11-1Z" fill="url(#' + k + ')" ' + ciz(2.2) + '/>' +
      '<path d="M-11 2C-14 8-11 14-4 17" stroke="#F4B942" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M-2-27Q-5-34 2-32Q6-35 8-27" fill="#E86A4A" ' + ciz(2) + '/>' +
      '<circle cx="4" cy="-16" r="12" fill="url(#' + b + ')" ' + ciz(2.5) + '/>' +
      '<path d="M-2-23Q2-26 7-25" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".45"/>' +
      '<path d="M13-20C23-18 23-6 14-4C16-9 15-13 11-13.5Z" fill="url(#' + gag + ')" ' + ciz(2.2) + '/>' +
      '<path d="M15-17.5Q18-16.5 19-14" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>' +
      '<ellipse cx="3.5" cy="-11" rx="3.4" ry="2.1" fill="#F6A2A8" opacity=".75"/>' +
      '<circle cx="7.6" cy="-17.6" r="4.6" fill="#FFFFFF" ' + ciz(1.8) + '/>' +
      '<circle cx="8.6" cy="-17.6" r="2.7" fill="#4A2A16"/>' +
      '<circle cx="7.6" cy="-19" r="1.15" fill="#FFFFFF"/>' +
      '<path d="M-5 20L-7 25M2 20L4 25" ' + ciz(2.8, '#8E5A2C') + '/>', 'papagan');
  }

  function gunes() {
    const g = id('gg'), h = id('gh');
    let isinlar = '';
    for (let i = 0; i < 12; i++) {
      isinlar += '<path d="M0-47L5.8-30.5H-5.8Z" fill="' + (i % 2 ? '#FFE066' : '#F6A832') + '" ' + ciz(1.6) + ' transform="rotate(' + i * 30 + ')"/>';
    }
    return svg('-52 -52 104 104',
      '<defs>' +
      '<radialGradient id="' + h + '"><stop offset="0" stop-color="#FFF5B0" stop-opacity=".82"/><stop offset="1" stop-color="#F4B942" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + g + '" cx=".38" cy=".34"><stop offset="0" stop-color="#FFFCE0"/><stop offset=".58" stop-color="#FFD452"/><stop offset="1" stop-color="#EF8E24"/></radialGradient>' +
      '</defs>' +
      '<circle r="49" fill="url(#' + h + ')"/>' +
      '<g class="isinlar">' + isinlar + '</g>' +
      '<circle r="27" fill="url(#' + g + ')" ' + ciz(2.6) + '/>' +
      '<path d="M-15-10Q-10-18-1-19" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>', 'gunes');
  }

  function yildiz(renk = '#FFE882') {
    const g = id('yg');
    return svg('-24 -24 48 48',
      '<defs><radialGradient id="' + g + '"><stop offset="0" stop-color="#FFFBE0" stop-opacity=".85"/><stop offset="1" stop-color="#FFE082" stop-opacity="0"/></radialGradient></defs>' +
      '<circle r="22" fill="url(#' + g + ')"/>' +
      '<path d="M0-19L4.8-6H18.5L7.4 2.6L11.5 16.2L0 7.8L-11.5 16.2L-7.4 2.6L-18.5-6H-4.8Z" fill="' + renk + '" ' + ciz(1.8) + '/>' +
      '<circle cx="-3" cy="-5" r="2.2" fill="#FFFFFF" opacity=".75"/>', 'yildiz');
  }

  // A wooden sundial / marker pole seen from above.
  function direk() {
    return svg('-22 -22 44 44',
      '<circle r="15" fill="#EAD4A6" ' + ciz(2.4) + '/>' +
      '<circle r="9" fill="#9E6230" ' + ciz(2.2) + '/>' +
      '<circle cx="-2.2" cy="-2.2" r="3.2" fill="#E0A86E"/>', 'direk');
  }

  function kaya() {
    const g = id('kg');
    return svg('-32 -24 64 48',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9AA98"/><stop offset="1" stop-color="#7B6B5B"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="11" rx="29" ry="9" fill="#144452" opacity=".24"/>' +
      '<path d="M-24 10C-26-5-14-15-4-11C3-19 19-16 23-4C29 3 26 13 18 14H-18C-22 14-24 12-24 10Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M-14-6C-8-10-3-7-2-3M6-11C12-12 17-8 18-3" stroke="#E5DAD0" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-22 13C-10 17 10 17 22 13" stroke="#E8FCFF" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".85"/>', 'kaya');
  }

  function sandik(acik = false) {
    const g = id('sg'), gl = id('sgl');
    const kapak = acik
      ? '<circle cx="0" cy="-12" r="25" fill="url(#' + gl + ')"/>' +
        '<path d="M-23-6L-19-30H19L23-6Z" fill="#8C5324" ' + ciz(2.4) + '/>' +
        '<path d="M-19-10L-16-26H16L19-10" stroke="#F4B942" stroke-width="3" fill="none"/>' +
        '<ellipse cx="0" cy="-4" rx="19" ry="6.5" fill="#FFD54F"/>' +
        '<g ' + ciz(1.4) + '><circle cx="-10" cy="-7" r="4.2" fill="#FFCA28"/><circle cx="7" cy="-8" r="4.2" fill="#FFCA28"/><circle cx="-1" cy="-11" r="4.5" fill="#FFE082"/><circle cx="12" cy="-5" r="3.5" fill="#FFD54F"/><circle cx="-13" cy="-4" r="3.2" fill="#FFD54F"/></g>'
      : '<path d="M-23-4C-23-22 23-22 23-4Z" fill="#9E5E28" ' + ciz(2.4) + '/>' +
        '<path d="M-15-12C-7-16 7-16 15-12" stroke="#D19252" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M-8-18V-4M8-18V-4" stroke="#F4B942" stroke-width="3.6"/>';
    return svg('-28 -36 56 60',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C77E3C"/><stop offset="1" stop-color="#8A5122"/></linearGradient>' +
      '<radialGradient id="' + gl + '"><stop offset="0" stop-color="#FFF5B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFD54F" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<ellipse cx="0" cy="20" rx="23" ry="4.5" fill="#3B2414" opacity=".24"/>' +
      '<rect x="-23" y="-4" width="46" height="23" rx="3.5" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M-22 4H22M-22 12H22" stroke="#683B18" stroke-width="1.4" opacity=".45"/>' +
      '<path d="M-8-4V19M8-4V19" stroke="#F4B942" stroke-width="3.6"/>' + kapak +
      '<rect x="-5.5" y="-3.5" width="11" height="10.5" rx="2.5" fill="#F8D264" ' + ciz(1.8) + '/>' +
      '<circle cx="0" cy="1.8" r="1.9" fill="' + OUT + '"/>', 'sandik' + (acik ? ' acik' : ''));
  }

  // A storybook mosque from the side: turquoise dome, warm limestone walls, minaret & golden crescents.
  function cami() {
    const g = id('cg'), w = id('cw');
    return svg('0 -6 102 92',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7CD0DB"/><stop offset="1" stop-color="#227989"/></linearGradient>' +
      '<linearGradient id="' + w + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="1" stop-color="#EDD9AE"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="50" cy="83" rx="46" ry="4" fill="#3B2414" opacity=".18"/>' +
      '<rect x="76" y="14" width="9" height="67" rx="1.5" fill="url(#' + w + ')" ' + ciz(2) + '/>' +
      '<rect x="72" y="32" width="17" height="5" rx="2" fill="#E6CFA0" ' + ciz(1.8) + '/>' +
      '<path d="M76 14L80.5 0L85 14Z" fill="url(#' + g + ')" ' + ciz(1.8) + '/>' + hilal(81, -2.5, 2.9, '#F4B942') +
      '<path d="M13 52A27 27 0 0 1 67 52Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M24 37A18 18 0 0 1 42 29" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".6"/>' +
      '<rect x="38.5" y="19" width="3" height="8" fill="#D49B2A"/>' + hilal(40.5, 16.5, 3.6, '#F4B942') +
      '<rect x="7" y="50" width="66" height="31" rx="3" fill="url(#' + w + ')" ' + ciz(2.4) + '/>' +
      '<path d="M7 51H73" stroke="#E07655" stroke-width="3.6"/>' +
      '<path d="M17 81V66A5 5 0 0 1 27 66V81M35 81V62A5 5 0 0 1 45 62V81M53 81V66A5 5 0 0 1 63 66V81" fill="#6B442A" ' + ciz(1.6) + '/>' +
      '<path d="M2 82H98" ' + ciz(3) + '/>', 'cami');
  }

  // The Kâbe: black kiswah with golden belt and door, warm outline.
  function kabe() {
    return svg('0 0 48 46',
      '<path d="M4 12L20 6L44 10L28 17Z" fill="#46403C" ' + ciz(1.8) + '/>' +
      '<path d="M4 12L28 17V44L4 38Z" fill="#231F1D" ' + ciz(1.8) + '/><path d="M28 17L44 10V37L28 44Z" fill="#35302C" ' + ciz(1.8) + '/>' +
      '<path d="M4.5 17L28 22V25.6L4.5 20.6Z" fill="#F4C14A"/><path d="M28 22L43.5 15V18.6L28 25.6Z" fill="#D19B26"/>' +
      '<path d="M32 30L38 27.5V38L32 40.5Z" fill="#F4C14A" stroke="#8A6012" stroke-width="1"/>', 'kabe');
  }

  // A little tropical islet seen from above (for Papağan Nereye?).
  function adacik(tur) {
    const ust = {
      palmiye: '<path d="M0 6C-2-4 2-12 0-20" stroke="#8E5A2C" stroke-width="3.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M0-20C-10-26-18-20-20-14C-12-20-6-18 0-20ZM0-20C10-26 18-20 20-14C12-20 6-18 0-20ZM0-20C-4-30 4-32 8-30C2-28 1-24 0-20ZM0-20C-8-28-14-28-16-26C-8-26-4-23 0-20Z" fill="#3FA856" ' + ciz(1.5) + '/>',
      fener: '<rect x="-5.5" y="-22" width="11" height="26" rx="1.5" fill="#FFFDF6" ' + ciz(1.7) + '/><path d="M-5-14H5M-5-4H5" stroke="#E05242" stroke-width="4.2"/>' +
        '<rect x="-6.5" y="-28" width="13" height="6" rx="1.2" fill="#FFE066" ' + ciz(1.5) + '/><path d="M-7.5-28L0-35.5L7.5-28Z" fill="#E05242" ' + ciz(1.5) + '/>',
      cami: '<path d="M-12 2V-8A12 12 0 0 1 12-8V2Z" fill="#6AC4D4" ' + ciz(1.7) + '/><rect x="13" y="-26" width="4.4" height="28" fill="#FFF4DC" ' + ciz(1.5) + '/>' +
        '<path d="M13-26L15.2-32L17.4-26Z" fill="#289693" ' + ciz(1.3) + '/>' + hilal(0.4, -23, 2.5, '#F4B942') + '<rect x="-14" y="-2" width="28" height="7.5" rx="1.5" fill="#FFF4DC" ' + ciz(1.6) + '/>',
      kaya: '<path d="M-14 4C-16-6-6-14 2-10C8-16 16-10 15-2C16 4 10 6 4 6H-10Z" fill="#A49382" ' + ciz(1.8) + '/><path d="M-6-6C-2-8 0-6 1-3" stroke="#E2D6C8" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
      agac: '<rect x="-2.4" y="-6" width="4.8" height="10" rx="1.2" fill="#8E5A2C" ' + ciz(1.3) + '/><circle cx="0" cy="-14" r="11.5" fill="#4EB462" ' + ciz(1.8) + '/><circle cx="-4" cy="-17" r="4.2" fill="#8DE092" opacity=".7"/>',
      ev: '<rect x="-11" y="-10" width="22" height="15" rx="2" fill="#FFE8A6" ' + ciz(1.7) + '/><path d="M-14-9L0-23L14-9Z" fill="#E86A4A" ' + ciz(1.7) + '/><rect x="-3" y="-3" width="6" height="8" rx="1.5" fill="#8E5A2C" ' + ciz(1.3) + '/>',
      kule: '<rect x="-8" y="-24" width="16" height="28" rx="1.5" fill="#E6D2B0" ' + ciz(1.7) + '/><path d="M-8-24V-29H-4V-26H-1V-29H2V-26H5V-29H8V-24" fill="#E6D2B0" ' + ciz(1.5) + '/><rect x="-2.6" y="-14" width="5.2" height="7.5" rx="2.6" fill="#5D3E28"/>',
      cadir: '<path d="M-14 4L0-21L14 4Z" fill="#E86A4A" ' + ciz(1.8) + '/><path d="M0-21V4M-4 4L0-6L4 4" stroke="#FFF4DC" stroke-width="2" fill="none"/>'
    }[tur] || '';
    return svg('-32 -38 64 60',
      '<ellipse cx="0" cy="9" rx="29" ry="12.5" fill="#9EEAE8" opacity=".75"/>' +
      '<ellipse cx="0" cy="7" rx="24" ry="10" fill="#F8E1A8" ' + ciz(2, '#C7964A') + '/>' +
      '<ellipse cx="-1" cy="5" rx="16" ry="6" fill="#7EC856" opacity=".9"/>' + ust, 'adacik');
  }

  // A brass compass; its needle (.ibre) can be turned with CSS.
  function pusula() {
    const g = id('ps');
    return svg('-32 -32 64 64',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE69A"/><stop offset=".5" stop-color="#E2AC3E"/><stop offset="1" stop-color="#9E6C1A"/></linearGradient></defs>' +
      '<circle r="29" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<circle r="22.5" fill="#FFFDF6" stroke="#B5842E" stroke-width="1.6"/>' +
      '<path d="M-15-13Q-10-20 0-21" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>' +
      '<text y="-12.5" text-anchor="middle" font-size="9" font-weight="950" fill="#D94536" font-family="Nunito,sans-serif">K</text>' +
      '<g class="ibre"><path d="M0-17L4.4 0H-4.4Z" fill="#E04F3E" ' + ciz(1.2) + '/><path d="M0 17L4.4 0H-4.4Z" fill="#46636E" ' + ciz(1.2) + '/></g>' +
      '<circle r="3.4" fill="#F4B942" ' + ciz(1.5) + '/>', 'pusula');
  }

  // A crisp compass rose: warm brass rim, parchment dial, coral-red north point.
  function gul() {
    const g = id('gl'), r = id('gr');
    let uclar = '';
    for (let i = 0; i < 8; i++) {
      const uzun = i % 2 === 0, l = uzun ? 40 : 25, w = uzun ? 6.5 : 4.2;
      const koyu = i === 0 ? '#C9382B' : '#5E3E2A', acik = i === 0 ? '#F27460' : '#E0BC7A';
      uclar += '<g transform="rotate(' + i * 45 + ')"><path d="M0-' + l + 'L' + w + '-' + w + 'L0 0Z" fill="' + koyu + '"/><path d="M0-' + l + 'L-' + w + '-' + w + 'L0 0Z" fill="' + acik + '"/></g>';
    }
    let cizgiler = '';
    for (let i = 0; i < 32; i++) cizgiler += '<path d="M0-45.5V-' + (i % 4 ? 42.5 : 39.5) + '" stroke="#9A7440" stroke-width="' + (i % 4 ? 1 : 1.6) + '" transform="rotate(' + i * 11.25 + ')"/>';
    return svg('-52 -52 104 104',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE494"/><stop offset=".55" stop-color="#DFA83C"/><stop offset="1" stop-color="#9A681A"/></linearGradient>' +
      '<radialGradient id="' + r + '" cx=".45" cy=".4"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#F5E2B4"/></radialGradient>' +
      '</defs>' +
      '<circle r="50" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<circle r="46" fill="url(#' + r + ')" stroke="#BA904A" stroke-width="1.4"/>' +
      '<circle r="35" fill="none" stroke="#DEC28E" stroke-width="1.1" stroke-dasharray="3 3"/>' +
      cizgiler + uclar + '<circle r="5" fill="#F8D264" ' + ciz(1.8) + '/>', 'gul');
  }

  // Pîrî Reis's map as a storybook scroll: closed, or open with coastline, rhumb lines & little ship.
  function parsomen(acik = false) {
    const pc = id('pc'), pg = id('ppg');
    if (!acik) return svg('0 0 88 46',
      '<defs><linearGradient id="' + pg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE9BE"/><stop offset="1" stop-color="#E2BE7C"/></linearGradient></defs>' +
      '<rect x="10" y="9" width="68" height="28" rx="5" fill="url(#' + pg + ')" ' + ciz(2.4) + '/>' +
      '<ellipse cx="10" cy="23" rx="6" ry="14" fill="#D9B16C" ' + ciz(2.2) + '/>' +
      '<ellipse cx="78" cy="23" rx="6" ry="14" fill="#D9B16C" ' + ciz(2.2) + '/>' +
      '<path d="M34 9V37" stroke="#E04F3E" stroke-width="5.5"/><circle cx="34" cy="23" r="5.8" fill="#E86A4A" ' + ciz(1.8) + '/>' +
      '<path d="M18 14H28M44 14H66" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".5"/>', 'parsomen');
    let cizgi = '';
    for (let i = 0; i < 16; i++) cizgi += '<path d="M60 40L' + (60 + 70 * Math.cos(i * Math.PI / 8)).toFixed(1) + ' ' + (40 + 70 * Math.sin(i * Math.PI / 8)).toFixed(1) + '" stroke="#B5654A" stroke-width=".8" opacity=".45"/>';
    return svg('0 0 120 80',
      '<defs><clipPath id="' + pc + '"><rect x="6" y="4" width="108" height="72"/></clipPath>' +
      '<linearGradient id="' + pg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF5D8"/><stop offset="1" stop-color="#EDD59E"/></linearGradient></defs>' +
      '<rect x="6" y="4" width="108" height="72" fill="url(#' + pg + ')" ' + ciz(2.2) + '/>' +
      '<g clip-path="url(#' + pc + ')">' + cizgi +
      '<path d="M6 10C21 16 23 30 17 42C13 52 22 64 18 76H6Z" fill="#D4AE6A" stroke="#7A5428" stroke-width="1.4"/>' +
      '<path d="M114 20C99 26 95 40 101 50C107 60 98 70 100 76H114Z" fill="#D4AE6A" stroke="#7A5428" stroke-width="1.4"/>' +
      '<circle cx="60" cy="40" r="7" fill="#FFFDF4" ' + ciz(1.6, '#C9382B') + '/><path d="M60 33.5L62 40L60 46.5L58 40Z" fill="#C9382B"/>' +
      '<path d="M43 58L53 58L51 63H45Z" fill="#8E5A2C" ' + ciz(1.2) + '/><path d="M48 58V49L54 56Z" fill="#FFFDF6" ' + ciz(1.1) + '/></g>' +
      '<ellipse cx="6" cy="40" rx="4.4" ry="37" fill="#DDB572" ' + ciz(2) + '/>' +
      '<ellipse cx="114" cy="40" rx="4.4" ry="37" fill="#DDB572" ' + ciz(2) + '/>',
      'parsomen acik');
  }

  // Bird's-eye symbols for Kroki with warm storybook outlines.
  function krokiSimge(tur) {
    const s = {
      okul: '<rect x="-14" y="-10" width="28" height="20" rx="3" fill="#FFE6A8" ' + ciz(2.2) + '/><path d="M-14-10L14 10M14-10L-14 10" stroke="#D9A86A" stroke-width="1.4"/><path d="M0-10V-22" ' + ciz(2) + '/><path d="M0-22H10L8-19L10-16H0Z" fill="#E86A4A" ' + ciz(1.4) + '/>',
      cami: '<rect x="-14" y="-12" width="28" height="24" rx="3" fill="#FFF4DC" ' + ciz(2.2) + '/><circle r="8.5" fill="#5AC0CE" ' + ciz(1.8) + '/><circle cx="11" cy="-9" r="3.4" fill="#FFF4DC" ' + ciz(1.5) + '/>' + hilal(0.6, 0, 3.3, '#F4B942'),
      park: '<rect x="-14" y="-12" width="28" height="24" rx="6" fill="#C4E89E" ' + ciz(2.2) + '/><circle cx="-6" cy="-4" r="5.2" fill="#3FA856" ' + ciz(1.5) + '/><circle cx="6" cy="4" r="5.2" fill="#2F9359" ' + ciz(1.5) + '/><circle cx="6" cy="-5.5" r="3.8" fill="#6BCB6E" ' + ciz(1.4) + '/>',
      ev: '<rect x="-12" y="-12" width="24" height="24" rx="3" fill="#F6A182" ' + ciz(2.2) + '/><path d="M-12-12L12 12M12-12L-12 12" stroke="#9E4A32" stroke-width="1.6"/>',
      carsi: '<rect x="-15" y="-11" width="30" height="22" rx="3" fill="#FFE68A" ' + ciz(2.2) + '/><path d="M-15-3H15M-5-11V11M5-11V11" stroke="#B5853B" stroke-width="1.5"/>',
      firin: '<rect x="-12" y="-12" width="24" height="24" rx="3" fill="#FFD98E" ' + ciz(2.2) + '/><circle r="6.2" fill="#E86A4A" ' + ciz(1.6) + '/>'
    }[tur] || '';
    return svg('-20 -24 40 40', s, 'kroki-simge');
  }

  // Storybook comparison cards for Kroki (bird's-eye kroki vs front house vs mountain landscape).
  function krokiOrnek(tur) {
    const g = id('ko'), g2 = id('ko2');
    if (tur === 'kroki') return svg('0 0 112 86',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#FAF0D7"/></linearGradient></defs>' +
      '<rect x="2" y="2" width="108" height="82" rx="9" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M3 46H109M58 3V83" stroke="#D9D0BE" stroke-width="12"/>' +
      '<path d="M5 46H107M58 5V81" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="4 4"/>' +
      '<rect x="11" y="10" width="32" height="24" rx="3" fill="#FFE6A8" ' + ciz(2) + '/><path d="M11 10L43 34M43 10L11 34" stroke="#D8A766" stroke-width="1.2"/>' +
      '<rect x="70" y="10" width="28" height="25" rx="3" fill="#FFF4DC" ' + ciz(2) + '/><circle cx="84" cy="22.5" r="7.5" fill="#5AC0CE" ' + ciz(1.6) + '/>' + hilal(84.6, 22.5, 2.8, '#F4B942') +
      '<rect x="12" y="57" width="34" height="20" rx="6" fill="#C4E89E" ' + ciz(2) + '/><circle cx="22" cy="67" r="4.8" fill="#3FA856" ' + ciz(1.3) + '/><circle cx="34" cy="66" r="4.8" fill="#2F9359" ' + ciz(1.3) + '/>' +
      '<rect x="72" y="57" width="26" height="20" rx="3" fill="#F6A182" ' + ciz(2) + '/><path d="M72 57L98 77M98 57L72 77" stroke="#A64B32" stroke-width="1.3"/>' +
      '<g transform="translate(100 14)"><path d="M0-5L3.5 1H-3.5Z" fill="#D94536"/><text y="8" text-anchor="middle" font-size="7.5" font-weight="950" fill="#D94536" font-family="Nunito,sans-serif">K</text></g>', 'ornek');
    if (tur === 'on') return svg('0 0 112 86',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD7F0"/><stop offset="1" stop-color="#E4F6FA"/></linearGradient>' +
      '<linearGradient id="' + g2 + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE69A"/><stop offset="1" stop-color="#F4C75C"/></linearGradient></defs>' +
      '<rect x="2" y="2" width="108" height="82" rx="9" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M2 66Q34 61 60 66Q88 61 110 66V75A9 9 0 0 1 101 84H11A9 9 0 0 1 2 75Z" fill="#7AC872" ' + ciz(2) + '/>' +
      '<path d="M16 18Q18 11 25 12Q30 7 36 13Q42 13 40 20H18Q14 20 16 18Z" fill="#FFFFFF" opacity=".92"/>' +
      '<rect x="70" y="14" width="9" height="16" rx="1.5" fill="#B86B44" ' + ciz(1.8) + '/>' +
      '<rect x="26" y="34" width="60" height="36" rx="2" fill="url(#' + g2 + ')" ' + ciz(2.2) + '/>' +
      '<path d="M19 36L56 10L93 36Z" fill="#E86A4A" ' + ciz(2.2) + '/>' +
      '<rect x="49" y="49" width="14" height="21" rx="5" fill="#9E5A2E" ' + ciz(1.8) + '/><circle cx="59.5" cy="59" r="1.4" fill="#F4B942"/>' +
      '<rect x="32" y="42" width="12" height="11" rx="2" fill="#C4ECFA" ' + ciz(1.8) + '/><rect x="68" y="42" width="12" height="11" rx="2" fill="#C4ECFA" ' + ciz(1.8) + '/>', 'ornek');
    return svg('0 0 112 86',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE1B6"/><stop offset=".6" stop-color="#FFF2D6"/><stop offset="1" stop-color="#B8E5C0"/></linearGradient></defs>' +
      '<rect x="2" y="2" width="108" height="82" rx="9" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<circle cx="88" cy="18" r="10.5" fill="#FFD452" ' + ciz(2) + '/>' +
      '<path d="M4 66L30 28L50 50L70 20L108 66V75A9 9 0 0 1 99 84H13A9 9 0 0 1 4 75Z" fill="#7D98A6" ' + ciz(2) + '/>' +
      '<path d="M30 28L23 39H37ZM70 20L62 32H78Z" fill="#FFFFFF" ' + ciz(1.6) + '/>' +
      '<path d="M2 64Q36 58 64 66Q88 60 110 66V75A9 9 0 0 1 101 84H11A9 9 0 0 1 2 75Z" fill="#7AC872" ' + ciz(2) + '/>' +
      '<path d="M46 64Q56 72 44 83H58Q68 72 56 64Z" fill="#6CC8E0" opacity=".85"/>', 'ornek');
  }

  /* ---------- Nature Clues (Doğanın İpuçları), seen from above — storybook 2D art ---------- */
  const donus = yon => ' transform="rotate(' + yon * 90 + ')"';
  function yosunluTas(yon) {
    const gr = id('yt'), ym = id('ym');
    return svg('-64 -64 128 128',
      '<defs>' +
      '<radialGradient id="' + gr + '" cx=".45" cy=".58"><stop offset="0" stop-color="#CEC3B2"/><stop offset=".7" stop-color="#A69988"/><stop offset="1" stop-color="#7E7060"/></radialGradient>' +
      '<linearGradient id="' + ym + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ED658"/><stop offset="1" stop-color="#2F8E47"/></linearGradient>' +
      '</defs>' +
      '<circle r="57" fill="#FFFDF6" opacity=".36"/>' +
      '<ellipse cx="5" cy="10" rx="46" ry="39" fill="#2A4624" opacity=".22"/>' +
      '<g' + donus(yon) + '>' +
      '<path d="M-44 6C-46-22-21-42 4-40C30-38 46-18 44 8C42 33 20 44-4 42C-28 40-42 30-44 6Z" fill="url(#' + gr + ')" ' + ciz(3) + '/>' +
      '<path d="M-39-14C-31-37-6-45 15-40C31-36 43-23 44-7C29-19 12-22-4-20C-20-18-32-11-39-14Z" fill="url(#' + ym + ')" ' + ciz(2.2) + '/>' +
      '<g fill="#8BE262" ' + ciz(1.6) + '><circle cx="-23" cy="-26" r="7"/><circle cx="-5" cy="-32" r="8"/><circle cx="15" cy="-29" r="7"/><circle cx="30" cy="-19" r="5.5"/><circle cx="-33" cy="-14" r="5"/></g>' +
      '<path d="M-12-34Q-6-38 1-36M10-33Q16-35 21-31" fill="none" stroke="#E4FFCC" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M-40-26Q-46-32-44-40M-40-26Q-48-28-50-34M34-26Q40-33 38-40" fill="none" ' + ciz(2.2, '#2F9359') + '/>' +
      '<path d="M-18 12C-8 6 8 8 16 17" stroke="#EBE3D6" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".85"/>' +
      '<circle cx="18" cy="24" r="3.2" fill="#908272"/><circle cx="-24" cy="22" r="2.4" fill="#908272"/></g>', 'ipucu');
  }
  function karincaYuvasi(yon) {
    const gt = id('kt'), g2 = id('kt2');
    let karinca = '';
    for (const [x, y, a] of [[-8, -35, -75], [10, -46, -105], [-1, -54, -85]]) {
      karinca += '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' +
        '<path d="M-2-3L-4-6M1-3L2-6M-2 3L-4 6M1 3L2 6" ' + ciz(1.1) + '/>' +
        '<ellipse cx="-3.5" rx="3.4" ry="2.2" fill="#6E3F1E" ' + ciz(1.2) + '/>' +
        '<circle cx="1.2" r="2.1" fill="#8C5228" ' + ciz(1.2) + '/>' +
        '<circle cx="5.4" r="2.5" fill="#6E3F1E" ' + ciz(1.2) + '/>' +
        '<path d="M7-1L9.5-3M7 1L9.5 3" ' + ciz(1) + '/></g>';
    }
    return svg('-64 -64 128 128',
      '<defs>' +
      '<radialGradient id="' + gt + '" cx=".44" cy=".42"><stop offset="0" stop-color="#ECC787"/><stop offset=".68" stop-color="#CFA05C"/><stop offset="1" stop-color="#A8783B"/></radialGradient>' +
      '<radialGradient id="' + g2 + '" cx=".45" cy=".45"><stop offset="0" stop-color="#F6DAB0"/><stop offset="1" stop-color="#D9AC6B"/></radialGradient>' +
      '</defs>' +
      '<circle r="57" fill="#FFFDF6" opacity=".34"/>' +
      '<ellipse cx="4" cy="8" rx="43" ry="41" fill="#3B2414" opacity=".18"/>' +
      '<g' + donus(yon) + '>' +
      '<circle r="41" fill="url(#' + gt + ')" ' + ciz(2.8) + '/>' +
      '<circle r="28" fill="url(#' + g2 + ')" stroke="#B88746" stroke-width="1.6"/>' +
      '<circle r="15" fill="#F2D29E" opacity=".8"/>' +
      '<g fill="#9E6E34" opacity=".75"><circle cx="-18" cy="-8" r="3"/><circle cx="14" cy="-18" r="2.6"/><circle cx="21" cy="6" r="3"/><circle cx="-9" cy="16" r="2.6"/><circle cx="-26" cy="10" r="2.2"/><circle cx="8" cy="24" r="2.2"/></g>' +
      '<ellipse cx="0" cy="-29" rx="10.5" ry="7.8" fill="#362012" ' + ciz(2) + '/>' +
      '<ellipse cx="0" cy="-31" rx="6" ry="3.5" fill="#1D1109"/>' + karinca + '</g>', 'ipucu');
  }
  function karliCati(yon) {
    const gc = id('kc'), gk = id('kck');
    return svg('-64 -64 128 128',
      '<defs>' +
      '<linearGradient id="' + gc + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E57355"/><stop offset="1" stop-color="#BD4A31"/></linearGradient>' +
      '<linearGradient id="' + gk + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCF0FA"/></linearGradient>' +
      '</defs>' +
      '<circle r="58" fill="#FFFDF6" opacity=".34"/>' +
      '<rect x="-46" y="-40" width="92" height="84" rx="7" fill="#3B2414" opacity=".2" transform="translate(5 7)"/>' +
      '<g' + donus(yon) + '>' +
      '<rect x="-44" y="-40" width="88" height="80" rx="6" fill="url(#' + gc + ')" ' + ciz(3) + '/>' +
      '<g stroke="#963924" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M-32 10Q-26 16-20 10M-12 10Q-6 16 0 10M8 10Q14 16 20 10M28 10Q34 16 40 10"/><path d="M-36 26Q-30 32-24 26M-16 26Q-10 32-4 26M4 26Q10 32 16 26M24 26Q30 32 36 26"/></g>' +
      '<path d="M-44 0H44" ' + ciz(3.2) + '/>' +
      '<path d="M-44-34A6 6 0 0 1-38-40H38A6 6 0 0 1 44-34V1C30 7 18-3 4 3C-10 9-25 0-44 5Z" fill="url(#' + gk + ')" ' + ciz(2.6, '#5D8AA8') + '/>' +
      '<g fill="#C6E4F5" opacity=".8"><circle cx="-22" cy="-22" r="5.5"/><circle cx="10" cy="-25" r="6"/><circle cx="28" cy="-12" r="4.5"/></g>' +
      '<path d="M-34-30Q-20-34-8-31" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<rect x="20" y="14" width="14" height="14" rx="2.5" fill="#A66D44" ' + ciz(2.2) + '/><rect x="23" y="17" width="8" height="8" rx="1" fill="#5A3924"/></g>', 'ipucu');
  }
  function direkGolge(yon) {
    const gg = id('dg'), gk = id('dgk');
    return svg('-64 -64 128 128',
      '<defs>' +
      '<linearGradient id="' + gg + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2A3E36" stop-opacity=".68"/><stop offset="1" stop-color="#2A3E36" stop-opacity=".12"/></linearGradient>' +
      '<radialGradient id="' + gk + '" cx=".38" cy=".34"><stop offset="0" stop-color="#F6E5BF"/><stop offset="1" stop-color="#CFAF78"/></radialGradient>' +
      '</defs>' +
      '<circle r="57" fill="#FFFDF6" opacity=".36"/>' +
      '<g' + donus(yon) + '>' +
      '<path d="M-7 0L-4.5-53Q0-57 4.5-53L7 0Z" fill="url(#' + gg + ')"/>' +
      '<circle r="17" fill="url(#' + gk + ')" ' + ciz(2.4) + '/>' +
      '<circle r="10.5" fill="#A8693A" ' + ciz(2.6) + '/>' +
      '<circle cx="-2.5" cy="-2.5" r="4.2" fill="#E6B37A"/>' +
      '<circle cx="-4" cy="-4" r="1.6" fill="#FFFFFF" opacity=".65"/></g>', 'ipucu');
  }
  function camiUstten(yon) {
    const gd = id('cud'), gw = id('cuw'), gm = id('cum');
    return svg('-64 -64 128 128',
      '<defs>' +
      '<radialGradient id="' + gd + '" cx=".38" cy=".34"><stop offset="0" stop-color="#A8E8F0"/><stop offset=".55" stop-color="#48B2C2"/><stop offset="1" stop-color="#1E7484"/></radialGradient>' +
      '<linearGradient id="' + gw + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="1" stop-color="#EBDBB2"/></linearGradient>' +
      '<linearGradient id="' + gm + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE680"/><stop offset="1" stop-color="#E2A428"/></linearGradient>' +
      '</defs>' +
      '<circle r="57" fill="#FFFDF6" opacity=".34"/>' +
      '<rect x="-40" y="-36" width="80" height="72" rx="7" fill="#3B2414" opacity=".18" transform="translate(4 6)"/>' +
      '<g' + donus(yon) + '>' +
      '<rect x="-40" y="-36" width="80" height="72" rx="7" fill="url(#' + gw + ')" ' + ciz(2.8) + '/>' +
      '<circle cx="-28" cy="-24" r="7" fill="#7CD0DB" ' + ciz(1.8) + '/><circle cx="28" cy="-24" r="7" fill="#7CD0DB" ' + ciz(1.8) + '/>' +
      '<circle cx="-28" cy="24" r="7" fill="#7CD0DB" ' + ciz(1.8) + '/>' +
      '<circle r="26" fill="url(#' + gd + ')" ' + ciz(2.8) + '/>' +
      '<path d="M-16-10A18 18 0 0 1 6-18" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>' +
      '<circle r="9.5" fill="#B8ECF2" opacity=".55"/>' + hilal(1.6, 0, 5.4, '#F4B942') +
      '<path d="M-13-36A13 13 0 0 1 13-36Z" fill="url(#' + gm + ')" ' + ciz(2.6) + '/>' +
      '<circle cx="0" cy="-41" r="2.4" fill="#FFFDF6"/>' +
      '<circle cx="31" cy="26" r="8.5" fill="url(#' + gw + ')" ' + ciz(2.4) + '/><circle cx="31" cy="26" r="4.2" fill="#289693" ' + ciz(1.4) + '/></g>', 'ipucu');
  }
  function kuzeyBayragi() {
    return svg('-24 -30 48 60',
      '<path d="M-10-26V26" ' + ciz(4.2, '#6E4526') + '/>' +
      '<circle cx="-10" cy="-26" r="3.4" fill="#F4B942" ' + ciz(1.6) + '/>' +
      '<path d="M-8-25H19L13-13.5L19-2H-8Z" fill="#E85A42" ' + ciz(2.2) + '/>' +
      '<text x="4" y="-8.5" text-anchor="middle" font-size="13.5" font-weight="950" fill="#FFFDF6" font-family="Nunito,sans-serif">K</text>', 'bayrak');
  }
  function kilit(acik = false) {
    const g = id('kl');
    return svg('-22 -28 44 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + (acik ? '#FFF0A0' : '#F4CA60') + '"/><stop offset="1" stop-color="' + (acik ? '#E6A825' : '#BD8420') + '"/></linearGradient></defs>' +
      '<path d="' + (acik ? 'M-10-2V-13A10 10 0 0 1 10-13V-22' : 'M-10-2V-13A10 10 0 0 1 10-13V-2') + '" fill="none" stroke="' + (acik ? '#A8B8C0' : '#78848C') + '" stroke-width="5.2" stroke-linecap="round"/>' +
      '<rect x="-15.5" y="-4" width="31" height="27" rx="6" fill="url(#' + g + ')" ' + ciz(2.2) + '/>' +
      '<circle cy="6.5" r="3.6" fill="' + OUT + '"/><path d="M0 9V16" ' + ciz(3.2) + '/>', 'kilit' + (acik ? ' acik' : ''));
  }

  /* ---------- Paralar ve Ölçme ---------- */
  // Crisp, authentic Turkish Lira coins & banknotes with warm storybook #4A3222 outlines and large legible numerals.
  function para(kurus) {
    const yazi = kurus < 100 ? String(kurus) : String(kurus / 100);
    if (kurus <= 100) {
      const cfg = {
        5:   { r: 17.5, dis: '#DF9B60', dis2: '#B56E34', ic: '#F0BC88', unit: 'Kr', fs: 13.5 },
        10:  { r: 18.5, dis: '#F5DA7B', dis2: '#C99C32', ic: '#FBE89E', unit: 'Kr', fs: 13 },
        25:  { r: 19.5, dis: '#E5ECF2', dis2: '#B2BFC9', ic: '#F3F7FA', unit: 'Kr', fs: 13 },
        50:  { r: 21,   dis: '#E3EAF0', dis2: '#AEB9C4', ic: '#F3CF68', unit: 'Kr', fs: 13.5 },
        100: { r: 22.5, dis: '#F4CE5C', dis2: '#C59022', ic: '#EDF2F6', unit: 'LİRA', fs: 15 }
      }[kurus] || { r: 20, dis: '#F0CA6C', dis2: '#C99738', ic: '#F8E39A', unit: 'Kr', fs: 13 };
      const g = id('mc');
      return svg('-25 -25 50 50',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + cfg.dis + '"/><stop offset="1" stop-color="' + cfg.dis2 + '"/></linearGradient></defs>' +
        '<circle cx="1.2" cy="1.8" r="' + cfg.r + '" fill="#3B2414" opacity=".16"/>' +
        '<circle r="' + cfg.r + '" fill="url(#' + g + ')" ' + ciz(2) + '/>' +
        '<circle r="' + (cfg.r - 4.2) + '" fill="' + cfg.ic + '" stroke="#4A3222" stroke-width="1" stroke-opacity=".45"/>' +
        '<path d="M' + (-cfg.r * .62).toFixed(1) + ' ' + (-cfg.r * .44).toFixed(1) + 'A' + (cfg.r * .78).toFixed(1) + ' ' + (cfg.r * .78).toFixed(1) + ' 0 0 1 ' + (cfg.r * .48).toFixed(1) + ' ' + (-cfg.r * .58).toFixed(1) + '" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>' +
        '<text y="3" text-anchor="middle" font-size="' + cfg.fs + '" font-weight="950" fill="#3B2414" font-family="Nunito,sans-serif">' + yazi + '</text>' +
        '<text y="12.5" text-anchor="middle" font-size="' + (kurus === 100 ? 6.4 : 7.5) + '" font-weight="900" fill="#5A3C22" font-family="Nunito,sans-serif">' + cfg.unit + '</text>', 'para madeni');
    }
    const pal = {
      500:   ['#DCC6F0', '#A882CA', '#5A3A7A', '#FAF4FE'],
      1000:  ['#FABFBF', '#DF7474', '#8A2525', '#FFF2F2'],
      2000:  ['#B4E6BE', '#62B374', '#1D5E2E', '#F0FBF2'],
      5000:  ['#FFD9A8', '#EA9B44', '#8A460B', '#FFF6EA'],
      10000: ['#AEDBF9', '#569EDA', '#164D7D', '#EFF8FF'],
      20000: ['#F9C0D8', '#D874A0', '#7D224C', '#FFF2F8']
    }[kurus] || ['#DCEDC8', '#A5C988', '#335920', '#F4FAE9'];
    const g = id('bn');
    return svg('0 0 108 56',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>' +
      '<rect x="2.5" y="3" width="104" height="51" rx="6.5" fill="#3B2414" opacity=".16"/>' +
      '<rect x="1.5" y="1.5" width="105" height="51" rx="6.5" fill="url(#' + g + ')" ' + ciz(2.1) + '/>' +
      '<rect x="5.8" y="5.8" width="96.4" height="42.4" rx="3.5" fill="none" stroke="' + pal[3] + '" stroke-width="1.6" opacity=".88"/>' +
      '<rect x="5.8" y="5.8" width="96.4" height="42.4" rx="3.5" fill="none" stroke="' + pal[2] + '" stroke-width=".75" stroke-dasharray="3 2" opacity=".35"/>' +
      '<path d="M12 8.5H52" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".5"/>' +
      '<circle cx="79" cy="27" r="15.5" fill="' + pal[3] + '" opacity=".68"/>' +
      '<circle cx="79" cy="27" r="12" fill="none" stroke="' + pal[2] + '" stroke-width="1" stroke-dasharray="2.5 2" opacity=".48"/>' +
      '<text x="79" y="33" text-anchor="middle" font-size="18" font-weight="950" fill="' + pal[2] + '" opacity=".85" font-family="Nunito,sans-serif">₺</text>' +
      '<text x="97" y="16" text-anchor="end" font-size="9.5" font-weight="950" fill="' + pal[2] + '" opacity=".78" font-family="Nunito,sans-serif">' + yazi + '</text>' +
      '<text x="12" y="32" font-size="' + (yazi.length >= 3 ? 21 : 24) + '" font-weight="950" fill="#2B1C12" font-family="Nunito,sans-serif">' + yazi + '</text>' +
      '<text x="12" y="43.5" font-size="7.2" font-weight="900" fill="' + pal[2] + '" letter-spacing=".4" font-family="Nunito,sans-serif">TÜRK LİRASI</text>', 'para kagit');
  }

  // Vintage brass-and-walnut bazaar cash till (storybook 2D art).
  function kasa() {
    const g = id('ks'), w = id('kw');
    return svg('-60 -52 120 100',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE082"/><stop offset=".55" stop-color="#E6B244"/><stop offset="1" stop-color="#B88122"/></linearGradient>' +
      '<linearGradient id="' + w + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A66A36"/><stop offset="1" stop-color="#78461E"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="0" cy="41" rx="52" ry="7" fill="#3B2414" opacity=".2"/>' +
      '<rect x="-48" y="10" width="96" height="28" rx="5.5" fill="url(#' + w + ')" ' + ciz(2.5) + '/>' +
      '<rect x="-40" y="16" width="80" height="16" rx="3.5" fill="#683B18" ' + ciz(1.8) + '/>' +
      '<circle cx="0" cy="24" r="4.2" fill="#F8D264" ' + ciz(1.6) + '/>' +
      '<path d="M-42 10L-34-26H34L42 10Z" fill="url(#' + g + ')" ' + ciz(2.5) + '/>' +
      '<path d="M-28-21H18" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
      '<rect x="-28" y="-45" width="56" height="19" rx="4.5" fill="#FFFDF6" ' + ciz(2.3) + '/>' +
      '<text x="0" y="-31.5" text-anchor="middle" font-size="11.5" font-weight="950" fill="#176D6B" font-family="Nunito,sans-serif">KASA · ₺</text>' +
      '<g fill="#FFF8E1" ' + ciz(1.5) + '>' +
      '<circle cx="-18" cy="-12" r="5"/><circle cx="-6" cy="-12" r="5"/><circle cx="6" cy="-12" r="5"/><circle cx="18" cy="-12" r="5"/>' +
      '<circle cx="-12" cy="0" r="5"/><circle cx="0" cy="0" r="5"/><circle cx="12" cy="0" r="5"/></g>', 'kasa');
  }

  // Sculpted cast-iron/brass market weights with color-coded collars, warm #4A3222 outlines & high-contrast labels.
  function agirlik(gram) {
    const cfg = {
      100:  { w: 18, h: 20, c1: '#95ACB9', c2: '#566A78', band: '#4DB6AC', fs: 10.5 },
      250:  { w: 21, h: 23, c1: '#869FAE', c2: '#4B5F6E', band: '#289693', fs: 11 },
      500:  { w: 24, h: 26, c1: '#748C9E', c2: '#3F5160', band: '#42A5F5', fs: 11.5 },
      1000: { w: 27, h: 29, c1: '#627686', c2: '#32414D', band: '#F4B942', fs: 13 },
      2000: { w: 30, h: 31, c1: '#536473', c2: '#27333D', band: '#F0933C', fs: 13 }
    }[gram] || { w: 24, h: 26, c1: '#748C9E', c2: '#3F5160', band: '#F4B942', fs: 11.5 };
    const yazi = gram >= 1000 ? (gram / 1000) + ' kg' : gram + ' g';
    const g = id('ag');
    const topY = -cfg.h + 14;
    return svg('-36 -38 72 58',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + cfg.c1 + '"/><stop offset=".35" stop-color="' + cfg.c1 + '"/><stop offset="1" stop-color="' + cfg.c2 + '"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="17.5" rx="' + (cfg.w + 2) + '" ry="3.2" fill="#3B2414" opacity=".18"/>' +
      '<path d="M-9 ' + (topY + 2) + 'A9 8 0 0 1 9 ' + (topY + 2) + '" fill="none" stroke="' + OUT + '" stroke-width="6.4" stroke-linecap="round"/>' +
      '<path d="M-9 ' + (topY + 2) + 'A9 8 0 0 1 9 ' + (topY + 2) + '" fill="none" stroke="#9EB2C0" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M-' + (cfg.w - 4) + ' ' + topY + 'H' + (cfg.w - 4) + 'L' + (cfg.w + 3) + ' 16H-' + (cfg.w + 3) + 'Z" fill="url(#' + g + ')" ' + ciz(2.3) + '/>' +
      '<rect x="-' + (cfg.w - 3) + '" y="' + (topY + 3) + '" width="' + ((cfg.w - 3) * 2) + '" height="4.8" rx="2" fill="' + cfg.band + '" stroke="' + OUT + '" stroke-width="1"/>' +
      '<path d="M-' + (cfg.w - 7) + ' ' + (topY + 10) + 'L-' + (cfg.w - 3.5) + ' 13" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>' +
      '<text y="' + (topY + cfg.h * .7).toFixed(1) + '" text-anchor="middle" font-size="' + cfg.fs + '" font-weight="950" fill="#FFFFFF" font-family="Nunito,sans-serif">' + yazi + '</text>', 'agirlik');
  }

  function meyve(tur) {
    const g = id('mv');
    if (tur === 'karpuz') return svg('-36 -28 72 56',
      '<defs><radialGradient id="' + g + '" cx=".35" cy=".3"><stop offset="0" stop-color="#66C26A"/><stop offset=".6" stop-color="#2F9359"/><stop offset="1" stop-color="#1A5C35"/></radialGradient></defs>' +
      '<ellipse cx="0" cy="22" rx="24" ry="4" fill="#3B2414" opacity=".16"/>' +
      '<ellipse rx="31" ry="22" fill="url(#' + g + ')" ' + ciz(2.5) + '/>' +
      '<path d="M-24-8C-10-15 10-15 24-8M-28 4C-10-1 10-1 28 4M-22 14C-8 10 8 10 22 14" stroke="#A6E4A8" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M-18-13Q-8-18 4-16" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/>', 'meyve');
    if (tur === 'portakal') return svg('-22 -24 44 46',
      '<defs><radialGradient id="' + g + '" cx=".35" cy=".3"><stop offset="0" stop-color="#FFD180"/><stop offset=".6" stop-color="#F69630"/><stop offset="1" stop-color="#D46610"/></radialGradient></defs>' +
      '<circle cy="2" r="17.5" fill="url(#' + g + ')" ' + ciz(2.2) + '/><ellipse cx="-6.5" cy="-4.5" rx="4.5" ry="3.2" fill="#FFF3D0" opacity=".72" transform="rotate(-24 -6.5 -4.5)"/>' +
      '<path d="M0-15L4-21" ' + ciz(2.6, '#6E4222') + '/><path d="M3-18C10-22 15-19 15-15C10-14 6-14 3-18Z" fill="#46B05A" ' + ciz(1.5) + '/>', 'meyve');
    return svg('-22 -24 44 46',
      '<defs><radialGradient id="' + g + '" cx=".35" cy=".3"><stop offset="0" stop-color="#FF7F73"/><stop offset=".6" stop-color="#E5433B"/><stop offset="1" stop-color="#A81F1B"/></radialGradient></defs>' +
      '<path d="M0-10C-8-17-18-10-17 2C-16 14-8 20 0 16C8 20 16 14 17 2C18-10 8-17 0-10Z" fill="url(#' + g + ')" ' + ciz(2.2) + '/>' +
      '<ellipse cx="-7" cy="-3" rx="3.4" ry="5.2" fill="#FFC2BC" opacity=".72" transform="rotate(-18 -7 -3)"/>' +
      '<path d="M0-10C0-14 2-19 4-21" ' + ciz(2.6, '#6E4222') + '/>' +
      '<path d="M2-16C9-21 15-18 15-14C10-13 5-13 2-16Z" fill="#46B05A" ' + ciz(1.5) + '/>', 'meyve');
  }

  // A neat wicker basket holding 1 kg of crisp red apples (warm #4A3222 storybook style).
  function elmaSepeti() {
    const g = id('es');
    const a = (cx, cy, r = 9.5) =>
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#E84A3E" ' + ciz(1.7) + '/>' +
      '<circle cx="' + (cx - r * .32).toFixed(1) + '" cy="' + (cy - r * .3).toFixed(1) + '" r="' + (r * .26).toFixed(1) + '" fill="#FFB8B2" opacity=".8"/>';
    return svg('-32 -30 64 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ECC078"/><stop offset="1" stop-color="#B87E36"/></linearGradient></defs>' +
      a(-11, -13, 9) + a(11, -13, 9) + a(0, -17, 9.5) + a(-16, -4, 8.5) + a(16, -4, 8.5) + a(-5, -5, 9) + a(6, -5, 9) +
      '<path d="M0-26L3-30" ' + ciz(2.4, '#2F9359') + '/>' +
      '<path d="M-26-4H26L21 20H-21Z" fill="url(#' + g + ')" ' + ciz(2.3) + '/>' +
      '<path d="M-24 4H24M-22 12H22M-12-4L-10 20M0-4V20M12-4L10 20" stroke="#7A4C1E" stroke-width="1.5" opacity=".6"/>' +
      '<rect x="-28" y="-7" width="56" height="6.5" rx="3.2" fill="#F4CE8A" ' + ciz(2.1) + '/>' +
      '<path d="M-21-4.8H18" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>', 'meyve sepet');
  }

  // Crisp glossy glass lemonade pitcher with warm storybook outlines & floating lemon slice.
  function surahi() {
    const g = id('sr'), l = id('srl');
    return svg('-44 -44 88 88',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DDF4FC"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C2E6F5"/></linearGradient>' +
      '<linearGradient id="' + l + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF078"/><stop offset="1" stop-color="#F5C02E"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="0" cy="38" rx="20" ry="4" fill="#3B2414" opacity=".16"/>' +
      '<path d="M18-20C35-20 37 9 18 15" fill="none" stroke="' + OUT + '" stroke-width="7.5" stroke-linecap="round"/>' +
      '<path d="M18-20C35-20 37 9 18 15" fill="none" stroke="#B6E1F2" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M-28-26L-18-28H16C20-28 22-22 20-12L17 30C17 34 12 36 0 36C-12 36-17 34-17 30L-20-14Z" fill="url(#' + g + ')" ' + ciz(2.6) + '/>' +
      '<path d="M-16.5 0H16.5L14.8 28C14.8 31 10 33 0 33C-10 33-14.8 31-14.8 28Z" fill="url(#' + l + ')" opacity=".95"/>' +
      '<ellipse cx="0" cy="0" rx="16.2" ry="3.5" fill="#FFF8B8" stroke="#E2B228" stroke-width="1"/>' +
      '<circle cx="-4" cy="15" r="7.5" fill="#F4C22C" ' + ciz(1.6) + '/><circle cx="-4" cy="15" r="5.2" fill="#FFF9C4"/>' +
      '<path d="M-4 10V20M-9 15H1M-7.5 11.5L-.5 18.5M-.5 11.5L-7.5 18.5" stroke="#F4C22C" stroke-width="1.1"/>' +
      '<path d="M-12-18L-11 22" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" opacity=".78"/>', 'surahi');
  }

  // Cheerful storybook sliced yellow lemon wheel (replaces 🍋 emoji inside the lemonade beaker).
  function limonDilim() {
    const g = id('ld');
    let dilimler = '';
    for (let i = 0; i < 6; i++) {
      const a1 = (i * 60 + 8) * Math.PI / 180, a2 = ((i + 1) * 60 - 8) * Math.PI / 180;
      const r = 13.5;
      dilimler += '<path d="M0 0L' + (Math.cos(a1) * r).toFixed(1) + ' ' + (Math.sin(a1) * r).toFixed(1) +
        'A' + r + ' ' + r + ' 0 0 1 ' + (Math.cos(a2) * r).toFixed(1) + ' ' + (Math.sin(a2) * r).toFixed(1) + 'Z" fill="#FFE052" stroke="#E5A91C" stroke-width=".9"/>';
    }
    return svg('-24 -24 48 48',
      '<defs><radialGradient id="' + g + '" cx=".38" cy=".34"><stop offset="0" stop-color="#FFF59D"/><stop offset=".7" stop-color="#FFD43B"/><stop offset="1" stop-color="#E8A918"/></radialGradient></defs>' +
      '<circle r="20.5" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<circle r="16.5" fill="#FFFDE8" stroke="#E8B828" stroke-width="1.2"/>' +
      dilimler +
      '<circle r="2.6" fill="#FFFDE8"/>' +
      '<path d="M-11-11A15 15 0 0 1 7-14" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>', 'limon-dilim');
  }

  // Red-handled storybook tailor scissors with shining silver blades (replaces ✂).
  function makas() {
    const b = id('mkb'), h = id('mkh');
    return svg('0 0 56 56',
      '<defs>' +
      '<linearGradient id="' + b + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7FAFC"/><stop offset=".55" stop-color="#C8D6DF"/><stop offset="1" stop-color="#8FA3B0"/></linearGradient>' +
      '<linearGradient id="' + h + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F47B64"/><stop offset="1" stop-color="#D44636"/></linearGradient>' +
      '</defs>' +
      '<path d="M26 27L49 9C51 12 49 18 42 23L29 31Z" fill="url(#' + b + ')" ' + ciz(2.2) + '/>' +
      '<path d="M26 29L49 47C51 44 49 38 42 33L29 25Z" fill="url(#' + b + ')" ' + ciz(2.2) + '/>' +
      '<path d="M33 21L45 12" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M27 28L19 20" ' + ciz(4.2) + '/><path d="M27 28L19 36" ' + ciz(4.2) + '/>' +
      '<circle cx="13" cy="17" r="8.5" fill="none" stroke="' + OUT + '" stroke-width="6.5"/>' +
      '<circle cx="13" cy="17" r="8.5" fill="none" stroke="url(#' + h + ')" stroke-width="3.6"/>' +
      '<circle cx="13" cy="39" r="8.5" fill="none" stroke="' + OUT + '" stroke-width="6.5"/>' +
      '<circle cx="13" cy="39" r="8.5" fill="none" stroke="url(#' + h + ')" stroke-width="3.6"/>' +
      '<circle cx="28" cy="28" r="3.6" fill="#F4B942" ' + ciz(1.8) + '/>', 'makas-svg');
  }

  // Woven honey-wicker bazaar shopping basket (replaces 🛒).
  function sepetAlisveris() {
    const g = id('sa');
    return svg('0 0 60 56',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C97D"/><stop offset="1" stop-color="#C4883E"/></linearGradient></defs>' +
      '<ellipse cx="30" cy="50" rx="22" ry="3.6" fill="#3B2414" opacity=".16"/>' +
      '<path d="M16 24C16 7 44 7 44 24" fill="none" stroke="' + OUT + '" stroke-width="6.2" stroke-linecap="round"/>' +
      '<path d="M16 24C16 7 44 7 44 24" fill="none" stroke="#E5B263" stroke-width="2.8" stroke-linecap="round"/>' +
      '<circle cx="22" cy="22" r="6.2" fill="#E85242" ' + ciz(1.7) + '/><circle cx="20" cy="20" r="1.8" fill="#FFB8B0"/>' +
      '<circle cx="33" cy="21" r="6.4" fill="#6EC258" ' + ciz(1.7) + '/><circle cx="40" cy="23" r="5.2" fill="#F4B942" ' + ciz(1.6) + '/>' +
      '<path d="M7 25H53L47 48H13Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M10 33H50M12 41H48M21 25L23 48M30 25V48M39 25L37 48" stroke="#7A4B1E" stroke-width="1.6" opacity=".62"/>' +
      '<rect x="5" y="21.5" width="50" height="6.8" rx="3.4" fill="#F7D794" ' + ciz(2.2) + '/>' +
      '<path d="M12 24H42" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>', 'sepet-alisveris');
  }

  // Scalloped cream paper price receipt / ticket (replaces 🧾).
  function fis() {
    const g = id('fs');
    return svg('0 0 48 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#F5E8C8"/></linearGradient></defs>' +
      '<path d="M9 5L14 9L19 5L24 9L29 5L34 9L39 5V49L34 45L29 49L24 45L19 49L14 45L9 49Z" fill="url(#' + g + ')" ' + ciz(2.3) + '/>' +
      '<path d="M15 17H33M15 24H29M15 31H33" stroke="#B59660" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="31" cy="37" r="5.5" fill="#F4B942" ' + ciz(1.4) + '/>' +
      '<text x="31" y="40" text-anchor="middle" font-size="8.5" font-weight="950" fill="#4A3222" font-family="Nunito,sans-serif">₺</text>', 'fis-svg');
  }

  // Glossy refreshing droplet (replaces 💧).
  function damla() {
    const g = id('dm');
    return svg('0 0 40 48',
      '<defs><radialGradient id="' + g + '" cx=".38" cy=".42"><stop offset="0" stop-color="#B8F0FF"/><stop offset=".55" stop-color="#45BFE8"/><stop offset="1" stop-color="#1E82B8"/></radialGradient></defs>' +
      '<path d="M20 4C20 4 6 20 6 30A14 14 0 0 0 34 30C34 20 20 4 20 4Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M13 28C13 23 16 18 18.5 14.5" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity=".82"/>' +
      '<circle cx="14.5" cy="34" r="2" fill="#FFFFFF" opacity=".75"/>', 'damla-svg');
  }

  // Mini brass market balance scale icon (replaces ⚖️).
  function teraziIkon() {
    const g = id('ti');
    return svg('0 0 56 54',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE696"/><stop offset="1" stop-color="#C99224"/></linearGradient></defs>' +
      '<path d="M14 46H42L39 41H17Z" fill="#9A602E" ' + ciz(2) + '/>' +
      '<rect x="25.5" y="13" width="5" height="28" rx="2" fill="url(#' + g + ')" ' + ciz(1.9) + '/>' +
      '<path d="M10 15H46" ' + ciz(3.4) + '/><path d="M10 15H46" stroke="#F4C54C" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M13 15L8 29M13 15L18 29M43 15L38 29M43 15L48 29" ' + ciz(1.6) + '/>' +
      '<path d="M5 29H21Q19 36 13 36Q7 36 5 29Z" fill="url(#' + g + ')" ' + ciz(2) + '/>' +
      '<path d="M35 29H51Q49 36 43 36Q37 36 35 29Z" fill="url(#' + g + ')" ' + ciz(2) + '/>' +
      '<circle cx="28" cy="14.5" r="4" fill="#F8D264" ' + ciz(1.8) + '/>', 'terazi-ikon-svg');
  }

  // Things to measure (Hangi Birim?) with warm #4A3222 storybook outlines & glossy highlights.
  function esya(tur) {
    const e = {
      kalem: '<g transform="rotate(-35)"><rect x="-26" y="-5.5" width="44" height="11" rx="1.8" fill="#FFD148" ' + ciz(2.2) + '/><path d="M-22-1.8H14" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".55"/><path d="M18-5.5L29 0L18 5.5Z" fill="#FFE0B2" ' + ciz(2.2) + '/><path d="M25-1.8L29 0L25 1.8Z" fill="' + OUT + '"/><rect x="-31" y="-5.5" width="6.5" height="11" rx="1.8" fill="#F28A8A" ' + ciz(2.2) + '/></g>',
      cuval: '<path d="M-20-21C-25-9-26 16-20 24H20C26 16 25-9 20-21C10-25-10-25-20-21Z" fill="#F2E0BA" ' + ciz(2.4) + '/><path d="M-13-26L0-19L13-26" ' + ciz(3, '#8C5A2C') + ' fill="none"/><path d="M-14-14Q-16 0-14 14" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".45"/><text y="7" text-anchor="middle" font-size="12" font-weight="950" fill="#6E4A24" font-family="Nunito,sans-serif">UN</text>',
      bardak: '<path d="M-13-19H13L9.5 21H-9.5Z" fill="#E6F7FF" ' + ciz(2.4) + '/><path d="M-11-3H11L9 19H-9Z" fill="#52C4F5" opacity=".82"/><ellipse cx="0" cy="-3" rx="10.5" ry="2.2" fill="#BCE8FC"/><path d="M-7-14L-5.5 14" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>',
      kova: '<path d="M-20-12H20L15 22H-15Z" fill="#5CB2EC" ' + ciz(2.4) + '/><path d="M-20-12C-20-31 20-31 20-12" fill="none" ' + ciz(3.2, '#5D6C76') + '/><ellipse cx="0" cy="-12" rx="19.5" ry="4" fill="#9BD8FA" ' + ciz(2.1) + '/><path d="M-11-3L-9 16" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>',
      sise: '<path d="M-6-26H6V-16C14-12 15-6 15 0V22H-15V0C-15-6-14-12-6-16Z" fill="#FFFDF8" ' + ciz(2.4) + '/><rect x="-7" y="-30" width="14" height="6.5" rx="2.2" fill="#2A8BE0" ' + ciz(1.8) + '/><rect x="-14" y="1" width="28" height="11.5" fill="#96D0FA"/><path d="M-9-6V18" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><text y="9.5" text-anchor="middle" font-size="7.5" font-weight="950" fill="#154D7A" font-family="Nunito,sans-serif">SÜT</text>',
      tabela: '<rect x="-3.5" y="-4" width="7" height="30" rx="1.5" fill="#9C6E44" ' + ciz(2) + '/><path d="M-27-26H19L29-16L19-6H-27Z" fill="#FFD95E" ' + ciz(2.4) + '/><path d="M-22-22H14" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".55"/><text x="-2" y="-12.5" text-anchor="middle" font-size="9" font-weight="950" fill="#3B2414" font-family="Nunito,sans-serif">KÖY 3 km</text>',
      kumas: '<rect x="-24" y="-11" width="40" height="23" rx="10" fill="#8C66CC" ' + ciz(2.4) + '/><path d="M16-11C30-11 30 12 16 12" fill="#A682DE" ' + ciz(2.4) + '/><path d="M-20-3H14M-20 5H14" stroke="#DFD4F5" stroke-width="2" stroke-linecap="round"/>',
      kasik: '<g transform="rotate(-30)"><ellipse cx="-14" rx="11" ry="7.5" fill="#DCE5EA" ' + ciz(2.2) + '/><ellipse cx="-14" rx="6" ry="3.5" fill="#EF5850" opacity=".88"/><rect x="-3" y="-2.4" width="31" height="4.8" rx="2.4" fill="#DCE5EA" ' + ciz(1.9) + '/></g>',
      hali: '<rect x="-26" y="-16" width="52" height="32" rx="3" fill="#D43F36" ' + ciz(2.4) + '/><rect x="-20" y="-10" width="40" height="20" fill="none" stroke="#FFD95E" stroke-width="2.2"/><path d="M0-7L9 0L0 7L-9 0Z" fill="#176D6B" stroke="#FFD95E" stroke-width="1.3"/>'
    }[tur] || '';
    if (tur === 'elma' || tur === 'karpuz') return meyve(tur);
    return svg('-34 -34 68 68', e, 'esya');
  }

  // Sculpted Ottoman limestone Sadaka Taşı with warm storybook #4A3222 outlines & glinting coins.
  function sadakaTasi() {
    const g = id('st');
    return svg('-36 -66 72 120',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ECE3CE"/><stop offset=".45" stop-color="#F8F1E1"/><stop offset="1" stop-color="#C8BC9F"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="47" rx="28" ry="6" fill="#3B2414" opacity=".2"/>' +
      '<rect x="-22" y="34" width="44" height="12" rx="3.5" fill="#D4C7AE" ' + ciz(2.3) + '/>' +
      '<rect x="-17" y="-42" width="34" height="78" rx="3.5" fill="url(#' + g + ')" ' + ciz(2.3) + '/>' +
      '<path d="M-11-36V28" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>' +
      '<path d="M-22-42H22L17-53H-17Z" fill="#E3D7BF" ' + ciz(2.3) + '/>' +
      '<ellipse cx="0" cy="-53" rx="11.5" ry="3.5" fill="#635746"/>' +
      '<path d="M-17 24H17M-17-30H17" stroke="#A6987E" stroke-width="2"/>' +
      '<path d="M0-14L9-4L0 6L-9-4Z" fill="none" stroke="#9C8D74" stroke-width="1.8"/>' +
      '<circle cx="0" cy="-4" r="3" fill="#B5A68C"/>' +
      '<circle cx="-4.5" cy="-55" r="3.6" fill="#F4CE5C" ' + ciz(1.3) + '/>' +
      '<circle cx="4.2" cy="-54" r="3.2" fill="#E5ECF2" ' + ciz(1.3) + '/>' +
      '<circle cx="0" cy="-57" r="2.8" fill="#FFE68C" ' + ciz(1.2) + '/>', 'sadaka-tasi');
  }

  /* ---------- Takvim (Rasathane, Gün/Ay Treni, Takvim Yaprağı) ---------- */
  // Ottoman Istanbul Observatory (Takiyüddin): turquoise-indigo dome, arched stone windows, brass telescope & twinkling stars.
  function rasathane() {
    const d = id('rd'), w = id('rw'), t = id('rt'), gl = id('rgl');
    const yildizMin = (cx, cy, s) =>
      '<path d="M' + cx + ' ' + (cy - s) + 'Q' + (cx + s * .2) + ' ' + (cy - s * .2) + ' ' + (cx + s) + ' ' + cy +
      'Q' + (cx + s * .2) + ' ' + (cy + s * .2) + ' ' + cx + ' ' + (cy + s) +
      'Q' + (cx - s * .2) + ' ' + (cy + s * .2) + ' ' + (cx - s) + ' ' + cy +
      'Q' + (cx - s * .2) + ' ' + (cy - s * .2) + ' ' + cx + ' ' + (cy - s) + 'Z" fill="#FFE882"/>';
    return svg('0 -10 140 120',
      '<defs>' +
      '<linearGradient id="' + d + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5AC6D4"/><stop offset=".55" stop-color="#227989"/><stop offset="1" stop-color="#194B63"/></linearGradient>' +
      '<linearGradient id="' + w + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9E8"/><stop offset="1" stop-color="#EBD3A3"/></linearGradient>' +
      '<linearGradient id="' + t + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset=".55" stop-color="#E5AE3C"/><stop offset="1" stop-color="#9E6A18"/></linearGradient>' +
      '<radialGradient id="' + gl + '"><stop offset="0" stop-color="#FFF4B0" stop-opacity=".75"/><stop offset="1" stop-color="#F4B942" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<ellipse cx="68" cy="102" rx="56" ry="5.5" fill="#1C1428" opacity=".2"/>' +
      // Twinkling night sky accents around dome
      '<g class="rasathane-yildiz">' +
      '<circle cx="116" cy="10" r="14" fill="url(#' + gl + ')"/>' +
      yildizMin(116, 10, 6.2) + yildizMin(22, 12, 4.6) + yildizMin(96, -2, 3.8) + yildizMin(128, 30, 3.6) +
      hilal(15, 29, 6.2, '#FFE07A') +
      '</g>' +
      // Side observation turret
      '<rect x="94" y="42" width="24" height="58" rx="3" fill="url(#' + w + ')" ' + ciz(2.2) + '/>' +
      '<path d="M92 43Q106 28 120 43Z" fill="url(#' + d + ')" ' + ciz(2) + '/>' +
      '<path d="M101 70V58A5 5 0 0 1 111 58V70Z" fill="#FFE082" ' + ciz(1.6) + '/>' +
      // Brass telescope extending from dome slit
      '<g transform="translate(80 28) rotate(-32)">' +
      '<rect x="-6" y="-5.5" width="38" height="11" rx="3" fill="url(#' + t + ')" ' + ciz(2.1) + '/>' +
      '<rect x="28" y="-7.2" width="9" height="14.4" rx="2.5" fill="#F4C244" ' + ciz(2.1) + '/>' +
      '<ellipse cx="37" cy="0" rx="2.2" ry="6.2" fill="#B8F0FF" ' + ciz(1.4) + '/>' +
      '<path d="M2-2.2H24" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>' +
      '</g>' +
      // Main observatory ribbed dome
      '<path d="M24 54A38 36 0 0 1 100 54Z" fill="url(#' + d + ')" ' + ciz(2.5) + '/>' +
      '<path d="M36 33A26 24 0 0 1 60 22" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M62 18V54M44 23Q42 38 42 54M80 23Q82 38 82 54" stroke="#164957" stroke-width="1.4" fill="none" opacity=".45"/>' +
      '<rect x="60.2" y="10" width="3.6" height="9" fill="#D49B2A"/>' + hilal(62.5, 6.5, 4.2, '#F4C14A') +
      // Stone observatory base & arched doorway/windows
      '<rect x="18" y="52" width="88" height="48" rx="4" fill="url(#' + w + ')" ' + ciz(2.5) + '/>' +
      '<path d="M18 54H106" stroke="#E07655" stroke-width="4"/>' +
      '<path d="M19 68H105M19 84H105" stroke="#D1B886" stroke-width="1.2" opacity=".6"/>' +
      '<path d="M51 100V74Q62 60 73 74V100Z" fill="#7D4A24" ' + ciz(2) + '/>' +
      '<path d="M62 66V100" stroke="#4A3222" stroke-width="1.5"/>' +
      '<circle cx="58.5" cy="86" r="1.4" fill="#F4C14A"/><circle cx="65.5" cy="86" r="1.4" fill="#F4C14A"/>' +
      '<path d="M29 84V71A7 7 0 0 1 43 71V84Z" fill="#FFE68C" ' + ciz(1.8) + '/>' +
      '<path d="M81 84V71A7 7 0 0 1 95 71V84Z" fill="#FFE68C" ' + ciz(1.8) + '/>' +
      '<path d="M10 101H128" ' + ciz(3) + '/>', 'rasathane');
  }

  // Cheerful storybook steam locomotive facing left so day/month wagons trail cleanly left-to-right.
  function trenLokomotif() {
    const g = id('tl'), k = id('tlk'), p = id('tlp');
    return svg('0 0 110 78',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58C4CE"/><stop offset=".6" stop-color="#228F94"/><stop offset="1" stop-color="#156468"/></linearGradient>' +
      '<linearGradient id="' + k + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F27A5E"/><stop offset="1" stop-color="#C9422F"/></linearGradient>' +
      '<linearGradient id="' + p + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset="1" stop-color="#D99B24"/></linearGradient>' +
      '</defs>' +
      // Soft steam puffs
      '<g class="duman" fill="#FFFFFF" opacity=".88" ' + ciz(1.6, '#88A6B2') + '>' +
      '<circle cx="29" cy="14" r="6.5"/><circle cx="40" cy="9" r="8"/><circle cx="53" cy="8" r="5.5"/></g>' +
      // Coupling hook on right
      '<rect x="96" y="54" width="12" height="6" rx="2.5" fill="#5D4838" ' + ciz(1.8) + '/>' +
      // Ground shadow
      '<ellipse cx="55" cy="72" rx="44" ry="4" fill="#2A1C12" opacity=".18"/>' +
      // Chimney
      '<path d="M22 36L20 20H34L32 36Z" fill="url(#' + k + ')" ' + ciz(2.2) + '/>' +
      '<rect x="18" y="17" width="18" height="5" rx="2.5" fill="url(#' + p + ')" ' + ciz(1.8) + '/>' +
      // Boiler
      '<rect x="16" y="34" width="46" height="25" rx="8" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M22 39H56" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>' +
      '<rect x="38" y="34" width="5" height="25" fill="url(#' + p + ')" stroke="' + OUT + '" stroke-width="1.3"/>' +
      '<ellipse cx="47" cy="34" rx="7" ry="4.5" fill="url(#' + p + ')" ' + ciz(1.9) + '/>' +
      // Headlamp & cowcatcher
      '<circle cx="14" cy="43" r="5.2" fill="#FFF39E" ' + ciz(1.9) + '/>' +
      '<path d="M16 56L5 64H19Z" fill="url(#' + k + ')" ' + ciz(2.1) + '/>' +
      // Cab
      '<rect x="57" y="21" width="38" height="38" rx="5" fill="url(#' + k + ')" ' + ciz(2.4) + '/>' +
      '<path d="M53 21H99Q98 15 92 15H60Q54 15 53 21Z" fill="url(#' + p + ')" ' + ciz(2.2) + '/>' +
      '<rect x="65" y="28" width="22" height="15" rx="3.5" fill="#FFF7D6" ' + ciz(2) + '/>' +
      '<path d="M68 31H80" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
      // Chassis bar
      '<rect x="14" y="56" width="84" height="7" rx="3" fill="#4A3222"/>' +
      // Wheels
      '<circle cx="30" cy="63" r="10.5" fill="url(#' + k + ')" ' + ciz(2.3) + '/>' +
      '<circle cx="30" cy="63" r="4.8" fill="url(#' + p + ')" ' + ciz(1.5) + '/>' +
      '<circle cx="56" cy="63" r="10.5" fill="url(#' + k + ')" ' + ciz(2.3) + '/>' +
      '<circle cx="56" cy="63" r="4.8" fill="url(#' + p + ')" ' + ciz(1.5) + '/>' +
      '<circle cx="82" cy="62" r="11.5" fill="url(#' + k + ')" ' + ciz(2.3) + '/>' +
      '<circle cx="82" cy="62" r="5.2" fill="url(#' + p + ')" ' + ciz(1.5) + '/>' +
      '<path d="M30 63H82" stroke="#FFE696" stroke-width="3" stroke-linecap="round"/>', 'tren-lokomotif');
  }

  // Cute labeled storybook train wagon with round wheels ('krem' | 'altin' | 'turkuaz' | 'mercan' | 'bos').
  function trenVagon(etiket, renk = 'krem', vurgulu = false) {
    const g = id('tv');
    const pal = {
      krem:    { c1: '#FFFDF5', c2: '#F2E0B8', cati: '#E8B84E', yazi: '#3B2A1E', serit: '#D8B978', kesik: false },
      altin:   { c1: '#FFF3B0', c2: '#F2BE3E', cati: '#D6821E', yazi: '#4A2906', serit: '#C78A1C', kesik: false },
      turkuaz: { c1: '#6AD0D8', c2: '#238F94', cati: '#176D6B', yazi: '#FFFDF6', serit: '#155C5A', kesik: false },
      mercan:  { c1: '#F79D84', c2: '#DC5B42', cati: '#B53B27', yazi: '#FFFDF6', serit: '#9C3120', kesik: false },
      bos:     { c1: '#FFFDF6', c2: '#F5ECDA', cati: '#DFC798', yazi: '#9E7434', serit: '#C9AF80', kesik: true }
    }[renk] || { c1: '#FFFDF5', c2: '#F2E0B8', cati: '#E8B84E', yazi: '#3B2A1E', serit: '#D8B978', kesik: false };
    const txt = String(etiket ?? '');
    const fs = txt.length <= 4 ? 19 : txt.length <= 6 ? 16 : txt.length <= 8 ? 13.8 : 12.2;
    const escTxt = txt.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
    return svg('0 0 116 78',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal.c1 + '"/><stop offset="1" stop-color="' + pal.c2 + '"/></linearGradient></defs>' +
      (vurgulu ? '<rect x="5" y="13" width="106" height="51" rx="12" fill="none" stroke="#FFE066" stroke-width="5" opacity=".88"/>' : '') +
      '<ellipse cx="58" cy="72" rx="45" ry="3.8" fill="#2A1C12" opacity=".16"/>' +
      // Left & right couplings
      '<rect x="1" y="51" width="11" height="5.5" rx="2.2" fill="#5D4838" ' + ciz(1.6) + '/>' +
      '<rect x="104" y="51" width="11" height="5.5" rx="2.2" fill="#5D4838" ' + ciz(1.6) + '/>' +
      // Roof
      '<path d="M9 21Q10 13 18 13H98Q106 13 107 21Z" fill="' + pal.cati + '" ' + ciz(2.2) + '/>' +
      // Wagon body
      '<rect x="10" y="20" width="96" height="39" rx="7.5" fill="url(#' + g + ')" ' +
      (pal.kesik ? 'stroke="#9E7434" stroke-width="2.6" stroke-dasharray="6 4"' : ciz(2.4)) + '/>' +
      '<path d="M17 25H99" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>' +
      '<path d="M11 53H105" stroke="' + pal.serit + '" stroke-width="3.2" opacity=".6"/>' +
      // Wheels
      '<circle cx="31" cy="63" r="9.5" fill="#5B4232" ' + ciz(2.2) + '/><circle cx="31" cy="63" r="4.2" fill="#F4C14A" ' + ciz(1.4) + '/>' +
      '<circle cx="85" cy="63" r="9.5" fill="#5B4232" ' + ciz(2.2) + '/><circle cx="85" cy="63" r="4.2" fill="#F4C14A" ' + ciz(1.4) + '/>' +
      // Label
      '<text x="58" y="44" text-anchor="middle" font-size="' + fs + '" font-weight="950" fill="' + pal.yazi + '" font-family="Nunito,sans-serif">' + escTxt + '</text>' +
      (vurgulu ? '<path d="M98 4L100 9L105 11L100 13L98 18L96 13L91 11L96 9Z" fill="#FFE066" ' + ciz(1.3) + '/>' : ''),
      'tren-vagon renk-' + renk + (vurgulu ? ' vurgulu' : ''));
  }

  // Adorable wall tear-off calendar leaf with top spiral rings & coral-red header band.
  function takvimYaprak(gun, ay, altYazi = '') {
    const g = id('ty'), r = id('tyr');
    const escTxt = s => String(s ?? '').replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
    const gStr = String(gun ?? '');
    const aStr = String(ay ?? '').toLocaleUpperCase('tr-TR');
    const altStr = String(altYazi ?? '');
    const gFs = gStr.length <= 2 ? 35 : gStr.length <= 5 ? 22 : gStr.length <= 7 ? 17 : 14;
    const gY = altStr ? (gStr.length <= 2 ? 75 : 71) : (gStr.length <= 2 ? 82 : 77);
    const aFs = aStr.length <= 7 ? 12.5 : 10.5;
    return svg('0 0 100 116',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#F6E9CB"/></linearGradient>' +
      '<linearGradient id="' + r + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EE6B55"/><stop offset="1" stop-color="#C93D2B"/></linearGradient>' +
      '</defs>' +
      '<rect x="9" y="15" width="84" height="96" rx="11" fill="#3B2414" opacity=".18"/>' +
      // Paper sheet
      '<path d="M16 12H84A9 9 0 0 1 93 21V94L78 109H16A9 9 0 0 1 7 100V21A9 9 0 0 1 16 12Z" fill="url(#' + g + ')" ' + ciz(2.5) + '/>' +
      // Curled corner fold
      '<path d="M78 109V97A3 3 0 0 1 81 94H93Z" fill="#E6D2A4" ' + ciz(2) + '/>' +
      // Coral header band
      '<path d="M16 12H84A9 9 0 0 1 93 21V39H7V21A9 9 0 0 1 16 12Z" fill="url(#' + r + ')" ' + ciz(2.5) + '/>' +
      '<path d="M15 17H45" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".4"/>' +
      // Top spiral rings
      '<g>' +
      [25, 50, 75].map(x =>
        '<circle cx="' + x + '" cy="21" r="3.4" fill="#4A3222"/>' +
        '<path d="M' + (x - 2.5) + ' 20V7A3 3 0 0 1 ' + (x + 2.5) + ' 7V20" fill="none" stroke="' + OUT + '" stroke-width="5.2" stroke-linecap="round"/>' +
        '<path d="M' + (x - 2.5) + ' 20V7A3 3 0 0 1 ' + (x + 2.5) + ' 7V20" fill="none" stroke="#F6D57A" stroke-width="2.4" stroke-linecap="round"/>'
      ).join('') +
      '</g>' +
      // Header month text
      '<text x="50" y="34" text-anchor="middle" font-size="' + aFs + '" font-weight="950" fill="#FFFDF6" letter-spacing=".5" font-family="Nunito,sans-serif">' + escTxt(aStr) + '</text>' +
      // Big day text
      '<text x="50" y="' + gY + '" text-anchor="middle" font-size="' + gFs + '" font-weight="950" fill="#3B2A1E" font-family="Nunito,sans-serif">' + escTxt(gStr) + '</text>' +
      // Optional subtitle badge
      (altStr
        ? '<rect x="16" y="85" width="60" height="16" rx="8" fill="#E3F4F2" stroke="#289693" stroke-width="1.3"/>' +
          '<text x="46" y="96.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#176D6B" font-family="Nunito,sans-serif">' + escTxt(altStr) + '</text>'
        : ''), 'takvim-yaprak');
  }

  /* ---------- Mevsimler (Büyük Çınar, Yıl Çarkı, Yapraklar, Kıyafetler ve Çanta) ---------- */
  // Iconic storybook Great Plane Tree (Büyük Çınar) transforming smoothly across all 4 seasons.
  function cinarAgaci(mevsim = 'ilkbahar') {
    const m = ['ilkbahar', 'yaz', 'sonbahar', 'kis'].includes(mevsim) ? mevsim : 'ilkbahar';
    const gGov = id('cgv'), gZem = id('czm'), gTa1 = id('ct1'), gTa2 = id('ct2'), gHal = id('chl');
    const cicek = (x, y, s = 1, renk = '#FFB3C6') =>
      '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-4.2" r="3.4" fill="' + renk + '" ' + ciz(1.2) + '/>' +
      '<circle cx="4" cy="-1.2" r="3.4" fill="' + renk + '" ' + ciz(1.2) + '/>' +
      '<circle cx="2.5" cy="3.6" r="3.4" fill="' + renk + '" ' + ciz(1.2) + '/>' +
      '<circle cx="-2.5" cy="3.6" r="3.4" fill="' + renk + '" ' + ciz(1.2) + '/>' +
      '<circle cx="-4" cy="-1.2" r="3.4" fill="' + renk + '" ' + ciz(1.2) + '/>' +
      '<circle r="2.6" fill="#FFE066" ' + ciz(1) + '/></g>';
    const karTanesi = (x, y, s = 1) =>
      '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round">' +
      '<path d="M0-6V6M-5.2-3L5.2 3M-5.2 3L5.2-3"/><circle r="1.6" fill="#B8E4FA" stroke="none"/></g>';
    const minikYaprak = (x, y, rot, renk) =>
      '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
      '<path d="M0-7C4.5-4 6 2 0 7C-6 2-4.5-4 0-7Z" fill="' + renk + '" ' + ciz(1.3) + '/>' +
      '<path d="M0-5V6" stroke="#4A3222" stroke-width="1" opacity=".55"/></g>';

    const zeminRenk = {
      ilkbahar: ['#9CE070', '#5EB84C'],
      yaz:      ['#78CC58', '#3F9640'],
      sonbahar: ['#E7B96A', '#BA7B3A'],
      kis:      ['#FFFFFF', '#CFE8F8']
    }[m];

    // Warm gnarled plane-tree trunk & roots
    const govde =
      '<path d="M74 148C78 134 78 112 76 92L60 72L68 68L82 82L85 60L96 60L98 83L114 66L121 71L104 93C102 114 103 134 111 148Q92 153 74 148Z" fill="url(#' + gGov + ')" ' + ciz(2.6) + '/>' +
      '<path d="M84 144C86 126 86 106 85 90M95 144C95 124 96 108 98 94" fill="none" stroke="#5A3316" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>' +
      '<path d="M89 116Q92 112 94 118Q91 124 89 116Z" fill="#5A3316" opacity=".55"/>';

    let atmosfer = '', tac = '', onDetay = '';

    if (m === 'ilkbahar') {
      atmosfer =
        '<circle cx="152" cy="26" r="24" fill="url(#' + gHal + ')"/>' +
        '<circle cx="152" cy="26" r="13" fill="#FFE066" ' + ciz(2) + '/>' +
        '<path d="M146 21Q150 17 155 18" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
      tac =
        '<defs>' +
        '<radialGradient id="' + gTa1 + '" cx=".38" cy=".32"><stop offset="0" stop-color="#A8F080"/><stop offset=".6" stop-color="#5EC962"/><stop offset="1" stop-color="#359449"/></radialGradient>' +
        '<radialGradient id="' + gTa2 + '" cx=".38" cy=".32"><stop offset="0" stop-color="#C8F79B"/><stop offset="1" stop-color="#5CC462"/></radialGradient>' +
        '<radialGradient id="' + gHal + '"><stop offset="0" stop-color="#FFF5B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE066" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<g ' + ciz(2.5) + '>' +
        '<circle cx="52" cy="74" r="29" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="128" cy="74" r="29" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="66" cy="48" r="30" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="114" cy="48" r="30" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="90" cy="38" r="31" fill="url(#' + gTa2 + ')"/>' +
        '<circle cx="90" cy="68" r="31" fill="url(#' + gTa2 + ')"/>' +
        '</g>' +
        '<path d="M68 24Q82 14 102 18M40 60Q45 48 56 46" fill="none" stroke="#E8FFD4" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>' +
        cicek(60, 52, .95, '#FFACC7') + cicek(112, 46, .9, '#FFFDF6') + cicek(88, 30, 1, '#FFACC7') +
        cicek(126, 74, .85, '#FFFDF6') + cicek(52, 78, .85, '#FFD1E0') + cicek(94, 68, .9, '#FFFDF6');
      // Cute butterfly & meadow daisies
      onDetay =
        '<g transform="translate(27 42) rotate(-14)">' +
        '<ellipse cx="-5" cy="-3" rx="6" ry="4.5" fill="#FF9E6D" ' + ciz(1.5) + '/>' +
        '<ellipse cx="5" cy="-3" rx="6" ry="4.5" fill="#FF9E6D" ' + ciz(1.5) + '/>' +
        '<ellipse cx="-4" cy="3.5" rx="4.2" ry="3.2" fill="#FFE066" ' + ciz(1.4) + '/>' +
        '<ellipse cx="4" cy="3.5" rx="4.2" ry="3.2" fill="#FFE066" ' + ciz(1.4) + '/>' +
        '<rect x="-1.5" y="-5" width="3" height="10" rx="1.5" fill="#4A3222"/></g>' +
        cicek(38, 148, .65, '#FFFDF6') + cicek(144, 150, .65, '#FFACC7') + cicek(122, 154, .55, '#FFE066');
    } else if (m === 'yaz') {
      atmosfer =
        '<circle cx="150" cy="24" r="30" fill="url(#' + gHal + ')"/>' +
        '<g stroke="#F6A832" stroke-width="2.6" stroke-linecap="round">' +
        '<path d="M150 4V8M150 40V44M130 24H134M166 24H170M136 10L139 13M161 35L164 38M164 10L161 13M139 35L136 38"/></g>' +
        '<circle cx="150" cy="24" r="14.5" fill="#FFD449" ' + ciz(2.2) + '/>' +
        '<path d="M143 18Q148 14 154 15" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>';
      tac =
        '<defs>' +
        '<radialGradient id="' + gTa1 + '" cx=".38" cy=".32"><stop offset="0" stop-color="#6CD46A"/><stop offset=".6" stop-color="#2FA352"/><stop offset="1" stop-color="#196E38"/></radialGradient>' +
        '<radialGradient id="' + gTa2 + '" cx=".38" cy=".32"><stop offset="0" stop-color="#8CE67C"/><stop offset=".65" stop-color="#3DB85E"/><stop offset="1" stop-color="#228044"/></radialGradient>' +
        '<radialGradient id="' + gHal + '"><stop offset="0" stop-color="#FFF4A6" stop-opacity=".95"/><stop offset="1" stop-color="#FFD449" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<g ' + ciz(2.6) + '>' +
        '<circle cx="48" cy="74" r="32" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="132" cy="74" r="32" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="64" cy="46" r="33" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="116" cy="46" r="33" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="90" cy="36" r="34" fill="url(#' + gTa2 + ')"/>' +
        '<circle cx="90" cy="68" r="34" fill="url(#' + gTa2 + ')"/>' +
        '</g>' +
        '<path d="M64 20Q84 10 106 16M36 58Q44 46 58 44M110 52Q124 46 134 54" fill="none" stroke="#C6F7B0" stroke-width="3.6" stroke-linecap="round" opacity=".7"/>';
      onDetay =
        '<g fill="#E94E3D" ' + ciz(1.4) + '><circle cx="66" cy="64" r="4.2"/><circle cx="116" cy="66" r="4.2"/><circle cx="92" cy="46" r="4.2"/><circle cx="128" cy="84" r="3.8"/></g>' +
        '<g fill="#FFFFFF" opacity=".65"><circle cx="64.8" cy="62.6" r="1.2"/><circle cx="114.8" cy="64.6" r="1.2"/><circle cx="90.8" cy="44.6" r="1.2"/></g>';
    } else if (m === 'sonbahar') {
      atmosfer =
        '<g transform="translate(144 26)">' +
        '<path d="M-20 8Q-22-4-10-4Q-5-14 7-10Q18-12 20-1Q26 0 24 8Z" fill="#DCE6EE" ' + ciz(2) + '/>' +
        '<g fill="#5BA8D8" stroke="#3678A6" stroke-width="1">' +
        '<path d="M-10 14Q-13 20-10 22Q-7 20-10 14Z"/><path d="M2 16Q-1 22 2 24Q5 22 2 16Z"/><path d="M13 13Q10 19 13 21Q16 19 13 13Z"/></g></g>';
      tac =
        '<defs>' +
        '<radialGradient id="' + gTa1 + '" cx=".38" cy=".32"><stop offset="0" stop-color="#FFCA58"/><stop offset=".6" stop-color="#EB7E28"/><stop offset="1" stop-color="#C04322"/></radialGradient>' +
        '<radialGradient id="' + gTa2 + '" cx=".38" cy=".32"><stop offset="0" stop-color="#FFE07A"/><stop offset=".6" stop-color="#F29432"/><stop offset="1" stop-color="#CE5226"/></radialGradient>' +
        '</defs>' +
        '<g ' + ciz(2.5) + '>' +
        '<circle cx="52" cy="74" r="28" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="126" cy="74" r="27" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="67" cy="48" r="29" fill="url(#' + gTa2 + ')"/>' +
        '<circle cx="114" cy="50" r="28" fill="url(#' + gTa1 + ')"/>' +
        '<circle cx="90" cy="39" r="30" fill="url(#' + gTa2 + ')"/>' +
        '<circle cx="90" cy="68" r="29" fill="url(#' + gTa2 + ')"/>' +
        '</g>' +
        '<path d="M68 24Q84 15 102 20M42 60Q48 48 60 46" fill="none" stroke="#FFF2B8" stroke-width="3" stroke-linecap="round" opacity=".75"/>';
      // Drifting & fallen amber/crimson leaves
      onDetay =
        minikYaprak(24, 96, -28, '#F29432') + minikYaprak(40, 122, 35, '#D84B2A') +
        minikYaprak(148, 102, 24, '#FFB83E') + minikYaprak(134, 130, -40, '#E87628') +
        minikYaprak(48, 150, 75, '#D84B2A') + minikYaprak(130, 152, -70, '#F5B53B') + minikYaprak(66, 156, 62, '#EB7E28');
    } else {
      // Kış: bare winter branches with fluffy snow pillows & snowflakes
      atmosfer =
        '<defs><radialGradient id="' + gHal + '"><stop offset="0" stop-color="#D8F0FF" stop-opacity=".85"/><stop offset="1" stop-color="#9CD0F2" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="90" cy="66" r="74" fill="url(#' + gHal + ')"/>';
      tac =
        '<g fill="none" ' + ciz(7, '#7A4A24') + '>' +
        '<path d="M88 86C74 72 56 64 42 50"/><path d="M62 66C54 54 50 42 54 28"/>' +
        '<path d="M90 82C90 62 86 44 90 22"/><path d="M88 48C78 38 72 30 68 20"/><path d="M90 46C100 36 108 30 112 20"/>' +
        '<path d="M93 86C108 72 126 64 140 50"/><path d="M118 66C126 54 130 42 126 28"/>' +
        '</g>' +
        '<g fill="none" ' + ciz(2.2) + '>' +
        '<path d="M88 86C74 72 56 64 42 50"/><path d="M62 66C54 54 50 42 54 28"/>' +
        '<path d="M90 82C90 62 86 44 90 22"/><path d="M88 48C78 38 72 30 68 20"/><path d="M90 46C100 36 108 30 112 20"/>' +
        '<path d="M93 86C108 72 126 64 140 50"/><path d="M118 66C126 54 130 42 126 28"/>' +
        '</g>' +
        // Soft snow pillows resting on the bare branches
        '<g fill="#FFFFFF" stroke="#5B88A8" stroke-width="2.1" stroke-linejoin="round">' +
        '<path d="M36 52C38 41 56 40 60 52C64 56 58 63 48 61C39 61 35 57 36 52Z"/>' +
        '<path d="M50 32C53 20 73 20 76 32C78 38 70 43 62 41C53 41 48 37 50 32Z"/>' +
        '<path d="M78 24C82 12 102 12 106 24C109 30 100 35 92 34C82 35 76 30 78 24Z"/>' +
        '<path d="M108 32C111 20 131 20 134 32C136 38 128 43 120 41C111 41 106 37 108 32Z"/>' +
        '<path d="M122 52C125 41 143 40 146 52C149 57 143 62 134 61C124 61 120 57 122 52Z"/>' +
        '</g>';
      onDetay =
        karTanesi(24, 34, 1.1) + karTanesi(154, 32, 1.05) + karTanesi(30, 100, .9) +
        karTanesi(150, 96, .95) + karTanesi(138, 126, .8) + karTanesi(44, 124, .8);
    }

    return svg('0 0 180 170',
      '<defs>' +
      '<linearGradient id="' + gGov + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8B5327"/><stop offset=".45" stop-color="#BC7C42"/><stop offset="1" stop-color="#6E3E1B"/></linearGradient>' +
      '<linearGradient id="' + gZem + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + zeminRenk[0] + '"/><stop offset="1" stop-color="' + zeminRenk[1] + '"/></linearGradient>' +
      '</defs>' +
      atmosfer +
      // Ground hill & trunk shadow
      '<ellipse cx="90" cy="152" rx="74" ry="15" fill="url(#' + gZem + ')" ' + ciz(2.4) + '/>' +
      '<ellipse cx="92" cy="148" rx="28" ry="5.5" fill="#3B2414" opacity=".18"/>' +
      govde + tac + onDetay,
      'cinar-agaci mevsim-' + m);
  }

  // Circular 4-season Year Wheel (Yıl Çarkı): clockwise İlkbahar -> Yaz -> Sonbahar -> Kış with golden arrows.
  function mevsimCarki(aktif = '') {
    const gRim = id('mcr'), gIlk = id('mci'), gYaz = id('mcy'), gSon = id('mcs'), gKis = id('mck');
    const sec = (m) => aktif && aktif !== m ? ' opacity=".46"' : '';
    const vurgu = (m) => aktif === m ? ' stroke="#FFE066" stroke-width="5"' : '';
    const ok = (deg) =>
      '<g transform="rotate(' + deg + ')">' +
      '<path d="M-8-64.5H5L2-68.5L11-62.5L2-56.5L5-60.5H-8Z" fill="#FFE066" ' + ciz(1.4) + '/>' +
      '</g>';
    return svg('-78 -78 156 156',
      '<defs>' +
      '<linearGradient id="' + gRim + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE79A"/><stop offset=".5" stop-color="#E4AC38"/><stop offset="1" stop-color="#A67018"/></linearGradient>' +
      '<linearGradient id="' + gIlk + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4F5A8"/><stop offset="1" stop-color="#69C46B"/></linearGradient>' +
      '<linearGradient id="' + gYaz + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF29C"/><stop offset="1" stop-color="#F2B232"/></linearGradient>' +
      '<linearGradient id="' + gSon + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFCA7A"/><stop offset="1" stop-color="#DF6328"/></linearGradient>' +
      '<linearGradient id="' + gKis + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BCE8FC"/><stop offset="1" stop-color="#3E76B0"/></linearGradient>' +
      '</defs>' +
      '<circle cx="2" cy="4" r="71" fill="#3B2414" opacity=".18"/>' +
      '<circle r="71" fill="url(#' + gRim + ')" ' + ciz(2.6) + '/>' +
      '<circle r="60" fill="#FFFDF6" ' + ciz(2) + '/>' +
      // Top-Left: İlkbahar (180..270 deg -> (-60,0) to (0,-60))
      '<g class="cark-dilim dilim-ilkbahar"' + sec('ilkbahar') + '>' +
      '<path d="M0 0L-58 0A58 58 0 0 1 0-58Z" fill="url(#' + gIlk + ')" ' + ciz(2.2) + '/>' +
      (aktif === 'ilkbahar' ? '<path d="M0 0L-58 0A58 58 0 0 1 0-58Z" fill="none"' + vurgu('ilkbahar') + '/>' : '') +
      '<circle cx="-27" cy="-37" r="4.8" fill="#FFACC7" ' + ciz(1.3) + '/><circle cx="-27" cy="-37" r="1.9" fill="#FFE066"/>' +
      '<text x="-31" y="-17" text-anchor="middle" font-size="8.4" font-weight="950" fill="#1F4D26" font-family="Nunito,sans-serif">İlkbahar</text>' +
      '</g>' +
      // Top-Right: Yaz (270..360 deg -> (0,-60) to (60,0))
      '<g class="cark-dilim dilim-yaz"' + sec('yaz') + '>' +
      '<path d="M0 0L0-58A58 58 0 0 1 58 0Z" fill="url(#' + gYaz + ')" ' + ciz(2.2) + '/>' +
      (aktif === 'yaz' ? '<path d="M0 0L0-58A58 58 0 0 1 58 0Z" fill="none"' + vurgu('yaz') + '/>' : '') +
      '<circle cx="27" cy="-37" r="5.5" fill="#FFF6B8" ' + ciz(1.4) + '/>' +
      '<text x="30" y="-17" text-anchor="middle" font-size="10" font-weight="950" fill="#5C3206" font-family="Nunito,sans-serif">Yaz</text>' +
      '</g>' +
      // Bottom-Right: Sonbahar (0..90 deg -> (60,0) to (0,60))
      '<g class="cark-dilim dilim-sonbahar"' + sec('sonbahar') + '>' +
      '<path d="M0 0L58 0A58 58 0 0 1 0 58Z" fill="url(#' + gSon + ')" ' + ciz(2.2) + '/>' +
      (aktif === 'sonbahar' ? '<path d="M0 0L58 0A58 58 0 0 1 0 58Z" fill="none"' + vurgu('sonbahar') + '/>' : '') +
      '<path d="M25 32C28.8 34 29.6 39.5 25 43C20.4 39.5 21.2 34 25 32Z" fill="#FFF0A8" ' + ciz(1.3) + '/>' +
      '<text x="31" y="23" text-anchor="middle" font-size="8.2" font-weight="950" fill="#4A1A06" font-family="Nunito,sans-serif">Sonbahar</text>' +
      '</g>' +
      // Bottom-Left: Kış (90..180 deg -> (0,60) to (-60,0))
      '<g class="cark-dilim dilim-kis"' + sec('kis') + '>' +
      '<path d="M0 0L0 58A58 58 0 0 1-58 0Z" fill="url(#' + gKis + ')" ' + ciz(2.2) + '/>' +
      (aktif === 'kis' ? '<path d="M0 0L0 58A58 58 0 0 1-58 0Z" fill="none"' + vurgu('kis') + '/>' : '') +
      '<g transform="translate(-26 39)" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round"><path d="M0-4.6V4.6M-4-2.3L4 2.3M-4 2.3L4-2.3"/></g>' +
      '<text x="-30" y="23" text-anchor="middle" font-size="10" font-weight="950" fill="#FFFFFF" font-family="Nunito,sans-serif">Kış</text>' +
      '</g>' +
      // Clockwise golden transition arrows on the rim
      ok(0) + ok(90) + ok(180) + ok(270) +
      // Center medallion
      '<circle r="13.5" fill="#FFFDF6" ' + ciz(2) + '/>' +
      '<circle r="11" fill="#FFF3C4" stroke="#D89A28" stroke-width="1.1"/>' +
      '<text y="-1" text-anchor="middle" font-size="6.8" font-weight="950" fill="#6E4412" font-family="Nunito,sans-serif">1 YIL</text>' +
      '<text y="6.2" text-anchor="middle" font-size="4.6" font-weight="900" fill="#176D6B" font-family="Nunito,sans-serif">4 Mevsim</text>',
      'mevsim-carki' + (aktif ? ' aktif-' + aktif : ''));
  }

  // Season-themed illustrated leaf / snow crystal badge (plus 'belirsiz' neutral parchment leaf for sorting games).
  function yaprak(mevsim = 'sonbahar', yazi = '') {
    const g = id('yp');
    const txt = String(yazi ?? '');
    const escTxt = txt.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
    const fs = txt.length <= 5 ? 16.5 : txt.length <= 7 ? 14.5 : 12.8;

    if (mevsim === 'kis') {
      return svg('0 0 124 80',
        '<defs><radialGradient id="' + g + '" cx=".4" cy=".35"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#C8EBFC"/><stop offset="1" stop-color="#6CB4E0"/></radialGradient></defs>' +
        '<ellipse cx="63" cy="73" rx="34" ry="4" fill="#2A4660" opacity=".18"/>' +
        '<path d="M62 6L77 18L98 14L94 34L114 40L94 46L98 66L77 62L62 74L47 62L26 66L30 46L10 40L30 34L26 14L47 18Z" fill="url(#' + g + ')" ' + ciz(2.3, '#3B6A94') + '/>' +
        '<path d="M62 12V68M22 40H102M34 22L90 58M34 58L90 22" stroke="#FFFFFF" stroke-width="2" opacity=".7"/>' +
        (txt ? '<rect x="18" y="27" width="88" height="26" rx="13" fill="#FFFDF8ee" stroke="#3B6A94" stroke-width="1.8"/>' +
          '<text x="62" y="45" text-anchor="middle" font-size="' + fs + '" font-weight="950" fill="#1C476E" font-family="Nunito,sans-serif">' + escTxt + '</text>' : ''),
        'mevsim-yaprak mevsim-kis');
    }

    if (mevsim === 'sonbahar') {
      return svg('0 0 124 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD468"/><stop offset=".55" stop-color="#F08A2E"/><stop offset="1" stop-color="#C84624"/></linearGradient></defs>' +
        '<ellipse cx="62" cy="73" rx="36" ry="4" fill="#3B2414" opacity=".18"/>' +
        '<path d="M12 40C20 26 30 22 36 16C46 22 54 10 64 10C74 10 82 22 92 16C98 24 108 28 114 40C106 52 96 56 88 64C78 58 70 68 62 68C52 68 44 58 34 64C26 56 18 50 12 40Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M4 41Q10 40 16 40" fill="none" ' + ciz(2.8, '#6E3E1B') + '/>' +
        '<path d="M22 40H104" stroke="#FFF2C2" stroke-width="1.6" opacity=".45"/>' +
        (txt ? '<rect x="20" y="27" width="84" height="26" rx="13" fill="#FFFDF6ee" stroke="#9E4218" stroke-width="1.8"/>' +
          '<text x="62" y="45" text-anchor="middle" font-size="' + fs + '" font-weight="950" fill="#6E280A" font-family="Nunito,sans-serif">' + escTxt + '</text>' : ''),
        'mevsim-yaprak mevsim-sonbahar');
    }

    if (mevsim === 'yaz') {
      return svg('0 0 124 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8EE874"/><stop offset=".55" stop-color="#3FB85C"/><stop offset="1" stop-color="#1E7D3F"/></linearGradient></defs>' +
        '<ellipse cx="62" cy="72" rx="36" ry="4" fill="#1C4624" opacity=".18"/>' +
        '<path d="M6 44Q12 42 18 41" fill="none" ' + ciz(2.8, '#6E4620') + '/>' +
        '<path d="M16 41C28 14 74 8 114 38C82 68 34 68 16 41Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M24 40Q62 36 102 38" fill="none" stroke="#D8FFBE" stroke-width="2" stroke-linecap="round" opacity=".65"/>' +
        '<circle cx="98" cy="22" r="5.5" fill="#FFE066" ' + ciz(1.4) + '/>' +
        (txt ? '<rect x="20" y="26" width="84" height="26" rx="13" fill="#FFFDF6ee" stroke="#1E7D3F" stroke-width="1.8"/>' +
          '<text x="62" y="44" text-anchor="middle" font-size="' + fs + '" font-weight="950" fill="#16522A" font-family="Nunito,sans-serif">' + escTxt + '</text>' : ''),
        'mevsim-yaprak mevsim-yaz');
    }

    if (mevsim === 'belirsiz') {
      // Neutral warm golden-cream breeze leaf for sorting games (does not leak season color!).
      return svg('0 0 124 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF9DF"/><stop offset=".6" stop-color="#F6DC92"/><stop offset="1" stop-color="#DDA94B"/></linearGradient></defs>' +
        '<ellipse cx="62" cy="72" rx="36" ry="4" fill="#3B2414" opacity=".18"/>' +
        '<path d="M6 44Q12 42 18 41" fill="none" ' + ciz(2.8, '#7A4F24') + '/>' +
        '<path d="M16 41C28 13 76 9 114 38C82 69 32 69 16 41Z" fill="url(#' + g + ')" ' + ciz(2.5) + '/>' +
        '<path d="M26 36Q56 26 90 30" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>' +
        (txt ? '<text x="63" y="45" text-anchor="middle" font-size="' + (fs + 1) + '" font-weight="950" fill="#3B2414" font-family="Nunito,sans-serif">' + escTxt + '</text>' : ''),
        'mevsim-yaprak mevsim-belirsiz');
    }

    // Default: ilkbahar (fresh bright green leaf + pink blossom)
    return svg('0 0 124 80',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C6F594"/><stop offset=".6" stop-color="#6DD06C"/><stop offset="1" stop-color="#3BA454"/></linearGradient></defs>' +
      '<ellipse cx="62" cy="72" rx="36" ry="4" fill="#234C24" opacity=".18"/>' +
      '<path d="M6 44Q12 42 18 41" fill="none" ' + ciz(2.8, '#6E4620') + '/>' +
      '<path d="M16 41C28 14 74 8 114 38C82 68 34 68 16 41Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M24 40Q62 36 102 38" fill="none" stroke="#EEFFD8" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
      '<g transform="translate(26 22)">' +
      '<circle cx="0" cy="-4.5" r="3.6" fill="#FFACC7" ' + ciz(1.3) + '/>' +
      '<circle cx="4.3" cy="-1.2" r="3.6" fill="#FFACC7" ' + ciz(1.3) + '/>' +
      '<circle cx="2.6" cy="3.8" r="3.6" fill="#FFACC7" ' + ciz(1.3) + '/>' +
      '<circle cx="-2.6" cy="3.8" r="3.6" fill="#FFACC7" ' + ciz(1.3) + '/>' +
      '<circle cx="-4.3" cy="-1.2" r="3.6" fill="#FFACC7" ' + ciz(1.3) + '/>' +
      '<circle r="2.7" fill="#FFE066" ' + ciz(1) + '/></g>' +
      (txt ? '<rect x="24" y="26" width="80" height="26" rx="13" fill="#FFFDF6ee" stroke="#3BA454" stroke-width="1.8"/>' +
        '<text x="64" y="44" text-anchor="middle" font-size="' + fs + '" font-weight="950" fill="#1F5B2D" font-family="Nunito,sans-serif">' + escTxt + '</text>' : ''),
      'mevsim-yaprak mevsim-ilkbahar');
  }

  // 9 charming storybook clothing/gear SVGs for Mevsimler Adası.
  function giysi(tur) {
    const g = id('gs'), g2 = id('gs2');
    if (tur === 'sapka') {
      // Woven straw sun hat with turquoise ribbon
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A8"/><stop offset="1" stop-color="#E2AE46"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="64" rx="31" ry="6" fill="#3B2414" opacity=".15"/>' +
        '<ellipse cx="40" cy="54" rx="34" ry="12" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M20 50C20 26 28 18 40 18C52 18 60 26 60 50Q40 56 20 50Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M20.5 44Q40 50 59.5 44L60 50Q40 56 20 50Z" fill="#289693" ' + ciz(1.8) + '/>' +
        '<circle cx="53" cy="46" r="4.5" fill="#FF9EB5" ' + ciz(1.4) + '/><circle cx="53" cy="46" r="1.8" fill="#FFE066"/>' +
        '<path d="M28 28Q34 23 44 23" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>' +
        '<path d="M16 55Q40 61 64 55" fill="none" stroke="#B88224" stroke-width="1.4" stroke-dasharray="4 3" opacity=".6"/>', 'giysi giysi-sapka');
    }
    if (tur === 'tisort') {
      // Breezy coral-sunshine short-sleeve summer t-shirt
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9B71"/><stop offset="1" stop-color="#E65D3B"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="71" rx="22" ry="4" fill="#3B2414" opacity=".15"/>' +
        '<path d="M26 14L10 24L16 38L23 34V66H57V34L64 38L70 24L54 14Q40 24 26 14Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M26 14Q40 24 54 14" fill="none" stroke="#FFF4D6" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="40" cy="42" r="8.5" fill="#FFE066" ' + ciz(1.8) + '/>' +
        '<g stroke="#FFE066" stroke-width="2" stroke-linecap="round"><path d="M40 29V31M40 53V55M27 42H29M51 42H53M31 33L32.5 34.5M47.5 49.5L49 51M49 33L47.5 34.5M32.5 49.5L31 51"/></g>', 'giysi giysi-tisort');
    }
    if (tur === 'yagmurluk') {
      // Sunny-yellow hooded raincoat with pockets & buttons
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE873"/><stop offset="1" stop-color="#E8A81E"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="72" rx="24" ry="4" fill="#3B2414" opacity=".16"/>' +
        '<path d="M28 19C28 8 52 8 52 19C52 24 47 26 40 26C33 26 28 24 28 19Z" fill="#F2B824" ' + ciz(2.3) + '/>' +
        '<path d="M26 22L10 40L18 46L24 38L20 68H60L56 38L62 46L70 40L54 22Q40 28 26 22Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M40 26V68" ' + ciz(2) + '/>' +
        '<g fill="#4A3222"><circle cx="44" cy="34" r="2.2"/><circle cx="44" cy="45" r="2.2"/><circle cx="44" cy="56" r="2.2"/></g>' +
        '<rect x="25" y="50" width="11" height="10" rx="2.5" fill="#F2B824" ' + ciz(1.7) + '/>' +
        '<rect x="46" y="50" width="11" height="10" rx="2.5" fill="#F2B824" ' + ciz(1.7) + '/>' +
        '<path d="M32 14Q40 11 48 14" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".65"/>', 'giysi giysi-yagmurluk');
    }
    if (tur === 'semsiye') {
      // Striped colorful umbrella with curved wooden J-handle
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2725C"/><stop offset="1" stop-color="#D44432"/></linearGradient></defs>' +
        '<path d="M40 12V60A6.5 6.5 0 0 1 27 60" fill="none" ' + ciz(3.6, '#7A4A24') + '/>' +
        '<path d="M40 10V15" ' + ciz(3, '#4A3222') + '/>' +
        '<path d="M10 44A30 28 0 0 1 70 44Q62 39 55 44Q47 39 40 44Q33 39 25 44Q18 39 10 44Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M40 16Q27 28 25 44Q33 39 40 44Q47 39 55 44Q53 28 40 16Z" fill="#FFFDF6" ' + ciz(1.8) + '/>' +
        '<path d="M40 16Q34 28 33 43Q36.5 40.5 40 44Q43.5 40.5 47 43Q46 28 40 16Z" fill="#3AB3B0" ' + ciz(1.8) + '/>' +
        '<path d="M22 25Q28 20 35 19" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>', 'giysi giysi-semsiye');
    }
    if (tur === 'mont') {
      // Cozy puffy teal-navy winter puffer coat with fur hood
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#488FB8"/><stop offset="1" stop-color="#225378"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="72" rx="24" ry="4" fill="#2A3E52" opacity=".18"/>' +
        '<path d="M24 20C24 8 56 8 56 20C56 25 50 27 40 27C30 27 24 25 24 20Z" fill="#FFF4DC" ' + ciz(2.3) + '/>' +
        '<path d="M24 21L8 44L17 50L23 41V68H57V41L63 50L72 44L56 21Q40 29 24 21Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M23 38H57M23 50H57M23 61H57" stroke="#183A56" stroke-width="1.8" opacity=".55"/>' +
        '<path d="M40 26V68" stroke="#FFE082" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M26 23Q33 27 40 27Q47 27 54 23" fill="none" stroke="#FFF4DC" stroke-width="4.5" stroke-linecap="round"/>' +
        '<rect x="27" y="53" width="9" height="8" rx="2" fill="#225378" ' + ciz(1.6) + '/>' +
        '<rect x="44" y="53" width="9" height="8" rx="2" fill="#225378" ' + ciz(1.6) + '/>', 'giysi giysi-mont');
    }
    if (tur === 'atki') {
      // Knitted crimson & cream striped wool scarf with tassels
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EE6652"/><stop offset="1" stop-color="#BD3426"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="72" rx="22" ry="4" fill="#3B2414" opacity=".14"/>' +
        '<rect x="44" y="34" width="16" height="32" rx="4" fill="url(#' + g + ')" ' + ciz(2.3) + '/>' +
        '<path d="M45 45H59M45 55H59" stroke="#FFF2C2" stroke-width="4"/>' +
        '<path d="M47 66V73M52 66V74M57 66V73" ' + ciz(2.2, '#BD3426') + '/>' +
        '<rect x="16" y="18" width="48" height="22" rx="10" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M28 19V39M40 19V39M52 19V39" stroke="#FFF2C2" stroke-width="4"/>' +
        '<path d="M21 23H56" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".4"/>', 'giysi giysi-atki');
    }
    if (tur === 'bere') {
      // Chunky knit beanie with folded cuff & cream pom-pom
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48B8B2"/><stop offset="1" stop-color="#1E7B78"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="68" rx="26" ry="4.5" fill="#3B2414" opacity=".16"/>' +
        '<circle cx="40" cy="17" r="9.5" fill="#FFF8E2" ' + ciz(2.3) + '/>' +
        '<path d="M16 54C16 29 26 21 40 21C54 21 64 29 64 54Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
        '<path d="M18 42Q40 36 62 42" fill="none" stroke="#FFE082" stroke-width="5"/>' +
        '<rect x="12" y="50" width="56" height="15" rx="7" fill="#E86A4A" ' + ciz(2.4) + '/>' +
        '<path d="M22 51V64M31 51V64M40 51V64M49 51V64M58 51V64" stroke="#B54228" stroke-width="2" opacity=".6"/>' +
        '<path d="M24 31Q31 26 39 26" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>', 'giysi giysi-bere');
    }
    if (tur === 'eldiven') {
      // Pair of cozy warm mittens
      const tek = (tx, sx) =>
        '<g transform="translate(' + tx + ' 42) scale(' + sx + ' 1)">' +
        '<path d="M-11 10V-11A11 11 0 0 1 11-11V-2L16-5A4.5 4.5 0 0 1 20 2L11 10Z" fill="url(#' + g + ')" ' + ciz(2.3) + '/>' +
        '<rect x="-13" y="9" width="26" height="9" rx="4" fill="#FFF6DE" ' + ciz(2.1) + '/>' +
        '<path d="M-5-13Q-2-17 3-16" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>';
      return svg('0 0 80 80',
        '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F28268"/><stop offset="1" stop-color="#C94632"/></linearGradient></defs>' +
        '<ellipse cx="40" cy="67" rx="28" ry="4.5" fill="#3B2414" opacity=".15"/>' +
        tek(24, 1) + tek(56, -1), 'giysi giysi-eldiven');
    }
    // Default: 'hirka' (light spring mint cardigan)
    return svg('0 0 80 80',
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94DF9C"/><stop offset="1" stop-color="#48A860"/></linearGradient>' +
      '<linearGradient id="' + g2 + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#F6E8C8"/></linearGradient></defs>' +
      '<ellipse cx="40" cy="71" rx="23" ry="4" fill="#3B2414" opacity=".15"/>' +
      '<path d="M25 14L8 36L16 44L23 36V66H57V36L64 44L72 36L55 14L40 31Z" fill="url(#' + g + ')" ' + ciz(2.4) + '/>' +
      '<path d="M29 15L40 31L51 15Z" fill="url(#' + g2 + ')" ' + ciz(1.8) + '/>' +
      '<path d="M40 31V66" ' + ciz(2) + '/>' +
      '<g fill="#B67638" ' + ciz(1.2) + '><circle cx="44" cy="39" r="2.4"/><circle cx="44" cy="49" r="2.4"/><circle cx="44" cy="59" r="2.4"/></g>' +
      '<rect x="26" y="51" width="10" height="9" rx="2.5" fill="#72CA7E" ' + ciz(1.6) + '/>' +
      '<rect x="46" y="51" width="10" height="9" rx="2.5" fill="#72CA7E" ' + ciz(1.6) + '/>', 'giysi giysi-hirka');
  }

  // Warm turquoise & leather explorer backpack (Kaşifin Çantası).
  function canta() {
    const g = id('cnt'), g2 = id('cnt2'), g3 = id('cnt3');
    return svg('0 0 116 126',
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48B8B4"/><stop offset="1" stop-color="#1E7B79"/></linearGradient>' +
      '<linearGradient id="' + g2 + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DFA05B"/><stop offset="1" stop-color="#A6642A"/></linearGradient>' +
      '<linearGradient id="' + g3 + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE68A"/><stop offset="1" stop-color="#D99824"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="58" cy="117" rx="42" ry="6" fill="#3B2414" opacity=".2"/>' +
      // Top loop handle
      '<path d="M44 26V16A14 12 0 0 1 72 16V26" fill="none" stroke="' + OUT + '" stroke-width="8.5" stroke-linecap="round"/>' +
      '<path d="M44 26V16A14 12 0 0 1 72 16V26" fill="none" stroke="#C8823E" stroke-width="4.2" stroke-linecap="round"/>' +
      // Side pockets
      '<rect x="8" y="64" width="14" height="34" rx="6" fill="#186866" ' + ciz(2.2) + '/>' +
      '<rect x="94" y="64" width="14" height="34" rx="6" fill="#186866" ' + ciz(2.2) + '/>' +
      // Main backpack body
      '<rect x="18" y="24" width="80" height="88" rx="22" fill="url(#' + g + ')" ' + ciz(2.6) + '/>' +
      // Leather base trim
      '<path d="M18 94H98V96A16 16 0 0 1 82 112H34A16 16 0 0 1 18 96Z" fill="url(#' + g2 + ')" ' + ciz(2.4) + '/>' +
      // Front pocket
      '<rect x="28" y="66" width="60" height="34" rx="11" fill="#2A9592" ' + ciz(2.3) + '/>' +
      '<path d="M35 72H81" stroke="#8CE2DF" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>' +
      // Golden star badge on pocket
      '<path d="M58 74L60.4 80.5H67.2L61.8 84.5L63.8 91L58 87L52.2 91L54.2 84.5L48.8 80.5H55.6Z" fill="url(#' + g3 + ')" ' + ciz(1.6) + '/>' +
      // Top flap
      '<path d="M18 42C18 27 30 22 58 22C86 22 98 27 98 42V50C98 58 88 62 58 62C28 62 18 58 18 50Z" fill="#3AAEA9" ' + ciz(2.6) + '/>' +
      '<path d="M30 30Q44 26 68 27" fill="none" stroke="#B6F2EE" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>' +
      // Two leather straps & brass buckles
      '<rect x="33" y="25" width="9" height="44" rx="3.5" fill="url(#' + g2 + ')" ' + ciz(2) + '/>' +
      '<rect x="74" y="25" width="9" height="44" rx="3.5" fill="url(#' + g2 + ')" ' + ciz(2) + '/>' +
      '<rect x="31.5" y="51" width="12" height="10" rx="2.5" fill="url(#' + g3 + ')" ' + ciz(1.8) + '/>' +
      '<rect x="72.5" y="51" width="12" height="10" rx="2.5" fill="url(#' + g3 + ')" ' + ciz(1.8) + '/>',
      'kasif-canta');
  }

  /* ---------- Romen Rakamları (medrese, oyma taşlar, kandiller, ciltler, kadran) ---------- */
  const SERIF = 'font-family="Georgia, \'Times New Roman\', serif"';
  const romenYaz = n => {
    let s = '';
    for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; }
    return s;
  };

  // A storybook Ottoman medrese: turquoise domes, limestone arcade, warm wooden portal door and little library windows.
  // The door's glow (.md-isik) lights up when the drawing's box gets the class "acik".
  function medrese() {
    const tas = id('mt'), kub = id('mk'), kapi = id('mkp'), isik = id('mi');
    const kemer = (x, y, w, h) => 'M' + x + ' ' + (y + h) + 'V' + (y + w * .55) + 'Q' + x + ' ' + y + ' ' + (x + w / 2) + ' ' + (y - w * .18) +
      'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + w * .55) + 'V' + (y + h) + 'Z';
    let revak = '';
    for (const x of [30, 58, 154, 182]) {
      revak += '<path d="' + kemer(x, 104, 22, 46) + '" fill="#6B4A2E" ' + ciz(1.8) + '/>';
      revak += '<path d="' + kemer(x + 3, 108, 16, 40) + '" fill="#8A6440" opacity=".55"/>';
    }
    // little library windows: book spines on a shelf
    let kitap = '';
    const renk = ['#1F8C88', '#E0664F', '#E2A93B', '#7E5AA8', '#3E9A5A', '#1F8C88'];
    for (const [wx, wy] of [[34, 86], [186, 86]]) {
      kitap += '<rect x="' + wx + '" y="' + wy + '" width="20" height="13" rx="2" fill="#5A3A1C" ' + ciz(1.4) + '/>';
      for (let i = 0; i < 5; i++) kitap += '<rect x="' + (wx + 2 + i * 3.4) + '" y="' + (wy + 3 + (i % 2)) + '" width="2.8" height="' + (9 - (i % 2)) + '" fill="' + renk[i] + '"/>';
    }
    return svg('0 0 240 170',
      '<defs>' +
      '<linearGradient id="' + tas + '" x2="0" y2="1"><stop offset="0" stop-color="#FBEBC8"/><stop offset="1" stop-color="#E3C58E"/></linearGradient>' +
      '<linearGradient id="' + kub + '" x1="0" x2="1"><stop offset="0" stop-color="#43C3BA"/><stop offset=".55" stop-color="#2A9C96"/><stop offset="1" stop-color="#17716D"/></linearGradient>' +
      '<linearGradient id="' + kapi + '" x2="0" y2="1"><stop offset="0" stop-color="#B9773C"/><stop offset="1" stop-color="#7B4620"/></linearGradient>' +
      '<radialGradient id="' + isik + '"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFD54F" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<ellipse cx="120" cy="158" rx="112" ry="9" fill="#3B2414" opacity=".2"/>' +
      // side domes and the big central dome with its drum and golden crescent
      '<path d="M32 82Q32 54 52 50Q72 54 72 82Z" fill="url(#' + kub + ')" ' + ciz(2) + '/>' +
      '<path d="M168 82Q168 54 188 50Q208 54 208 82Z" fill="url(#' + kub + ')" ' + ciz(2) + '/>' +
      '<rect x="80" y="62" width="80" height="18" rx="3" fill="url(#' + tas + ')" ' + ciz(2) + '/>' +
      '<path d="M82 64Q82 20 120 15Q158 20 158 64Z" fill="url(#' + kub + ')" ' + ciz(2.4) + '/>' +
      '<path d="M96 54Q98 30 116 24" fill="none" stroke="#B9F1EA" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M120 15V5" ' + ciz(2) + '/>' + hilal(121, 2, 4.5, '#F2C14E') +
      // the stone body with its courses
      '<rect x="18" y="80" width="204" height="76" rx="4" fill="url(#' + tas + ')" ' + ciz(2.4) + '/>' +
      '<path d="M20 96H90M150 96H220M20 118H90M150 118H220M20 140H90M150 140H220" stroke="#C9A56A" stroke-width="1.3" opacity=".55"/>' +
      '<path d="M16 80H224" stroke="#B8894A" stroke-width="4" stroke-linecap="round"/>' +
      revak + kitap +
      // the portal (taçkapı) and its wooden door
      '<rect x="88" y="70" width="64" height="86" rx="3" fill="#F3DDB0" ' + ciz(2.2) + '/>' +
      '<path d="M94 156V104Q94 82 120 74Q146 82 146 104V156Z" fill="#E7C98F" stroke="#B8894A" stroke-width="2"/>' +
      '<ellipse class="md-isik" cx="120" cy="124" rx="38" ry="40" fill="url(#' + isik + ')"/>' +
      '<path d="M102 156V110Q102 92 120 86Q138 92 138 110V156Z" fill="url(#' + kapi + ')" ' + ciz(2.2) + '/>' +
      '<path d="M120 87V156M110 104V154M130 104V154" stroke="#5E3416" stroke-width="1.4" opacity=".6"/>' +
      '<circle cx="114" cy="128" r="2.6" fill="#F4CA60" ' + ciz(1) + '/><circle cx="126" cy="128" r="2.6" fill="#F4CA60" ' + ciz(1) + '/>' +
      '<path d="M98 78H142" stroke="#2A9C96" stroke-width="3" stroke-linecap="round"/>', 'medrese-svg');
  }

  // A carved cream-honey limestone tablet with a Roman numeral. durum: 'normal' | 'vurgu' (gold) | 'bos' (empty slot, ?) |
  // 'yasak' (a forbidden spelling, struck through in red).
  function romenTas(yazi, durum = 'normal') {
    const t = String(yazi ?? ''), g = id('rt');
    const W = Math.max(66, 28 + t.length * 22), H = 78;
    const pal = {
      normal: ['#FFF5DC', '#E6CB94', OUT, '#5A3A1C'],
      vurgu: ['#FFF6C8', '#F2C45A', '#B7791F', '#6B3A08'],
      bos: ['#FFFDF6', '#F4E8CC', '#A07A45', '#A07A45'],
      yasak: ['#FCE6DE', '#F0BFB0', '#8E2B1A', '#8E2B1A']
    }[durum] || ['#FFF5DC', '#E6CB94', OUT, '#5A3A1C'];
    const yaziGoster = durum === 'bos' ? '?' : t;
    const fs = yaziGoster.length > 4 ? 26 : 34;
    return svg('0 0 ' + W + ' ' + H,
      '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>' +
      (durum === 'vurgu' ? '<rect x="1.5" y="1.5" width="' + (W - 3) + '" height="' + (H - 5) + '" rx="14" fill="none" stroke="#FFD54F" stroke-width="5" opacity=".7"/>' : '') +
      (durum === 'bos' ? '' : '<rect x="6" y="8" width="' + (W - 10) + '" height="' + (H - 12) + '" rx="12" fill="#3B2414" opacity=".18"/>') +
      '<rect x="4" y="4" width="' + (W - 10) + '" height="' + (H - 12) + '" rx="12" fill="url(#' + g + ')" stroke="' + pal[2] + '" stroke-width="' + (durum === 'vurgu' ? 3 : 2.4) + '"' +
      (durum === 'bos' ? ' stroke-dasharray="7 6" opacity=".85"' : '') + '/>' +
      (durum === 'bos' ? '' : '<rect x="10" y="10" width="' + (W - 22) + '" height="' + (H - 24) + '" rx="8" fill="none" stroke="' + (durum === 'vurgu' ? '#E0A526' : '#C9A56A') + '" stroke-width="1.4" opacity=".7"/>' +
        '<path d="M14 14H' + (W - 20) + '" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".55"/>') +
      '<text x="' + ((W - 6) / 2 + 1.2) + '" y="' + (H / 2 + 11.2) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" ' + SERIF + ' fill="#FFFFFF" opacity=".7">' + yaziGoster + '</text>' +
      '<text x="' + ((W - 6) / 2) + '" y="' + (H / 2 + 10) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" ' + SERIF + ' fill="' + pal[3] + '" letter-spacing="1">' + yaziGoster + '</text>' +
      (durum === 'yasak' ? '<path d="M12 ' + (H - 14) + 'L' + (W - 16) + ' 10" stroke="#C62828" stroke-width="5" stroke-linecap="round" opacity=".85"/>' : ''),
      'romen-tas ' + durum);
  }

  // A hanging brass and glass Ottoman oil lamp with a little plate for its numeral; yanik: a warm golden flame.
  function kandil(yazi = '', yanik = false) {
    const pr = id('kp'), cam = id('kc'), isik = id('ki');
    const t = String(yazi);
    return svg('0 0 90 156',
      '<defs>' +
      '<linearGradient id="' + pr + '" x1="0" x2="1"><stop offset="0" stop-color="#A8741E"/><stop offset=".5" stop-color="#F4CA60"/><stop offset="1" stop-color="#9A6516"/></linearGradient>' +
      '<linearGradient id="' + cam + '" x2="0" y2="1"><stop offset="0" stop-color="#E4F6F5" stop-opacity=".85"/><stop offset="1" stop-color="#9ED3D0" stop-opacity=".8"/></linearGradient>' +
      '<radialGradient id="' + isik + '"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".95"/><stop offset=".5" stop-color="#FFD54F" stop-opacity=".45"/><stop offset="1" stop-color="#FFB300" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      (yanik ? '<circle cx="45" cy="62" r="44" fill="url(#' + isik + ')"/>' : '') +
      '<path d="M45 0V20" stroke="#8A6A3A" stroke-width="2"/>' +
      '<ellipse cx="45" cy="7" rx="3" ry="4.5" fill="none" stroke="#8A6A3A" stroke-width="1.8"/><ellipse cx="45" cy="15" rx="3" ry="4.5" fill="none" stroke="#8A6A3A" stroke-width="1.8"/>' +
      '<path d="M33 22H57L62 34H28Z" fill="url(#' + pr + ')" ' + ciz(2) + '/>' +
      '<path d="M24 36Q16 74 45 94Q74 74 66 36Z" fill="url(#' + cam + ')" ' + ciz(2.2) + '/>' +
      '<path d="M30 44Q28 66 40 82" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".65"/>' +
      (yanik
        ? '<path d="M45 52Q54 64 49 74Q45 80 41 74Q36 64 45 52Z" fill="#FFB300" ' + ciz(1.4, '#B9530E') + '/>' +
          '<path d="M45 61Q49 68 46.5 73Q45 75 43.5 73Q41.5 68 45 61Z" fill="#FFF3B0"/>'
        : '<path d="M45 66V76" stroke="#5A3A1C" stroke-width="2.4" stroke-linecap="round"/>') +
      '<path d="M37 92H53L49 102H41Z" fill="url(#' + pr + ')" ' + ciz(1.8) + '/>' +
      '<path d="M45 102V108" stroke="#8A6A3A" stroke-width="2"/>' +
      (t ? '<rect x="11" y="108" width="68" height="40" rx="9" fill="' + (yanik ? '#FFF6C8' : '#FFF5DC') + '" stroke="' + (yanik ? '#D99B26' : OUT) + '" stroke-width="2.4"/>' +
        '<text x="45" y="137" text-anchor="middle" font-size="' + (t.length > 3 ? 20 : 25) + '" font-weight="800" ' + SERIF + ' fill="#5A3A1C">' + t + '</text>' : ''),
      'kandil-svg' + (yanik ? ' yanik' : ''));
  }

  // A leather-bound library volume seen from the spine, its volume number stamped in gold.
  const CILT_RENK = {
    turkuaz: ['#136260', '#2A9C96', '#17716D'], mercan: ['#A8402F', '#E0664F', '#B5493A'],
    altin: ['#A8741E', '#E2A93B', '#B07B22'], mor: ['#55387A', '#8E68BA', '#634288'], yesil: ['#26683A', '#46A864', '#2D7444']
  };
  function kitapCilt(romen = '', renk = 'turkuaz') {
    const [a, b, c] = CILT_RENK[renk] || CILT_RENK.turkuaz, g = id('kc');
    const t = String(romen), fs = t.length <= 2 ? 21 : t.length <= 3 ? 16 : t.length <= 4 ? 12.5 : 10.5;
    return svg('0 0 56 150',
      '<defs><linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="' + a + '"/><stop offset=".45" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient></defs>' +
      '<rect x="7" y="8" width="47" height="140" rx="6" fill="#3B2414" opacity=".18"/>' +
      '<rect x="4" y="4" width="47" height="140" rx="6" fill="url(#' + g + ')" ' + ciz(2.2) + '/>' +
      '<rect x="4" y="18" width="47" height="3.4" fill="#F4D27A"/><rect x="4" y="25" width="47" height="2" fill="#F4D27A" opacity=".8"/>' +
      '<rect x="4" y="121" width="47" height="2" fill="#F4D27A" opacity=".8"/><rect x="4" y="126" width="47" height="3.4" fill="#F4D27A"/>' +
      '<rect x="10" y="46" width="35" height="56" rx="5" fill="#2B1A0E" opacity=".32" stroke="#F4D27A" stroke-width="1.6"/>' +
      '<path d="M12 10V140" stroke="#FFFFFF" stroke-width="2" opacity=".22"/>' +
      (t ? '<text x="27.5" y="' + (74 + fs * .36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" ' + SERIF + ' fill="#FCE7A6">' + t + '</text>' : ''),
      'kitap-cilt');
  }

  // An antique storybook clock face with Roman numerals I–XII. eksikler: hours whose stone fell out (dashed empty
  // slots with ?); vurgu: an hour (or a list of hours) in a gold ring. Every hour is a <g data-saat="n"> for taps.
  function romenKadran(eksikler = [], vurgu = null) {
    const pr = id('rk'), yuz = id('ry');
    const vurgular = vurgu == null ? [] : [].concat(vurgu);
    let cizgi = '', saatler = '';
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, uzun = i % 5 === 0, r1 = uzun ? 84 : 87, r2 = 91;
      cizgi += '<path d="M' + (Math.sin(a) * r1).toFixed(1) + ' ' + (-Math.cos(a) * r1).toFixed(1) + 'L' + (Math.sin(a) * r2).toFixed(1) + ' ' + (-Math.cos(a) * r2).toFixed(1) +
        '" stroke="#8A6A3A" stroke-width="' + (uzun ? 2.2 : 1) + '" stroke-linecap="round"/>';
    }
    for (let h = 1; h <= 12; h++) {
      const a = h * 30 * Math.PI / 180, x = Math.sin(a) * 66, y = -Math.cos(a) * 66, t = romenYaz(h);
      const fs = t.length >= 4 ? 13 : t.length === 3 ? 15 : 17;
      let ic;
      if (eksikler.includes(h)) {
        ic = '<circle r="15" fill="#FFF6DC" stroke="#A07A45" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<text y="6" text-anchor="middle" font-size="17" font-weight="800" ' + SERIF + ' fill="#A07A45">?</text>';
      } else {
        ic = '<text y="' + (fs * .36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" ' + SERIF + ' fill="#3B2414">' + t + '</text>';
      }
      const halka = vurgular.includes(h) ? '<circle r="18" fill="#FFF3C4" stroke="#E0A526" stroke-width="4"/>' : '';
      saatler += '<g class="rm-saat" data-saat="' + h + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">' +
        '<circle r="19" fill="#FFFFFF" fill-opacity="0"/>' + halka + ic + '</g>';
    }
    return svg('-110 -110 220 220',
      '<defs>' +
      '<linearGradient id="' + pr + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4CA60"/><stop offset=".5" stop-color="#C99343"/><stop offset="1" stop-color="#8A5A1E"/></linearGradient>' +
      '<radialGradient id="' + yuz + '"><stop offset="0" stop-color="#FFFDF4"/><stop offset=".8" stop-color="#FBF0D6"/><stop offset="1" stop-color="#EBD7A8"/></radialGradient>' +
      '</defs>' +
      '<circle cx="4" cy="6" r="104" fill="#3B2414" opacity=".2"/>' +
      '<circle r="104" fill="url(#' + pr + ')" ' + ciz(2.6) + '/>' +
      '<circle r="94" fill="url(#' + yuz + ')" ' + ciz(2) + '/>' +
      cizgi +
      '<path d="M0 0L-26-38" stroke="#3B2414" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M0 0L34-42" stroke="#3B2414" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle r="6.5" fill="#F4CA60" ' + ciz(2) + '/>' +
      saatler, 'romen-kadran');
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
    const r = tohum(tur.length * 7919 + (secenek.bolum || secenek.mevsim || '').length * 313 + 17);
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

    if (tur === 'rasathane') {
      // Starlit Ottoman observatory: deep warm indigo dome arches, bright golden stars, calm center, walnut observation desk below.
      const ust = h * .78;
      let yildizlar = '';
      for (let i = 0; i < 28; i++) {
        const x = 24 + r() * (w - 48), y = 18 + r() * (ust * .72);
        const rad = 1.4 + r() * 2.2;
        if (i % 5 === 0) {
          const s = rad * 2.4;
          yildizlar += '<path d="M' + x.toFixed(0) + ' ' + (y - s).toFixed(0) + 'Q' + (x + s * .2).toFixed(0) + ' ' + (y - s * .2).toFixed(0) + ' ' + (x + s).toFixed(0) + ' ' + y.toFixed(0) +
            'Q' + (x + s * .2).toFixed(0) + ' ' + (y + s * .2).toFixed(0) + ' ' + x.toFixed(0) + ' ' + (y + s).toFixed(0) +
            'Q' + (x - s * .2).toFixed(0) + ' ' + (y + s * .2).toFixed(0) + ' ' + (x - s).toFixed(0) + ' ' + y.toFixed(0) +
            'Q' + (x - s * .2).toFixed(0) + ' ' + (y - s * .2).toFixed(0) + ' ' + x.toFixed(0) + ' ' + (y - s).toFixed(0) + 'Z" fill="#FFE68C" opacity=".88"/>';
        } else {
          yildizlar += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + rad.toFixed(1) + '" fill="#FFF6C8" opacity="' + (.45 + r() * .45).toFixed(2) + '"/>';
        }
      }
      // Subtle dome arch ribs framing the sky edges
      const kemer = '<path d="M0 ' + (ust * .52).toFixed(0) + 'Q' + (w * .14).toFixed(0) + ' 0 ' + (w * .36).toFixed(0) + ' 0H0Z" fill="#131C42" opacity=".62"/>' +
        '<path d="M' + w + ' ' + (ust * .52).toFixed(0) + 'Q' + (w * .86).toFixed(0) + ' 0 ' + (w * .64).toFixed(0) + ' 0H' + w + 'Z" fill="#131C42" opacity=".62"/>' +
        '<path d="M0 ' + (ust * .52).toFixed(0) + 'Q' + (w * .14).toFixed(0) + ' 0 ' + (w * .36).toFixed(0) + ' 0M' + w + ' ' + (ust * .52).toFixed(0) + 'Q' + (w * .86).toFixed(0) + ' 0 ' + (w * .64).toFixed(0) + ' 0" fill="none" stroke="#E8C068" stroke-width="2.4" opacity=".48"/>' +
        '<circle cx="' + (w * .5).toFixed(0) + '" cy="' + (ust * .45).toFixed(0) + '" r="' + Math.min(w, h) * .36 + '" fill="none" stroke="#FFE696" stroke-width="1.2" stroke-dasharray="6 8" opacity=".18"/>';
      const ay = '<g transform="translate(' + (w * .89).toFixed(0) + ' ' + (h * .16).toFixed(0) + ')">' +
        '<circle r="28" fill="#FFF3B0" opacity=".16"/>' + hilal(0, 0, 14, '#FFE68C') + '</g>';
      return svg(v,
        '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#182552"/><stop offset=".58" stop-color="#283C74"/><stop offset="1" stop-color="#3A508B"/></linearGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
        yildizlar + kemer + ay +
        tezgahCiz(w, h, ust, g2, { ustRenk: '#c99352', govde1: '#9c6632', govde2: '#75481E', kenar: '#4A3222', cizgi: '#5D3918' }), 'sahne-arka');
    }

    if (tur === 'mevsim') {
      // Serene 4-season storybook meadow background: uncluttered center stage, soft sky & horizon hills.
      const m = ['ilkbahar', 'yaz', 'sonbahar', 'kis'].includes(secenek.mevsim) ? secenek.mevsim : 'ilkbahar';
      const pal = {
        ilkbahar: { gok: ['#A7E0F6', '#DDF5FA', '#F4FBE8'], tepe1: '#AEE296', tepe2: '#82CD72', zemin: '#C4EB98', kenar: '#6BB058' },
        yaz:      { gok: ['#74CAEE', '#BBE8F8', '#FFF5D2'], tepe1: '#8CD174', tepe2: '#5EB458', zemin: '#99D66A', kenar: '#489342' },
        sonbahar: { gok: ['#F8D5A8', '#FCE8C8', '#FFF4DC'], tepe1: '#E5B472', tepe2: '#CE8C4E', zemin: '#E8BE78', kenar: '#AE6F34' },
        kis:      { gok: ['#B2D6EE', '#DCEEF8', '#F4FAFF'], tepe1: '#CBE2F2', tepe2: '#E4F2FC', zemin: '#FFFFFF', kenar: '#9EC2DC' }
      }[m];
      const tepeY = h * .72, yerY = h * .82;
      let detay = '';
      if (m === 'ilkbahar' || m === 'yaz') {
        const sx = w * .88, sy = h * .18;
        detay += '<circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + (m === 'yaz' ? 64 : 44) + '" fill="#FFF3A8" opacity="' + (m === 'yaz' ? '.7' : '.48') + '"/>' +
          '<circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + (m === 'yaz' ? 28 : 22) + '" fill="#FFD854" stroke="#4A3222" stroke-width="2" opacity=".92"/>';
        detay += '<g fill="#FFFFFF" opacity=".82">' +
          '<ellipse cx="' + (w * .14).toFixed(0) + '" cy="' + (h * .17).toFixed(0) + '" rx="46" ry="15"/><ellipse cx="' + (w * .18).toFixed(0) + '" cy="' + (h * .14).toFixed(0) + '" rx="28" ry="13"/>' +
          '<ellipse cx="' + (w * .52).toFixed(0) + '" cy="' + (h * .12).toFixed(0) + '" rx="38" ry="12"/></g>';
      } else if (m === 'sonbahar') {
        detay += '<g fill="#FFF5E6" opacity=".7">' +
          '<ellipse cx="' + (w * .15).toFixed(0) + '" cy="' + (h * .16).toFixed(0) + '" rx="48" ry="16"/><ellipse cx="' + (w * .84).toFixed(0) + '" cy="' + (h * .18).toFixed(0) + '" rx="52" ry="16"/></g>';
        for (let i = 0; i < 10; i++) {
          const lx = (i < 5 ? 30 + r() * (w * .2) : w * .78 + r() * (w * .18)), ly = yerY + 12 + r() * (h - yerY - 22);
          detay += '<ellipse cx="' + lx.toFixed(0) + '" cy="' + ly.toFixed(0) + '" rx="7" ry="4" fill="' + ['#E8742A', '#D64A28', '#F2B238'][i % 3] + '" opacity=".75" transform="rotate(' + ((r() - .5) * 60).toFixed(0) + ' ' + lx.toFixed(0) + ' ' + ly.toFixed(0) + ')"/>';
        }
      } else {
        for (let i = 0; i < 20; i++) {
          const fx = (i % 2 ? r() * (w * .26) : w * .74 + r() * (w * .24)), fy = 22 + r() * (yerY - 30);
          detay += '<circle cx="' + fx.toFixed(0) + '" cy="' + fy.toFixed(0) + '" r="' + (2.4 + r() * 2.4).toFixed(1) + '" fill="#FFFFFF" opacity="' + (.55 + r() * .4).toFixed(2) + '"/>';
        }
      }
      let cicekler = '';
      if (m === 'ilkbahar') {
        for (let i = 0; i < 12; i++) {
          const cx = (i < 6 ? 24 + r() * (w * .22) : w * .76 + r() * (w * .2)), cy = yerY + 14 + r() * (h - yerY - 24);
          cicekler += '<circle cx="' + cx.toFixed(0) + '" cy="' + cy.toFixed(0) + '" r="4" fill="' + ['#FFACC7', '#FFFDF6', '#FFE066'][i % 3] + '" opacity=".9"/>';
        }
      }
      return svg(v,
        '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="' + pal.gok[0] + '"/><stop offset=".6" stop-color="' + pal.gok[1] + '"/><stop offset="1" stop-color="' + pal.gok[2] + '"/></linearGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
        detay +
        '<path d="M0 ' + tepeY.toFixed(0) + 'Q' + (w * .22).toFixed(0) + ' ' + (tepeY - 52).toFixed(0) + ' ' + (w * .48).toFixed(0) + ' ' + (tepeY - 12).toFixed(0) + 'Q' + (w * .76).toFixed(0) + ' ' + (tepeY - 56).toFixed(0) + ' ' + w + ' ' + (tepeY - 8).toFixed(0) + 'V' + h + 'H0Z" fill="' + pal.tepe1 + '" opacity=".9"/>' +
        '<path d="M0 ' + (yerY - 10).toFixed(0) + 'Q' + (w * .28).toFixed(0) + ' ' + (yerY - 38).toFixed(0) + ' ' + (w * .6).toFixed(0) + ' ' + (yerY - 12).toFixed(0) + 'Q' + (w * .85).toFixed(0) + ' ' + (yerY - 28).toFixed(0) + ' ' + w + ' ' + (yerY - 6).toFixed(0) + 'V' + h + 'H0Z" fill="' + pal.tepe2 + '"/>' +
        '<path d="M0 ' + yerY.toFixed(0) + 'Q' + (w * .5).toFixed(0) + ' ' + (yerY - 14).toFixed(0) + ' ' + w + ' ' + yerY.toFixed(0) + 'V' + h + 'H0Z" fill="' + pal.zemin + '" stroke="' + pal.kenar + '" stroke-width="2.5"/>' +
        cicekler, 'sahne-arka');
    }

    if (tur === 'medrese') {
      // A calm medrese library: warm stone arches, book-filled shelves only at the edges, two glowing lamps, and a
      // walnut reading desk below; the middle stays open for the game pieces.
      const ust = h * .8, rafW = Math.min(w * .11, 120);
      const renk = ['#1F8C88', '#E0664F', '#E2A93B', '#7E5AA8', '#3E9A5A', '#B5493A'];
      let raflar = '';
      for (const sol of [true, false]) {
        const x0 = sol ? 0 : w - rafW;
        raflar += '<rect x="' + x0.toFixed(0) + '" y="0" width="' + rafW.toFixed(0) + '" height="' + ust.toFixed(0) + '" fill="#7B4A22"/>' +
          '<path d="M' + (sol ? rafW : w - rafW).toFixed(0) + ' 0V' + ust.toFixed(0) + '" stroke="#4A3222" stroke-width="4"/>';
        for (let y = 26; y < ust - 40; y += 62) {
          let x = x0 + 8;
          while (x < x0 + rafW - 14) {
            const kw = 8 + r() * 7, kh = 34 + r() * 16;
            raflar += '<rect x="' + x.toFixed(0) + '" y="' + (y + 50 - kh).toFixed(0) + '" width="' + kw.toFixed(0) + '" height="' + kh.toFixed(0) + '" rx="2" fill="' + renk[Math.floor(r() * renk.length)] + '" opacity=".88"/>' +
              '<rect x="' + x.toFixed(0) + '" y="' + (y + 56 - kh).toFixed(0) + '" width="' + kw.toFixed(0) + '" height="2.4" fill="#F4D27A" opacity=".75"/>';
            x += kw + 2;
          }
          raflar += '<rect x="' + x0.toFixed(0) + '" y="' + (y + 50).toFixed(0) + '" width="' + rafW.toFixed(0) + '" height="8" fill="#5A3416"/>';
        }
      }
      const lamba = x => '<g transform="translate(' + x.toFixed(0) + ' 0)"><path d="M0 0V' + (h * .1).toFixed(0) + '" stroke="#8A6A3A" stroke-width="2"/>' +
        '<circle cy="' + (h * .1 + 16).toFixed(0) + '" r="38" fill="#FFE38A" opacity=".22"/>' +
        '<path d="M-9 ' + (h * .1).toFixed(0) + 'H9L13 ' + (h * .1 + 8).toFixed(0) + 'H-13Z" fill="#E2A93B" stroke="#4A3222" stroke-width="1.6"/>' +
        '<path d="M-12 ' + (h * .1 + 9).toFixed(0) + 'Q-14 ' + (h * .1 + 26).toFixed(0) + ' 0 ' + (h * .1 + 34).toFixed(0) + 'Q14 ' + (h * .1 + 26).toFixed(0) + ' 12 ' + (h * .1 + 9).toFixed(0) + 'Z" fill="#CBEAE7" stroke="#4A3222" stroke-width="1.6" opacity=".9"/>' +
        '<circle cy="' + (h * .1 + 20).toFixed(0) + '" r="4" fill="#FFB300"/></g>';
      return svg(v,
        '<defs><linearGradient id="' + g + '" x2="0" y2="1"><stop offset="0" stop-color="#F6E7C6"/><stop offset=".7" stop-color="#ECD4A4"/><stop offset="1" stop-color="#E1C28A"/></linearGradient>' +
        '<radialGradient id="' + g + 'r" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#FFF9E8" stop-opacity=".75"/><stop offset="1" stop-color="#FFF9E8" stop-opacity="0"/></radialGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>' +
        kemerDuvar(w, ust, '#D2B27C') +
        '<path d="M0 ' + (h * .07).toFixed(0) + 'H' + w + '" stroke="#2A9C96" stroke-width="7" opacity=".55"/>' +
        '<path d="M0 ' + (h * .07 + 8).toFixed(0) + 'H' + w + '" stroke="#C9A56A" stroke-width="2" opacity=".6"/>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#' + g + 'r)"/>' +
        raflar + lamba(w * .24) + lamba(w * .76) +
        tezgahCiz(w, h, ust, g2, { ustRenk: '#c99352', govde1: '#9c6632', govde2: '#75481E', kenar: '#4A3222', cizgi: '#5D3918' }), 'sahne-arka');
    }

    return '';
  }

  const api = {
    yonOk, gemi, papagan, gunes, yildiz, direk, kaya, sandik, cami, kabe, adacik, pusula, gul, parsomen, krokiSimge, krokiOrnek,
    yosunluTas, karincaYuvasi, karliCati, direkGolge, camiUstten, kuzeyBayragi, kilit, sahne,
    para, kasa, agirlik, meyve, elmaSepeti, surahi, esya, sadakaTasi,
    limonDilim, makas, sepetAlisveris, fis, damla, teraziIkon,
    rasathane, trenLokomotif, trenVagon, takvimYaprak,
    cinarAgaci, mevsimCarki, yaprak, giysi, canta,
    medrese, romenTas, kandil, kitapCilt, romenKadran, romenYaz
  };

  /* ---------- Bölüm 3 painted design: Yönler ve Harita Adası ---------- */
  // While the Yönler ve Harita island (did 'deniz') is open (motor.js calls cizim.tema(did)), the island's drawings are
  // the painted pictures of assets/images/genel-kultur/yonler-ve-harita/. Each comes wrapped in an <svg class="cz …">
  // with a square viewBox, so every container's existing sizing rules (svg, .cz) keep working; the other islands
  // keep the flat drawings above. The nature clues are one north-up picture each, turned in steps of 90°.
  const YH = 'assets/images/genel-kultur/yonler-ve-harita/';
  let tema = null;
  const resim = (yol, cls, { w = 100, h = 100, don = 0, ayna = false, ic = '', ek = '', kok = YH } = {}) => {
    const t = [don ? 'rotate(' + don + ' ' + w / 2 + ' ' + h / 2 + ')' : '', ayna ? 'translate(' + w + ' 0) scale(-1 1)' : ''].filter(Boolean).join(' ');
    return '<svg class="cz ba-resim ' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"' + ek + '>' +
      '<image href="' + kok + yol + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid meet"' + (t ? ' transform="' + t + '"' : '') + '/>' + ic + '</svg>';
  };
  const YON_AD = ['kuzey', 'dogu', 'guney', 'bati'];
  // yon: the side (0 top, 1 right, 2 bottom, 3 left) the drawing's own clue was on; ilk: that clue's side in the north-up picture
  const doga = (ad, yon, ilk) => {
    const kuzey = (((yon - ilk) % 4) + 4) % 4;
    return resim('doga/' + ad + '.webp', 'ba-doga-sprite', { don: kuzey * 90, ek: ' data-yon="' + YON_AD[kuzey] + '"' });
  };
  // the compass's dial in pusula-cerceve.webp (its ring hangs above it): centre and the radius the letters sit on, in %
  const PUSULA = { cx: 49.98, cy: 56.62, r: 31.5 };
  const ibreResim = (x, y, h) => '<image class="ba-ibre" href="' + YH + 'svg/pusula-ibre.svg" x="' + (x - h / 8) + '" y="' + (y - h / 2) + '" width="' + (h / 4) + '" height="' + h + '"/>';
  const ADACIK_RESMI = { palmiye: 'adaciklar/adacik-palmiye', agac: 'adaciklar/adacik-palmiye', fener: 'adaciklar/adacik-fener', cadir: 'adaciklar/adacik-cadir',
    kule: 'adaciklar/adacik-kule', ev: 'adaciklar/adacik-ev', kaya: 'adaciklar/adacik-kaya', cami: 'kroki/kroki-cami' };
  const deniz = {
    sahne: (tur, w, h, secenek = {}) => !secenek.cizim && ['deniz', 'orman', 'masa'].includes(tur)
      ? '<img class="ba-sahne-img sahne-arka" src="' + YH + 'sahne-' + tur + '.webp" alt="" draggable="false" decoding="async">' : null,
    gul: () => resim('pusula-cerceve.webp', 'gul ba-compass-shell'),
    pusula: () => resim('pusula-cerceve.webp', 'pusula ba-compass-shell', { ic: '<g class="ibre">' + ibreResim(PUSULA.cx, PUSULA.cy, 54) + '</g>' }),
    gemi: () => resim('gemi.webp', 'ba-gemi-sprite'),
    papagan: () => resim('papagan.webp', 'ba-papagan-sprite'),
    sandik: (acik = false) => resim(acik ? 'sandik-acik.webp' : 'sandik-kapali.webp', 'ba-sandik-sprite' + (acik ? ' is-open' : '')),
    // the 4th grade's eight islets: the second palm islet ('agac') is the first one mirrored
    adacik: tur => ADACIK_RESMI[tur] ? resim(ADACIK_RESMI[tur] + '.webp', 'adacik ba-adacik-sprite', { ayna: tur === 'agac' }) : null,
    kaya: () => resim('adaciklar/adacik-kaya.webp', 'ba-kaya-sprite'),
    yosunluTas: yon => doga('yosunlu-tas', yon, 0),
    karliCati: yon => doga('karli-cati', yon, 0),
    direkGolge: yon => doga('direk-golge', yon, 0),
    karincaYuvasi: yon => doga('karinca-yuvasi', yon, 2),
    camiUstten: yon => doga('cami-ustten', yon, 2),
    kabe: () => resim('doga/kabe.webp', 'ba-doga-sprite ba-kabe'),
    krokiSimge: tur => ['okul', 'cami', 'park', 'ev', 'firin', 'carsi'].includes(tur) ? resim('kroki/kroki-' + tur + '.webp', 'kroki-simge ba-kroki-icon') : null,
    kuzeyBayragi: () => resim('svg/kuzey-bayragi.svg', 'bayrak', { w: 64, h: 72 }),
    yildiz: () => resim('svg/kutup-yildizi.svg', 'ba-yildiz'),
    gunes: () => resim('svg/gunes.svg', 'ba-gunes'),
    kilit: (acik = false) => resim('svg/kilit-' + (acik ? 'acik' : 'kapali') + '.svg', 'kilit' + (acik ? ' acik' : ''), { w: 56, h: 64 }),
    parsomen: (acik = false) => resim('svg/parsomen-' + (acik ? 'acik' : 'kapali') + '.svg', 'parsomen' + (acik ? ' acik' : ''), { w: 96, h: acik ? 64 : 52 })
  };

  /* ---------- Bölüm 4 painted design: Paralar ve Ölçme Adası (did 'pazar') ---------- */
  // assets/images/genel-kultur/paralar-ve-olcme/: real Turkish lira coins and notes, handled weights, the market's fruit,
  // baskets, till, 9 measurement items, 3-part live wooden scale (teraziCanli), empty glass graduated pitcher (surahi,
  // surahiDoldur) and 0-12 cm wooden ruler (cetvel).
  const PO = 'assets/images/genel-kultur/paralar-ve-olcme/';
  const po = (yol, cls, o = {}) => resim(yol, cls, { ...o, kok: PO });
  const PARA_RESMI = { 5: '5kr', 10: '10kr', 25: '25kr', 50: '50kr', 100: '1tl', 500: '5tl', 1000: '10tl', 2000: '20tl', 5000: '50tl', 10000: '100tl', 20000: '200tl' };
  const AGIRLIK_RESMI = { 100: ['100g', 78], 250: ['250g', 77], 500: ['500g', 73], 1000: ['1kg', 71], 2000: ['2kg', 67] };
  const MEYVE_RESMI = { elma: ['meyve-elma', 85], portakal: ['meyve-portakal', 89], karpuz: ['meyve-karpuz', 88] };
  const ESYA_RESMI = {
    bardak: ['esya-bardak', 74, 100], sise: ['esya-sise', 52, 100], kova: ['esya-kova', 75, 100],
    cuval: ['esya-cuval', 84, 100], kalem: ['esya-kalem', 77, 100], kumas: ['esya-kumas', 100, 89]
  };
  const surahiYuzde = ml => Math.max(0, Math.min(100, (ml / 1000) * 100));
  const pazar = {
    sahne: (tur, w, h, secenek = {}) => !secenek.cizim && tur === 'carsi'
      ? '<img class="ba-sahne-img sahne-arka" src="' + PO + 'sahne-carsi.webp" alt="" draggable="false" decoding="async">' : null,
    para: kurus => {
      const ad = PARA_RESMI[kurus];
      if (!ad) return null;
      return kurus > 100 ? po('paralar/para-' + ad + '.webp', 'para kagit ba-para-banknot', { w: 108, h: 52 })
        : po('paralar/para-' + ad + '.webp', 'para madeni ba-para-madeni');
    },
    agirlik: gram => AGIRLIK_RESMI[gram] ? po('agirliklar/agirlik-' + AGIRLIK_RESMI[gram][0] + '.webp', 'agirlik ba-agirlik-sprite', { w: AGIRLIK_RESMI[gram][1], h: 100 }) : null,
    meyve: tur => MEYVE_RESMI[tur] ? po('pazar/' + MEYVE_RESMI[tur][0] + '.webp', 'meyve ba-pazar-item', { w: MEYVE_RESMI[tur][1], h: 100 }) : null,
    elmaSepeti: () => po('pazar/elma-sepeti.webp', 'meyve sepet ba-pazar-item', { w: 92, h: 100 }),
    sepetAlisveris: () => po('pazar/sepet-alisveris.webp', 'sepet-alisveris ba-pazar-item', { w: 95, h: 100 }),
    kasa: () => po('pazar/kasa.webp', 'kasa ba-pazar-item', { w: 100, h: 91 }),
    esya: tur => {
      if (tur === 'elma' || tur === 'karpuz') return pazar.meyve(tur);
      const r = ESYA_RESMI[tur];
      return r ? po('olcme/' + r[0] + '.webp', 'esya ba-esya-sprite', { w: r[1], h: r[2] }) : null;
    },
    makas: () => po('olcme/makas.webp', 'makas-svg ba-esya-sprite', { w: 91, h: 100 }),
    sadakaTasi: () => po('olcme/sadaka-tasi.webp', 'sadaka-tasi ba-esya-sprite', { w: 61, h: 100 }),
    fis: () => po('olcme/fis.webp', 'fis-svg ba-esya-sprite', { w: 96, h: 100 }),
    // Empty glass graduated pitcher (250 ml, 500 ml, 1 L) with live liquid layer (--fill: 0%..100%)
    surahi: (ml = 500) => '<div class="cz surahi ba-glass-pitcher" aria-hidden="true">' +
      '<img class="ba-glass-pitcher-img" src="' + PO + 'olcme/dereceli-surahi.webp" alt="" width="420" height="392" draggable="false" decoding="async">' +
      '<div class="ba-glass-pitcher-liquid-mask"><div class="ba-glass-pitcher-liquid" style="--fill:' + surahiYuzde(ml).toFixed(1) + '%"></div></div></div>'
  };

  /* ---------- Bölüm 5 painted design: Takvim Adası (did 'takvim') ---------- */
  // assets/images/genel-kultur/takvim/: Takiyüddin's observatory, locomotive, blank-sign wagon (all 7 days & 12 months
  // written dynamically into .ba-wagon-label-slot), and 100% front-facing spiral desk calendar (.ba-calendar-wrap).
  const TK = 'assets/images/genel-kultur/takvim/';
  const escHtml = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const takvim = {
    sahne: (tur, w, h, secenek = {}) => !secenek.cizim && tur === 'rasathane'
      ? '<img class="ba-sahne-img sahne-arka" src="' + TK + 'sahne-rasathane.webp" alt="" draggable="false" decoding="async">' : null,
    rasathane: () => '<img class="cz ba-rasathane-sprite" src="' + TK + 'rasathane.webp" alt="" aria-hidden="true" width="384" height="384" draggable="false" decoding="async">',
    trenLokomotif: () => '<img class="cz ba-train-loco" src="' + TK + 'tren-lokomotif.webp" alt="" aria-hidden="true" width="440" height="330" draggable="false" decoding="async">',
    trenVagon: (etiket, renk = 'krem', vurgulu = false) => {
      const opts = (renk && typeof renk === 'object') ? renk : { renk, vurgulu };
      const r = opts.renk || 'krem';
      const cls = ['ba-train-wagon-wrap',
        (opts.weekend || r === 'altin') ? 'is-weekend' : '',
        (opts.empty || r === 'bos' || etiket === '?') ? 'is-empty' : '',
        r === 'mercan' ? 'is-wrong' : '',
        (opts.vurgulu || vurgulu) ? 'is-highlighted' : ''
      ].filter(Boolean).join(' ');
      return '<span class="' + cls + '">' +
        '<img class="ba-train-wagon-img" src="' + TK + 'tren-vagon.webp" alt="" aria-hidden="true" width="400" height="300" draggable="false" decoding="async">' +
        '<span class="ba-wagon-label-slot">' + escHtml(etiket) + '</span></span>';
    },
    takvimYaprak: (gun, ay, altYazi = '') => {
      if (gun && typeof gun === 'object') return api.takvimSayfa(gun, ay);
      const gStr = String(gun ?? '');
      const aStr = String(ay ?? '').toLocaleUpperCase('tr-TR');
      const altStr = String(altYazi ?? '');
      return '<div class="ba-calendar-wrap is-mini" aria-hidden="true">' +
        '<img class="ba-calendar-shell" src="' + TK + 'takvim-cerceve.webp" alt="" width="768" height="576" draggable="false" decoding="async">' +
        '<div class="ba-calendar-header-slot"><span>' + escHtml(aStr) + '</span></div>' +
        '<div class="ba-calendar-mini-body">' +
        '<strong class="ba-calendar-mini-day' + (gStr.length > 4 ? ' is-long' : '') + '">' + escHtml(gStr) + '</strong>' +
        (altStr ? '<span class="ba-calendar-mini-sub">' + escHtml(altStr) + '</span>' : '') +
        '</div></div>';
    }
  };

  /* ---------- Bölüm 6 painted design: Mevsimler Adası (did 'agac') ---------- */
  // assets/images/genel-kultur/mevsimler/: 4 seasonal scenes, 4 Great Plane Tree states, wooden 4-season wheel with
  // live spring-animated pointer (cark-ibresi.svg), 4 seasonal leaf/flower/snowflake tokens, explorer backpack & 8 clothes.
  const MV = 'assets/images/genel-kultur/mevsimler/';
  const MV_IDS = ['ilkbahar', 'yaz', 'sonbahar', 'kis'];
  const MV_GIYSILER = ['atki', 'bere', 'eldiven', 'mont', 'sapka', 'semsiye', 'tisort', 'yagmurluk'];
  const mevsimTema = {
    sahne: (tur, w, h, secenek = {}) => {
      if (secenek.cizim || tur !== 'mevsim') return null;
      const m = MV_IDS.includes(secenek.mevsim) ? secenek.mevsim : 'ilkbahar';
      return '<img class="ba-sahne-img sahne-arka ba-mevsim-sahne" src="' + MV + 'sahneler/sahne-' + m + '.webp" alt="" draggable="false" decoding="async">';
    },
    mevsimCarki: (aktif = '') => {
      const m = MV_IDS.includes(aktif) ? aktif : 'ilkbahar';
      return '<div class="cz ba-season-wheel-wrap" data-mevsim="' + m + '" aria-hidden="true">' +
        '<img class="ba-season-wheel-img" src="' + MV + 'mevsim-carki.webp" alt="" width="560" height="555" draggable="false" decoding="async">' +
        '<img class="ba-season-wheel-pointer" src="' + MV + 'svg/cark-ibresi.svg" alt="" width="52" height="120" draggable="false" decoding="async"></div>';
    },
    cinarAgaci: (mevsim = 'ilkbahar') => {
      const m = MV_IDS.includes(mevsim) ? mevsim : 'ilkbahar';
      return '<img class="cz ba-cinar-sprite" src="' + MV + 'cinar/cinar-' + m + '.webp" alt="" aria-hidden="true" width="420" height="414" draggable="false" decoding="async">';
    },
    yaprak: (mevsim = 'sonbahar', yazi = '') => {
      if (!MV_IDS.includes(mevsim)) return null;
      const img = '<img class="cz ba-yaprak-sprite" src="' + MV + 'yapraklar/yaprak-' + mevsim + '.webp" alt="" aria-hidden="true" draggable="false" decoding="async">';
      if (!yazi) return img;
      return '<span class="cz ba-yaprak-wrap is-' + mevsim + '">' + img + '<span class="ba-yaprak-yazi">' + escHtml(yazi) + '</span></span>';
    },
    giysi: tur => MV_GIYSILER.includes(tur)
      ? '<img class="cz ba-giysi-sprite" src="' + MV + 'giysiler/giysi-' + tur + '.webp" alt="" aria-hidden="true" draggable="false" decoding="async">'
      : null,
    canta: () => '<img class="cz ba-canta-sprite" src="' + MV + 'giysiler/canta.webp" alt="" aria-hidden="true" width="250" height="280" draggable="false" decoding="async">'
  };

  /* ---------- Bölüm 7 painted design: Romen Rakamları Adası (did 'tapinak') ---------- */
  // assets/images/genel-kultur/romen-rakamlari/: medrese library scene & building, dynamic blank carved stone tile
  // (romen-tas-bos.webp), lit/unlit brass lanterns, 5 coloured blank-label volumes, and 12-slot Roman clock face.
  const RM = 'assets/images/genel-kultur/romen-rakamlari/';
  const RM_RENK = ['altin', 'mercan', 'mor', 'turkuaz', 'yesil'];
  const RM_SAAT = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const tapinakTema = {
    sahne: (tur, w, h, secenek = {}) => !secenek.cizim && tur === 'medrese'
      ? '<img class="ba-sahne-img sahne-arka" src="' + RM + 'sahne-medrese.webp" alt="" draggable="false" decoding="async">' : null,
    medrese: () => '<img class="cz ba-medrese-sprite" src="' + RM + 'medrese.webp" alt="" aria-hidden="true" width="368" height="420" draggable="false" decoding="async">',
    romenTas: (yazi = '', durum = 'normal') => {
      const opts = (durum && typeof durum === 'object') ? durum : { durum };
      const d = opts.durum || 'normal';
      const cls = ['cz ba-roman-tile',
        (d === 'vurgu' || opts.highlight) ? 'is-highlight' : '',
        (d === 'yasak' || opts.invalid) ? 'is-invalid' : '',
        (d === 'bos' || opts.empty) ? 'is-empty' : ''
      ].filter(Boolean).join(' ');
      const txt = yazi || (d === 'bos' ? '?' : '');
      return '<span class="' + cls + '" aria-hidden="true">' +
        '<img class="ba-roman-tile-img" src="' + RM + 'romen-tas-bos.webp" alt="" width="256" height="256" draggable="false" decoding="async">' +
        '<span class="ba-roman-tile-text' + (String(txt).length >= 4 ? ' is-long' : '') + '">' + escHtml(txt) + '</span></span>';
    },
    kandil: (yazi = '', yanik = false) => {
      const lit = !!yanik;
      return '<span class="cz ba-kandil-wrap' + (lit ? ' is-lit' : '') + '" aria-hidden="true">' +
        '<img class="ba-kandil-img" src="' + RM + (lit ? 'kandil-yanik.webp' : 'kandil-sonuk.webp') + '" alt="" draggable="false" decoding="async">' +
        (yazi ? '<span class="ba-kandil-badge">' + escHtml(yazi) + '</span>' : '') + '</span>';
    },
    kitapCilt: (romen = '', renk = 'turkuaz') => {
      const r = RM_RENK.includes(renk) ? renk : 'turkuaz';
      return '<span class="cz ba-book-wrap" aria-hidden="true">' +
        '<img class="ba-book-img" src="' + RM + 'kitaplar/kitap-cilt-' + r + '.webp" alt="" width="236" height="320" draggable="false" decoding="async">' +
        (romen ? '<span class="ba-book-roman-label">' + escHtml(romen) + '</span>' : '') + '</span>';
    },
    romenKadran: (eksikler = [], vurgu = null) => {
      const eksikSet = new Set(Array.isArray(eksikler) ? eksikler : []);
      const vurguSet = new Set(Array.isArray(vurgu) ? vurgu : (vurgu != null ? [vurgu] : []));
      let slots = '';
      for (let h = 1; h <= 12; h++) {
        const rad = h * 30 * Math.PI / 180;
        const x = (50 + Math.sin(rad) * 32.5).toFixed(2);
        const y = (50 - Math.cos(rad) * 32.5).toFixed(2);
        const eksik = eksikSet.has(h);
        const vurgulu = vurguSet.has(h);
        const cls = 'ba-roman-clock-slot' + (eksik ? ' is-target' : ' is-filled') + (vurgulu ? ' is-highlight' : '');
        slots += '<span class="' + cls + '" data-saat="' + h + '" style="left:' + x + '%;top:' + y + '%">' + (eksik ? '?' : RM_SAAT[h]) + '</span>';
      }
      return '<div class="cz ba-roman-clock-wrap" aria-hidden="true">' +
        '<img class="ba-roman-clock-img" src="' + RM + 'romen-kadran-bos.webp" alt="" width="511" height="512" draggable="false" decoding="async">' +
        slots + '</div>';
    }
  };

  const OZEL = { deniz, pazar, takvim, agac: mevsimTema, tapinak: tapinakTema };
  for (const ad of new Set(Object.values(OZEL).flatMap(Object.keys))) {
    const duz = api[ad];
    api[ad] = (...a) => { const o = OZEL[tema]?.[ad]; return o ? o(...a) ?? duz(...a) : duz(...a); };
  }
  // the island whose drawings are used; null for the flat drawings
  api.tema = ada => { tema = ada || null; };
  api.temali = (ada = 'deniz') => tema === ada;

  // The pitcher's liquid rises or falls to ml (CSS spring); e: the pitcher or a box holding it.
  api.surahiDoldur = (e, ml) => {
    const s = e?.matches?.('.ba-glass-pitcher-liquid') ? e : e?.querySelector?.('.ba-glass-pitcher-liquid');
    if (s) s.style.setProperty('--fill', surahiYuzde(ml).toFixed(1) + '%');
  };

  // New 3-part live wooden balance scale (Bölüm 4): stand, tilting beam (--tilt: -12deg..+12deg) & level-hanging pans.
  api.teraziCanli = ({ cls = '' } = {}) => {
    const kefe = taraf => '<div class="ba-wood-scale-pan kefe ' + (taraf === 'sol' ? 'sol is-left' : 'sag is-right') + '">' +
      '<img class="ba-wood-scale-pan-img" src="' + PO + 'terazi/terazi-kefe.webp" alt="" width="297" height="440" draggable="false" decoding="async">' +
      '<div class="ba-wood-scale-pan-items icerik"></div>' +
      '<span class="kefe-etiket"></span></div>';
    return '<div class="ba-wood-scale ' + cls + '" aria-hidden="true">' +
      '<svg class="ba-wood-scale-star" viewBox="0 0 36 36" aria-hidden="true">' +
      '<circle cx="18" cy="18" r="16" fill="#52B788" opacity=".24"/>' +
      '<path d="M18 4L21.5 13.5L31.5 16.5L21.5 19.5L18 29L14.5 19.5L4.5 16.5L14.5 13.5Z" fill="#52B788" stroke="#4A3728" stroke-width="2" stroke-linejoin="round"/></svg>' +
      '<img class="ba-wood-scale-stand" src="' + PO + 'terazi/terazi-govde.webp" alt="" width="276" height="560" draggable="false" decoding="async">' +
      '<div class="ba-wood-scale-beam-wrap">' +
      '<img class="ba-wood-scale-beam-img" src="' + PO + 'terazi/terazi-kol.webp" alt="" width="620" height="197" draggable="false" decoding="async">' +
      kefe('sol') + kefe('sag') + '</div></div>';
  };
  // a: the beam's turn in degrees, positive when the left pan is heavier (the left pan goes down); denge: the pans balance
  api.teraziEgim = (el, a, denge) => {
    const t = el?.matches?.('.ba-wood-scale') ? el : el?.querySelector?.('.ba-wood-scale') || el;
    if (!t) return;
    t.style.setProperty('--tilt', (-Math.max(-12, Math.min(12, a))).toFixed(2) + 'deg');
    t.classList.toggle('is-balanced', !!denge);
  };

  // New 0-12 cm wooden ruler (cetvel-12cm.webp, 760x127: 0 cm tick at x=52, 12 cm tick at x=706.5 -> 54.54 px/cm)
  // with the painted smiling pencil (esya-kalem.webp) aligned cleanly from bas to bas + boy cm.
  api.cetvel = ({ bas = 0, boy = 6, renk = '#D94536', cls = '' } = {}) => {
    const X = cm => 52 + cm * 54.54;
    const x0 = X(bas), x1 = X(bas + boy), L = x1 - x0;
    // esya-kalem.webp (216x280) flipped horizontally & rotated -52deg lies completely flat left(eraser)->right(tip), length ~314px
    const s = L / 314;
    const cx = (x0 + x1) / 2;
    return '<svg class="ba-ruler-svg ' + cls + '" viewBox="0 0 760 226" aria-hidden="true">' +
      '<image href="' + PO + 'olcme/cetvel-12cm.webp" x="0" y="96" width="760" height="127" preserveAspectRatio="xMidYMid meet"/>' +
      '<g transform="translate(' + cx.toFixed(1) + ' 54) scale(' + s.toFixed(3) + ') rotate(-52) scale(-1 1) translate(-108 -140)">' +
      '<image href="' + PO + 'olcme/esya-kalem.webp" x="0" y="0" width="216" height="280" preserveAspectRatio="xMidYMid meet"/></g>' +
      '<path d="M' + x0.toFixed(1) + ' 54V102M' + x1.toFixed(1) + ' 54V102" stroke="' + renk + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 5"/>' +
      '<circle cx="' + x0.toFixed(1) + '" cy="102" r="5" fill="' + renk + '"/>' +
      '<circle cx="' + x1.toFixed(1) + '" cy="102" r="5" fill="' + renk + '"/></svg>';
  };

  // Full 100% front-facing interactive desk calendar (takvim-cerceve.webp) for Bölüm 5 (Takvim Adası).
  api.takvimSayfa = (ay, { artik = false, cls = '' } = {}) => {
    const baslik = typeof ay === 'string' ? ay : (ay?.ad || ay?.baslik || '');
    const rozet = (artik || ay?.artik) ? '<span class="ba-leap-badge">Artık Yıl · 29 Gün</span>' : '';
    return '<div class="ba-calendar-wrap ' + cls + '">' +
      '<img class="ba-calendar-shell" src="' + TK + 'takvim-cerceve.webp" alt="" width="768" height="576" draggable="false" decoding="async">' +
      '<div class="ba-calendar-header-slot"><span>' + escHtml(baslik) + '</span>' + rozet + '</div>' +
      '<div class="ba-calendar-grid-slot"></div></div>';
  };
  // where the compass rose's letters go: its centre and radius (%) in the drawing gul() gives
  api.gulMerkez = () => tema === 'deniz' ? { cx: PUSULA.cx, cy: PUSULA.cy, r: PUSULA.r } : { cx: 50, cy: 50, r: 40 };
  api.ibreResmi = () => YH + 'svg/pusula-ibre.svg';
  // A ship that heads in direction d (0..7): the flat ship (seen from above) turns; the painted one (seen from the
  // side, bow to the right) only faces left for the western directions.
  api.yonla = (e, d) => {
    if (!e || d == null) return;
    if (tema === 'deniz') { e.style.rotate = ''; if (d % 4) e.classList.toggle('ba-ters', d > 4); }
    else e.style.rotate = d * 45 + 'deg';
  };
  return api;
})();
