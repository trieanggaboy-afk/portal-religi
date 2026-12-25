import { sql, init } from './_db.js';
import { who as getWho, coordCookie, checkPw } from './_auth.js';
export default async (req, res) => {
  await init();
  const a = req.query.action, b = req.body || {};
  if (a === 'login') {
    const u = String(b.username || '').trim().toLowerCase();
    const r = await sql`select pass from coords where username=${u}`;
    if (!r.length || !checkPw(b.password, r[0].pass)) return res.status(401).json({ error: 'Username / password salah' });
    res.setHeader('Set-Cookie', coordCookie(u));
    return res.json({ ok: 1 });
  }
  if (a === 'logout') { res.setHeader('Set-Cookie', 'ct=; Max-Age=0; Path=/'); return res.json({ ok: 1 }); }
  const w = await getWho(req);
  if (!w) return res.status(401).json({ error: 'Silakan login sebagai koordinator atau Super Admin' });
  if (a === 'lpj' && req.method === 'POST') {
    const d = b.data || {}, lat = Number(d.lat), lng = Number(d.lng), fund = Number(d.fundUsed);
    if (!(lat >= -11.5 && lat <= 6.5 && lng >= 94 && lng <= 141.5)) return res.status(400).json({ error: 'Koordinat wajib diisi dan harus berada di wilayah Indonesia' });
    if (!(fund >= 0) || !d.region || !d.coordinator) return res.status(400).json({ error: 'Data LPJ belum lengkap' });
    if (JSON.stringify(d).length > 3_500_000) return res.status(413).json({ error: 'Ukuran foto terlalu besar' });
    const code = `LPJ-${Math.floor(1000 + Math.random() * 9000)}`, status = w.role === 'admin' ? 'approved' : 'pending';
    await sql`insert into records(kind,code,data,status) values('report',${code},${JSON.stringify({ ...d, lat, lng, fundUsed: fund, by: w.name })}::jsonb,${status})`;
    return res.json({ ok: 1, code, status });
  }
  res.status(400).json({ error: 'Aksi tidak dikenal' });
};
