# Synchro appli ⇄ widget avec Supabase

L'appli et le widget iPhone lisent et écrivent le même document dans **ton** projet Supabase,
via une petite fonction (`ilyes-sync`). Aucune clé n'est mise dans l'appli ni dans le widget.

## Mise en place (une seule fois, sur ordinateur c'est plus simple)

1. **Projet** : sur supabase.com, *New project* (nom : `ilyes`, région : Paris / West EU).
   Garde le mot de passe de la base pour toi : on n'en a pas besoin.
2. **Table** : *SQL Editor* → *New query* → colle le contenu de [`setup.sql`](setup.sql) → *Run*.
3. **Fonction** : *Edge Functions* → *Deploy a new function* → *Via Editor*.
   - Nom : `ilyes-sync`
   - Remplace le code par celui de [`functions/ilyes-sync/index.ts`](functions/ilyes-sync/index.ts) → *Deploy*.
4. **Accès sans clé** : dans la fonction, onglet *Details* (ou *Settings*), **désactive** la vérification JWT
   (« Enforce JWT verification » / « Verify JWT ») → *Save*.
5. **Test** : ouvre l'adresse de la fonction dans Safari :
   `https://<ton-projet>.supabase.co/functions/v1/ilyes-sync`
   Tu dois voir `{"doc":{},"rev":0}`.

Envoie ensuite **seulement cette adresse** (jamais une clé ni le mot de passe).

## Ce qui est stocké

Uniquement tes cases : items lus / QCM faits, Grind (muscu, cardio, révisions par jour), fiches Biopass S2,
et le résumé affiché par le widget. Rien de personnel. Quelqu'un qui connaîtrait l'adresse exacte de la fonction
pourrait lire ou modifier ces cases : ne la publie pas.
