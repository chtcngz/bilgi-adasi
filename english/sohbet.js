// Sesli diyalog (English for Kids): a chat in speech bubbles, like a messaging app: the other speaker (Zeynep) on the left, Efe
// (the child) on the right. Each adım of the chat (islands/<ada>/sohbetler.js) is played in three steps:
//   1. Dinle: Zeynep's avatar glows and her line is said. Her bubble shows no words yet, only 🔊 (a tap says it again).
//   2. Duyduğunu seç ("👂 Zeynep ne dedi?"): three small white cards with 👂 right under HER bubble, on her side of the chat
//      (what she said and two lines like it). Right: her bubble shows the words, the cards go. Wrong: the card shakes red and goes
//      out, the line is said again; the child tries again.
//   3. Cevabı ver ("💬 Efe ne der?", the answering speaker's name): three answer cards at the bottom, on Efe's side (right), green like his bubbles, each
//      with his small avatar and a 🔊 that says it without choosing it. Right: Efe's avatar glows, the answer is said in his voice
//      and drops into his bubble. Wrong: the card shakes red, the right one glows green and is said, and goes into Efe's bubble
//      all the same. Then the next adım.
// So where the cards are tells the child what to do: on her side to listen, on his own side to speak. The step's label on top
// is said in the device's Turkish voice in the first two adımlar, in the first adım whose roles are turned round (kim), and whenever the label is tapped: the children may not read.
// An adım may turn the roles round: kim: '<id>' is the one heard (default karsi), and the other one answers (Efe heard, the
// child answers as Zeynep: her cards at the bottom on her side, white like her bubbles, with her avatar). The bubbles keep their
// sides (karsi left, ben right) whoever speaks. kim may also be a third person of kisiler (Efe's father): they speak on the left
// with their own avatar, and the child answers as ben all the same. An adım with no duy (a baby's babble, which means nothing)
// skips the listening step: the words come into the bubble once they are said. An adım with no a (the same person says two lines one
// after the other) has no answer step: once its words are chosen, the next adım.
// Only first tries count (sonuc). englishSohbet.oyna(c): c = { stage, sohbet, baslik, adimlar: [{ ...adim, id }], sonuc(id, right),
// bitti() }. Returns a stop function.
const englishSohbet = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/hikaye/' + name + '.webp?v=1';
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  // the step's instruction, in Turkish (recorded tr-boy-1606 clip, falling back to the device's voice)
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
      setTimeout(resolve, 5000);
    });
  }

  function oyna(c) {
    const live = { on: true };
    const h = c.sohbet, list = c.adimlar;
    const kisi = id => h.kisiler[id];
    const say = (id, text) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(text, false, kisi(id).ses || 'a') : Promise.resolve(false));
    const avatar = id => '<span class="sh-avatar" style="background:' + esc(kisi(id).renk) + '"><img src="' + esc(RESIM(kisi(id).avatar)) + '" alt="" draggable="false"></span>';

    c.stage.innerHTML = '<div class="sh"><div class="sh-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="sh-not"><button type="button" class="sh-yon"></button> <b class="sh-sayi"></b></p></div>' +
      '<div class="sh-sohbet" aria-live="polite"></div><div class="sh-alt"></div></div>';
    const root = c.stage.querySelector('.sh'), chat = root.querySelector('.sh-sohbet'), bottom = root.querySelector('.sh-alt');
    const hint = root.querySelector('.sh-yon'), count = root.querySelector('.sh-sayi');
    // the step's label (the owner, 18.12.2026): a capsule in the mode's colour with a thin edge (👂 listen: blue, 💬 answer: mint
    // green, a little fuller than the chat's ground so it does not melt into it); said aloud in the first two adımlar, and on a tap.
    // The counter, plain text in the mode's colour, stands right after it; the label is as wide as the chat's longest label from
    // the start (its text in its middle), so the counter never moves when the label's length changes
    let yonerge = '';
    hint.onclick = () => { if (yonerge) trSoyle(yonerge); };
    const etiket = async (tur, text, sesli, n, donus = false) => {
      hint.className = 'sh-yon ' + tur;
      hint.textContent = text;
      yonerge = sesli;
      hint.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.06)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
      if (n < 2 || donus) await trSoyle(sesli);
    };
    // the label's width: the longest one the chat can show (every speaker's ne dedi? and ne der?), measured once the font is here
    const genislik = () => {
      if (!live.on) return;
      const adlar = new Set([h.karsi, h.ben, ...list.map(q => q.kim).filter(Boolean)].map(id => kisi(id).ad));
      const yazilar = ['👂 Dinle', ...[...adlar].flatMap(ad => ['👂 ' + ad + ' ne dedi?', '💬 ' + ad + ' ne der?'])];
      const olcu = hint.cloneNode(false);
      olcu.style.cssText = 'position:absolute;visibility:hidden;min-width:0;left:-9999px';
      olcu.className = 'sh-yon dinle';
      root.append(olcu);
      let en = 0;
      for (const t of yazilar) { olcu.textContent = t; en = Math.max(en, olcu.offsetWidth); }
      olcu.remove();
      hint.style.minWidth = Math.ceil(en) + 'px';
    };
    genislik();
    document.fonts?.ready.then(genislik);
    const scroll = () => requestAnimationFrame(() => chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' }));

    // a row of the chat: the speaker's avatar and a bubble (left for the other speaker, right for the child)
    function satir(id) {
      const row = document.createElement('div');
      row.className = 'sh-satir ' + (id === h.ben ? 'sag' : 'sol');
      row.innerHTML = avatar(id) + '<div class="sh-govde"><span class="sh-kim">' + esc(kisi(id).ad) + '</span></div>';
      chat.append(row);
      return row;
    }
    const konusuyor = (row, on) => row.classList.toggle('konusuyor', on);

    // the cards: under her bubble (yer: her row's body, the listening step) or at the bottom on the child's side (the answer)
    function kartlar(texts, { dinle = null, tamam, yer = null, kim = h.ben }) {
      const box = document.createElement('div');
      box.className = 'sh-kartlar ' + (yer ? 'duy' : 'cevap' + (kim === h.ben ? '' : ' sol'));
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', yer ? 'Duyduğunu seç' : 'Cevabını seç');
      if (yer) { yer.append(box); bottom.innerHTML = ''; } else { bottom.innerHTML = ''; bottom.append(box); }
      shuffled(texts).forEach((t, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'sh-kart-sira';
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'sh-kart';
        card.lang = 'en';
        card.innerHTML = (yer ? '<span class="sh-kart-simge" aria-hidden="true">👂</span>' : avatar(kim)) + '<span class="sh-kart-yazi">' + esc(t) + '</span>';
        card.dataset.metin = t;
        wrap.append(card);
        if (dinle) {
          const ear = document.createElement('button');
          ear.type = 'button';
          ear.className = 'sh-kulak';
          ear.textContent = '🔊';
          ear.setAttribute('aria-label', t + ': dinle');
          ear.onclick = () => { playCue('tap', { gain: 0.4 }); dinle(t); };
          wrap.append(ear);
        }
        card.onclick = () => tamam(t, card, box);
        box.append(wrap);
        card.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: i * 70, easing: 'ease-out', fill: 'backwards' });
      });
      if (yer) scroll();
      return box;
    }

    async function adim(q, n) {
      count.textContent = (n + 1) + ' / ' + list.length;
      const them = q.kim || h.karsi, me = them === h.ben ? h.karsi : h.ben;
    const benOnce = n > 0 && ((list[n - 1].kim || h.karsi) === h.ben ? h.karsi : h.ben);
      // the roles turned round since the adım before: its labels are said again
      const donus = n > 0 && me !== benOnce;
      // 1. Dinle: her bubble has no words yet, only 🔊
      hint.className = 'sh-yon dinle';
      hint.textContent = '👂 Dinle';
      yonerge = '';
      const row = satir(them);
      const bubble = document.createElement('button');
      bubble.type = 'button';
      bubble.className = 'sh-balon gizli';
      bubble.setAttribute('aria-label', 'Dinlemek için dokun');
      bubble.innerHTML = '<span class="sh-dalga" aria-hidden="true"><i></i><i></i><i></i></span> 🔊';
      row.querySelector('.sh-govde').append(bubble);
      bubble.onclick = async () => { playCue('tap', { gain: 0.4 }); konusuyor(row, true); await say(them, q.soz); konusuyor(row, false); };
      scroll();
      bottom.innerHTML = '';
      await wait(350);
      if (!live.on) return;
      konusuyor(row, true);
      await say(them, q.soz);
      konusuyor(row, false);
      if (!live.on) return;
      // the words of her line in her bubble (a tap says it again)
      const goster = () => {
        bubble.classList.remove('gizli');
        bubble.lang = 'en';
        bubble.setAttribute('aria-label', q.soz + ': dinlemek için dokun');
        bubble.innerHTML = esc(q.soz) + ' <span class="sh-ses" aria-hidden="true">🔊</span>';
        bubble.animate([{ transform: 'scale(.85)' }, { transform: 'scale(1.05)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
      };
      // 2. Duyduğunu seç: the cards under her bubble (none for a babble: its words come at once)
      if (!q.duy) { goster(); scroll(); await wait(700); }
      else await (async () => {
        await etiket('dinle', '👂 ' + kisi(them).ad + ' ne dedi?', kisi(them).ad + ' ne dedi? Dinle ve seç.', n, donus);
        if (!live.on) return;
        let first = true;
        await new Promise(resolve => kartlar(q.duy, {
          yer: row.querySelector('.sh-govde'),
          tamam: async (t, card, box) => {
            if (t !== q.soz) {
              if (first) c.sonuc?.(q.id, false);
              first = false;
              playCue('oops', { gain: 0.5 });
              card.classList.add('yanlis');
              card.disabled = true;
              konusuyor(row, true);
              await say(them, q.soz);
              konusuyor(row, false);
              return;
            }
            if (first) c.sonuc?.(q.id, true);
            for (const b of box.querySelectorAll('button')) b.disabled = true;
            card.classList.add('dogru');
            playCue('correct', { gain: 0.45 });
            goster();
            await wait(550);
            box.remove();
            scroll();
            resolve();
          }
        }));
      })();
      if (!live.on) return;
      if (!q.a) { await wait(400); return; }
      // 3. Cevabı ver: the cards at the bottom, on the child's side
      await etiket('cevap', '💬 ' + kisi(me).ad + ' ne der?', kisi(me).ad + ' ne der? Sen seç.', n, donus);
      if (!live.on) return;
      let first = true;
      await new Promise(resolve => kartlar(q.a, {
        dinle: t => say(me, t), kim: me,
        tamam: async (t, card, box) => {
          for (const b of box.querySelectorAll('button')) b.disabled = true;
          const right = t === q.a[0];
          c.sonuc?.(q.id + 'c', right);
          if (!right) {
            playCue('oops', { gain: 0.5 });
            card.classList.add('yanlis');
            const good = [...box.querySelectorAll('.sh-kart')].find(b => b.dataset.metin === q.a[0]);
            good?.classList.add('dogru');
            await wait(700);
          } else {
            card.classList.add('dogru');
            playCue('correct', { gain: 0.45 });
          }
          if (!live.on) return;
          const mine = satir(me);
          const answer = document.createElement('button');
          answer.type = 'button';
          answer.className = 'sh-balon';
          answer.lang = 'en';
          answer.setAttribute('aria-label', q.a[0] + ': dinlemek için dokun');
          answer.innerHTML = esc(q.a[0]) + ' <span class="sh-ses" aria-hidden="true">🔊</span>';
          answer.onclick = async () => { playCue('tap', { gain: 0.4 }); konusuyor(mine, true); await say(me, q.a[0]); konusuyor(mine, false); };
          mine.querySelector('.sh-govde').append(answer);
          answer.animate([{ opacity: 0, transform: 'translateY(10px) scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
          scroll();
          bottom.innerHTML = '';
          konusuyor(mine, true);
          await say(me, q.a[0]);
          konusuyor(mine, false);
          await wait(400);
          resolve();
        }
      }));
    }

    (async () => {
      // the speakers' avatars first, so no bubble comes with an empty circle beside it
      const avatarlar = Object.values(h.kisiler).map(k => RESIM(k.avatar));
      if (typeof ingilizceOyunlari !== 'undefined') await ingilizceOyunlari.resimHazir(avatarlar)(avatarlar);
      if (!live.on) return;
      for (const [n, q] of list.entries()) {
        await adim(q, n);
        if (!live.on) return;
      }
      hint.className = 'sh-yon';
      hint.textContent = '🎉 Sohbet bitti!';
      yonerge = '';
      count.textContent = list.length + ' / ' + list.length;
      playCue('victory', { gain: 0.6 });
      if (typeof fx !== 'undefined' && typeof fx.confetti === 'function') fx.confetti(root);
      bottom.innerHTML = '<button type="button" class="primary sh-bitir">✓ Bitir</button>';
      const done = bottom.querySelector('button');
      done.onclick = () => { playCue('tap'); c.bitti(); };
      done.focus();
    })();

    return () => { live.on = false; sus(); };
  }

  return { oyna };
})();
