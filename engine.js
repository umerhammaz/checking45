class ParticleEngine {
  constructor(canvas, width, height) {
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.time = 0;
    this.params = {
      density: 100,
      speed: 1,
      hue: 0,
      spread: 1,
      gravity: 0.1
    };
  }

  setParams(params) {
    Object.assign(this.params, params);
  }

  clear() {
    this.ctx.fillStyle = '#000';
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  createParticle(x, y, vx, vy, life, hue, size = 2) {
    return {
      x, y, vx, vy, life, maxLife: life, hue, size,
      angle: 0, angularVel: 0
    };
  }

  update(dt) {
    this.time += dt;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.life -= dt;

      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      p.x += p.vx * dt * this.params.speed;
      p.y += p.vy * dt * this.params.speed;
      p.vy += this.params.gravity * dt;
      p.angle += p.angularVel * dt;

      if (p.x < 0) p.vx = Math.abs(p.vx);
      if (p.x > this.width) p.vx = -Math.abs(p.vx);
      if (p.y < 0) p.vy = Math.abs(p.vy);
      if (p.y > this.height) p.vy = -Math.abs(p.vy);
    }
  }

  draw() {
    for (let p of this.particles) {
      let alpha = p.life / p.maxLife;
      let saturation = 100;
      let lightness = 50;

      this.ctx.save();
      this.ctx.globalAlpha = alpha;
      this.ctx.fillStyle = `hsl(${p.hue}, ${saturation}%, ${lightness}%)`;

      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.angle);

      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);

      this.ctx.restore();
    }
  }

  render(dt) {
    this.update(dt);
    this.clear();
    this.draw();
  }

  reset() {
    this.particles = [];
    this.time = 0;
  }
}