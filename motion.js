/* Movimiento limitado a las superficies visibles y los elementos interactivos. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)");
  const fine = matchMedia("(pointer: fine)");
  const root = document.documentElement;
  const scenes = Array.from(document.querySelectorAll(".hero-scene,.portrait-stage,.project-hero,.page-atmosphere"));
  const visibleScenes = new Set();
  const sceneObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visibleScenes.add(entry.target);
      else visibleScenes.delete(entry.target);
    });
  }, { rootMargin: "80px" }) : null;
  scenes.forEach(scene => {
    if (sceneObserver) sceneObserver.observe(scene);
    else visibleScenes.add(scene);
  });
  let frame = 0, x = 0, y = 0, targetX = 0, targetY = 0;
  let touchX = 0, touchY = 0, touchTargetX = 0, touchTargetY = 0, touchStart = null;
  let scroll = 0;
  function schedule() {
    if (!frame && !reduced.matches) frame = requestAnimationFrame(update);
  }
  function update() {
    frame = 0;
    if (reduced.matches) return;
    x += (targetX - x) * .16;
    y += (targetY - y) * .16;
    touchX += (touchTargetX - touchX) * .16;
    touchY += (touchTargetY - touchY) * .16;
    visibleScenes.forEach(scene => {
      scene.style.setProperty("--px", x.toFixed(3));
      scene.style.setProperty("--py", y.toFixed(3));
      scene.style.setProperty("--touch-x", touchX.toFixed(3));
      scene.style.setProperty("--touch-y", touchY.toFixed(3));
      scene.style.setProperty("--scroll-depth", scroll.toFixed(1) + "px");
    });
    if (Math.abs(targetX - x) + Math.abs(targetY - y) +
        Math.abs(touchTargetX - touchX) + Math.abs(touchTargetY - touchY) > .006) schedule();
  }
  function onScroll() {
    scroll = Math.min(window.scrollY, window.innerHeight) * .065;
    schedule();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  {
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || reduced.matches) return;
      targetX = (event.clientX / innerWidth - .5) * 2;
      targetY = (event.clientY / innerHeight - .5) * 2;
      schedule();
    }, { passive: true });
    const reset = () => { targetX = targetY = 0; schedule(); };
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
  }
  document.addEventListener("touchstart", event => {
    if (!coarse.matches || reduced.matches || event.touches.length !== 1) return;
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  document.addEventListener("touchmove", event => {
    if (!touchStart || event.touches.length !== 1) return;
    touchTargetX = Math.max(-1, Math.min(1, (event.touches[0].clientX - touchStart.x) / 100));
    touchTargetY = Math.max(-1, Math.min(1, (event.touches[0].clientY - touchStart.y) / 140));
    schedule();
  }, { passive: true });
  function endTouch() {
    if (!touchStart) return;
    touchStart = null;
    touchTargetX = touchTargetY = 0;
    schedule();
  }
  document.addEventListener("touchend", endTouch, { passive: true });
  document.addEventListener("touchcancel", endTouch, { passive: true });

  if (!reduced.matches) {
    const quiet = ".nav,.footer,.case-section,.case-fact,.project-intro,.project-hero-copy";
    const interactive = ".panel,.contact-link,.copy-contact,.preview-link,.pager-link,.actions .button," + quiet;
    const targets = Array.from(document.querySelectorAll(interactive));
    const nearby = new Set(targets);
    const visibility = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) nearby.add(entry.target);
        else nearby.delete(entry.target);
      });
    }, { rootMargin: "40px" }) : null;
    if (visibility) targets.forEach(el => visibility.observe(el));
    root.classList.add("magnetic-ready");
    const springs = new Map();
    const keys = ["x", "y", "rx", "ry"];
    let magnetic = null, magnetFrame = 0, pointerFrame = 0, lastTime = 0, pending = null;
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
          if (Math.abs(state.goal[i] - state.value[i]) > .04 || Math.abs(state.velocity[i]) > .04) settled = false;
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
    function wake() { if (!magnetFrame) magnetFrame = requestAnimationFrame(tick); }
    function release() {
      if (!magnetic) return;
      stateFor(magnetic).goal = [0, 0, 0, 0];
      magnetic = null;
      wake();
    }
    function processPointer() {
      pointerFrame = 0;
      if (!pending || reduced.matches) return;
      const { x, y, target: node } = pending;
      let target = node.closest(interactive);
      let rect = target ? target.getBoundingClientRect() : null;
      let gap = 0;
      if (!target) {
        let best = 30;
        nearby.forEach(el => {
          const box = el.getBoundingClientRect();
          const dx = Math.max(box.left - x, 0, x - box.right);
          const dy = Math.max(box.top - y, 0, y - box.bottom);
          const distance = Math.hypot(dx, dy);
          if (box.width && box.height && distance < best) {
            best = distance; target = el; rect = box; gap = distance;
          }
        });
      }
      if (target !== magnetic) release();
      if (!target || !rect || !rect.width || !rect.height) return;
      magnetic = target;
      const nx = Math.max(-1, Math.min(1, (x - rect.left - rect.width / 2) / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, (y - rect.top - rect.height / 2) / (rect.height / 2)));
      const strength = 1 - gap / 40;
      if (target.matches(quiet)) {
        const bar = target.matches(".nav,.footer");
        stateFor(target).goal = [nx * (bar ? 3 : 1.1) * strength, ny * (bar ? 2 : .7) * strength, 0, 0];
      } else {
        stateFor(target).goal = [nx * 20 * strength, (ny * 14 - 5) * strength, -ny * 3.5 * strength, nx * 4.5 * strength];
      }
      wake();
    }
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || reduced.matches || !(event.target instanceof Element)) return;
      pending = { x: event.clientX, y: event.clientY, target: event.target };
      if (!pointerFrame) pointerFrame = requestAnimationFrame(processPointer);
    }, { passive: true });
    function reset() {
      pending = null;
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      release();
    }
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
  }
  /* Las tarjetas responden a la proximidad del cursor con un resorte propio. */
  const cards = Array.from(document.querySelectorAll(".project-card"));
  document.querySelectorAll(".section-title,.project-hero-copy h1").forEach(heading => {
    const label = heading.textContent.trim();
    heading.setAttribute("aria-label", label);
    Array.from(heading.childNodes).filter(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
      .forEach(node => {
        const text = document.createElement("span");
        text.className = "title-letters";
        text.setAttribute("aria-hidden", "true");
        node.textContent.trim().split(/(\s+)/).forEach(part => {
          if (/^\s+$/.test(part)) {
            text.append(document.createTextNode(" "));
            return;
          }
          if (!part) return;
          const word = document.createElement("span");
          word.className = "name-word";
          Array.from(part).forEach(char => {
            const letter = document.createElement("span");
            letter.className = "name-letter";
            letter.textContent = char;
            word.append(letter);
          });
          text.append(word);
        });
        node.replaceWith(text);
      });
  });
  const letters = Array.from(document.querySelectorAll(".name-letter"))
    .map(el => ({ el, x: 0, y: 0, vx: 0, vy: 0, rect: null }));
  const impacts = Array.from(document.querySelectorAll(".project-card,.actions .button,.pager-link,.copy-contact"));
  const field = cards.map(el => ({ el, x: 0, y: 0, vx: 0, vy: 0, gx: 0, gy: 0, focus: 0, nx: 0, ny: 0, rect: null }));
  const bounce = impacts.map(el => ({ el, y: 0, velocity: 0, lastTop: null }));
  let fieldFrame = 0, physicsTime = 0, cursor = null, scrollFrame = 0, lastScroll = scrollY;
  let cursorHalo = null, haloX = 0, haloY = 0, haloReady = false, activeCard = null;
  if (!reduced.matches) {
    cursorHalo = document.createElement("div");
    cursorHalo.className = "pointer-field";
    cursorHalo.setAttribute("aria-hidden", "true");
    document.body.append(cursorHalo);
  }
  function measure() {
    field.forEach(item => { item.rect = item.el.getBoundingClientRect(); });
    letters.forEach(item => { item.rect = item.el.getBoundingClientRect(); });
  }
  function wakePhysics() {
    if (!fieldFrame && !reduced.matches) fieldFrame = requestAnimationFrame(physics);
  }
  function physics(time) {
    fieldFrame = 0;
    const dt = physicsTime ? Math.min(2, Math.max(.5, (time - physicsTime) / 16.67)) : 1;
    physicsTime = time;
    let moving = false;
    if (cursorHalo && cursor) {
      haloX += (cursor.x - haloX) * .28;
      haloY += (cursor.y - haloY) * .28;
      cursorHalo.style.transform = "translate3d(" + haloX + "px," + haloY + "px,0) translate(-50%,-50%)";
      if (Math.abs(cursor.x - haloX) + Math.abs(cursor.y - haloY) > .5) moving = true;
    }
    field.forEach(item => {
      const box = item.rect;
      let targetFocus = 0;
      item.gx = item.gy = 0;
      if (cursor && (!activeCard || activeCard === item.el) && box && box.width && box.bottom > 0 && box.top < innerHeight) {
        const dx = cursor.x - (box.left + box.right) / 2;
        const dy = cursor.y - (box.top + box.bottom) / 2;
        const edge = Math.hypot(Math.max(box.left - cursor.x, 0, cursor.x - box.right),
          Math.max(box.top - cursor.y, 0, cursor.y - box.bottom));
        const strength = Math.pow(Math.max(0, 1 - edge / 155), 1.2);
        item.nx = Math.max(-1, Math.min(1, dx / (box.width / 2)));
        item.ny = Math.max(-1, Math.min(1, dy / (box.height / 2)));
        item.gx = item.nx * 36 * strength;
        item.gy = (item.ny * 25 - 10) * strength;
        targetFocus = strength;
      }
      item.focus += (targetFocus - item.focus) * .16 * dt;
      if (cursor && box && box.width) {
        const lightX = haloX - box.left, lightY = haloY - box.top;
        const distance = Math.hypot(Math.max(0, -lightX, lightX - box.width),
          Math.max(0, -lightY, lightY - box.height));
        item.el.style.setProperty("--card-light", Math.max(0, 1 - distance / 100).toFixed(2));
        item.el.style.setProperty("--shine-x", lightX.toFixed(1) + "px");
        item.el.style.setProperty("--shine-y", lightY.toFixed(1) + "px");
      } else {
        item.el.style.setProperty("--card-light", "0");
      }
      item.vx = (item.vx + (item.gx - item.x) * .14 * dt) * Math.pow(.76, dt);
      item.vy = (item.vy + (item.gy - item.y) * .14 * dt) * Math.pow(.76, dt);
      item.x += item.vx * dt; item.y += item.vy * dt;
      if (Math.abs(item.x - item.gx) + Math.abs(item.y - item.gy) + Math.abs(item.vx) + Math.abs(item.vy) > .12) moving = true;
      item.el.style.setProperty("--field-x", item.x.toFixed(2) + "px");
      item.el.style.setProperty("--field-y", item.y.toFixed(2) + "px");
      item.el.style.setProperty("--field-focus", item.focus.toFixed(3));
      item.el.style.setProperty("--field-rx", (-item.ny * 4 * item.focus).toFixed(2) + "deg");
      item.el.style.setProperty("--field-ry", (item.nx * 5 * item.focus).toFixed(2) + "deg");
      item.el.style.setProperty("--art-x", (-item.nx * 9 * item.focus).toFixed(2) + "px");
      item.el.style.setProperty("--art-y", (-item.ny * 7 * item.focus).toFixed(2) + "px");
      if (Math.abs(targetFocus - item.focus) > .005) moving = true;
    });
    letters.forEach(item => {
      const box = item.rect;
      let gx = 0, gy = 0;
      if (cursor && box && box.bottom > 0 && box.top < innerHeight) {
        const dx = cursor.x - (box.left + box.right) / 2;
        const dy = cursor.y - (box.top + box.bottom) / 2;
        const strength = Math.max(0, 1 - Math.hypot(dx, dy) / 95);
        gx = Math.max(-1, Math.min(1, dx / 50)) * 6 * strength;
        gy = Math.max(-1, Math.min(1, dy / 50)) * 5 * strength;
      }
      item.vx = (item.vx + (gx - item.x) * .16 * dt) * Math.pow(.74, dt);
      item.vy = (item.vy + (gy - item.y) * .16 * dt) * Math.pow(.74, dt);
      item.x += item.vx * dt; item.y += item.vy * dt;
      if (Math.abs(gx - item.x) + Math.abs(gy - item.y) + Math.abs(item.vx) + Math.abs(item.vy) > .08) moving = true;
      item.el.style.setProperty("--letter-x", item.x.toFixed(2) + "px");
      item.el.style.setProperty("--letter-y", item.y.toFixed(2) + "px");
      item.el.style.setProperty("--letter-r", (item.x * .15).toFixed(2) + "deg");
    });
    bounce.forEach(item => {
      item.velocity = (item.velocity - item.y * .19 * dt) * Math.pow(.72, dt);
      item.y += item.velocity * dt;
      if (Math.abs(item.y) + Math.abs(item.velocity) > .1) {
        moving = true;
        item.el.style.setProperty("--impact-y", item.y.toFixed(2) + "px");
      } else {
        item.y = item.velocity = 0;
        item.el.style.removeProperty("--impact-y");
      }
    });
    if (moving) wakePhysics();
    else physicsTime = 0;
  }
  if (!reduced.matches) {
    measure();
    {
      window.addEventListener("pointermove", event => {
        if (event.pointerType === "touch") return;
        cursor = { x: event.clientX, y: event.clientY };
        const entered = event.target instanceof Element ? event.target.closest(".project-card") : null;
        if (entered) activeCard = entered;
        else if (activeCard) {
          const box = field.find(item => item.el === activeCard)?.rect;
          if (!box || cursor.x < box.left - 12 || cursor.x > box.right + 12 ||
              cursor.y < box.top - 12 || cursor.y > box.bottom + 12) activeCard = null;
        }
        if (cursorHalo) {
          if (!haloReady) { haloX = cursor.x; haloY = cursor.y; haloReady = true; }
          cursorHalo.classList.add("field-visible");
          const target = event.target instanceof Element ? event.target.closest("a,button,summary,.case-section") : null;
          cursorHalo.classList.toggle("field-active", Boolean(target));
          if (target) {
            const box = target.getBoundingClientRect();
            target.style.setProperty("--shine-x", (event.clientX - box.left) + "px");
            target.style.setProperty("--shine-y", (event.clientY - box.top) + "px");
          }
        }
        wakePhysics();
      }, { passive: true });
      const clear = () => {
        cursor = null;
        activeCard = null;
        haloReady = false;
        if (cursorHalo) cursorHalo.classList.remove("field-visible", "field-active");
        wakePhysics();
      };
      document.documentElement.addEventListener("pointerleave", clear);
      window.addEventListener("blur", clear);
    }
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure, { once: true });
    if ("ResizeObserver" in window) {
      const sizes = new ResizeObserver(measure);
      cards.forEach(el => sizes.observe(el));
    }
  }
  /* Rebote al alcanzar los límites del desplazamiento. */
  const mobileBlur = coarse.matches && !matchMedia("(max-width: 850px)").matches
    ? Array.from(document.querySelectorAll(".project-card,.panel,.case-section,.case-fact")) : [];
  let wasTop = scrollY <= 1, wasBottom = false, settleTimer = 0, scrollSpeed = 0;
  function scrollPhysics() {
    scrollFrame = 0;
    const y = scrollY, max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const top = y <= 1, bottom = y >= max - 2;
    const hit = (!wasTop && top) || (!wasBottom && bottom);
    if (hit && !reduced.matches && max > 0) {
      const direction = top ? 1 : -1;
      bounce.forEach(item => {
        const box = item.el.getBoundingClientRect();
        if (box.bottom > 0 && box.top < innerHeight) item.velocity = direction * (3 + Math.min(3, Math.abs(y - lastScroll) * .12));
      });
      wakePhysics();
    }
    scrollSpeed = y - lastScroll;
    wasTop = top; wasBottom = bottom; lastScroll = y;
    measure();
    if (!reduced.matches) mobileBlur.forEach(el => {
      const box = el.getBoundingClientRect();
      const fade = box.bottom > 0 && box.top < 110 ? Math.min(1, (110 - box.top) / 110) : 0;
      if (fade > 0) {
        el.style.setProperty("--exit-blur", (fade * 2.5).toFixed(2) + "px");
        el.classList.add("scroll-soften");
      } else {
        el.classList.remove("scroll-soften");
        el.style.removeProperty("--exit-blur");
      }
    });
  }
  window.addEventListener("scroll", () => {
    if (!scrollFrame && !reduced.matches) scrollFrame = requestAnimationFrame(scrollPhysics);
    clearTimeout(settleTimer);
    if (!reduced.matches) settleTimer = setTimeout(() => {
      if (wasTop || wasBottom || Math.abs(scrollSpeed) < 1) return;
      bounce.forEach(item => {
        const box = item.el.getBoundingClientRect();
        if (box.bottom > 0 && box.top < innerHeight) item.velocity = Math.max(-3, Math.min(3, -scrollSpeed * .12));
      });
      wakePhysics();
    }, 160);
  }, { passive: true });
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
