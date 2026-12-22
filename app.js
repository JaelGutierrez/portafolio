(() => {
  "use strict";
  const projects = window.PORTFOLIO_PROJECTS || [];
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const icon = name => window.PortfolioIcons ? window.PortfolioIcons.create(name) : make("span");
  const url = project => "proyecto.html?id=" + encodeURIComponent(project.id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer: fine)");

  function cover(project, hero = false) {
    const el = make("div", "cover" + (hero ? " detail-cover" : "") + (hero && project.cover ? " case-cover" : ""));
    el.style.setProperty("--tone", project.tone || "#63558e");
    if (project.cover) {
      if (hero) {
        const backdrop = make("img", "case-backdrop");
        backdrop.src = project.cover;
        backdrop.alt = "";
        backdrop.setAttribute("aria-hidden", "true");
        el.append(backdrop);
      }
      const art = make("img", hero ? "case-art" : "");
      art.src = project.cover;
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
  function imageGallery(project) {
    const section = make("section", "case-gallery");
    section.append(make("h2", "", "Galería de campaña"));
    const images = project.gallery.filter(item => item.type === "image" && item.src);
    if (images.length) {
      const viewer = make("div", "inline-viewer glass");
      viewer.hidden = true;
      const image = make("img", "viewer-image");
      const caption = make("p", "viewer-caption");
      const controls = make("div", "viewer-controls");
      const previous = makeButton("Imagen anterior", "back", "round-control");
      const next = makeButton("Imagen siguiente", "next", "round-control");
      const close = makeButton("Cerrar imagen ampliada", "close", "round-control");
      controls.append(previous, caption, next, close);
      viewer.append(image, controls);
      let current = 0;
      const buttons = [];
      const display = index => {
        current = (index + images.length) % images.length;
        const item = images[current];
        image.src = item.src;
        image.alt = item.alt || item.caption || project.title;
        caption.textContent = (item.caption || "Imagen") + " · " + (current + 1) + " / " + images.length;
        buttons.forEach((button, i) => button.setAttribute("aria-expanded", String(i === current)));
      };
      const open = index => {
        viewer.hidden = false;
        display(index);
        viewer.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "nearest" });
        close.focus({ preventScroll: true });
      };
      previous.addEventListener("click", () => display(current - 1));
      next.addEventListener("click", () => display(current + 1));
      close.addEventListener("click", () => {
        viewer.hidden = true;
        buttons.forEach(button => button.setAttribute("aria-expanded", "false"));
        buttons[current].focus({ preventScroll: true });
      });
      viewer.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") { event.preventDefault(); display(current - 1); }
        if (event.key === "ArrowRight") { event.preventDefault(); display(current + 1); }
        if (event.key === "Escape") close.click();
      });
      const track = make("div", "gallery-track");
      images.forEach((item, index) => {
        const figure = make("figure");
        const button = make("button", "gallery-image-button");
        button.type = "button";
        button.setAttribute("aria-label", "Ampliar " + (item.caption || "imagen"));
        button.setAttribute("aria-expanded", "false");
        const thumb = make("img");
        thumb.src = item.src;
        thumb.alt = item.alt || item.caption || project.title;
        thumb.loading = "lazy";
        button.append(thumb);
        button.addEventListener("click", () => open(index));
        buttons.push(button);
        figure.append(button);
        if (item.caption) figure.append(make("figcaption", "", item.caption));
        track.append(figure);
      });
      track.tabIndex = 0;
      track.setAttribute("aria-label", "Imágenes de la galería");
      section.append(track);
      if (images.length > 1) {
        const controls = make("div", "gallery-controls");
        const back = makeButton("Desplazar galería hacia atrás", "back", "round-control");
        const forward = makeButton("Desplazar galería hacia adelante", "next", "round-control");
        const move = direction => track.scrollBy({
          left: direction * track.clientWidth * .8,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
        });
        back.addEventListener("click", () => move(-1));
        forward.addEventListener("click", () => move(1));
        controls.append(back, forward);
        section.append(controls);
      }
      section.append(viewer);
    }
    (project.gallery || []).filter(item => item.type === "video" && item.src).forEach(item => {
      section.append(videoFigure(item, "case-video"));
    });
    return section;
  }
  function videoFigure(item, className) {
    const figure = make("figure", className);
    const video = make("video");
    video.src = item.src;
    if (item.poster) video.poster = item.poster;
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", item.caption || "Video del proyecto");
    figure.append(video);
    if (item.caption) figure.append(make("figcaption", "", item.caption));
    return figure;
  }
  function groupedVideos(groups) {
    const section = make("section", "grouped-videos");
    section.append(make("h2", "", "Piezas audiovisuales"));
    groups.forEach(group => {
      const block = make("section", "video-group");
      block.append(make("h3", "", group.title));
      const grid = make("div", "video-grid " + (group.format === "vertical" ? "vertical" : "horizontal"));
      group.items.forEach(item => grid.append(videoFigure(item, "video-figure")));
      block.append(grid);
      section.append(block);
    });
    return section;
  }
  function externalPublications(groups) {
    const section = make("section", "external-publications");
    section.append(make("h2", "", "Publicaciones"));
    const preview = make("div", "publication-preview glass");
    preview.hidden = true;
    const previewTitle = make("strong");
    const close = makeButton("Cerrar vista previa", "close", "round-control");
    const header = make("div", "publication-preview-header");
    header.append(previewTitle, close);
    const frame = make("iframe");
    frame.title = "Vista previa de Instagram";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const fallback = make("a", "publication-fallback", "Abrir en Instagram ↗");
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    preview.append(header, frame, fallback);
    let activeButton;
    close.addEventListener("click", () => {
      preview.hidden = true;
      frame.removeAttribute("src");
      if (activeButton) {
        activeButton.setAttribute("aria-expanded", "false");
        activeButton.focus({ preventScroll: true });
      }
      activeButton = null;
    });
    groups.forEach(group => {
      const block = make("section", "publication-group");
      block.append(make("h3", "", group.title));
      const grid = make("div", "publication-grid");
      group.items.forEach(item => {
        const card = make("div", "publication-card glass");
        const button = make("button", "publication-open");
        button.type = "button";
        button.setAttribute("aria-expanded", "false");
        button.append(icon("instagram"), make("strong", "", item.title), make("span", "", "Vista previa"));
        button.addEventListener("click", () => {
          if (activeButton) activeButton.setAttribute("aria-expanded", "false");
          activeButton = button;
          button.setAttribute("aria-expanded", "true");
          previewTitle.textContent = item.title;
          const address = new URL(item.url);
          frame.src = address.origin + address.pathname.replace(/\/$/, "") + "/embed/";
          fallback.href = item.url;
          preview.hidden = false;
          preview.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "nearest" });
        });
        const link = make("a", "publication-link", "Ver en Instagram ↗");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(button, link);
        grid.append(card);
      });
      block.append(grid);
      section.append(block);
    });
    section.append(preview);
    return section;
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
    hero.append(art, heading);
    const body = make("div", "project-body project-width");
    const intro = make("section", "project-intro");
    intro.append(make("h2", "", "El proyecto"));
    (project.paragraphs || [project.summary]).forEach(p => intro.append(make("p", "", p)));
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
    body.append(tags(project.tags));
    if (project.preview) body.append(previewCard(project.preview));
    if (project.mediaGroups) body.append(groupedVideos(project.mediaGroups));
    if (project.externalGroups) body.append(externalPublications(project.externalGroups));
    if (project.gallery && project.gallery.length) body.append(imageGallery(project));
    const index = projects.indexOf(project);
    const pager = make("nav", "project-pager");
    pager.setAttribute("aria-label", "Otros proyectos");
    [
      [projects[(index - 1 + projects.length) % projects.length], "Anterior", "back"],
      [projects[(index + 1) % projects.length], "Siguiente", "next"]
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

  const grid = document.getElementById("project-grid");
  if (grid) {
    projects.forEach((project, index) => {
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
  const standalone = document.getElementById("standalone-project");
  if (standalone) {
    const project = projects.find(item => item.id === new URLSearchParams(location.search).get("id"));
    if (project) {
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

  // Sonido breve, disponible después de una interacción del visitante.
  let soundEnabled = true, audioContext, lastSound = 0;
  try { soundEnabled = localStorage.getItem("portfolio-sound") !== "off"; } catch (_) {}
  const nav = document.querySelector(".nav");
  const sound = makeButton("Silenciar sonidos", "sound", "sound-toggle");
  const updateSound = () => {
    sound.replaceChildren(icon(soundEnabled ? "sound" : "mute"));
    sound.setAttribute("aria-pressed", String(soundEnabled));
    sound.setAttribute("aria-label", soundEnabled ? "Silenciar sonidos" : "Activar sonidos");
    sound.title = soundEnabled ? "Silenciar sonidos" : "Activar sonidos";
  };
  if (nav) {
    updateSound();
    nav.insertBefore(sound, nav.querySelector(".nav-contact"));
    sound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem("portfolio-sound", soundEnabled ? "on" : "off"); } catch (_) {}
      updateSound();
      if (soundEnabled) unlockAudio();
    });
  }
  function unlockAudio() {
    if (!soundEnabled) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!audioContext) audioContext = new Audio();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    } catch (_) {}
  }
  document.addEventListener("pointerdown", event => { if (event.isTrusted) unlockAudio(); }, { passive: true });
  document.addEventListener("keydown", event => { if (event.isTrusted) unlockAudio(); });
  document.addEventListener("pointerover", event => {
    if (!fine.matches || event.pointerType === "touch" || !soundEnabled || !audioContext || audioContext.state !== "running") return;
    const target = event.target.closest("a,button,summary");
    if (!target || target === sound || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    const now = performance.now();
    if (now - lastSound < 130) return;
    lastSound = now;
    const time = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(850, time);
    oscillator.frequency.exponentialRampToValueAtTime(1120, time + .055);
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(.014, time + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, time + .075);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(time);
    oscillator.stop(time + .08);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  });

  if (fine.matches && !reduced.matches) {
    const root = document.documentElement;
    const glow = make("div", "cursor-glow");
    glow.setAttribute("aria-hidden", "true");
    document.body.prepend(glow);
    let frame = 0, x = 0, y = 0, targetX = 0, targetY = 0, gx = 0, gy = 0, surface = null;
    const update = () => {
      x += (targetX - x) * .09;
      y += (targetY - y) * .09;
      const rect = surface ? surface.getBoundingClientRect() : null;
      root.style.setProperty("--px", x.toFixed(3));
      root.style.setProperty("--py", y.toFixed(3));
      glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      if (rect && rect.width && rect.height) {
        surface.style.setProperty("--sx", Math.max(-1, Math.min(1, ((gx - rect.left) / rect.width - .5) * 2)).toFixed(2));
        surface.style.setProperty("--sy", Math.max(-1, Math.min(1, ((gy - rect.top) / rect.height - .5) * 2)).toFixed(2));
        surface.style.setProperty("--shine-x", (gx - rect.left) + "px");
        surface.style.setProperty("--shine-y", (gy - rect.top) + "px");
      }
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > .002) frame = requestAnimationFrame(update);
      else frame = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || reduced.matches) return;
      gx = event.clientX; gy = event.clientY;
      targetX = (gx / window.innerWidth - .5) * 2;
      targetY = (gy / window.innerHeight - .5) * 2;
      const nextSurface = event.target.closest(".project-card,.panel,.contact-link,.preview-link,.pager-link,.button,.nav,.case-section,.gallery-image-button");
      if (surface !== nextSurface) {
        if (surface) { surface.style.setProperty("--sx", "0"); surface.style.setProperty("--sy", "0"); }
        surface = nextSurface;
      }
      glow.style.opacity = "1";
      schedule();
    }, { passive: true });
    const reset = () => {
      targetX = targetY = 0;
      if (surface) { surface.style.setProperty("--sx", "0"); surface.style.setProperty("--sy", "0"); surface = null; }
      glow.style.opacity = "0";
      schedule();
    };
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
  }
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
