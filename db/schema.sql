-- The whole editable site lives in one JSON document (row id 'site').
create table if not exists site_content (
  id         text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
