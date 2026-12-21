# ERIC ACADEMY

Application éducative web en français, responsive et installable comme PWA après publication HTTPS.

## Fonctions de l’application
- Ajout de cours par texte ou fichiers TXT / MD / PDF / photos JPG-PNG (extraction de texte dans le navigateur).
- Exercices locaux de démonstration.
- Comptes utilisateurs Supabase (après configuration).
- Synchronisation des cours et résultats avec Supabase (après exécution du schéma SQL).
- Générateur de quiz IA (après déploiement de la fonction Edge et configuration de la clé serveur).
- Points et historique.

## Configuration Supabase — nécessaire pour les comptes et la sauvegarde en ligne

1. Ouvre ton projet Supabase.
2. Dans **SQL Editor**, ouvre le fichier `supabase/schema.sql` de ce dépôt, copie tout son contenu, colle-le dans l’éditeur et exécute-le une seule fois.
3. Dans **Authentication > URL Configuration**, ajoute l’adresse publique de ton application aux URL autorisées :
   `https://eric15274.github.io/eric-academy./`
4. Dans **Edge Functions**, crée une fonction nommée `generate-quiz` et colle le contenu de `supabase/functions/generate-quiz/index.ts`.
5. Dans les secrets de la fonction Edge, ajoute `OPENAI_API_KEY` avec une clé API OpenAI. Ne place jamais cette clé dans le code du site ou dans GitHub.
6. Déploie la fonction.

**Important :** l’abonnement ChatGPT et l’API OpenAI sont deux services distincts. L’utilisation de l’API peut être facturée séparément. Ne configure pas de paiement sans l’accord d’un parent ou responsable légal. Tant que ces étapes ne sont pas faites, les comptes, la synchronisation cloud et l’IA ne fonctionneront pas ; le mode local reste disponible.

## Publication
Le workflow GitHub Actions `.github/workflows/deploy.yml` publie le site sur GitHub Pages. Les modifications du dépôt déclenchent une nouvelle publication.
