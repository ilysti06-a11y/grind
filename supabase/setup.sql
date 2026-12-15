-- Synchro de l'appli Ilyes (items, Grind, Biopass S2) et du widget iPhone.
-- À coller dans Supabase : SQL Editor > New query > Run.

create table if not exists public.ilyes_sync (
  id         text primary key,
  doc        jsonb not null default '{}'::jsonb,  -- les données (items, gd, s2, sum)
  ts         jsonb not null default '{}'::jsonb,  -- date de la dernière modification de chaque case
  rev        integer not null default 0,          -- numéro de version, +1 à chaque écriture
  updated_at timestamptz not null default now()
);

-- Sécurité : RLS activé et aucune règle.
-- Personne ne peut lire ni écrire la table par l'API publique ;
-- seule la fonction ilyes-sync (côté serveur) y accède.
alter table public.ilyes_sync enable row level security;
