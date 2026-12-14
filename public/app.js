import {
  dayNumber, promptsForDay, randomPrompts, matchAnswer, parsePrompt, isAmbiguous,
  shareFor, rateAnswer, TIERS, MISS, LAUNCH,
} from "/questions.js";

const SECONDS = 30;
const $ = (id) => document.getElementById(id);

// ---- Small storage helpers (storage can be unavailable, so never let it crash the game) ----
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
function playerId() {
  let id = store.get("tb-cid");
  if (!id) {
    id = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
    store.set("tb-cid", id);
  }
  return id;
}

// ---- State ----
let mode = "daily";
let day = dayNumber();
let prompts = [];
let stats = {};
let idx = 0;
let results = [];
let timer = null;
let deadline = 0;
let locked = false;

// ---- Screens ----
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
}

function renderHome() {
  day = dayNumber();
  $("dayLabel").textContent = `Matchday ${day}`;
  $("tierList").innerHTML = TIERS.map(
    (t) => `<div class="tier"><span><i style="background:${t.colour}"></i>${t.name}</span><b>${t.pts}</b></div>`,
  ).join("");
  const done = store.get(`tb-day-${day}`);
  $("playDaily").textContent = done ? `See today's result (${done.total})` : "Kick off";
  tickCountdown();
  show("home");
}

function tickCountdown() {
  const next = LAUNCH + day * 86400000;
  const ms = Math.max(0, next - Date.now());
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
  $("nextIn").textContent = `Next matchday in ${h}h ${m}m`;
}
setInterval(() => { if ($("home").classList.contains("active")) tickCountdown(); }, 30000);

// ---- Game flow ----
async function start(newMode) {
  mode = newMode;
  day = dayNumber();
  if (mode === "daily") {
    const done = store.get(`tb-day-${day}`);
    if (done) { showResults(done.results, done.total, true); return; }
    prompts = promptsForDay(day);
  } else {
    prompts = randomPrompts();
  }
  idx = 0;
  results = [];
  stats = {};
  $("liveScore").textContent = "0";
  show("game");
  // Fetch crowd numbers in the background; scoring falls back to starting guesses if this fails.
  fetch(`/api/stats?ids=${prompts.map((p) => p.id).join(",")}`)
    .then((r) => (r.ok ? r.json() : {}))
    .then((s) => { stats = s || {}; })
    .catch(() => {});
  nextPrompt();
}

function nextPrompt() {
  if (idx >= prompts.length) return finish();
  const p = prompts[idx];
  locked = false;
  $("dots").innerHTML = prompts.map((_, i) => `<span class="dot ${i <= idx ? "now" : ""}"></span>`).join("");
  $("qnum").textContent = `Prompt ${idx + 1} of ${prompts.length}`;
  $("question").textContent = p.q;
  $("answer").value = "";
  $("answer").disabled = false;
  $("answerForm").classList.remove("hidden");
  $("reveal").classList.add("hidden");
  $("answer").focus();
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  deadline = Date.now() + SECONDS * 1000;
  const bar = $("timerBar");
  const tick = () => {
    const left = Math.max(0, deadline - Date.now());
    bar.style.transform = `scaleX(${left / (SECONDS * 1000)})`;
    bar.classList.toggle("low", left < 8000);
    $("clock").textContent = Math.ceil(left / 1000);
    if (left <= 0) { clearInterval(timer); shoot(true); }
  };
  tick();
  timer = setInterval(tick, 100);
}

function crowdFor(p, ownKey) {
  // Count this player's own answer in, so the very first player still gets a sensible share.
  const s = stats[p.id] || { players: 0, counts: {} };
  const counts = { ...s.counts };
  if (ownKey) counts[ownKey] = (counts[ownKey] || 0) + 1;
  return { players: s.players + 1, counts };
}

function shoot(timedOut = false, passed = false) {
  if (locked) return;
  const p = prompts[idx];
  const guess = passed ? "" : $("answer").value.trim();
  const match = guess ? matchAnswer(p, guess) : null;

  // Wrong answer with time left: shake and let them try again.
  if (guess && !match && !timedOut) {
    const el = $("answer");
    el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake");
    $("vGuess").textContent = "";
    flashHint(isAmbiguous(p, guess) ? `More than one answer matches "${guess}". Be more specific.` : `"${guess}" isn't on our list. Try another.`);
    return;
  }

  locked = true;
  clearInterval(timer);
  const crowd = crowdFor(p, match?.key);
  let tier = MISS, share = 0;
  if (match) ({ share, tier } = rateAnswer(p, match, crowd));
  results.push({ id: p.id, q: p.q, guess, name: match?.name || null, tier: tier.name, pts: tier.pts, emoji: tier.emoji });
  $("liveScore").textContent = results.reduce((a, r) => a + r.pts, 0);
  reveal(p, match, tier, share, crowd, guess, timedOut);
}

