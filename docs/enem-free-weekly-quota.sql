-- ENEM gratuito: cota semanal independente da cota dos assinantes.
begin;
create table if not exists public.eduverso_redacao_consumo_semanal (
 user_id uuid not null references auth.users(id) on delete cascade,
 semana date not null,
 tentativas integer not null check (tentativas between 1 and 10),
 primary key (user_id, semana)
);
alter table public.eduverso_redacao_consumo_semanal enable row level security;
revoke all on table public.eduverso_redacao_consumo_semanal from public, anon, authenticated;
grant select, insert, update on table public.eduverso_redacao_consumo_semanal to service_role;
create or replace function public.eduverso_redacao_cota_semanal(p_user_id uuid, p_reservar boolean)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
 v_semana date := date_trunc('week', now() at time zone 'America/Sao_Paulo')::date;
 v_usadas integer;
begin
 if p_user_id is null or p_reservar is null then raise exception 'invalid quota request'; end if;
 if p_reservar then
   insert into public.eduverso_redacao_consumo_semanal as c (user_id, semana, tentativas)
   values (p_user_id, v_semana, 1)
   on conflict (user_id, semana) do update set tentativas = c.tentativas + 1
   where c.tentativas < 10
   returning tentativas into v_usadas;
   if v_usadas is null then return -1; end if;
 else
   select c.tentativas into v_usadas from public.eduverso_redacao_consumo_semanal c
   where c.user_id = p_user_id and c.semana = v_semana;
 end if;
 return 10 - coalesce(v_usadas, 0);
end;
$$;
revoke all on function public.eduverso_redacao_cota_semanal(uuid, boolean) from public, anon, authenticated;
grant execute on function public.eduverso_redacao_cota_semanal(uuid, boolean) to service_role;
commit;
