/* Galería de fotos y videos en abanico. */
(() => {
  "use strict";
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const icon = name => window.PortfolioIcons.create(name);
  const button = (label, glyph, className = "round-control") => {
    const el = make("button", className);
    el.type = "button";
    el.setAttribute("aria-label", label);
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
      frame.title = item.caption || "Publicación de Instagram";
      const link = make("a", "publication-fallback", "Abrir en Instagram ↗");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      content.replaceChildren(frame, link);
      caption.textContent = (item.caption || "Publicación") + " · " + (current + 1) + " / " + activeItems.length;
      previous.hidden = next.hidden = activeItems.length < 2;
      return;
    }
    const media = make(item.type === "video" ? "video" : "img", "viewer-media");
    if (item.type === "video") {
      media.controls = true;
      media.playsInline = true;
      media.preload = "metadata";
      if (item.poster) media.poster = item.poster;
      media.setAttribute("aria-label", item.caption || "Video del proyecto");
    } else {
      media.alt = item.alt || item.caption || "Imagen del proyecto";
    }
    media.src = item.src;
    content.replaceChildren(media);
    caption.textContent = (item.caption || (item.type === "video" ? "Video" : "Foto")) +
      " · " + (current + 1) + " / " + activeItems.length;
    previous.hidden = next.hidden = activeItems.length < 2;
    if (item.type === "video") media.play().catch(() => {});
  }

  function ensureDialog() {
    if (dialog) return;
    dialog = make("dialog", "media-dialog");
    dialog.setAttribute("aria-label", "Visor de fotos y videos");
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
    stage.setAttribute("aria-label", title);
    const controls = make("div", "fan-controls");
    const back = button("Grupo anterior de " + title, "back");
    const forward = button("Grupo siguiente de " + title, "next");
    const count = make("span", "fan-count");
    count.setAttribute("aria-live", "polite");
    controls.append(back, count, forward);
    section.append(stage, controls);
    let page = 0, cards = [];
    const smallScreen = matchMedia("(max-width: 620px)");
    let perPage = smallScreen.matches ? 3 : 5;
    let pages = Math.ceil(items.length / perPage);
    function arrange(active = -1) {
      const middle = (cards.length - 1) / 2;
      cards.forEach((card, index) => {
        const offset = index - middle;
        const selected = index === active;
        const distance = active < 0 ? 0 : index - active;
        card.style.setProperty("--offset", offset);
        card.style.setProperty("--spread", Math.sign(distance) * Math.min(Math.abs(distance), 2));
        card.style.setProperty("--angle", (offset * 5) + "deg");
        card.style.zIndex = selected ? 20 : String(10 - Math.round(Math.abs(offset)));
        card.classList.toggle("fan-selected", selected);
        card.classList.toggle("fan-muted", active >= 0 && !selected);
      });
    }
    function render() {
      stage.replaceChildren();
      cards = [];
      const subset = items.slice(page * perPage, (page + 1) * perPage);
      subset.forEach((item, index) => {
        const card = make("button", "fan-card");
        card.type = "button";
        card.setAttribute("aria-label", "Abrir " + (item.caption || (type === "video" ? "video" : "foto")));
        const art = make("img", "fan-art");
        const poster = type === "image" ? item.src : item.poster;
        if (poster) art.src = poster;
        art.alt = "";
        art.loading = "lazy";
        const label = make("span", "fan-label", item.caption || (type === "video" ? "Video" : "Foto"));
        if (type === "external" && !poster) {
          const placeholder = make("span", "fan-external-art");
          placeholder.append(icon("instagram"));
          card.append(placeholder);
        } else {
          card.append(art);
        }
        if (type === "video") card.append(make("span", "fan-play", "▶"));
        card.append(label);
        card.addEventListener("pointerenter", event => {
          if (event.pointerType !== "touch") arrange(index);
        });
        card.addEventListener("focus", () => arrange(index));
        card.addEventListener("click", () => open(items, page * perPage + index, card));
        stage.append(card);
        cards.push(card);
      });
      arrange();
      count.textContent = (page + 1) + " / " + pages;
      controls.hidden = pages < 2;
      back.disabled = page === 0;
      forward.disabled = page === pages - 1;
    }
    stage.addEventListener("pointerleave", () => arrange());
    stage.addEventListener("focusout", event => {
      if (!stage.contains(event.relatedTarget)) arrange();
    });
    back.addEventListener("click", () => { if (page > 0) { page--; render(); } });
    forward.addEventListener("click", () => { if (page < pages - 1) { page++; render(); } });
    smallScreen.addEventListener("change", () => {
      const first = page * perPage;
      perPage = smallScreen.matches ? 3 : 5;
      pages = Math.ceil(items.length / perPage);
      page = Math.floor(first / perPage);
      render();
    });
    render();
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
      if (photos.length) section.append(shelf("Fotos", photos, "image"));
      if (videos.length) section.append(shelf("Videos", videos, "video"));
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
