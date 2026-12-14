-- Explicit deny policy for direct client access to public.orders (all access goes through validated RPCs)
drop policy if exists "Deny direct client access to orders" on public.orders;
create policy "Deny direct client access to orders"
  on public.orders
  for all
  to anon, authenticated
  using (false)
  with check (false);
