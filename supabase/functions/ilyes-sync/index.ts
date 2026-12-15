// Fonction Supabase « ilyes-sync » : un seul document JSON partagé entre l'appli Ilyes et le widget iPhone.
//   GET  → { doc, rev }
//   POST { ops: [{ p: [...chemin], v: valeur, t: date ms }], seed?: {...} } → { doc, rev }
// Chaque case garde la date de sa dernière modification : la plus récente gagne.
// La fonction parle directement à la base (SUPABASE_DB_URL, fourni par Supabase) : aucune clé dans l'appli ni dans le widget.
import postgres from "npm:postgres@3.4.5";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 1 });
const ID = "ilyes";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

// Seuls ces chemins sont acceptés (le reste est ignoré).
const DAY = /^\d{4}-\d{2}-\d{2}$/;
export function ok(p: unknown, v: unknown): boolean {
  if (!Array.isArray(p) || !p.every((x) => typeof x === "string")) return false;
  const b = typeof v === "boolean";
  if (p[0] === "gd") return p.length === 3 && DAY.test(p[1]) && ["m", "c", "r"].includes(p[2]) && b;
  if (p[0] === "items") return p.length === 3 && /^\d{1,4}$/.test(p[1]) && ["l", "q"].includes(p[2]) && b;
  if (p[0] === "s2") return p.length === 2 && /^[a-z]:[\w-]{1,40}:\d{1,2}$/i.test(p[1]) && b;
  if (p[0] === "sum") return p.length === 1 && !!v && typeof v === "object" && JSON.stringify(v).length < 4000;
  return false;
}

function put(doc: Record<string, any>, p: string[], v: unknown) {
  let o = doc;
  for (const k of p.slice(0, -1)) o = o[k] && typeof o[k] === "object" ? o[k] : (o[k] = {});
  o[p[p.length - 1]] = v;
}

// Applique une requête POST au document. `seed` ne remplit que les cases encore jamais écrites.
export function apply(doc: Record<string, any>, ts: Record<string, number>, body: any, now: number) {
  const ops: { p: string[]; v: unknown; t: number; fill?: boolean }[] = [];
  const s = body?.seed;
  if (s && typeof s === "object") {
    for (const [d, o] of Object.entries(s.gd ?? {})) for (const [k, v] of Object.entries(o as object)) ops.push({ p: ["gd", d, k], v, t: 0, fill: true });
    for (const [n, o] of Object.entries(s.items ?? {})) for (const [k, v] of Object.entries(o as object)) ops.push({ p: ["items", n, k], v, t: 0, fill: true });
    for (const [k, v] of Object.entries(s.s2 ?? {})) ops.push({ p: ["s2", k], v, t: 0, fill: true });
    if (s.sum) ops.push({ p: ["sum"], v: s.sum, t: 0, fill: true });
  }
  for (const o of Array.isArray(body?.ops) ? body.ops.slice(0, 500) : []) {
    const t = Number(o?.t);
    ops.push({ p: o?.p, v: o?.v, t: Number.isFinite(t) ? Math.min(t, now + 60_000) : now });
  }
  let n = 0;
  for (const o of ops) {
    if (!ok(o.p, o.v)) continue;
    const key = o.p.join("/");
    if (o.fill ? key in ts : o.t < (ts[key] ?? 0)) continue;
    put(doc, o.p, o.v);
    ts[key] = o.fill ? 0 : o.t;
    n++;
  }
  return n;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  try {
    if (req.method === "GET") {
      const [row] = await sql`select doc, rev from public.ilyes_sync where id = ${ID}`;
      return reply(row ?? { doc: {}, rev: 0 });
    }
    if (req.method !== "POST") return reply({ error: "méthode" }, 405);
    const text = await req.text();
    if (text.length > 200_000) return reply({ error: "trop gros" }, 413);
    const body = JSON.parse(text || "{}");
    const out = await sql.begin(async (tx) => {
      await tx`insert into public.ilyes_sync (id) values (${ID}) on conflict (id) do nothing`;
      const [row] = await tx`select doc, ts, rev from public.ilyes_sync where id = ${ID} for update`;
      const doc = row.doc ?? {}, ts = row.ts ?? {};
      if (!apply(doc, ts, body, Date.now())) return { doc, rev: row.rev };
      if (JSON.stringify(doc).length > 300_000) throw new Error("document trop gros");
      const [u] = await tx`update public.ilyes_sync set doc = ${tx.json(doc)}, ts = ${tx.json(ts)},
        rev = rev + 1, updated_at = now() where id = ${ID} returning rev`;
      return { doc, rev: u.rev };
    });
    return reply(out);
  } catch (e) {
    return reply({ error: String((e as Error)?.message ?? e) }, 500);
  }
});
