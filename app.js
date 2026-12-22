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
    const el = make("div", "cover" + (detail ? " detail-cover" : ""));
    el.style.setProperty("--tone", project.tone || "#63558e");
    if (project.cover) {
      const img = make("img");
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
  function detailContent(project, inDialog) {
    const fragment = document.createDocumentFragment();
    fragment.append(cover(project, true));
    const copy = make("div", "dialog-copy");
    copy.append(make("div", "eyebrow", project.category));
    const title = make("h2", "", project.title);
    if (inDialog) title.id = "dialog-title";
    copy.append(title);
    (project.paragraphs || [project.summary]).forEach(p => copy.append(make("p", "", p)));
    copy.append(tags(project.tags));
    if (project.gallery && project.gallery.length) {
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
  const art = document.querySelector(".hero-art");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer: fine)");
  if (fine.matches && !reduced.matches) {
    const glow = make("div", "cursor-glow");
    glow.setAttribute("aria-hidden", "true");
    document.body.prepend(glow);
    let glowFrame = 0, gx = 0, gy = 0;
    const moveGlow = () => {
      glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      glow.style.opacity = "1";
      glowFrame = 0;
    };
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch") return;
      gx = event.clientX; gy = event.clientY;
      if (!glowFrame) glowFrame = requestAnimationFrame(moveGlow);
    }, { passive:true });
    document.documentElement.addEventListener("pointerleave", () => { glow.style.opacity = "0"; });
  }
  if (art) {
    let frame = 0;
    let x = 0, y = 0;
    const update = () => {
      art.style.setProperty("--mx", x + "px");
      art.style.setProperty("--my", y + "px");
      frame = 0;
    };
    art.addEventListener("pointermove", event => {
      if (!fine.matches || reduced.matches) return;
      const r = art.getBoundingClientRect();
      x = ((event.clientX - r.left) / r.width - .5) * 22;
      y = ((event.clientY - r.top) / r.height - .5) * 22;
      if (!frame) frame = requestAnimationFrame(update);
    });
    art.addEventListener("pointerleave", () => {
      x = 0; y = 0;
      if (!frame) frame = requestAnimationFrame(update);
    });
  }
})();
