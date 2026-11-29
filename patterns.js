const PATTERNS = {
  leaves: {
    falling: (engine, x, y, params) => {
      let count = Math.floor(params.density * 0.3);
      for (let i = 0; i < count; i++) {
        let angle = Math.random() * Math.PI * 2;
        let speed = 0.5 + Math.random() * 1;
        let vx = Math.cos(angle) * speed * params.spread;
        let vy = Math.sin(angle) * speed * params.spread + 0.3;
        let hue = 60 + Math.random() * 60;
        let p = engine.createParticle(
          x + Math.random() * 100 - 50,
          y - 100,
          vx, vy,
          3 + Math.random() * 2,
          hue,
          6 + Math.random() * 4
        );
        p.angularVel = (Math.random() - 0.5) * 4;
        engine.particles.push(p);
      }
    },

    swirl: (engine, x, y, params) => {
      let count = Math.floor(params.density * 0.4);
      for (let i = 0; i < count; i++) {
        let t = i / count;
        let angle = t * Math.PI * 8 + engine.time * 2;
        let radius = 30 + Math.sin(engine.time + t * 10) * 20;
        let vx = Math.cos(angle) * 2 * params.spread;
        let vy = Math.sin(angle) * 2 * params.spread;
        let hue = (params.hue + t * 60) % 360;
        engine.particles.push(
          engine.createParticle(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, vx, vy, 2, hue, 4)
        );
      }
    }
  },

  space: {
    starburst: (engine, x, y, params) => {
      let count = Math.floor(params.density * 0.5);
      for (let i = 0; i < count; i++) {
        let angle = (i / count) * Math.PI * 2;
        let speed = 2 + Math.random() * 3;
        let vx = Math.cos(angle) * speed;
        let vy = Math.sin(angle) * speed;
        let hue = params.hue;
        engine.particles.push(
          engine.createParticle(x, y, vx, vy, 2 + Math.random(), hue, 2)
        );
      }
    },

    orbit: (engine, x, y, params) => {
      let count = Math.floor(params.density * 0.3);
      for (let i = 0; i < count; i++) {
        let t = i / count;
        let angle = t * Math.PI * 2 + engine.time;
        let radius = 40 + t * 60;
        let px = x + Math.cos(angle) * radius;
        let py = y + Math.sin(angle) * radius;
        let tanAngle = angle + Math.PI / 2;
        let vx = Math.cos(tanAngle) * 1.5 * params.spread;
        let vy = Math.sin(tanAngle) * 1.5 * params.spread;
        let hue = (params.hue + t * 120) % 360;
        engine.particles.push(
          engine.createParticle(px, py, vx, vy, 3, hue, 3)
        );
      }
    }
  },

  geo: {
    grid: (engine, x, y, params) => {
      let cols = Math.floor(Math.sqrt(params.density * 0.3));
      let rows = cols;
      let spacing = 80 / cols;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let px = x - 40 + i * spacing;
          let py = y - 40 + j * spacing;
          let angle = (i + j + engine.time * 2) * Math.PI / 4;
          let speed = 0.5 + Math.random() * 1;
          let vx = Math.cos(angle) * speed * params.spread;
          let vy = Math.sin(angle) * speed * params.spread;
          let hue = (params.hue + (i + j) * 10) % 360;
          engine.particles.push(
            engine.createParticle(px, py, vx, vy, 2, hue, 3)
          );
        }
      }
    },

    wave: (engine, x, y, params) => {
      let count = Math.floor(params.density * 0.4);
      for (let i = 0; i < count; i++) {
        let t = i / count;
        let px = x - 60 + t * 120;
        let wave = Math.sin(t * Math.PI * 4 + engine.time * 3) * 40;
        let py = y + wave;
        let vx = (Math.random() - 0.5) * params.spread;
        let vy = (Math.random() - 0.5) * params.spread;
        let hue = (params.hue + t * 60) % 360;
        engine.particles.push(
          engine.createParticle(px, py, vx, vy, 1.5, hue, 2)
        );
      }
    }
  },

  custom: {
    random: (engine, x, y, params) => {
      let count = Math.floor(params.density);
      for (let i = 0; i < count; i++) {
        let angle = Math.random() * Math.PI * 2;
        let speed = Math.random() * 3 * params.spread;
        let vx = Math.cos(angle) * speed;
        let vy = Math.sin(angle) * speed;
        let hue = (params.hue + Math.random() * 60) % 360;
        engine.particles.push(
          engine.createParticle(x + (Math.random() - 0.5) * 40, y + (Math.random() - 0.5) * 40, vx, vy, 2 + Math.random(), hue, 2 + Math.random() * 3)
        );
      }
    }
  }
};

const PRESETS = {
  leaves: ['falling', 'swirl'],
  space: ['starburst', 'orbit'],
  geo: ['grid', 'wave'],
  custom: ['random']
};