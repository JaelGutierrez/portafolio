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

  function releaseMagnet() {
    if (magnetic) {
      magnetic.style.setProperty("--mag-x", "0px");
      magnetic.style.setProperty("--mag-y", "0px");
      magnetic = null;
    }
  }
  window.addEventListener("pointermove", event => {
    if (!fine.matches || reduced.matches || event.pointerType === "touch") return;
    const target = event.target.closest(interactive);
    if (target !== magnetic) releaseMagnet();
    magnetic = target;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    target.style.setProperty("--mag-x", (Math.max(-1, Math.min(1, x)) * 5).toFixed(2) + "px");
    target.style.setProperty("--mag-y", (Math.max(-1, Math.min(1, y)) * 4).toFixed(2) + "px");
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", releaseMagnet);
  window.addEventListener("blur", releaseMagnet);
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
