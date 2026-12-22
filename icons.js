(() => {
  "use strict";
  const paths = {
    portfolio: '<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    user: '<path d="M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2"/><circle cx="12" cy="6" r="4"/>',
    book: '<path d="M12 7v14M12 7C9 4 5 4 2 5v14c4-1 7 0 10 2 3-2 6-3 10-2V5c-3-1-7-1-10 2Z"/>',
    hammer: '<path d="m14 4 6 6-2 2-2-2-3 3-3-3 3-3-2-2 2-2 1 1ZM11 13l-7 7a1.4 1.4 0 0 1-2-2l7-7"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3" fill="#0A66C2" stroke="none"/><path fill="#fff" stroke="none" d="M7 9h2.5v8H7zm1.25-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM11.5 9H14v1.1c.5-.8 1.3-1.3 2.6-1.3 2.2 0 3.4 1.4 3.4 4V17h-2.5v-3.8c0-1.4-.5-2.1-1.6-2.1-1.2 0-1.9.8-1.9 2.2V17h-2.5z"/>',
    gmail: '<path fill="#4285F4" stroke="none" d="M3 6h3v13H4a1 1 0 0 1-1-1z"/><path fill="#34A853" stroke="none" d="M18 6h3v12a1 1 0 0 1-1 1h-2z"/><path fill="#EA4335" stroke="none" d="M6 7.5 12 12l6-4.5V12l-6 4.4L6 12z"/><path fill="#C5221F" stroke="none" d="M3 6.5c0-2 1.8-3 3.3-1.8L6 12 3 9.8z"/><path fill="#FBBC04" stroke="none" d="M18 4.7c1.6-1.2 3.3-.2 3.3 1.8v3.3L18 12z"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    back: '<path d="M19 12H5m0 0 6-6m-6 6 6 6"/>',
    next: '<path d="M5 12h14m0 0-6-6m6 6-6 6"/>',
    sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12"/>',
    mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  let serial = 0;
  function create(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.7");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("ui-icon");
    if (name === "instagram") {
      const id = "ig-gradient-" + (++serial);
      svg.innerHTML = '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffb24d"/><stop offset=".5" stop-color="#ed4479"/><stop offset="1" stop-color="#8058e8"/></linearGradient></defs>' + paths[name];
      svg.setAttribute("stroke", "url(#" + id + ")");
    } else {
      svg.innerHTML = paths[name] || "";
    }
    return svg;
  }
  window.PortfolioIcons = { create };
  document.querySelectorAll("[data-icon]").forEach(el => el.replaceChildren(create(el.dataset.icon)));
})();
