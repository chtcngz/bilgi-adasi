"use strict";
// Bilgi Adası · Ses Adayları (statik GitHub Pages sürümü).
// Metadata: data.json, sesler: ses/<id>.mp3. Seçimler ve kaldırmalar bu tarayıcıda (localStorage) saklanır.

const DATA_URL = "data.json?v=3";
const PICKS_KEY = "bilgiadasi_cand_picks_v1";
const REJ_KEY = "bilgiadasi_cand_rejected_v1";
const $ = (id) => document.getElementById(id);

const els = {
  pubStatus: $("pub-status"),
  sumText: $("sum-text"),
  groupGrid: $("group-grid"),
  note: $("cand-note"),
  list: $("cand-list"),
  count: $("filter-count"),
  resetFilters: $("reset-filters"),
  pickTab: $("pick-tab"),
  rejTab: $("rej-tab"),
  pickTr: $("pick-tr"),
  pickEn: $("pick-en"),
  pickRejWrap: $("pick-rej-wrap"),
  pickRej: $("pick-rej"),
  copyPick: $("copy-pick"),
  dlPick: $("dl-pick"),
  clearPick: $("clear-pick"),
};

const GROUP_LABELS = {
  "tr/girl": "Türkçe · Kız çocuk",
  "tr/boy": "Türkçe · Erkek çocuk",
  "tr/woman": "Türkçe · Kadın",
  "tr/man": "Türkçe · Erkek",
  "en/girl": "İngilizce · Kız çocuk",
  "en/boy": "İngilizce · Erkek çocuk",
  "en/woman": "İngilizce · Kadın",
  "en/man": "İngilizce · Erkek",
};

const state = {
  data: null,
  lang: "all",
  voice: "all",
  accent: "all",
  view: "compare",
  picks: loadPicks(),
  rejected: loadRejected(),
};

function loadPicks() {
  try {
    const raw = JSON.parse(localStorage.getItem(PICKS_KEY) || "{}");
    return { tr: raw.tr || null, en: raw.en || null };
  } catch (_) {
    return { tr: null, en: null };
  }
}

function savePicks() {
  try { localStorage.setItem(PICKS_KEY, JSON.stringify(state.picks)); } catch (_) {}
}

function loadRejected() {
  try {
    const arr = JSON.parse(localStorage.getItem(REJ_KEY) || "[]");
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  } catch (_) {
    return new Set();
  }
}

function saveRejected() {
  try { localStorage.setItem(REJ_KEY, JSON.stringify([...state.rejected].sort())); } catch (_) {}
}

// General American candidates (round 11 on) carry accent: "us".
function isUS(cand) {
  return cand.accent === "us" || (cand.lang === "en" && cand.round >= 11);
}

function isRejected(cand) {
  return Boolean(cand.rejected) || state.rejected.has(cand.id);
}

function formatDate(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat("tr-TR", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    }).format(d);
  } catch (_) {
    return iso;
  }
}

function computeGroups() {
  const d = state.data;
  if (!d) return [];
  const rejByGroup = {};
  for (const c of d.candidates) {
    if (!c.compare_only && state.rejected.has(c.id)) {
      rejByGroup[c.group] = (rejByGroup[c.group] || 0) + 1;
    }
  }
  return d.groups.map((g) => {
    const localRej = rejByGroup[g.id] || 0;
    const passed = Math.max(0, g.passed_count - localRej);
    const total = Math.max(0, g.total_count - localRej);
    return {
      ...g,
      passed_count: passed,
      total_count: total,
      ready: passed >= g.target_count,
    };
  });
}

function decideCandidate(cand, reject) {
  if (cand.compare_only) return;
  if (reject) {
    state.rejected.add(cand.id);
    if (state.picks[cand.lang] === cand.id) {
      state.picks[cand.lang] = null;
      savePicks();
    }
  } else {
    state.rejected.delete(cand.id);
  }
  saveRejected();
  renderAll();
}

function syncFilterButtons() {
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    const k = btn.dataset.filter;
    const v = btn.dataset.val;
    btn.classList.toggle("active", state[k] === v);
  });
  const hasFilter = state.lang !== "all" || state.voice !== "all" || state.accent !== "all" || state.view !== "compare";
  els.resetFilters.hidden = !hasFilter;
}

