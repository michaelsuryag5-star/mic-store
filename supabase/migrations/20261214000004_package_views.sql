-- Add package views column & public increment RPC

alter table public.packages
  add column if not exists views integer not null default 0;

update public.packages set views = case code
  when 'gemini-pro-private-1m' then 9
  when 'gemini-pro-invite-1m' then 15
  when 'gemini-pro-private-3m' then 19
  when 'gemini-pro-invite-3m' then 24
  when 'gemini-plus-private-12m' then 7
  when 'muse-starter-300m' then 12
  when 'muse-buff-1b' then 14
  when 'muse-pro-1b' then 11
  when 'chatgpt-go-private-3m' then 10
  when 'chatgpt-plus-private-1m' then 16
  when 'canva-pro-invite-1m' then 18
  when 'canva-pro-invite-12m' then 13
  when 'capcut-pro-private-7d' then 11
  when 'capcut-pro-private-1m' then 8
  when 'expressvpn-private-1m' then 6
  else 5
end
where views = 0;

create or replace function public.increment_package_view(p_package_code text)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_views integer;
begin
  update public.packages
  set views = views + 1
  where code = trim(coalesce(p_package_code, ''))
    and is_active = true
  returning views into v_views;

  return coalesce(v_views, 0);
end;
$$;

revoke all on function public.increment_package_view(text) from public;
grant execute on function public.increment_package_view(text) to anon, authenticated;
