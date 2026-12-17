/*
 * ============================================================
 *  MES PROJETS
 *  Pour ajouter un projet : copier un bloc { ... }, le coller
 *  dans la liste et changer les textes. L'ordre de la liste
 *  est l'ordre d'affichage.
 * ============================================================
 *
 *  id        : identifiant court, sans espace ni accent (ex. "jeu-2d")
 *  title     : titre du projet
 *  kind      : "Projet pro", "Projet Epitech", "Projet perso"…
 *  date      : période affichée
 *  categories: filtres où le projet apparaît : "python", "web", "java", "devops"
 *  tags      : technologies (toutes affichées dans l'encadré du titre)
 *  cover     : { hue: … } = teinte de l'encadré du titre, de 0 à 360 (200 bleu, 150 vert, 330 rose…)
 *  details   : affichés sur la carte ouverte. Garder des textes COURTS :
 *                contexte : 1 phrase
 *                role     : 2 à 4 puces, une par ligne. Une puce avec sous-puces
 *                           s'écrit ["Puce", "sous-puce 1", "sous-puce 2"]
 *                learned  : 1 phrase
 *  pitch     : texte affiché à la place des détails s'il n'y en a pas
 *  note      : petite remarque en italique (facultatif)
 *  noteItalic: false = la remarque s'affiche en écriture normale
 *  links     : liens : code, doc, site… (supprimer ceux qui n'existent pas)
 *  demo      : chemin vers la démo jouable (ex. "demos/jeu-2d/index.html"),
 *              ou null s'il n'y en a pas
 *  langs     : langues de la démo, ex. ["fr", "en"] : ajoute un bouton FR / EN
 *              dans la fenêtre de démo (la démo reçoit ?lang=fr ou ?lang=en)
 *  upcoming  : true = démo « bientôt disponible »
 */

