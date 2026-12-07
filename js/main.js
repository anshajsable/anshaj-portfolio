(function () {
  "use strict";
  var C = window.SITE_CONFIG;
  if (!C) { console.error("js/config.js is missing"); return; }
  var L = C.links, missing = [];

  function $(id) { return document.getElementById(id); }
  function isPlaceholder(v) { return typeof v === "string" && v.indexOf("YOUR_") !== -1; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function attr(n, k, v) { n.setAttribute(k, v); return n; }
  function link(label, href, ghost) {
    var a = el("a", "btn" + (ghost ? " btn--ghost" : ""), label + " ");
    a.appendChild(el("span", "arr", "\u2197"));
    if (isPlaceholder(href)) { missing.push(label + " -> " + href); a.title = "Set this URL in js/config.js"; }
    a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  }

  function makeWireframe(kind) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    attr(svg, "viewBox", "0 0 36 36"); attr(svg, "fill", "none");
    attr(svg, "stroke", "currentColor"); attr(svg, "stroke-width", "1.2"); attr(svg, "aria-hidden", "true");
    var shapes = {
      orbit: "<circle cx='18' cy='18' r='13' stroke-opacity='.5'/><ellipse cx='18' cy='18' rx='15' ry='6' transform='rotate(-24 18 18)'/><circle cx='18' cy='18' r='2.2' fill='currentColor'/>",
      nodes: "<path d='M8 26L18 9L28 26H8Z' stroke-opacity='.65'/><circle cx='18' cy='9' r='2.2' fill='currentColor'/><circle cx='8' cy='26' r='2' fill='currentColor'/><circle cx='28' cy='26' r='2' fill='currentColor'/>",
      grid: "<rect x='6' y='6' width='24' height='24' stroke-opacity='.45'/><path d='M6 18H30M18 6V30' stroke-opacity='.5'/><rect x='14' y='14' width='8' height='8'/>",
      layers: "<polygon points='18,6 31,13 18,20 5,13'/><polyline points='5,19 18,26 31,19' stroke-opacity='.65'/><polyline points='5,24 18,31 31,24' stroke-opacity='.35'/>"
    };
    svg.innerHTML = shapes[kind] || shapes.orbit;
    return svg;
  }

  /* Card copy lives here; URLs live in config.js */
  var cards = [
    { id: "linkedin", title: "LinkedIn", kicker: "PROFESSIONAL NETWORK", tag: "CONNECT", ghost: ["NET // PROFILE", "01.LINKEDIN", "orbit"], desc: "My background, engineering milestones and the people I build with.", links: [["View profile", L.linkedin]] },
    { id: "github", title: "GitHub", kicker: "CODE & BUILDS", tag: "ACTIVE BUILDER", ghost: ["GIT // SOURCE", "ANSHAJSABLE", "nodes"], desc: "Repositories, experiments and AI builds crafted in the open.", links: [["Open GitHub", L.github]], stats: "github" },
    { id: "leetcode", title: "LeetCode", kicker: "PROBLEM SOLVING", tag: "DSA & ALGORITHMS", ghost: ["DSA // RUNTIME", "O(N LOG N)", "grid"], desc: "Problem solving practice: data structures, algorithms and daily consistency.", links: [["View profile", L.leetcode]] },
    { id: "demos", title: "Live Project Demos", kicker: "SHIPPED WORK", tag: "LIVE DEPLOYMENTS", ghost: ["APP // DEPLOY", "EDGE RUNTIME", "layers"], desc: "Deployed projects you can open right now, each paired with its source code.", projects: C.projects },
    { id: "cp", title: "Competitive Programming", kicker: "SPEED & PRECISION", tag: "CODEFORCES / GFG / CHEF", ghost: ["CP // ARENA", "TIMED SOLVES", "orbit"], desc: "Contest practice and algorithmic speed across the major platforms.", links: [["Codeforces", L.codeforces], ["CodeChef", L.codechef], ["GeeksforGeeks", L.gfg]], ghostAll: true },
    { id: "ml", title: "Kaggle & Hugging Face", kicker: "NOTEBOOKS & MODELS", tag: "DATA SCIENCE & AI", ghost: ["ML // TENSORS", "NOTEBOOKS & WEIGHTS", "layers"], desc: "Notebooks, datasets and models from my machine learning experiments.", links: [["Kaggle", L.kaggle], ["Hugging Face", L.huggingface]], ghostAll: true },
    { id: "social", title: "Build in Public", kicker: "UPDATES & LOGS", tag: "SOCIAL PRESENCE", ghost: ["LOG // STREAM", "SHIP NOTES", "nodes"], desc: "Short notes, visual prototypes and what I am shipping next.", links: [["Instagram", L.instagram], ["X (Twitter)", L.x]], ghostAll: true },
    { id: "email", title: "Direct Contact", kicker: "DIRECT REACH", tag: "EMAIL & OUTREACH", email: true, ghost: ["MSG // DIRECT", "FAST RESPONSE", "grid"], desc: "Open to projects, internships and good engineering conversations." }
  ];

  var root = $("cards"), ghTag = null, ghGhostCode = null, ghGhostSub = null, ghActivity = null;
  var drawerBackdrop = $("drawerBackdrop"), drawerTitle = $("drawerTitle"), drawerKicker = $("drawerKicker");
  var drawerBody = $("drawerBody"), drawerClose = $("drawerClose"), drawerPrevFocus = null;
  var certBackdrop = $("certBackdrop"), certTitle = $("certTitle"), certIssuer = $("certIssuer");
  var certBody = $("certBody"), certClose = $("certClose"), certPrevFocus = null;

  function closeDrawer() {
    if (!drawerBackdrop || drawerBackdrop.hidden) return;
    drawerBackdrop.hidden = true;
    if (drawerPrevFocus && drawerPrevFocus.focus) drawerPrevFocus.focus();
  }
  function closeCert() {
    if (!certBackdrop || certBackdrop.hidden) return;
    certBackdrop.hidden = true;
    if (certPrevFocus && certPrevFocus.focus) certPrevFocus.focus();
  }
  function openCert(cert) {
    if (!certBackdrop || !certBody) return;
    certPrevFocus = document.activeElement;
    certIssuer.textContent = (cert.issuer || "Credential") + (cert.year ? " \u00B7 " + cert.year : "");
    certTitle.textContent = cert.title;
    certBody.innerHTML = "";
    var frame = el("div", "cert-frame");
    frame.appendChild(el("p", null, isPlaceholder(cert.note) ? "Add credential summary & proof asset path in js/config.js (certificates)." : cert.note));
    if (cert.proof && !isPlaceholder(cert.proof)) {
      frame.appendChild(link("Open Proof File", cert.proof, false));
    } else {
      frame.appendChild(el("code", null, "Asset slot: assets/certs/ (configure in js/config.js)"));
    }
    certBody.appendChild(frame);
    certBackdrop.hidden = false;
    if (certClose) certClose.focus();
  }
  if (certClose) certClose.addEventListener("click", closeCert);
  if (certBackdrop) certBackdrop.addEventListener("click", function (e) { if (e.target === certBackdrop) closeCert(); });
  function openDrawer(p) {
    if (!drawerBackdrop || !drawerBody) return;
    drawerPrevFocus = document.activeElement;
    drawerKicker.textContent = "Architecture Preview";
    drawerTitle.textContent = p.name;
    drawerBody.innerHTML = "";
    if (Array.isArray(p.tags) && p.tags.length) {
      var tags = el("div", "drawer-tags");
      p.tags.forEach(function (t) { tags.appendChild(el("span", "status-tag", t)); });
      drawerBody.appendChild(tags);
    }
    var flowSec = el("div", "drawer-section");
    flowSec.appendChild(el("h4", null, "Architecture Flow"));
    var flow = el("div", "drawer-flow");
    var steps = Array.isArray(p.flow) && p.flow.length ? p.flow : [p.arch || "Client UI", "Core Logic", "Edge Deploy"];
    steps.forEach(function (s, idx) {
      if (idx) flow.appendChild(el("span", null, "\u2192"));
      flow.appendChild(el("span", "drawer-node", s));
    });
    flowSec.appendChild(flow); drawerBody.appendChild(flowSec);

    var hlSec = el("div", "drawer-section");
    hlSec.appendChild(el("h4", null, "Deployment & Source"));
    var ul = el("ul", "drawer-list");
    var host = (p.demo || "").replace(/^https?:\/\//, "").split("/")[0];
    var repoPath = (p.repo || "").replace(/^https?:\/\/github\.com\//, "");
    ul.appendChild(el("li", null, "Live Endpoint: " + (host || "Set demo URL in js/config.js")));
    ul.appendChild(el("li", null, "Repository: " + (repoPath || "Set repo URL in js/config.js")));
    if (Array.isArray(p.highlights)) p.highlights.forEach(function (h) { ul.appendChild(el("li", null, h)); });
    hlSec.appendChild(ul); drawerBody.appendChild(hlSec);

    var dActs = el("div", "drawer-actions");
    if (p.demo) dActs.appendChild(link("Live Demo", p.demo, false));
    if (p.repo) dActs.appendChild(link("Source", p.repo, true));
    drawerBody.appendChild(dActs);
    drawerBackdrop.hidden = false;
    if (drawerClose) drawerClose.focus();
  }
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", function (e) { if (e.target === drawerBackdrop) closeDrawer(); });

  cards.forEach(function (c, i) {
    var side = i % 2 === 0 ? "left" : "right";   // items 1,3,5,7 = left | 2,4,6,8 = right
    var art = el("article", "card"); art.id = "card-" + c.id; art.dataset.side = side;

    var main = el("div", "rail-main");
    main.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
    main.appendChild(el("span", "rail-bar"));

    var body = el("div", "rail-body");
    var top = el("div", "card-top");
    top.appendChild(el("span", "kicker", c.kicker));
    var tagEl = el("span", "status-tag", c.tag);
    if (c.stats === "github") ghTag = tagEl;
    top.appendChild(tagEl);
    body.appendChild(top);
    body.appendChild(el("h2", null, c.title));
    var rule = el("div", "rail-rule"); rule.setAttribute("aria-hidden", "true");
    body.appendChild(rule);
    body.appendChild(el("p", "desc", c.desc));

    if (c.stats === "github") {
      if (C.building) {
        var pulse = el("div", "build-pulse");
        pulse.appendChild(document.createElement("i"));
        pulse.appendChild(el("span", "build-label", "Currently Building"));
        pulse.appendChild(document.createTextNode(": "));
        pulse.appendChild(el("b", null, C.building));
        body.appendChild(pulse);
      }
      ghActivity = el("p", "gh-activity"); ghActivity.hidden = true;
      body.appendChild(ghActivity);
    }

    var allPlaceholder = true;
    if (c.projects && Array.isArray(C.projects)) {
      var projRows = [];
      if (Array.isArray(C.stackChips) && C.stackChips.length) {
        var chipBar = el("div", "stack-chips");
        chipBar.setAttribute("role", "group");
        chipBar.setAttribute("aria-label", "Filter projects by architecture");
        C.stackChips.forEach(function (chipLabel, idx) {
          var cb = el("button", "stack-chip", chipLabel);
          cb.type = "button";
          cb.setAttribute("aria-pressed", String(idx === 0));
          cb.addEventListener("click", function () {
            chipBar.querySelectorAll(".stack-chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
            cb.setAttribute("aria-pressed", "true");
            projRows.forEach(function (entry) {
              var show = chipLabel === "All" || (Array.isArray(entry.tags) && entry.tags.indexOf(chipLabel) !== -1);
              entry.el.hidden = !show;
            });
          });
          chipBar.appendChild(cb);
        });
        body.appendChild(chipBar);
      }
      var wrap = el("div", "proj-wrap");
      C.projects.forEach(function (p) {
        var row = el("div", "proj");
        var head = el("div", "proj-head");
        head.appendChild(el("strong", null, p.name));
        if (Array.isArray(p.tags) && p.tags.length) {
          var tags = el("div", "proj-tags");
          p.tags.forEach(function (t) { tags.appendChild(el("span", "proj-tag", t)); });
          head.appendChild(tags);
        }
        row.appendChild(head);
        var pipeSteps = Array.isArray(p.flow) && p.flow.length ? p.flow : ["Input / Data", "Retrieval & Logic", "Model / API", "Interactive Output"];
        var pipe = el("p", "proj-pipe");
        pipe.appendChild(el("b", null, "Pipeline: "));
        pipe.appendChild(document.createTextNode(pipeSteps.join(" \u2192 ")));
        row.appendChild(pipe);
        var acts = el("div", "actions");
        if (p.demo) acts.appendChild(link("Live Demo", p.demo, false));
        if (p.repo) acts.appendChild(link("Source", p.repo, true));
        var previewBtn = el("button", "proj-arch-btn", "Details / Architecture");
        previewBtn.type = "button";
        previewBtn.addEventListener("click", function () { openDrawer(p); });
        acts.appendChild(previewBtn);
        row.appendChild(acts);
        wrap.appendChild(row);
        projRows.push({ el: row, tags: p.tags || [] });
        if (!isPlaceholder(p.demo) && !isPlaceholder(p.repo)) allPlaceholder = false;
      });
      body.appendChild(wrap);
    } else if (c.email) {
      var mail = C.email;
      body.appendChild(el("p", "email-row", mail));
      var acts2 = el("div", "actions");
      var copy = el("button", "btn", "Copy Email"); copy.type = "button";
      attr(copy, "aria-live", "polite");
      var copyTimer = null;
      copy.addEventListener("click", function () {
        copyText(mail, function (ok) {
          if (!ok) return;
          if (copyTimer) clearTimeout(copyTimer);
          copy.textContent = "Copied! \u2713"; copy.classList.add("is-copied");
          copyTimer = setTimeout(function () {
            copy.textContent = "Copy Email"; copy.classList.remove("is-copied"); copyTimer = null;
          }, 2000);
        });
      });
      var send = el("a", "btn btn--ghost", "Send Email "); send.href = "mailto:" + mail;
      send.appendChild(el("span", "arr", "\u2197"));
      var inqBtn = el("button", "proj-arch-btn", "Quick Inquiry"); inqBtn.type = "button";
      attr(inqBtn, "aria-expanded", "false"); attr(inqBtn, "aria-controls", "inquiryForm");
      acts2.appendChild(copy); acts2.appendChild(send); acts2.appendChild(inqBtn); body.appendChild(acts2);

      var form = el("form", "inquiry-box"); form.id = "inquiryForm"; form.hidden = true;
      var grid = el("div", "inquiry-grid");
      var fName = el("input", "inquiry-input"); fName.type = "text"; fName.required = true; fName.placeholder = "Your Name"; attr(fName, "aria-label", "Your Name");
      var fMail = el("input", "inquiry-input"); fMail.type = "email"; fMail.required = true; fMail.placeholder = "Your Email"; attr(fMail, "aria-label", "Your Email");
      var fTopic = el("select", "inquiry-input inquiry-full"); attr(fTopic, "aria-label", "Inquiry Topic");
      ["Internship", "Collaboration", "Project", "General"].forEach(function (opt) { fTopic.appendChild(el("option", null, opt)); });
      var fMsg = el("textarea", "inquiry-input inquiry-full"); fMsg.rows = 3; fMsg.required = true; fMsg.placeholder = "Brief note or collaboration idea..."; attr(fMsg, "aria-label", "Message");
      grid.appendChild(fName); grid.appendChild(fMail); grid.appendChild(fTopic); grid.appendChild(fMsg);
      form.appendChild(grid);
      var fFoot = el("div", "inquiry-foot");
      var fSubmit = el("button", "btn", "Send Inquiry "); fSubmit.type = "submit"; fSubmit.appendChild(el("span", "arr", "\u2197"));
      var fStat = el("span", "inquiry-status"); attr(fStat, "aria-live", "polite");
      fFoot.appendChild(fSubmit); fFoot.appendChild(fStat); form.appendChild(fFoot);
      inqBtn.addEventListener("click", function () {
        var open = inqBtn.getAttribute("aria-expanded") === "true";
        attr(inqBtn, "aria-expanded", String(!open));
        form.hidden = open;
        if (!open) fName.focus();
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var sub = "[" + fTopic.value + "] Portfolio Inquiry from " + fName.value.trim();
        var bodyTxt = "From: " + fName.value.trim() + " (" + fMail.value.trim() + ")\nTopic: " + fTopic.value + "\n\n" + fMsg.value.trim();
        location.href = "mailto:" + mail + "?subject=" + encodeURIComponent(sub) + "&body=" + encodeURIComponent(bodyTxt);
        fStat.textContent = "Mail draft opened for " + mail + " \u2713";
      });
      body.appendChild(form);
      if (isPlaceholder(mail)) { missing.push("email -> " + mail); } else { allPlaceholder = false; }
    } else {
      var acts3 = el("div", "actions");
      c.links.forEach(function (l) { acts3.appendChild(link(l[0], l[1], c.ghostAll)); if (!isPlaceholder(l[1])) allPlaceholder = false; });
      body.appendChild(acts3);
      if (c.id === "linkedin" && Array.isArray(C.certificates) && C.certificates.length) {
        var certRow = el("div", "cert-row");
        C.certificates.forEach(function (cert) {
          var cb = el("button", "cert-btn", cert.title + " \u2197"); cb.type = "button";
          cb.addEventListener("click", function () { openCert(cert); });
          certRow.appendChild(cb);
        });
        body.appendChild(certRow);
      }
    }

    main.appendChild(body);
    art.appendChild(main);

    if (c.ghost) {
      var ghost = el("div", "rail-ghost"); ghost.setAttribute("aria-hidden", "true");
      ghost.appendChild(makeWireframe(c.ghost[2]));
      var gMeta = el("div", "rail-ghost-meta");
      var gc = el("span", "rail-ghost-code", c.ghost[0]);
      var gs = el("span", "rail-ghost-sub", c.ghost[1]);
      if (c.stats === "github") { ghGhostCode = gc; ghGhostSub = gs; }
      gMeta.appendChild(gc); gMeta.appendChild(gs);
      ghost.appendChild(gMeta);
      art.appendChild(ghost);
    }

    if (allPlaceholder) art.classList.add("is-placeholder");
    root.appendChild(art);
  });

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else { fallback(); }
    function fallback() {
      var t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", "");
      t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.focus(); t.select(); t.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { }
      document.body.removeChild(t); done(ok);
    }
  }

  /* Entrance animation: IntersectionObserver adds .is-in (CSS does the rotate + travel) */
  var cardEls = document.querySelectorAll(".card");
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cardObserver = null;
  function revealCard(c) { c.classList.add("is-in"); if (cardObserver) cardObserver.unobserve(c); }
  if (!reducedMotion && "IntersectionObserver" in window) {
    cardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) revealCard(e.target); });
    }, { threshold: 0.06, rootMargin: "0px 0px -2% 0px" });
    cardEls.forEach(function (c) { cardObserver.observe(c); });
  } else { cardEls.forEach(revealCard); }

  var heroNameEl = $("heroName");
  heroNameEl.textContent = C.name;
  $("tagline").textContent = C.tagline;
  $("subline").textContent = C.subline;
  $("footerText").textContent = "\u00A9 " + new Date().getFullYear() + " " + C.name;
  function fit() {
    heroNameEl.style.fontSize = "";
    var maxWidth = heroNameEl.parentElement.clientWidth, size = parseFloat(getComputedStyle(heroNameEl).fontSize);
    while (heroNameEl.getBoundingClientRect().width > maxWidth && size > 12) { size -= 0.5; heroNameEl.style.fontSize = size + "px"; }
  }
  fit();
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(heroNameEl.parentElement);
  else addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  var bgCanvas = $("bgCanvas"), frameCtrl = null;
  if (bgCanvas && C.frames && C.frames.desktopCount > 0) {
    (function initFrames(fc) {
      var isMobile = window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
      var dir = isMobile && fc.mobileDir ? fc.mobileDir : fc.desktopDir;
      var total = isMobile && fc.mobileCount ? fc.mobileCount : fc.desktopCount;
      var ext = fc.ext || "webp";
      var ctx = bgCanvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      var images = new Array(total), loaded = new Array(total), queued = new Array(total);
      var targetProg = 0, currentProg = 0, lastDrawn = -1, rafId = 0, lastTick = 0;

      function frameUrl(idx) {
        return dir + "/f_" + String(idx + 1).padStart(4, "0") + "." + ext;
      }

      function sizeCanvas() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = Math.max(1, Math.round(window.innerWidth * dpr));
        var h = Math.max(1, Math.round(window.innerHeight * dpr));
        if (bgCanvas.width !== w || bgCanvas.height !== h) {
          bgCanvas.width = w; bgCanvas.height = h; lastDrawn = -1;
        }
      }

      function nearestLoaded(idx) {
        if (loaded[idx]) return idx;
        for (var offset = 1; offset < total; offset++) {
          if (idx - offset >= 0 && loaded[idx - offset]) return idx - offset;
          if (idx + offset < total && loaded[idx + offset]) return idx + offset;
        }
        return -1;
      }

      function drawIndex(idx) {
        var useIdx = nearestLoaded(idx);
        if (useIdx < 0) return;
        if (useIdx === lastDrawn) return;
        var img = images[useIdx];
        if (!img || !img.naturalWidth) return;
        var cw = bgCanvas.width, ch = bgCanvas.height;
        var iw = img.naturalWidth, ih = img.naturalHeight;
        var scale = Math.max(cw / iw, ch / ih);
        var dw = iw * scale, dh = ih * scale;
        var dx = (cw - dw) * 0.5, dy = (ch - dh) * 0.5;
        ctx.drawImage(img, dx, dy, dw, dh);
        lastDrawn = useIdx;
      }

      function loadOne(idx, done) {
        if (queued[idx]) { if (done) done(); return; }
        queued[idx] = true;
        var img = new Image();
        img.decoding = "async";
        img.onload = function () {
          images[idx] = img; loaded[idx] = true;
          if (idx === 0) {
            document.documentElement.classList.add("has-frames");
            bgCanvas.classList.add("on");
          }
          var wanted = Math.round(currentProg * (total - 1));
          if (lastDrawn < 0 || Math.abs(idx - wanted) <= 2) {
            lastDrawn = -1;
            drawIndex(wanted);
          }
          if (done) done();
        };
        img.onerror = function () { if (done) done(); };
        img.src = frameUrl(idx);
      }

      sizeCanvas();
      window.addEventListener("resize", function () {
        sizeCanvas();
        drawIndex(Math.round(currentProg * (total - 1)));
      });

      /* Reduced motion: static first frame only */
      if (reducedMotion) { loadOne(0); return; }

      /* Preload frame 0 + first N frames, then stream the rest progressively */
      var firstBatch = Math.min(fc.preloadFirst || 24, total);
      var queue = [];
      for (var i = 0; i < total; i++) queue.push(i);

      var cursor = 0, active = 0, maxConn = isMobile ? 3 : 4;
      function pump() {
        while (active < maxConn && cursor < queue.length) {
          var nextIdx = queue[cursor++];
          if (queued[nextIdx]) continue;
          active++;
          loadOne(nextIdx, function () { active--; pump(); });
        }
      }
      loadOne(0, function () { pump(); });
      setTimeout(pump, 50);

      function tickFrames(now) {
        rafId = 0;
        var dt = lastTick ? Math.min(48, Math.max(8, now - lastTick)) : 16.667;
        lastTick = now;
        var diff = targetProg - currentProg;
        if (Math.abs(diff) < 0.0004) {
          currentProg = targetProg;
          lastTick = 0;
        } else {
          var alpha = 1 - Math.pow(1 - 0.075, dt / 16.667);
          currentProg += diff * alpha;
          rafId = requestAnimationFrame(tickFrames);
        }
        var targetIdx = Math.round(currentProg * (total - 1));
        if (!loaded[targetIdx] && !queued[targetIdx]) loadOne(targetIdx);
        drawIndex(targetIdx);
      }

      frameCtrl = {
        setProgress: function (p) {
          targetProg = Math.max(0, Math.min(1, p));
          if (targetProg > 0 && cursor < firstBatch) pump();
          if (!rafId) { lastTick = 0; rafId = requestAnimationFrame(tickFrames); }
        }
      };
    })(C.frames);
  }

  var chapterRail = $("chapterRail"), chapterBtns = [];
  if (chapterRail) {
    cards.forEach(function (c, i) {
      var btn = el("button", "chapter-btn", String(i + 1).padStart(2, "0"));
      btn.type = "button"; attr(btn, "aria-label", "Jump to " + c.title);
      btn.addEventListener("click", function () {
        var t = $("card-" + c.id);
        if (t) t.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      });
      chapterRail.appendChild(btn); chapterBtns.push(btn);
    });
  }

  var bar = $("progress"), tick = false;
  function onScroll() {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      var doc = document.documentElement, h = doc.scrollHeight - innerHeight;
      var progress = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
      bar.style.transform = "scaleX(" + progress + ")";
      if (frameCtrl) frameCtrl.setProgress(progress);
      var vh = innerHeight || 800, activeIdx = -1, bestDist = Infinity;
      cardEls.forEach(function (card, idx) {
        var rect = card.getBoundingClientRect();
        var dist = Math.abs((rect.top + rect.height * 0.5) - vh * 0.5);
        if (rect.top < vh * 0.78 && rect.bottom > vh * 0.22 && dist < bestDist) { bestDist = dist; activeIdx = idx; }
        if (!reducedMotion && innerWidth >= 768) {
          var g = card.querySelector(".rail-ghost");
          if (g && rect.bottom > -80 && rect.top < vh + 80) {
            g.style.transform = "translate3d(0," + ((((rect.top + rect.height * 0.5) / vh) - 0.5) * -28).toFixed(1) + "px,0)";
          }
        }
      });
      chapterBtns.forEach(function (b, idx) {
        var active = idx === activeIdx;
        b.classList.toggle("is-active", active);
        if (active) attr(b, "aria-current", "location"); else b.removeAttribute("aria-current");
      });
      if (cardObserver && h > 0 && scrollY >= h - 40) cardEls.forEach(function (c) { if (!c.classList.contains("is-in")) revealCard(c); });
      tick = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if (!reducedMotion && window.matchMedia && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".btn:not(.btn--ghost)").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = "translate3d(" + (((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(1) + "px," + ((((e.clientY - r.top) / r.height - 0.5) * 8) - 2).toFixed(1) + "px,0)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  var cmdBackdrop = $("cmdBackdrop"), cmdTrigger = $("cmdTrigger"), cmdInput = $("cmdInput"), cmdList = $("cmdList"), cmdClose = $("cmdClose");
  if (cmdBackdrop && cmdInput && cmdList) {
    var cmdActions = cards.map(function (c, i) {
      return {
        label: String(i + 1).padStart(2, "0") + " \u2014 " + c.title, tag: "Section",
        run: function () { var t = $("card-" + c.id); if (t) t.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" }); }
      };
    }).concat([
      { label: "Copy Email (" + C.email + ")", tag: "Clipboard", run: function () { copyText(C.email, function () {}); var b = document.querySelector("#card-email .btn"); if (b) b.click(); } },
      { label: "Open LinkedIn \u2197", tag: "External", run: function () { open(L.linkedin, "_blank", "noopener,noreferrer"); } },
      { label: "Open GitHub \u2197", tag: "External", run: function () { open(L.github, "_blank", "noopener,noreferrer"); } },
      { label: "Open Instagram \u2197", tag: "External", run: function () { open(L.instagram, "_blank", "noopener,noreferrer"); } }
    ]);
    var filteredCmds = cmdActions.slice(), selectedCmd = 0, prevFocus = null;
    function renderCmds() {
      cmdList.innerHTML = "";
      if (!filteredCmds.length) { cmdList.appendChild(el("li", "cmd-empty", "No matching commands.")); return; }
      if (selectedCmd >= filteredCmds.length) selectedCmd = 0;
      filteredCmds.forEach(function (item, idx) {
        var li = document.createElement("li");
        var b = el("button", "cmd-item" + (idx === selectedCmd ? " is-selected" : ""));
        b.type = "button"; attr(b, "role", "option"); attr(b, "aria-selected", String(idx === selectedCmd));
        b.appendChild(el("span", null, item.label)); b.appendChild(el("span", "cmd-item-tag", item.tag));
        b.addEventListener("click", function () { closeCmd(); item.run(); });
        li.appendChild(b); cmdList.appendChild(li);
      });
    }
    function openCmd() {
      prevFocus = document.activeElement; cmdBackdrop.hidden = false;
      if (cmdTrigger) attr(cmdTrigger, "aria-expanded", "true");
      cmdInput.value = ""; filteredCmds = cmdActions.slice(); selectedCmd = 0; renderCmds(); cmdInput.focus();
    }
    function closeCmd() {
      cmdBackdrop.hidden = true;
      if (cmdTrigger) attr(cmdTrigger, "aria-expanded", "false");
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    }
    if (cmdTrigger) cmdTrigger.addEventListener("click", openCmd);
    if (cmdClose) cmdClose.addEventListener("click", closeCmd);
    cmdBackdrop.addEventListener("click", function (e) { if (e.target === cmdBackdrop) closeCmd(); });
    cmdInput.addEventListener("input", function () {
      var q = cmdInput.value.trim().toLowerCase();
      filteredCmds = cmdActions.filter(function (i) { return i.label.toLowerCase().indexOf(q) !== -1 || i.tag.toLowerCase().indexOf(q) !== -1; });
      selectedCmd = 0; renderCmds();
    });
    cmdInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" && filteredCmds.length) { e.preventDefault(); selectedCmd = (selectedCmd + 1) % filteredCmds.length; renderCmds(); }
      else if (e.key === "ArrowUp" && filteredCmds.length) { e.preventDefault(); selectedCmd = (selectedCmd - 1 + filteredCmds.length) % filteredCmds.length; renderCmds(); }
      else if (e.key === "Enter" && filteredCmds[selectedCmd]) { e.preventDefault(); var c = filteredCmds[selectedCmd]; closeCmd(); c.run(); }
      else if (e.key === "Escape") { e.preventDefault(); closeCmd(); }
    });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); closeDrawer(); closeCert(); if (cmdBackdrop.hidden) openCmd(); else closeCmd();
      } else if (e.key === "Escape") {
        if (!cmdBackdrop.hidden) { e.preventDefault(); closeCmd(); }
        else if (drawerBackdrop && !drawerBackdrop.hidden) { e.preventDefault(); closeDrawer(); }
        else if (certBackdrop && !certBackdrop.hidden) { e.preventDefault(); closeCert(); }
      }
    });
  }

  if (C.bgVideo && !frameCtrl && !reducedMotion) { var v = $("bgVideo"); v.src = C.bgVideo; v.classList.add("on"); v.play().catch(function () {}); }

  /* Enrich GitHub tag & opposite latest-repo strip only when real non-zero activity exists */
  function loadGithubStats() {
    if (!L.githubUser) return;
    fetch("https://api.github.com/users/" + encodeURIComponent(L.githubUser))
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        if (ghTag && d && typeof d.public_repos === "number" && d.public_repos > 0) {
          ghTag.textContent = d.public_repos + (d.public_repos === 1 ? " Public Repo" : " Public Repos");
        }
      }).catch(function () { });
    fetch("https://api.github.com/users/" + encodeURIComponent(L.githubUser) + "/repos?sort=updated&per_page=1")
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (repos) {
        if (Array.isArray(repos) && repos[0] && repos[0].name) {
          var r = repos[0];
          if (ghGhostCode) ghGhostCode.textContent = "LATEST // " + r.name.toUpperCase();
          if (ghGhostSub) ghGhostSub.textContent = r.language ? r.language.toUpperCase() : "RECENTLY UPDATED";
          if (ghActivity) {
            ghActivity.textContent = "";
            ghActivity.appendChild(el("b", null, "Latest repo: "));
            ghActivity.appendChild(document.createTextNode(r.name + (r.language ? " (" + r.language + ")" : "")));
            ghActivity.hidden = false;
          }
        }
      }).catch(function () { });
  }
  if (ghTag && L.githubUser) {
    var ghCard = document.getElementById("card-github");
    if (ghCard && "IntersectionObserver" in window) {
      var ghIo = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { ghIo.disconnect(); loadGithubStats(); }
      }, { rootMargin: "240px 0px" });
      ghIo.observe(ghCard);
    } else {
      loadGithubStats();
    }
  }

  if (missing.length) console.info("Placeholders still to fill in js/config.js:\n - " + missing.join("\n - "));
})();
