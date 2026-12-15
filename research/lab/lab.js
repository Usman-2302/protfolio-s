// Lab only (sketchbook, not site code). Shared behaviour for the navbar and footer sketches.
document.documentElement.classList.add("js");
const Lab = (() => {
  const rm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, rm() ? 0 : ms));

  // Tap version of every hover: a touch press shows the hover state while the finger is down (+ a short hold).
  function tapStates(root = document) {
    root.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      const el = e.target.closest(".btn, .ul, [data-tap]");
      if (!el) return;
      el.classList.add("is-tapped");
      const off = () => setTimeout(() => el.classList.remove("is-tapped"), 260);
      el.addEventListener("pointerup", off, { once: true });
      el.addEventListener("pointercancel", off, { once: true });
    });
  }

  // Navbar: hides on scroll down, returns on scroll up. Never hides while focus or an open panel is inside it.
  function hideOnScroll(nav, { keep = () => false } = {}) {
    let last = scrollY, ticking = false;
    const set = () => {
      const y = scrollY, d = y - last;
      nav.classList.toggle("is-scrolled", y > 8);
      if (keep() || nav.contains(document.activeElement)) nav.classList.remove("is-hidden");
      else if (y > 120 && d > 4) nav.classList.add("is-hidden");
      else if (d < -4 || y <= 120) nav.classList.remove("is-hidden");
      if (Math.abs(d) > 4) last = y;
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(set); } }, { passive: true });
    nav.addEventListener("focusin", () => nav.classList.remove("is-hidden"));
    set();
  }

  // Disclosure dropdown (button + panel of links). Click / Enter / Space toggle; hover opens on fine pointers
  // after a short intent delay; Escape closes and returns focus; focus leaving or an outside press closes.
  function dropdown(btn, panel, { onOpen, onClose } = {}) {
    const li = btn.parentElement;
    let open = false, tIn, tOut;
    const items = () => [...panel.querySelectorAll("a")];
    const set = (v, { focusFirst = false, returnFocus = false } = {}) => {
      if (v === open) { if (v && focusFirst) items()[0]?.focus(); return; }
      open = v;
      btn.setAttribute("aria-expanded", String(v));
      li.classList.toggle("is-open", v);
      if (v) { panel.hidden = false; requestAnimationFrame(() => panel.classList.add("is-in")); onOpen?.(); if (focusFirst) items()[0]?.focus(); }
      else {
        panel.classList.remove("is-in"); onClose?.();
        setTimeout(() => { if (!open) panel.hidden = true; }, rm() ? 0 : 220);
        if (returnFocus) btn.focus();
      }
    };
    btn.addEventListener("click", () => set(!open));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); set(true, { focusFirst: true }); } });
    panel.addEventListener("keydown", (e) => {
      const list = items(), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open && !e.isComposing) { e.preventDefault(); set(false, { returnFocus: li.contains(document.activeElement) }); } });
    document.addEventListener("pointerdown", (e) => { if (open && !li.contains(e.target)) set(false); });
    li.addEventListener("focusout", (e) => { if (open && !li.contains(e.relatedTarget)) set(false); });
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    li.addEventListener("pointerenter", (e) => { if (e.pointerType !== "mouse" || !fine.matches) return; clearTimeout(tOut); tIn = setTimeout(() => set(true), 90); });
    li.addEventListener("pointerleave", (e) => { if (e.pointerType !== "mouse") return; clearTimeout(tIn); tOut = setTimeout(() => set(false), 240); });
    return { isOpen: () => open, set };
  }

  // Full-screen menu on <dialog>: showModal gives the inert page and Escape; we animate open and close.
  function menu(dialog, opener, { openMs = 520, closeMs = 380 } = {}) {
    let busy = false;
    const lock = (v) => document.documentElement.style.setProperty("overflow", v ? "hidden" : "");
    async function openIt() {
      if (dialog.open || busy) return;
      busy = true;
      opener.setAttribute("aria-expanded", "true");
      dialog.showModal(); lock(true);
      dialog.classList.remove("is-out");
      requestAnimationFrame(() => requestAnimationFrame(() => dialog.classList.add("is-in")));
      await wait(openMs); busy = false;
    }
    async function closeIt() {
      if (!dialog.open || busy) return;
      busy = true;
      dialog.classList.remove("is-in"); dialog.classList.add("is-out");
      await wait(closeMs);
      dialog.close(); dialog.classList.remove("is-out"); lock(false);
      opener.setAttribute("aria-expanded", "false");
      opener.focus({ preventScroll: true });
      busy = false;
    }
    opener.addEventListener("click", openIt);
    dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeIt(); });
    dialog.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeIt));
    // any link inside closes the menu (lab: links are anchors on this page)
    dialog.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", closeIt));
    matchMedia("(min-width: 961px)").addEventListener("change", (m) => { if (m.matches && dialog.open) { dialog.close(); lock(false); dialog.classList.remove("is-in"); opener.setAttribute("aria-expanded", "false"); } });
    return { openIt, closeIt };
  }

  // Copy email: honest states. Copied only after the clipboard says yes; if it fails, select the text and say so.
  function copyEmail(btn) {
    const label = btn.querySelector("[data-label]");
    const status = btn.parentElement.querySelector("[data-status]");
    const textEl = btn.parentElement.querySelector("[data-email]");
    const email = btn.dataset.copy, rest = label.textContent;
    let t;
    const roll = () => { if (!rm()) label.animate([{ transform: "translateY(60%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 330, easing: "cubic-bezier(.16,1,.3,1)" }); };
    btn.addEventListener("click", async () => {
      clearTimeout(t);
      try {
        await navigator.clipboard.writeText(email);
        btn.dataset.state = "copied"; label.textContent = "Copied";
        status.textContent = "Email address copied"; roll();
      } catch {
        btn.dataset.state = "failed"; label.textContent = "Select it";
        status.textContent = "Could not copy. The address is selected: press Ctrl+C or Cmd+C"; roll();
        if (textEl) { const r = document.createRange(); r.selectNodeContents(textEl); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      }
      t = setTimeout(() => { btn.dataset.state = ""; label.textContent = rest; status.textContent = ""; roll(); }, 2600);
    });
  }

  // Once-on-view entrance (15% in view).
  function onView(el, fn, threshold = 0.15) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(); io.disconnect(); } }), { threshold });
    io.observe(el);
  }

  return { rm, wait, tapStates, hideOnScroll, dropdown, menu, copyEmail, onView };
})();
