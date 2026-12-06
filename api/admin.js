// Admin session for the portfolio panel.
//   POST   {password}  -> sets a signed HttpOnly cookie if it matches ADMIN_PASSWORD
//   GET                -> 200 if the cookie is valid, else 401
//   DELETE             -> clears the cookie
// Env: ADMIN_PASSWORD, ADMIN_COOKIE_SECRET (long random string). Without both, login is refused.
// shortcut: no per-IP lockout, only a fixed delay on a wrong password; add one if this is ever attacked.
import crypto from "node:crypto";

const NAME = "zee_admin";
const TTL = 8 * 3600;
const sign = (v, secret) => crypto.createHmac("sha256", secret).update(v).digest("hex");
const same = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};
const cookieOf = (req) => (req.headers.cookie || "").split(/;\s*/).find((c) => c.startsWith(NAME + "="))?.slice(NAME.length + 1) || "";
const flags = "; Path=/; HttpOnly; Secure; SameSite=Strict";

function valid(req, secret) {
  const [exp, mac] = cookieOf(req).split(".");
  return !!(exp && mac && Number(exp) > Date.now() / 1000 && same(mac, sign(exp, secret)));
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const { ADMIN_PASSWORD: pw, ADMIN_COOKIE_SECRET: secret } = process.env;
  if (!pw || !secret) return res.status(503).json({ ok: false, error: "Admin login is not set up." });

  if (req.method === "GET") return res.status(valid(req, secret) ? 200 : 401).json({ ok: valid(req, secret) });
  if (req.method === "DELETE") {
    res.setHeader("Set-Cookie", `${NAME}=; Max-Age=0${flags}`);
    return res.status(200).json({ ok: true });
  }
  if (req.method !== "POST") return res.status(405).end();

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  if (!same(String(body.password || ""), pw)) {
    await new Promise((r) => setTimeout(r, 800));
    return res.status(401).json({ ok: false });
  }
  const exp = String(Math.floor(Date.now() / 1000) + TTL);
  res.setHeader("Set-Cookie", `${NAME}=${exp}.${sign(exp, secret)}; Max-Age=${TTL}${flags}`);
  return res.status(200).json({ ok: true });
}
