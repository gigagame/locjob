# LOCJOB V1 — portail d'emploi marocain

Portail bilingue français/arabe (RTL) construit avec Next.js et Supabase, prêt à être déployé sur Netlify.

## État de cette livraison

- Landing page responsive en français et arabe.
- Recherche texte, filtres ville/catégorie/type de contrat.
- Cartes d'offres avec lien de candidature vers la source.
- API publique `GET /api/jobs` pour lire les offres publiées.
- API privée `POST /api/import` pour importer des annonces autorisées.
- API privée d'importation en lot, protégée par `LOCJOB_IMPORT_TOKEN`.
- Schéma Supabase avec clé anti-doublon et fonction d'expiration.
- Offres de démonstration clairement signalées tant que la base n'est pas connectée.

**Important :** les annonces de démonstration ne sont pas de vraies offres. Aucun site tiers n'est aspiré automatiquement par défaut. Les sources doivent être autorisées (API, flux RSS, flux partenaires ou permission explicite) et leurs conditions d'utilisation respectées. L'import RSS dédié et la programmation d'actualisation sont des étapes d'intégration à réaliser après sélection des sources.

## 1. Prérequis

- Node.js 20 ou plus récent.
- Un compte Supabase.
- Un compte Netlify et un dépôt GitHub pour le déploiement.

## 2. Installation locale

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sous Windows PowerShell, copiez `.env.example` vers `.env.local` manuellement puis renseignez les variables.

## 3. Configurer Supabase

1. Créez un projet Supabase.
2. Ouvrez SQL Editor.
3. Exécutez `supabase/schema.sql`.
4. Copiez l'URL du projet et la clé `service_role` dans `.env.local`.
5. Générez un long secret aléatoire pour `LOCJOB_IMPORT_TOKEN`.

Ne partagez jamais la clé `service_role` ni le jeton d'importation. Ils ne doivent jamais être préfixés par `NEXT_PUBLIC_`.

## 4. Tester l'importation

Envoyez un POST vers `/api/import` avec l'en-tête `x-locjob-token` :

```bash
curl -X POST http://localhost:3000/api/import \
  -H "Content-Type: application/json" \
  -H "x-locjob-token: VOTRE_SECRET" \
  -d '{
    "jobs": [{
      "title": "Technicien VRD",
      "company": "Entreprise exemple",
      "city": "Agadir",
      "category": "BTP / Génie civil",
      "contract_type": "CDI",
      "description": "Exemple de test, à remplacer par une annonce autorisée.",
      "apply_url": "https://example.com/candidature",
      "source_name": "Source autorisée",
      "source_url": "https://example.com/offre"
    }]
  }'
```

La clé anti-doublon est un SHA-256 de l'URL de candidature normalisée. Pour une intégration à grande échelle, privilégier un identifiant unique fourni par chaque source et vérifier les URL canoniques.

## 5. Déploiement Netlify

1. Poussez ce dossier dans un nouveau dépôt GitHub nommé `locjob`.
2. Dans Netlify, choisissez **Add new site > Import an existing project**.
3. Connectez le dépôt GitHub.
4. Build command : `npm run build`.
5. Ajoutez les variables d'environnement de `.env.example` dans Site configuration > Environment variables.
6. Lancez le déploiement.

Le fichier `netlify.toml` contient la configuration de build. Vérifiez le résultat du build dans Netlify avant de connecter un domaine.

## 6. Étape suivante : collecte réelle

Avant d'activer l'import automatique, dresser une liste de sources marocaines et vérifier pour chacune :
- disponibilité d'une API ou d'un flux RSS ;
- autorisation d'usage et de republication des champs ;
- fréquence autorisée de consultation ;
- lien de candidature original et date d'expiration.

Ne pas contourner les CAPTCHA, les connexions, les protections techniques ou les restrictions des sites. Ne pas republier les annonces intégralement sans autorisation. Le site doit afficher la source et renvoyer les candidats vers l'annonce originale.

## 7. Limites V1

- Pas encore de compte candidat ou recruteur.
- Pas encore de tableau de bord administrateur visuel.
- Pas encore de connecteurs RSS spécifiques, car les sources ne sont pas encore validées.
- Pas encore de paiement, d'AdSense ni de publication sponsorisée automatisée.
- Le contact `contact@locjob.ma` est un exemple à remplacer par une adresse réelle.

## Commandes

```bash
npm run dev
npm run build
```
