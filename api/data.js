import { sql, init } from './_db.js';
import { who as getWho } from './_auth.js';
export default async (req, res) => {
  await init();
  const w = await getWho(req), adm = w?.role === 'admin';
  const rows = adm
    ? await sql`select id,kind,code,data,status,created_at from records order by created_at desc limit 2000`
    : await sql`select id,kind,code,data,status,created_at from records where status='approved' order by created_at desc limit 1000`;
  const records = rows.map(r => { if (adm || (w && r.kind === 'complaint')) return r; const { phone, ...d } = r.data; return { ...r, data: d }; });
  const st = await sql`select value from settings where key='site'`;
  const coords = adm ? (await sql`select username from coords order by username`).map(x => x.username) : [];
  res.json({ records, settings: st[0]?.value || {}, admin: adm, who: w, coords });
};
