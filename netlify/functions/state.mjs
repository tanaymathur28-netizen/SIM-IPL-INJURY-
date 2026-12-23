import { getStore } from "@netlify/blobs";
const json = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: { "content-type": "application/json", "cache-control": "no-store" }});
export default async (req) => {
  const store = getStore({ name: "injury-desk", consistency: "strong" });
  if (req.method === "GET") { const state = await store.get("state", { type: "json" }); return json({ state: state || null }); }
  if (req.method === "POST") {
    const key = Netlify.env.get("ADMIN_KEY");
    if (!key) return json({ error: "ADMIN_KEY is not set on the server" }, 500);
    if (req.headers.get("x-admin-key") !== key) return json({ error: "wrong passcode" }, 403);
    let body; try { body = await req.json(); } catch { return json({ error: "bad request" }, 400); }
    if (body.action === "check") return json({ ok: true });
    if (!body.state) return json({ error: "no state" }, 400);
    const cur = await store.get("state", { type: "json" });
    const curRev = cur ? cur.rev || 0 : 0;
    if ((body.state.rev || 0) !== curRev) return json({ error: "conflict", state: cur }, 409);
    const next = { ...body.state, rev: curRev + 1 };
    await store.setJSON("state", next);
    return json({ ok: true, rev: next.rev });
  }
  return json({ error: "method not allowed" }, 405);
};
export const config = { path: "/api/state" };
