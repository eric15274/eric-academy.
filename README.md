# ERIC ACADEMY

Application éducative web en français, responsive et installable comme PWA après publication HTTPS.

## Fonctionnalités présentes
- Ajout de cours par texte ou fichier TXT/MD.
- Activités locales de quiz, vrai/faux, défi et révision.
- Points et historique enregistrés dans le navigateur.
- Interface adaptée au téléphone et à l'ordinateur.
- Manifest et service worker pour l'installation PWA.

## Limites actuelles
Pas encore de comptes utilisateurs, de synchronisation Supabase ni d'IA générative. Les données restent sur l'appareil et dans le navigateur utilisé. Cette version simplifiée accepte les fichiers texte TXT/MD, pas encore PDF ni photos.

## Publication
Le workflow GitHub Actions `.github/workflows/deploy.yml` publie le contenu sur GitHub Pages. Active GitHub Pages dans Settings > Pages, en choisissant GitHub Actions comme source si nécessaire.
