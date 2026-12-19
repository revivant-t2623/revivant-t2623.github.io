(() => {
  const TAU = Math.PI * 2;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const random = (min, max) => min + Math.random() * (max - min);
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  function fitCanvas(canvas, context) {
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width, height };
  }

  function createStarfield() {
    const canvas = document.getElementById("starfield");
    const ctx = canvas?.getContext("2d");
    if (!ctx) return null;

    let width = 1;
    let height = 1;
    let stars = [];
    const pointer = { x: 0, y: 0, active: false };
    const colors = ["#d9deef", "#c1b1ab", "#e0c9b6", "#ffffff", "#a9bddb"];

    function resize() {
      ({ width, height } = fitCanvas(canvas, ctx));
      const quantity = clamp(Math.round(width * height / 2600), 105, 530);
      stars = Array.from({ length: quantity }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        dx: 0, dy: 0, vx: 0, vy: 0,
        depth: random(0.25, 1),
        radius: random(0.38, 1.25),
        brightness: random(0.18, 0.87),
        phase: random(0, TAU),
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    }

    function move(event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function disperse(event) {
      if (event.button !== 0 || !event.isPrimary) return;
      move(event);
      const strength = motionPreference.matches ? 0.18 : 1;
      for (const star of stars) {
        const x = star.x + star.dx - pointer.x;
        const y = star.y + star.dy - pointer.y;
        const distance = Math.hypot(x, y);
        if (distance > 265 || distance < 1) continue;
        const impulse = (1 - distance / 265) * 210 * star.depth * strength;
        star.vx += x / distance * impulse;
        star.vy += y / distance * impulse;
      }
    }

    function draw(time, dt) {
      const reduced = motionPreference.matches;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        let targetX = 0;
        let targetY = 0;
        if (pointer.active) {
          // Distant stars move at different speeds to give the field depth.
          const strength = reduced ? 0.22 : 1;
          targetX = (pointer.x / width - 0.5) * -26 * star.depth * strength;
          targetY = (pointer.y / height - 0.5) * -26 * star.depth * strength;
          const x = pointer.x - star.x;
          const y = pointer.y - star.y;
          const distance = Math.hypot(x, y);
          const attraction = Math.max(0, 1 - distance / 190) ** 2 * 36 * star.depth * strength;
          if (distance > 1) {
            targetX += x / distance * attraction;
            targetY += y / distance * attraction;
          }
        }

        star.vx += (targetX - star.dx) * dt * 15;
        star.vy += (targetY - star.dy) * dt * 15;
        const damping = Math.exp(-5 * dt);
        star.vx *= damping;
        star.vy *= damping;
        star.dx += star.vx * dt;
        star.dy += star.vy * dt;

        const x = star.x + star.dx;
        const y = star.y + star.dy;
        const twinkle = reduced ? 1 : 0.86 + Math.sin(time * 0.9 + star.phase) * 0.14;
        ctx.globalAlpha = star.brightness * twinkle;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, TAU);
        ctx.fill();
        if (star.brightness > 0.75 && star.radius > 1.1) {
          ctx.globalAlpha *= 0.25;
          ctx.fillRect(x - 3, y - 0.35, 6, 0.7);
          ctx.fillRect(x - 0.35, y - 3, 0.7, 6);
        }
      }

      ctx.globalAlpha = 1;
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", disperse, { passive: true });
    window.addEventListener("pointerout", event => {
      if (!event.relatedTarget) pointer.active = false;
    }, { passive: true });
    window.addEventListener("blur", () => { pointer.active = false; });
    resize();
    return draw;
  }

  function createBlackHole() {
    const control = document.getElementById("black-hole");
    const canvas = document.getElementById("black-hole-canvas");
    const ctx = canvas?.getContext("2d");
    if (!control || !ctx) return null;

    const horizon = 82;
    const diskInner = 88;
    const diskOuter = 214;
    const pointer = { x: 0, y: 0, currentX: 0, currentY: 0 };
    let width = 1;
    let height = 1;
    let pulseAge = 2;
    let visible = true;

    // Kepler-like orbital speeds create a faster, brighter inner accretion disk.
    const dust = Array.from({ length: 860 }, () => {
      const radius = diskInner + (diskOuter - diskInner) * Math.random() ** 1.8;
      const heat = 1 - (radius - diskInner) / (diskOuter - diskInner);
      return {
        radius,
        heat,
        angle: random(0, TAU),
        speed: random(0.75, 1.2) * 0.96 * (diskInner / radius) ** 1.5,
        length: random(0.008, 0.048),
        width: random(0.25, 0.95),
        light: random(0.12, 0.88)
      };
    });
    const lensDust = Array.from({ length: 150 }, () => ({
      radius: horizon + random(3, 23),
      angle: Math.random(),
      length: random(0.009, 0.065),
      light: random(0.09, 0.46)
    }));

    function resize() {
      ({ width, height } = fitCanvas(canvas, ctx));
    }

    function move(event) {
      pointer.x = clamp(event.clientX / window.innerWidth * 2 - 1, -1, 1);
      pointer.y = clamp(event.clientY / window.innerHeight * 2 - 1, -1, 1);
    }

    const resetPointer = () => { pointer.x = 0; pointer.y = 0; };

    function radialGlow(x, y, size, stops) {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      for (const [position, color] of stops) gradient.addColorStop(position, color);
      ctx.fillStyle = gradient;
      ctx.fillRect(x - size, y - size, size * 2, size * 2);
    }

    function arc(radiusX, radiusY, start, end, width, rgba) {
      ctx.strokeStyle = rgba;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.ellipse(0, 0, radiusX, radiusY, 0, start, end);
      ctx.stroke();
    }

    function disk(front, tilt, time, energy) {
      const start = front ? 0 : Math.PI;
      const end = front ? Math.PI : TAU;

      // A broad band under moving dust gives the disk a continuous, hot core.
      for (let r = diskInner; r < diskOuter; r += 3.6) {
        const heat = 1 - (r - diskInner) / (diskOuter - diskInner);
        const alpha = (0.014 + 0.16 * heat ** 1.7) * (1 + energy * 0.55) * (front ? 1 : 0.62);
        const green = Math.round(67 + heat * 146);
        const blue = Math.round(20 + heat * 105);
        arc(r, r * tilt, start, end, 3 + heat * 2.2, "rgba(255," + green + "," + blue + "," + alpha + ")");
      }
      for (const grain of dust) {
        const angle = (grain.angle + time * grain.speed) % TAU;
        if ((Math.sin(angle) >= 0) !== front) continue;
        const beaming = 0.34 + 0.66 * (Math.cos(angle + 0.45) + 1) / 2;
        const alpha = grain.light * beaming * (0.36 + grain.heat * 0.82) * (1 + energy * 0.42) * (front ? 1 : 0.75);
        const green = Math.round(66 + grain.heat * 163);
        const blue = Math.round(22 + grain.heat * 161);
        arc(
          grain.radius, grain.radius * tilt, angle, angle + grain.length * (1 + energy * 0.7),
          grain.width, "rgba(255," + green + "," + blue + "," + Math.min(1, alpha) + ")"
        );
      }
    }

    function lensing(time, energy) {
      // The far side of the disk is seen above the horizon as a lensed arc.
      for (let r = horizon + 3; r < horizon + 35; r += 1.5) {
        const inner = 1 - (r - horizon) / 36;
        const brightness = Math.max(0, inner) ** 1.45;
        arc(r, r * 1.04, Math.PI + 0.06, TAU - 0.06, 2.2,
          "rgba(255," + Math.round(80 + brightness * 154) + "," + Math.round(45 + brightness * 110) + "," + (brightness * 0.28 * (1 + energy)) + ")");
      }
      // Broaden the lensed light on the top of the shadow, where the far disk curves around it.
      arc(horizon + 11, (horizon + 11) * 1.04, Math.PI * 1.06, Math.PI * 1.94, 2.1, "rgba(255,171,79,0.36)");
      arc(horizon + 8, (horizon + 8) * 1.04, Math.PI * 1.20, Math.PI * 1.85, 0.8, "rgba(255,226,161,0.51)");
      for (const grain of lensDust) {
        const angle = Math.PI + ((grain.angle + time * 0.1) % 1) * Math.PI;
        arc(grain.radius, grain.radius * 1.04, angle, Math.min(TAU, angle + grain.length), 0.55,
          "rgba(255,193,105," + grain.light * (1 + energy * 0.5) + ")");
      }
    }

    function draw(time, dt) {
      if (!visible || !width || !height) return;
      const reduced = motionPreference.matches;
      pulseAge = Math.min(2, pulseAge + dt);
      const energy = Math.max(0, 1 - pulseAge / 1.25);
      const follow = 1 - Math.exp(-dt * 8);
      pointer.currentX += (pointer.x - pointer.currentX) * follow;
      pointer.currentY += (pointer.y - pointer.currentY) * follow;
      const x = pointer.currentX * (reduced ? 0.22 : 1);
      const y = pointer.currentY * (reduced ? 0.22 : 1);
      const spinTime = reduced ? 0 : time;
      const scale = Math.min(width / 460, height / 395);
      const centerX = width / 2 + x * scale * 21;
      const centerY = height / 2 + y * scale * 16;
      const tilt = 0.255 + y * 0.068;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(scale, scale);
      ctx.rotate(-0.21 + x * 0.13);

      radialGlow(0, 0, 215, [
        [0, "rgba(110,36,12,0.02)"],
        [0.34, "rgba(179,62,17,0.13)"],
        [0.49, "rgba(156,57,20,0.19)"],
        [0.72, "rgba(88,24,12,0.10)"],
        [1, "rgba(70,20,6,0)"]
      ]);

      ctx.save();
      ctx.scale(1, 0.30);
      radialGlow(0, 0, 224, [
        [0, "rgba(0,0,0,0)"],
        [0.36, "rgba(255,110,38,0.12)"],
        [0.55, "rgba(239,80,26,0.21)"],
        [0.78, "rgba(143,41,11,0.11)"],
        [1, "rgba(0,0,0,0)"]
      ]);
      ctx.restore();

      if (pulseAge < 1.45) {
        const opacity = Math.max(0, 1 - pulseAge / 1.45);
        const radius = horizon + pulseAge * (reduced ? 38 : 100);
        arc(radius, radius * 0.82, 0, TAU, 1.2, "rgba(255,175,101," + opacity * 0.5 + ")");
        arc(radius + 12, (radius + 12) * 0.82, 0, TAU, 0.6, "rgba(255,193,145," + opacity * 0.24 + ")");
      }

      ctx.globalCompositeOperation = "screen";
      disk(false, tilt, spinTime, energy);
      lensing(spinTime, energy);
      ctx.globalCompositeOperation = "source-over";

      // The opaque event horizon hides the back of the disk.
      radialGlow(0, 0, horizon + 13, [
        [0, "#000000"], [0.85, "#000000"], [0.88, "rgba(0,0,0,0.98)"],
        [0.96, "rgba(0,0,0,0.35)"], [1, "rgba(0,0,0,0)"]
      ]);
      ctx.globalCompositeOperation = "screen";
      arc(horizon + 1, horizon + 1, 0, TAU, 7, "rgba(221,80,20," + (0.10 + energy * 0.16) + ")");
      arc(horizon + 0.5, horizon + 0.5, 0, TAU, 2, "rgba(255,157,68," + (0.45 + energy * 0.2) + ")");
      arc(horizon + 1.1, horizon + 1.1, Math.PI * 1.05, Math.PI * 1.90, 0.95, "rgba(255,229,185,0.8)");
      disk(true, tilt, spinTime, energy);
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointerout", event => {
      if (!event.relatedTarget) resetPointer();
    }, { passive: true });
    window.addEventListener("blur", resetPointer);
    control.addEventListener("click", () => { pulseAge = 0; });
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(canvas);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
      }).observe(control);
    }
    resize();
    return draw;
  }

  const drawStars = createStarfield();
  const drawHole = createBlackHole();
  if (!drawStars && !drawHole) return;
  let previous = performance.now();
  let elapsed = 0;

  function frame(now) {
    // Cap frame deltas when the tab resumes after being backgrounded.
    const dt = clamp((now - previous) / 1000, 0, 0.05);
    previous = now;
    elapsed += dt;
    drawStars?.(elapsed, dt);
    drawHole?.(elapsed, dt);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
