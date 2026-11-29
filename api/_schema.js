// RiderKaki's tables. Every statement is safe to run again; they run by themselves the first
// time a query finds a table missing (a fresh database, or a Vercel preview's own copy of it).

module.exports = [
  `create table if not exists place_reports (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    kind text not null check (kind in ('closed', 'missing', 'tip', 'tipflag')),
    name text not null check (char_length(name) between 1 and 80),
    note text check (note is null or char_length(note) <= 200),
    category text check (category is null or char_length(category) <= 40),
    lat double precision not null check (lat between 1.15 and 1.48),
    lng double precision not null check (lng between 103.59 and 104.10),
    reporter text check (reporter is null or length(reporter) <= 64)
  )`,
  'create index if not exists place_reports_kind_created on place_reports (kind, created_at desc)',
  `create table if not exists feedback (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    message text not null check (char_length(message) between 1 and 2000),
    contact text check (contact is null or char_length(contact) <= 120),
    app_version text check (app_version is null or char_length(app_version) <= 40)
  )`,
  `create table if not exists usage_events (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    name text not null check (name ~ '^[a-z_:]{2,40}$')
  )`,
  `create table if not exists rate_hits (
    id bigint generated always as identity primary key,
    key text not null check (length(key) <= 100),
    at timestamptz not null default now()
  )`,
  'create index if not exists rate_hits_key_at on rate_hits (key, at)',
  `create or replace function allow_hit(p_key text, p_limit integer, p_window_seconds integer)
  returns boolean language plpgsql set search_path to public as $$
  declare n int;
  begin
    if p_key is null or length(p_key) > 100 or p_limit < 1 or p_limit > 10000
       or p_window_seconds < 1 or p_window_seconds > 86400 then
      return false;
    end if;
    select count(*) into n from rate_hits
     where key = p_key and at > now() - make_interval(secs => p_window_seconds);
    if n >= p_limit then return false; end if;
    insert into rate_hits (key) values (p_key);
    if random() < 0.02 then delete from rate_hits where at < now() - interval '1 day'; end if;
    return true;
  end;
  $$`,
  // Problems on cycling paths and park connectors, reported by riders, and riders' "Still there" /
  // "Cleared" answers to them
  `create table if not exists path_reports (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    kind text not null check (kind in ('blocked', 'works', 'roots', 'flood', 'other')),
    note text check (note is null or char_length(note) <= 120),
    lat double precision not null check (lat between 1.15 and 1.48),
    lng double precision not null check (lng between 103.59 and 104.10),
    reporter text check (reporter is null or length(reporter) <= 64)
  )`,
  'create index if not exists path_reports_created on path_reports (created_at desc)',
  `create table if not exists path_votes (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    report_id bigint not null references path_reports (id) on delete cascade,
    vote text not null check (vote in ('still', 'cleared')),
    reporter text check (reporter is null or length(reporter) <= 64)
  )`,
  'create index if not exists path_votes_report on path_votes (report_id, created_at desc)'
];
