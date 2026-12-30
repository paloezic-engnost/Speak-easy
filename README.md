# Speak Easy

Application pour apprendre l’anglais, en français : exercices, histoires à écouter, examen blanc, suivi des progrès.
Elle fonctionne dans un navigateur, sans compte et sans serveur. Les progrès restent sur l’appareil de chaque utilisateur.

## Mettre en ligne avec GitHub Pages

1. Dépôt **public**, avec tous ces fichiers à la racine (`index.html` doit être visible sur la page du dépôt).
2. **Settings** > **Pages** > Source : **Deploy from a branch** > Branch : **main**, dossier **/ (root)** > **Save**.
3. Après une à deux minutes, l’adresse s’affiche en haut de cette même page : `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/`.

## Installer sur un téléphone

Ouvrir l’adresse dans Safari (iPhone) ou Chrome (Android), puis « Sur l’écran d’accueil ».
Dans Progrès > Voix, « Télécharger toutes les voix » permet de tout utiliser sans connexion.

## Mettre à jour

Remplacer les fichiers modifiés (Add file > Upload files). Le site se met à jour seul, les progrès sont conservés.

## Contenu du dépôt

- `index.html` : toute l’application
- `audio/` : voix enregistrées
- `sw.js`, `manifest.webmanifest`, `icone-*.png` : installation et mode hors connexion

## Licences

- Dictionnaire complémentaire : FreeDict (freedict.org), GNU GPL
- Voix : générées avec le modèle Kokoro-82M, Apache 2.0
- Polices Fredoka et Nunito : SIL Open Font License 1.1

TOEIC est une marque d’ETS. Ce projet n’a aucun lien avec ETS ; les questions sont originales.
