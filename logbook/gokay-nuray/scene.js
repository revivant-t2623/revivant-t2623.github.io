// A synthetic torus, viewed with and without distant samples in the framing bounds.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const toggle = document.querySelector(".scene button");
const points = [];
for (let i = 0; i < 96; i++) {
  for (let j = 0; j < 32; j++) {
    const u = i * Math.PI / 48;
    const v = j * Math.PI / 16;
    const r = 102 + 42 * Math.cos(v);
    const x = r * Math.cos(u);
    const y = r * Math.sin(u);
    const z = 42 * Math.sin(v);
    points.push([x, y * 0.53 - z * 0.85, y * 0.85 + z * 0.53]);
  }
}
points.sort((a, b) => a[2] - b[2]);

function draw(wide) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(300, 165);
  ctx.rotate(-0.42);
  ctx.scale(wide ? 0.5 : 1.34, wide ? 0.5 : 1.34);
  for (const [x, y, z] of points) {
    ctx.fillStyle = z > 90 ? "#c3fff9" : z > 0 ? "#39e1da" : "#1887ae";
    const size = 3.1 + z / 105;
    ctx.fillRect(x, y, size, size);
  }
  if (wide) {
    ctx.fillStyle = "#ff699d";
    for (const [x, y] of [[-430,-190], [395,75], [510,155], [-280,45], [195,-152]]) {
      ctx.fillRect(x,y,10,10);
    }
  }
  ctx.restore();
  toggle.setAttribute("aria-pressed", String(wide));
}
toggle.addEventListener("click", () => draw(toggle.getAttribute("aria-pressed") !== "true"));
draw(false);
