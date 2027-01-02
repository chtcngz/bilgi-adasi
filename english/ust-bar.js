// The top bar every English game uses (the owner, 22.12.2026; ingilizceoyunlar.md › OY-GORSEL): the counter capsule ("3 / 8" and a
// dot a question, the one now long) in the middle, the dialog's × on the right, room for a button on each side. One place for
// all: a game never draws its own capsule or places its own ×; it only gives its colours (the --ub-… variables, ust-bar.css).
//   html:  '<div class="xx">' + englishUstBar.html({ toplam: 8, sol: '<button class="ub-dugme">…</button>', sag: atlaDugmesi }) + …
//          (the element round it is positioned and fills the game's window; sol and sag are optional)
//   after: const bar = englishUstBar.kur(root, 8);
//          bar.soru(n)   the n-th question is being asked (from 0): "n+1 / 8", the ones before it filled
//          bar.biten(n)  n are done and none is being asked (a tanıtım counting its words, the end): "n / 8"
//          bar.el        the bar itself (its height, for the game's layout)
//   englishUstBar.ucur(root)       the start (the owner, 25.12.2026): the heading and its instruction in the middle over the softly blurred scene until the child
//          taps; then they fly away and the scene clears. That tap only opens the game. ucur(root, 'not'): no blur, away at the first tap; 'hemen': away at once
//   englishUstBar.hazir(root)      a promise: the child has tapped (a sınama asks its first question only then)
//   englishUstBar.tabela(el, alan, yan), .ALCAK   the place of a game's own sign (parchment, board, tag); below
//   englishUstBar.ust, .atla, .gec: the bar with the heading under it, the Atla » button, its turn into Next Stage ▶ (Ada 1–3; below)
// The sınama of a "listen and choose" game (the owner, 24.12.2026: the first question was lost under the instruction, and there were two
// speaker buttons):
//   englishUstBar.dinle            the one speaker button, given as sol (top left; on a narrow stage only its 🔊): says the question again
//   englishUstBar.basla(alan, { yazi, soyle, dokun, bitti })   first a card over the blurred scene: yazi large, soyle() says it (again on a
//          tap on the speaker), Başla ▶ → dokun(), the card goes, then bitti(): the first question starts only when the child is ready
const englishUstBar = (() => {
  const html = ({ toplam, sol = '', sag = '' }) => '<div class="ub"><div class="ub-sol">' + sol + '</div>' +
    '<div class="ub-sayac' + (toplam > 12 ? ' cok' : '') + (toplam > 16 ? ' uzun' : '') + '" role="progressbar" aria-label="İlerleme" aria-valuemin="0" aria-valuemax="' + toplam + '" aria-valuenow="0">' +
    '<span class="ub-yazi">0 / ' + toplam + '</span><span class="ub-noktalar" aria-hidden="true">' + '<i></i>'.repeat(toplam) + '</span></div>' +
    '<div class="ub-sag">' + sag + '</div></div>';

  // Ada 1–3's games, whose scene stands in a frame of its own under the heading: the bar, then the heading in the middle under it (as in Ada 6).
  // ust({ baslik, not, toplam, sol, sag }): baslik and not are HTML (the caller escapes them), not may be left out
  const ust = ({ baslik, not = '', ...bar }) => '<div class="ab-ust ub-ust">' + html(bar) + '<h2 id="eng1-prompt" tabindex="-1">' + baslik + '</h2>' + (not ? '<p class="ab-not">' + not + '</p>' : '') + '</div>';
  // the Dinle button of a sınama (the same in every game, the owner 25.12.2026), given as sol, with the game's own class and label
  const ses = (sinif, ad) => dinle.replace('ub-dinle"', 'ub-dinle ' + sinif + '"').replace('Tekrar dinle', ad);
  // Atla » for the tanıtım, given as sag; gec(root): every word is tried, it is Next Stage ▶ now
  const atla = '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>';
  const gec = root => {
    const b = root.querySelector('.ub-atla');
    if (!b || b.classList.contains('git')) return;
    b.innerHTML = 'Next Stage <span aria-hidden="true">▶</span>'; b.setAttribute('aria-label', 'Next Stage'); b.classList.add('git');
    b.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
  };

  const ucanlar = new WeakMap(), kapilar = new WeakMap(), kartli = new WeakSet();      // kartli: its heading was put away under the Başla ▶ card (basla)
  const UCUS = [[{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-64px) scale(.86)' }], { duration: 480, easing: 'cubic-bezier(.5, -.3, .8, .5)', fill: 'forwards' }];
  const ucur = (root, nasil = 'perde') => {
    ucanlar.get(root)?.();
    const yazilar = [...root.querySelectorAll('.ub-ust > :not(.ub), .ev-baslik')];
    if (kartli.delete(root) && nasil === 'hemen') return;      // gone already: it does not come back only to fly
    if (nasil === 'perde') return perdele(root, yazilar);
    yazilar.forEach(e => { e.getAnimations().forEach(a => a.cancel()); e.classList.remove('ub-uctu'); });
    const birak = () => { root.removeEventListener('pointerdown', dokun, true); ucanlar.delete(root); };
    const git = () => {
      birak();
      if (root.isConnected) yazilar.forEach(e => { const a = e.animate(...UCUS); a.onfinish = () => { e.classList.add('ub-uctu'); a.cancel(); }; });
    };
    const dokun = e => { if (!e.target.closest('.ub')) git(); };
    ucanlar.set(root, birak);
    if (nasil === 'hemen') git(); else root.addEventListener('pointerdown', dokun, true);
  };
  // the start screen. The big heading is a copy on the veil: the game's own heading stays at its place, unseen, so a game that measures it
  // (its scene begins under it) is never moved by the start (the owner's plan, 25.12.2026: Işıkları Yak's house had moved)
  function perdele(root, yazilar) {
    const h = root.querySelector('.ub-ust > h2, .ev-baslik h2'), p = root.querySelector('.ub-ust > .ab-not, .ev-baslik p');
    const perde = document.createElement('button');
    perde.type = 'button'; perde.className = 'ub-perde'; perde.setAttribute('aria-label', 'Başla');
    perde.innerHTML = '<span class="ub-giris"><b></b><span></span></span>';
    const [ad, not] = perde.firstChild.children;
    if (h) { ad.innerHTML = h.innerHTML; ad.style.color = getComputedStyle(h).color; }
    if (p) { not.innerHTML = p.innerHTML; not.style.color = getComputedStyle(p).color; }
    yazilar.forEach(e => e.classList.add('ub-uctu'));
    root.classList.add('ub-bekle'); root.append(perde);
    kapilar.set(root, new Promise(ac => {
      perde.onclick = () => {
        perde.onclick = null;
        if (typeof playCue !== 'undefined') playCue('tap');
        perde.classList.add('gitti'); perde.firstChild.animate(...UCUS);
        setTimeout(() => { perde.remove(); root.classList.remove('ub-bekle'); }, 480);
        ac();
      };
    }));
  }
  const hazir = root => kapilar.get(root) || Promise.resolve();

  // Where a game's own sign stands (its look is the game's, its place is one for all): in the middle of the window under the counter; on a phone held sideways,
  // where the figure reaches up to the bar, in the middle of the free room on its left. yan: that room's right edge in px (0: the middle).
  // The sign centres itself on that point (translate or transform -50%). ALCAK: under this height the window is a phone held sideways. `dene … --tarama` measures it
  const ALCAK = 480;
  const tabela = (el, alan, yan = 0) => {
    const x = yan ? Math.max(el.offsetWidth / 2 + 8, yan / 2) : alan.clientWidth / 2;
    el.dataset.yer = Math.round(x); el.style.left = x + 'px';
    return x;
  };
  // a sign standing over a part of the game's room (a map, the sea) stays in the middle of the window: --kay on that part (its sign: translate: var(--kay) 0)
  const ortala = (parca, alan) => { parca.style.setProperty('--kay', '0px'); const p = parca.getBoundingClientRect(), a = alan.getBoundingClientRect(); parca.style.setProperty('--kay', (a.left + a.width / 2 - p.left - p.width / 2).toFixed(1) + 'px'); };

  const kur = (root, toplam) => {
    const el = root.querySelector('.ub'), sayac = el.querySelector('.ub-sayac'), yazi = el.querySelector('.ub-yazi');
    const noktalar = [...el.querySelectorAll('.ub-noktalar i')];
    const goster = (sayi, dolu, simdi) => {
      yazi.textContent = sayi + ' / ' + toplam;
      sayac.setAttribute('aria-valuenow', sayi);
      noktalar.forEach((e, i) => { e.classList.toggle('dolu', i < dolu); e.classList.toggle('simdi', i === simdi); });
    };
    return { el, soru: n => goster(n + 1, n, n), biten: n => goster(n, n, -1) };
  };

  const SES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ub-kutu" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const dinle = '<button type="button" class="ub-dinle" aria-label="Tekrar dinle"><span class="ub-ses">' + SES + '</span><span class="ub-dinle-yazi">Dinle</span></button>';

  function basla(alan, { yazi, soyle, dokun, bitti }) {
    const k = document.createElement('div'); k.className = 'ub-bilgi';
    k.innerHTML = '<div class="ub-bilgi-kart" role="dialog" aria-label="' + yazi + '"><button type="button" class="ub-ses" aria-label="Yönergeyi dinle">' + SES + '</button>' +
      '<p>' + yazi + '</p><button type="button" class="ub-basla">Başla <span aria-hidden="true">▶</span></button></div>';
    // the card says the instruction itself: the game's own heading is not seen dimmed behind it too (its place stays)
    alan.querySelectorAll('.ub-ust > :not(.ub), .ev-baslik').forEach(e => e.classList.add('ub-uctu')); kartli.add(alan);
    alan.appendChild(k);
    k.querySelector('.ub-ses').onclick = soyle;
    k.querySelector('.ub-basla').onclick = () => {
      if (k.classList.contains('gitti')) return;
      dokun(); k.classList.add('gitti'); setTimeout(() => k.remove(), 350); bitti();
    };
    soyle();
  }

  // A phone held sideways, Konuşan Balonlar and Hikâyeyi Tamamla (diyalog.css): the picture (area > scene, its shape: ratio) takes its column, and
  // the letters beside it (--yz) are the largest, 17 down to 12 px, at which the column under the top row (others[0]) still fits. false: another screen
  const yanEkran = window.matchMedia('(max-height: 480px) and (orientation: landscape)');
  function yan(root, others, area, scene, ratio) {
    if (!yanEkran.matches) return false;
    const cs = getComputedStyle(root), ara = parseFloat(cs.rowGap) || 0, [ust, ...kolon] = others;
    const yer = root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - ust.offsetHeight - ara;
    for (let px = 17; px >= 12; px -= .5) {
      root.style.setProperty('--yz', px + 'px');
      const dolu = kolon.filter(e => e.offsetHeight);
      if (dolu.reduce((t, e) => t + e.offsetHeight, 0) + ara * (dolu.length - 1) <= yer) break;
    }
    scene.style.width = Math.floor(Math.max(80, Math.min(area.clientWidth, yer * ratio))) + 'px';
    return true;
  }

  // An upright phone or a tablet, the same two games (diyalog.css, .dar; the owner, 25.12.2026): once answered (olur), when the room left for the picture (yer()) is under hedef px,
  // the root is .dar (smaller avatars) and its letters go from 21 down to 14 px (--yz) until it is not. Returns the room left.
  function dar(root, olur, yer, hedef) {
    root.classList.remove('dar'); root.style.removeProperty('--yz');
    let y = yer();
    if (!olur || !(y < hedef)) return y; // (a screen already taken away measures NaN)
    root.classList.add('dar');
    const boy = [];
    for (let px = 21; px >= 14; px -= .5) { root.style.setProperty('--yz', px + 'px'); boy.push([px, yer()]); if (boy.at(-1)[1] >= hedef) break; }
    // smaller letters only where they win room: the largest size that gives (nearly) as much as the smallest one tried
    const en = Math.max(...boy.map(b => b[1])), [px, son] = boy.find(b => b[1] >= Math.min(hedef, en - 4));
    root.style.setProperty('--yz', px + 'px');
    return son;
  }

  return { html, ust, ses, atla, gec, ucur, hazir, ALCAK, tabela, ortala, kur, dinle, basla, yan, dar };
})();
