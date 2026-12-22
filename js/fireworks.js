export class FireworksEngine {
  constructor(canvas, { colors, autoIntervalFrames = 42, onLaunch = null }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.colors = colors;
    this.autoIntervalFrames = autoIntervalFrames;
    this.onLaunch = onLaunch;
    this.particles = [];
    this.active = false;
    this.frameCounter = 0;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.loop();
  }

  // Scale backing store by DPR for crisp particles on mobile screens
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (this.active) return;
    this.active = true;

    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        this.launch(
          Math.random() * this.width * 0.8 + this.width * 0.1,
          Math.random() * this.height * 0.45 + this.height * 0.1
        );
      }, i * 320);
    }
  }

  launch(x, y) {
    if (this.onLaunch) this.onLaunch();

    const count = 48 + Math.floor(Math.random() * 28);
    const color = this.colors[Math.floor(Math.random() * this.colors.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = Math.random() * 4.2 + 1.4;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01,
        size: Math.random() * 2.5 + 1.2,
        color
      });
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    if (this.active) {
      this.frameCounter++;
      if (this.frameCounter >= this.autoIntervalFrames) {
        this.frameCounter = 0;
        this.launch(
          Math.random() * this.width * 0.8 + this.width * 0.1,
          Math.random() * this.height * 0.45 + this.height * 0.08
        );
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.loop());
  }
}