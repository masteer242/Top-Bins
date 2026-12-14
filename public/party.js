// Penalty Shootout: online party mode.
import { SHOTS, PARTY } from "/questions.js";

const $ = (id) => document.getElementById(id);
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function myId() {
  let id = store.get("tb-pid");
  if (!id) { id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36); store.set("tb-pid", id); }
  return id;
}
const ME = myId();

let ws = null, code = null, state = null, leaving = false, retries = 0;
let clockOffset = 0, tick = null, revealKey = "";

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
}
function view(id) {
  for (const v of ["pJoin", "pLobby", "pShoot", "pReveal", "pOver"]) $(v).classList.toggle("hidden", v !== id);
}

// ---- Entry ----
function openParty(prefill) {
  $("pName").value = store.get("tb-name") || "";
  if (prefill) $("pJoinCode").value = prefill;
  $("pErr").textContent = "";
  $("pCode").textContent = "";
  $("shotList").innerHTML = Object.values(SHOTS).map(
    (s) => `<div class="tier"><span>${s.name}</span><b>${s.pts}</b></div>`,
  ).join("");
  view("pJoin");
  showScreen("party");
}

function getName() {
  const n = $("pName").value.trim();
  if (!n) { $("pErr").textContent = "Pop your name in first."; $("pName").focus(); return null; }
  store.set("tb-name", n);
  return n;
}

async function create() {
  if (!getName()) return;
  $("pCreate").disabled = true;
  try {
    const r = await fetch("/api/party/new", { method: "POST" });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || "Couldn't create a room");
    connect(j.code);
  } catch (e) {
    $("pErr").textContent = e.message || "Couldn't reach the server.";
  } finally { $("pCreate").disabled = false; }
}

function join() {
  if (!getName()) return;
  const c = $("pJoinCode").value.trim().toUpperCase();
  if (!/^[A-Z]{4}$/.test(c)) { $("pErr").textContent = "Room codes are 4 letters."; return; }
  connect(c);
}

function connect(c) {
  code = c;
  leaving = false;
  if (ws) { try { ws.close(); } catch {} }
  const proto = location.protocol === "https:" ? "wss" : "ws";
  ws = new WebSocket(`${proto}://${location.host}/api/party/${code}/ws`);
  ws.onopen = () => {
    retries = 0;
    ws.send(JSON.stringify({ t: "hello", pid: ME, name: store.get("tb-name") || "Player" }));
    history.replaceState(null, "", `?room=${code}`);
  };
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.t === "state") render(m.s);
    else if (m.t === "nope") nope(m.text, m.ambiguous);
    else if (m.t === "error") { leave(false); openParty(code); $("pErr").textContent = m.msg; }
  };
  ws.onclose = () => {
    if (leaving || !code) return;
    if (retries++ < 8) setTimeout(() => connect(code), 1200);
    else { openParty(code); $("pErr").textContent = "Lost connection to the room."; }
  };
}

function leave(goHome = true) {
  leaving = true;
  clearInterval(tick);
  if (ws) { try { ws.close(); } catch {} }
  ws = null; code = null; state = null; revealKey = "";
  history.replaceState(null, "", location.pathname);
  if (goHome) showScreen("home");
}

// ---- Rendering ----
function render(s) {
  state = s;
  clockOffset = s.now - Date.now();
  $("pCode").textContent = s.code;
  const me = s.players.find((p) => p.id === ME);
  const isHost = s.hostId === ME;

  if (s.phase === "lobby") {
    view("pLobby");
    $("pBigCode").textContent = s.code;
    $("pLobbyList").innerHTML = s.players.map((p) => `
      <div class="pl ${p.id === ME ? "me" : ""}">
        <span class="nm">${esc(p.name)}</span>
        ${p.id === s.hostId ? '<span class="host">HOST</span>' : ""}
      </div>`).join("");
    $("pStart").classList.toggle("hidden", !isHost);
    $("pStart").textContent = s.players.length < 2 ? "Start (solo practice)" : `Start shootout (${s.players.length} players)`;
    $("pWait").textContent = isHost ? "Share the code. Up to 10 players." : "Waiting for the host to start…";
  }

  if (s.phase === "shooting") {
    view("pShoot");
    $("pRound").textContent = `Round ${s.round} of ${s.maxRounds}`;
    if ($("pQ").textContent !== s.question) { $("pQ").textContent = s.question; $("pAns").value = ""; }
    const out = !me || me.lives <= 0;
    const shot = me && typeof me.shot === "string" ? me.shot : null;
    $("pForm").classList.toggle("hidden", out || !!shot);
    $("pLocked").classList.toggle("hidden", !(out || shot));
    $("pLocked").innerHTML = out
      ? (me?.spectator ? "You joined mid-game, so you're watching this one. You'll play in the rematch." : "You're out of lives. Watching from the stands 👀")
      : `Locked in: <b>${esc(shot)}</b>. Waiting for the others…`;
    if (!out && !shot && document.activeElement !== $("pAns")) $("pAns").focus();
    $("pShootList").innerHTML = table(s, "shooting");
    startClock();
  }

  if (s.phase === "reveal") {
    view("pReveal");
    $("pRound2").textContent = `Round ${s.round} of ${s.maxRounds}`;
    $("pQ2").textContent = s.question;
    const key = `${s.code}-${s.round}`;
    if (revealKey !== key) { revealKey = key; drawGoals(s); }
    $("pCommon").textContent = s.common ? `Most common answers: ${s.common.join(", ")}` : "";
    $("pNext").classList.toggle("hidden", !isHost);
    startClock();
  }

  if (s.phase === "over") {
    clearInterval(tick);
    view("pOver");
    const winners = s.players.filter((p) => s.winnerIds.includes(p.id));
    $("pWinner").textContent = winners.length
      ? (winners.some((w) => w.id === ME) ? "YOU WIN! 🏆" : `${winners.map((w) => w.name).join(" & ")} WINS`)
      : "FULL TIME";
    $("pTable").innerHTML = `<div class="label">Final standings</div><div class="plist">${table(s, "over")}</div>`;
    $("pAgain").classList.toggle("hidden", !isHost);
    $("pAgainWait").classList.toggle("hidden", isHost);
  }
}

