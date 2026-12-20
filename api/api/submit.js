import { sql, init } from './_db.js';
const PFX = { member: 'RLG', complaint: 'ADU', donation: 'DON', partner: 'CSR', report: 'LPJ' };
export default async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  await init();
  const { kind, data } = req.body || {};
  if (!PFX[kind] || typeof data !== 'object') return res.status(400).json({ error: 'Data tidak valid' });
  const lat = Number(data.lat), lng = Number(data.lng);
  if (!(lat >= -11.5 && lat <= 6.5 && lng >= 94 && lng <= 141.5)) return res.status(400).json({ error: 'Koordinat wajib diisi dan harus berada di wilayah Indonesia' });
  if (JSON.stringify(data).length > 3_500_000) return res.status(413).json({ error: 'Ukuran foto terlalu besar' });
  if (kind === 'report') {
    const m = await sql`select 1 from records where kind='member' and status='approved' and upper(code)=upper(${String(data.kta || '')})`;
    if (!m.length) return res.status(400).json({ error: 'Nomor KTA tidak ditemukan / belum disetujui admin' });
  }
  const code = `${PFX[kind]}-${kind === 'member' ? new Date().getFullYear() + '-' : ''}${Math.floor(1000 + Math.random() * 9000)}`;
  await sql`insert into records(kind,code,data) values(${kind},${code},${JSON.stringify({ ...data, lat, lng })}::jsonb)`;
  res.json({ ok: 1, code });
};