window.PROJECTS = [
  {
    id: "donnees-physio",
    title: "Analyse de données visuelles et posturales",
    kind: "Projet pro · R&D",
    date: "2024 — 2026",
    categories: ["python"],
    tags: ["Python", "Bash", "R Studio", "Excel", "Statistiques", "IA"],
    cover: { hue: 200 },
    details: {
      contexte:
        "Étude exploratoire chez EssilorLuxottica sur des données oculaires (eye-tracking) et posturales (capture de mouvement).",
      role: [
        "Scripts Python et Bash, écrits avec l'aide de l'IA, pour traiter les données brutes",
        "Calculs, interprétation et mise en forme des résultats",
        "Tests statistiques sous R Studio (ANOVA, Student, Mann-Whitney, Khi²)",
      ],
      learned:
        "Je me suis formé seul à Python et apprend de nouveaux workflow grâce à l'IA. C'est ce projet qui m'a donné envie de faire de la programmation mon métier.",
    },
    links: {},
    note: "Code confidentiel (propriété d'EssilorLuxottica)",
    demo: null,
  },
  {
    id: "jobboard",
    title: "JobBoard",
    kind: "Projet Epitech · en équipe",
    date: "2026",
    categories: ["web", "python"],
    tags: ["Python", "Flask", "SQLite", "API REST", "CRUD", "Git"],
    cover: { hue: 150 },
    details: {
      contexte:
      "Premier projet d'équipe à Epitech : un site d'offres d'emploi avec un espace candidat, un espace recruteur et un espace administrateur.",
      role: [
        "Back-end : base de données SQLite et API Python / Flask, avec des routes organisées en Blueprints",
        "Recherche par filtres, CRUD et interface d'administration complète",
        "Hachage des mots de passe et tests de sécurité",
        "Contrat d'API rédigé avec l'équipe front-end",
      ],
      learned:
      "Concevoir une base de données solide et sécurisée, et permettre la transmission des connaissances à l'équipe.",
    },
    links: {
      code: "https://github.com/Yohan-AVRONSART/Projets/tree/main/Projet_JobBoard",
    },
    demo: null,
  },
  {
    id: "jeu-2d",
    title: "Cropa : jeu 2D de ferme et de défense",
    kind: "Projet Epitech · en équipe de 3",
    date: "Nov. 2026",
    categories: ["java"],
    pitch:
    "Le jour, on plante et on vend ses récoltes ; la nuit, des vagues de monstres attaquent la ferme.",
    tags: ["Java", "libGDX", "POO", "Design patterns", "UML", "JUnit", "Gradle"],
    cover: { hue: 280 },
    details: {
      contexte:
      "Jeu 2D en équipe de trois : le jour, on cultive et on vend ses récoltes ; la nuit, des vagues de monstres attaquent la ferme.",
      role: [
        [
          "Création des personnages du jeu",
          "Ennemis : hiérarchie de classes, vagues de la nuit, interactions avec les plantes et les défenses",
          "Autres personnages : insertion de leurs interactions au sein de la partie",
        ],
        "Leurs déplacements, avec le pattern Strategy",
        "Diagrammes de séquence UML et preuve de jouabilité",
      ],
      learned:
        "Première expérience et acquisition des bases de la programmation orientée objet. Concevoir à plusieurs une architecture objet propre et la documenter en UML.",
      },
      note: "Jouable en français ou en anglais, à la souris · environ 10 min par partie",
      links: {
        code: "https://github.com/Yohan-AVRONSART/Projets/tree/main/2D_game",
      },
      demo: "demos/jeu-2d/index.html",
      // Langues proposées dans la fenêtre de démo (la 1re est celle par défaut)
      langs: ["fr", "en"],
    },
    {
      id: "popeye",
      title: "Popeye : application de vote conteneurisée",
      kind: "Projet Epitech · DevOps",
      date: "2026",
      categories: ["devops"],
      tags: ["Docker", "Docker Compose", "PostgreSQL", "Redis", "Python", "Java", "Node.js"],
      cover: { hue: 190 },
      details: {
        contexte:
        "Rendre lançable en quelques commandes une application de vote en 5 services : vote (Python), file d'attente (Redis), traitement (Java), base PostgreSQL et résultats en direct (Node.js).",
        role: [
          "Un Dockerfile par application : images légères, utilisateur non-root, build multi-stage pour Java (320 Mo au lieu de 800)",
          "Orchestration Docker Compose : healthchecks, ordre de démarrage, redémarrage automatique",
          "Réseaux isolés : la base de données et la file d'attente ne sont jamais exposées",
          "Mots de passe dans un .env non versionné : sans eux, l'application refuse de démarrer",
        ],
        learned:
        "Concevoir une architecture conteneurisée sûre et reproductible, documentée pour que n'importe qui puisse la lancer.",
      },
      links: {
        code: "https://github.com/Yohan-AVRONSART/Projets/tree/main/DevOps/Projet_popeye",
      },
      demo: null,
    },
    {
      id: "chocolatine",
      title: "Chocolatine : intégration continue",
      kind: "Projet Epitech · DevOps",
      date: "2026",
      categories: ["devops"],
      tags: ["GitHub Actions", "YAML", "Tests unitaires", "Lint"],
      cover: { hue: 30 },
      details: {
        contexte:
        "Mettre en place une CI pour une calculatrice livrée volontairement buggée, en deux versions : ligne de commande (C) et web (React / TypeScript).",
        role: [
          "Pipeline GitHub Actions en YAML : build, 82 tests unitaires, couverture et lint à chaque push",
          "Correction du code au fil des exécutions, jusqu'à ce que tout passe au vert",
          "Copie vers un dépôt miroir uniquement si tous les contrôles réussissent",
          "Sécurité : clé de déploiement en secret, permissions minimales, versions des actions figées",
        ],
        learned: "Automatiser les vérifications pour ne livrer que du code testé.",
      },
      links: {
        code: "https://github.com/Yohan-AVRONSART/Projets/tree/main/DevOps/Projet_chocolatine",
      },
      demo: null,
    },
    {
      id: "cesar",
      title: "Chiffrement de César",
      kind: "Projet Epitech · Piscine Python",
      date: "2026",
      categories: ["python"],
      tags: ["Python", "Algorithmique", "Git", "Linux"],
      cover: { hue: 330 },
      details: {
        contexte:
        "Piscine Python d'Epitech : chiffrer un message en décalant chaque lettre de n rangs dans l'alphabet. Ce n, c'est la clé.",
        role: [
          "Deux programmes Python : l'un chiffre, l'autre déchiffre",
          "Version web jouable ici, qui casse aussi le code par analyse de fréquence",
        ],
        learned: "Progresser en algorithmique et consolider mes bases en Python.",
      },
      links: {
        code: "https://github.com/Yohan-AVRONSART/Projets/tree/main/Encryptage_Caesar",
        doc: "https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage",
      },
      demo: "demos/cesar/index.html",
    },
    {
      id: "portfolio",
      title: "Ce portfolio",
      kind: "Projet perso",
      date: "2026",
      categories: ["web"],
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      cover: { hue: 250 },
      details: {
        contexte:
        "Né à la fin de la piscine Web d'Epitech, puis refondu en vitrine one-page pour les recruteurs.",
        role: [
          "Site en HTML, CSS et JavaScript, sans framework",
          "Intégration de démos jouables",
          "Réception des messages du formulaire de contact par e-mail, avec FormSubmit et un filtre anti-spam",
        ],
        learned: "Mettre en pratique HTML, CSS et JavaScript sur un vrai projet.",
      },
      links: {},
      note: "Vous êtes dessus 🙂",
      noteItalic: false,
      demo: null,
    },
];
