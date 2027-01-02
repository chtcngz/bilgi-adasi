// Genel Kültür Koyu · the shared picture-book art (window.gkSanat).
// Every picture of the bay's islands is drawn here as layered 2D children's-book SVG in the style of KARAKTERLER.md:
// warm dark-brown outlines, soft gradients, gentle shadows and white shine. No system emoji anywhere.
//   gkSanat.maskot(duygu, opts)      Bilge, the explorer owl guide, in five moods (the painted WebP pictures of
//                                    assets/images/genel-kultur/analog-saat/; gkSanat.maskotSvg is the old drawing)
//   gkSanat.ikon(ad, opts)           stage, interface, daily-life and time-of-day icons
//   gkSanat.sahneArka(tema, secenek) wide calm scene backgrounds (800 × 420) for the stage frame; with secenek.resim
//                                    the Analog Saat island's painted 16:9 rooms and workshop (WebP); with
//                                    secenek.resim 'dijital' the Dijital Saat island's meadow for the open air
// Every gradient / clip id is made unique, so any number of pictures can share a page.
const gkSanat = (() => {
  const OUT = '#4A3222';
  const P = {
    krem: '#FFFDF6', parsomen: '#FAF3E0', turkuaz: '#176D6B', turkuazAcik: '#289693', bal: '#F4B942',
    mercan: '#E86A4A', yesil: '#2F9359', seftali: '#F0933C', pembe: '#F29CA3'
  };
  let sayac = 0;
  const yeniKimlik = () => 'gks' + (++sayac).toString(36) + Math.random().toString(36).slice(2, 6);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // outline attributes: c = colour, w = width
  const ciz = (w = 2.4, c = OUT) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

  // gradient helpers bound to one picture's id prefix
  function boya(pre) {
    const defs = [];
    const id = k => pre + '-' + k;
    const stops = list => list.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('');
    return {
      id, defs,
      url: k => `url(#${id(k)})`,
      lin(k, list, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
        defs.push(`<linearGradient id="${id(k)}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`);
        return `url(#${id(k)})`;
      },
      rad(k, list, cx = 0.5, cy = 0.5, r = 0.5, fx, fy) {
        defs.push(`<radialGradient id="${id(k)}" cx="${cx}" cy="${cy}" r="${r}"${fx != null ? ` fx="${fx}" fy="${fy}"` : ''}>${stops(list)}</radialGradient>`);
        return `url(#${id(k)})`;
      },
      klip(k, inner) {
        defs.push(`<clipPath id="${id(k)}">${inner}</clipPath>`);
        return `url(#${id(k)})`;
      },
      golge(k, dy = 2, blur = 1.6, op = 0.28) {
        defs.push(`<filter id="${id(k)}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${blur}" flood-color="${OUT}" flood-opacity="${op}"/></filter>`);
        return `url(#${id(k)})`;
      }
    };
  }

  const svg = (vb, b, body, { sinif = '', etiket = '', extra = '' } = {}) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="${esc(sinif)}"${etiket ? ` role="img" aria-label="${esc(etiket)}"` : ' aria-hidden="true" focusable="false"'}${extra}>` +
    (b.defs.length ? `<defs>${b.defs.join('')}</defs>` : '') + body + '</svg>';

  // a star polygon: n points, outer radius R, inner r
  function yildizYol(cx, cy, R, r = R * 0.48, n = 5, don = -90) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (don + i * 180 / n) * Math.PI / 180;
      const rr = i % 2 ? r : R;
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1));
    }
    return 'M' + pts.join('L') + 'Z';
  }
  // a four-point twinkle
  const parilti = (cx, cy, s, renk = '#FFE08A', op = 1) =>
    `<path d="M${cx} ${cy - s}Q${cx + s * .18} ${cy - s * .18} ${cx + s} ${cy}Q${cx + s * .18} ${cy + s * .18} ${cx} ${cy + s}Q${cx - s * .18} ${cy + s * .18} ${cx - s} ${cy}Q${cx - s * .18} ${cy - s * .18} ${cx} ${cy - s}Z" fill="${renk}" opacity="${op}"/>`;
  // a puffy cloud
  const bulut = (x, y, s = 1, renk = '#FFFFFF', op = 0.95) =>
    `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-30 8Q-34-6-20-8Q-16-22 0-18Q12-28 22-14Q36-14 32 2Q36 12 24 12H-22Q-34 14-30 8Z" fill="${renk}"/><path d="M-22 6Q-10 10 2 6" fill="none" stroke="#DDEBF2" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;

  // ---------------------------------------------------------------- Bilge, the explorer owl
  const DUYGULAR = ['merakli', 'gosteren', 'tesvik', 'sevinen', 'kutlayan'];

  function kanat(b, aci, sag, onde, olcek = 1) {
    // the wing hangs from the shoulder; rotate(a) swings it out (90 = straight out to the side, 150 = up)
    const x = sag ? 89 : 31;
    const ayna = (sag ? ' scale(-1 1)' : '') + (olcek !== 1 ? ` scale(${olcek})` : '');
    return `<g transform="translate(${x} 80)${ayna} rotate(${aci})"${onde ? ' class="gk-m-kanat-on"' : ''}>` +
      `<path d="M2 -2C-12 2-17 22-12 36C-9 44-2 46 2 40C7 30 9 12 2-2Z" fill="${b.url('kanat')}" ${ciz(2.4)}/>` +
      `<path d="M-6 18Q-2 22 3 18M-7 28Q-3 32 2 28" fill="none" stroke="#8A5A2E" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` +
      `<path d="M-6 6Q-8 14-6 20" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".35"/></g>`;
  }

  function maskotSvg(duygu = 'merakli', opts = {}) {
    if (!DUYGULAR.includes(duygu)) duygu = 'merakli';
    const { sinif = '', etiket = '' } = opts;
    const b = boya(yeniKimlik());
    b.lin('kanat', [[0, '#C98A4B'], [1, '#8E5A2C']]);
    b.rad('govde', [[0, '#D9A066'], [0.7, '#B97A3F'], [1, '#9A6232']], 0.42, 0.35, 0.7);
    b.rad('bas', [[0, '#DDA56C'], [0.75, '#BC7D42'], [1, '#9C6434']], 0.4, 0.32, 0.72);
    b.rad('yuz', [[0, '#FFF4DE'], [1, '#F2D7AE']], 0.5, 0.45, 0.6);
    b.lin('karin', [[0, '#FFF6E3'], [1, '#F3DDB8']]);
    b.lin('sapka', [[0, '#F7E7C1'], [1, '#D8BE86']]);
    b.lin('serit', [[0, P.turkuazAcik], [1, P.turkuaz]]);
    b.rad('altin', [[0, '#FFF1B0'], [0.6, P.bal], [1, '#D08F1E']], 0.38, 0.32, 0.7);
    b.rad('pirinc', [[0, '#FFE9A8'], [0.6, '#E2B04C'], [1, '#A8741E']], 0.38, 0.32, 0.7);
    b.lin('gaga', [[0, '#FFC173'], [1, P.seftali]]);
    b.rad('isik', [[0, duygu === 'tesvik' ? '#FFD9A8' : '#FFF0B8', 0.85], [1, '#FFE6B0', 0]]);
    const golge = b.golge('golge', 2, 1.6, 0.22);

    // the moods: wing angles, which wing goes in front, eyes, brows, beak
    const pose = {
      merakli: { sol: 14, sag: -105, sagOn: true, sagOlcek: 0.8, goz: 'iri', kas: 'kalkik', agiz: 'kucuk' },
      gosteren: { sol: 14, sag: 98, goz: 'acik', kas: 'yumusak', agiz: 'gulus' },
      tesvik: { sol: 48, sag: 48, goz: 'sefkat', kas: 'sefkat', agiz: 'gulus' },
      sevinen: { sol: 150, sag: 150, goz: 'kisik', kas: 'yok', agiz: 'kahkaha' },
      kutlayan: { sol: 162, sag: 128, goz: 'kisik', kas: 'yok', agiz: 'kahkaha' }
    }[duygu];

    let arka = '', on = '';
    // behind: a soft glow for warmth
    if (duygu === 'tesvik' || duygu === 'kutlayan' || duygu === 'sevinen')
      arka += `<circle cx="60" cy="70" r="56" fill="${b.url('isik')}" class="gk-m-isik"/>`;

    const kanatArka = (aci, sag) => aci > 60 ? kanat(b, aci, sag) : '';
    const kanatOn = (aci, sag) => aci <= 60 && aci >= 0 ? kanat(b, aci, sag) : '';

    let g = arka;
    g += kanatArka(pose.sol, false) + kanatArka(pose.sag, true);
    // body
    g += `<ellipse cx="60" cy="98" rx="31" ry="29" fill="${b.url('govde')}" ${ciz(2.6)}/>`;
    g += kanatOn(pose.sol, false) + (pose.sagOn ? '' : kanatOn(pose.sag, true));
    // cream belly with little U feathers
    g += `<ellipse cx="60" cy="103" rx="19.5" ry="19" fill="${b.url('karin')}" ${ciz(2)}/>`;
    for (const [x, y] of [[52, 96], [60, 96], [68, 96], [56, 104], [64, 104], [52, 112], [60, 112], [68, 112]])
      g += `<path d="M${x - 3} ${y}Q${x} ${y + 4} ${x + 3} ${y}" fill="none" stroke="#C99A62" stroke-width="1.5" stroke-linecap="round"/>`;
    // feet
    for (const x of [50, 70])
      g += `<path d="M${x - 6} 126Q${x - 4} 121 ${x} 121Q${x + 4} 121 ${x + 6} 126Q${x + 2} 124 ${x} 126Q${x - 2} 124 ${x - 6} 126Z" fill="${P.seftali}" ${ciz(1.8)}/>`;
    // compass necklace
    g += `<path d="M44 78Q60 92 76 78" fill="none" stroke="#7A4B23" stroke-width="1.6" stroke-linecap="round"/>`;
    if (duygu === 'kutlayan') g += `<circle cx="60" cy="89" r="12" fill="${b.url('isik')}" class="gk-m-pusula-isik"/>`;
    g += `<g class="gk-m-pusula"><circle cx="60" cy="89" r="6.4" fill="${b.url('pirinc')}" ${ciz(1.8)}/><circle cx="60" cy="89" r="4" fill="#FFF8E6" stroke="#A8741E" stroke-width="0.8"/>` +
      `<path d="M60 85.6L61.3 89H58.7Z" fill="${P.mercan}"/><path d="M60 92.4L61.3 89H58.7Z" fill="#6C8A92"/><circle cx="58" cy="86.8" r="1" fill="#FFFFFF" opacity=".9"/></g>`;

    // head
    g += `<path d="M27 40Q24 26 33 24L38 34Z" fill="#A86C36" ${ciz(2.2)}/><path d="M93 40Q96 26 87 24L82 34Z" fill="#A86C36" ${ciz(2.2)}/>`; // ear tufts
    g += `<ellipse cx="60" cy="52" rx="35" ry="32" fill="${b.url('bas')}" ${ciz(2.6)}/>`;
    g += `<path d="M30 46Q32 34 44 31" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>`;
    // face disc (heart shape)
    g += `<path d="M60 40Q52 30 41 33Q28 37 29 53Q30 70 46 74Q55 76 60 70Q65 76 74 74Q90 70 91 53Q92 37 79 33Q68 30 60 40Z" fill="${b.url('yuz')}" stroke="#B98552" stroke-width="1.6"/>`;

    // eyes
    const goz = (x) => {
      if (pose.goz === 'kisik')
        return `<path d="M${x - 8} 55Q${x} 45 ${x + 8} 55" fill="none" ${ciz(3)}/>`;
      const r = pose.goz === 'iri' ? 11.5 : 10.5;
      const ir = pose.goz === 'iri' ? 8.4 : 7.4;
      let s = `<circle cx="${x}" cy="53" r="${r}" fill="#FFFFFF" ${ciz(2.2)}/>` +
        `<circle cx="${x + (pose.goz === 'iri' ? 0 : 0.6)}" cy="${pose.goz === 'iri' ? 52.5 : 54}" r="${ir}" fill="#4A2A16"/>` +
        `<circle cx="${x}" cy="${pose.goz === 'iri' ? 52.5 : 54}" r="${ir * 0.55}" fill="#2A170B"/>` +
        `<circle cx="${x - 3}" cy="${pose.goz === 'iri' ? 49 : 50.6}" r="2.9" fill="#FFFFFF"/>` +
        `<circle cx="${x + 2.6}" cy="${pose.goz === 'iri' ? 55.8 : 57}" r="1.3" fill="#FFFFFF" opacity=".9"/>`;
      if (pose.goz === 'sefkat') // soft half-lids
        s += `<path d="M${x - r - 0.5} 51Q${x} 39 ${x + r + 0.5} 51Q${x} 47 ${x - r - 0.5} 51Z" fill="#F2D7AE" ${ciz(2)}/>`;
      return s;
    };
    g += goz(46) + goz(74);
    // brows
    const kas = {
      kalkik: `<path d="M37 37Q45 31 53 36" fill="none" ${ciz(2.6, '#7A4B23')}/><path d="M67 34Q75 29 83 34" fill="none" ${ciz(2.6, '#7A4B23')}/>`,
      yumusak: `<path d="M38 39Q46 35 53 38" fill="none" ${ciz(2.4, '#7A4B23')}/><path d="M67 38Q74 35 82 39" fill="none" ${ciz(2.4, '#7A4B23')}/>`,
      sefkat: `<path d="M38 38Q45 36 53 40" fill="none" ${ciz(2.4, '#7A4B23')}/><path d="M67 40Q75 36 82 38" fill="none" ${ciz(2.4, '#7A4B23')}/>`,
      yok: ''
    }[pose.kas];
    g += kas;
    // rosy cheeks
    const yanak = (duygu === 'sevinen' || duygu === 'kutlayan') ? 0.85 : 0.55;
    g += `<ellipse cx="35" cy="64" rx="6" ry="3.6" fill="${P.pembe}" opacity="${yanak}"/><ellipse cx="85" cy="64" rx="6" ry="3.6" fill="${P.pembe}" opacity="${yanak}"/>`;
    // beak and smile
    g += `<path d="M55 59Q60 56 65 59L60 68Z" fill="${b.url('gaga')}" ${ciz(2)}/><path d="M57 59.6Q59 58.6 61 59" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity=".7" fill="none"/>`;
    g += {
      kucuk: `<path d="M56 71Q60 72.5 64 71" fill="none" ${ciz(2)}/>`,
      gulus: `<path d="M52 69Q60 76 68 69" fill="none" ${ciz(2.2)}/>`,
      kahkaha: `<path d="M51 68Q60 80 69 68Q60 72 51 68Z" fill="#C2413A" ${ciz(2)}/><path d="M55 73Q60 76 65 73" fill="none" stroke="#F49AA0" stroke-width="2" stroke-linecap="round"/>`
    }[pose.agiz];

    // explorer hat: brim, dome, turquoise band, gold star badge
    g += `<g class="gk-m-sapka"><ellipse cx="60" cy="25" rx="33" ry="7" fill="${b.url('sapka')}" ${ciz(2.4)}/>` +
      `<path d="M36 24Q36 2 60 1Q84 2 84 24Q72 28 60 28Q48 28 36 24Z" fill="${b.url('sapka')}" ${ciz(2.4)}/>` +
      `<path d="M36.6 18Q60 25 83.4 18L84 24Q60 31 36 24Z" fill="${b.url('serit')}" ${ciz(1.8)}/>` +
      `<path d="M44 8Q50 4 56 4" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>` +
      `<path d="${yildizYol(60, 21, 6.2)}" fill="${b.url('altin')}" ${ciz(1.5)}/></g>`;

    // the right wing at the chin (curious) goes over the face
    if (pose.sagOn) g += kanat(b, pose.sag, true, true, pose.sagOlcek || 1);

    // around: little effects
    if (duygu === 'merakli')
      g += `<g class="gk-m-efekt"><circle cx="104" cy="22" r="10" fill="${b.url('altin')}" ${ciz(2)}/>` +
        `<text x="104" y="27.5" text-anchor="middle" font-family="Nunito, Trebuchet MS, sans-serif" font-weight="900" font-size="15" fill="${OUT}">?</text>` +
        parilti(91, 10, 4) + parilti(114, 37, 3) + '</g>';
    if (duygu === 'gosteren')
      g += `<g class="gk-m-efekt">${parilti(116, 62, 5)}${parilti(108, 50, 3, '#FFFFFF')}</g>`;
    if (duygu === 'tesvik')
      g += `<g class="gk-m-efekt">${parilti(12, 46, 4, '#FFC98A')}${parilti(108, 44, 4, '#FFD27A')}<path d="M104 92c-3-4-9-1-6 4l6 5 6-5c3-5-3-8-6-4z" fill="${P.mercan}" ${ciz(1.4)} opacity=".9"/></g>`;
    if (duygu === 'sevinen')
      g += `<g class="gk-m-efekt">` +
        [[10, 30, 7], [110, 26, 8], [18, 88, 5], [104, 96, 6]].map(([x, y, r]) => `<path d="${yildizYol(x, y, r)}" fill="${b.url('altin')}" ${ciz(1.4)}/>`).join('') +
        '</g>';
    if (duygu === 'kutlayan') {
      const renk = [P.mercan, P.turkuazAcik, P.bal, P.yesil, '#8E7CC3', P.seftali];
      let k = '';
      [[8, 20, 20], [22, 6, -30], [98, 8, 40], [114, 30, -15], [6, 64, 50], [116, 70, -40], [16, 108, 25], [106, 112, -20]].forEach(([x, y, r], i) => {
        k += `<rect x="${x - 3}" y="${y - 1.6}" width="6" height="3.2" rx="1" fill="${renk[i % renk.length]}" transform="rotate(${r} ${x} ${y})"/>`;
      });
      k += [[16, 40, 6], [104, 50, 7], [92, 2, 4.5]].map(([x, y, r]) => `<path d="${yildizYol(x, y, r)}" fill="${b.url('altin')}" ${ciz(1.3)}/>`).join('');
      k += parilti(30, 4, 4) + parilti(112, 92, 4) + parilti(8, 88, 3.5, '#FFFFFF');
      g += `<g class="gk-m-efekt">${k}</g>`;
    }

    return svg('-10 -10 140 144', b, `<g filter="${golge}">${g}</g>`,
      { sinif: ('gk-maskot-svg ' + sinif).trim(), etiket: etiket || 'Bilge Baykuş', extra: ` data-duygu="${duygu}"` });
  }

  // Bilge as a painted picture: merakli, gosteren, tesvik, and sevinen for both sevinen and kutlayan (which hops twice)
  const RESIM = 'assets/images/genel-kultur/analog-saat/';
  const BILGE = { merakli: 'merakli', gosteren: 'gosteren', tesvik: 'tesvik', sevinen: 'sevinen', kutlayan: 'sevinen' };
  // 'dijital': Bilge holding a digital clock (the Dijital Saat island's opening and its finish, Bölüm 2)
  const DIJITAL = 'assets/images/genel-kultur/dijital-saat/';
  function maskot(duygu = 'merakli', opts = {}) {
    if (!DUYGULAR.includes(duygu) && duygu !== 'dijital') duygu = 'merakli';
    const { sinif = '', etiket = '' } = opts;
    const kutla = duygu === 'sevinen' || duygu === 'kutlayan' || duygu === 'dijital';
    const src = duygu === 'dijital' ? DIJITAL + 'bilge-dijital.webp' : `${RESIM}bilge-${BILGE[duygu]}.webp`;
    return `<img class="${esc(('ba-bilge gk-maskot-svg ' + (kutla ? 'is-celebrating ' : '') + sinif).trim())}" src="${src}"` +
      ` width="128" height="128" decoding="async" draggable="false" data-duygu="${duygu}" alt="${esc(etiket || 'Bilge Baykuş')}">`;
  }
  // the pictures Bilge changes between, and the workshop: fetched once, so a mood change never flickers
  let onYuklendi = false;
  function onYukle() {
    if (onYuklendi || typeof Image === 'undefined') return;
    onYuklendi = true;
    ['bilge-merakli', 'bilge-gosteren', 'bilge-sevinen', 'bilge-tesvik', 'sahne-atolye'].forEach(ad => { const i = new Image(); i.decoding = 'async'; i.src = RESIM + ad + '.webp'; });
  }

  // ---------------------------------------------------------------- icons (64 × 64)
  // each returns the body; b is the picture's paint box
  const IKON = {
    // ---- the four stages
    kesfet(b) {
      const pr = b.lin('pr', [[0, '#FFE7A0'], [0.5, '#E6B04A'], [1, '#A8741E']], 0, 0, 1, 0);
      const cam = b.rad('cam', [[0, '#D8F4F7'], [0.6, '#5FB3C0'], [1, '#226E7C']], 0.35, 0.3, 0.7);
      const tup = (x) => `<rect x="${x}" y="18" width="18" height="30" rx="7" fill="${pr}" ${ciz()}/><rect x="${x - 1.5}" y="40" width="21" height="10" rx="4" fill="#7A4B23" ${ciz(2)}/>` +
        `<ellipse cx="${x + 9}" cy="51" rx="8.2" ry="4.2" fill="${cam}" ${ciz(2)}/><path d="M${x + 4} 22V36" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>` +
        `<rect x="${x + 2}" y="12" width="14" height="8" rx="3" fill="#7A4B23" ${ciz(2)}/>`;
      return `<ellipse cx="32" cy="58" rx="22" ry="3" fill="${OUT}" opacity=".15"/>` + tup(8) + tup(38) +
        `<rect x="25" y="24" width="14" height="10" rx="3" fill="${pr}" ${ciz(2)}/><circle cx="32" cy="29" r="2.6" fill="#7A4B23"/>` + parilti(53, 10, 5);
    },
    ornek(b) {
      const isik = b.rad('isik', [[0, '#FFF1B0', 0.9], [1, '#FFF1B0', 0]]);
      const kart = b.lin('kart', [[0, '#FFFFFF'], [1, '#F6E8C8']]);
      const gok = b.lin('gok', [[0, '#9ED8EE'], [1, '#D8F0F6']]);
      return `<circle cx="32" cy="32" r="30" fill="${isik}"/>` +
        `<g transform="rotate(-14 22 34)"><rect x="8" y="14" width="28" height="36" rx="5" fill="${P.mercan}" ${ciz()}/><path d="${yildizYol(22, 32, 6)}" fill="#FFE08A"/></g>` +
        `<g transform="rotate(9 40 34)"><rect x="26" y="12" width="30" height="40" rx="5" fill="${kart}" ${ciz()}/>` +
        `<rect x="30" y="16" width="22" height="16" rx="3" fill="${gok}" stroke="#8FBFCB" stroke-width="1"/><circle cx="46" cy="21" r="3.4" fill="${P.bal}"/>` +
        `<path d="M30 32Q36 24 42 30Q46 26 52 32Z" fill="${P.yesil}"/><path d="M31 38H50M31 43H46" stroke="#C9AF80" stroke-width="2.4" stroke-linecap="round"/></g>` + parilti(56, 8, 5) + parilti(8, 54, 3.5);
    },
    birlikte(b) {
      const isik = b.rad('isik', [[0, '#C8F1EA', 0.9], [1, '#C8F1EA', 0]]);
      const pr = b.rad('pr', [[0, '#FFE9A8'], [0.6, '#E2B04C'], [1, '#A8741E']], 0.35, 0.3, 0.75);
      return `<circle cx="32" cy="32" r="31" fill="${isik}"/><circle cx="32" cy="32" r="22" fill="${pr}" ${ciz()}/><circle cx="32" cy="32" r="16.5" fill="#FFF8E6" stroke="#A8741E" stroke-width="1.4"/>` +
        `<path d="M32 13L35.5 28.5 51 32 35.5 35.5 32 51 28.5 35.5 13 32 28.5 28.5Z" fill="${P.turkuazAcik}" ${ciz(1.8)}/>` +
        `<path d="M32 16.5L35 29 32 32 29 29Z" fill="${P.mercan}"/><circle cx="32" cy="32" r="3" fill="${P.bal}" ${ciz(1.4)}/>` +
        `<path d="M18 22Q22 15 30 13" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>` + parilti(55, 9, 5) + parilti(9, 55, 3.5);
    },
    pekistir(b) {
      const al = b.rad('al', [[0, '#FFF1B0'], [0.6, P.bal], [1, '#C7851A']], 0.38, 0.32, 0.72);
      return `<path d="M18 4H30L38 28H26Z" fill="${P.turkuazAcik}" ${ciz(2.2)}/><path d="M46 4H34L26 28H38Z" fill="${P.mercan}" ${ciz(2.2)}/>` +
        `<circle cx="32" cy="40" r="18" fill="${al}" ${ciz()}/><circle cx="32" cy="40" r="12.5" fill="none" stroke="#C7851A" stroke-width="1.6"/>` +
        `<path d="${yildizYol(32, 40.5, 8)}" fill="#FFF6D2" ${ciz(1.6)}/><path d="M20 34Q22 27 29 24" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>` + parilti(54, 26, 4.5);
    },
    // ---- interface
    ses(b) {
      const g = b.lin('g', [[0, '#FFC98A'], [1, P.seftali]]);
      return `<path d="M8 25H18L32 13V51L18 39H8Z" fill="${g}" ${ciz()}/><path d="M11 28H17" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>` +
        `<path d="M40 24Q45 32 40 40" fill="none" ${ciz(3.4, P.turkuaz)}/><path d="M46 17Q56 32 46 47" fill="none" ${ciz(3.4, P.turkuaz)}/>`;
    },
    tekrar(b) {
      const g = b.lin('g', [[0, P.turkuazAcik], [1, P.turkuaz]]);
      return `<path d="M50 32A18 18 0 1 1 41 16.4" fill="none" stroke="${OUT}" stroke-width="10" stroke-linecap="round"/>` +
        `<path d="M50 32A18 18 0 1 1 41 16.4" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/>` +
        `<path d="M34 6L50 13 39 26Z" fill="${P.turkuazAcik}" ${ciz(2.2)}/><path d="M20 24Q24 18 30 17" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`;
    },
    ipucu(b) {
      const isik = b.rad('isik', [[0, '#FFF3B8', 0.95], [1, '#FFE08A', 0]]);
      const am = b.rad('am', [[0, '#FFFBE0'], [0.55, '#FFE27A'], [1, P.bal]], 0.4, 0.35, 0.7);
      return `<circle cx="32" cy="26" r="28" fill="${isik}"/>` +
        `<path d="M32 6C21 6 14 14 14 24C14 31 18 35 22 39C24 41 24 43 24 46H40C40 43 40 41 42 39C46 35 50 31 50 24C50 14 43 6 32 6Z" fill="${am}" ${ciz()}/>` +
        `<path d="M27 38Q27 28 32 24Q37 28 37 38" fill="none" stroke="${P.seftali}" stroke-width="2" stroke-linecap="round"/>` +
        `<rect x="23" y="46" width="18" height="6" rx="2" fill="#C9C2B2" ${ciz(2)}/><rect x="25" y="52" width="14" height="5" rx="2.5" fill="#A89F8C" ${ciz(2)}/>` +
        `<path d="M21 20Q23 13 30 11" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/>` +
        `<path d="M6 12L10 15M58 12L54 15M3 28H8M61 28H56" ${ciz(2.4, '#E8A42C')}/>`;
    },
    yildiz(b) {
      const al = b.rad('al', [[0, '#FFF4C0'], [0.6, '#FFC94A'], [1, '#E09A1C']], 0.4, 0.35, 0.7);
      return `<path d="${yildizYol(32, 34, 27, 13)}" fill="${al}" ${ciz(2.6)}/><path d="M22 26Q25 19 30 17" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>`;
    },
    yildizBos() {
      return `<path d="${yildizYol(32, 34, 27, 13)}" fill="#FBF3DE" ${ciz(2.6, '#C9AF80')}/><path d="${yildizYol(32, 34, 17, 8)}" fill="none" stroke="#EADCB8" stroke-width="2" stroke-linejoin="round"/>`;
    },
    kupa(b) {
      const al = b.lin('al', [[0, '#FFF1B0'], [0.45, P.bal], [1, '#C7851A']], 0, 0, 1, 0);
      return `<path d="M17 14H9Q7 28 21 30M47 14H55Q57 28 43 30" fill="none" ${ciz(3.2)}/><path d="M17 14H9Q7 28 21 30M47 14H55Q57 28 43 30" fill="none" stroke="${P.bal}" stroke-width="1.6" stroke-linecap="round"/>` +
        `<path d="M16 8H48V20Q48 38 32 40Q16 38 16 20Z" fill="${al}" ${ciz()}/><rect x="28" y="40" width="8" height="8" fill="${al}" ${ciz(2)}/>` +
        `<path d="M18 48H46L49 57H15Z" fill="${P.turkuaz}" ${ciz()}/><rect x="25" y="50.5" width="14" height="3.6" rx="1.4" fill="#FFE08A"/>` +
        `<path d="${yildizYol(32, 22, 6.5)}" fill="#FFF6D2" ${ciz(1.4)}/><path d="M21 13V24" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
    },
    ileri(b) {
      const g = b.lin('g', [[0, P.turkuazAcik], [1, P.turkuaz]]);
      return `<path d="M8 25H32V12L56 32 32 52V39H8Z" fill="${g}" ${ciz(2.6)}/><path d="M12 29H33M35 18L48 29" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`;
    },
    geri(b) {
      const g = b.lin('g', [[0, P.turkuazAcik], [1, P.turkuaz]]);
      return `<path d="M56 25H32V12L8 32 32 52V39H56Z" fill="${g}" ${ciz(2.6)}/><path d="M52 29H31M29 18L16 29" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`;
    },
    tik(b) {
      const g = b.rad('g', [[0, '#5CC489'], [1, P.yesil]], 0.38, 0.32, 0.75);
      return `<circle cx="32" cy="32" r="26" fill="${g}" ${ciz(2.6)}/><path d="M19 33L28 42 46 22" fill="none" stroke="#FFFFFF" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M14 26Q17 16 27 12" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5"/>`;
    },
    defter(b) {
      const d = b.lin('d', [[0, '#A8693A'], [1, '#6E3F1E']], 0, 0, 1, 1);
      const pr = b.rad('pr', [[0, '#FFE9A8'], [1, '#B98226']], 0.4, 0.35, 0.7);
      return `<rect x="15" y="9" width="38" height="48" rx="4" fill="#F7EBCF" ${ciz(2)}/><rect x="11" y="6" width="38" height="50" rx="5" fill="${d}" ${ciz()}/>` +
        `<path d="M17 6V56" stroke="#5A3218" stroke-width="2" stroke-dasharray="3 3"/><rect x="44" y="26" width="13" height="10" rx="3" fill="#5A3218" ${ciz(2)}/>` +
        `<circle cx="51" cy="31" r="2.2" fill="${P.bal}"/><circle cx="31" cy="27" r="9" fill="${pr}" ${ciz(1.8)}/>` +
        `<path d="M31 20.5L33 27 31 33.5 29 27Z" fill="${P.mercan}"/><path d="M15 12Q22 9 28 10" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>`;
    },
    sandik(b) {
      const t = b.lin('t', [[0, '#C57E43'], [1, '#8A5226']]);
      const al = b.lin('al', [[0, '#FFE7A0'], [1, '#D19A2E']]);
      return `<ellipse cx="32" cy="57" rx="26" ry="3" fill="${OUT}" opacity=".15"/>` +
        `<path d="M8 28Q8 10 32 10Q56 10 56 28Z" fill="${t}" ${ciz()}/><rect x="8" y="28" width="48" height="27" rx="3" fill="${t}" ${ciz()}/>` +
        `<path d="M16 12V55M48 12V55" stroke="${al}" stroke-width="5"/><path d="M16 12V55M48 12V55" fill="none" stroke="${OUT}" stroke-width="1" opacity=".5"/>` +
        `<path d="M8 28H56" stroke="${al}" stroke-width="4"/><rect x="26" y="24" width="12" height="14" rx="3" fill="${al}" ${ciz(2)}/>` +
        `<circle cx="32" cy="30" r="2" fill="${OUT}"/><path d="M32 31V34" ${ciz(2)}/>` +
        `<path d="M12 22Q14 15 22 13" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".4"/>` + parilti(56, 8, 5) + parilti(6, 10, 3);
    },
    bayrak(b) {
      const f = b.lin('f', [[0, '#F28A6C'], [1, P.mercan]], 0, 0, 1, 1);
      return `<ellipse cx="18" cy="58" rx="11" ry="3" fill="${OUT}" opacity=".15"/><rect x="15" y="6" width="5" height="52" rx="2.5" fill="#A86C36" ${ciz(2)}/><circle cx="17.5" cy="6" r="3.6" fill="${P.bal}" ${ciz(1.6)}/>` +
        `<path d="M20 10Q32 5 40 11Q48 16 58 11V35Q48 40 40 34Q32 28 20 34Z" fill="${f}" ${ciz()}/>` +
        `<path d="${yildizYol(38, 22, 6)}" fill="#FFF1B8"/><path d="M24 14Q30 11 35 12" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>`;
    },

    // ---- time of day (little framed scenes)
    sabah(b) {
      const gok = b.lin('gok', [[0, '#FFC6C2'], [0.55, '#FFE3A6'], [1, '#FFF4D2']]);
      const gun = b.rad('gun', [[0, '#FFF6C8'], [0.6, '#FFC94A'], [1, '#F29B2C']], 0.45, 0.4, 0.6);
      return sahneKutu(b, gok, `<circle cx="32" cy="44" r="18" fill="${b.rad('hale', [[0, '#FFF1B0', 0.9], [1, '#FFF1B0', 0]])}"/>` +
        `<circle cx="32" cy="42" r="11" fill="${gun}" ${ciz(2)}/>` +
        `<path d="M32 22V26M18 30L21 32.5M46 30L43 32.5M12 40H16M52 40H48" ${ciz(2.2, '#E8902A')}/>` +
        `<path d="M-2 50Q14 38 30 47Q46 37 66 48V66H-2Z" fill="#7CC47A" ${ciz(2)}/><path d="M-2 56Q20 48 38 56Q52 51 66 56V66H-2Z" fill="${P.yesil}" ${ciz(2)}/>` +
        bulut(50, 14, 0.3, '#FFFFFF', 0.85));
    },
    ogle(b) {
      const gok = b.lin('gok', [[0, '#5BB8E6'], [1, '#BFE6F5']]);
      const gun = b.rad('gun', [[0, '#FFFBD8'], [0.55, '#FFD84A'], [1, '#F5B21E']], 0.42, 0.38, 0.62);
      let isin = '';
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; isin += `M${(32 + Math.cos(a) * 15).toFixed(1)} ${(20 + Math.sin(a) * 15).toFixed(1)}L${(32 + Math.cos(a) * 20).toFixed(1)} ${(20 + Math.sin(a) * 20).toFixed(1)}`; }
      return sahneKutu(b, gok, `<path d="${isin}" ${ciz(2.6, '#F0A21E')}/><circle cx="32" cy="20" r="11" fill="${gun}" ${ciz(2)}/><path d="M26 16Q28 12 32 11" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>` +
        bulut(13, 40, 0.42) + bulut(50, 44, 0.36) + `<path d="M-2 56Q20 50 40 56Q54 52 66 55V66H-2Z" fill="#7CC47A" ${ciz(2)}/>`);
    },
    ogledenSonra(b) {
      const gok = b.lin('gok', [[0, '#8CCBE8'], [0.7, '#D6ECF0'], [1, '#FFE6B4']]);
      const gun = b.rad('gun', [[0, '#FFF0BC'], [0.6, '#FFB84A'], [1, '#E98A22']], 0.42, 0.38, 0.62);
      return sahneKutu(b, gok, `<circle cx="44" cy="30" r="17" fill="${b.rad('hale', [[0, '#FFE2A0', 0.9], [1, '#FFE2A0', 0]])}"/><circle cx="44" cy="30" r="10" fill="${gun}" ${ciz(2)}/>` +
        bulut(16, 18, 0.34, '#FFFFFF', 0.9) + `<path d="M-2 50Q16 42 34 50Q50 44 66 50V66H-2Z" fill="#94C96E" ${ciz(2)}/>` +
        `<path d="M-2 57Q22 52 40 57Q54 54 66 57V66H-2Z" fill="#C9A55A" ${ciz(2)}/>`);
    },
    aksam(b) {
      const gok = b.lin('gok', [[0, '#7A5AA6'], [0.45, '#E57C7C'], [1, '#FFB45C']]);
      const gun = b.rad('gun', [[0, '#FFE4A0'], [1, '#F27A2E']], 0.45, 0.4, 0.6);
      const fen = b.rad('fen', [[0, '#FFF3B8', 0.95], [1, '#FFD27A', 0]]);
      return sahneKutu(b, gok, `<circle cx="22" cy="48" r="12" fill="${gun}" ${ciz(2)}/>` + parilti(48, 10, 2.6, '#FFF3C4') + parilti(30, 8, 2, '#FFF3C4') +
        `<path d="M-2 50Q18 44 36 50Q50 46 66 50V66H-2Z" fill="#5E4A7A" ${ciz(2)}/>` +
        `<circle cx="48" cy="24" r="12" fill="${fen}"/><path d="M48 31V58" ${ciz(3.2, '#3B3550')}/><path d="M43 58H53" ${ciz(3, '#3B3550')}/>` +
        `<path d="M43 20H53L51 30H45Z" fill="#FFE27A" ${ciz(2, '#3B3550')}/><path d="M42 20H54L48 15Z" fill="#3B3550" ${ciz(1.8, '#3B3550')}/>`);
    },
    gece(b) {
      const gok = b.lin('gok', [[0, '#1C2752'], [1, '#3D4C86']]);
      const ay = b.rad('ay', [[0, '#FFFBE0'], [1, '#FFE27A']], 0.4, 0.4, 0.7);
      const hale = b.rad('hale', [[0, '#FFF3B8', 0.55], [1, '#FFF3B8', 0]]);
      return sahneKutu(b, gok, `<circle cx="28" cy="28" r="22" fill="${hale}"/>` +
        `<path d="M34 10A18 18 0 1 0 44 42A14 14 0 1 1 34 10Z" fill="${ay}" ${ciz(2)}/>` +
        `<circle cx="22.5" cy="26" r="1.6" fill="${OUT}"/><path d="M20 33Q24 36 28 33" fill="none" ${ciz(1.6)}/><ellipse cx="19" cy="30" rx="2.4" ry="1.4" fill="${P.pembe}" opacity=".7"/>` +
        [[50, 12, 4], [56, 30, 3], [10, 50, 2.6], [44, 50, 2.4]].map(([x, y, s]) => parilti(x, y, s, '#FFF3C4')).join('') +
        `<path d="${yildizYol(50, 12, 3.2)}" fill="#FFE27A"/>`);
    },

    // ---- daily life
    kahvalti(b) {
      const masa = b.lin('masa', [[0, '#FFF4DC'], [1, '#F2DDB0']]);
      const cay = b.lin('cay', [[0, '#E8823A'], [1, '#B4451C']]);
      return sahneKutu(b, masa, `<path d="M-2 4L18 4 4 22Z" fill="#FFE9A0" opacity=".7"/><path d="M4 2L8 10M14 2L12 10M2 12L9 13" ${ciz(2, '#F0B23A')}/>` +
        `<ellipse cx="26" cy="42" rx="20" ry="11" fill="#FFFFFF" ${ciz(2.2)}/><ellipse cx="26" cy="41" rx="14" ry="7" fill="#F4F1EA" stroke="#D7CDBA" stroke-width="1"/>` +
        `<ellipse cx="21" cy="40" rx="6.5" ry="5" fill="#FFFFFF" ${ciz(1.6)}/><circle cx="21" cy="40" r="2.8" fill="${P.bal}"/>` +
        `<path d="M27 36Q34 33 38 38Q37 44 30 44Q26 42 27 36Z" fill="#E5B06A" ${ciz(1.6)}/><circle cx="16" cy="45" r="2.2" fill="${P.yesil}"/><circle cx="33" cy="46" r="2" fill="${P.mercan}"/>` +
        `<path d="M46 22H58L56 44Q52 48 48 44Z" fill="${cay}" ${ciz(2.2)}/><path d="M46 22H58L57.4 28H46.6Z" fill="#FFFFFF" opacity=".35"/>` +
        `<ellipse cx="52" cy="47" rx="9" ry="2.6" fill="#FFFFFF" ${ciz(1.8)}/><path d="M50 18Q48 14 50 10M55 18Q53 14 55 10" ${ciz(1.6, '#C9AF80')} fill="none"/>`);
    },
    okul(b) {
      const gok = b.lin('gok', [[0, '#9FD6EF'], [1, '#DDF1F7']]);
      const duvar = b.lin('duvar', [[0, '#FFF1C6'], [1, '#F3D98E']]);
      const cati = b.lin('cati', [[0, '#5D9BD6'], [1, '#2F6EAE']]);
      return sahneKutu(b, gok, `<path d="M-2 54H66V66H-2Z" fill="#8CCB76"/><rect x="8" y="26" width="48" height="30" fill="${duvar}" ${ciz(2.2)}/>` +
        `<path d="M4 28L32 10 60 28Z" fill="${cati}" ${ciz(2.2)}/><circle cx="32" cy="20" r="4" fill="#FFFFFF" ${ciz(1.6)}/><path d="M32 18V20.4L33.6 21.2" ${ciz(1.2)} fill="none"/>` +
        [13, 21, 39, 47].map(x => `<rect x="${x}" y="32" width="6" height="7" rx="1" fill="#BFE5F5" ${ciz(1.6)}/>`).join('') +
        `<rect x="27" y="40" width="10" height="16" rx="2" fill="#2F6EAE" ${ciz(2)}/><path d="M32 40V56" stroke="#FFFFFF" stroke-width="1" opacity=".5"/>` +
        `<path d="M54 26V6" ${ciz(1.8)}/><path d="M54 7H62L60 10 62 13H54Z" fill="${P.mercan}" ${ciz(1.4)}/>` + bulut(14, 12, 0.26));
    },
    ev(b) {
      const gok = b.lin('gok', [[0, '#A7DCF2'], [1, '#E3F4F8']]);
      const duvar = b.lin('duvar', [[0, '#FFE69A'], [1, '#F4C95A']]);
      const cati = b.lin('cati', [[0, '#EF7458'], [1, '#C4482F']]);
      return sahneKutu(b, gok, `<path d="M-2 54H66V66H-2Z" fill="#8CCB76"/><rect x="42" y="12" width="7" height="12" fill="#B46A44" ${ciz(1.8)}/>` +
        `<rect x="14" y="28" width="36" height="28" fill="${duvar}" ${ciz(2.2)}/><path d="M9 30L32 11 55 30Z" fill="${cati}" ${ciz(2.2)}/>` +
        `<rect x="19" y="34" width="10" height="9" rx="1.5" fill="#BFE5F5" ${ciz(1.8)}/><path d="M24 34V43M19 38.5H29" stroke="${OUT}" stroke-width="1.2"/>` +
        `<rect x="35" y="38" width="10" height="18" rx="4" fill="#A0582E" ${ciz(2)}/><circle cx="42.5" cy="47" r="1.2" fill="${P.bal}"/>` +
        `<circle cx="10" cy="54" r="3" fill="${P.pembe}" ${ciz(1.2)}/><circle cx="56" cy="54" r="3" fill="${P.bal}" ${ciz(1.2)}/>` + bulut(16, 12, 0.24));
    },
    park(b) {
      const gok = b.lin('gok', [[0, '#A7DCF2'], [1, '#E6F5F2']]);
      const agac = b.rad('agac', [[0, '#7FD17C'], [1, '#2F8A4E']], 0.4, 0.35, 0.7);
      return sahneKutu(b, gok, `<path d="M-2 46Q30 40 66 46V66H-2Z" fill="#8CCB76" ${ciz(2)}/>` +
        `<rect x="14" y="30" width="6" height="20" rx="2" fill="#9A6232" ${ciz(1.8)}/><circle cx="17" cy="22" r="13" fill="${agac}" ${ciz(2)}/>` +
        `<circle cx="12" cy="19" r="2" fill="${P.mercan}"/><circle cx="22" cy="24" r="2" fill="${P.mercan}"/><path d="M9 16Q12 11 17 10" stroke="#FFFFFF" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".5"/>` +
        `<rect x="31" y="38" width="26" height="4" rx="1.5" fill="#C98A4B" ${ciz(1.6)}/><rect x="31" y="44" width="26" height="4" rx="1.5" fill="#C98A4B" ${ciz(1.6)}/>` +
        `<path d="M34 48V54M54 48V54" ${ciz(2.2)}/>` +
        [[8, 56, P.pembe], [26, 58, P.bal], [44, 58, '#B49BE0'], [60, 56, P.mercan]].map(([x, y, c]) => `<path d="M${x} ${y + 4}V${y}" ${ciz(1.4, P.yesil)}/><circle cx="${x}" cy="${y}" r="2.6" fill="${c}" ${ciz(1.2)}/>`).join('') + bulut(48, 14, 0.26));
    },
    uyku(b) {
      const oda = b.lin('oda', [[0, '#3A4A80'], [1, '#5A6AA6']]);
      const yorgan = b.lin('yorgan', [[0, '#6E8BD6'], [1, '#3E5AA8']]);
      const lamba = b.rad('lamba', [[0, '#FFF3B8', 0.95], [1, '#FFD27A', 0]]);
      return sahneKutu(b, oda, `<circle cx="52" cy="22" r="18" fill="${lamba}"/><path d="M45 14H59L56 26H48Z" fill="#FFE08A" ${ciz(1.8)}/><path d="M52 26V38M47 38H57" ${ciz(2)}/>` +
        `<rect x="2" y="38" width="62" height="14" rx="4" fill="#A86C36" ${ciz(2)}/>` +
        `<path d="M6 30Q6 22 16 22H30Q36 22 36 30Q36 36 30 36H12Q6 36 6 30Z" fill="#FFFFFF" ${ciz(2)}/>` +
        `<path d="M22 34Q40 28 62 34V46H22Z" fill="${yorgan}" ${ciz(2)}/>` +
        [[32, 39], [44, 37], [54, 41]].map(([x, y]) => `<path d="${yildizYol(x, y, 3)}" fill="#FFE27A"/>`).join('') +
        `<text x="10" y="16" font-family="Nunito, sans-serif" font-weight="900" font-size="9" fill="#DCE3FF" opacity=".9">z</text><text x="16" y="10" font-family="Nunito, sans-serif" font-weight="900" font-size="7" fill="#DCE3FF" opacity=".7">z</text>`);
    },
    market(b) {
      const gok = b.lin('gok', [[0, '#A7DCF2'], [1, '#FFF4DC']]);
      const tezgah = b.lin('tezgah', [[0, '#D99A5B'], [1, '#A4652F']]);
      let tente = '';
      for (let i = 0; i < 6; i++) tente += `<path d="M${4 + i * 9.3} 14H${13.3 + i * 9.3}V24Q${8.65 + i * 9.3} 30 ${4 + i * 9.3} 24Z" fill="${i % 2 ? '#FFFDF6' : P.mercan}" ${ciz(1.6)}/>`;
      return sahneKutu(b, gok, `<path d="M6 24V48M58 24V48" ${ciz(2.6)}/><path d="M4 8H60L60 14H4Z" fill="${P.mercan}" ${ciz(2)}/>` + tente +
        `<rect x="4" y="44" width="56" height="16" rx="2" fill="${tezgah}" ${ciz(2)}/><path d="M4 49H60" stroke="#8A5226" stroke-width="1.4"/>` +
        `<path d="M14 36H42L39 46H17Z" fill="#E0B070" ${ciz(1.8)}/><path d="M18 36Q28 26 38 36" fill="none" ${ciz(1.8)}/>` +
        `<circle cx="21" cy="35" r="4.4" fill="#E5463A" ${ciz(1.4)}/><circle cx="29" cy="34" r="4.4" fill="${P.seftali}" ${ciz(1.4)}/><circle cx="37" cy="35" r="4" fill="#9CCB4A" ${ciz(1.4)}/>` +
        `<path d="M21 30.6V29" ${ciz(1.4)}/><circle cx="50" cy="38" r="5" fill="${P.bal}" ${ciz(1.4)}/><path d="M50 33Q53 30 55 32" fill="none" ${ciz(1.4, P.yesil)}/>`);
    },
    saatKulesi(b) {
      const gok = b.lin('gok', [[0, '#A7DCF2'], [1, '#E6F5F2']]);
      const tas = b.lin('tas', [[0, '#F2DDB0'], [1, '#D4B47A']], 0, 0, 1, 0);
      const cati = b.lin('cati', [[0, '#EF7458'], [1, '#B94329']]);
      return sahneKutu(b, gok, `<path d="M-2 56H66V66H-2Z" fill="#8CCB76"/><rect x="20" y="24" width="24" height="34" fill="${tas}" ${ciz(2.2)}/>` +
        `<path d="M20 34H44M20 44H44M32 34V44M26 44V58M38 44V58M26 24V34M38 24V34" stroke="#B9965A" stroke-width="1.2"/>` +
        `<rect x="17" y="21" width="30" height="5" rx="1.5" fill="#E6C88E" ${ciz(1.8)}/><path d="M16 22L32 4 48 22Z" fill="${cati}" ${ciz(2.2)}/><circle cx="32" cy="3" r="2" fill="${P.bal}" ${ciz(1.2)}/>` +
        `<circle cx="32" cy="35" r="7.5" fill="#FFFDF6" ${ciz(2)}/><path d="M32 35V30.4M32 35L35.4 36.6" ${ciz(1.8)}/>` +
        `<rect x="28" y="48" width="8" height="10" rx="4" fill="#8A5226" ${ciz(1.6)}/>` + bulut(54, 14, 0.24) + bulut(8, 34, 0.2));
    }
  };

  // a rounded little scene frame: clipped background + content + outline
  function sahneKutu(b, zemin, icerik) {
    const k = b.klip('kutu', '<rect x="2" y="2" width="60" height="60" rx="13"/>');
    return `<g clip-path="${k}"><rect x="0" y="0" width="64" height="64" fill="${zemin}"/>${icerik}</g>` +
      `<rect x="2" y="2" width="60" height="60" rx="13" fill="none" ${ciz(2.6)}/>` +
      `<path d="M8 12Q9 7 14 6" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".55"/>`;
  }

  // the Bölüm 1 interface icons (48 × 48, warm cocoa outlines; assets/images/genel-kultur/ui/ holds them as files)
  const UI = {
    yildiz: '<path d="M24 5 L29.6 16.4 L42.2 18.2 L33.1 27.1 L35.2 39.6 L24 33.7 L12.8 39.6 L14.9 27.1 L5.8 18.2 L18.4 16.4 Z" fill="#FFB703" stroke="#4A3728" stroke-width="3" stroke-linejoin="round"/><path d="M24 10 L27 17" stroke="#FFF8E1" stroke-width="2.5" stroke-linecap="round"/>',
    yildizBos: '<path d="M24 5 L29.6 16.4 L42.2 18.2 L33.1 27.1 L35.2 39.6 L24 33.7 L12.8 39.6 L14.9 27.1 L5.8 18.2 L18.4 16.4 Z" fill="#F0E4D2" stroke="#B59B82" stroke-width="3" stroke-linejoin="round"/>',
    ipucu: '<path d="M24 7 C16 7 11 13 11 20 C11 25 14 28 17 31 L17 35 H31 L31 31 C34 28 37 25 37 20 C37 13 32 7 24 7 Z" fill="#FFE082" stroke="#4A3728" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="35" width="12" height="6" rx="3" fill="#D4A373" stroke="#4A3728" stroke-width="2.6"/><path d="M18 16 C18 13 21 11 24 11" stroke="#FFFDF7" stroke-width="2.6" stroke-linecap="round"/>',
    ses: '<path d="M10 19 H17 L27 11 V37 L17 29 H10 C8.3 29 7 27.7 7 26 V22 C7 20.3 8.3 19 10 19 Z" fill="#4EA8DE" stroke="#4A3728" stroke-width="3" stroke-linejoin="round"/><path d="M33 17 C36 20 36 28 33 31" stroke="#4A3728" stroke-width="3" stroke-linecap="round"/><path d="M38 13 C43 18 43 30 38 35" stroke="#2EC4B6" stroke-width="3" stroke-linecap="round"/>',
    tekrar: '<path d="M37 24 A13 13 0 1 1 33 14.5" stroke="#4A3728" stroke-width="3.6" stroke-linecap="round"/><path d="M33 8 V16 H25" stroke="#4A3728" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  const ADLAR = [...new Set([...Object.keys(IKON), ...Object.keys(UI)])];
  // the Dijital Saat island's painted daily-life pictures (Bölüm 2), with opts.resim
  const GUNLUK = { kahvalti: 'ikon-kahvalti', okul: 'ikon-okul', park: 'ikon-park', uyku: 'ikon-uyku', gece: 'ikon-uyku' };
  function ikon(ad, opts = {}) {
    const { sinif = '', etiket = '' } = opts;
    if (opts.resim && GUNLUK[ad]) return `<img class="${esc(('gk-ikon ba-daily-icon ' + sinif).trim())}" src="${DIJITAL}${GUNLUK[ad]}.webp" width="384" height="384"` +
      ` decoding="async" draggable="false" data-ikon="${ad}" ` + (etiket ? `alt="${esc(etiket)}">` : 'alt="" aria-hidden="true">');
    if (UI[ad]) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" class="${esc(('gk-ikon ' + sinif).trim())}"` +
      (etiket ? ` role="img" aria-label="${esc(etiket)}"` : ' aria-hidden="true" focusable="false"') + ` data-ikon="${ad}">${UI[ad]}</svg>`;
    const fn = IKON[ad] || IKON.yildiz;
    const b = boya(yeniKimlik());
    return svg('0 0 64 64', b, fn(b), { sinif: ('gk-ikon ' + sinif).trim(), etiket, extra: ` data-ikon="${IKON[ad] ? ad : 'yildiz'}"` });
  }

  // ---------------------------------------------------------------- wide scene backgrounds (800 × 420)
  // the middle stays calm; the details live on the horizon and at the edges
  const VAKIT_GOK = {
    sabah: [[0, '#FFC9C0'], [0.5, '#FFE2A8'], [1, '#FFF4D8']],
    gunduz: [[0, '#6EC3EA'], [0.6, '#BDE6F4'], [1, '#EAF7F7']],
    ogledenSonra: [[0, '#86C6E6'], [0.6, '#D8ECEE'], [1, '#FFE4B0']],
    aksam: [[0, '#6E5AA0'], [0.45, '#E07D86'], [1, '#FFB65C']],
    gece: [[0, '#16204A'], [0.7, '#2F3D78'], [1, '#46548E']]
  };

  function tepeler(b, renk1, renk2, renk3, golgeli = true) {
    return `<path d="M0 292Q90 238 190 270Q290 228 400 262Q510 226 610 258Q710 232 800 268V420H0Z" fill="${renk1}" ${golgeli ? ciz(2.4) : ''} opacity=".95"/>` +
      `<path d="M0 318Q120 282 250 308Q370 278 520 304Q650 282 800 300V420H0Z" fill="${renk2}" ${golgeli ? ciz(2.4) : ''}/>` +
      `<path d="M0 352Q200 330 400 344Q600 330 800 350V420H0Z" fill="${renk3}" ${golgeli ? ciz(2.4) : ''}/>`;
  }
  const agacKucuk = (x, y, s, renk) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="16" rx="2" fill="#8E5A2C" ${ciz(1.8)}/><circle cx="0" cy="-6" r="14" fill="${renk}" ${ciz(2)}/><path d="M-8-12Q-5-17 0-18" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".4"/></g>`;

  // the painted scenes (16:9, their middle left calm for the clock and the words)
  // set 'dijital' (the Dijital Saat island): the open air (gunduz) is its sunny island meadow
  function sahneResmi(tema, vakit, set) {
    if (set === 'dijital' && tema === 'gunduz') return DIJITAL + 'sahne-gunduz-cayir';
    if (tema === 'atolye') return RESIM + 'sahne-atolye';
    const v = tema === 'oda' ? (VAKIT_GOK[vakit] ? vakit : 'gunduz') : tema;
    if (v === 'sabah' || v === 'gunduz') return RESIM + 'sahne-sabah-gunduz';
    if (v === 'ogledenSonra') return RESIM + 'sahne-ogleden-sonra';
    if (v === 'aksam' || v === 'gece') return RESIM + 'sahne-aksam-gece';
    return '';
  }
  function sahneArka(tema = 'gunduz', secenek = {}) {
    const resim = secenek?.resim ? sahneResmi(tema, secenek.vakit, secenek.resim) : '';
    if (resim) return `<img class="gk-arka-resim" src="${resim}.webp" alt="" aria-hidden="true" width="1280" height="720" decoding="async" draggable="false">`;
    const b = boya(yeniKimlik());
    let g = '';
    const gokGrad = list => b.lin('gok' + Math.random().toString(36).slice(2, 5), list);

    if (tema === 'gunduz' || tema === 'sabah' || tema === 'aksam' || tema === 'gece') {
      g += `<rect width="800" height="420" fill="${gokGrad(VAKIT_GOK[tema])}"/>`;
      if (tema === 'gunduz') {
        const gun = b.rad('gun', [[0, '#FFFBD8'], [0.55, '#FFD84A'], [1, '#F5B21E']], 0.42, 0.38, 0.62);
        g += `<circle cx="690" cy="78" r="70" fill="${b.rad('hale', [[0, '#FFF6C8', 0.8], [1, '#FFF6C8', 0]])}"/><circle cx="690" cy="78" r="36" fill="${gun}" ${ciz(2.6)}/>` +
          `<path d="M672 62Q678 52 690 50" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
        g += bulut(110, 70, 1.5) + bulut(260, 44, 0.9, '#FFFFFF', 0.85) + bulut(560, 60, 1.1, '#FFFFFF', 0.9);
        g += tepeler(b, '#A9D99A', '#7CC47A', '#F6EBCF');
        g += agacKucuk(60, 300, 1.4, '#55B36A') + agacKucuk(110, 312, 1.1, '#3F9F5E') + agacKucuk(735, 296, 1.5, '#55B36A') + agacKucuk(690, 312, 1.05, '#3F9F5E');
      } else if (tema === 'sabah') {
        const gun = b.rad('gun', [[0, '#FFF6C8'], [0.6, '#FFC94A'], [1, '#F29B2C']], 0.45, 0.4, 0.6);
        g += `<circle cx="400" cy="270" r="190" fill="${b.rad('hale', [[0, '#FFF1B0', 0.85], [1, '#FFE0B0', 0]])}"/><circle cx="400" cy="262" r="54" fill="${gun}" ${ciz(2.6)}/>`;
        g += bulut(130, 90, 1.2, '#FFF4EC', 0.9) + bulut(660, 70, 1.3, '#FFF4EC', 0.9);
        g += tepeler(b, '#B6DE8E', '#86CA72', '#F8EED4');
        g += agacKucuk(52, 304, 1.3, '#62B96C') + agacKucuk(750, 300, 1.4, '#62B96C');
      } else if (tema === 'aksam') {
        const gun = b.rad('gun', [[0, '#FFE4A0'], [1, '#F27A2E']], 0.45, 0.4, 0.6);
        g += `<circle cx="160" cy="270" r="130" fill="${b.rad('hale', [[0, '#FFD08A', 0.8], [1, '#FFB070', 0]])}"/><circle cx="160" cy="276" r="48" fill="${gun}" ${ciz(2.6)}/>`;
        g += [[520, 60, 6], [610, 110, 4.5], [700, 48, 5], [440, 92, 3.5], [760, 130, 3.5]].map(([x, y, s]) => parilti(x, y, s, '#FFF3C4')).join('');
        g += bulut(600, 170, 1.1, '#F6A6A0', 0.6);
        g += tepeler(b, '#8E6A9E', '#6C5288', '#4E3D6E');
        // a warm street lamp at the right edge
        g += `<circle cx="728" cy="214" r="46" fill="${b.rad('fen', [[0, '#FFF3B8', 0.9], [1, '#FFD27A', 0]])}"/><path d="M728 228V348" ${ciz(5, '#2E2840')}/><path d="M712 348H744" ${ciz(5, '#2E2840')}/>` +
          `<path d="M714 200H742L737 228H719Z" fill="#FFE27A" ${ciz(2.6, '#2E2840')}/><path d="M710 200H746L728 186Z" fill="#2E2840" ${ciz(2.4, '#2E2840')}/>`;
      } else {
        const ay = b.rad('ay', [[0, '#FFFBE0'], [1, '#FFE27A']], 0.4, 0.4, 0.7);
        g += `<circle cx="660" cy="92" r="90" fill="${b.rad('hale', [[0, '#FFF3B8', 0.45], [1, '#FFF3B8', 0]])}"/>` +
          `<path d="M674 44A52 52 0 1 0 706 136A40 40 0 1 1 674 44Z" fill="${ay}" ${ciz(2.6)}/>` +
          `<circle cx="648" cy="88" r="4" fill="${OUT}"/><path d="M640 106Q650 114 660 106" fill="none" ${ciz(3)}/><ellipse cx="636" cy="98" rx="6" ry="3.6" fill="${P.pembe}" opacity=".6"/>`;
        const yild = [[60, 50], [150, 110], [240, 40], [330, 90], [430, 36], [520, 80], [560, 150], [90, 170], [760, 60], [780, 180], [300, 160]];
        g += yild.map(([x, y], i) => i % 3 === 0 ? `<path d="${yildizYol(x, y, 6)}" fill="#FFE27A" class="gk-yildiz-parla" style="--i:${i}"/>` : parilti(x, y, 4 + (i % 2) * 2, '#FFF3C4')).join('');
        g += tepeler(b, '#2F3C6A', '#24305A', '#1C2648');
        // little houses with warm windows on the horizon
        for (const [x, s] of [[70, 1], [140, 0.8], [690, 1.05], [752, 0.85]])
          g += `<g transform="translate(${x} 300) scale(${s})"><rect x="-20" y="-24" width="40" height="30" fill="#1A2242" ${ciz(2, '#10172E')}/><path d="M-25-22L0-42 25-22Z" fill="#141B36" ${ciz(2, '#10172E')}/>` +
            `<rect x="-11" y="-16" width="9" height="9" rx="1.5" fill="#FFD66B"/><rect x="3" y="-16" width="9" height="9" rx="1.5" fill="#FFC24A"/></g>`;
      }
      // a soft cream ground band so the middle stays calm
      g += `<rect y="384" width="800" height="36" fill="${tema === 'gece' ? '#1C2648' : tema === 'aksam' ? '#4E3D6E' : '#F6EBCF'}"/>`;
    } else if (tema === 'oda') {
      const vakit = VAKIT_GOK[secenek.vakit] ? secenek.vakit : 'gunduz';
      const duvar = b.lin('duvar', [[0, '#FFF1DE'], [1, '#FBDDC4']]);
      const zemin = b.lin('zemin', [[0, '#D39A62'], [1, '#A86C36']]);
      const gok = b.lin('pgok', VAKIT_GOK[vakit]);
      const isikRenk = { sabah: '#FFD9A0', gunduz: '#FFF3C4', ogledenSonra: '#FFD27A', aksam: '#FFA86A', gece: '#8FA0E0' }[vakit];
      const isik = b.lin('isik', [[0, isikRenk, vakit === 'gece' ? 0.18 : 0.42], [1, isikRenk, 0]], 0, 0, 1, 1);
      const klip = b.klip('pen', '<rect x="62" y="56" width="176" height="148" rx="6"/>');
      g += `<rect width="800" height="420" fill="${duvar}"/>`;
      if (vakit === 'gece' || vakit === 'aksam') g += `<rect width="800" height="420" fill="${vakit === 'gece' ? '#2A3466' : '#8A5A6A'}" opacity="${vakit === 'gece' ? 0.28 : 0.12}"/>`;
      g += `<path d="M0 300H800" stroke="#E9C7A6" stroke-width="3"/>`;
      // window
      let manzara = `<rect x="62" y="56" width="176" height="148" fill="${gok}"/>`;
      if (vakit === 'gece') manzara += `<path d="M196 74A20 20 0 1 0 210 110A16 16 0 1 1 196 74Z" fill="#FFF3B8" ${ciz(2)}/>` + parilti(100, 84, 4, '#FFF3C4') + parilti(140, 120, 3, '#FFF3C4') + parilti(170, 70, 3, '#FFF3C4');
      else if (vakit === 'aksam') manzara += `<circle cx="120" cy="176" r="24" fill="#FFB054" ${ciz(2)}/>` + parilti(196, 80, 3.5, '#FFF3C4');
      else if (vakit === 'sabah') manzara += `<circle cx="150" cy="190" r="26" fill="#FFC94A" ${ciz(2)}/>` + bulut(110, 90, 0.6, '#FFF4EC');
      else if (vakit === 'ogledenSonra') manzara += `<circle cx="190" cy="120" r="20" fill="#FFB84A" ${ciz(2)}/>` + bulut(110, 90, 0.6);
      else manzara += `<circle cx="196" cy="88" r="20" fill="#FFD84A" ${ciz(2)}/>` + bulut(110, 100, 0.7);
      manzara += `<path d="M62 190Q110 170 150 186Q200 168 238 184V204H62Z" fill="${vakit === 'gece' ? '#24305A' : vakit === 'aksam' ? '#6C5288' : '#7CC47A'}"/>`;
      g += `<path d="M238 56L560 420H340L62 204Z" fill="${isik}"/>`;
      g += `<rect x="52" y="46" width="196" height="168" rx="10" fill="#FFFFFF" ${ciz(2.6)}/><g clip-path="${klip}">${manzara}</g>` +
        `<rect x="62" y="56" width="176" height="148" rx="6" fill="none" ${ciz(2.2)}/><path d="M150 56V204M62 130H238" stroke="#FFFFFF" stroke-width="7"/><path d="M150 56V204M62 130H238" stroke="${OUT}" stroke-width="1" opacity=".35"/>` +
        `<rect x="40" y="212" width="220" height="14" rx="5" fill="#FFFFFF" ${ciz(2.4)}/>`;
      // pink flower pot on the sill
      g += `<path d="M118 212L114 182H146L142 212Z" fill="${P.mercan}" ${ciz(2.2)}/><rect x="111" y="178" width="38" height="8" rx="3" fill="#F28A6C" ${ciz(2)}/>` +
        `<path d="M130 178V154M130 166Q120 160 118 152M130 162Q140 156 142 148" fill="none" ${ciz(2, P.yesil)}/>` +
        [[130, 150], [117, 148], [143, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${P.pembe}" ${ciz(1.8)}/><circle cx="${x}" cy="${y}" r="2.4" fill="${P.bal}"/>`).join('');
      // wooden floor
      g += `<rect y="300" width="800" height="120" fill="${zemin}"/><path d="M0 300H800" ${ciz(2.6)}/>` +
        [330, 362, 396].map(y => `<path d="M0 ${y}H800" stroke="#8E5A2C" stroke-width="1.6" opacity=".45"/>`).join('') +
        [[120, 300, 330], [420, 330, 362], [640, 300, 330], [260, 362, 396], [560, 362, 396], [720, 396, 420]].map(([x, y1, y2]) => `<path d="M${x} ${y1}V${y2}" stroke="#8E5A2C" stroke-width="1.6" opacity=".45"/>`).join('');
    } else if (tema === 'atolye') {
      const masa = b.lin('masa', [[0, '#E6B377'], [1, '#B97A3F']], 0, 0, 1, 1);
      const kagit = b.lin('kagit', [[0, '#FFFDF6'], [1, '#F6EBCF']]);
      g += `<rect width="800" height="420" fill="${masa}"/>` +
        [60, 150, 240, 330].map((y, i) => `<path d="M0 ${y}Q200 ${y + (i % 2 ? 14 : -10)} 400 ${y}Q600 ${y + (i % 2 ? -12 : 10)} 800 ${y}" fill="none" stroke="#9E6534" stroke-width="2" opacity=".28"/>`).join('');
      g += `<rect x="96" y="30" width="608" height="360" rx="14" fill="#3B2A1A" opacity=".14" transform="translate(6 8)"/>` +
        `<rect x="96" y="30" width="608" height="360" rx="14" fill="${kagit}" ${ciz(2.6)}/>` +
        `<rect x="112" y="46" width="576" height="328" rx="8" fill="none" stroke="#E9D9B4" stroke-width="2" stroke-dasharray="6 7"/>`;
      // a pencil at the bottom left, a brass compass at the top right
      g += `<g transform="translate(24 356) rotate(-28)"><rect x="0" y="-7" width="112" height="14" rx="3" fill="${P.bal}" ${ciz(2.2)}/><path d="M112-7L136 0 112 7Z" fill="#F6D7A8" ${ciz(2.2)}/><path d="M128-2.4L136 0 128 2.4Z" fill="${OUT}"/>` +
        `<rect x="-14" y="-7" width="16" height="14" rx="3" fill="${P.pembe}" ${ciz(2.2)}/><path d="M6-2H100" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".5"/></g>`;
      const pr = b.rad('pr', [[0, '#FFE9A8'], [0.6, '#E2B04C'], [1, '#A8741E']], 0.35, 0.3, 0.75);
      g += `<g transform="translate(748 64)"><circle r="34" fill="${pr}" ${ciz(2.6)}/><circle r="25" fill="#FFF8E6" stroke="#A8741E" stroke-width="1.6"/>` +
        `<path d="M0-21L5 0 0 21-5 0Z" fill="${P.turkuazAcik}" ${ciz(1.8)}/><path d="M0-21L5 0H-5Z" fill="${P.mercan}"/><circle r="3.4" fill="${P.bal}" ${ciz(1.4)}/></g>`;
    } else return sahneArka('gunduz', { ...secenek, resim: false });

    return svg('0 0 800 420', b, g, { sinif: 'gk-arka-svg', extra: ' preserveAspectRatio="xMidYMid slice"' });
  }

  // the shared button kit's icons (core/css/bilgi-adasi-ortak-ui.css): one folder for all seven islands, never copied
  const KIT_YOL = 'assets/images/genel-kultur/ui/';
  const KIT = ['kapat', 'ses', 'ipucu', 'tekrar', 'defter', 'akvaryum', 'geri', 'ileri', 'tik'];
  function kit(ad, { sinif = '' } = {}) {
    if (!KIT.includes(ad)) return '';
    return `<img class="${esc(('ba-kit-ikon ' + sinif).trim())}" src="${KIT_YOL}${ad}.svg" width="32" height="32" alt="" aria-hidden="true" draggable="false" data-ikon="${ad}">`;
  }

  return { maskot, maskotSvg, onYukle, ikon, kit, sahneArka, adlar: ADLAR, duygular: DUYGULAR.slice(), renk: { ...P, cizgi: OUT }, yildizYol };
})();
window.gkSanat = gkSanat;