let hintTimer;
function flashHint(text) {
  const el = $("qnum");
  const old = `Prompt ${idx + 1} of ${prompts.length}`;
  el.textContent = text;
  el.style.color = "var(--red)";
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { el.textContent = old; el.style.color = ""; }, 1800);
}

function reveal(p, match, tier, share, crowd, guess, timedOut) {
  $("answerForm").classList.add("hidden");
  $("reveal").classList.remove("hidden");
  $("vName").textContent = tier.name;
  $("vName").style.color = tier.colour;
  $("vPts").textContent = `+${tier.pts}`;
  if (match) {
    $("vGuess").textContent = match.name;
    const pct = share * 100;
    $("vShare").textContent = pct < 1 ? "Fewer than 1 in 100 players said this." : `About ${Math.round(pct)}% of players said this.`;
  } else {
    $("vGuess").textContent = guess ? `"${guess}" — not on our list` : timedOut ? "Out of time!" : "Passed";
    $("vShare").textContent = "";
  }
  const all = parsePrompt(p).map((a) => ({ a, s: shareFor(p, a, crowd) })).sort((x, y) => y.s - x.s);
  $("vCommon").textContent = all.slice(0, 3).map((x) => x.a.name).join(", ");
  // Only suggest genuinely rare answers (Screamer or better). If a prompt has none, show its rarest answer.
  const others = all.filter((x) => x.a.key !== match?.key);
  const rare = others.filter((x) => rateAnswer(p, x.a, crowd).tier.pts >= 60);
  const pick = rare.length ? rare[Math.floor(Math.random() * rare.length)] : others[others.length - 1];
  $("vRare").textContent = pick ? pick.a.name : "—";
  $("next").textContent = idx + 1 >= prompts.length ? "Full time →" : "Next prompt →";
  $("next").focus();
}

async function finish() {
  const total = results.reduce((a, r) => a + r.pts, 0);
  if (mode === "daily") {
    store.set(`tb-day-${day}`, { total, results });
    fetch("/api/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ day, cid: playerId(), answers: results.map((r) => ({ id: r.id, guess: r.name || "" })) }),
    }).catch(() => {});
  }
  showResults(results, total, false);
}

const RATINGS = [
  [600, "Ballon d'Or"], [500, "World Cup Winner"], [400, "Champions League"], [300, "Premier League"],
  [200, "Championship"], [100, "National League"], [0, "Sunday League"],
];

function showResults(res, total, fromStore) {
  $("resultsSub").textContent = mode === "practice" && !fromStore ? "Practice match" : `Matchday ${day}`;
  $("finalScore").textContent = total;
  $("rating").textContent = RATINGS.find(([min]) => total >= min)[1];
  $("grid").textContent = res.map((r) => r.emoji).join("");
  $("breakdown").innerHTML = res.map((r) => `
    <div class="bd">
      <span class="q">${escapeHtml(r.q)}</span>
      <span class="a">${r.name ? escapeHtml(r.name) : '<span class="muted">—</span>'}</span>
      <span class="t">${escapeHtml(r.tier)} · ${r.pts}</span>
    </div>`).join("");
  $("share").dataset.text = `Top Bins ⚽ ${mode === "practice" && !fromStore ? "Practice" : `Matchday ${day}`}\n${res.map((r) => r.emoji).join("")}\n${total}/700 · ${$("rating").textContent}`;
  show("results");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---- Wiring ----
$("playDaily").onclick = () => start("daily");
$("playPractice").onclick = () => start("practice");
$("again").onclick = () => start("practice");
$("home2").onclick = renderHome;
$("quit").onclick = () => { clearInterval(timer); renderHome(); };
$("pass").onclick = () => shoot(false, true);
$("answerForm").onsubmit = (e) => { e.preventDefault(); shoot(false); };
$("next").onclick = () => { idx++; nextPrompt(); };
$("share").onclick = async () => {
  const text = $("share").dataset.text;
  try {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ text });
    else { await navigator.clipboard.writeText(text); toast("Copied!"); }
  } catch { /* share sheet closed */ }
};
function toast(t) {
  const el = $("toast"); el.textContent = t; el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 1600);
}

renderHome();
