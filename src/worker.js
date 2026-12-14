// Top Bins server: serves the static game, keeps crowd answer counts (Stats),
// and runs online Penalty Shootout rooms over WebSockets (Room).
import { DurableObject } from "cloudflare:workers";
import {
  PROMPTS, dayNumber, promptsForDay, matchAnswer, parsePrompt, rateAnswer, isAmbiguous,
  SHOTS, SAVED, MISSED, PARTY,
} from "../public/questions.js";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // no I or O, to avoid mix-ups with 1 and 0
const newCode = () => Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join("");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);

    const stats = env.STATS.get(env.STATS.idFromName("global"));

    if (url.pathname === "/api/stats" && request.method === "GET") {
      const ids = (url.searchParams.get("ids") || "").split(",").filter((id) => PROMPTS.some((p) => p.id === id));
      return json(await stats.stats(ids.slice(0, 10)));
    }

    if (url.pathname === "/api/submit" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "Bad JSON" }, 400); }
      const day = dayNumber();
      // Allow yesterday too, for people who started just before midnight UTC.
      if (body.day !== day && body.day !== day - 1) return json({ error: "Wrong day" }, 400);
      const cid = String(body.cid || "").slice(0, 64);
      if (!/^[a-z0-9-]{8,64}$/i.test(cid)) return json({ error: "Bad player id" }, 400);

      const todays = promptsForDay(body.day);
      const answers = Array.isArray(body.answers) ? body.answers : [];
      const clean = todays.map((p) => {
        const sent = answers.find((a) => a && a.id === p.id);
        const m = sent && sent.guess ? matchAnswer(p, sent.guess) : null;
        return { id: p.id, key: m ? m.key : null };
      });
      return json(await stats.submit(body.day, cid, clean));
    }

    // ---- Penalty Shootout rooms ----
    if (url.pathname === "/api/party/new" && request.method === "POST") {
      for (let i = 0; i < 6; i++) {
        const code = newCode();
        const ok = await env.ROOMS.get(env.ROOMS.idFromName(code)).open(code);
        if (ok) return json({ code });
      }
      return json({ error: "Couldn't make a room, try again" }, 503);
    }

    const m = url.pathname.match(/^\/api\/party\/([A-Z]{4})\/ws$/);
    if (m) {
      if (request.headers.get("Upgrade") !== "websocket") return json({ error: "Expected a WebSocket" }, 426);
      return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(request);
    }

    return json({ error: "Not found" }, 404);
  },
};

