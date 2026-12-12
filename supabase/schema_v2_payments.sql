-- =====================================================================
-- Lumen Ads — Schéma v2 : confirmation de paiement atomique.
-- À exécuter après schema.sql (version 1).
-- =====================================================================

-- Confirme un paiement et crédite le solde en une seule transaction.
-- Idempotent : un paiement déjà réussi n'est jamais crédité deux fois.
create or replace function confirm_payment(p_reference text, p_status text, p_raw jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare
  v_pay payments%rowtype;
begin
  if p_status not in ('succeeded', 'failed', 'pending') then
    raise exception 'Statut inconnu : %', p_status;
  end if;

  select * into v_pay from payments where provider_reference = p_reference for update;
  if not found then
    raise exception 'Paiement introuvable : %', p_reference;
  end if;

  -- Déjà traité : on ne crédite pas une seconde fois.
  if v_pay.status = 'succeeded' then
    return 'already_succeeded';
  end if;

  if p_status = 'succeeded' then
    update payments set status = 'succeeded', confirmed_at = now(), raw_webhook = p_raw
     where id = v_pay.id;
    perform apply_wallet_movement(
      v_pay.user_id, 'topup', v_pay.amount_cents,
      'Recharge du solde plateforme', null, v_pay.id
    );
    return 'credited';
  end if;

  update payments set status = p_status::payment_status, raw_webhook = p_raw
   where id = v_pay.id;
  return p_status;
end $$;

-- Seul le serveur (clé service_role) peut appeler cette fonction.
revoke all on function confirm_payment(text, text, jsonb) from public, anon, authenticated;
