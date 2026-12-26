// Hikâyeyi Tamamla (Hikâye sorusu, English for Kids): a story told kare by kare. Each kare: the story's scene strip on top (Bahçe · Sınıf ·
// Teneffüs · Çıkış), the picture, and under it (never on it) a dialogue of two rows, each with a speaker's avatar: one row says
// something (an English speech bubble with 🔊, or the anlatıcı's Turkish line said in the device's Turkish voice), the other
// asks: three English answers as word stones in its cream bubble (diyalog.css, the standard shared with Konuşan Balonlar). Tapping an answer says it and chooses it: the right one turns into the speaker's bubble
// (stars, said again); a wrong one shakes red while the right one glows green and is said. The explanation and Devam ▶ follow.
// englishHikaye.oyna(c): c = { stage, hikaye (islands/<ada>/hikayeler.js), kareler: [{ ...kare, id }], maskot, baslik, sonuc(kare, right), bitti() }
// A kare may have ilk: { kim, soz }, a third row that speaks first (three people talk): it stands above ust and alt and is said
// before the said row (english-3).
// A kare whose asking row has secim (english-2) is a pick: the child taps every right word (colours, shapes) among the cards.
// The kareler come in the story's order (never shuffled); only the answers are shuffled. Returns a stop function.
const englishHikaye = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/hikaye/' + name + '.webp?v=1';
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  // the anlatıcı speaks Turkish (recorded tr-boy-1606 clip, falling back to the device's Turkish voice)
  function trSoyle(text) {
    sus();
    if (typeof turkceSes !== 'undefined') return turkceSes.say(text, { rate: 0.95 });
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find(v => /^tr/i.test(v.lang));
    if (!synth || !voice || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve();
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR'; u.voice = voice; u.rate = 0.95;
      u.onend = u.onerror = () => resolve();
      synth.speak(u);
      setTimeout(resolve, 9000);
    });
  }
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };

  function oyna(c) {
    const live = { on: true };
    const h = c.hikaye, list = c.kareler;
    let at = 0, watch = null;
    const kisi = id => h.kisiler[id] || { ad: id, simge: '🙂' };
    const avatar = id => {
      const k = kisi(id);
      return '<span class="hk-avatar"' + (k.renk ? ' style="background:' + esc(k.renk) + '"' : '') + ' aria-hidden="true">' +
        (k.avatar ? '<img src="' + esc(RESIM(k.avatar)) + '" alt="" draggable="false">' : esc(k.simge || '🙂')) + '</span>';
    };
    const turkce = row => row.kim === 'anlatici';
    const soyle = row => turkce(row) ? trSoyle(row.soz) : englishBalon.say(row.soz);

    // every picture of the story (and every avatar) is fetched at once; a kare comes only when its pictures are ready
    const avatarlar = q => [q.ilk?.kim, q.ust.kim, q.alt.kim].filter(Boolean).map(id => kisi(id).avatar).filter(Boolean).map(RESIM);
    const hazir = typeof ingilizceOyunlari !== 'undefined' ? ingilizceOyunlari.resimHazir(list.flatMap(q => [RESIM(q.resim), ...avatarlar(q)])) : async () => {};
    let gelen = 0;
    const next = async () => {
      if (!live.on) return;
      if (at >= list.length) { c.bitti(); return; }
      const q = list[at++], mine = ++gelen;
      await hazir([RESIM(q.resim), ...avatarlar(q)]);
      if (live.on && mine === gelen) kare(q);
    };
    function kare(q) {
      watch?.disconnect();
      sus();
      const n = at, total = list.length;
      const said = q.ust.soz !== undefined ? 'ust' : 'alt', ask = said === 'ust' ? 'alt' : 'ust';
      const konusma = (place, row, who) => '<div class="hk-satir dy-satir ' + place + '">' + who + '<div class="dy-govde">' +
        '<button type="button" class="hk-balon dy-balon' + (turkce(row) ? ' tr' : '') + '"' + (turkce(row) ? '' : ' lang="en"') +
        ' aria-label="' + esc(row.soz) + ': dinlemek için dokun">' + esc(row.soz) + ' <span class="hk-ses" aria-hidden="true">🔊</span></button></div></div>';
      const satir = place => {
        const row = q[place];
        // the speaker: its round avatar with its name under it (diyalog.css)
        const who = '<span class="dy-kisi">' + avatar(row.kim) + '<span class="hk-kim dy-ad">' + esc(kisi(row.kim).ad) + '</span></span>';
        if (place === said || place === 'ilk') return konusma(place, row, who);
        return '<div class="hk-satir dy-satir ' + place + ' soran">' + who + '<div class="dy-govde"><div class="dy-kutu">' +
          '<div class="hk-siklar dy-secenekler' + (row.secim ? ' secim' : '') + '" role="group" aria-label="' + (row.secim ? 'Doğruları seç' : esc(kisi(row.kim).ad) + ' ne der?') + '"></div></div></div></div>';
      };
      c.stage.innerHTML = '<div class="hk">' +
        '<div class="hk-ust">' + (c.baslik ? '<p class="en-oyun-ad">' + esc(c.baslik) + '</p>' : '') + '<ol class="hk-serit" aria-label="Sahneler">' + h.sahneler.map((s, i) =>
          '<li class="' + (i < q.sahne ? 'done' : i === q.sahne ? 'now' : '') + '"><span class="hk-nokta" aria-hidden="true">' + esc(s.simge) + '</span>' +
          '<span class="hk-sahne-ad">' + esc(s.ad) + '</span></li>').join('') + '</ol>' +
        '<span class="hk-sayi">' + n + ' / ' + total + '</span></div>' +
        '<div class="hk-sahne-alan"><div class="hk-sahne"><img src="' + esc(RESIM(q.resim)) + '" alt="" draggable="false"></div></div>' +
        '<div class="hk-panel" id="eng1-prompt" tabindex="-1">' + (q.ilk ? satir('ilk') : '') + satir('ust') + satir('alt') + '</div>' +
        '<div class="hk-alt"></div></div>';
      const root = c.stage.querySelector('.hk'), alt = root.querySelector('.hk-alt');
      const askRow = root.querySelector('.hk-satir.soran'), box = askRow.querySelector('.hk-siklar');
      const saidRow = q[said];
      const balonlar = root.querySelectorAll('.hk-balon');
      if (q.ilk) balonlar[0].onclick = () => { playCue('tap', { gain: 0.4 }); soyle(q.ilk); };
      balonlar[q.ilk ? 1 : 0].onclick = () => { playCue('tap', { gain: 0.4 }); soyle(saidRow); };
      // the rows that speak are said in their order (ilk first), then the child chooses
      const acilis = async () => {
        if (q.ilk) { await soyle(q.ilk); if (!live.on || !c.stage.contains(root)) return; }
        soyle(saidRow);
      };

      // the picture takes the room the strip, the dialogue and the buttons leave (no scrolling), keeping its shape
      const area = root.querySelector('.hk-sahne-alan'), scene = root.querySelector('.hk-sahne'), img = scene.querySelector('img');
      const others = ['.hk-ust', '.hk-panel', '.hk-alt'].map(sel => root.querySelector(sel));
      const fit = () => {
        const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1.5;
        if (englishUstBar.yan(root, others, area, scene, ratio)) { root.style.setProperty('--hk-denge', '0px'); return; }
        const cs = getComputedStyle(root), gap = parseFloat(cs.rowGap) || 0;
        const yer = () => root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - others.reduce((sum, el) => sum + el.offsetHeight, 0) - gap * 3;
        // answered, and the explanation leaves the picture no room: the third choice goes, then the letters shrink (diyalog.css, .dar)
        const room = englishUstBar.dar(root, !!root.querySelector('.hk-aciklama'), yer, 110);
        const w = Math.floor(Math.max(80, Math.min(area.clientWidth || root.clientWidth, Math.max(60, room) * ratio)));
        scene.style.width = w + 'px';
        // the vertical balance (the owner, 18.12.2026): when the picture is as wide as it can be and room is left over, up to 48px
        // of it (at most half) goes between the picture and the dialogue, the rest under it (the explanation and Devam come there)
        root.style.setProperty('--hk-denge', Math.floor(Math.min(48, Math.max(0, (room - w / ratio) / 2))) + 'px');
      };
      watch = new ResizeObserver(fit);
      for (const el of [root, ...others]) watch.observe(el);
      img.addEventListener('load', fit);
      fit();

      // the explanation and Devam ▶ after the answer
      const sonra = right => {
        const info = document.createElement('p');
        info.className = 'hk-aciklama ' + (right ? 'iyi' : 'kotu');
        info.innerHTML = (right ? '✅ ' : '💡 ') + esc(q.b).replace(/“([^”]+)”/g, '“<b lang="en">$1</b>”');
        const go = document.createElement('button');
        go.type = 'button';
        go.className = 'dy-dugme hk-devam';
        go.textContent = at < list.length ? 'Devam ▶' : '🏁 Bitir';
        go.onclick = () => { playCue('tap', { gain: 0.6 }); next(); };
        alt.append(info, go);
        setTimeout(() => go.focus({ preventScroll: true }), 200);
      };

      // a colour pick: every colour on a plain card (only the word: the card's colour would give it away); tapping one says it,
      // a right one turns green and stays, a wrong one shakes red and fades. Done when every right colour is found.
      if (q[ask].secim) {
        const dogru = new Set(q[ask].secim);
        let bulunan = 0, hata = false;
        for (const text of shuffled([...q[ask].secim, ...q[ask].yanlis])) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'hk-sik dy-tas';
          b.lang = 'en';
          b.textContent = text;
          b.onclick = () => {
            if (!live.on || b.disabled) return;
            b.disabled = true;
            englishBalon.say(text);
            if (dogru.has(text)) {
              playCue('correct', { gain: 0.6 });
              b.classList.add('dogru');
              fx.burst(b, { count: 8, symbols: ['★', '✦'], spread: 60 });
              if (++bulunan < dogru.size) return;
              c.sonuc(q, !hata);
              for (const o of box.children) o.disabled = true;
              sonra(!hata);
            } else {
              playCue('retry', { gain: 0.6 });
              hata = true;
              b.classList.add('yanlis');
              setTimeout(() => { b.classList.remove('yanlis'); b.classList.add('pasif'); }, 450);
            }
          };
          box.append(b);
        }
        root.querySelector('.hk-panel').focus({ preventScroll: true });
        setTimeout(() => { if (live.on && c.stage.contains(root)) acilis(); }, 350);
        return;
      }

      let chosen = false;
      shuffled(q[ask].a).forEach(text => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'hk-sik dy-tas';
        b.lang = 'en';
        b.textContent = text;
        b.onclick = () => sec(b, text);
        box.append(b);
      });
      function sec(b, text) {
        if (chosen || !live.on) return;
        chosen = true;
        const right = text === q[ask].a[0];
        c.sonuc(q, right);
        for (const o of box.children) o.disabled = true;
        if (right) {
          playCue('correct');
          // the answer becomes the speaker's own bubble
          const bubble = document.createElement('button');
          bubble.type = 'button';
          bubble.className = 'hk-balon dy-balon cevap';
          bubble.lang = 'en';
          bubble.innerHTML = esc(text) + ' <span class="hk-ses" aria-hidden="true">🔊</span>';
          bubble.onclick = () => { playCue('tap', { gain: 0.4 }); englishBalon.say(text); };
          box.closest('.dy-kutu').replaceWith(bubble);
          fx.burst(bubble, { count: 12, symbols: ['★', '✦', '⭐'], spread: 90 });
          setTimeout(() => { if (live.on) englishBalon.say(text); }, 350);
        } else {
          playCue('retry', { gain: 0.6 });
          b.classList.add('yanlis');
          const good = [...box.children].find(o => o.textContent === q[ask].a[0]);
          good.classList.add('dogru');
          for (const o of box.children) if (o !== b && o !== good) o.classList.add('pasif');
          setTimeout(() => { if (live.on) englishBalon.say(q[ask].a[0]); }, 500);
        }
        sonra(right);
      }
      root.querySelector('.hk-panel').focus({ preventScroll: true });
      // the line that is said comes first: the child hears it before choosing
      setTimeout(() => { if (live.on && c.stage.contains(root)) acilis(); }, 350);
    }
    next();
    return () => { live.on = false; watch?.disconnect(); sus(); };
  }
  return { oyna };
})();