function renderSummary() {
  const d = state.data;
  if (!d) return;
  const groups = computeGroups();
  const readyCount = groups.filter((g) => g.ready).length;
  const activePassed = groups.reduce((s, g) => s + g.passed_count, 0);
  const localRejCount = d.candidates.filter((c) => !c.compare_only && state.rejected.has(c.id)).length;
  const totalRej = (d.total_rejected || 0) + localRejCount;
  els.rejTab.textContent = `Kaldırılanlar (${localRejCount})`;
  els.sumText.textContent =
    `8 gruptan ${readyCount} grup hedefe (≥${d.target_per_group}) ulaştı · `
    + `${activePassed} geçen aday · ${localRejCount} bu tarayıcıda kaldırılan (toplam ${totalRej}) · ${d.rounds} tur`;
  const stamp = formatDate(d.published_at || d.generated_at);
  els.pubStatus.textContent = stamp ? `${d.candidates.length} kayıt · ${stamp}` : `${d.candidates.length} kayıt`;
  els.note.textContent = d.note || "";

  els.groupGrid.textContent = "";
  for (const g of groups) {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSel = state.lang === g.lang && state.voice === g.voice;
    btn.className = "grp-card" + (g.ready ? " done" : "") + (isSel ? " selected" : "");
    btn.addEventListener("click", () => {
      if (state.lang === g.lang && state.voice === g.voice) {
        state.lang = "all";
        state.voice = "all";
      } else {
        state.lang = g.lang;
        state.voice = g.voice;
        if (state.view === "picked") state.view = "compare";
      }
      renderAll();
    });

    const top = document.createElement("div");
    top.className = "grp-top";
    const title = document.createElement("span");
    title.className = "grp-name";
    title.textContent = g.label;
    const badge = document.createElement("span");
    badge.className = "grp-pill" + (g.ready ? " ok" : "");
    badge.textContent = `${g.passed_count} / ${g.target_count}`;
    top.append(title, badge);

    const bar = document.createElement("div");
    bar.className = "grp-bar";
    const fill = document.createElement("div");
    fill.className = "grp-fill";
    const pct = Math.min(100, Math.round((g.passed_count / Math.max(g.target_count, 1)) * 100));
    fill.style.width = `${pct}%`;
    bar.append(fill);

    const sub = document.createElement("div");
    sub.className = "grp-sub";
    sub.textContent = g.ready
      ? `Hedef tamam (${g.total_count} adaydan ${g.passed_count} geçti)`
      : `${g.target_count - g.passed_count} geçen daha gerekiyor (${g.total_count} aday)`;

    btn.append(top, bar, sub);
    els.groupGrid.append(btn);
  }
}

function filteredCandidates() {
  const d = state.data;
  if (!d || !d.candidates) return [];
  const pickedIds = new Set([state.picks.tr, state.picks.en].filter(Boolean));
  const list = d.candidates.filter((c) => {
    const rej = isRejected(c);
    if (state.view === "picked") return pickedIds.has(c.id) && !rej;
    if (state.lang !== "all" && c.lang !== state.lang) return false;
    if (state.voice !== "all" && c.voice !== state.voice) return false;
    if (state.accent === "us" && !isUS(c)) return false;
    if (state.view === "rejected") return rej;
    if (rej) return false;
    if (state.view === "passed") return c.passed && !c.compare_only;
    return c.passed || c.compare_only;
  });
  // Comparison clips first, then group by group; inside a group the US candidates lead, newest round first.
  const groupIdx = {};
  d.groups.forEach((g, i) => { groupIdx[g.id] = i; });
  return list.sort((a, b) =>
    ((b.compare_only ? 1 : 0) - (a.compare_only ? 1 : 0))
    || ((groupIdx[a.group] ?? 99) - (groupIdx[b.group] ?? 99))
    || ((isUS(b) ? 1 : 0) - (isUS(a) ? 1 : 0))
    || (isUS(a) && isUS(b) ? (b.round || 0) - (a.round || 0) : 0));
}

