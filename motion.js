/* Movimiento de interfaz sin acceso a sensores del dispositivo. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)");
  const fine = matchMedia("(pointer: fine)");
  const root = document.documentElement;
  let frame = 0, touchX = 0, touchY = 0, targetX = 0, targetY = 0, scroll = 0;
  let touchStart = null, magnetic = null;
  const interactive = ".project-card,.panel,.contact-link,.preview-link,.pager-link,.actions .button,.nav-contact";
  const schedule = () => { if (!frame && !reduced.matches) frame = requestAnimationFrame(update); };
  function update() {
    frame = 0;
    if (reduced.matches) return;
    touchX += (targetX - touchX) * .13;
    touchY += (targetY - touchY) * .13;
    root.style.setProperty("--touch-x", touchX.toFixed(3));
    root.style.setProperty("--touch-y", touchY.toFixed(3));
    root.style.setProperty("--scroll-depth", scroll.toFixed(2) + "px");
    if (Math.abs(targetX - touchX) + Math.abs(targetY - touchY) > .003) schedule();
  }
  function scrollUpdate() {
    scroll = Math.min(window.scrollY, window.innerHeight) * .065;
    schedule();
  }
  window.addEventListener("scroll", scrollUpdate, { passive: true });
  scrollUpdate();
  document.addEventListener("touchstart", event => {
    if (!coarse.matches || reduced.matches || event.touches.length !== 1) return;
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  document.addEventListener("touchmove", event => {
    if (!touchStart || event.touches.length !== 1) return;
    targetX = Math.max(-1, Math.min(1, (event.touches[0].clientX - touchStart.x) / 100));
    targetY = Math.max(-1, Math.min(1, (event.touches[0].clientY - touchStart.y) / 140));
    schedule();
  }, { passive: true });
  function endTouch() {
    touchStart = null;
    targetX = targetY = 0;
    schedule();
  }
  document.addEventListener("touchend", endTouch, { passive: true });
  document.addEventListener("touchcancel", endTouch, { passive: true });

  if (fine.matches && !reduced.matches) {
    root.classList.add("magnetic-ready");
    const targets = Array.from(document.querySelectorAll(interactive));
    const springs = new Map();
    let pointer = null, magnetFrame = 0, lastTime = 0;
    const keys = ["x", "y", "rx", "ry"];
    function stateFor(el) {
      if (!springs.has(el)) springs.set(el, {
        value: [0, 0, 0, 0], velocity: [0, 0, 0, 0], goal: [0, 0, 0, 0]
      });
      return springs.get(el);
    }
    function tick(time) {
      magnetFrame = 0;
      const dt = lastTime ? Math.min(2, Math.max(.5, (time - lastTime) / 16.67)) : 1;
      lastTime = time;
      let moving = false;
      springs.forEach((state, el) => {
        let settled = true;
        keys.forEach((key, i) => {
          state.velocity[i] = (state.velocity[i] + (state.goal[i] - state.value[i]) * .17 * dt) * Math.pow(.73, dt);
          state.value[i] += state.velocity[i] * dt;
          if (Math.abs(state.goal[i] - state.value[i]) > .035 || Math.abs(state.velocity[i]) > .035) settled = false;
          el.style.setProperty("--mag-" + key, state.value[i].toFixed(2) + (i < 2 ? "px" : "deg"));
        });
        if (!settled) moving = true;
        else if (state.goal.every(value => value === 0)) {
          keys.forEach(key => el.style.removeProperty("--mag-" + key));
          springs.delete(el);
        }
      });
      if (moving) magnetFrame = requestAnimationFrame(tick);
      else lastTime = 0;
    }
    function wake() {
      if (!magnetFrame) magnetFrame = requestAnimationFrame(tick);
    }
    function release() {
      if (!magnetic) return;
      stateFor(magnetic).goal = [0, 0, 0, 0];
      magnetic = null;
      wake();
    }
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || reduced.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      let target = event.target.closest(interactive);
      let rect = target ? target.getBoundingClientRect() : null;
      let gap = 0;
      if (!target) {
        let best = 30;
        targets.forEach(el => {
          const box = el.getBoundingClientRect();
          if (!box.width || !box.height || box.bottom < 0 || box.top > innerHeight) return;
          const dx = Math.max(box.left - pointer.x, 0, pointer.x - box.right);
          const dy = Math.max(box.top - pointer.y, 0, pointer.y - box.bottom);
          const distance = Math.hypot(dx, dy);
          if (distance < best) { best = distance; target = el; rect = box; gap = distance; }
        });
      }
      if (target !== magnetic) release();
      if (!target || !rect || !rect.width || !rect.height) return;
      magnetic = target;
      const x = Math.max(-1, Math.min(1, (pointer.x - rect.left - rect.width / 2) / (rect.width / 2)));
      const y = Math.max(-1, Math.min(1, (pointer.y - rect.top - rect.height / 2) / (rect.height / 2)));
      const strength = 1 - gap / 40;
      stateFor(target).goal = [x * 20 * strength, (y * 14 - 5) * strength, -y * 3.5 * strength, x * 4.5 * strength];
      wake();
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    window.addEventListener("blur", release);
    window.addEventListener("scroll", release, { passive: true });
  }

  const floatSelector = [
    ".hero-copy h1", ".hero-role", ".intro", ".section-title", ".section-head > p",
    ".panel h3", ".panel p", ".panel-icon", ".title-icon", ".card-title h3", ".card-category",
    ".project-hero-copy h1", ".project-hero-copy p", ".project-intro h2", ".project-intro p",
    ".case-section h3", ".case-section p", ".case-fact strong", ".media-shelf h3",
    ".media-collection h2", ".contact-panel > p", ".contact-link strong", ".contact-link small",
    ".contact-icon", ".brand", ".nav-links a", ".fan-label", ".fan-play", ".footer span"
  ].join(",");
  const floating = Array.from(document.querySelectorAll(floatSelector));
  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle("float-visible", entry.isIntersecting));
  }, { rootMargin: "80px" }) : null;
  floating.forEach((el, index) => {
    el.classList.add("ambient-float");
    el.style.setProperty("--float-delay", -(index * .83 % 6).toFixed(2) + "s");
    el.style.setProperty("--float-duration", (5.2 + index % 5 * .48).toFixed(2) + "s");
    el.style.setProperty("--float-depth", (.65 + index % 4 * .22).toFixed(2));
    if (observer) observer.observe(el);
    else el.classList.add("float-visible");
  });

  document.addEventListener("pointerdown", event => {
    if (reduced.matches || event.pointerType !== "touch" ||
        !event.target.closest("a,button,summary")) return;
    const ripple = document.createElement("span");
    ripple.className = "touch-ripple";
    ripple.setAttribute("aria-hidden", "true");
    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";
    document.body.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    setTimeout(() => ripple.remove(), 800);
  }, { passive: true });
})();
