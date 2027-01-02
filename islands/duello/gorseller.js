/* Düello Adası · Kart ve Özellik Görselleri (Boyalı WebP + Sayı Madalyonu)
   Tüm kart resimleri webOS TV paketiyle uyumlu olması için islands/duello/gorseller/ altındadır. */

window.duelloGorsel = (() => {
  const V = 5;

  const IKONLAR = {
    su: `<svg viewBox="0 0 36 36"><path d="M4 15 Q10 10 16 15 T28 15 T33 15" fill="none" stroke="#187eb8" stroke-width="3.2" stroke-linecap="round"/><path d="M4 23 Q10 18 16 23 T28 23 T33 23" fill="none" stroke="#45aee0" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    ucar: `<svg viewBox="0 0 36 36"><path d="M6 23 C8 12, 18 9, 30 10 C26 19, 18 25, 6 23 Z" fill="#54b6e8" stroke="#1c5c82" stroke-width="2.2"/><path d="M11 20 L25 13" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    bacak4: `<svg viewBox="0 0 36 36"><circle cx="11" cy="14" r="2.8" fill="#6f411e"/><circle cx="18" cy="11" r="2.8" fill="#6f411e"/><circle cx="25" cy="14" r="2.8" fill="#6f411e"/><ellipse cx="18" cy="22" rx="6.8" ry="5.2" fill="#6f411e"/></svg>`,
    kirmizi: `<svg viewBox="0 0 36 36"><circle cx="14" cy="19" r="8" fill="#e64333" stroke="#8a2319" stroke-width="1.6"/><circle cx="23" cy="17" r="7" fill="#f78b24" stroke="#994b09" stroke-width="1.6"/></svg>`,
    yesil: `<svg viewBox="0 0 36 36"><circle cx="14" cy="19" r="8" fill="#37b24d" stroke="#1e662b" stroke-width="1.6"/><circle cx="23" cy="17" r="7" fill="#fcc419" stroke="#946c04" stroke-width="1.6"/></svg>`,
    kabuk: `<svg viewBox="0 0 36 36"><path d="M7 25 C7 12, 29 12, 29 25 Z" fill="#2f9e44" stroke="#1b5e28" stroke-width="2.2"/><path d="M14 16 L22 16 L24 25 L12 25 Z" fill="#69db7c"/></svg>`,
    kanat: `<svg viewBox="0 0 36 36"><path d="M8 26 C10 14, 20 8, 29 9 C27 18, 20 25, 8 26 Z" fill="#f59f00" stroke="#8a5204" stroke-width="2.2"/></svg>`,
    buyuk: `<svg viewBox="0 0 36 36"><path d="M18 6 L18 30 M18 6 L12 12 M18 6 L24 12 M18 30 L12 24 M18 30 L24 24" fill="none" stroke="#1864ab" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    sivi: `<svg viewBox="0 0 36 36"><path d="M18 6 C25 16, 27 21, 27 25 A9 9 0 1 1 9 25 C9 21, 11 16, 18 6 Z" fill="#2ea8e6" stroke="#165e8a" stroke-width="1.8"/></svg>`
  };

  function ciz(tur, kod) {
    if (tur === 'sayi') {
      const n = Number(kod);
      const tile = n % 2 === 0 ? 'madalyon-cift' : 'madalyon-tek';
      return `<span class="du-medallion">` +
        `<img class="du-medallion-bg" src="islands/duello/gorseller/${tile}.webp?v=${V}" alt="" loading="eager" decoding="async" draggable="false">` +
        `<span class="du-medallion-num">${n}</span>` +
        `</span>`;
    }
    if (tur === 'ikon') return IKONLAR[kod] || '';
    return `<img class="du-card-img" src="islands/duello/gorseller/${kod}.webp?v=${V}" alt="" loading="eager" decoding="async" draggable="false">`;
  }

  return { ciz, ikon: kod => IKONLAR[kod] || '' };
})();
