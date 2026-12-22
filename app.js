(() => {
  "use strict";
  const projects = window.PORTFOLIO_PROJECTS || [];
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = window.portfolioT ? window.portfolioT(text) : text;
    return el;
  };
  const icon = name => window.PortfolioIcons ? window.PortfolioIcons.create(name) : make("span");
  const url = project => "proyecto.html?id=" + encodeURIComponent(project.id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer: fine)");

  function cover(project, hero = false) {
    const el = make("div", "cover" + (hero ? " detail-cover" : "") + (hero && project.cover ? " case-cover" : ""));
    el.style.setProperty("--tone", project.tone || "#63558e");
    const source = !hero && project.cardCover ? project.cardCover : project.cover;
    if (source) {
      if (hero) {
        const backdrop = make("img", "case-backdrop");
        backdrop.src = source;
        backdrop.alt = "";
        backdrop.setAttribute("aria-hidden", "true");
        el.append(backdrop);
      }
      const art = make("img", hero ? "case-art" : "");
      art.src = source;
      art.alt = "";
      art.loading = hero ? "eager" : "lazy";
      el.append(art);
    }
    return el;
  }
  function tags(items) {
    const el = make("div", "tags");
    (items || []).forEach(item => el.append(make("span", "", item)));
    return el;
  }
  function makeButton(label, iconName, className) {
    const button = make("button", className);
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.append(icon(iconName));
    return button;
  }
  function previewCard(preview) {
    const link = make("a", "preview-link glass");
    link.href = preview.href;
    if (preview.thumbnail) {
      const thumbnail = make("img", "preview-thumbnail");
      thumbnail.src = preview.thumbnail;
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      link.append(thumbnail);
    }
    const label = make("div");
    label.append(make("strong", "", preview.title), make("p", "", preview.description));
    const arrow = make("span", "preview-arrow");
    arrow.append(icon("arrow"));
    link.append(label, arrow);
    return link;
  }
  function renderProject(project, container) {
    const hero = make("section", "project-hero");
    const art = cover(project, true);
    art.setAttribute("aria-hidden", "true");
    const heading = make("div", "project-hero-copy project-width");
    heading.append(make("h1", "", project.title), make("p", "", project.summary));
    if (project.galleryFirst) {
      const jump = make("a", "button secondary gallery-jump", project.galleryLabel || "Ver imágenes ↓");
      jump.href = "#galeria";
      heading.append(jump);
    }
    hero.append(art, heading);
    const body = make("div", "project-body project-width");
    const intro = make("section", "project-intro");
    intro.append(make("h2", "", "El proyecto"));
    (project.paragraphs || [project.summary]).forEach(p => intro.append(make("p", "", p)));
    if (project.galleryFirst) {
      const gallery = window.PortfolioMedia.render(project);
      gallery.id = "galeria";
      body.append(gallery);
    }
    body.append(intro);
    if (project.caseStudy) {
      const study = project.caseStudy;
      const facts = make("div", "case-facts");
      [{ label: "Rol", value: study.role }, ...(study.facts || []), { label: "Estado", value: study.status }]
        .filter(fact => fact.value).forEach(fact => {
          const cell = make("div", "case-fact glass");
          cell.append(make("small", "", fact.label), make("strong", "", fact.value));
          facts.append(cell);
        });
      body.append(facts);
      const sections = make("div", "case-sections");
      (study.sections || []).forEach(item => {
        const block = make("section", "case-section glass");
        block.append(make("h3", "", item.heading), make("p", "", item.text));
        sections.append(block);
      });
      body.append(sections);
    }
    if (project.audioTracks) {
      const section = make("section", "audio-tracks");
      section.append(make("h2", "", "Escuchar prácticas"));
      project.audioTracks.forEach(track => {
        const item = make("div", "audio-track glass");
        const image = make("img");
        image.src = track.poster;
        image.alt = "";
        const copy = make("div");
        copy.append(make("h3", "", track.title));
        const audio = make("audio");
        audio.controls = true;
        audio.preload = "none";
        audio.src = track.src;
        audio.setAttribute("aria-label", track.title);
        copy.append(audio);
        item.append(image, copy);
        section.append(item);
      });
      body.append(section);
    }
    body.append(tags(project.tags));
    if (project.preview) body.append(previewCard(project.preview));

    if (project.externalGroups) body.append(window.PortfolioMedia.renderExternal(project.externalGroups));
    if (!project.galleryFirst && ((project.gallery && project.gallery.length) || (project.mediaGroups && project.mediaGroups.length))) body.append(window.PortfolioMedia.render(project));
    const group = projects.filter(item => (item.group === "academic") === (project.group === "academic"));
    const index = group.indexOf(project);
    const pager = make("nav", "project-pager");
    pager.setAttribute("aria-label", "Otros proyectos");
    [
      [group[(index - 1 + group.length) % group.length], "Anterior", "back"],
      [group[(index + 1) % group.length], "Siguiente", "next"]
    ].forEach(([item, label, glyph]) => {
      const link = make("a", "pager-link glass");
      link.href = url(item);
      const text = make("span");
      text.append(make("small", "", label), make("strong", "", item.title));
      link.append(icon(glyph), text);
      pager.append(link);
    });
    body.append(pager);
    container.append(hero, body);
  }

  function renderCards(grid, items) {
    if (!grid) return;
    items.forEach((project, index) => {
      const card = make("a", "project-card");
      card.href = url(project);
      const art = cover(project);
      art.append(make("span", "cover-number", String(index + 1).padStart(2, "0")));
      const copy = make("div", "card-copy");
      const row = make("div", "card-title");
      row.append(make("h3", "", project.title), icon("arrow"));
      copy.append(row, make("p", "card-category", project.category));
      card.append(art, copy);
      grid.append(card);
    });
  }
  const disciplines = window.ACADEMIC_DISCIPLINES || [];
  const academic = projects.filter(project => project.group === "academic");
  function disciplineCards(grid) {
    if (!grid) return;
    disciplines.forEach((discipline, index) => {
      const card = make("a", "project-card");
      card.href = "proyecto.html?id=" + discipline.id;
      const art = cover({ cover: discipline.cover });
      art.append(make("span", "cover-number", String(index + 1).padStart(2, "0")));
      const copy = make("div", "card-copy");
      const row = make("div", "card-title");
      row.append(make("h3", "", discipline.title), icon("arrow"));
      copy.append(row, make("p", "card-category", discipline.sections.map(section => section.title).join(" · ")));
      card.append(art, copy);
      grid.append(card);
    });
  }
  function renderDiscipline(discipline, container) {
    document.title = discipline.title + " — " + window.portfolioT("Proyectos académicos") + " — Jael Gutierrez";
    const header = make("section", "discipline-header project-width");
    const back = make("a", "button secondary", "← Todos los rubros");
    back.href = "proyecto.html?id=proyectos-academicos";
    header.append(back, make("h1", "", discipline.title), make("p", "", "Proyectos académicos"));
    container.append(header);
    const body = make("div", "discipline-body project-width");
    const nav = make("nav", "discipline-nav");
    nav.setAttribute("aria-label", "Apartados del rubro");
    discipline.sections.forEach((section, index) => {
      const link = make("a", "button secondary", section.title);
      link.href = "#apartado-" + index;
      nav.append(link);
    });
    body.append(nav);
    const usedIds = new Set();
    discipline.sections.forEach((section, index) => {
      const block = make("section", "discipline-section");
      block.id = "apartado-" + index;
      block.append(make("h2", "", section.title));
      section.entries.forEach(entry => {
        const project = academic.find(item => item.id === entry.id);
        if (!project) return;
        const item = make("article", "discipline-entry");
        if (!usedIds.has(project.id)) { item.id = project.id; usedIds.add(project.id); }
        item.append(make("h3", "", project.title));
        if (entry.tracks) {
          entry.tracks.forEach(n => {
            const track = (project.audioTracks || [])[n];
            if (!track) return;
            const row = make("div", "audio-track glass");
            const image = make("img"); image.src = track.poster; image.alt = "";
            const copy = make("div");
            const audio = make("audio"); audio.controls = true; audio.preload = "none"; audio.src = track.src;
            audio.setAttribute("aria-label", track.title);
            copy.append(make("h4", "", track.title), audio);
            row.append(image, copy); item.append(row);
          });
        } else {
          const gallery = (project.gallery || []).filter((_, n) => !entry.photos || entry.photos.includes(n));
          const mediaGroups = (project.mediaGroups || []).filter((_, n) => !entry.groups || entry.groups.includes(n));
          if (gallery.length || mediaGroups.length) {
            const media = window.PortfolioMedia.render({ gallery, mediaGroups, photoIndex: gallery.length > 0, photosIndexOnly: true, groupedCourses: project.groupedCourses });
            const title = media.querySelector("h2");
            if (title) title.remove();
            item.append(media);
          }
          if (project.id === "academico-labubu") item.append(make("p", "discipline-note", project.paragraphs[0]));
        }
        block.append(item);
      });
      body.append(block);
    });
    container.append(body);
    const hash = location.hash.slice(1);
    if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
  }
  renderCards(document.getElementById("project-grid"), projects.filter(project => project.group !== "academic"));
  disciplineCards(document.getElementById("academic-grid"));
  const standalone = document.getElementById("standalone-project");
  if (standalone) {
    const requested = new URLSearchParams(location.search).get("id");
    const discipline = disciplines.find(d => d.id === requested || d.sections.some(s => s.entries.some(e => e.id === requested)));
    const project = projects.find(item => item.id === requested);
    if (discipline) {
      renderDiscipline(discipline, standalone);
      if (requested !== discipline.id && !location.hash) requestAnimationFrame(() => document.getElementById(requested)?.scrollIntoView());
    } else if (requested === "proyectos-academicos") {
      document.title = window.portfolioT("Proyectos académicos") + " — Jael Gutierrez";
      const hub = make("section", "project-width academic-hub");
      hub.append(make("h1", "", "Proyectos académicos"), make("p", "", "Explora los proyectos por rubro."));
      const grid = make("div", "project-grid");
      disciplineCards(grid); hub.append(grid); standalone.append(hub);
    } else if (project && project.group !== "academic") {
      document.title = project.title + " — Jael Gutierrez";
      renderProject(project, standalone);
    } else {
      const message = make("div", "project-width missing-project");
      const link = make("a", "button secondary", "Volver a proyectos");
      link.href = "index.html#proyectos";
      message.append(make("h1", "", "Proyecto no encontrado"), link);
      standalone.append(message);
    }
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const images = window.HERO_IMAGES || {};
  const scene = document.querySelector(".scene-image");
  const stage = document.querySelector(".portrait-stage");
  function loadHero(src, target, className, alt, loadedClass) {
    if (!src || !target) return;
    const img = new Image();
    img.onload = () => {
      img.className = className;
      img.alt = alt;
      target.append(img);
      if (loadedClass) target.classList.add(loadedClass);
    };
    img.src = src;
  }
  loadHero(images.background, scene, "scene-photo", "");
  loadHero(images.portrait, stage, "portrait-photo", "Retrato de Jael Gutierrez", "has-portrait");

  const menu = document.querySelector(".mobile-menu");
  if (menu) {
    menu.addEventListener("click", event => { if (event.target.closest("a")) menu.open = false; });
    document.addEventListener("click", event => { if (!menu.contains(event.target)) menu.open = false; });
    menu.addEventListener("keydown", event => { if (event.key === "Escape") menu.open = false; });
  }
  document.addEventListener("play", event => {
    if (event.target.tagName === "VIDEO") {
      document.querySelectorAll("video").forEach(video => { if (video !== event.target) video.pause(); });
    }
  }, true);

  const copyStatus = document.querySelector(".copy-status");
  let copyTimer;
  async function copyContact(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(value); return true; } catch (_) {}
    }
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;left:-9999px;top:0";
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (_) {}
    field.remove();
    return copied;
  }
  document.querySelectorAll(".copy-contact").forEach(button => {
    button.addEventListener("click", async () => {
      const copied = await copyContact(button.dataset.copy);
      const copyLabel = button.querySelector(".copy-label") || button;
      copyLabel.textContent = window.portfolioT(copied ? "Copiado" : "No se pudo copiar");
      if (copyStatus) copyStatus.textContent = window.portfolioT(copied ? "Copiado al portapapeles." : "Selecciona el dato para copiarlo manualmente.");
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        document.querySelectorAll(".copy-contact").forEach(item => { const copyLabel = item.querySelector(".copy-label") || item; copyLabel.textContent = window.portfolioT("Copiar"); });
        if (copyStatus) copyStatus.textContent = "";
      }, 2200);
    });
  });

  // Sonidos breves de interfaz. El navegador requiere una primera interacción.
  let soundEnabled = true, audioContext, lastCue = 0, lastKind = "";
  try { soundEnabled = localStorage.getItem("portfolio-sound-v2") !== "off"; } catch (_) {}
  const nav = document.querySelector(".nav");
  const sound = makeButton("Silenciar sonidos", "sound", "sound-toggle");
  const updateSound = () => {
    sound.replaceChildren(icon(soundEnabled ? "sound" : "mute"));
    sound.setAttribute("aria-pressed", String(soundEnabled));
    sound.setAttribute("aria-label", window.portfolioT(soundEnabled ? "Silenciar sonidos" : "Activar sonidos"));
    sound.title = soundEnabled ? "Silenciar sonidos" : "Activar sonidos";
  };
  function unlockAudio() {
    if (!soundEnabled) return Promise.resolve();
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return Promise.resolve();
    try {
      if (!audioContext) audioContext = new Audio();
      if (audioContext.state === "suspended") return audioContext.resume().catch(() => {});
    } catch (_) {}
    return Promise.resolve();
  }
  // Frecuencia inicial, final, duración y volumen de cada gesto.
  const cues = {
    hover: [780, 980, .045, .022],
    project: [560, 900, .095, .045],
    contact: [700, 1050, .085, .045],
    select: [620, 960, .09, .045],
    open: [480, 820, .12, .04],
    close: [740, 440, .09, .032],
    tick: [860, 940, .035, .018],
    play: [520, 900, .105, .038],
    pause: [650, 450, .075, .03],
    scroll: [480, 570, .045, .012]
  };
  function cue(kind, force = false) {
    if (!soundEnabled || !audioContext || audioContext.state !== "running") return;
    const now = performance.now();
    const elapsed = now - lastCue;
    if (!force && elapsed < (kind === "tick" ? 75 : kind === "hover" || kind === "project" ? 110 : 45)) return;
    if (!force && lastKind === kind && elapsed < 100) return;
    lastCue = now;
    lastKind = kind;
    const [start, end, duration, volume] = cues[kind] || cues.select;
    const time = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(start, time);
    oscillator.frequency.exponentialRampToValueAtTime(end, time + duration);
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(time);
    oscillator.stop(time + duration + .01);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  }
  if (nav) {
    updateSound();
    nav.insertBefore(sound, nav.querySelector(".nav-socials"));
    sound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem("portfolio-sound-v2", soundEnabled ? "on" : "off"); } catch (_) {}
      updateSound();
      if (soundEnabled) unlockAudio().then(() => cue("open"));
    });
  }
  for (const type of ["pointerdown", "touchend", "keydown"]) {
    document.addEventListener(type, event => {
      if (event.isTrusted) unlockAudio();
    }, { passive: true });
  }
  const controls = "a,button,summary,input,select,[role='button']";
  document.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse") return;
    const target = event.target.closest(controls);
    if (!target || target === sound || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    if (audioContext && audioContext.state === "running") {
      cue(target.matches(".project-card, .pager-link") ? "project" :
        target.matches(".contact-link, .copy-contact, .nav-socials a") ? "contact" : "hover");
    }
  });
  document.addEventListener("focusin", event => {
    if (event.target.matches(controls) && event.target.matches(":focus-visible")) {
      cue(event.target.matches(".project-card, .pager-link") ? "project" :
        event.target.matches(".contact-link, .copy-contact, .nav-socials a") ? "contact" : "hover");
    }
  });
  document.addEventListener("click", event => {
    if (!event.isTrusted) return;
    const target = event.target.closest(controls);
    if (!target || target === sound || !soundEnabled) return;
    const kind = target.matches("summary") ? (target.parentElement.open ? "close" : "open")
      : target.matches(".contact-link, .copy-contact, .nav-socials a") ? "contact"
      : target.matches(".project-card, .pager-link") ? "project"
      : target.matches("[aria-haspopup='dialog']") ? "open" : "select";
    if (target.matches(".project-card") && event.button === 0 && !event.ctrlKey && !event.metaKey
        && !event.shiftKey && !event.altKey && !event.defaultPrevented) {
      event.preventDefault();
      unlockAudio().then(() => {
        cue(kind, true);
        window.setTimeout(() => { location.href = target.href; }, 140);
      });
    } else {
      if (audioContext && audioContext.state === "running") cue(kind, true);
      else unlockAudio().then(() => cue(kind, true));
    }
  });
  document.addEventListener("input", event => {
    if (event.target.matches("input[type='range']")) cue("tick");
  });
  document.addEventListener("change", event => {
    if (event.target.matches("input,select")) cue("select");
  });
  document.addEventListener("portfolio:media-change", () => cue("tick"));
  for (const [eventName, kind] of Object.entries({ play: "play", pause: "pause", seeked: "tick", volumechange: "tick", ended: "close" })) {
    document.addEventListener(eventName, event => {
      if (event.target instanceof HTMLMediaElement) cue(kind);
    }, true);
  }
  document.addEventListener("close", event => {
    if (event.target instanceof HTMLDialogElement) cue("close");
  }, true);
  // Una señal muy suave al detener un desplazamiento largo.
  let scrollStart = window.scrollY, scrollTimer, lastScrollCue = 0;
  window.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const now = performance.now();
      if (Math.abs(window.scrollY - scrollStart) > 180 && now - lastScrollCue > 1200) {
        cue("scroll");
        lastScrollCue = now;
      }
      scrollStart = window.scrollY;
    }, 350);
  }, { passive: true });

  if (!reduced.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .06 });
    document.querySelectorAll(".section-head,.project-card,.panel,.contact-panel,.case-fact,.case-section,.case-gallery,.video-group,.preview-link,.project-pager")
      .forEach(el => { el.classList.add("will-reveal"); observer.observe(el); });
  }
})();
