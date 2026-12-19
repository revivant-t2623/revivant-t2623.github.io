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

  function createOceanBackdrop() {
    const canvas = document.getElementById("ocean-canvas");
    const ctx = canvas?.getContext("2d");
    if (!ctx) return null;

    let width = 1;
    let height = 1;
    let bubbles = [];
    let motes = [];
    const ripples = [];
    const pointer = { x: 0.5, y: 0.5, active: false };

    const beams = [
      { pos: 0.16, spread: 0.14, speed: 0.22, phase: 0.0, alpha: 0.075 },
      { pos: 0.42, spread: 0.18, speed: 0.18, phase: 1.7, alpha: 0.065 },
      { pos: 0.68, spread: 0.16, speed: 0.25, phase: 3.1, alpha: 0.08 },
      { pos: 0.86, spread: 0.12, speed: 0.2, phase: 4.5, alpha: 0.055 }
    ];

    function makeBubble(randomY) {
      const depth = random(0.25, 1);
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + random(12, 80),
        vx: 0,
        vy: -random(14, 42) * depth,
        depth,
        radius: random(1.4, 5.2) * depth,
        wobblePhase: random(0, TAU),
        wobbleSpeed: random(0.7, 1.9),
        alpha: random(0.14, 0.42) * depth
      };
    }

    function resize() {
      ({ width, height } = fitCanvas(canvas, ctx));
      const bubbleCount = clamp(Math.round((width * height) / 16000), 42, 95);
      const moteCount = clamp(Math.round((width * height) / 14000), 36, 85);
      bubbles = Array.from({ length: bubbleCount }, () => makeBubble(true));
      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: random(0.2, 1),
        radius: random(0.6, 1.8),
        phase: random(0, TAU),
        speed: random(0.4, 1.1),
        alpha: random(0.12, 0.45)
      }));
    }

    function move(event) {
      pointer.x = clamp(event.clientX / window.innerWidth, 0, 1);
      pointer.y = clamp(event.clientY / window.innerHeight, 0, 1);
      pointer.active = true;
    }

    function spawnRipple(event) {
      if (event.button !== 0 || !event.isPrimary) return;
      move(event);
      ripples.push({ x: event.clientX, y: event.clientY, age: 0, maxRadius: motionPreference.matches ? 75 : 155 });
      if (ripples.length > 10) ripples.shift();

      const strength = motionPreference.matches ? 18 : 65;
      for (const bubble of bubbles) {
        const dx = bubble.x - event.clientX;
        const dy = bubble.y - event.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 190) {
          const push = (1 - dist / 190) * strength * bubble.depth;
          bubble.vx += (dx / dist) * push;
        }
      }
    }

    function drawBeams(time) {
      const swayScale = motionPreference.matches ? 0 : 1;
      for (const beam of beams) {
        const topX = width * beam.pos + Math.sin(time * beam.speed + beam.phase) * width * 0.03 * swayScale;
        const topW = width * beam.spread * 0.45;
        const botX = topX + Math.sin(time * beam.speed * 0.7 + beam.phase) * width * 0.06 * swayScale + (pointer.x - 0.5) * -32;
        const botW = width * beam.spread * 1.15;
        const beamHeight = height * 0.85;

        const gradient = ctx.createLinearGradient(topX, 0, botX, beamHeight);
        gradient.addColorStop(0, "rgba(130, 240, 245, " + beam.alpha + ")");
        gradient.addColorStop(0.55, "rgba(52, 180, 220, " + (beam.alpha * 0.35) + ")");
        gradient.addColorStop(1, "rgba(10, 60, 90, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(topX - topW, 0);
        ctx.lineTo(topX + topW, 0);
        ctx.lineTo(botX + botW, beamHeight);
        ctx.lineTo(botX - botW, beamHeight);
        ctx.closePath();
        ctx.fill();
      }
    }

    function draw(time, dt) {
      const reduced = motionPreference.matches;
      ctx.clearRect(0, 0, width, height);
      drawBeams(time);

      const parallaxX = pointer.active ? (pointer.x - 0.5) * -22 : 0;
      const parallaxY = pointer.active ? (pointer.y - 0.5) * -14 : 0;

      // Bioluminescent drifting motes
      for (const mote of motes) {
        const driftX = reduced ? 0 : Math.sin(time * mote.speed * 0.5 + mote.phase) * 14 * mote.depth;
        const driftY = reduced ? 0 : Math.cos(time * mote.speed * 0.4 + mote.phase) * 10 * mote.depth;
        const twinkle = reduced ? 1 : 0.68 + 0.32 * Math.sin(time * mote.speed + mote.phase);
        ctx.globalAlpha = mote.alpha * twinkle;
        ctx.fillStyle = mote.depth > 0.65 ? "#aef6f0" : "#4de2e4";
        ctx.beginPath();
        ctx.arc(mote.x + driftX + parallaxX * mote.depth, mote.y + driftY + parallaxY * mote.depth, mote.radius, 0, TAU);
        ctx.fill();
      }

      // Rising translucent bubbles
      for (const bubble of bubbles) {
        if (!reduced) {
          bubble.y += bubble.vy * dt;
          bubble.x += (Math.sin(time * bubble.wobbleSpeed + bubble.wobblePhase) * 12 * bubble.depth + bubble.vx) * dt;
          bubble.vx *= Math.exp(-3 * dt);
        }
        if (bubble.y < -20 || bubble.x < -30 || bubble.x > width + 30) {
          Object.assign(bubble, makeBubble(false));
        }

        const x = bubble.x + parallaxX * bubble.depth * 0.7;
        const y = bubble.y + parallaxY * bubble.depth * 0.5;
        ctx.globalAlpha = bubble.alpha;
        ctx.strokeStyle = "#aef6f0";
        ctx.lineWidth = Math.max(0.65, bubble.radius * 0.24);
        ctx.beginPath();
        ctx.arc(x, y, bubble.radius, 0, TAU);
        ctx.stroke();

        // Specular droplet glint
        ctx.globalAlpha = bubble.alpha * 1.35;
        ctx.fillStyle = "#eaffff";
        ctx.beginPath();
        ctx.arc(x - bubble.radius * 0.32, y - bubble.radius * 0.32, Math.max(0.45, bubble.radius * 0.24), 0, TAU);
        ctx.fill();
      }

      // Expanding surface/ambient click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.age += dt;
        const progress = ripple.age / 1.35;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const radius = 10 + progress * ripple.maxRadius;
        const alpha = (1 - progress) * 0.28;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#7cf2ee";
        ctx.lineWidth = 1.4 - progress * 0.8;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, TAU);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", spawnRipple, { passive: true });
    window.addEventListener("pointerout", event => {
      if (!event.relatedTarget) pointer.active = false;
    }, { passive: true });
    window.addEventListener("blur", () => { pointer.active = false; });
    resize();
    return draw;
  }

  function createWaterBasin() {
    const control = document.getElementById("water-basin");
    const canvas = document.getElementById("water-canvas");
    const ctx = canvas?.getContext("2d");
    if (!control || !ctx) return null;

    let width = 1;
    let height = 1;
    let visible = true;
    let splashAge = 3;
    let lastTrail = 0;

    const pointer = { x: 0, y: 0, inside: false };
    const ripples = [];
    const burstBubbles = [];

    const innerBubbles = Array.from({ length: 24 }, () => ({
      angle: random(0, TAU),
      dist: random(0.1, 0.88),
      yOffset: random(-1, 1),
      radius: random(1.5, 4.8),
      speed: random(0.18, 0.45),
      phase: random(0, TAU),
      alpha: random(0.18, 0.55)
    }));

    function resize() {
      ({ width, height } = fitCanvas(canvas, ctx));
    }

    function addRipple(nx, ny, strength, maxScale) {
      ripples.push({ nx, ny, age: 0, strength, maxScale });
      if (ripples.length > 18) ripples.shift();
    }

    function triggerSplash(nx = 0, ny = 0) {
      splashAge = 0;
      addRipple(nx, ny, 1.0, 0.96);
      addRipple(nx, ny, 0.65, 0.72);
      const count = motionPreference.matches ? 5 : 14;
      for (let i = 0; i < count; i++) {
        const angle = random(0, TAU);
        const speed = random(0.15, 0.55);
        burstBubbles.push({
          x: nx,
          y: ny,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - random(0.12, 0.35),
          radius: random(1.6, 4.6),
          age: 0,
          life: random(0.75, 1.55)
        });
      }
      if (burstBubbles.length > 48) burstBubbles.splice(0, burstBubbles.length - 48);
    }

    function onMove(event) {
      const rect = canvas.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.x = clamp(nx, -1, 1);
      pointer.y = clamp(ny, -1, 1);
      pointer.inside = Math.hypot(nx, ny) <= 0.92;
      const now = performance.now();
      if (pointer.inside && now - lastTrail > 95 && !motionPreference.matches) {
        lastTrail = now;
        addRipple(nx * 0.85, ny * 0.85, 0.42, 0.45);
      }
    }

    function drawCaustics(radius, time, energy) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const rings = 5;
      for (let i = 0; i < rings; i++) {
        const phase = time * (0.28 + i * 0.08) + i * 1.25;
        ctx.strokeStyle = i % 2 === 0
          ? "rgba(96, 240, 238, " + (0.14 + energy * 0.14) + ")"
          : "rgba(36, 178, 224, " + (0.16 + energy * 0.12) + ")";
        ctx.lineWidth = 1.6 + (i % 2) * 1.1;
        ctx.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * TAU;
          const base = radius * (0.28 + i * 0.15);
          const wave =
            Math.sin(theta * (3 + (i % 3)) + phase) * radius * 0.055 +
            Math.cos(theta * 2 - phase * 1.3) * radius * 0.032;
          const px = Math.cos(theta) * (base + wave);
          const py = Math.sin(theta) * (base + wave * 0.85) * 0.92;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
    }

    function draw(time, dt) {
      if (!visible || !width || !height) return;
      const reduced = motionPreference.matches;
      const animTime = reduced ? 0 : time;
      splashAge = Math.min(3, splashAge + dt);
      const energy = Math.max(0, 1 - splashAge / 1.3);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.42;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(cx, cy);

      // Outer ambient halo
      const halo = ctx.createRadialGradient(0, 0, radius * 0.72, 0, 0, radius * 1.18);
      halo.addColorStop(0, "rgba(77, 226, 228, " + (0.2 + energy * 0.18) + ")");
      halo.addColorStop(0.6, "rgba(28, 134, 180, 0.09)");
      halo.addColorStop(1, "rgba(2, 16, 26, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.18, 0, TAU);
      ctx.fill();

      // Clip interior of circular hydro-lens
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, TAU);
      ctx.clip();

      // Deep oceanic water gradient
      const lx = pointer.inside ? pointer.x * radius * 0.25 : Math.sin(animTime * 0.45) * radius * 0.14;
      const ly = pointer.inside ? pointer.y * radius * 0.25 : Math.cos(animTime * 0.35) * radius * 0.1 - radius * 0.22;
      const depthGrad = ctx.createRadialGradient(lx, ly, radius * 0.08, 0, 0, radius * 1.12);
      depthGrad.addColorStop(0, "rgba(115, 244, 240, " + (0.55 + energy * 0.2) + ")");
      depthGrad.addColorStop(0.32, "rgba(28, 164, 206, 0.65)");
      depthGrad.addColorStop(0.7, "rgba(7, 62, 92, 0.92)");
      depthGrad.addColorStop(1, "rgba(2, 18, 30, 0.98)");
      ctx.fillStyle = depthGrad;
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

      // Rotating caustic filaments
      drawCaustics(radius, animTime, energy);

      // Gentle horizontal wave crest inside the lens
      ctx.fillStyle = "rgba(174, 246, 240, 0.09)";
      ctx.beginPath();
      ctx.moveTo(-radius, radius);
      for (let x = -radius; x <= radius; x += 6) {
        const y = Math.sin(x * 0.028 + animTime * 1.6) * 8 + Math.cos(x * 0.015 - animTime * 1.1) * 5 + radius * 0.18;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(radius, radius);
      ctx.closePath();
      ctx.fill();

      // Soft interior rising bubbles
      for (const b of innerBubbles) {
        const y = (((b.yOffset - animTime * b.speed) % 2) + 2) % 2 - 1;
        const x = Math.cos(b.angle) * b.dist + Math.sin(animTime * 1.2 + b.phase) * 0.06;
        const bx = x * radius;
        const by = y * radius;
        ctx.strokeStyle = "rgba(206, 252, 250, " + b.alpha + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, b.radius, 0, TAU);
        ctx.stroke();
      }

      // Splash burst bubbles
      for (let i = burstBubbles.length - 1; i >= 0; i--) {
        const bb = burstBubbles[i];
        bb.age += dt;
        const t = bb.age / bb.life;
        if (t >= 1) {
          burstBubbles.splice(i, 1);
          continue;
        }
        bb.x += bb.vx * dt;
        bb.y += bb.vy * dt;
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.fillStyle = "#c8fffb";
        ctx.beginPath();
        ctx.arc(bb.x * radius, bb.y * radius, bb.radius * (1 - t * 0.35), 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Interactive concentric ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.age += dt;
        const p = r.age / 1.45;
        if (p >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const rr = radius * (0.04 + p * r.maxScale);
        const alpha = (1 - p) * 0.65 * r.strength;
        ctx.strokeStyle = "rgba(196, 253, 250, " + alpha + ")";
        ctx.lineWidth = 2.2 - p * 1.4;
        ctx.beginPath();
        ctx.arc(r.nx * radius, r.ny * radius, rr, 0, TAU);
        ctx.stroke();
      }

      // Inner Fresnel rim glow
      const rim = ctx.createRadialGradient(0, 0, radius * 0.78, 0, 0, radius);
      rim.addColorStop(0, "rgba(174, 246, 240, 0)");
      rim.addColorStop(1, "rgba(140, 244, 240, " + (0.28 + energy * 0.22) + ")");
      ctx.fillStyle = rim;
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
      ctx.restore();

      // Subtle glossy lens border + top arc highlight
      ctx.strokeStyle = "rgba(140, 242, 242, " + (0.48 + energy * 0.32) + ")";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, TAU);
      ctx.stroke();

      ctx.strokeStyle = "rgba(220, 255, 255, 0.58)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, radius - 5, Math.PI * 1.12, Math.PI * 1.68);
      ctx.stroke();

      ctx.restore();
    }

    control.addEventListener("pointermove", onMove, { passive: true });
    control.addEventListener("pointerleave", () => { pointer.inside = false; }, { passive: true });
    control.addEventListener("click", event => {
      const rect = canvas.getBoundingClientRect();
      const nx = event.detail ? clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -0.75, 0.75) : 0;
      const ny = event.detail ? clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -0.75, 0.75) : 0;
      triggerSplash(nx, ny);
    });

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

  const drawOcean = createOceanBackdrop();
  const drawBasin = createWaterBasin();
  if (!drawOcean && !drawBasin) return;

  let previous = performance.now();
  let elapsed = 0;

  function frame(now) {
    const dt = clamp((now - previous) / 1000, 0, 0.05);
    previous = now;
    elapsed += dt;
    drawOcean?.(elapsed, dt);
    drawBasin?.(elapsed, dt);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
