-- Tabel dibuat otomatis oleh API pada request pertama. File ini hanya referensi.
create table if not exists records(id bigserial primary key, kind text not null, code text, data jsonb not null, status text not null default 'pending', created_at timestamptz default now());
create table if not exists settings(key text primary key, value jsonb not null);