// ---------------------------------------------------------------------------
// Crowd stats for the daily game
// ---------------------------------------------------------------------------
export class Stats extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS counts (pid TEXT, akey TEXT, n INTEGER, PRIMARY KEY (pid, akey));
      CREATE TABLE IF NOT EXISTS players (pid TEXT PRIMARY KEY, n INTEGER);
      CREATE TABLE IF NOT EXISTS subs (day INTEGER, cid TEXT, PRIMARY KEY (day, cid));
    `);
  }

  stats(ids) {
    const out = {};
    for (const id of ids) {
      const p = this.sql.exec("SELECT n FROM players WHERE pid = ?", id).toArray()[0];
      const counts = {};
      for (const row of this.sql.exec("SELECT akey, n FROM counts WHERE pid = ?", id)) counts[row.akey] = row.n;
      out[id] = { players: p ? p.n : 0, counts };
    }
    return out;
  }

  submit(day, cid, answers) {
    const seen = this.sql.exec("SELECT 1 FROM subs WHERE day = ? AND cid = ?", day, cid).toArray().length;
    if (!seen) {
      this.sql.exec("INSERT INTO subs (day, cid) VALUES (?, ?)", day, cid);
      for (const a of answers) {
        this.sql.exec("INSERT INTO players (pid, n) VALUES (?, 1) ON CONFLICT(pid) DO UPDATE SET n = n + 1", a.id);
        if (a.key) {
          this.sql.exec(
            "INSERT INTO counts (pid, akey, n) VALUES (?, ?, 1) ON CONFLICT(pid, akey) DO UPDATE SET n = n + 1",
            a.id, a.key,
          );
        }
      }
    }
    return { recorded: !seen, stats: this.stats(answers.map((a) => a.id)) };
  }
}

// ---------------------------------------------------------------------------
// Penalty Shootout room. One instance per 4-letter code.
// Phases: lobby -> shooting -> reveal -> shooting ... -> over
// ---------------------------------------------------------------------------
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    ctx.blockConcurrencyWhile(async () => {
      this.s = (await ctx.storage.get("state")) || null;
    });
  }

  async save() { await this.ctx.storage.put("state", this.s); }

  // Called when someone creates a room. Refuses codes that are still in use.
  async open(code) {
    const s = this.s;
    if (s && s.phase !== "over" && Date.now() - s.touched < 2 * 3600 * 1000) return false;
    this.s = {
      code, phase: "lobby", hostId: null, round: 0, promptId: null, deadline: 0,
      players: [], used: [], stats: null, winnerIds: [], touched: Date.now(),
    };
    await this.save();
    return true;
  }

  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ pid: null });
    return new Response(null, { status: 101, webSocket: client });
  }

  // ---- Messages from players ----
  async webSocketMessage(ws, raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    const s = this.s;
    if (!s) { ws.send(JSON.stringify({ t: "error", msg: "That room doesn't exist. Check the code." })); return; }
    s.touched = Date.now();
    const me = ws.deserializeAttachment()?.pid;

    if (msg.t === "hello") {
      const pid = String(msg.pid || "").slice(0, 64);
      const name = String(msg.name || "").replace(/[<>]/g, "").trim().slice(0, 16) || "Player";
      if (!pid) return;
      let p = s.players.find((x) => x.id === pid);
      if (!p) {
        if (s.players.length >= PARTY.maxPlayers) { ws.send(JSON.stringify({ t: "error", msg: "This room is full." })); return; }
        const late = s.phase !== "lobby";
        p = { id: pid, name, lives: late ? 0 : PARTY.lives, points: 0, shot: null, last: null, spectator: late };
        s.players.push(p);
      } else {
        p.name = name;
      }
      ws.serializeAttachment({ pid });
      if (!s.hostId || !s.players.some((x) => x.id === s.hostId) || !this.isConnected(s.hostId)) s.hostId = pid;
      await this.save();
      this.broadcast();
      return;
    }

    const p = s.players.find((x) => x.id === me);
    if (!p) return;

    if (msg.t === "start" && me === s.hostId && s.phase === "lobby") {
      for (const x of s.players) { x.lives = PARTY.lives; x.points = 0; x.shot = null; x.last = null; x.spectator = false; }
      s.round = 0; s.winnerIds = [];
      await this.nextRound();
      return;
    }

    if (msg.t === "shoot" && s.phase === "shooting" && p.lives > 0 && !p.shot) {
      const prompt = PROMPTS.find((x) => x.id === s.promptId);
      const match = matchAnswer(prompt, msg.text);
      if (!match) { ws.send(JSON.stringify({ t: "nope", text: String(msg.text || "").slice(0, 60), ambiguous: isAmbiguous(prompt, msg.text) })); return; }
      p.shot = { key: match.key, name: match.name };
      const alive = s.players.filter((x) => x.lives > 0);
      if (alive.every((x) => x.shot)) await this.resolveRound();
      else { await this.save(); this.broadcast(); }
      return;
    }

    if (msg.t === "next" && me === s.hostId && s.phase === "reveal") { await this.nextRound(); return; }

    if (msg.t === "again" && me === s.hostId && s.phase === "over") {
      s.phase = "lobby";
      // Drop anyone who has left; everyone else gets a fresh start.
      s.players = s.players.filter((x) => this.isConnected(x.id));
      for (const x of s.players) { x.lives = PARTY.lives; x.points = 0; x.shot = null; x.last = null; x.spectator = false; }
      await this.save();
      this.broadcast();
    }
  }

  async webSocketClose(ws) { await this.left(ws); }
  async webSocketError(ws) { await this.left(ws); }

  async left(ws) {
    const s = this.s;
    if (!s) return;
    const pid = ws.deserializeAttachment()?.pid;
    if (!pid || this.isConnected(pid, ws)) return; // they still have another tab open
    if (s.phase === "lobby") s.players = s.players.filter((x) => x.id !== pid);
    if (s.hostId === pid) {
      const next = s.players.find((x) => this.isConnected(x.id, ws));
      s.hostId = next ? next.id : null;
    }
    await this.save();
    this.broadcast();
  }

  // ---- Round flow ----
  async nextRound() {
    const s = this.s;
    const alive = s.players.filter((x) => x.lives > 0);
    const contenders = s.players.filter((x) => !x.spectator);
    const finished =
      s.round > 0 &&
      (alive.length === 0 || (contenders.length > 1 && alive.length <= 1) || s.round >= PARTY.maxRounds);

    if (finished) {
      const pool = alive.length ? alive : contenders;
      const best = Math.max(...pool.map((x) => x.points));
      // Last one standing wins outright; otherwise most goals' points among the survivors.
      s.winnerIds = alive.length === 1 && contenders.length > 1 ? [alive[0].id] : pool.filter((x) => x.points === best).map((x) => x.id);
      s.phase = "over";
      s.deadline = 0;
      await this.ctx.storage.deleteAlarm();
      await this.save();
      this.broadcast();
      return;
    }

    let fresh = PROMPTS.filter((x) => !s.used.includes(x.id));
    if (!fresh.length) { s.used = []; fresh = PROMPTS; }
    const prompt = fresh[Math.floor(Math.random() * fresh.length)];
    s.used.push(prompt.id);
    s.promptId = prompt.id;
    s.round += 1;
    s.phase = "shooting";
    for (const x of s.players) x.shot = null;
    try {
      const st = await this.env.STATS.get(this.env.STATS.idFromName("global")).stats([prompt.id]);
      s.stats = st[prompt.id] || null;
    } catch { s.stats = null; }
    s.deadline = Date.now() + PARTY.shootSeconds * 1000;
    await this.ctx.storage.setAlarm(s.deadline);
    await this.save();
    this.broadcast();
  }

  async resolveRound() {
    const s = this.s;
    const prompt = PROMPTS.find((x) => x.id === s.promptId);
    const alive = s.players.filter((x) => x.lives > 0);
    const tally = {};
    for (const x of alive) if (x.shot) tally[x.shot.key] = (tally[x.shot.key] || 0) + 1;

    for (const x of s.players) x.last = null;
    for (const x of alive) {
      if (!x.shot) {
        x.lives -= 1;
        x.last = { ...MISSED, answer: null, lifeLost: true };
        continue;
      }
      if (tally[x.shot.key] > 1) {
        x.last = { ...SAVED, answer: x.shot.name };
        continue;
      }
      const answer = parsePrompt(prompt).find((a) => a.key === x.shot.key);
      const { share, tier } = rateAnswer(prompt, answer, s.stats);
      const shot = SHOTS[tier.name];
      x.points += shot.pts;
      x.last = { ...shot, answer: x.shot.name, pct: Math.round(share * 1000) / 10 };
    }
    s.phase = "reveal";
    s.deadline = Date.now() + PARTY.revealSeconds * 1000;
    await this.ctx.storage.setAlarm(s.deadline);
    await this.save();
    this.broadcast();
  }

  async alarm() {
    const s = this.s;
    if (!s) return;
    if (s.phase === "shooting") await this.resolveRound();
    else if (s.phase === "reveal") await this.nextRound();
  }

  // ---- Helpers ----
  isConnected(pid, except) {
    return this.ctx.getWebSockets().some((w) => w !== except && w.readyState === 1 && w.deserializeAttachment()?.pid === pid);
  }

  view(forPid) {
    const s = this.s;
    const prompt = s.promptId ? PROMPTS.find((x) => x.id === s.promptId) : null;
    return {
      code: s.code, phase: s.phase, round: s.round, maxRounds: PARTY.maxRounds,
      hostId: s.hostId, deadline: s.deadline, now: Date.now(),
      question: prompt ? prompt.q : null,
      winnerIds: s.winnerIds,
      // During shooting, other players' answers stay hidden: you only see that they've shot.
      players: s.players.map((x) => ({
        id: x.id, name: x.name, lives: x.lives, points: x.points, spectator: x.spectator,
        online: this.isConnected(x.id),
        shot: s.phase === "shooting" ? (x.id === forPid ? x.shot?.name || null : !!x.shot) : null,
        last: s.phase === "shooting" ? null : x.last,
      })),
      // Common answers are only revealed once the round is over.
      common: s.phase === "reveal" && prompt
        ? prompt.answers.map((r) => r.split("|")).sort((a, b) => b[1] - a[1]).slice(0, 3).map((r) => r[0])
        : null,
    };
  }

  broadcast() {
    for (const ws of this.ctx.getWebSockets()) {
      const pid = ws.deserializeAttachment()?.pid;
      try { ws.send(JSON.stringify({ t: "state", s: this.view(pid) })); } catch {}
    }
  }
}
