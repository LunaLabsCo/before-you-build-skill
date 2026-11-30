create table staff (
  id uuid primary key default gen_random_uuid(),
  auth_user_id text not null unique,
  name text not null,
  work_email text not null,
  team text,
  job_title text,
  home_address text,
  personal_mobile text,
  bank_name text,
  bank_account_no text,
  created_at timestamptz default now()
);
