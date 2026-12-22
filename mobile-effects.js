/* Efectos de desplazamiento para pantallas táctiles pequeñas. */
(() => {
  "use strict";
  const mobile = matchMedia("(max-width: 850px) and (pointer: coarse)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (!mobile.matches) return;
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) viewport.content = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no";
  document.documentElement.classList.add("mobile-no-zoom");

  // Safari utiliza estos eventos para los gestos de ampliación.
  ["gesturestart", "gesturechange", "gestureend"].forEach(name => {
    document.addEventListener(name, event => event.preventDefault(), { passive: false });
  });
  document.addEventListener("touchmove", event => {
    if (event.touches.length > 1) event.preventDefault();
  }, { passive: false });

  if (reduced.matches) return;
  const root = document.documentElement;
  root.classList.add("mobile-physics");
  const veil = document.createElement("div");
  veil.className = "mobile-blur-veil";
  veil.setAttribute("aria-hidden", "true");
  document.body.append(veil);
  const selector = [
    ".hero-copy", ".portrait-stage", ".section-head", ".project-card", ".panel",
    ".contact-link", ".case-fact", ".case-section",
    ".media-shelf", ".preview-link", ".pager-link", ".project-intro"
  ].join(",");
  const elements = Array.from(document.querySelectorAll(selector));
  const states = new Map(elements.map(el => [el, { y: 0, v: 0, top: null }]));
  const visible = new Set();
  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else {
        visible.delete(entry.target);
        const state = states.get(entry.target);
        state.y = state.v = 0;
        state.top = null;
        entry.target.style.removeProperty("--mobile-impact");
      }
    });
    schedule();
  }, { rootMargin: "80px" }) : null;
  elements.forEach(el => observer ? observer.observe(el) : visible.add(el));

  let frame = 0, lastTime = 0, lastScroll = scrollY, direction = 0, dirty = true;
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  function update(time) {
    frame = 0;
    const dt = lastTime ? Math.min(2, Math.max(.5, (time - lastTime) / 16.67)) : 1;
    lastTime = time;
    const height = innerHeight;
    const header = document.querySelector(".header");
    const topEdge = header ? Math.max(20, header.getBoundingClientRect().bottom + 5) : 20;
    const bottomEdge = height - 14;
    veil.classList.toggle("veil-visible", scrollY > 40);
    let moving = false;
    visible.forEach(el => {
      const state = states.get(el);
      const box = el.getBoundingClientRect();
      if (dirty && state.top !== null) {
        if (direction > 0 && state.top > topEdge && box.top <= topEdge) state.v += 5.2;
        if (direction < 0 && state.top + box.height < bottomEdge && box.bottom >= bottomEdge) state.v -= 5.2;
      }
      state.top = box.top;
      state.v = (state.v - state.y * .19 * dt) * Math.pow(.72, dt);
      state.y += state.v * dt;
      if (Math.abs(state.y) + Math.abs(state.v) > .08) {
        el.style.setProperty("--mobile-impact", state.y.toFixed(2) + "px");
        moving = true;
      } else {
        state.y = state.v = 0;
        el.style.removeProperty("--mobile-impact");
      }
    });
    dirty = false;
    if (moving) schedule();
    else lastTime = 0;
  }
  window.addEventListener("scroll", () => {
    direction = Math.sign(scrollY - lastScroll);
    lastScroll = scrollY;
    dirty = true;
    schedule();
  }, { passive: true });
  window.addEventListener("resize", () => { dirty = true; schedule(); }, { passive: true });
  schedule();
})();