function chip(label, value) {
  const s = document.createElement("span");
  s.className = "metric";
  const b = document.createElement("strong");
  b.textContent = value;
  s.append(label + " ", b);
  return s;
}

function renderPickbar() {
  const pickCount = [state.picks.tr, state.picks.en].filter(Boolean).length;
  const rejList = state.data
    ? state.data.candidates.filter((c) => !c.compare_only && state.rejected.has(c.id)).map((c) => c.id)
    : [];
  const hasAny = pickCount > 0 || rejList.length > 0;
  els.pickTab.textContent = `Seçilenler (${pickCount})`;
  els.pickTr.textContent = state.picks.tr || "—";
  els.pickEn.textContent = state.picks.en || "—";
  els.pickRejWrap.hidden = rejList.length === 0;
  els.pickRej.textContent = String(rejList.length);
  els.copyPick.disabled = !hasAny;
  els.dlPick.disabled = !hasAny;
  els.clearPick.disabled = !pickCount;
}

function renderList() {
  const items = filteredCandidates();
  els.list.textContent = "";
  els.count.textContent = `${items.length} aday gösteriliyor`;
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "panel empty-state";
    if (state.view === "picked") {
      empty.textContent = "Henüz seçilen aday yok. Beğendiğiniz adayların altındaki 'Türkçe / İngilizce adayım seç' düğmesine basın.";
    } else if (state.view === "rejected") {
      empty.textContent = "Bu tarayıcıda kaldırılan aday yok.";
    } else {
      empty.textContent = "Bu filtreye uyan aday yok. Filtreyi değiştirin.";
    }
    els.list.append(empty);
    return;
  }

  for (const c of items) {
    const rej = isRejected(c);
    const picked = !rej && state.picks[c.lang] === c.id;
    const card = document.createElement("article");
    card.className = "cand-card"
      + (rej ? " is-bad" : (c.compare_only ? " is-cmp" : " is-ok"))
      + (picked ? " is-picked" : "")
      + (isUS(c) && !rej ? " is-us" : "");

    const head = document.createElement("div");
    head.className = "cand-head";

    const left = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "cand-title";
    title.textContent = `Aday #${c.seed}`;
    const sub = document.createElement("div");
    sub.className = "cand-sub";
    sub.textContent = `${GROUP_LABELS[c.group] || c.group} · ${c.tarif || "—"}${c.round ? ` · Tur ${c.round}` : ""}`;
    left.append(title, sub);

    const tag = document.createElement("span");
    tag.className = "cand-tag " + (rej ? "bad" : (c.compare_only ? "cmp" : "ok"));
    tag.textContent = rej
      ? "Kaldırıldı"
      : (c.compare_only ? (c.seed === 1606 ? "♥ Beğenilen · Karşılaştırma" : "Karşılaştırma") : "Geçti");
    const tags = document.createElement("div");
    tags.className = "cand-tags";
    if (isUS(c)) {
      const us = document.createElement("span");
      us.className = "cand-tag us";
      us.title = "General American (ABD) aksanı";
      us.textContent = "US · Amerikan";
      tags.append(us);
    }
    tags.append(tag);
    head.append(left, tags);

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = c.audio_url;

    const metrics = document.createElement("div");
    metrics.className = "metrics";
    if (c.cer_pct != null) metrics.append(chip("CER", `%${c.cer_pct.toFixed(1)}`));
    if (c.rate != null) metrics.append(chip("Hız", `${c.rate.toFixed(1)} ${c.rate_unit}`));
    if (c.f0_hz) metrics.append(chip("Perde", `${c.f0_hz} Hz`));
    if (c.max_pause_ms) metrics.append(chip("Duraklama", `${c.max_pause_ms} ms`));
    if (c.hnr_db != null) metrics.append(chip("Netlik", `${c.hnr_db.toFixed(1)} dB`));

    card.append(head, audio, metrics);

    if (rej || c.reasons) {
      const why = document.createElement("p");
      why.className = "cand-why";
      why.textContent = rej ? "Bu tarayıcıda kaldırıldı." : c.reasons;
      card.append(why);
    }

    const foot = document.createElement("div");
    foot.className = "cand-foot";
    const footBtns = document.createElement("div");
    footBtns.className = "cand-foot-btns";

    if (rej) {
      const restoreBtn = document.createElement("button");
      restoreBtn.type = "button";
      restoreBtn.className = "pick-toggle";
      restoreBtn.textContent = "Geri al";
      restoreBtn.addEventListener("click", () => decideCandidate(c, false));
      footBtns.append(restoreBtn);
    } else {
      const pickBtn = document.createElement("button");
      pickBtn.type = "button";
      pickBtn.className = "pick-toggle" + (picked ? " active" : "");
      pickBtn.textContent = picked
        ? (c.lang === "tr" ? "✓ Türkçe adayım seçildi" : "✓ İngilizce adayım seçildi")
        : (c.lang === "tr" ? "Türkçe adayım seç" : "İngilizce adayım seç");
      pickBtn.addEventListener("click", () => {
        state.picks[c.lang] = state.picks[c.lang] === c.id ? null : c.id;
        savePicks();
        renderPickbar();
        renderList();
      });
      footBtns.append(pickBtn);
    }

    if (!c.compare_only && !rej) {
      const rejBtn = document.createElement("button");
      rejBtn.type = "button";
      rejBtn.className = "rej-btn";
      rejBtn.title = "Bu adayı beğenmedim; etkin listeden kaldır";
      rejBtn.textContent = "Kaldır";
      rejBtn.addEventListener("click", () => decideCandidate(c, true));
      footBtns.append(rejBtn);
    }

    const dl = document.createElement("a");
    dl.className = "cand-dl";
    dl.href = c.download_url;
    dl.download = `${c.id}.mp3`;
    dl.textContent = "MP3 indir";
    foot.append(footBtns, dl);

    card.append(foot);
    els.list.append(card);
  }
}

