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
 *  en        : version anglaise (bouton EN de l'en-tête). Mêmes champs que
 *              ci-dessus (title, kind, date, pitch, tags, details, note, links) ;
 *              un champ absent garde sa valeur française.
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
        "Je me suis formé seul à Python et apprend de nouveaux workflow en m'aidant de l'IA. C'est ce projet qui m'a donné envie de faire de la programmation mon métier.",
    },
    // Version anglaise (bouton EN) : remplace les textes ci-dessus
    en: {
      title: "Visual and postural data analysis",
      kind: "Professional project · R&D",
      tags: ["Python", "Bash", "R Studio", "Excel", "Statistics", "AI"],
      details: {
        contexte: "Exploratory study at EssilorLuxottica on eye-tracking and posture (motion capture) data.",
        role: [
          "Python and Bash scripts, written with the help of AI, to process raw data",
          "Calculations, interpretation and presentation of the results",
          "Statistical tests in R Studio (ANOVA, Student's t, Mann-Whitney, Chi²)",
        ],
        learned: "I taught myself Python and keep learning new workflows with the help of AI. This project is what made me want to make programming my career.",
      },
      note: "Confidential code (property of EssilorLuxottica)",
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
    // Version anglaise (bouton EN) : remplace les textes ci-dessus
    en: {
      kind: "Epitech project · team",
      details: {
        contexte: "My first team project at Epitech: a job board with a candidate area, a recruiter area and an admin area.",
        role: [
          "Back-end: SQLite database and Python / Flask API, with routes organised in Blueprints",
          "Filtered search, CRUD and a complete admin interface",
          "Password hashing and security testing",
          "API contract written with the front-end team",
        ],
        learned: "Designing a solid, secure database, and passing knowledge on to the team.",
      },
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
      // Version anglaise (bouton EN) : remplace les textes ci-dessus
      en: {
        title: "Cropa: a 2D farming and defence game",
        kind: "Epitech project · team of 3",
        pitch: "By day, you plant and sell your crops; by night, waves of monsters attack the farm.",
        tags: ["Java", "libGDX", "OOP", "Design patterns", "UML", "JUnit", "Gradle"],
        details: {
          contexte: "A 2D game made by a team of three: by day, you farm and sell your crops; by night, waves of monsters attack the farm.",
          role: [
            [
              "Creating the game's characters",
              "Enemies: class hierarchy, night waves, interactions with plants and defences",
              "Other characters: bringing their interactions into the game",
            ],
            "Their movements, using the Strategy pattern",
            "UML sequence diagrams and proof of playability",
          ],
          learned: "My first experience with object-oriented programming, where I learned its basics. Designing a clean object architecture as a team and documenting it in UML.",
        },
        note: "Playable in French or English, with the mouse · about 10 min per game",
      },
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
      // Version anglaise (bouton EN) : remplace les textes ci-dessus
      en: {
        title: "Popeye: a containerised voting app",
        kind: "Epitech project · DevOps",
        details: {
          contexte: "Make a 5-service voting app launchable in a few commands: voting (Python), queue (Redis), processing (Java), PostgreSQL database and live results (Node.js).",
          role: [
            "One Dockerfile per app: lightweight images, non-root user, multi-stage build for Java (320 MB instead of 800)",
            "Docker Compose orchestration: healthchecks, start-up order, automatic restart",
            "Isolated networks: the database and the queue are never exposed",
            "Passwords in an unversioned .env file: without them, the app refuses to start",
          ],
          learned: "Designing a secure, reproducible containerised architecture, documented so that anyone can run it.",
        },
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
      // Version anglaise (bouton EN) : remplace les textes ci-dessus
      en: {
        title: "Chocolatine: continuous integration",
        kind: "Epitech project · DevOps",
        tags: ["GitHub Actions", "YAML", "Unit tests", "Lint"],
        details: {
          contexte: "Set up CI for a deliberately buggy calculator, in two versions: command line (C) and web (React / TypeScript).",
          role: [
            "GitHub Actions pipeline in YAML: build, 82 unit tests, coverage and lint on every push",
            "Fixing the code run after run, until everything turned green",
            "Mirroring to another repository only when every check passes",
            "Security: deploy key kept as a secret, minimal permissions, pinned action versions",
          ],
          learned: "Automating checks so that only tested code ships.",
        },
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
      // Version anglaise (bouton EN) : remplace les textes ci-dessus
      en: {
        title: "Caesar cipher",
        kind: "Epitech project · Python bootcamp",
        tags: ["Python", "Algorithms", "Git", "Linux"],
        details: {
          contexte: "Epitech Python bootcamp: encrypt a message by shifting each letter n places in the alphabet. That n is the key.",
          role: [
            "Two Python programs: one encrypts, the other decrypts",
            "A web version you can try here, which also cracks the code by frequency analysis",
          ],
          learned: "Improving my algorithmic skills and strengthening my Python basics.",
        },
        links: {
          doc: "https://en.wikipedia.org/wiki/Caesar_cipher",
        },
      },
      links: {
        code: "https://github.com/Yohan-AVRONSART/Projets/tree/main/Encryptage_Caesar",
        doc: "https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage",
      },
      demo: "demos/cesar/index.html",
      langs: ["fr", "en"],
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
      // Version anglaise (bouton EN) : remplace les textes ci-dessus
      en: {
        title: "This portfolio",
        kind: "Personal project",
        details: {
          contexte: "Started at the end of the Epitech Web bootcamp, then redesigned as a one-page showcase for recruiters.",
          role: [
            "Website in HTML, CSS and JavaScript, with no framework",
            "Integration of playable demos",
            "Contact form messages delivered by e-mail, with FormSubmit and a spam filter",
          ],
          learned: "Putting HTML, CSS and JavaScript into practice on a real project.",
        },
        note: "You're on it 🙂",
      },
      links: {},
      note: "Vous êtes dessus 🙂",
      noteItalic: false,
      demo: null,
    },
];
