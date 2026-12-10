// HECK Insider Anmeldung (Vercel Serverless). Legt Kontakt in Resend an.
// Key nur als Umgebungsvariable RESEND_API_KEY (Vercel), nie im Code.
const TOPIC_LUKAS_HECK = '6dda8d11-c1db-420e-8f6e-1450aac78f33';
const CONSENT_VERSION = 'v1-2026-12-10';
const hits = new Map();

const RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (s, n) => String(s || '').slice(0, n).replace(/[^\w\-./:]/g, '').toLowerCase();

async function resend(path, method, body, key) {
  const r = await fetch('https://api.resend.com' + path, {
    method,
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  let j = {}; try { j = await r.json(); } catch (e) {}
  return { ok: r.ok, status: r.status, j };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: 'config' });

  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b.website) return res.status(200).json({ ok: true }); // Honeypot: Bots still abfangen

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
  const k = ip + new Date().toISOString().slice(0, 13); // pro Stunde
  const n = (hits.get(k) || 0) + 1; hits.set(k, n);
  if (n > 10) return res.status(429).json({ error: 'rate' });

  const email = String(b.email || '').trim().toLowerCase();
  if (!RE.test(email) || email.length > 200) return res.status(400).json({ error: 'email' });
  if (b.consent !== true) return res.status(400).json({ error: 'consent' });

  const lang = b.lang === 'de' ? 'de' : 'en';
  const now = new Date().toISOString();
  const properties = {
    anmeldung_quelle: clean(b.source, 60) || 'website',
    anmeldung_datum: now,
    einwilligung_lukasheck: `${now} | ${CONSENT_VERSION} | Website-Formular`,
    sprache: lang,
  };

  let r = await resend('/contacts', 'POST', {
    email, unsubscribed: false, properties,
    topics: [{ id: TOPIC_LUKAS_HECK, subscription: 'opt_in' }],
  }, key);

  if (!r.ok) {
    // Kontakt existiert evtl. schon: aktualisieren statt Fehler
    const u = await resend('/contacts/' + encodeURIComponent(email), 'PATCH', { unsubscribed: false, properties }, key);
    if (u.ok) {
      await resend('/contacts/' + encodeURIComponent(email) + '/topics', 'PATCH',
        { topics: [{ id: TOPIC_LUKAS_HECK, subscription: 'opt_in' }] }, key);
      return res.status(200).json({ ok: true });
    }
    console.error('resend subscribe failed', r.status, JSON.stringify(r.j), u.status, JSON.stringify(u.j));
    return res.status(502).json({ error: 'upstream' });
  }
  return res.status(200).json({ ok: true });
}
