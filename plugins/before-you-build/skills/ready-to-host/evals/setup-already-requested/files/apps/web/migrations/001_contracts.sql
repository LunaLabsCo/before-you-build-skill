create table contracts (
  id uuid primary key default gen_random_uuid(),
  skycastle_user_id text not null,
  supplier text not null,
  ends_on date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