function renderAll() {
  syncFilterButtons();
  renderSummary();
  renderPickbar();
  renderList();
}

function pickPayload() {
  const rejected = state.data
    ? state.data.candidates.filter((c) => !c.compare_only && state.rejected.has(c.id)).map((c) => c.id)
    : [...state.rejected];
  return {
    tr: state.picks.tr,
    en: state.picks.en,
    rejected,
  };
}

async function copySelection() {
  const p = pickPayload();
  const lines = [`Türkçe: ${p.tr || "—"} | İngilizce: ${p.en || "—"}`];
  if (p.rejected.length) lines.push(`Kaldırılanlar (${p.rejected.length}): ${p.rejected.join(", ")}`);
  const txt = lines.join("\n");
  try {
    await navigator.clipboard.writeText(txt);
    els.copyPick.textContent = "Kopyalandı ✓";
    setTimeout(() => { els.copyPick.textContent = "Seçimi kopyala"; }, 1800);
  } catch (_) {
    els.copyPick.textContent = "Kopyalanamadı";
  }
}

function downloadSelection() {
  const blob = new Blob([JSON.stringify(pickPayload(), null, 2) + "\n"], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "selection.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function loadCandidates() {
  try {
    const res = await fetch(DATA_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    renderAll();
  } catch (_) {
    els.pubStatus.className = "gpu busy";
    els.pubStatus.textContent = "Veri yüklenemedi";
    els.sumText.textContent = "Aday listesi (data.json) okunamadı.";
  }
}

function init() {
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state[btn.dataset.filter] = btn.dataset.val;
      if (btn.dataset.filter === "view" && btn.dataset.val === "picked") {
        state.lang = "all";
        state.voice = "all";
      }
      renderAll();
    });
  });

  els.resetFilters.addEventListener("click", () => {
    state.lang = "all";
    state.voice = "all";
    state.accent = "all";
    state.view = "compare";
    renderAll();
  });

  els.copyPick.addEventListener("click", copySelection);
  els.dlPick.addEventListener("click", downloadSelection);
  els.clearPick.addEventListener("click", () => {
    state.picks = { tr: null, en: null };
    savePicks();
    renderPickbar();
    renderList();
  });

  document.addEventListener("play", (e) => {
    document.querySelectorAll("audio").forEach((a) => { if (a !== e.target) a.pause(); });
  }, true);

  loadCandidates();
}

init();
