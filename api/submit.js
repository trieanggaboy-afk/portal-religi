import { sql, init } from './_db.js';
const PFX = { member: 'RLG', aid: 'AID', complaint: 'ADU', donation: 'DON', partner: 'CSR' };
export default async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  await init();
  const { kind, data } = req.body || {};
  if (!PFX[kind] || typeof data !== 'object') return res.status(400).json({ error: 'Data tidak valid' });
  if (kind === 'aid') {
    const k = String(data.kta || '').trim().toUpperCase(), norm = v => String(v || '').replace(/\D/g, '').replace(/^62/, '0');
    const m = await sql`select data from records where kind='member' and status='approved' and upper(code)=${k}`;
    if (!m.length || !norm(data.phone) || norm(data.phone) !== norm(m[0].data.phone)) return res.status(403).json({ error: 'Layanan ini khusus kader terdaftar. No. KTA atau No. WhatsApp tidak cocok, atau KTA belum diverifikasi admin.' });
    data.name = m[0].data.name; data.kta = k; delete data.phone;
  }
  const lat = Number(data.lat), lng = Number(data.lng);
  const hasGeo = kind !== 'aid';
  if (hasGeo && !(lat >= -11.5 && lat <= 6.5 && lng >= 94 && lng <= 141.5)) return res.status(400).json({ error: 'Koordinat wajib diisi dan harus berada di wilayah Indonesia' });
  if (JSON.stringify(data).length > 200_000) return res.status(413).json({ error: 'Data terlalu besar' });
  const code = `${PFX[kind]}-${kind === 'member' ? new Date().getFullYear() + '-' : ''}${Math.floor(1000 + Math.random() * 9000)}`;
  await sql`insert into records(kind,code,data) values(${kind},${code},${JSON.stringify(hasGeo ? { ...data, lat, lng } : data)}::jsonb)`;
  res.json({ ok: 1, code });
};