function hearts(n) { return "❤️".repeat(Math.max(0, n)) + "🖤".repeat(Math.max(0, PARTY.lives - Math.max(0, n))); }

function table(s, mode) {
  const rows = [...s.players].filter((p) => !p.spectator || mode === "shooting");
  if (mode === "over") rows.sort((a, b) => (s.winnerIds.includes(b.id) - s.winnerIds.includes(a.id)) || (b.lives > 0) - (a.lives > 0) || b.points - a.points);
  return rows.map((p) => {
    let st = "";
    if (mode === "shooting") {
      st = p.spectator ? '<span class="st">watching</span>'
        : p.lives <= 0 ? '<span class="st">out</span>'
        : p.shot ? '<span class="st ok">✓ shot</span>'
        : `<span class="st">${p.online ? "thinking…" : "offline"}</span>`;
    }
    const crown = mode === "over" && s.winnerIds.includes(p.id) ? "🏆 " : "";
    return `<div class="pl ${p.id === ME ? "me" : ""} ${p.lives <= 0 && mode !== "over" ? "out" : ""}">
      <span class="nm">${crown}${esc(p.name)}</span>${st}
      <span class="hearts">${p.spectator ? "" : hearts(p.lives)}</span>
      <span class="pts">${p.points}</span></div>`;
  }).join("");
}

function startClock() {
  clearInterval(tick);
  const total = (state.phase === "shooting" ? PARTY.shootSeconds : PARTY.revealSeconds) * 1000;
  const run = () => {
    if (!state) return;
    const left = Math.max(0, state.deadline - (Date.now() + clockOffset));
    if (state.phase === "shooting") {
      $("pBar").style.transform = `scaleX(${left / total})`;
      $("pBar").classList.toggle("low", left < 6000);
      $("pClock").textContent = Math.ceil(left / 1000);
    } else if (state.phase === "reveal") {
      $("pNextWait").textContent = `Next penalty in ${Math.ceil(left / 1000)}s`;
    }
  };
  run();
  tick = setInterval(run, 100);
}

function nope(text, ambiguous) {
  const el = $("pAns");
  el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake");
  el.value = "";
  el.placeholder = ambiguous ? `More than one answer matches "${text}". Be more specific!` : `"${text}" isn't on the list. Try again!`;
  setTimeout(() => { el.placeholder = "Pick your spot…"; }, 2000);
}

// ---- The little goal animations ----
// Goal frame: posts at x=8 and x=112, crossbar at y=8, goal line at y=56. Penalty spot at (60, 78).
const TARGETS = {
  middle: (sd) => ({ x: 60, y: 44, dive: sd }),
  bottom: (sd) => ({ x: 60 + sd * 44, y: 50, dive: -sd }),
  post: (sd) => ({ x: 60 + sd * 43, y: 36, dive: -sd, hit: sd < 0 ? "postL" : "postR" }),
  top: (sd) => ({ x: 60 + sd * 45, y: 15, dive: -sd }),
  bar: () => ({ x: 60, y: 22, dive: Math.random() < 0.5 ? -1 : 1, hit: "bar" }),
  panenka: () => ({ x: 60, y: 30, dive: Math.random() < 0.5 ? -1 : 1, slow: true }),
  saved: (sd) => ({ x: 60 + sd * 20, y: 40, dive: sd, stop: true }),
  miss: (sd) => ({ x: 60 + sd * 70, y: -6, dive: -sd }),
};

