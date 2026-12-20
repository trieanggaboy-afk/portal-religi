import { sql, init } from './_db.js';
import { isAdmin, okPass, cookie } from './_auth.js';
export default async (req, res) => {
  await init();
  const a = req.query.action, b = req.body || {};
  if (a === 'login') {
    if (!okPass(b.password)) return res.status(401).json({ error: 'Password salah' });
    res.setHeader('Set-Cookie', cookie());
    return res.json({ ok: 1 });
  }
  if (!isAdmin(req)) return res.status(401).json({ error: 'Tidak diizinkan' });
  if (a === 'approve') await sql`update records set status='approved' where id=${b.id}`;
  else if (a === 'delete') await sql`delete from records where id=${b.id}`;
  else if (a === 'settings') await sql`insert into settings(key,value) values('site',${JSON.stringify(b.settings || {})}::jsonb) on conflict(key) do update set value=excluded.value`;
  else if (a === 'logout') res.setHeader('Set-Cookie', 'rt=; Max-Age=0; Path=/');
  res.json({ ok: 1 });
};
