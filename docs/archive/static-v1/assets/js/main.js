/* KUNAL NAMDAS // site runtime: intro, background, motion. No dependencies. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const body = document.body;

  /* ---------------- Boot intro (once per session) ---------------- */
  const boot = $("#boot");
  const ready = () => {
    body.classList.add("is-ready");
    body.classList.remove("is-locked");
    startTyping();
  };

  function runBoot() {
    if (!boot) return ready();
    let seen = false;
    try { seen = sessionStorage.getItem("kn-boot") === "1"; } catch (e) {}
    if (seen || reduced) { boot.remove(); return ready(); }

    body.classList.add("is-locked");
    const log = $(".boot-log", boot);
    const bar = $(".boot-bar i", boot);
    const granted = $(".boot-granted", boot);
    const lines = [
      ["> init kn-offsec-shell v4.2", ""],
      ["> establishing encrypted channel ......... ", "ok", "[OK]"],
      ["> loading payloads: prompt_injection, rag_poison, tool_abuse ", "ok", "[OK]"],
      ["> mapping attack surface: llm · agents · mcp · api · cloud ", "ok", "[OK]"],
      ["> probing system prompt boundaries ...... ", "warn", "[BYPASSED]"],
      ["> escalating agent privileges ........... ", "hit", "[ROOT]"],
      ["> scope: authorized · ethics: enforced · ", "ok", "[OK]"],
    ];
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem("kn-boot", "1"); } catch (e) {}
      boot.classList.add("is-done");
      setTimeout(() => boot.remove(), 800);
      ready();
    };
    $(".boot-skip", boot).addEventListener("click", finish);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); }, { once: true });

    let i = 0;
    const step = () => {
      if (done) return;
      if (i < lines.length) {
        const [txt, cls, tag] = lines[i];
        const row = document.createElement("div");
        row.textContent = txt;
        if (tag) { const s = document.createElement("span"); s.className = cls; s.textContent = tag; row.appendChild(s); }
        log.appendChild(row);
        i++;
        bar.style.width = `${(i / lines.length) * 100}%`;
        setTimeout(step, 230 + Math.random() * 160);
      } else {
        granted.classList.add("show");
        setTimeout(finish, 1100);
      }
    };
    setTimeout(step, 250);
  }

  /* ---------------- Background canvas: red packet rain + neural net ---------------- */
  function initCanvas() {
    const c = $("#bg-canvas");
    if (!c || reduced) return;
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const glyphs = "01アイウエオカキクケコ<>/{}[]#$%&*+=?ΣΛΨ";
    let W, H, cols, drops, nodes;
    const mouse = { x: -9999, y: -9999 };
    const mobile = window.innerWidth < 760;
    const FS = 15;

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      c.style.width = W + "px"; c.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(W / (FS * 1.6));
      drops = Array.from({ length: cols }, () => ({ y: Math.random() * -H, v: 0.6 + Math.random() * 1.6, on: Math.random() < 0.38 }));
      const n = mobile ? 26 : Math.min(70, Math.floor((W * H) / 22000));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

    let running = true;
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(frame); });

    function frame() {
      if (!running) return;
      ctx.fillStyle = "rgba(5,5,5,0.16)";
      ctx.fillRect(0, 0, W, H);

      // packet rain
      ctx.font = `${FS}px "JetBrains Mono", monospace`;
      for (let i = 0; i < cols; i++) {
        const d = drops[i];
        if (!d.on) continue;
        const x = i * FS * 1.6;
        const ch = glyphs[(Math.random() * glyphs.length) | 0];
        ctx.fillStyle = Math.random() < 0.04 ? "rgba(255,255,255,0.85)" : "rgba(255,31,45,0.55)";
        ctx.fillText(ch, x, d.y);
        d.y += d.v * FS * 0.5;
        if (d.y > H + 40) { d.y = Math.random() * -200; d.v = 0.6 + Math.random() * 1.6; d.on = Math.random() < 0.42; }
      }

      // neural network (AI motif)
      for (const p of nodes) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, dm = dx * dx + dy * dy;
        if (dm < 160 * 160) { p.x += dx * 0.012; p.y += dy * 0.012; }
      }
      ctx.lineWidth = 1;
      for (let a = 0; a < nodes.length; a++) {
        const A = nodes[a];
        for (let b = a + 1; b < nodes.length; b++) {
          const B = nodes[b];
          const dx = A.x - B.x, dy = A.y - B.y, d2 = dx * dx + dy * dy;
          if (d2 < 150 * 150) {
            ctx.strokeStyle = `rgba(255,40,50,${0.22 * (1 - Math.sqrt(d2) / 150)})`;
            ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(255,70,80,0.75)";
        ctx.beginPath(); ctx.arc(A.x, A.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- Header + mobile nav ---------------- */
  function initNav() {
    const header = $(".site-header");
    const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const toggle = $(".nav-toggle");
    const menu = $(".nav-menu");
    if (!toggle || !menu) return;
    const set = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
      body.classList.toggle("is-locked", open);
    };
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => set(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  /* ---------------- Typing roles ---------------- */
  let typingStarted = false;
  function startTyping() {
    const el = $("[data-typed]");
    if (!el || typingStarted) return;
    typingStarted = true;
    const words = JSON.parse(el.dataset.typed);
    const out = $(".typed-text", el);
    if (reduced) { out.textContent = words[0]; return; }
    let w = 0, ch = 0, del = false;
    const tick = () => {
      const word = words[w];
      out.textContent = word.slice(0, ch);
      if (!del && ch < word.length) { ch++; setTimeout(tick, 42 + Math.random() * 40); }
      else if (!del) { del = true; setTimeout(tick, 1700); }
      else if (ch > 0) { ch--; setTimeout(tick, 18); }
      else { del = false; w = (w + 1) % words.length; setTimeout(tick, 280); }
    };
    tick();
  }

  /* ---------------- Reveal, counters, terminals ---------------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduced) { items.forEach((e) => e.classList.add("is-visible")); $$("[data-count]").forEach(countUp); $$("[data-terminal]").forEach(typeTerminal); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        $$("[data-count]", en.target).forEach(countUp);
        if (en.target.matches("[data-count]")) countUp(en.target);
        $$("[data-terminal]", en.target).forEach(typeTerminal);
        if (en.target.matches("[data-terminal]")) typeTerminal(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
    items.forEach((e) => io.observe(e));
  }

  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseFloat(el.dataset.count);
    const out = $(".n", el) || el;
    if (reduced) { out.textContent = target; return; }
    const dur = 1600, t0 = performance.now();
    const f = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      out.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }

  function typeTerminal(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const src = $("template", el);
    if (!src) return;
    const lines = src.innerHTML.trim().split("\n");
    const out = $(".terminal-body", el);
    out.innerHTML = "";
    if (reduced) { out.innerHTML = lines.join("\n"); return; }
    let i = 0;
    const next = () => {
      if (i >= lines.length) return;
      out.insertAdjacentHTML("beforeend", (i ? "\n" : "") + lines[i]);
      i++;
      setTimeout(next, /class="p"/.test(lines[i - 1]) ? 520 : 170);
    };
    next();
  }

  /* ---------------- Card spotlight + tilt, magnetic buttons, cursor glow ---------------- */
  function initPointerFX() {
    if (!finePointer || reduced) return;
    $$(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rx = ((y / r.height) - 0.5) * -5, ry = ((x / r.width) - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
    $$(".btn").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
    const glow = $(".cursor-glow");
    if (glow) {
      let x = 0, y = 0, tx = 0, ty = 0;
      window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
      const loop = () => { x += (tx - x) * 0.12; y += (ty - y) * 0.12; glow.style.transform = `translate3d(${x}px, ${y}px, 0)`; requestAnimationFrame(loop); };
      loop();
    }
    // portrait parallax
    const portrait = $(".portrait");
    if (portrait) {
      window.addEventListener("pointermove", (e) => {
        const kx = (e.clientX / window.innerWidth - 0.5), ky = (e.clientY / window.innerHeight - 0.5);
        portrait.style.transform = `perspective(1000px) rotateY(${kx * 6}deg) rotateX(${-ky * 6}deg)`;
      }, { passive: true });
    }
  }

  /* ---------------- Footer year ---------------- */
  const yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();

  initNav();
  initCanvas();
  initReveal();
  initPointerFX();
  runBoot();
})();
