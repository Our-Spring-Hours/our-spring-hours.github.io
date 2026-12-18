/* Our Spring Hours site: petals, reveal-on-scroll, counters, cast grid + dialog, screenshot lightbox, nav shadow */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- cast ---------- */
  var CAST = [
    { id: "cody", name: "Cody", ab: "Rally", d: "Instantly merges the two best matching pairs in the jar.", u: "Unlocked from the start", from: "The one who brings everyone together" },
    { id: "uraraka", name: "Uraraka", ab: "Zero Gravity", d: "Everything floats for about 4.5 seconds, drifting together to merge.", u: "Unlocked from the start", from: "Gravity is a suggestion" },
    { id: "joseph", name: "Joseph", ab: "Shake It Up", d: "Jostles every orb to repack the jar and free stuck pairs. Refunds a quarter of the meter.", u: "Unlocked from the start", from: "If it jams, give it a shake" },
    { id: "falcon", name: "Falcon", ab: "Falcon Punch", d: "A flaming fist smashes down, shattering orbs up to Lantern.", u: "Finish Part I and score 2,500", from: "Subtlety is overrated" },
    { id: "cementoss", name: "Cementoss", ab: "Stone Shelf", d: "Raises a stone shelf across the jar for 10 seconds to catch the pile.", u: "Finish Part I and grow a Tomato", from: "Steady. Solid. Reliable." },
    { id: "maki", name: "Maki", ab: "Cleansing Fire", d: "Burns away every orb of the smallest tier, and every stone, in the jar.", u: "Finish Part II and score 6,000", from: "Burn away what's in the way" },
    { id: "light", name: "Light", ab: "Decree", d: "Choose your next piece. Passive: you can see the next four.", u: "Finish Part III and grow a Moon", from: "Everything according to plan" },
    { id: "shigaraki", name: "Shigaraki", ab: "Decay", d: "Tap an orb to crumble it; its neighbors shrink one tier.", u: "Spare Shigaraki in Part II and land a 4-chain", from: "Break it. Then break the pieces" },
    { id: "allforone", name: "All For One", ab: "Absorb", d: "A longer vortex drags every orb to the middle of the jar.", u: "Finish the first bonus story and grow a Cherry Tree", from: "Everything is mine to take" },
    { id: "bigbird", name: "Big Bird", ab: "Count to Five", d: "Your next five drops are all the same tier as the piece in your hand.", u: "Finish Bonus II and score 4,000", from: "Can you count to five with me?" },
    { id: "nagant", name: "Lady Nagant", ab: "Sniper Shot", d: "Tap any orb to take it out cleanly for bonus points. Neighbors stay untouched.", u: "Finish Bonus II and grow a Lantern", from: "One shot. No wasted motion." },
    { id: "mrtim", name: "Mr Tim", ab: "Hostile Takeover", d: "Buys out your smallest orb. Your biggest orb below Cherry Tree grows one tier.", u: "Finish Bonus II and score 8,000", from: "Everything is for sale" },
    { id: "minion", name: "The Hollow", ab: "Echo", d: "Your next two drops each leave an echo: a second orb of the same tier lands beside them.", u: "Get the Friendly Takeover ending and grow a Moon", from: "Quiet. Patient. Not quite gone." },
    { id: "aiboss", name: "CORTEX-9", ab: "Optimal Solution", d: "Solves the jar: every matching pair merges at once, chaining until no pairs are left. The cost: a pile of long-lasting stones drops in. Passive: sees the next four pieces and charges 60% faster.", u: "Hard to unlock: a very late reward", from: "Every outcome, pre-calculated" },
    { id: "una", name: "Una", ab: "Stylus Link", d: "Tap any orb: it flies to its nearest twin and the two merge. Passive: charges 20% faster.", u: "Wii U exclusive - only playable in the Wii U version (everyone can face her online)", from: "Two screens. One big idea." },
    { id: "aqua", name: "Aqua", ab: "Depth Orb", d: "Your next drop is a wildcard 3D orb: it merges with the first orb it touches, whatever the tier. Passive: sees the next two pieces.", u: "3DS exclusive - only playable in the 3DS version (everyone can face her online)", from: "Depth is all in how you look at it" }
  ];
  var grid = $("#castGrid");
  if (grid) {
    CAST.forEach(function (c, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "cc reveal"; b.style.transitionDelay = (i % 7) * 40 + "ms";
      b.innerHTML = '<span class="cc-img"><img loading="lazy" alt="" src="assets/chars/chibi_' + c.id + '.webp"></span><b>' + c.name + '</b><small>' + c.ab + '</small>';
      b.addEventListener("click", function () { openCast(c); });
      grid.appendChild(b);
    });
  }
  var dlg;
  function openCast(c) {
    if (!dlg) { dlg = document.createElement("dialog"); dlg.className = "castdlg"; document.body.appendChild(dlg); dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); }); }
    dlg.innerHTML = '<button class="x" aria-label="Close">&times;</button><div class="cd-art"><img alt="' + c.name + '" src="assets/chars/' + c.id + '.webp"></div><div class="cd-txt"><p class="eyebrow">' + c.from + '</p><h3>' + c.name + '</h3><div class="pw"><span>Power</span><b>' + c.ab + '</b></div><p>' + c.d + '</p><p class="unl"><span>&#128275; Unlock (web)</span> ' + c.u + '</p></div>';
    $(".x", dlg).addEventListener("click", function () { dlg.close(); });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 }) : null;
  $$(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });

  /* ---------- count up ---------- */
  $$("[data-count]").forEach(function (el) {
    var to = +el.getAttribute("data-count"), done = false;
    var run = function () { if (done) return; done = true; var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); };
    if (io) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: 0.6 }); o.observe(el); } else run();
  });

  /* ---------- nav ---------- */
  var nav = $("#nav"); var onScroll = function () { nav.classList.toggle("solid", window.scrollY > 40); }; onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- lightbox ---------- */
  var lb = $("#lb"), lbi = $("img", lb);
  $$(".shot img, .dev img").forEach(function (im) { im.style.cursor = "zoom-in"; im.addEventListener("click", function () { lbi.src = im.src; lbi.alt = im.alt; lb.hidden = false; }); });
  lb.addEventListener("click", function () { lb.hidden = true; }); document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.hidden = true; });

  /* ---------- falling petals in the hero ---------- */
  var cv = $("#petals"); if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cx = cv.getContext("2d"), W = 0, H = 0, P = [], dpr = Math.min(2, window.devicePixelRatio || 1);
  function size() { var r = cv.parentNode.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); window.addEventListener("resize", size);
  for (var i = 0; i < 46; i++) P.push({ x: Math.random() * 1600, y: Math.random() * 900, s: 5 + Math.random() * 9, v: 18 + Math.random() * 34, w: Math.random() * 6, a: Math.random() * 6.28, r: Math.random() * 3 });
  var last = performance.now();
  (function loop(t) {
    var dt = Math.min(0.05, (t - last) / 1000); last = t; cx.clearRect(0, 0, W, H);
    P.forEach(function (p) {
      p.y += p.v * dt; p.x += Math.sin(p.a) * 18 * dt + 10 * dt; p.a += dt * (0.8 + p.r * 0.3); p.w += dt * 1.3;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; } if (p.x > W + 20) p.x = -20;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.w); cx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.a)));
      cx.fillStyle = "rgba(255," + (170 + p.r * 20 | 0) + "," + (200 + p.r * 10 | 0) + ",.8)"; cx.beginPath(); cx.ellipse(0, 0, p.s, p.s * 0.6, 0, 0, 6.2832); cx.fill(); cx.restore();
    });
    requestAnimationFrame(loop);
  })(last);
})();
