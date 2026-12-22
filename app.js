(() => {
  "use strict";
  const projects = window.PORTFOLIO_PROJECTS || [];
  const byId = id => projects.find(project => project.id === id);
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const projectUrl = project => "proyecto.html?id=" + encodeURIComponent(project.id);
  function cover(project, detail = false) {
    const feature = detail && project.caseStudy && project.cover;
    const el = make("div", "cover" + (detail ? " detail-cover" : "") + (feature ? " case-cover" : ""));
    el.style.setProperty("--tone", project.tone || "#63558e");
    if (project.cover) {
      if (feature) {
        const backdrop = make("img", "case-backdrop");
        backdrop.src = project.cover;
        backdrop.alt = "";
        backdrop.setAttribute("aria-hidden", "true");
        el.append(backdrop);
      }
      const img = make("img");
      if (feature) img.className = "case-art";
      img.src = project.cover;
      img.alt = detail ? "Portada de " + project.title : "";
      img.loading = detail ? "eager" : "lazy";
      el.append(img);
    }
    return el;
  }
  function tags(items) {
    const el = make("div", "tags");
    (items || []).forEach(item => el.append(make("span", "", item)));
    return el;
  }
  let lightbox, lightboxImage, lightboxCaption, lightboxPrev, lightboxNext;
  let lightboxItems = [], lightboxIndex = 0;
  function showImage(items, index) {
    if (!lightbox) {
      lightbox = make("dialog", "lightbox");
      lightbox.setAttribute("aria-label", "Galería de imágenes");
      const frame = make("div", "lightbox-frame");
      const close = make("button", "lightbox-close", "×");
      close.type = "button";
      close.setAttribute("aria-label", "Cerrar imagen");
      close.addEventListener("click", () => lightbox.close());
      lightboxImage = make("img");
      lightboxCaption = make("p", "lightbox-caption");
      const controls = make("div", "lightbox-controls");
      lightboxPrev = make("button", "", "←");
      lightboxNext = make("button", "", "→");
      lightboxPrev.type = lightboxNext.type = "button";
      lightboxPrev.setAttribute("aria-label", "Imagen anterior");
      lightboxNext.setAttribute("aria-label", "Imagen siguiente");
      lightboxPrev.addEventListener("click", () => displayImage(lightboxIndex - 1));
      lightboxNext.addEventListener("click", () => displayImage(lightboxIndex + 1));
      controls.append(lightboxPrev, lightboxCaption, lightboxNext);
      frame.append(close, lightboxImage, controls);
      lightbox.append(frame);
      lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
      lightbox.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") { event.preventDefault(); displayImage(lightboxIndex - 1); }
        if (event.key === "ArrowRight") { event.preventDefault(); displayImage(lightboxIndex + 1); }
      });
      document.body.append(lightbox);
    }
    lightboxItems = items;
    displayImage(index);
    lightbox.showModal();
  }
  function displayImage(index) {
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt || item.caption || "";
    lightboxCaption.textContent = (item.caption || "Imagen") + " · " + (lightboxIndex + 1) + " / " + lightboxItems.length;
    lightboxPrev.disabled = lightboxNext.disabled = lightboxItems.length < 2;
  }
  function caseGallery(project) {
    const section = make("section", "case-gallery");
    section.append(make("h3", "", "Galería de campaña"));
    const images = project.gallery.filter(item => item.type === "image" && item.src);
    if (images.length) {
      const track = make("div", "gallery-track");
      track.setAttribute("aria-label", "Imágenes de campaña");
      images.forEach((item, index) => {
        const figure = make("figure");
        const button = make("button", "gallery-image-button");
        button.type = "button";
        button.setAttribute("aria-label", "Ampliar " + (item.caption || "imagen"));
        const img = make("img");
        img.src = item.src;
        img.alt = item.alt || item.caption || project.title;
        img.loading = "lazy";
        button.append(img);
        button.addEventListener("click", () => showImage(images, index));
        figure.append(button);
        if (item.caption) figure.append(make("figcaption", "", item.caption));
        track.append(figure);
      });
      const controls = make("div", "gallery-controls");
      const prev = make("button", "", "←");
      const next = make("button", "", "→");
      prev.type = next.type = "button";
      prev.setAttribute("aria-label", "Desplazar galería hacia atrás");
      next.setAttribute("aria-label", "Desplazar galería hacia adelante");
      const move = direction => track.scrollBy({
        left: direction * track.clientWidth * .8,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
      prev.addEventListener("click", () => move(-1));
      next.addEventListener("click", () => move(1));
      const update = () => {
        prev.disabled = track.scrollLeft <= 1;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      };
      track.addEventListener("scroll", update, { passive: true });
      requestAnimationFrame(update);
      controls.append(prev, next);
      section.append(track, controls);
    }
    project.gallery.filter(item => item.type === "video" && item.src).forEach(item => {
      const figure = make("figure", "case-video");
      const video = make("video");
      video.src = item.src;
      video.controls = true;
      video.playsInline = true;
      video.preload = "none";
      if (item.poster) video.poster = item.poster;
      figure.append(video);
      if (item.caption) figure.append(make("figcaption", "", item.caption));
      section.append(figure);
    });
    return section;
  }
  function groupedVideos(groups) {
    const section = make("section", "grouped-videos");
    section.append(make("h3", "", "Piezas audiovisuales"));
    groups.forEach(group => {
      const block = make("section", "video-group");
      block.append(make("h4", "", group.title));
      const grid = make("div", "video-grid " + (group.format === "vertical" ? "vertical" : "horizontal"));
      group.items.forEach(item => {
        const figure = make("figure");
        const video = make("video");
        video.src = item.src;
        video.poster = item.poster;
        video.controls = true;
        video.playsInline = true;
        video.preload = "none";
        video.setAttribute("aria-label", item.caption);
        figure.append(video, make("figcaption", "", item.caption));
        grid.append(figure);
      });
      block.append(grid);
      section.append(block);
    });
    return section;
  }
  function detailContent(project, inDialog) {
    const fragment = document.createDocumentFragment();
    fragment.append(cover(project, true));
    const copy = make("div", "dialog-copy");
    copy.append(make("div", "eyebrow", project.category));
    const title = make("h2", "", project.title);
    if (inDialog) title.id = "dialog-title";
    copy.append(title);
    (project.paragraphs || [project.summary]).forEach(p => copy.append(make("p", "", p)));
    if (project.caseStudy) {
      const study = project.caseStudy;
      const facts = make("div", "case-facts");
      [{ label: "Rol", value: study.role }, ...(study.facts || []), { label: "Estado", value: study.status }]
        .filter(fact => fact.value).forEach(fact => {
          const cell = make("div", "case-fact glass");
          cell.append(make("small", "", fact.label), make("strong", "", fact.value));
          facts.append(cell);
        });
      copy.append(facts);
      const sections = make("div", "case-sections");
      (study.sections || []).forEach(section => {
        const block = make("section");
        block.append(make("h3", "", section.heading), make("p", "", section.text));
        sections.append(block);
      });
      copy.append(sections);
    }
    copy.append(tags(project.tags));
    if (project.preview) {
      const preview = make("a", "preview-link glass");
      preview.href = project.preview.href;
      if (project.preview.thumbnail) {
        const thumbnail = make("img", "preview-thumbnail");
        thumbnail.src = project.preview.thumbnail;
        thumbnail.alt = "";
        thumbnail.loading = "lazy";
        preview.append(thumbnail);
      }
      const label = make("div");
      label.append(make("small", "eyebrow", "Vista previa"), make("strong", "", project.preview.title),
        make("p", "", project.preview.description));
      preview.append(label, make("span", "preview-arrow", "↗"));
      copy.append(preview);
    }
    if (project.mediaGroups && project.mediaGroups.length) {
      copy.append(groupedVideos(project.mediaGroups));
    } else if (project.caseStudy && project.gallery && project.gallery.length) {
      copy.append(caseGallery(project));
    } else if (project.gallery && project.gallery.length) {
      const gallery = make("div", "gallery");
      project.gallery.forEach(item => {
        if (!item.src || !["image", "video"].includes(item.type)) return;
        const figure = make("figure");
        const media = make(item.type === "video" ? "video" : "img");
        media.src = item.src;
        if (item.type === "video") {
          media.controls = true;
          media.playsInline = true;
          media.preload = "none";
          if (item.poster) media.poster = item.poster;
        } else {
          media.alt = item.alt || item.caption || project.title;
          media.loading = "lazy";
        }
        figure.append(media);
        if (item.caption) figure.append(make("figcaption", "", item.caption));
        gallery.append(figure);
      });
      copy.append(gallery);
    }
    if (inDialog) {
      const link = make("a", "detail-link", "Abrir página del proyecto ↗");
      link.href = projectUrl(project);
      copy.append(link);
    }
    fragment.append(copy);
    return fragment;
  }
  const grid = document.getElementById("project-grid");
  const dialog = document.getElementById("project-dialog");
  if (grid) {
    projects.forEach((project, index) => {
      const card = make("a", "project-card");
      card.href = projectUrl(project);
      const art = cover(project);
      art.append(make("span", "cover-number", String(index + 1).padStart(2, "0")));
      card.append(art);
      const copy = make("div", "card-copy");
      copy.append(make("small", "", project.category));
      const row = make("div", "card-title");
      row.append(make("h3", "", project.title), make("span", "", "↗"));
      copy.append(row);
      card.append(copy);
      card.addEventListener("click", event => {
        if (!dialog || typeof dialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const content = document.getElementById("dialog-content");
        content.replaceChildren(detailContent(project, true));
        dialog.showModal();
        dialog.scrollTop = 0;
        document.body.style.overflow = "hidden";
      });
      grid.append(card);
    });
  }
  if (dialog) {
    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      dialog.querySelectorAll("video").forEach(video => video.pause());
      document.body.style.overflow = "";
    });
  }
  const standalone = document.getElementById("standalone-project");
  if (standalone) {
    const project = byId(new URLSearchParams(location.search).get("id"));
    if (project) {
      document.title = project.title + " — Jael Gutierrez";
      standalone.append(detailContent(project, false));
    } else {
      const copy = make("div", "dialog-copy");
      copy.append(make("h2", "", "Proyecto no encontrado"));
      const link = make("a", "back-link", "← Volver a proyectos");
      link.href = "index.html#proyectos";
      copy.append(link);
      standalone.append(copy);
    }
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const images = window.HERO_IMAGES || {};
  const scene = document.querySelector(".scene-image");
  const stage = document.querySelector(".portrait-stage");
  if (scene && images.background) {
    const image = new Image();
    image.onload = () => {
      image.className = "scene-photo";
      image.alt = "";
      scene.append(image);
    };
    image.src = images.background;
  }
  if (stage && images.portrait) {
    const image = new Image();
    image.onload = () => {
      image.className = "portrait-photo";
      image.alt = "Retrato de Jael Gutierrez";
      stage.append(image);
      stage.classList.add("has-portrait");
    };
    image.src = images.portrait;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer: fine)");
  if (fine.matches && !reduced.matches) {
    const root = document.documentElement;
    const glow = make("div", "cursor-glow");
    glow.setAttribute("aria-hidden", "true");
    document.body.prepend(glow);
    let frame = 0, x = 0, y = 0, targetX = 0, targetY = 0;
    let gx = 0, gy = 0;
    const update = () => {
      x += (targetX - x) * .09;
      y += (targetY - y) * .09;
      root.style.setProperty("--px", x.toFixed(3));
      root.style.setProperty("--py", y.toFixed(3));
      glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > .002) {
        frame = requestAnimationFrame(update);
      } else {
        frame = 0;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || reduced.matches) return;
      gx = event.clientX; gy = event.clientY;
      targetX = (gx / window.innerWidth - .5) * 2;
      targetY = (gy / window.innerHeight - .5) * 2;
      glow.style.opacity = "1";
      schedule();
    }, { passive:true });
    const reset = () => {
      targetX = 0; targetY = 0;
      glow.style.opacity = "0";
      schedule();
    };
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("pointermove", event => {
      const surface = event.target.closest(".glass,.button,.project-card,.nav-contact");
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty("--shine-x", (event.clientX - rect.left) + "px");
      surface.style.setProperty("--shine-y", (event.clientY - rect.top) + "px");
    }, { passive:true });
  }
})();
