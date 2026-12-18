/* ==========================================================
   Portfolio — interactions
   Les données des projets sont dans js/projects.js
   ========================================================== */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PROJECTS = window.PROJECTS || [];

  const escapeHTML = (str = "") =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Année du pied de page ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- En-tête : fond au défilement ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const burger = $("#burger");
  const nav = $("#nav");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- Lien actif dans le menu ---------- */
  const links = $$(".nav__link");
  const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* ---------- Phrase d'accroche tapée au clavier ---------- */
  const typed = $("#typed");
  if (typed && !reduceMotion) {
    const text = typed.textContent;
    typed.textContent = "";
    let i = 0;
    const type = () => {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(type, 45 + Math.random() * 45);
    };
    setTimeout(type, 400);
  }

  /* ---------- Apparition au défilement ---------- */
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  const observeReveals = (root = document) => $$(".reveal:not(.is-visible)", root).forEach((el) => revealer.observe(el));
  observeReveals();

  /* ==========================================================
     PROJETS
     ========================================================== */
  // Filtres par langage : l'id correspond aux "categories" de js/projects.js
  const FILTERS = [
    { id: "tous", label: "Tous" },
    { id: "python", label: "Python" },
    { id: "web", label: "Web" },
    { id: "java", label: "Java" },
    { id: "devops", label: "DevOps" },
  ];
  const LINK_LABELS = { code: "Code source", doc: "Documentation", site: "Voir le site", video: "Vidéo" };
  const ICON_EXT = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  const ICON_PLAY = '<svg aria-hidden="true" viewBox="0 0 24 24" class="icon-fill"><path d="M7 4.5v15l12-7.5-12-7.5Z"/></svg>';

  const grid = $("#projects-grid");
  const filtersBox = $("#filters");
  const hasDemo = (p) => Boolean(p.demo);
  const matches = (p, f) => f === "tous" || (p.categories || []).includes(f);


  // En-tête de carte : badge démo, type, titre et toutes les compétences
  const headHTML = (p, { tag = "h3", id = "" } = {}) => {
    const badges = [
      hasDemo(p) ? '<span class="pill pill--demo">▶ Démo</span>' : "",
      p.upcoming && !hasDemo(p) ? '<span class="pill pill--soon">Démo bientôt</span>' : "",
    ].join("");
    return `
      <header class="card__head">
        ${badges ? `<div class="card__badges">${badges}</div>` : ""}
        <p class="card__meta">${escapeHTML(p.kind || "")}${p.date ? ` · ${escapeHTML(p.date)}` : ""}</p>
        <${tag} class="card__title"${id ? ` id="${id}"` : ""}>${escapeHTML(p.title)}</${tag}>
        <ul class="tags">${(p.tags || []).map((t) => `<li class="tag">${escapeHTML(t)}</li>`).join("")}</ul>
      </header>`;
  };

  const linksHTML = (p) =>
    Object.entries(p.links || {})
      .filter(([, url]) => url)
      .map(
        ([key, url]) =>
          `<a class="card__btn" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(LINK_LABELS[key] || key)} ${ICON_EXT}</a>`
      )
      .join("");

  // Contenu de la carte ouverte : contexte, rôle (puces), ce que j'en retiens
  const detailsHTML = (p) => {
    const d = p.details;
    if (!d) return `<p class="card__pitch">${escapeHTML(p.pitch || "")}</p>`;
    // Une puce peut avoir des sous-puces : ["Puce", "sous-puce 1", "sous-puce 2"]
    const roleHTML = (r) =>
      Array.isArray(r)
        ? `<li>${escapeHTML(r[0])}<ul>${r.slice(1).map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ul></li>`
        : `<li>${escapeHTML(r)}</li>`;
    const roles = [].concat(d.role || []);
    return `
      <dl class="card__details">
        ${d.contexte ? `<div><dt>Contexte</dt><dd>${escapeHTML(d.contexte)}</dd></div>` : ""}
        ${roles.length ? `<div><dt>Mon rôle</dt><dd><ul>${roles.map(roleHTML).join("")}</ul></dd></div>` : ""}
        ${d.learned ? `<div><dt>Ce que j'en retiens</dt><dd>${escapeHTML(d.learned)}</dd></div>` : ""}
      </dl>`;
  };

  const cardHTML = (p, index) => {
    const demoBtn = hasDemo(p)
      ? `<button class="card__btn card__btn--demo" type="button" data-demo="${escapeHTML(p.id)}">${ICON_PLAY} Essayer la démo</button>`
      : p.upcoming
        ? `<button class="card__btn" type="button" disabled>Démo en préparation</button>`
        : "";

    return `
      <article class="card" style="--hue:${Number(p.cover?.hue) || 205}; animation-delay:${index * 70}ms">
        ${headHTML(p)}
        <div class="card__body">
          <div class="card__more">
            ${detailsHTML(p)}
            ${p.note ? `<p class="card__note${p.noteItalic === false ? " card__note--plain" : ""}">${escapeHTML(p.note)}</p>` : ""}
            <div class="card__actions">
              ${demoBtn}
              ${linksHTML(p)}
            </div>
          </div>
        </div>
      </article>`;
  };

  const renderProjects = (filter) => {
    const list = PROJECTS.filter((p) => matches(p, filter));
    if (!list.length) {
      grid.innerHTML = '<p class="projects__empty">Aucun projet dans cette catégorie pour le moment.</p>';
      return;
    }
    // Rangées de 4 cartes maximum, équilibrées (7 projets → 4 + 3)
    const rows = Math.ceil(list.length / 4);
    const perRow = Math.ceil(list.length / rows);
    let html = "";
    for (let i = 0; i < list.length; i += perRow) {
      html += `<div class="projects__row">${list.slice(i, i + perRow).map((p, k) => cardHTML(p, i + k)).join("")}</div>`;
    }
    grid.innerHTML = html;
  };

  const renderFilters = () => {
    filtersBox.innerHTML = FILTERS.map((f) => ({ ...f, count: PROJECTS.filter((p) => matches(p, f.id)).length }))
      .filter((f) => f.count > 0)
      .map(
        (f) =>
          `<button class="filter" type="button" data-filter="${f.id}" aria-pressed="${f.id === "tous"}">${f.label} <span class="filter__count">${f.count}</span></button>`
      )
      .join("");
  };

  if (grid && PROJECTS.length) {
    renderFilters();
    renderProjects("tous");

    filtersBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$(".filter", filtersBox).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderProjects(btn.dataset.filter);
    });

    grid.addEventListener("click", (e) => {
      const demoBtn = e.target.closest("[data-demo]");
      if (demoBtn) openDemo(demoBtn.dataset.demo);
    });
  }

  /* ==========================================================
     FENÊTRES
     ========================================================== */
  const demoModal = $("#demo-modal");
  let demoFrame = $("#demo-iframe");
  // Une fenêtre neuve à chaque chargement : un jeu qui se ferme ne gêne pas le suivant
  const freshFrame = () => {
    const f = demoFrame.cloneNode(false);
    f.removeAttribute("src");
    demoFrame.replaceWith(f);
    demoFrame = f;
  };
  let lastFocus = null;

  const openDialog = (dlg) => {
    lastFocus = document.activeElement;
    dlg.showModal();
    document.body.classList.add("modal-open");
  };
  const onDialogClose = () => {
    document.body.classList.remove("modal-open");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  };

  demoModal.addEventListener("close", onDialogClose);
  // Fermer en cliquant à côté
  demoModal.addEventListener("click", (e) => {
    if (e.target === demoModal || e.target.closest("[data-close]")) demoModal.close();
  });

  const demoLangs = $("#demo-langs");
  const LANG_LABELS = { fr: "Français", en: "English" };

  // Charge la démo, dans la langue demandée si elle en propose plusieurs
  function loadDemo(p, lang) {
    const src = lang ? `${p.demo}?lang=${lang}` : p.demo;
    $("#demo-newtab").href = src;
    freshFrame();
    demoFrame.src = src;
    demoLangs.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
    );
    setTimeout(() => demoFrame.focus(), 300); // pour que le clavier contrôle directement la démo
  }

  function openDemo(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !p.demo) return;
    $("#demo-title").textContent = p.title;
    const langs = p.langs || [];
    demoLangs.hidden = langs.length < 2;
    demoLangs.innerHTML = langs
      .map(
        (l) =>
          `<button class="demo__lang" type="button" data-lang="${escapeHTML(l)}" title="${escapeHTML(LANG_LABELS[l] || l)}">${escapeHTML(l.toUpperCase())}</button>`
      )
      .join("");
    demoLangs.onclick = (e) => {
      const b = e.target.closest("[data-lang]");
      if (b && b.getAttribute("aria-pressed") !== "true") loadDemo(p, b.dataset.lang);
    };
    loadDemo(p, langs[0]);
    openDialog(demoModal);
    history.replaceState(null, "", `#demo/${p.id}`);
  }

  // Le jeu envoie « game-quit » quand on clique sur « Quitter » : on ferme la fenêtre
  window.addEventListener("message", (e) => {
    if (e.origin === location.origin && e.data === "game-quit" && demoModal.open) demoModal.close();
  });

  demoModal.addEventListener("close", () => {
    freshFrame(); // coupe le son et libère la mémoire
    if (location.hash.startsWith("#demo/")) history.replaceState(null, "", "#projets");
  });

  $("#demo-fullscreen").addEventListener("click", () => {
    const el = $(".demo__frame", demoModal);
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().then(() => demoFrame.focus()).catch(() => {});
  });

  // Lien direct vers une démo : monsite/#demo/cesar
  const deepLink = location.hash.match(/^#demo\/([\w-]+)$/);
  if (deepLink) openDemo(deepLink[1]);

  /* ==========================================================
     MENTIONS LÉGALES : un lien vers #mentions-legales déplie le bloc
     ========================================================== */
  const legal = $("#mentions-legales");
  if (legal) {
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href="#mentions-legales"]');
      if (!link) return;
      e.preventDefault();
      legal.open = true;
      legal.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", "#mentions-legales");
    });
    if (location.hash === "#mentions-legales") legal.open = true;
  }

  /* ==========================================================
     CONTACT
     ========================================================== */
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Copié ✓";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = "Copier";
          btn.classList.remove("is-copied");
        }, 2000);
      } catch {
        window.location.href = `mailto:${btn.dataset.copy}`;
      }
    });
  });

  const form = $("#contact-form");
  const status = $("#form-status");

  /* Vérification des champs avant l'envoi.
     Chaque règle renvoie un message d'erreur, ou "" si le champ est correct. */
  const MSG_MIN = 20;
  const MSG_MAX = 3000;
  const RULES = {
    nom: (v) => {
      if (!v) return "Indiquez votre nom et prénom.";
      if (v.length < 2) return "Ce nom est trop court.";
      if (!/^[\p{L}][\p{L}\p{M} '’.-]*$/u.test(v)) return "Le nom ne doit contenir que des lettres, espaces, tirets ou apostrophes.";
      if ((v.match(/\p{L}/gu) || []).length < 2) return "Ce nom est trop court.";
      return "";
    },
    entreprise: (v) => (v.length > 100 ? "Ce nom d'entreprise est trop long (100 caractères maximum)." : ""),
    email: (v) => {
      if (!v) return "Indiquez votre adresse e-mail, pour que je puisse vous répondre.";
      const ok = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v) && !v.includes("..") && v.length <= 254;
      return ok ? "" : "Cette adresse e-mail semble incorrecte (exemple : prenom.nom@entreprise.fr).";
    },
    message: (v) => {
      if (!v) return "Écrivez votre message.";
      if (v.length < MSG_MIN) return `Votre message est un peu court (${MSG_MIN} caractères minimum).`;
      if (v.length > MSG_MAX) return `Votre message est trop long (${MSG_MAX} caractères maximum).`;
      if ((v.match(/https?:\/\//gi) || []).length > 3) return "Merci de limiter les liens à 3 par message.";
      return "";
    },
  };

  // Vérifie un champ et affiche (ou efface) son message d'erreur
  const checkField = (input) => {
    const error = RULES[input.name](input.value.trim());
    input.setAttribute("aria-invalid", String(Boolean(error)));
    $(`#${input.id}-error`).textContent = error;
    return !error;
  };

  if (form) {
    const fields = Object.keys(RULES).map((name) => form.elements[name]);
    fields.forEach((input) => {
      // Vérifié quand on quitte le champ, puis à chaque frappe s'il est en erreur
      input.addEventListener("blur", () => {
        if (input.value.trim() || input.hasAttribute("aria-invalid")) checkField(input);
      });
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") checkField(input);
      });
    });

    // Compteur de caractères du message
    const message = form.elements.message;
    const counter = $("#message-count");
    const updateCount = () => {
      const n = message.value.trim().length;
      counter.textContent = `${n} / ${MSG_MAX}`;
      counter.classList.toggle("is-over", n > MSG_MAX);
    };
    message.addEventListener("input", updateCount);
    form.addEventListener("reset", () => setTimeout(() => {
      updateCount();
      fields.forEach((f) => {
        f.removeAttribute("aria-invalid");
        $(`#${f.id}-error`).textContent = "";
      });
    }));

    // Nos messages remplacent les bulles du navigateur (sans JavaScript, le navigateur vérifie seul)
    form.noValidate = true;
  }

  const pageLoadedAt = Date.now();
  if (form && window.fetch) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form__status";
      status.textContent = "";

      const fields = Object.keys(RULES).map((name) => form.elements[name]);
      const invalid = fields.filter((f) => !checkField(f));
      if (invalid.length) {
        status.classList.add("is-error");
        status.textContent =
          invalid.length > 1 ? "Merci de corriger les champs indiqués en rouge." : "Merci de corriger le champ indiqué en rouge.";
        invalid[0].focus();
        return;
      }

      // Anti-robot : champ piège rempli, ou formulaire envoyé moins de 3 s après l'ouverture de la page
      if (form.elements._honey.value || Date.now() - pageLoadedAt < 3000) {
        form.reset();
        status.classList.add("is-ok");
        status.textContent = "Merci ! Votre message est bien parti, je vous réponds rapidement.";
        return;
      }

      const submit = $("button[type=submit]", form);
      const original = submit.innerHTML;
      submit.disabled = true;
      submit.textContent = "Envoi en cours…";
      try {
        const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.success === false) throw new Error(data.message || "Erreur");
        form.reset();
        status.classList.add("is-ok");
        status.textContent = "Merci ! Votre message est bien parti, je vous réponds rapidement.";
      } catch {
        status.classList.add("is-error");
        status.textContent = "Oups, l'envoi a échoué. Écrivez-moi directement par e-mail.";
      } finally {
        submit.disabled = false;
        submit.innerHTML = original;
      }
    });
  }
})();
