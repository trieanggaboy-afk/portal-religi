import { neon } from '@neondatabase/serverless';
export const sql = neon(process.env.DATABASE_URL);
let ready = false;
export async function init() {
  if (ready) return;
  await sql`create table if not exists records(id bigserial primary key, kind text not null, code text, data jsonb not null, status text not null default 'pending', created_at timestamptz default now())`;
  await sql`create table if not exists settings(key text primary key, value jsonb not null)`;
  await sql`create table if not exists coords(username text primary key, pass text not null)`;
  ready = true;
}
