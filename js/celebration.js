// Celebrations for reaching a new highest tier, from WIN_VALUE upwards.
// Each level keeps every effect of the levels below it and adds one more, so
// a new top tier only needs a new entry at the end of CELEBRATION_EFFECTS.
// Try one from the browser console with: Celebration.start(4294967296)
var CELEBRATION_EFFECTS = [
  { fx: "burst" },    // Attending: confetti bursting out of the board
  { fx: "banner" },   // Professor: banner with the tier name
  { fx: "cannons" },  // Chair: confetti cannons in both bottom corners
  { fx: "glow" },     // Dean: golden glow around the board
  { fx: "fireworks" },// CEO
  { fx: "rays" },     // Surgeon General: rotating light rays
  { fx: "shake" },    // GOD: the board rumbles
  { emoji: "⭐" },    // Bab: things start raining from the sky
  { fx: "rainbow" },  // Junior: rainbow banner
  { fx: "rings" },    // Junior Junior: shockwaves
  { fx: "comets" },   // Junior Jr Jr
  { fx: "aurora" },   // Junior Jr SENIOR: aurora behind it all
  { emoji: "⚽" },    // Mbappe
  { emoji: "🐐" },    // Messi
  { emoji: "💪" },    // Ganbari Tao
  { emoji: "👆" },    // Finger Tao
  { emoji: "👀" },    // Side Eye Tao
  { emoji: "👕" },    // Black Shirt Tao
  { fx: "headshake" },// Shake Head Tao: the board shakes its head
  { emoji: "🙌", fx: "finale" } // 还会换手！: closing barrage of fireworks
];

