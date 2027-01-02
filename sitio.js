{
  const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const UI = {
    en: { ta: "Technical Art", about: "About", skills: "Skills", exp: "Experience", contact: "Contact", toLight: "Switch to light mode", toDark: "Switch to dark mode", language: "Language", menu: "Menu", layout: "Layout", final: "Final", board: "Storyboard", drag: "Compare layout and final", more: "Also worked on", edu: "Education", often: "Frequent use", some: "Occasional use", langs: "Languages", spec: "What I do", copy: "Copy email", copied: "Copied", reel: "Watch the reel", next: "Next", all: "Back to work", see: "See how it was made", open: "Open project", play: "Play", pause: "Pause", seek: "Position in the sequence", big: "Enlarge", small: "Close", prev: "Previous", nextOne: "Next", cv: "Download CV", detail: "See details", hide: "Hide details", seeProject: "See project",
      lay: "Where the camera goes, what the shot shows and how the scene reaches animation", tec: "Scenes ready for animation, engine integration, tools, rigs and effects for real time", others: "Personal rigging projects, and other worlds made at 3dar for Meta Horizon Worlds", own: "Personal project", rights: "Project images belong to their respective owners." },
    es: { ta: "Technical Art", about: "Sobre mí", skills: "Habilidades", exp: "Experiencia", contact: "Contacto", toLight: "Pasar a modo claro", toDark: "Pasar a modo oscuro", language: "Idioma", menu: "Menú", layout: "Layout", final: "Final", board: "Storyboard", drag: "Comparar layout y final", more: "También trabajé en", edu: "Formación", often: "Uso frecuente", some: "Uso ocasional", langs: "Idiomas", spec: "Qué hago", copy: "Copiar correo", copied: "Copiado", reel: "Ver el reel", next: "Siguiente", all: "Volver a los trabajos", see: "Mirá cómo se hizo", open: "Abrir proyecto", play: "Reproducir", pause: "Pausar", seek: "Posición en la secuencia", big: "Agrandar", small: "Cerrar", prev: "Anterior", nextOne: "Siguiente", cv: "Descargar CV", detail: "Ver detalle", hide: "Ocultar detalle", seeProject: "Ver proyecto",
      lay: "Dónde va la cámara, qué muestra el plano y cómo llega la escena a animación", tec: "Escenas listas para animar, integración en el motor, herramientas, rigs y efectos para tiempo real", others: "Proyectos personales de rigging y otros mundos hechos en 3dar para Meta Horizon Worlds", own: "Proyecto personal", rights: "Las imágenes de los proyectos pertenecen a sus respectivos dueños." },
  };
  const LAY = ["nevatars"], TEC = ["video-to-animation", "cute-animal-rescue", "zaku"], OWN = S.more.filter((m) => m.slug).map((m) => m.slug); /* OWN: los de "También trabajé en" con página propia */
  const home4 = (s) => (LAY.includes(s) ? "layout" : TEC.includes(s) ? "technical-art" : "credits");
  const load = (k) => { try { return localStorage.getItem(k); } catch (e) {} }, save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let lang = load("lang") === "es" ? "es" : "en", mode = load("mode") === "light" ? "light" : "dark";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const u = (k) => UI[lang][k], t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
  const esc = (v) => String(t(v) ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const by = (s) => S.projects.find((p) => p.slug === s);
  const out = (l, cls = "btn") => `<a class="${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`;
  const paras = (v) => t(v).map((p) => `<p>${esc(p)}</p>`).join("");
  const cv = () => (S.cv ? `<a class="btn" href="${esc(S.cv)}" download>${u("cv")}</a>` : "");
  const phone = matchMedia("(max-width: 640px)"); /* en el celular la portada usa un recorte más alto: media/<hero>-cel.mp4 */
  const vid = (n) => `<video src="media/${n}.mp4" poster="media/${n}.jpg" muted loop playsinline preload="none"></video>`;
  /* Todo lo que se ve en un proyecto se puede agrandar; los videos en bucle, además, pausar. */
  const btn = (c, k, s) => `<button type="button" class="${c}" title="${u(k)}" aria-label="${u(k)}">${s}</button>`;
  const film = (n) => `<div class="med" data-video="${n}"><video class="film" src="media/${n}.mp4" poster="media/${n}.jpg" controls playsinline preload="none"></video><span class="acts">${btn("zoom", "big", "⛶")}</span></div>`;
  const clip = (n) => `<div class="med" data-video="${n}">${vid(n)}<span class="acts">${btn("pp", "pause", "❚❚")}${btn("zoom", "big", "⛶")}</span></div>`;
  const pic = (n) => `<div class="med" data-image="${n}"><img src="media/${n}.jpg" alt="" loading="lazy"><span class="acts">${btn("zoom", "big", "⛶")}</span></div>`;
  const tools = (ks, cls = "") => `<ul class="tools ${cls}">${ks.map((k) => { const [n, f, m] = S.tools[k]; return `<li><img class="${m || ""}" src="media/icons/${f}" alt="">${n}</li>`; }).join("")}</ul>`;
  const facts = (r, n, cls = "") => `<dl class="facts ${cls}" style="--n:${n}">${r.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`;
  const items = (r) => r.map(([a, b, m]) => `<li>${m ? clip(m) : ""}<h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join("");
  const head = (a, b) => `<div class="head"><h2>${a}</h2>${b ? `<p>${b}</p>` : ""}</div>`;
  const wipeBox = (n, late) => `<div class="cmp" data-src="${n}"><video ${late ? "" : `src="media/${n}.mp4"`} muted loop playsinline preload="metadata"></video><canvas></canvas><input type="range" min="0" max="100" step="0.1" value="50" aria-label="${u("drag")}"><i></i><span class="lab">${u("layout")}</span><span class="lab r">${u("final")}</span></div>`;

  const card = (p) => `<a class="card glass" href="#${p.slug}">${p.coverImage ? `<img src="media/${p.coverImage}.jpg" alt="">` : vid(p.cover)}<div class="txt"><h3>${esc(p.title)}</h3><p>${esc(p.card)}</p>${tools(p.tools, "small")}<span class="see">${u("open")}</span></div></a>`;
  const other = (m) => m.slug ? ((p) => `<a class="card glass" href="#${p.slug}">${vid(p.cover)}<div class="txt"><h3>${esc(p.title)}</h3><span class="role">${u("own")}</span><p>${esc(p.card)}</p>${tools(p.tools, "small")}</div></a>`)(by(m.slug)) : `<${m.url ? `a href="${m.url}" target="_blank" rel="noopener"` : "div"} class="card glass"><img src="media/${m.image}.jpg" alt="" loading="lazy"><div class="txt"><h3>${esc(m.title)}</h3><span class="role">${esc(m.role)}</span><p>${esc(m.text)}</p>${tools(m.tools, "small")}</div></${m.url ? "a" : "div"}>`;
  const parts = (ps, job) => (ps ? `<details><summary class="btn"><span class="a">${u("detail")}</span><span class="b">${u("hide")}</span></summary><ul class="parts">${ps.map((p) => `<li><h3>${esc(p.title)}</h3>${p.role === job ? "" : `<small>${esc(p.role)}</small>`}${p.items ? `<ul>${t(p.items).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${p.slug ? `<a class="back" href="#${p.slug}">${u("seeProject")}</a>` : ""}</li>`).join("")}</ul></details>` : "");
  /* path: los puestos en una empresa; el título es la empresa y cada puesto va en una línea de tiempo. Sin path (estudios), el título es role. */
  const job = (j) => `<article class="job"><div class="when">${esc(j.when)}</div><div><h3>${esc(j.path ? j.where : j.role)}</h3><p class="where">${j.path ? esc(j.meta) : `${esc(j.where)}${j.meta ? `. ${esc(j.meta)}` : ""}`}</p>${j.text ? `<p>${esc(j.text)}</p>` : ""}${j.path ? `<ol class="path">${j.path.map((s) => `<li><h3>${esc(s.role)}</h3>${s.when ? `<small>${esc(s.when)}</small>` : ""}${parts(s.parts, s.role)}</li>`).join("")}</ol>` : parts(j.parts)}</div></article>`;
  const contact = () => `<section class="sec" id="contact"><div class="panel glass reach"><h2>${esc(S.contact.title)}</h2><a class="mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a><div class="go"><button type="button" id="copy">${u("copy")}</button>${S.links.map((l) => out(l)).join("")}${cv()}</div>${facts(S.contact.facts, S.contact.facts.length)}</div></section>`;

  const home = () => `
    <section class="hero" id="top"><h1>${esc(S.name)}</h1><p class="role">${esc(S.role)}</p>${S.intro ? `<p class="intro">${esc(S.intro)}</p>` : ""}
      ${S.reel ? `<div class="go">${out({ label: u("reel"), url: S.reel }, "btn main")}</div>` : ""}<div class="shot">${vid(S.hero + (phone.matches ? "-cel" : ""))}<img class="seal" src="media/${S.heroSeal.image}.png" alt="${esc(S.heroSeal.alt)}"><div class="under"><span>${esc(S.available).split(" · ").map((x) => `<i>${x}</i>`).join(" · ")}</span><div class="cred">${esc(S.heroCredit)}</div></div></div></section>
    <section class="sec" id="layout">${head(u("layout"), u("lay"))}
      ${LAY.map(by).map((p) => `<a class="card feat glass" href="#${p.slug}"><div class="stages" data-src="${p.stages.video}" data-board="${p.stages.board}"><video src="media/${p.stages.video}.mp4" muted loop playsinline preload="metadata"></video><canvas></canvas>${["board", "layout", "final"].map((k) => `<span class="lab">${u(k)}</span>`).join("")}</div>
        <div class="txt"><h3>${esc(p.title)}</h3><p>${esc(p.card)}</p>${p.mine ? `<p>${esc(p.mine)}</p>` : ""}${tools(p.tools, "small")}<span class="see">${u("see")}</span></div></a>`).join("")}</section>
    <section class="sec" id="technical-art">${head(u("ta"), u("tec"))}<div class="cards">${LAY.map(by).filter((p) => p.tech).map((p) => ({ ...p, ...p.tech })).concat(TEC.map(by)).map(card).join("")}</div></section>
    <section class="sec" id="credits">${head(u("more"), u("others"))}<div class="cards four">${S.more.map(other).join("")}</div></section>
    <section class="sec" id="about">${head(u("about"))}<div class="panel glass about"><img src="media/${S.photo}.jpg" alt="${esc(S.name)}"><div>${paras(S.about)}</div></div></section>
    <section class="sec" id="skills">${head(u("skills"))}<div class="two skills"><div class="panel glass"><h3>${u("spec")}</h3><ul class="spec">${S.skills.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul></div>
      <div class="panel glass"><h3>${u("often")}</h3>${tools(S.toolsOften)}<h3>${u("some")}</h3>${tools(S.toolsSometimes)}<h3>${u("langs")}</h3><ul class="lang">${S.languages.map(([a, b]) => `<li>${esc(a)} <span class="soft">${esc(b)}</span></li>`).join("")}</ul></div></div></section>
    <section class="sec" id="experience">${head(u("exp"))}<div class="panel glass">${S.experience.map(job).join("")}</div><h3 class="sub">${u("edu")}</h3><div class="panel glass">${S.education.map(job).join("")}</div></section>${contact()}`;

  const seqBox = (b) => `<div class="blk"><div class="seq glass" data-seq="${b.sequence}">${wipeBox(b.sequence, true)}
    <div class="ctl"><button type="button" class="pp"></button><input class="bar" type="range" min="0" max="${b.end}" step="0.01" value="0" aria-label="${u("seek")}"><b></b><output></output>${btn("fs", "big", "⛶")}</div>
    <div class="strip" aria-label="${u("board")}">${b.boards.map((s, i) => `<button type="button" tabindex="-1" aria-label="${u("board")} ${i + 1}" style="background-image:url(media/${b.sequence}-story.jpg);background-position:${(i % 6) * 20}% ${Math.floor(i / 6) * 25}%"></button>`).join("")}<canvas></canvas><span class="lab">${u("board")}</span></div>
    <div class="low"><p>${esc(b.caption)}</p><p>${esc(b.credit)}</p></div></div></div>`;
  const cap = (b) => (b.caption ? `<figcaption class="cap">${esc(b.caption)}</figcaption>` : "");
  const block = (b) =>
    b.title ? `<div class="sec">${head(esc(b.title), b.note && esc(b.note))}</div>`
    : b.sequence ? seqBox(b)
    : b.roles ? `<div class="blk roles">${b.roles.map(([r, l]) => `<div class="panel glass"><h3 class="who">${esc(r)}</h3><ul class="list">${items(l)}</ul></div>`).join("")}</div>`
    : b.list ? `<div class="blk"><ul class="panel glass list">${items(b.list)}</ul></div>`
    : b.steps ? `<div class="blk"><ol class="panel glass steps">${items(b.steps)}</ol></div>`
    : b.stats ? `<div class="blk"><div class="panel glass stats">${b.stats.map(([n, x]) => `<div><b>${esc(n)}</b><span>${esc(x)}</span></div>`).join("")}</div></div>`
    : b.compare ? `<figure class="blk"><div class="solo">${wipeBox(b.compare)}<span class="acts">${btn("pp", "pause", "❚❚")}${btn("fs", "big", "⛶")}</span></div>${cap(b)}</figure>`
    : b.video ? `<figure class="blk">${film(b.video)}${cap(b)}</figure>`
    : `<figure class="blk"><div class="grid ${b.cols === 4 ? "four" : ""}" style="--n:${b.cols}">${(b.clips || b.images).map(b.clips ? clip : pic).join("")}</div>${cap(b)}</figure>`;
  const project = (p) => {
    const order = [...LAY, ...TEC, ...OWN], n = by(order[(order.indexOf(p.slug) + 1) % order.length]), back = home4(p.slug);
    return `<section class="top"><a class="back" href="#${back}">${u("all")}</a><h1>${esc(p.title)}</h1><p class="line">${esc(p.line)}</p>${tools(p.tools)}${facts(p.facts, 4, "glass")}<div class="lead">${paras(p.text)}</div>${p.link ? out(p.link) : ""}</section>
      ${p.blocks.map(block).join("")}<div class="sec"><div class="panel glass next"><a href="#${back}">${u("all")}</a><a href="#${n.slug}">${u("next")}: ${esc(n.title)}</a></div></div>${contact()}`;
  };

  /* Los videos en bucle corren solo si están en pantalla. data-hold: los pausó la persona. */
  const seen = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
    v.dataset.on = on ? "1" : "";
    if (!v.loop) { if (!on) v.pause(); return; }
    if (on && !still && !v.dataset.hold) v.play().catch(() => {}); else v.pause();
  }), { rootMargin: "100px" });

  /* Un solo video con las etapas apiladas, así van siempre sincronizadas. n: cuántas; layout y final son las dos últimas. */
  function wipe(box, n, extra) {
    const v = $("video", box), c = $("canvas", box), r = $("input", box), img = new Image(); let hot = false; /* ya se vio el video: el póster no vuelve */
    const paint = (cv, row, from, to, part = 1) => {
      const src = v.readyState >= 2 ? v : !hot && img.complete && img.naturalWidth ? img : null, g = cv.getContext("2d");
      const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d);
      if (src === v) hot = true;
      if (!src || !W) return;
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const sw = (src.videoWidth || src.naturalWidth) * part, sh = (src.videoHeight || src.naturalHeight) / n, k = Math.max(W / sw, H / sh), w = W / k, h = H / k;
      if (to > from) g.drawImage(src, (sw - w) / 2 + w * from, row * sh + (sh - h) / 2, w * (to - from), h, W * from, 0, W * (to - from), H);
    };
    const draw = () => { const f = r.value / 100; paint(c, n - 2, 0, f); paint(c, n - 1, f, 1); if (extra) extra(v, paint); };
    img.onload = draw; img.src = `media/${box.dataset.src}.jpg`;
    ["loadeddata", "seeked"].forEach((e) => v.addEventListener(e, draw));
    r.addEventListener("input", () => { box.style.setProperty("--x", r.value + "%"); draw(); });
    const size = new ResizeObserver(draw); size.observe(box);
    const loop = () => { if (!box.isConnected) return size.disconnect(); if (v.dataset.on && !v.paused) draw(); requestAnimationFrame(loop); };
    loop();
  }

  /* Sección Layout: un solo plano partido en storyboard, layout y final. Las divisiones se corren solas y, con el mouse, se abre la etapa que está debajo. */
  function stages(box) {
    const v = $("video", box), c = $("canvas", box), g = c.getContext("2d"), labs = $$(".lab", box), img = new Image(), part = [+box.dataset.board, 1, 1], tilt = .07;
    let pos = [1 / 3, 2 / 3], over = null, t0 = performance.now(), last = t0, hot = false;
    const goal = (now) => {
      const i = over ?? (still ? null : Math.floor(Math.max(0, now - t0) / 2800) % 3), m = phone.matches ? 0 : .17; /* m: lo que queda a la vista de las otras dos; en el celular, nada */
      return i === null ? [1 / 3, 2 / 3] : [[1 - 2 * m, 1 - m], [m, 1 - m], [m, 2 * m]][i];
    };
    const draw = () => {
      const src = v.readyState >= 2 ? v : !hot && img.complete && img.naturalWidth ? img : null, d = Math.min(devicePixelRatio || 1, 2), W = Math.round(c.clientWidth * d), H = Math.round(c.clientHeight * d);
      if (src === v) hot = true;
      if (!src || !W) return;
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      const s = H * tilt * 2, x = [-s, ...pos.map((p) => -s / 2 + p * (W + s)), W + s], sh = (src.videoHeight || src.naturalHeight) / 3;
      for (let k = 0; k < 3; k++) {
        const a = x[k], b = x[k + 1], sw = (src.videoWidth || src.naturalWidth) * part[k], z = Math.max(W / sw, H / sh) * 1.055, w = W / z, h = H / z; /* un poco ampliado: deja afuera el marco del dibujo y los textos de la captura */
        labs[k].style.transform = `translateX(${Math.max(a - s / 2, 0) / d}px)`; labs[k].style.opacity = Math.min(b, W) - Math.max(a, 0) > 125 * d ? 1 : 0;
        if (b - a < 1) continue;
        g.save(); g.beginPath(); g.moveTo(a + s / 2, 0); g.lineTo(b + s / 2, 0); g.lineTo(b - s / 2, H); g.lineTo(a - s / 2, H); g.clip();
        g.drawImage(src, (sw - w) / 2, k * sh + (sh - h) / 2, w, h, 0, 0, W, H); g.restore();
      }
      g.strokeStyle = "#fff"; g.lineWidth = 2 * d; x.slice(1, 3).forEach((q) => { g.beginPath(); g.moveTo(q + s / 2, 0); g.lineTo(q - s / 2, H); g.stroke(); });
    };
    img.onload = draw; img.src = `media/${box.dataset.src}.jpg`; v.addEventListener("loadeddata", draw);
    const size = new ResizeObserver(draw); size.observe(box);
    box.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = box.getBoundingClientRect(), s = r.height * tilt * 2, q = (e.clientX - r.left - s / 2 + s * (e.clientY - r.top) / r.height + s / 2) / (r.width + s); over = Math.max(0, Math.min(2, Math.floor(q * 3))); });
    box.addEventListener("pointerleave", () => { if (over === null) return; t0 = performance.now() - over * 2800; over = null; });
    const loop = (now) => {
      if (!box.isConnected) return size.disconnect();
      const k = still && over === null ? 1 : 1 - Math.exp(-Math.min(now - last, 100) / 190), to = goal(now), move = Math.abs(to[0] - pos[0]) + Math.abs(to[1] - pos[1]) > .0005; last = now;
      if (v.dataset.on && (move || !v.paused)) { pos = pos.map((p, i) => p + (to[i] - p) * k); draw(); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* Botón de pausa de un video en bucle. */
  function pauser(v, pp) {
    const icon = () => { const run = !v.dataset.hold && !still || !v.paused; pp.textContent = run ? "❚❚" : "►"; pp.title = u(run ? "pause" : "play"); pp.setAttribute("aria-label", pp.title); };
    pp.onclick = () => { if (v.paused) { v.dataset.hold = ""; v.play().catch(() => {}); } else { v.dataset.hold = "1"; v.pause(); } };
    ["play", "pause"].forEach((e) => v.addEventListener(e, icon)); icon();
  }
  /* Agranda un visor a pantalla completa. Si el navegador no la permite, ocupa toda la ventana. */
  function grower(el, fs) {
    const full = (on) => {
      if (on === el.classList.contains("full")) return;
      el.classList.toggle("full", on); document.body.classList.toggle("full", on); fs.textContent = on ? "✕" : "⛶"; fs.title = u(on ? "small" : "big"); fs.setAttribute("aria-label", fs.title);
      if (on) el.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
    fs.onclick = () => full(!el.classList.contains("full"));
    el.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) full(false); });
    el.addEventListener("keydown", (e) => { if (e.key === "Escape") full(false); });
  }
  /* Imágenes y videos en grande, con anterior y siguiente dentro del mismo proyecto. */
  const box = document.body.appendChild(document.createElement("dialog"));
  function show(all, i) {
    const m = all[i = (i + all.length) % all.length], n = m.dataset.video, src = $("video", m), old = $("video", box);
    if (old) old.pause();
    box.innerHTML = `${n ? `<video src="media/${n}.mp4" poster="media/${n}.jpg" controls autoplay playsinline ${src.loop ? "loop muted" : ""}></video>` : `<img src="media/${m.dataset.image}.jpg" alt="">`}${all.length > 1 ? btn("prev", "prev", "←") + btn("next1", "nextOne", "→") : ""}${btn("shut", "small", "✕")}`;
    if (n) { src.pause(); if (src.currentTime) $("video", box).currentTime = src.currentTime; }
    const go = (k) => { if (n && src.loop && !src.dataset.hold && src.dataset.on && !still) src.play().catch(() => {}); show(all, i + k); };
    if (all.length > 1) { $(".prev", box).onclick = () => go(-1); $(".next1", box).onclick = () => go(1); }
    $(".shut", box).onclick = () => box.close();
    box.onkeydown = (e) => { if (all.length > 1 && e.target.tagName !== "VIDEO") { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); } };
    box.onclose = () => { box.innerHTML = ""; if (n && src.loop && !src.dataset.hold && src.dataset.on && !still) src.play().catch(() => {}); };
    if (!box.open) box.showModal();
    $(".shut", box).focus({ preventScroll: true });
  }
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

  const blobs = {};
  function sequence(el, b) {
    const box = $(".cmp", el), v = $("video", box), strip = $(".strip", el), bd = $("canvas", strip), tiles = $$("button", strip), bar = $(".bar", el), pp = $(".pp", el), fs = $(".fs", el);
    const clock = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
    let goal = null, drag = false, cur = -1;
    /* Tira de storyboard: el dibujo que está sonando va grande y al centro, los vecinos chicos a los costados. */
    const N = tiles.length, gap = (k, i) => ((k - i + N * 1.5) % N) - N / 2; /* la secuencia va en bucle: el primero sigue al último */
    const center = (i) => {
      if (i === cur) return;
      strip.classList.toggle("jump", cur < 0 || Math.abs(gap(i, cur)) > 3); cur = i;
      tiles.forEach((x, k) => { const d = gap(k, i), a = Math.abs(d); x.classList.toggle("now", !d); x.style.visibility = a > 4 ? "hidden" : ""; x.style.transform = d ? `translate(calc(${Math.sign(d) * (80 + (a - 1) * 60)}% + ${d * 12}px)) scale(.6)` : ""; });
      tiles[i].append(bd);
    };
    wipe(box, 3, (vv, paint) => {
      const s = goal ?? vv.currentTime;
      center(Math.max(0, b.boards.findLastIndex((x) => s >= x - .02)));
      paint(bd, 0, 0, 1, b.board);
      if (!drag) bar.value = s;
      bar.style.setProperty("--p", (s / b.end) * 100 + "%");
      $(".ctl b", el).textContent = b.shots[Math.max(0, b.shots.findLastIndex((x) => s >= x[1] - .02))][0];
      $("output", el).textContent = `${clock(s)} / ${clock(b.end)}`;
    });
    pauser(v, pp); grower(el, fs);
    /* goal: a dónde se pidió saltar, hasta que el video llega. */
    const jump = () => { if (v.readyState && goal !== null) v.currentTime = Math.min(goal, b.end - .05); };
    bar.addEventListener("input", () => { drag = true; goal = +bar.value; bar.style.setProperty("--p", (goal / b.end) * 100 + "%"); if (!v.seeking) jump(); });
    tiles.forEach((x, k) => { x.onclick = () => { goal = b.boards[k] + .05; if (!v.seeking) jump(); }; });
    bar.addEventListener("change", () => { drag = false; jump(); });
    v.addEventListener("seeked", () => { if (goal !== null && Math.abs(v.currentTime - Math.min(goal, b.end - .05)) > .06) jump(); else goal = null; });

    /* Arranca leyendo el archivo. Cuando ya puede correr de corrido, lo baja entero a memoria y sigue desde ahí, así moverse es inmediato. */
    const file = `media/${b.sequence}.mp4`;
    const use = (url) => {
      v.src = url;
      v.addEventListener("loadedmetadata", () => { jump(); if (v.dataset.on && !still && !v.dataset.hold) v.play().catch(() => {}); }, { once: true });
      if (url !== file) v.addEventListener("error", () => { blobs[b.sequence] = file; use(file); }, { once: true });
    };
    const story = new Image(); story.src = `media/${b.sequence}-story.jpg`; /* primero la tira de dibujos, después el video, que pesa mucho más */
    story.decode().catch(() => {}).then(() => { if (el.isConnected) use(blobs[b.sequence] || file); });
    if (!blobs[b.sequence]) v.addEventListener("canplaythrough", () => fetch(file).then((r) => { if (!r.ok) throw r; return r.blob(); }).then((f) => {
      blobs[b.sequence] = URL.createObjectURL(f);
      if (el.isConnected) { goal ??= v.currentTime; use(blobs[b.sequence]); }
    }).catch(() => {}), { once: true });
  }

  /* Menú: marca dónde estás. */
  const mark = (id) => $$("nav a").forEach((a) => a.classList.toggle("on", a.hash === "#" + id));
  /* Mientras se ve el título de la portada, el nombre del menú se esconde y el fondo baja. */
  const spy = () => { const h = $(".hero h1"); document.body.classList.toggle("cover", !!h && h.getBoundingClientRect().bottom > 72); if (view !== "home") return; const s = $$("main > section[id]"), end = innerHeight + scrollY > document.documentElement.scrollHeight - 40; mark((end ? s.at(-1) : s.findLast((x) => x.getBoundingClientRect().top < innerHeight * .4) || s[0]).id); };
  const shut = () => { $("header").classList.remove("open"); $("#open").setAttribute("aria-expanded", "false"); };

  let view = null;
  const paintMode = () => { document.documentElement.dataset.mode = mode; const b = $("#mode"); b.textContent = mode === "dark" ? "☀" : "☾"; b.title = u(mode === "dark" ? "toLight" : "toDark"); b.setAttribute("aria-label", b.title); if (air) air(); };
  function render(force) {
    const id = location.hash.slice(1), p = by(id), key = p ? p.slug : "home", fresh = key !== view || force;
    shut();
    if (fresh) {
      seen.disconnect(); view = key; document.body.classList.remove("full");
      $$("main video").forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); }); /* corta descargas de la vista anterior */
      document.documentElement.lang = lang;
      document.title = p ? `${t(p.title)}, ${S.name}` : S.name;
      $("nav").innerHTML = [["layout", "layout"], ["technical-art", "ta"], ["about", "about"], ["skills", "skills"], ["experience", "exp"], ["contact", "contact"]].map(([h, k]) => `<a href="#${h}">${u(k)}</a>`).join("");
      $("#cv").innerHTML = cv().replace(u("cv"), "CV").replace("<a", `<a title="${u("cv")}" aria-label="${u("cv")}"`);
      $("#lang").setAttribute("aria-label", u("language")); $$("#lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
      $("#open").textContent = u("menu"); paintMode();
      $("main").innerHTML = p ? project(p) : home();
      $("footer").textContent = `© ${S.name}. ${u("rights")}`;
      box.close();
      $$(".solo").forEach((el) => { wipe($(".cmp", el), 2); pauser($("video", el), $(".pp", el)); grower(el, $(".fs", el)); });
      $$(".stages").forEach(stages);
      const all = $$(".med");
      /* los videos de las etapas muestran el mismo momento: el que arranca se acomoda a los que ya están andando */
      let lead; $$(".steps video").forEach((v) => v.addEventListener("playing", () => { if (!lead || lead.paused || !lead.isConnected) lead = v; else if (Math.abs(v.currentTime - lead.currentTime) > .08) v.currentTime = lead.currentTime; }));
      all.forEach((m, i) => { const v = $("video[loop]", m); if (v) pauser(v, $(".pp", m)); $(".zoom", m).onclick = () => show(all, i); const pic = $("img, video[loop]", m); if (pic) pic.onclick = () => show(all, i); });
      $$(".seq").forEach((el) => sequence(el, p.blocks.find((b) => b.sequence === el.dataset.seq)));
      $$("main video").forEach((v) => seen.observe(v));
      $("#copy").onclick = (e) => navigator.clipboard.writeText(S.email).then(() => { e.target.textContent = u("copied"); }).catch(() => {});
      if (p) mark(home4(p.slug));
    }
    if (force) return spy();
    const el = !p && id && id !== "top" && document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: fresh || still ? "instant" : "smooth" }); else scrollTo({ top: 0, behavior: fresh || still ? "instant" : "smooth" });
    spy();
  }

  /* Fondo: un ruido que se deforma a sí mismo y cambia de a poco. Se dibuja en baja resolución y se estira.
     Alrededor del mouse se enfoca y toma color: hand guarda dónde está (x, y), hacia dónde va (tx, ty) y cuánto se nota (f, de 0 a 1). */
  const hand = { x: 0, y: 0, tx: 0, ty: 0, f: 0, on: 0 };
  const air = (() => {
    const c = $("#bg"), gl = c.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return null;
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, make(gl.VERTEX_SHADER, "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }"));
    gl.attachShader(pr, make(gl.FRAGMENT_SHADER, `precision highp float; uniform vec2 r; uniform vec3 m; uniform float t, l;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
      float s(vec2 p){ return n(p) * .68 + n(p * 2.1 + 7.) * .32; }
      void main(){
        vec2 e = (gl_FragCoord.xy - m.xy) / max(r.x, r.y); float g = exp(-dot(e, e) * 42.) * m.z;
        vec2 p = (gl_FragCoord.xy / max(r.x, r.y) - e * g * .22) * 5.6;
        vec2 q = vec2(s(p + t * .5), s(p + 5.2 - t * .4));
        float a = s(p + q * 2.2 + t * .3) + (n(p * 5. + q * 6.) - .5) * .2 * g, b = smoothstep(.3 + .17 * g, .78 - .24 * g, a), w = smoothstep(.5, .85, q.y);
        vec3 d = mix(vec3(.055, .058, .075), vec3(.20, .22, .33), b); d += vec3(.17, .055, .035) * max(w * b, g * (.25 + .75 * b));
        vec3 k = mix(vec3(.80, .825, .86), vec3(.965, .97, .98), b); k -= max(vec3(.0, .05, .06) * w * b, vec3(.01, .13, .15) * g * (.25 + .75 * b));
        gl_FragColor = vec4(mix(d, k, l) + (h(gl_FragCoord.xy * .731) - .5) / 90., 1.);
      }`));
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
    const at = (k) => gl.getUniformLocation(pr, k), R = at("r"), T = at("t"), L = at("l"), M = at("m");
    return (now = performance.now()) => {
      const w = Math.ceil(innerWidth / 2), h = Math.ceil(innerHeight / 2);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(R, w, h); gl.uniform3f(M, hand.x / 2, h - hand.y / 2, hand.f); gl.uniform1f(T, 20 + now / 8000); gl.uniform1f(L, mode === "light" ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  })();
  if (air) { 
    let last = 0;
    const tick = (now) => {
      const dt = now - last;
      if (dt > (hand.on || hand.f > .01 ? 30 : 50)) {
        const k = 1 - Math.exp(-dt / 160); /* sigue al mouse con un poco de retraso */
        last = now; hand.x += (hand.tx - hand.x) * k; hand.y += (hand.ty - hand.y) * k; hand.f += (hand.on - hand.f) * k * .5; air(now);
      }
      requestAnimationFrame(tick);
    };
    if (!still) {
      addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; hand.tx = e.clientX; hand.ty = e.clientY; if (hand.f < .01) { hand.x = hand.tx; hand.y = hand.ty; } hand.on = 1; }, { passive: true });
      document.documentElement.addEventListener("pointerleave", () => { hand.on = 0; });
    }
     if (still) addEventListener("resize", () => air()); else requestAnimationFrame(tick); }

  addEventListener("hashchange", () => render());
  phone.addEventListener("change", () => { if (view === "home") render(true); });
  addEventListener("scroll", spy, { passive: true });
  $("#lang").onclick = (e) => { const l = e.target.dataset.l; if (l && l !== lang) { lang = l; save("lang", lang); render(true); } };
  $("#mode").onclick = () => { mode = mode === "dark" ? "light" : "dark"; save("mode", mode); paintMode(); };
  $("#open").onclick = () => $("#open").setAttribute("aria-expanded", $("header").classList.toggle("open"));
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href") === (location.hash || "#top")) { e.preventDefault(); render(); }
  });
  render();
}
