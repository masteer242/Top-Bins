// Top Bins server: serves the static game and keeps crowd answer counts in a Durable Object (SQLite).
import { DurableObject } from "cloudflare:workers";
import { PROMPTS, dayNumber, promptsForDay, matchAnswer } from "../public/questions.js";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);

    const stub = env.STATS.get(env.STATS.idFromName("global"));

    if (url.pathname === "/api/stats" && request.method === "GET") {
      const ids = (url.searchParams.get("ids") || "").split(",").filter((id) => PROMPTS.some((p) => p.id === id));
      return json(await stub.stats(ids.slice(0, 10)));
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
      return json(await stub.submit(body.day, cid, clean));
    }

    return json({ error: "Not found" }, 404);
  },
};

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
