const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PIN = process.env.ADMIN_PIN, SECRET = process.env.ADMIN_SECRET;
const TABLES = ['members', 'aidRequests', 'complaints', 'coordinatorReports', 'donations', 'corporatePartners'];
const OK_STATUS = ['Disetujui', 'Aktif', 'Terverifikasi', 'Terpublikasi'];
const IMG = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;

const call = async (path, body) => {
  const r = await fetch(URL_ + path, { method: 'POST', headers: { Authorization: 'Bearer ' + TOK }, body: JSON.stringify(body) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j;
};
const rx = async (...c) => (await call('', c)).result;
const rxp = async (cmds) => (await call('/pipeline', cmds)).map((x) => x.result);

// Hapus karakter pembuka HTML/atribut/JS agar aman dirender oleh frontend lama
const clean = (s) => String(s ?? '').replace(/&/g, ' dan ').replace(/[<>"'`\\]/g, '').replace(/ {2,}/g, ' ').trim().slice(0, 2000);
const NUM = ['amount', 'fundUsed', 'lat', 'lng'];
function sanitize(r) {
  const o = {};
  for (const [k, v] of Object.entries(r || {})) {
    if (!/^\w{1,30}$/.test(k) || k === '_id') continue;
    if (k === 'photos') o.photos = (Array.isArray(v) ? v : []).filter((p) => typeof p === 'string' && p.length < 180000 && IMG.test(p)).slice(0, 4);
    else if (NUM.includes(k)) o[k] = Number.isFinite(Number(v)) ? Number(v) : 0;
    else o[k] = clean(v);
  }
  return o;
}
const pending = (t) => t === 'members' ? { approvalStatus: 'Menunggu Persetujuan' }
  : { status: t === 'aidRequests' ? 'Terkirim' : t === 'complaints' ? 'Baru' : 'Menunggu Persetujuan' };
const statusKey = (t) => (t === 'members' ? 'approvalStatus' : 'status');

function cleanSettings(s = {}) {
  const o = {};
  for (const k of ['heroStart', 'heroEnd', 'pageBg', 'logoBoxBg']) if (/^#[0-9a-f]{6}$/i.test(s[k])) o[k] = s[k];
  if (/^[\d.]+rem$/.test(s.cardRadius)) o.cardRadius = s.cardRadius;
  for (const k of ['customLogoDataUrl', 'customHeroPhotoUrl']) if (typeof s[k] === 'string' && s[k].length < 900000 && IMG.test(s[k])) o[k] = s[k];
  if (s.officialRekening) o.officialRekening = clean(s.officialRekening).slice(0, 40);
  if (s.editableTexts && typeof s.editableTexts === 'object') {
    o.editableTexts = {};
    for (const [k, v] of Object.entries(s.editableTexts)) if (/^[\w-]{1,60}$/.test(k)) o.editableTexts[k] = String(v).slice(0, 3000);
  }
  if (s.customDropdowns && typeof s.customDropdowns === 'object') {
    o.customDropdowns = {};
    for (const [k, v] of Object.entries(s.customDropdowns)) if (/^[\w-]{1,60}$/.test(k) && Array.isArray(v)) o.customDropdowns[k] = v.slice(0, 50).map((x) => clean(x).slice(0, 120)).filter(Boolean);
  }
  return o;
}

async function loadAll() {
  const res = await rxp(TABLES.map((t) => ['HGETALL', 't:' + t]).concat([['GET', 'settings']]));
  const db = {};
  TABLES.forEach((t, i) => {
    const a = res[i] || [];
    db[t] = [];
    for (let j = 1; j < a.length; j += 2) { try { db[t].push(JSON.parse(a[j])); } catch (_) {} }
    db[t].sort((x, y) => (y.updatedAt || '').localeCompare(x.updatedAt || ''));
  });
  let settings = {};
  try { settings = JSON.parse(res[TABLES.length] || '{}'); } catch (_) {}
  return { db, settings };
}
function publicView(db) {
  const out = {};
  for (const t of TABLES) out[t] = (t === 'aidRequests' || t === 'corporatePartners') ? [] : db[t].filter((r) => OK_STATUS.includes(r[statusKey(t)]));
  out.members = out.members.map(({ phone, ...m }) => m); // nomor WhatsApp tidak pernah publik
  return out;
}

const sign = (p) => crypto.createHmac('sha256', SECRET).update(p).digest('base64url');
const mint = () => { const p = String(Date.now() + 8 * 3600e3); return p + '.' + sign(p); };
const valid = (h) => {
  const [p, s] = String(h || '').replace(/^Bearer /, '').split('.');
  if (!p || !s || !SECRET) return false;
  const e = sign(p);
  return s.length === e.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(e)) && Number(p) > Date.now();
};
const sha = (x) => crypto.createHash('sha256').update(String(x)).digest();

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const out = (c, o) => res.status(c).json(o);
  try {
    if (!URL_ || !TOK || !PIN || !SECRET) return out(500, { status: 'error', message: 'Server belum dikonfigurasi.' });
    const admin = valid(req.headers.authorization);
    if (req.method === 'GET') {
      if (req.query.action === 'ping') return out(200, { status: 'ok' });
      const { db, settings } = await loadAll();
      return out(200, { status: 'ok', data: { ...(admin ? db : publicView(db)), settings } });
    }
    if (req.method !== 'POST') return out(405, { status: 'error', message: 'Metode tidak didukung.' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (b.action === 'login') {
      const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0].trim();
      const n = await rx('INCR', 'rl:' + ip);
      if (n === 1) await rx('EXPIRE', 'rl:' + ip, 900);
      if (n > 8) return out(429, { status: 'error', message: 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.' });
      if (!crypto.timingSafeEqual(sha(b.pin), sha(PIN))) return out(401, { status: 'error', message: 'PIN salah!' });
      return out(200, { status: 'ok', token: mint() });
    }
    if (b.action === 'appendRecord') {
      if (!TABLES.includes(b.table)) return out(400, { status: 'error', message: 'Tabel tidak valid.' });
      const rec = { ...sanitize(b.record), ...pending(b.table), updatedAt: new Date().toISOString(), _id: crypto.randomUUID() };
      await rx('HSET', 't:' + b.table, rec._id, JSON.stringify(rec));
      return out(200, { status: 'ok' });
    }

    if (!admin) return out(401, { status: 'error', message: 'Sesi admin tidak valid. Masuk ulang.' });
    if (['setStatus', 'delete'].includes(b.action)) {
      if (!TABLES.includes(b.table) || !/^[\w-]{1,60}$/.test(b.id || '')) return out(400, { status: 'error', message: 'Permintaan tidak valid.' });
      if (b.action === 'delete') await rx('HDEL', 't:' + b.table, b.id);
      else {
        const raw = await rx('HGET', 't:' + b.table, b.id);
        if (!raw) return out(404, { status: 'error', message: 'Data tidak ditemukan.' });
        const r = JSON.parse(raw);
        r[statusKey(b.table)] = clean(b.status);
        await rx('HSET', 't:' + b.table, b.id, JSON.stringify(r));
      }
      return out(200, { status: 'ok' });
    }
    if (b.action === 'saveSettings') {
      await rx('SET', 'settings', JSON.stringify(cleanSettings(b.settings)));
      return out(200, { status: 'ok' });
    }
    return out(400, { status: 'error', message: 'Aksi tidak dikenal.' });
  } catch (e) {
    console.error(e);
    return out(500, { status: 'error', message: 'Kesalahan server.' });
  }
};
