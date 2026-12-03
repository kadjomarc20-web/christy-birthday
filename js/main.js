/* =========================================================
   Site d'anniversaire — logique & animations
   ========================================================= */
(() => {
  const C = window.CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HEART_D = "M50 88 C20 68 6 50 10 32 C14 16 34 10 50 28 C66 10 86 16 90 32 C94 50 80 68 50 88 Z";

  gsap.registerPlugin(ScrollTrigger);

  /* ---------------------------------------------------------
     0. Personnalisation depuis config.js
     --------------------------------------------------------- */
  const herName = C.herName || "mon cœur";
  $$(".her-name").forEach((el) => (el.textContent = herName));
  $(".wax").textContent = herName.charAt(0).toUpperCase();

  // Charge une photo ; si elle n'existe pas → dégradé + "ta photo ici"
  function setPhoto(el, src) {
    if (!src) return el.classList.add("missing");
    const img = new Image();
    img.onload = () => (el.style.backgroundImage = `url("${src}")`);
    img.onerror = () => el.classList.add("missing");
    img.src = src;
  }
  $$(".polaroid").forEach((p) => setPhoto($(".ph", p), (C.heroPhotos || [])[+p.dataset.photoIndex]));

  const track = $("#moments-track");
  (C.moments || []).forEach((m) => {
    const fig = document.createElement("figure");
    fig.className = "moment";
    fig.innerHTML = `<div class="ph"></div><figcaption></figcaption>`;
    $("figcaption", fig).textContent = m.caption || "";
    setPhoto($(".ph", fig), m.src);
    track.appendChild(fig);
  });

  // Musique
  if (C.music) {
    const btn = $("#music-btn"), audio = $("#music");
    audio.src = C.music;
    btn.hidden = false;
    btn.addEventListener("click", () => {
      if (audio.paused) { audio.volume = 0.6; audio.play().catch(() => {}); btn.classList.add("playing"); }
      else { audio.pause(); btn.classList.remove("playing"); }
    });
  }

  /* ---------------------------------------------------------
     1. LOADER — le cœur se dessine, se remplit, rétrécit,
        puis s'ouvre comme une fenêtre et le rideau remonte
     --------------------------------------------------------- */
  const loader = $("#loader");
  const svg = $("#loader-svg");
  const drawPos = $("#draw-pos"), drawScale = $("#draw-scale");
  const holePos = $("#hole-pos"), holeScale = $("#hole-scale");
  const stroke = $("#heart-stroke"), fill = $("#heart-fill");
  const heart = { k: 1, hole: 0 };
  let baseK = 1;

  function layoutLoader() {
    const W = innerWidth, H = innerHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const pos = `translate(${W / 2} ${H * 0.44})`;
    drawPos.setAttribute("transform", pos);
    holePos.setAttribute("transform", pos);
    baseK = (Math.min(W, H) * 0.36) / 84; // le cœur fait ~36% du plus petit côté
  }
  const renderHeart = () => {
    drawScale.setAttribute("transform", `scale(${heart.k * baseK})`);
    holeScale.setAttribute("transform", `scale(${heart.hole * baseK})`);
  };
  layoutLoader();
  renderHeart();
  addEventListener("resize", () => { layoutLoader(); renderHeart(); });

  const pageReady = Promise.all([
    new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r))),
    document.fonts ? document.fonts.ready : Promise.resolve(),
  ]);

  const counter = { p: 0 };
  const countEl = $("#count");
  const loaderTl = gsap.timeline({ delay: 0.3 });
  loaderTl
    .to(counter, {
      p: 100, duration: 3, ease: "power1.inOut",
      onUpdate() {
        countEl.textContent = Math.round(counter.p);
        stroke.style.strokeDashoffset = 1 - counter.p / 100;
      },
    })
    .addPause("+=0", () => pageReady.then(() => loaderTl.resume()))
    .to(fill, { opacity: 1, duration: 0.6, ease: "power2.out" })
    .to(".loader-text", { opacity: 0, y: 10, duration: 0.4 }, "<")
    // petit battement, puis le cœur se réduit un peu
    .to(heart, { k: 1.08, duration: 0.25, ease: "power2.out", onUpdate: renderHeart })
    .to(heart, { k: 0.8, duration: 0.6, ease: "power3.inOut", onUpdate: renderHeart })
    // le cœur devient une fenêtre sur le site…
    .add(() => {
      heart.hole = heart.k;
      renderHeart();
      gsap.set([fill, stroke], { opacity: 0 });
      revealSite();
    })
    // …qui grandit pendant que le rideau remonte doucement
    .to(heart, { hole: 14, duration: 1.8, ease: "power3.in", onUpdate: renderHeart })
    .to(loader, { yPercent: -100, duration: 1.4, ease: "power3.inOut" }, "-=1.1")
    .add(() => {
      loader.remove();
      document.body.classList.remove("is-loading");
      ScrollTrigger.refresh();
    });
  if (reduced) loaderTl.timeScale(2.5);

  /* ---------------------------------------------------------
     2. HÉRO — apparition + petits cœurs + parallaxe
     --------------------------------------------------------- */
  // Découpe les titres en lettres
  $$(".hero-title .split").forEach((el) => {
    el.innerHTML = [...el.textContent].map((c) => `<span class="char">${c === " " ? "&nbsp;" : c}</span>`).join("");
  });
  gsap.set(".hero-title .char", { yPercent: 115, rotate: 6 });
  gsap.set(".hero .reveal-up", { y: 30, opacity: 0 });
  gsap.set(".polaroid", { opacity: 0, scale: 0.7, y: 60 });
  gsap.set(".sticker", { scale: 0 });
  gsap.set("#site", { scale: 1.12, transformOrigin: "50% 30%" });

  function revealSite() {
    gsap.timeline()
      .to("#site", { scale: 1, duration: 2.2, ease: "power3.out", clearProps: "transform" })
      .to(".hero-title .char", { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.035 }, 0.5)
      .to(".polaroid", { opacity: 1, scale: 1, y: 0, duration: 1.3, ease: "back.out(1.4)", stagger: 0.15 }, 0.8)
      .to(".hero .reveal-up", { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12 }, 1.1)
      .to(".sticker", { scale: 1, duration: 0.7, ease: "back.out(3)", stagger: 0.15 }, 1.6);
  }

  // Parallaxe des photos à la souris
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    const pols = $$(".polaroid");
    addEventListener("mousemove", (e) => {
      const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
      pols.forEach((p, i) => gsap.to(p, { x: dx * (14 + i * 10), y: dy * (14 + i * 10), duration: 1.2, ease: "power3.out" }));
    });
  }
  // Les photos s'envolent légèrement au scroll
  gsap.to(".hero-photos", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Pluie de petits cœurs dans le héro
  (function heartsCanvas() {
    const cv = $("#hearts-canvas"), ctx = cv.getContext("2d");
    const path = new Path2D(HEART_D);
    let W, H, dpr, parts = [], running = true;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
    };
    const spawn = (y) => ({
      x: Math.random() * W, y: y ?? H + 30, s: 8 + Math.random() * 22,
      v: 0.25 + Math.random() * 0.6, ph: Math.random() * 6.28, a: 0.15 + Math.random() * 0.35,
      c: Math.random() < 0.75 ? "229,143,168" : "201,163,92",
    });
    resize();
    addEventListener("resize", resize);
    const N = innerWidth < 700 ? 16 : 30;
    for (let i = 0; i < N; i++) parts.push(spawn(Math.random() * H));
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) requestAnimationFrame(tick); }).observe(cv);
    function tick(t) {
      if (!running) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        p.y -= reduced ? 0 : p.v;
        const x = p.x + Math.sin(t / 1400 + p.ph) * 18;
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(Math.sin(t / 1800 + p.ph) * 0.3);
        ctx.scale(p.s / 100, p.s / 100);
        ctx.translate(-50, -50);
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.fill(path);
        ctx.restore();
        if (p.y < -40) parts[i] = spawn();
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------------------------------------------------------
     3. À PROPOS — texte qui s'allume au scroll + cartes
     --------------------------------------------------------- */
  const quote = $("#big-quote");
  quote.innerHTML = quote.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  gsap.to("#big-quote .w", {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: quote, start: "top 80%", end: "bottom 40%", scrub: true },
  });

  $$(".card").forEach((card, i) => {
    gsap.from(card, {
      y: 90, opacity: 0, rotate: i % 2 ? 2 : -2, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 88%" },
    });
  });

  // Galerie horizontale épinglée
  ScrollTrigger.matchMedia({
    "(min-width: 0px)": () => {
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: "#moments", pin: true, scrub: 1, start: "top top",
          end: () => "+=" + dist(), invalidateOnRefresh: true,
        },
      });
    },
  });
  gsap.from(".moments-head > *", { y: 40, opacity: 0, stagger: 0.15, duration: 1, scrollTrigger: { trigger: "#moments", start: "top 75%" } });

  /* ---------------------------------------------------------
     4. RAISONS — un clic, une raison
     --------------------------------------------------------- */
  const reasons = [
    "Parce que ton sourire répare mes mauvaises journées.",
    "Parce que tu me comprends même quand je ne dis rien.",
    "Parce que tu es dure avec moi… mais toujours avec amour.",
    "Parce que tu ris à mes blagues nulles (parfois).",
    "Parce que tu prends soin de tout le monde, et surtout de moi.",
    "Parce que ta voix est mon son préféré.",
    "Parce que tu me rends meilleur, sans même essayer.",
    "Parce qu'avec toi, même ne rien faire devient un beau moment.",
    "Parce que tu es belle. Vraiment. Tout le temps.",
    "Parce que tu crois en moi.",
    "Parce que tu es toi, et que c'est largement suffisant.",
    "Et pour mille autres raisons que je te dirai en vrai. ♥",
  ];
  let ri = 0;
  $("#reason-total").textContent = reasons.length;
  $("#reason-heart").addEventListener("click", (e) => {
    const txt = $("#reason-text");
    gsap.timeline()
      .to(txt, { opacity: 0, y: -10, duration: 0.2 })
      .add(() => { txt.textContent = reasons[ri % reasons.length]; $("#reason-i").textContent = Math.min(ri + 1, reasons.length); ri++; })
      .fromTo(txt, { y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 10);
  });

  // Petite explosion de cœurs
  function burst(x, y, n = 14) {
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "burst-heart";
      h.textContent = Math.random() < 0.8 ? "♥" : "✦";
      h.style.left = x + "px"; h.style.top = y + "px";
      document.body.appendChild(h);
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 140;
      gsap.fromTo(h, { x: 0, y: 0, scale: 0.4, opacity: 1 }, {
        x: Math.cos(a) * d, y: Math.sin(a) * d - 40, scale: 0.6 + Math.random(), opacity: 0, rotate: Math.random() * 90 - 45,
        duration: 1 + Math.random() * 0.6, ease: "power2.out", onComplete: () => h.remove(),
      });
    }
  }

  /* ---------------------------------------------------------
     5. INVITATION — formulaire + le bouton "Non" qui fuit
     --------------------------------------------------------- */
  const form = $("#invite-form");
  form.name.value = herName;
  form.date.value = C.defaultDate || "";
  form.time.value = C.defaultTime || "";

  gsap.from(".invite-card", { y: 100, opacity: 0, rotate: -2, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: ".invite", start: "top 70%" } });

  const noBtn = $("#btn-no"), yesBtn = $("button[type=submit]", form);
  const noTexts = ["Non", "Sûre ?", "Vraiment ?", "Réfléchis encore…", "Tu es certaine ?", "Impossible 😌", "Le bouton refuse"];
  let noCount = 0;
  function flee(e) {
    if (e) e.preventDefault();
    noCount++;
    const card = $(".invite-card").getBoundingClientRect();
    const b = noBtn.getBoundingClientRect();
    const cur = { x: gsap.getProperty(noBtn, "x"), y: gsap.getProperty(noBtn, "y") };
    const baseL = b.left - cur.x, baseT = b.top - cur.y;
    const top = Math.max(card.top, 0) + 20, bottom = Math.min(card.bottom, innerHeight) - 20;
    const tx = card.left + 20 + Math.random() * (card.width - b.width - 40);
    const ty = top + Math.random() * Math.max(0, bottom - top - b.height);
    gsap.to(noBtn, { x: tx - baseL, y: ty - baseT, rotate: Math.random() * 20 - 10, duration: 0.45, ease: "power3.out" });
    noBtn.textContent = noTexts[Math.min(noCount, noTexts.length - 1)];
    gsap.to(yesBtn, { scale: Math.min(1 + noCount * 0.07, 1.5), duration: 0.4, ease: "back.out(3)" });
  }
  noBtn.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && flee());
  noBtn.addEventListener("click", flee);
  noBtn.addEventListener("touchstart", flee, { passive: false });

  let answer = null;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#form-error");
    const data = {
      name: form.name.value.trim(),
      date: form.date.value,
      time: form.time.value,
      place: form.place.value.trim(),
      moods: $$("input[name=mood]:checked", form).map((i) => i.value),
      note: form.note.value.trim(),
    };
    const missing = !data.name ? "ton prénom" : !data.date ? "le jour" : !data.time ? "l'heure" : !data.place ? "où je passe te prendre" : "";
    if (missing) {
      err.textContent = `Il manque ${missing} 🙈`;
      gsap.fromTo(".invite-card", { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      return;
    }
    err.textContent = "";
    answer = data;
    try { localStorage.setItem("rdv-reponse", JSON.stringify(data)); } catch (_) {}
    const r = yesBtn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 18);
    setTimeout(() => openLetter(data), 350);
  });

  /* ---------------------------------------------------------
     6. LA LETTRE MANUSCRITE
     --------------------------------------------------------- */
  const overlay = $("#letter-overlay");
  const letter = $("#letter");
  const body = $("#letter-body");
  const actions = $("#letter-actions");
  let writeTl = null;

  const fmtDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    const s = new Date(y, m - 1, d).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    return s;
  };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const fmtTime = (t) => { const [h, m] = t.split(":"); return `${+h}h${m === "00" ? "" : m}`; };
  const joinFr = (arr) => (arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + " et " + arr[arr.length - 1]);

  // Chaque paragraphe = liste de morceaux ; ** ** = mot mis en valeur
  function letterBlocks(d) {
    const blocks = [
      { cls: "greet", text: `Ma ${d.name} chérie,` },
      { text: "Tu as dit oui. Je crois que je souris bêtement en lisant ces lignes." },
      { text: `Rendez-vous le **${fmtDate(d.date)}**. Je passerai te chercher à **${fmtTime(d.time)}**. Point de rendez-vous : **${d.place}**.` },
      { text: d.moods.length ? `Au programme : **${joinFr(d.moods)}**… et peut-être une ou deux surprises.` : "Au programme : une surprise, rien que pour toi." },
    ];
    if (d.note) blocks.push({ text: `Ton petit mot : « ${d.note} »` });
    blocks.push(
      { text: "Prépare ton plus beau sourire, je m'occupe de tout le reste." },
      { text: "Joyeux anniversaire, mon cœur. Je t'aime." },
      { cls: "sign", text: `— ${C.signature || "Moi"}` }
    );
    return blocks;
  }

  function renderLetter(d) {
    $("#l-today").textContent = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    body.innerHTML = "";
    letterBlocks(d).forEach((b) => {
      const p = document.createElement("p");
      if (b.cls) p.className = b.cls;
      let prevEndsSpace = true;
      b.text.split("**").forEach((chunk, idx) => {
        // colle la ponctuation au mot en gras (pas d'espace s'il n'y en a pas dans le texte)
        if (idx > 0 && chunk && !prevEndsSpace && !/^\s/.test(chunk) && p.lastChild) p.lastChild.remove();
        if (chunk) prevEndsSpace = /\s$/.test(chunk);
        chunk.split(/\s+/).filter(Boolean).forEach((word) => {
          const w = document.createElement("span");
          w.className = "w";
          if (idx % 2) { const s = document.createElement("strong"); s.textContent = word; w.appendChild(s); }
          else w.textContent = word;
          p.appendChild(w);
          p.appendChild(document.createTextNode(" "));
        });
      });
      body.appendChild(p);
    });
  }

  function writeLetter() {
    const words = $$(".w", body);
    const chars = words.reduce((n, w) => n + w.textContent.length, 0);
    const perChar = Math.min(0.045, 11 / chars); // ~11 s max pour tout écrire
    writeTl = gsap.timeline({ onComplete: showActions });
    let t = 0;
    words.forEach((w) => {
      const dur = Math.max(0.08, w.textContent.length * perChar);
      writeTl.to(w, { clipPath: "inset(0 0% 0 0)", duration: dur, ease: "none" }, t);
      t += dur * 0.85;
      if (w.nextSibling === null || w === w.parentNode.lastElementChild) t += 0.25; // pause à la fin d'un paragraphe
    });
  }
  function finishWriting() {
    if (writeTl && writeTl.progress() < 1) writeTl.progress(1);
  }
  function showActions() {
    gsap.to(actions, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
  }
  letter.addEventListener("click", finishWriting); // un tap = tout afficher d'un coup

  function openLetter(d) {
    renderLetter(d);
    resetEnvelope();
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    $(".letter-scroll").scrollTop = 0;
    gsap.set(actions, { opacity: 0, y: 20 });
    gsap.timeline()
      .fromTo(overlay, { clipPath: "circle(0% at 50% 100%)" }, { clipPath: "circle(150% at 50% 100%)", duration: 1.1, ease: "power3.inOut" })
      .fromTo(letter, { y: 80, opacity: 0, rotate: -3 }, { y: 0, opacity: 1, rotate: 0, duration: 1, ease: "power3.out" }, "-=0.4")
      .add(writeLetter, "-=0.2");
  }

  $("#btn-edit").addEventListener("click", () => {
    gsap.to(overlay, {
      opacity: 0, duration: 0.5, onComplete: () => {
        overlay.hidden = true; gsap.set(overlay, { clearProps: "opacity" });
        document.body.classList.remove("no-scroll");
        $("#invitation").scrollIntoView({ behavior: "instant", block: "start" });
      },
    });
  });

  // Téléchargement de la lettre en image
  $("#btn-download").addEventListener("click", async (e) => {
    finishWriting();
    const btn = e.currentTarget;
    if (!window.html2canvas) return window.print();
    btn.textContent = "Préparation…";
    try {
      const canvas = await html2canvas($(".letter-paper"), { scale: 2, backgroundColor: "#fbf3e6" });
      const a = document.createElement("a");
      a.download = `rendez-vous-${(answer?.name || "nous").toLowerCase()}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      btn.textContent = "Lettre téléchargée ✓";
    } catch (err) {
      console.error(err);
      btn.textContent = "Réessayer le téléchargement";
    }
  });

  /* ---------------------------------------------------------
     7. ENVOI — la lettre se plie, entre dans l'enveloppe,
        l'enveloppe se ferme, et paf : envoyé !
     --------------------------------------------------------- */
  const envParts = $$(".env-back, .env-flap, .env-front");
  const seal = $(".env-seal");
  const flap = $(".env-flap");
  const success = $("#success");
  let sending = false;

  function resetEnvelope() {
    sending = false;
    gsap.killTweensOf([letter, ...envParts, seal, success, ".letter-stamp"]);
    gsap.set(letter, { clearProps: "all" });
    letter.classList.remove("folded");
    gsap.set(envParts, { opacity: 0, y: 0, scale: 1 });
    gsap.set(flap, { rotateX: 180, zIndex: 2, transformPerspective: 800 });
    gsap.set(seal, { opacity: 0, scale: 0, y: 0 });
    gsap.set(".letter-stamp", { scale: 0, opacity: 0 });
    gsap.set(success, { opacity: 0, y: 20 });
    success.classList.remove("show");
    $(".letter-scroll").style.overflowY = "";
    $$("#letter-actions button").forEach((b) => (b.disabled = false));
  }

  $("#btn-send").addEventListener("click", () => {
    if (sending) return;
    sending = true;
    finishWriting();
    $$("#letter-actions button").forEach((b) => (b.disabled = true));
    sendAnswer(answer);

    const scroller = $(".letter-scroll");
    scroller.style.overflowY = "hidden";

    // Géométrie : la lettre (taille réelle) et l'enveloppe
    const r0 = letter.getBoundingClientRect();
    gsap.set(envParts, { opacity: 1 });
    const env = $(".env-back").getBoundingClientRect();
    gsap.set(envParts, { opacity: 0, y: 140 });

    const sx = (env.width * 0.86) / r0.width;
    const sy = Math.min(0.34 * sx, (env.height * 0.8) / r0.height);
    const hF = r0.height * sy;
    const dx = env.left + env.width / 2 - (r0.left + r0.width / 2);
    const aboveY = env.top - hF / 2 - 30 - (r0.top + r0.height / 2);
    const insideY = env.top + env.height / 2 + env.height * 0.04 - (r0.top + r0.height / 2);

    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    tl.to(actions, { opacity: 0, y: 20, duration: 0.4 })
      // tampon "accepté"
      .to(".letter-stamp", { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(3)" }, "<")
      // pliage en trois
      .add(() => letter.classList.add("folded"))
      .to(letter, { rotateX: 35, scaleY: 0.66, transformPerspective: 900, duration: 0.5, ease: "power2.in" }, "+=0.3")
      .to(letter, { rotateX: 0, duration: 0.25, ease: "power2.out" })
      .to(letter, { rotateX: -35, scaleY: 0.34, duration: 0.5, ease: "power2.in" })
      .to(letter, { rotateX: 0, duration: 0.25, ease: "power2.out" })
      // l'enveloppe arrive
      .to(envParts, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4")
      // la lettre se place au-dessus de l'ouverture…
      .to(letter, { x: dx, y: aboveY, scaleX: sx, scaleY: sy, duration: 0.9 }, "-=0.3")
      // …et glisse dedans
      .to(letter, { y: insideY, duration: 0.7, ease: "power2.in" })
      // le rabat se ferme
      .set(flap, { zIndex: 5 })
      .to(flap, { rotateX: 0, duration: 0.6, ease: "power2.inOut" })
      .to(seal, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(3)" })
      // petit saut de joie, puis le message
      .to([...envParts, seal, letter], { y: "-=24", duration: 0.25, ease: "power2.out" })
      .to([...envParts, seal, letter], { y: "+=24", duration: 0.5, ease: "bounce.out" })
      .add(() => {
        const s = seal.getBoundingClientRect();
        burst(s.left + s.width / 2, s.top + s.height / 2, 26);
        success.classList.add("show");
        const gap = success.getBoundingClientRect().bottom + 30 - $(".env-back").getBoundingClientRect().top;
        if (gap > 0) gsap.to([...envParts, seal, letter], { y: "+=" + gap, duration: 0.9, ease: "power3.inOut" });
      })
      .to(success, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .to([...envParts, seal, letter], { y: "-=10", duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });

  $("#btn-replay").addEventListener("click", () => {
    resetEnvelope();
    gsap.set(actions, { opacity: 1, y: 0 });
    gsap.from(letter, { y: 60, opacity: 0, duration: 0.8, ease: "power3.out" });
  });

  // Envoi réel de la réponse (Formspree et/ou WhatsApp)
  function summary(d) {
    return [
      `💌 Réponse à ton invitation : OUI !`,
      `📅 ${cap(fmtDate(d.date))}`,
      `🕰️ Tu passes me chercher à ${fmtTime(d.time)}`,
      `📍 ${d.place}`,
      d.moods.length ? `✨ Envies : ${joinFr(d.moods)}` : "",
      d.note ? `📝 « ${d.note} »` : "",
      `— ${d.name}`,
    ].filter(Boolean).join("\n");
  }
  function sendAnswer(d) {
    if (!d) return;
    if (C.formspree) {
      fetch(C.formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, moods: d.moods.join(", "), _subject: "💌 Réponse au rendez-vous d'anniversaire", message: summary(d) }),
      }).catch((e) => console.warn("Formspree :", e));
    }
    const wa = $("#btn-whatsapp");
    if (C.whatsapp) {
      wa.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(summary(d))}`;
      wa.hidden = false;
    }
  }
})();
