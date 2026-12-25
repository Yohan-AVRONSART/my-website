/*
 * ============================================================
 *  VERSION ANGLAISE DE LA PAGE
 *  Le français reste écrit directement dans index.html.
 *  Chaque élément traduit porte data-i18n="clé" dans index.html ;
 *  sa traduction anglaise est ici, sous la même clé.
 *  (Les textes des projets sont dans js/projects.js, bloc « en ».)
 *
 *  Pour modifier un texte anglais : changer la valeur ci-dessous.
 *  Pour traduire un nouvel élément : ajouter data-i18n="ma_cle" sur
 *  la balise dans index.html, puis ma_cle: "texte anglais" ici.
 *  Les valeurs peuvent contenir du HTML (<strong>, <br />…).
 * ============================================================
 */
window.I18N_EN = {
  /* ---------- En-tête et menu ---------- */
  doc_title: "Yohan Avronsart · Data & development — Portfolio",
  doc_description:
    "Portfolio of Yohan Avronsart, Epitech student and former R&D research officer at EssilorLuxottica. Projects, live demos and background. Looking for a 2-year work-study contract in data analysis from September 2027.",
  a_top: "Back to the top of the page",
  a_menu_open: "Open the menu",
  a_nav: "Main navigation",
  nav_home: "Home",
  nav_about: "About",
  nav_projects: "Projects",
  nav_path: "Background",
  nav_skills: "Skills",
  nav_contact: "Contact",

  /* ---------- Accueil ---------- */
  tagline: "< Let's program our success />",
  tagline_sr: "Let's program our success",
  hero_role: "Epitech student · data scientist",
  hero_lead:
    "After <strong>2 years of R&amp;D at EssilorLuxottica</strong>, where I analysed vision and posture data, I am now training in <strong>software development and data</strong>. What I do best: turning raw measurements into reliable results.",
  hero_status:
    "I am looking for a <strong>2-year work-study contract in data analysis</strong> starting <strong>September 2027</strong>, alternating 6 weeks at work / 2 weeks at school.",
  cv_download: "Download my CV (in French)",
  a_linkedin: "LinkedIn (new tab)",
  a_github: "GitHub (new tab)",
  photo_alt: "Portrait of Yohan Avronsart",
  a_scroll: "Scroll down to the About section",

  /* ---------- Chiffres clés ---------- */
  a_facts: "At a glance",
  fact_projects: "projects completed",
  fact_langs: 'languages used<br /><span class="fact__detail">Python · SQL · JavaScript · Java · Bash · HTML/CSS</span>',
  fact_since: "since",
  fact_python: "coding in Python",

  /* ---------- 01 · À propos ---------- */
  about_eyebrow: "01 · About",
  about_title: 'From vision science<br />to <span class="accent">data science</span>',
  about_text: `
              <p>
                With a <strong>Master's degree in Vision Science</strong>, I spent nearly two years in R&amp;D at
                <strong>EssilorLuxottica</strong>. I designed experimental research protocols, then processed and
                analysed the data they produced.
              </p>
              <p>
                Now in the <strong>Pre-MSc at Epitech</strong>, I am aiming for the <strong>Big Data &amp; AI
                Master's</strong> to become a data scientist. I combine scientific rigour with technical skills that
                I build up project after project.
              </p>`,
  strength1_title: "Scientific rigour",
  strength1_text:
    "Experimental protocols, statistical tests (ANOVA, Student's t, Mann-Whitney, Chi²) and reports in French and English.",
  strength2_title: "Data &amp; code",
  strength2_text: "Python and Bash scripts, analysis with Excel and R.<br>At Epitech: Python / Flask APIs and SQL databases.",
  strength3_title: "Project management and communication",
  strength3_text:
    "I supervised interns and apprentices in R&amp;D.<br>In team projects, I coordinated the back-end with the front-end.",

  /* ---------- 02 · Projets ---------- */
  projects_eyebrow: "02 · Projects",
  projects_title: 'What I have <span class="accent">built</span>',
  projects_intro:
    'Professional, school and personal projects. Projects marked <span class="pill pill--demo">▶ Demo</span> can be tried right here, with nothing to install. <span class="hover-hint">Hover over a card to open it.</span>',
  a_filters: "Filter projects",

  /* ---------- 03 · Parcours ---------- */
  path_eyebrow: "03 · Background",
  path_title: 'My <span class="accent">background</span>',
  path_exp: "Experience",
  path_edu: "Education",
  job1: `
                  <p class="timeline__date">Oct. 2024 — Mar. 2026</p>
                  <h4 class="timeline__title">Innovation Study Manager <span class="timeline__type">Fixed-term</span></h4>
                  <p class="timeline__place">EssilorLuxottica · PresAge department, Paris</p>
                  <ul class="timeline__list">
                    <li>Studies on progressive lenses, in <strong>virtual reality</strong> and in real life</li>
                    <li>Design of <strong>research protocols</strong> with innovative hypotheses on visual behaviour and how subjects adapt</li>
                    <li><strong>Data processing and analysis</strong> with Excel and Python</li>
                    <li>Statistical analysis, modelling and 3D printing</li>
                    <li>Supervision of interns and apprentices</li>
                  </ul>`,
  job2: `
                  <p class="timeline__date">Jan. — Jun. 2024</p>
                  <h4 class="timeline__title">R&amp;D Intern</h4>
                  <p class="timeline__place">EssilorLuxottica · Foresight &amp; Research</p>
                  <ul class="timeline__list">
                    <li>Study of <strong>eye movements</strong>: data acquisition with an eye-tracker</li>
                    <li>Analysis with Excel and Python, statistics with R and Rcmdr</li>
                  </ul>`,
  job3: `
                  <p class="timeline__date">May — Jun. 2023</p>
                  <h4 class="timeline__title">R&amp;D Intern</h4>
                  <p class="timeline__place">EssilorLuxottica · Consumers Experience / CAPE</p>
                  <ul class="timeline__list">
                    <li>Study on <strong>smart glasses</strong>: data processing with Excel, R and Rcmdr</li>
                  </ul>`,
  edu1: `
                  <p class="timeline__date">2026 — 2027 · <span class="accent">in progress</span></p>
                  <h4 class="timeline__title">Pre-Master of Science · Management and architecture of information systems</h4>
                  <p class="timeline__place">Epitech, Le Kremlin-Bicêtre (France)</p>
                  <p class="timeline__text">Python, SQL, HTML / CSS, JavaScript, Java. Goal: the Big Data &amp; AI Master's.</p>
                  <ul class="timeline__list">
                    <li><strong>JobBoard</strong>: back-end, Flask API, secure SQL database</li>
                    <li><strong>2D game</strong>: object-oriented programming, libGDX</li>
                    <li><strong>Python bootcamp</strong>: Linux, Git, project-based learning</li>
                    <li><strong>Web bootcamp</strong>: HTML, CSS, JavaScript, Bash, responsive website</li>
                  </ul>`,
  edu2: `
                  <p class="timeline__date">2022 — 2024</p>
                  <h4 class="timeline__title">Master's degree in Vision Science</h4>
                  <p class="timeline__place">Université Paris-Saclay</p>
                  <p class="timeline__text">Anatomy and diseases of the eye, neurology, physics of light.</p>`,

  /* ---------- 04 · Compétences ---------- */
  skills_eyebrow: "04 · Skills",
  skills_title: 'My <span class="accent">toolbox</span>',
  skills_langs: "Languages &amp; frameworks",
  skills_data: "Data &amp; statistics",
  skills_tools: "Tools",
  skills_soft: "Soft skills",
  skills_spoken: "Languages",
  skills_hobbies: "Outside of code",
  chip_excel: "Advanced Excel (macros, formulas)",
  chip_student: "Student's t",
  chip_chi2: "Chi²",
  chip_corr: "Correlations",
  chip_mocap: "Motion capture",
  chip_office: "Microsoft Office",
  chip_vr: "Virtual reality",
  chip_team: "Teamwork",
  chip_autonomy: "Autonomy",
  chip_rigour: "Rigour",
  chip_mentoring: "Mentoring",
  spoken_list: `
                <li><span>French</span><span class="langs__level">Native</span></li>
                <li><span>English</span><span class="langs__level">C1 · Linguaskill</span></li>
                <li><span>German</span><span class="langs__level">Beginner</span></li>`,
  hobby_handball: "🤾 Handball (competitive)",
  hobby_badminton: "🏸 Badminton (competitive)",
  hobby_basket: "🏀 Basketball (casual)",
  hobby_theatre: "🎭 Theatre",

  /* ---------- 05 · Contact ---------- */
  contact_title: 'Let\'s program <span class="accent">your</span> success',
  contact_text:
    "Looking for a work-study student in data analysis from September 2027? Write to me, I reply quickly.",
  copy: "Copy",
  a_copy: "Copy the e-mail address",
  cv_pdf: "Download the PDF (in French)",
  label_name: "Full name",
  label_company: 'Company <span class="field__opt">(optional)</span>',
  label_email: "E-mail address",
  send: "Send message",
  form_legal:
    'Your data is only used to reply to you and is deleted 12 months after our last exchange. <a href="#mentions-legales">Learn more</a>',

  /* ---------- Pied de page ---------- */
  a_sitemap: "Site map",
  footer_links: "Links",
  footer_cv: "My CV (PDF, in French)",
  footer_data_title: "How your data is used",
  footer_data_text:
    "Messages sent through the contact form are only used to reply to you: they are never sold or shared, and I delete them 12 months after our last exchange. This site uses no cookies and no analytics.",
  footer_more: "Legal notice and data details ↓",
  legal_summary: "Legal notice and data details",
  legal_body: `
            <p>
              <strong>Publisher and publication director:</strong> Yohan Avronsart, private individual. This personal,
              non-professional website presents my background and my projects. Contact:
              <a href="mailto:yohanavronsart@gmail.com">yohanavronsart@gmail.com</a> or the contact form.
            </p>
            <p>
              <strong>Host:</strong> GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco,
              CA 94107, United States. Phone: +1 877 448 4820. For the security of its service, GitHub records
              visitors' IP addresses (see its
              <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">privacy statement</a>).
            </p>
            <p>
              <strong>Contact form:</strong> the data controller is Yohan Avronsart. Your full name, e-mail address
              and message are required; the company is optional. This data is only used to answer your request, on
              the basis of my legitimate interest in handling the messages sent to me (Article 6(1)(f) GDPR). It is
              never sold or used for any other purpose.
            </p>
            <p>
              <strong>Recipients and retention:</strong> I am the only recipient of your messages. They pass through
              <a href="https://formsubmit.co/" target="_blank" rel="noopener noreferrer">FormSubmit</a>
              (see its <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">privacy policy</a>),
              then are stored in my Gmail mailbox (Google). These providers may process data outside the European
              Union. I delete your messages 12 months after our last exchange.
            </p>
            <p>
              <strong>Your rights:</strong> you can ask to access, correct or erase your data, or to restrict its
              processing, and you can object to this processing, by writing to
              <a href="mailto:yohanavronsart@gmail.com">yohanavronsart@gmail.com</a>. If, after contacting me, you
              believe your rights are not being respected, you can lodge a complaint with the
              <a href="https://www.cnil.fr/en/home" target="_blank" rel="noopener noreferrer">CNIL</a>, the French
              data protection authority.
            </p>
            <p>
              <strong>Browsing:</strong> no cookies, no analytics, no advertising trackers. Fonts are served by
              <a href="https://bunny.net/fonts/" target="_blank" rel="noopener noreferrer">Bunny Fonts</a>, which
              states that it keeps no data about visitors. The Cropa game demo stores its files (images, sounds) in a
              technical storage area of your browser in order to run; no personal data is saved there, and you can
              clear it from your browser settings.
            </p>
            <p>
              <strong>Intellectual property and credits:</strong> texts, photo, layout and code of this website
              © 2026 Yohan Avronsart; any reproduction requires my permission. Inter, Space Grotesk and JetBrains Mono
              fonts are licensed under the SIL Open Font License 1.1. LinkedIn and GitHub are trademarks of their
              respective owners; this website is not affiliated with LinkedIn or GitHub.
            </p>
            <p>
              <strong>Language:</strong> this English version is a translation provided for convenience; the French
              version is the reference.
            </p>`,
  made: "Yohan Avronsart · Handmade in HTML, CSS and JavaScript",
  back_top: "Back to top ↑",

  /* ---------- Fenêtre de démo ---------- */
  a_demo_langs: "Demo language",
  demo_newtab: "Open in a new tab ↗",
  demo_fullscreen: "Fullscreen",
  a_demo_close: "Close the demo",
  demo_iframe: "Project demo",
};
