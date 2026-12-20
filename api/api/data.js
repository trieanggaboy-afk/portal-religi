import { sql, init } from './_db.js';
import { isAdmin } from './_auth.js';
export default async (req, res) => {
  await init();
  const adm = isAdmin(req);
  const rows = adm
    ? await sql`select id,kind,code,data,status,created_at from records order by created_at desc limit 2000`
    : await sql`select id,kind,code,data,status,created_at from records where status='approved' order by created_at desc limit 1000`;
  const records = adm ? rows : rows.map(r => { const { phone, ...d } = r.data; return { ...r, data: d }; });
  const st = await sql`select value from settings where key='site'`;
  res.json({ records, settings: st[0]?.value || {}, admin: adm });
};