function goalSvg(i) {
  return `<svg viewBox="0 0 120 84" aria-hidden="true">
    <defs><pattern id="net${i}" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M6 0H0V6" fill="none" stroke="rgba(255,255,255,.22)" stroke-width=".6"/></pattern></defs>
    <rect x="0" y="56" width="120" height="28" fill="rgba(255,255,255,.04)"/>
    <rect x="8" y="8" width="104" height="48" fill="url(#net${i})"/>
    <line x1="0" y1="56" x2="120" y2="56" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
    <line class="postL" x1="8" y1="56" x2="8" y2="8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    <line class="postR" x1="112" y1="56" x2="112" y2="8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    <line class="bar" x1="8" y1="8" x2="112" y2="8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="60" cy="78" r="1.6" fill="rgba(255,255,255,.7)"/>
    <g class="keeper">
      <rect x="55" y="36" width="10" height="16" rx="3" fill="#f5d90a"/>
      <circle cx="60" cy="32" r="4" fill="#f1c9a5"/>
      <line x1="55" y1="39" x2="49" y2="31" stroke="#f5d90a" stroke-width="3" stroke-linecap="round"/>
      <line x1="65" y1="39" x2="71" y2="31" stroke="#f5d90a" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="sball" style="transform: translate(60px, 78px)">
      <circle r="3.6" fill="#fff" stroke="#111" stroke-width=".7"/>
      <circle r="1.3" fill="#111"/>
    </g>
  </svg>`;
}

function drawGoals(s) {
  const players = s.players.filter((p) => p.last);
  $("pGoals").innerHTML = players.map((p, i) => {
    const r = p.last;
    const cls = r.spot === "miss" ? "bad" : r.spot === "saved" ? "saved" : "good";
    const extra = r.spot === "miss" ? (r.lifeLost ? " · −1 ❤️" : "") : r.pts ? ` · +${r.pts}` : "";
    return `<div class="gcard" style="animation-delay:${i * 0.35}s" data-i="${i}">
      <div class="who">${esc(p.name)} ${p.id === ME ? "(you)" : ""}</div>
      ${goalSvg(i)}
      <div class="ans">${r.answer ? esc(r.answer) : "No answer"}</div>
      <div class="res ${cls}">${esc(r.name)}${extra}</div>
    </div>`;
  }).join("") || '<p class="muted centre-t">Nobody was left to shoot.</p>';

  players.forEach((p, i) => {
    const card = $("pGoals").querySelector(`[data-i="${i}"]`);
    const sd = hashSide(p.id + s.round);
    const t = (TARGETS[p.last.spot] || TARGETS.middle)(sd);
    const ball = card.querySelector(".sball");
    const keeper = card.querySelector(".keeper");
    if (t.slow) ball.classList.add("slow");
    setTimeout(() => {
      ball.style.transform = `translate(${t.x}px, ${t.y}px)`;
      keeper.style.transform = `translateX(${t.dive * 22}px) rotate(${t.dive * 70}deg)`;
      if (t.hit) card.querySelector(`.${t.hit}`).classList.add("hit");
    }, 350 + i * 350);
  });
}

function hashSide(str) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0;
  return h & 1 ? 1 : -1;
}

// ---- Wiring ----
$("playParty").onclick = () => openParty();
$("pQuit").onclick = () => leave(true);
$("pCreate").onclick = create;
$("pJoinBtn").onclick = join;
$("pJoinCode").addEventListener("keydown", (e) => { if (e.key === "Enter") join(); });
$("pStart").onclick = () => ws?.send(JSON.stringify({ t: "start" }));
$("pNext").onclick = () => ws?.send(JSON.stringify({ t: "next" }));
$("pAgain").onclick = () => ws?.send(JSON.stringify({ t: "again" }));
$("pForm").onsubmit = (e) => {
  e.preventDefault();
  const text = $("pAns").value.trim();
  if (text && ws?.readyState === 1) ws.send(JSON.stringify({ t: "shoot", text }));
};
$("pInvite").onclick = async () => {
  const link = `${location.origin}/?room=${code}`;
  try {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ text: `Penalty shootout on Top Bins ⚽ Room ${code}`, url: link });
    else { await navigator.clipboard.writeText(link); $("pInvite").textContent = "Link copied!"; setTimeout(() => ($("pInvite").textContent = "Copy invite link"), 1500); }
  } catch {}
};

// Opening an invite link goes straight to the join screen with the code filled in.
const invited = new URLSearchParams(location.search).get("room");
if (invited && /^[A-Za-z]{4}$/.test(invited)) openParty(invited.toUpperCase());
