# Portfolio — Yohan Avronsart

> `< Programmons notre réussite />`

Portfolio one-page de Yohan Avronsart, étudiant à Epitech et ancien chargé d'études R&D chez
EssilorLuxottica. Je cherche une **alternance de 2 ans en analyse de données à partir de septembre 2027**.

- **LinkedIn** : <https://www.linkedin.com/in/yohan-avronsart-973181307/>
- **GitHub** : <https://github.com/Yohan-AVRONSART>

## Structure

```
├── index.html            # La page unique : accueil, à propos, projets, parcours, compétences, contact
├── css/style.css         # Tout le style (couleurs réglables en haut du fichier, dans :root)
├── js/
│   ├── projects.js       # ← LES PROJETS : c'est le seul fichier à modifier pour en ajouter
│   └── main.js           # Interactions : menu, filtres, fenêtres, démos, formulaire
├── demos/                # Les démos jouables, une par dossier
│   ├── cesar/index.html  # Démo : chiffrement de César
│   └── jeu-2d/           # Démo : Cropa, le jeu 2D Java/libGDX compilé pour le web (TeaVM)
├── assets/
│   ├── cv.pdf
│   └── photo_yohan.jpg
└── .nojekyll             # Indique à GitHub Pages de publier les fichiers tels quels
```

Pas de framework et pas d'étape de build : les fichiers du dépôt sont exactement ceux publiés.

## Ajouter un projet

Ouvrir `js/projects.js`, copier un bloc `{ ... }` existant, le coller dans la liste et changer
les textes. Le haut du fichier explique chaque champ. La carte et les filtres se mettent à jour
automatiquement ; le nombre de projets du bandeau de chiffres clés se change à la main dans `index.html`.

## Ajouter une démo jouable

1. Créer un dossier `demos/<nom-du-projet>/` et y mettre la version web du projet, avec un
   `index.html` comme point d'entrée.
2. Dans `js/projects.js`, sur le projet concerné : `demo: "demos/<nom-du-projet>/index.html"`
   (et retirer `upcoming: true` s'il y était).
3. Si la démo existe en plusieurs langues : `langs: ["fr", "en"]`. Un bouton FR / EN apparaît
   dans la fenêtre de démo, qui recharge la démo avec `?lang=fr` ou `?lang=en`.

La démo s'ouvre alors dans une fenêtre intégrée au portfolio (plein écran possible). On peut
aussi partager un lien direct : `https://<site>/#demo/<id-du-projet>`.

Pour transformer un jeu en version web :

| Le jeu est écrit en… | Outil pour le passer sur le web |
|---|---|
| Java + libGDX | Module `teavm` ([gdx-teavm](https://github.com/xpenatan/gdx-teavm)) : `sh gradlew teavm:gdx_teavm_web_js_build`, puis copier `teavm/build/dist/js/webapp/` (sans `WEB-INF`) dans `demos/` |
| Python + Pygame | [pygbag](https://pypi.org/project/pygbag/) : `pygbag mon_jeu/`, puis copier le dossier `build/web` dans `demos/` |
| C / C++ (SDL, raylib) | [Emscripten](https://emscripten.org/) |
| C + CSFML | Pas de version web directe : il faut porter le jeu (raylib ou JavaScript) |
| Godot / Unity | Export « Web » / « WebGL » intégré au moteur |
| JavaScript / HTML5 | Rien à faire : copier les fichiers dans `demos/` |

## Lancer le site en local

```bash
python3 -m http.server
```

puis ouvrir <http://localhost:8000>. Un serveur local est nécessaire pour que les démos
s'ouvrent correctement (ouvrir `index.html` par double-clic ne suffit pas toujours).

## Publication (GitHub Pages)

Dans le dépôt GitHub : **Settings → Pages → Deploy from a branch**, choisir `main` et `/ (root)`.
Ensuite, chaque `git push` sur `main` met le site à jour en une à deux minutes.

## Crédits

Textes, photo et code personnels. Le jeu Cropa (`demos/jeu-2d/`) est un projet d'équipe
Epitech (Antonin, Axel et Yohan) ; voir les crédits de son dépôt d'origine. Polices Inter, Space Grotesk et JetBrains Mono servies par
[Bunny Fonts](https://fonts.bunny.net/), un service sans traçage et conforme au RGPD. Formulaire de
contact transmis par [FormSubmit](https://formsubmit.co/).
