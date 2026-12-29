-- Admin: apagar contas e definir nova senha. Rode depois do supabase-contas.sql.
begin;
create or replace function public.admin_delete_account(alvo text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v uuid;
begin
  if not private.is_admin() then raise exception 'nao autorizado'; end if;
  select id into v from auth.users where lower(email) = lower(alvo);
  if v is null or exists (select 1 from private.admins where user_id = v) then
    raise exception 'conta protegida ou inexistente'; end if;
  delete from auth.users where id = v;
  return v;
end $$;

create or replace function public.admin_set_password(alvo text, senha text) returns void
language plpgsql security definer set search_path = '' as $$
declare v uuid;
begin
  if not private.is_admin() then raise exception 'nao autorizado'; end if;
  if length(coalesce(senha,'')) < 8 then raise exception 'senha curta'; end if;
  select id into v from auth.users where lower(email) = lower(alvo);
  if v is null or exists (select 1 from private.admins where user_id = v) then
    raise exception 'conta protegida ou inexistente'; end if;
  update auth.users set encrypted_password = extensions.crypt(senha, extensions.gen_salt('bf', 10)),
    updated_at = now() where id = v;
  delete from auth.sessions where user_id = v;  -- desconecta os aparelhos
end $$;

revoke all on function public.admin_delete_account(text), public.admin_set_password(text,text) from public, anon;
grant execute on function public.admin_delete_account(text), public.admin_set_password(text,text) to authenticated;

drop policy if exists "admin apaga foto" on storage.objects;
create policy "admin apaga foto" on storage.objects for all to authenticated
  using (bucket_id = 'avatars' and private.is_admin()) with check (bucket_id = 'avatars' and private.is_admin());
commit;
