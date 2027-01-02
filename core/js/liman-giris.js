// Keşif Limanı's phone and tablet tab bar (nav.ba-mobile-tabbar) and the wooden top bar's parent button.
// Only wiring: every tab presses a button the game already has, so nothing here keeps its own state.
(() => {
  // Harita: back to the harbour from a bay, an island, or Elif Ba Adası, to the top of the page.
  $('tab-harita').onclick = async () => {
    playCue('tap', { gain: 0.5 });
    if ($('elif-view') && !$('elif-view').hidden) { $('elif-back')?.click(); return; }
    if (typeof kesifHaritasi !== 'undefined' && !$('kesif').hidden) await kesifHaritasi.limana();
    window.scrollTo({ top: 0, behavior: document.documentElement.classList.contains('perf-lite') ? 'auto' : 'smooth' });
  };
  // Akvaryum: the header's aquarium button (core/js/akvaryum.js), hidden for players without a tank.
  $('tab-akvaryum').onclick = () => $('aquarium-button').click();
  // Ödüller: opens the Aquarium directly on the Koleksiyon (Rewards catalog) view.
  $('tab-oduller').onclick = () => {
    if (!activeProfile) return;
    playCue('tap', { gain: 0.5 });
    akvaryum.open({ sekme: 'koleksiyon' });
  };
  // The top bar's parent button opens Ebeveyn Paneli the way Settings → Oyuncu does (core/js/ebeveyn.js).
  $('ust-ebeveyn').onclick = () => (activeProfile ? $('ebeveyn-ac') : $('ebeveyn-giris')).click();
  // The aquarium tab follows the header button's visibility.
  const sync = () => { $('tab-akvaryum').hidden = $('aquarium-button').hidden; };
  new MutationObserver(sync).observe($('aquarium-button'), { attributes: true, attributeFilter: ['hidden'] });
  sync();
})();
