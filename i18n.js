(() => {
  "use strict";
  const params = new URLSearchParams(location.search);
  const requested = params.get("lang");
  let saved = "es";
  try { saved = localStorage.getItem("portfolio-language") || "es"; } catch (_) {}
  const lang = ["es","en"].includes(requested) ? requested : (saved === "en" ? "en" : "es");
  try { localStorage.setItem("portfolio-language", lang); } catch (_) {}
  document.documentElement.lang = lang;
  const dictionary = window.PORTFOLIO_EN || {};
  const prefixes = [
    ["Abrir ", "Open "], ["Explorar ", "Explore "],
    ["Anterior · ", "Previous · "], ["Siguiente · ", "Next · "],
    ["Materia · ", "Course · "]
  ];
  function translate(value) {
    if (lang !== "en" || typeof value !== "string") return value;
    if (Object.prototype.hasOwnProperty.call(dictionary, value)) return dictionary[value];
    for (const [from,to] of prefixes) {
      if (value.startsWith(from)) return to + translate(value.slice(from.length));
    }
    const suffix = ". Desliza para explorar.";
    if (value.endsWith(suffix)) return translate(value.slice(0,-suffix.length)) + ". Swipe to explore.";
    return value;
  }
  window.portfolioT = translate;
  const fields = new Set(["title","category","summary","paragraphs","tags","description","role","status","label","value","heading","text","caption","alt","course","photoCourse","galleryLabel"]);
  function localize(value, key) {
    if (typeof value === "string") return fields.has(key) ? translate(value) : value;
    if (Array.isArray(value)) return value.map(item => localize(item, key));
    if (value && typeof value === "object") {
      for (const name of Object.keys(value)) value[name] = localize(value[name], name);
    }
    return value;
  }
  if (lang === "en") {
    localize(window.PORTFOLIO_PROJECTS);
    localize(window.ACADEMIC_DISCIPLINES);
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement?.closest("script,style,svg")) continue;
      const original = node.textContent.trim();
      if (original) node.textContent = node.textContent.replace(original, translate(original));
    }
    for (const element of document.querySelectorAll("[aria-label],[title],[alt],[placeholder],[data-alt]")) {
      for (const attr of ["aria-label","title","alt","placeholder","data-alt"]) {
        if (element.hasAttribute(attr)) element.setAttribute(attr, translate(element.getAttribute(attr)));
      }
    }
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = translate(description.content);
    const brand = document.querySelector(".brand-name");
    if (brand) {
      const detail = document.createElement("span");
      detail.className = "brand-detail"; detail.textContent = "Creative";
      brand.replaceChildren(detail, document.createTextNode(" portfolio"));
    }
  }
  const bar = document.querySelector(".nav") || document.querySelector(".preview-header");
  if (bar) {
    const button = document.createElement("button");
    button.type = "button"; button.className = "language-toggle";
    button.setAttribute("aria-label", lang === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish");
    button.title = lang === "es" ? "English" : "Español";
    for (const code of ["es","en"]) {
      const part = document.createElement("span");
      part.textContent = code.toUpperCase();
      part.className = code === lang ? "language-current" : "language-other";
      part.setAttribute("aria-hidden","true");
      button.append(part);
    }
    button.addEventListener("click", () => {
      const next = lang === "es" ? "en" : "es";
      try { localStorage.setItem("portfolio-language", next); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      location.assign(url.href);
    });
    const anchor = bar.querySelector(".nav-socials");
    if (anchor) bar.insertBefore(button, anchor);
    else bar.append(button);
  }
})();