var Celebration = (function () {
  var COLORS = ["#e0a8b8", "#e0b4a8", "#e0cca8", "#a8e0b4", "#a8dee0",
                "#a8b0e0", "#d8a8e0", "#f2b179", "#f65e3b", "#edc22e"];
  var MAX_PARTICLES = 900;
  var current = null;

  // Shown in the celebrations of tiers with "Tao" in their name
  var taoFace = new Image();
  taoFace.src = "meta/taoface.png";

  function rand(min, max) { return min + Math.random() * (max - min); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  // 1 for WIN_VALUE, 2 for the tier above it, and so on; 0 if below
  function levelOf(value) {
    var level = 0;
    for (var n = WIN_VALUE; n <= value; n *= 2) level++;
    return level;
  }

  function reducedMotion() {
    return !!window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function tierName(value) {
    var plain = document.createElement("div");
    plain.innerHTML = val2caption(value); // Captions contain sizing markup
    return plain.textContent;
  }

  function makeBanner(title, rainbow, face) {
    var banner = document.createElement("div");
    var intro  = document.createElement("div");
    var name   = document.createElement("div");
    banner.className  = "celebration-banner" + (rainbow ? " celebration-rainbow" : "");
    intro.className   = "celebration-intro";
    name.className    = "celebration-name";
    intro.textContent = result_msg;
    name.textContent  = title;
    banner.appendChild(intro);
    banner.appendChild(name);
    if (face) {
      var image = document.createElement("img");
      image.className = "celebration-face";
      image.src = face.src;
      image.alt = "";
      banner.insertBefore(image, intro);
    }
    document.body.appendChild(banner);
    return banner;
  }

  function emojiSprite(emoji) {
    var sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    var ctx = sprite.getContext("2d");
    ctx.font = "48px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, 32, 35);
    return sprite;
  }

  function faceSprite(face) {
    var w = face.naturalWidth, h = face.naturalHeight, r = w / 5;
    var sprite = document.createElement("canvas");
    sprite.width = w;
    sprite.height = h;
    var ctx = sprite.getContext("2d");
    ctx.beginPath(); // Rounded corners
    ctx.moveTo(r, 0);
    ctx.arcTo(w, 0, w, h, r);
    ctx.arcTo(w, h, 0, h, r);
    ctx.arcTo(0, h, 0, 0, r);
    ctx.arcTo(0, 0, w, 0, r);
    ctx.clip();
    ctx.drawImage(face, 0, 0);
    return sprite;
  }

  function stop() {
    if (!current) return;
    var run = current;
    current = null;
    if (run.frame) window.cancelAnimationFrame(run.frame);
    if (run.timeout) clearTimeout(run.timeout);
    run.animations.forEach(function (animation) { animation.cancel(); });
    [run.canvas, run.banner].forEach(function (element) {
      if (element && element.parentNode) element.parentNode.removeChild(element);
    });
  }

  function start(value) {
    stop();
    var level = levelOf(value);
    if (level < 1) return;

    var has = {};
    var emojis = [];
    CELEBRATION_EFFECTS.slice(0, level).forEach(function (effect) {
      if (effect.fx) has[effect.fx] = true;
      if (effect.emoji) emojis.push(effect.emoji);
    });
    level = Math.min(level, CELEBRATION_EFFECTS.length);

    var duration = 2.5 + 0.35 * level; // Seconds during which things spawn
    var run = current = { animations: [] };
    var title = tierName(value);
    var face = /tao/i.test(title) && taoFace.naturalWidth ? taoFace : null;
    if (has.banner) run.banner = makeBanner(title, has.rainbow, face);

    if (reducedMotion()) { // Just the banner, nothing moving
      run.timeout = setTimeout(stop, duration * 1000);
      return;
    }

    var board = document.querySelector(".game-container");
    if (board.animate) {
      if (has.glow) {
        var size = 20 + 4 * level;
        run.animations.push(board.animate([
          { boxShadow: "0 0 0 0 rgba(237, 194, 46, 0)" },
          { boxShadow: "0 0 " + size + "px " + size / 3 + "px rgba(237, 194, 46, 0.9)" },
          { boxShadow: "0 0 0 0 rgba(237, 194, 46, 0)" }
        ], { duration: 1500, iterations: Math.ceil(duration / 1.5), easing: "ease-in-out" }));
      }
      if (has.headshake) {
        run.animations.push(board.animate([
          { transform: "rotate(0)" }, { transform: "rotate(-4deg)" },
          { transform: "rotate(4deg)" }, { transform: "rotate(-4deg)" },
          { transform: "rotate(4deg)" }, { transform: "rotate(0)" }
        ], { duration: 2000, easing: "ease-in-out" }));
      } else if (has.shake) {
        var frames = [];
        for (var i = 0; i <= 12; i++) {
          var strength = i % 12 ? 6 * (1 - i / 12) : 0;
          frames.push({ transform: "translate(" + rand(-strength, strength) + "px," +
                                                  rand(-strength, strength) + "px)" });
        }
        run.animations.push(board.animate(frames, { duration: 700 }));
      }
    }

    var canvas = run.canvas = document.createElement("canvas");
    canvas.className = "celebration-canvas";
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var sprites = emojis.map(emojiSprite);
    var particles = [];
    var time = 0, last = null;
    var W, H, scale, center;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (W === window.innerWidth && H === window.innerHeight) return;
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(1, Math.max(0.55, W / 900));
      var rect = board.getBoundingClientRect();
      center = { x: rect.left + rect.width / 2,
                 y: Math.max(0, Math.min(H, rect.top + rect.height / 2)) };
    }

    function add(particle) {
      if (particles.length >= MAX_PARTICLES) return;
      particle.age = 0;
      particles.push(particle);
    }

    function confetti(x, y, count, angle, spread, speed) {
      for (var i = 0; i < count; i++) {
        var a = angle + rand(-spread, spread), v = rand(0.35, 1) * speed * scale;
        add({ type: "confetti", x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
              gravity: 500, drag: 1.2, life: rand(2, 3.5), size: rand(6, 11) * scale,
              color: pick(COLORS), rotation: rand(0, 6.3), spin: rand(-8, 8) });
      }
    }

    function firework(x, y) {
      var color = pick(COLORS), count = 30 + 2 * level;
      for (var i = 0; i < count; i++) {
        var a = i / count * Math.PI * 2, v = rand(180, 240) * (1 + level / 40) * scale;
        add({ type: "spark", x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
              gravity: 90, drag: 1.5, life: rand(1, 1.6), size: 3 * scale, color: color });
      }
    }

    // Repeating effects: each fires at `at`, then every `every` seconds
    var emitters = [];
    function emit(at, every, action) { emitters.push({ next: at, every: every, action: action }); }

    emit(0, Math.max(1.2, 3 - level * 0.1), function () {
      confetti(center.x, center.y, 50 + 5 * level, -Math.PI / 2, Math.PI, 700);
    });
    if (has.cannons) emit(0.3, 0.9, function () {
      var count = 12 + level;
      confetti(0, H, count, -Math.PI / 3, 0.3, 1300);
      confetti(W, H, count, -Math.PI * 2 / 3, 0.3, 1300);
    });
    if (has.fireworks) emit(0.5, Math.max(0.3, 0.9 - level * 0.03), function () {
      firework(rand(0.1, 0.9) * W, rand(0.1, 0.5) * H);
    });
    if (sprites.length) emit(0.2, 0.9 / (2 + sprites.length), function () {
      add({ type: "emoji", x: rand(0, W), y: -40, vx: rand(-30, 30), vy: rand(120, 260),
            gravity: 60, drag: 0, life: 6, size: rand(28, 48) * scale,
            sprite: pick(sprites), rotation: rand(-0.4, 0.4), spin: rand(-1.5, 1.5) });
    });
    if (face) {
      var faceImage = faceSprite(face);
      emit(0.3, 0.55, function () {
        add({ type: "emoji", x: rand(0.05, 0.95) * W, y: -80, vx: rand(-20, 20),
              vy: rand(110, 200), gravity: 40, drag: 0, life: 8, size: rand(80, 120) * scale,
              sprite: faceImage, rotation: rand(-0.25, 0.25), spin: rand(-0.3, 0.3) });
      });
    }
    if (has.rings) emit(0, 1.4, function () {
      add({ type: "ring", x: center.x, y: center.y, vx: 0, vy: 0, gravity: 0, drag: 0,
            life: 1.4, size: Math.max(W, H) * 0.6, color: pick(COLORS) });
    });
    if (has.comets) emit(0.6, 0.7, function () {
      var side = Math.random() < 0.5 ? 1 : -1;
      add({ type: "comet", x: side > 0 ? -50 : W + 50, y: rand(0, 0.4) * H,
            vx: side * rand(500, 800) * scale, vy: rand(80, 220) * scale, gravity: 0,
            drag: 0, life: 3, size: 4 * scale, color: pick(COLORS) });
    });
    if (has.finale) [0.2, 0.35, 0.5, 0.65, 0.8].forEach(function (x, i) {
      emit(duration - 1 + i * 0.15, Infinity, function () { firework(x * W, 0.3 * H); });
    });

    // Fades backdrops in at the start and out at the end
    function envelope() {
      return Math.max(0, Math.min(1, time / 0.6, (duration + 0.8 - time) / 0.8));
    }

    function drawAurora() {
      for (var i = 0; i < 4; i++) {
        var x = W * (0.5 + 0.45 * Math.sin(time * 0.5 + i * 1.7));
        var y = H * (0.3 + 0.2 * Math.cos(time * 0.4 + i));
        var radius = Math.max(W, H) * 0.4;
        var gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, ["#a8e0b4", "#a8c8e0", "#bca8e0", "#e0a8b8"][i]);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.globalAlpha = 0.4 * envelope();
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);
      }
    }

    function drawRays() {
      var radius = Math.max(W, H), count = 12;
      var gradient = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, radius);
      gradient.addColorStop(0, "rgba(237, 194, 46, 0.55)");
      gradient.addColorStop(1, "rgba(237, 194, 46, 0)");
      ctx.globalAlpha = 0.7 * envelope();
      ctx.fillStyle = gradient;
      ctx.beginPath();
      for (var i = 0; i < count; i++) {
        var a = time * 0.3 + i / count * Math.PI * 2;
        ctx.moveTo(center.x, center.y);
        ctx.arc(center.x, center.y, radius, a, a + Math.PI / count);
        ctx.closePath();
      }
      ctx.fill();
    }

    function drawParticle(p) {
      var left = 1 - p.age / p.life;
      ctx.globalAlpha = Math.min(1, left * 3);
      ctx.fillStyle = ctx.strokeStyle = p.color || "#fff";
      if (p.type === "ring") {
        ctx.globalAlpha = left * 0.7;
        ctx.lineWidth = 10 * left + 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - left), 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.type === "spark" || p.type === "comet") {
        var tail = p.type === "comet" ? 0.25 : 0.06;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * tail, p.y - p.vy * tail);
        ctx.stroke();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        if (p.type === "emoji") {
          var width = p.size * p.sprite.width / p.sprite.height; // size is the height
          ctx.drawImage(p.sprite, -width / 2, -p.size / 2, width, p.size);
        } else {
          ctx.scale(1, Math.cos(p.age * p.spin)); // Tumble
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }
    }

    function frame(now) {
      if (current !== run) return;
      // Clamped, so a background tab resumes where it left off
      var dt = last === null ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      time += dt;
      resize();

      emitters.forEach(function (emitter) {
        if (time < duration && time >= emitter.next) {
          emitter.next += emitter.every;
          emitter.action();
        }
      });

      particles = particles.filter(function (p) {
        p.age += dt;
        p.vx -= p.vx * p.drag * dt;
        p.vy += (p.gravity - p.vy * p.drag) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.spin) p.rotation += p.spin * dt;
        return p.age < p.life && p.y < H + 60;
      });

      if (time > duration && run.banner) run.banner.classList.add("celebration-leaving");
      if (time > duration + 0.8 && !particles.length) return stop();

      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
      if (has.aurora) drawAurora();
      if (has.rays) drawRays();
      particles.forEach(drawParticle);
      run.frame = window.requestAnimationFrame(frame);
    }

    resize();
    run.frame = window.requestAnimationFrame(frame);
  }

  return { start: start, stop: stop, levelOf: levelOf };
})();
