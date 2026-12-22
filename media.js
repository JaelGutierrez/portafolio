/* Galería de fotos y videos en abanico. */
(() => {
  "use strict";
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = window.portfolioT ? window.portfolioT(text) : text;
    return el;
  };
  const icon = name => window.PortfolioIcons.create(name);
  const button = (label, glyph, className = "round-control") => {
    const el = make("button", className);
    el.type = "button";
    el.setAttribute("aria-label", window.portfolioT ? window.portfolioT(label) : label);
    el.append(icon(glyph));
    return el;
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let dialog, content, caption, previous, next, close, activeItems, current, returnFocus;

  function display(index) {
    current = (index + activeItems.length) % activeItems.length;
    const item = activeItems[current];
    const oldVideo = content.querySelector("video");
    if (oldVideo) oldVideo.pause();
    if (item.url) {
      const frame = make("iframe", "viewer-embed");
      const address = new URL(item.url);
      frame.src = address.origin + address.pathname.replace(/\/$/, "") + "/embed/";
      frame.title = window.portfolioT(item.caption || "Publicación de Instagram");
      const link = make("a", "publication-fallback", "Abrir en Instagram ↗");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      content.replaceChildren(frame, link);
      caption.textContent = window.portfolioT(item.caption || "Publicación") + " · " + (current + 1) + " / " + activeItems.length;
      previous.hidden = next.hidden = activeItems.length < 2;
      return;
    }
    const media = make(item.type === "video" ? "video" : "img", "viewer-media");
    if (item.type === "video") {
      media.controls = true;
      media.playsInline = true;
      media.preload = "metadata";
      if (item.poster) media.poster = item.poster;
      media.setAttribute("aria-label", window.portfolioT(item.caption || "Video del proyecto"));
    } else {
      media.alt = item.alt || item.caption || "Imagen del proyecto";
    }
    media.src = item.src;
    content.replaceChildren(media);
    caption.textContent = window.portfolioT(item.caption || (item.type === "video" ? "Video" : "Foto")) +
      " · " + (current + 1) + " / " + activeItems.length;
    previous.hidden = next.hidden = activeItems.length < 2;
    if (item.type === "video") media.play().catch(() => {});
  }

  function ensureDialog() {
    if (dialog) return;
    dialog = make("dialog", "media-dialog");
    dialog.setAttribute("aria-label", window.portfolioT("Visor de fotos y videos"));
    const shell = make("div", "media-dialog-shell");
    close = button("Cerrar visor", "close", "round-control media-close");
    content = make("div", "media-dialog-content");
    const footer = make("div", "media-dialog-footer");
    previous = button("Anterior", "back");
    next = button("Siguiente", "next");
    caption = make("p", "media-dialog-caption");
    caption.setAttribute("aria-live", "polite");
    footer.append(previous, caption, next);
    shell.append(close, content, footer);
    dialog.append(shell);
    document.body.append(dialog);
    close.addEventListener("click", () => dialog.close());
    previous.addEventListener("click", () => display(current - 1));
    next.addEventListener("click", () => display(current + 1));
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", event => {
      if (event.target.tagName === "VIDEO") return;
      if (event.key === "ArrowLeft") { event.preventDefault(); display(current - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); display(current + 1); }
    });
    dialog.addEventListener("close", () => {
      const video = content.querySelector("video");
      if (video) video.pause();
      content.replaceChildren();
      document.body.classList.remove("media-viewer-open");
      if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
    });
  }

  function open(items, index, trigger) {
    ensureDialog();
    activeItems = items;
    returnFocus = trigger;
    dialog.showModal();
    document.body.classList.add("media-viewer-open");
    display(index);
    close.focus({ preventScroll: true });
  }

  function shelf(title, items, type) {
    const section = make("section", "media-shelf");
    section.append(make("h3", "", title));
    const stage = make("div", "fan-stage");
    stage.setAttribute("aria-label", window.portfolioT(title + ". Desliza para explorar."));
    const controls = make("div", "fan-controls");
    const back = button("Anterior · " + title, "back");
    const forward = button("Siguiente · " + title, "next");
    const slider = make("input", "fan-slider");
    slider.type = "range";
    slider.min = "0";
    slider.max = String(items.length - 1);
    slider.step = "1";
    slider.setAttribute("aria-label", window.portfolioT("Explorar " + title));
    const sliderWrap = make("div", "fan-slider-wrap");
    const sliderTrack = make("span", "fan-slider-track");
    const sliderThumb = make("span", "fan-slider-thumb");
    sliderTrack.setAttribute("aria-hidden", "true");
    sliderThumb.setAttribute("aria-hidden", "true");
    sliderWrap.append(sliderTrack, sliderThumb, slider);
    const count = make("span", "fan-count");
    count.setAttribute("aria-live", "polite");
    controls.append(back, sliderWrap, count, forward);
    section.append(stage, controls);
    let position = 0, selected = 0, drag = null, suppressClick = false, hoverLockUntil = 0;
    const cards = [];
    const clamp = value => Math.max(0, Math.min(items.length - 1, value));
    function updateSlider() {
      slider.value = String(selected);
      sliderWrap.style.setProperty("--progress", String(items.length > 1 ? selected / (items.length - 1) : 0));
    }
    const step = () => Math.min(88, Math.max(42, stage.clientWidth * .14));
    function draw() {
      const spacing = step();
      const shift = Math.max(-stage.clientWidth * .18, Math.min(stage.clientWidth * .18,
        (position - (items.length - 1) / 2) * spacing * .35));
      cards.forEach((card, index) => {
        const distance = index - position;
        const x = distance * spacing + shift;
        const focus = index === selected;
        card.style.setProperty("--card-x", x.toFixed(2) + "px");
        card.style.setProperty("--card-y", Math.min(Math.abs(distance) * 8, 28).toFixed(2) + "px");
        card.style.setProperty("--card-angle", (Math.max(-14, Math.min(14, distance * 5))).toFixed(2) + "deg");
        card.style.setProperty("--card-scale", focus ? "1.06" : ".91");
        card.style.zIndex = focus ? "30" : String(20 - Math.min(19, Math.round(Math.abs(distance) * 3)));
        card.classList.toggle("fan-selected", focus);
        card.classList.toggle("fan-muted", !focus);
        card.classList.toggle("fan-outside", Math.abs(distance) > 3.5);
      });
    }
    function choose(index, animate = true) {
      const before = selected;
      selected = Math.round(clamp(index));
      if (before !== selected) document.dispatchEvent(new Event("portfolio:media-change"));
      updateSlider();
      count.textContent = (selected + 1) + " / " + items.length;
      back.disabled = selected === 0;
      forward.disabled = selected === items.length - 1;
      if (!animate || reduced.matches) { position = selected; draw(); return; }
      position = selected;
      draw();
    }
    items.forEach((item, index) => {
      const card = make("button", "fan-card");
      card.type = "button";
      card.setAttribute("aria-label", window.portfolioT("Abrir " + (item.caption || title)));
      const poster = type === "image" ? item.src : item.poster;
      if (poster) {
        const art = make("img", "fan-art");
        art.src = poster;
        art.alt = "";
        art.loading = "lazy";
        card.append(art);
      } else {
        const placeholder = make("span", "fan-external-art");
        placeholder.append(icon(type === "external" ? "instagram" : "play"));
        card.append(placeholder);
      }
      if (type === "video") card.append(make("span", "fan-play", "▶"));
      card.append(make("span", "fan-label", item.caption || title));
      card.addEventListener("focus", () => { if (!drag && card.matches(":focus-visible")) choose(index); });
      card.addEventListener("click", () => {
        if (matchMedia("(pointer: coarse)").matches && index !== selected) { choose(index); return; }
        choose(index);
        open(items, index, card);
      });
      stage.append(card);
      cards.push(card);
    });
    stage.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position, index: selected,
        lastX: event.clientX, time: performance.now(), velocity: 0, moved: false };
    });
    stage.addEventListener("pointermove", event => {
      if (!drag && event.pointerType === "mouse") {
        const card = event.target.closest(".fan-card");
        const index = cards.indexOf(card);
        const now = performance.now();
        if (index >= 0 && index !== selected && now >= hoverLockUntil) {
          choose(index);
          hoverLockUntil = now + 380;
        }
        return;
      }
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) < 8) return;
      if (!drag.moved && Math.abs(dy) > Math.abs(dx)) return;
      if (!drag.moved) {
        drag.moved = true;
        stage.setPointerCapture(event.pointerId);
        stage.classList.remove("fan-settling");
        stage.classList.add("fan-dragging");
        controls.classList.add("slider-dragging");
      }
      const now = performance.now();
      const elapsed = Math.max(8, now - drag.time);
      drag.velocity = .65 * ((event.clientX - drag.lastX) / elapsed) + .35 * drag.velocity;
      drag.lastX = event.clientX;
      drag.time = now;
      position = clamp(drag.start - dx / spacingForDrag());
      selected = Math.round(position);
      updateSlider();
      draw();
    });
    function spacingForDrag() { return step(); }
    function finish(event) {
      if (!drag || event.pointerId !== drag.id) return;
      const state = drag;
      drag = null;
      stage.classList.remove("fan-dragging");
      controls.classList.remove("slider-dragging");
      if (state.moved) {
        suppressClick = true;
        const velocity = performance.now() - state.time < 90 ? state.velocity : 0;
        choose(position - velocity * 105 / step());
        if (selected !== state.index) document.dispatchEvent(new Event("portfolio:media-change"));
      }
    }
    stage.addEventListener("pointerup", finish);
    stage.addEventListener("pointercancel", finish);
    stage.addEventListener("click", event => {
      if (suppressClick) { event.preventDefault(); event.stopImmediatePropagation(); suppressClick = false; }
    }, true);
    back.addEventListener("click", () => choose(selected - 1));
    forward.addEventListener("click", () => choose(selected + 1));
    slider.addEventListener("input", () => choose(Number(slider.value)));
    slider.addEventListener("pointerdown", () => controls.classList.add("slider-dragging"));
    window.addEventListener("pointerup", () => controls.classList.remove("slider-dragging"));
    window.addEventListener("pointercancel", () => controls.classList.remove("slider-dragging"));
    if ("ResizeObserver" in window) new ResizeObserver(() => draw()).observe(stage);
    else window.addEventListener("resize", draw);
    controls.hidden = items.length < 2;
    choose(0, false);
    return section;
  }

  window.PortfolioMedia = {
    render(project) {
      const section = make("section", "media-collection");
      section.append(make("h2", "", "Galería multimedia"));
      const gallery = project.gallery || [];
      const photos = gallery.filter(item => item.type === "image" && item.src);
      const videos = gallery.filter(item => item.type === "video" && item.src);
      (project.mediaGroups || []).forEach(group => group.items.forEach(item => {
        videos.push({ ...item, type: "video", caption: group.title + " · " + (item.caption || "Video") });
      }));
      if (project.course) section.append(make("p", "course-label", "Materia · " + project.course));
      if (project.photoCourse) section.append(make("h3", "course-heading", "Materia · " + project.photoCourse));
      if (photos.length && project.photoIndex) {
        const index = make("div", "photo-index");
        index.setAttribute("aria-label", window.portfolioT("Vistas de imágenes"));
        photos.forEach((item, position) => {
          const tile = make("button", "photo-tile");
          tile.type = "button";
          const image = make("img");
          image.src = item.src;
          image.alt = "";
          image.loading = "lazy";
          tile.append(image, make("span", "", item.caption || item.alt || "Imagen"));
          if (item.course) tile.append(make("small", "tile-course", item.course));
          tile.addEventListener("click", () => open(photos, position, tile));
          index.append(tile);
        });
        section.append(index);
      }
      if (photos.length && !project.photosIndexOnly) section.append(shelf("Fotos", photos, "image"));
      if (project.groupedCourses) {
        (project.mediaGroups || []).forEach(group => {
          if (group.description) section.append(make("p", "course-label", "Materia · " + group.title + " — " + group.description));
          section.append(shelf(group.title, group.items.map(item => ({ ...item, type: "video" })), "video"));
        });
      } else if (videos.length) section.append(shelf("Videos", videos, "video"));
      return section;
    },
    renderExternal(groups) {
      const section = make("section", "media-collection");
      section.append(make("h2", "", "Publicaciones del estudio"));
      groups.forEach(group => {
        const items = group.items.map(item => ({ url: item.url, poster: item.poster, caption: item.title }));
        if (items.length) section.append(shelf(group.title, items, "external"));
      });
      return section;
    }
  };
})();
