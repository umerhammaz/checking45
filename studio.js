class Studio {
  constructor() {
    this.canvas = document.getElementById('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.engine = new ParticleEngine(this.canvas, this.canvas.width, this.canvas.height);

    this.currentCategory = 'leaves';
    this.currentPreset = 'falling';
    this.lastFrameTime = Date.now();
    this.frameCount = 0;

    this.setupResizeListener();
    this.setupEventListeners();
    this.updatePresets();
    this.loop();
  }

  setupResizeListener() {
    const resize = () => {
      let rect = this.canvas.getBoundingClientRect();
      this.canvas.width = rect.width;
      this.canvas.height = rect.height;
      this.engine.width = this.canvas.width;
      this.engine.height = this.canvas.height;
    };
    resize();
    window.addEventListener('resize', resize);
  }

  setupEventListeners() {
    document.querySelectorAll('.category-buttons button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.category-buttons button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.currentCategory = e.target.dataset.category;
        this.updatePresets();
        this.engine.reset();
      });
    });

    document.getElementById('preset-select').addEventListener('change', (e) => {
      this.currentPreset = e.target.value;
      this.engine.reset();
    });

    ['density', 'speed', 'hue', 'spread', 'gravity'].forEach(param => {
      document.getElementById(param).addEventListener('input', (e) => {
        let value = parseFloat(e.target.value);
        document.getElementById(`${param}-value`).textContent = e.target.value + (param === 'hue' ? '°' : '');
        this.engine.params[param] = value;
      });
    });

    document.getElementById('export-btn').addEventListener('click', () => this.export());
  }

  updatePresets() {
    let select = document.getElementById('preset-select');
    select.innerHTML = '';
    let presets = PRESETS[this.currentCategory] || [];
    presets.forEach(p => {
      let opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p.charAt(0).toUpperCase() + p.slice(1);
      select.appendChild(opt);
    });
    this.currentPreset = presets[0] || 'random';
    select.value = this.currentPreset;
  }

  loop = () => {
    let now = Date.now();
    let dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;
    this.frameCount++;

    let pattern = PATTERNS[this.currentCategory][this.currentPreset];
    if (pattern) {
      pattern(this.engine, this.canvas.width / 2, this.canvas.height / 2, this.engine.params);
    }

    this.engine.render(dt);
    requestAnimationFrame(this.loop);
  }

  export() {
    let recipe = {
      category: this.currentCategory,
      preset: this.currentPreset,
      params: { ...this.engine.params }
    };

    let html = this.generateStandaloneHTML(recipe);
    let blob = new Blob([html], { type: 'text/html' });
    let url = URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = `particle-${this.currentPreset}-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  generateStandaloneHTML(recipe) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Particle VJ - ${recipe.preset}</title>
  <style>
    * { margin: 0; padding: 0; }
    body { width: 100%; height: 100vh; background: #000; display: flex; justify-content: center; align-items: center; }
    canvas { display: block; width: 100%; height: 100%; }
  </style>
</head>
<body>
  <canvas id="canvas"></canvas>
  <script>
${this.getEngineCode()}
${this.getPatternsCode()}
${this.getPlayerCode(recipe)}
  </script>
</body>
</html>`;
  }

  getEngineCode() {
    return ParticleEngine.toString().replace('class ParticleEngine {', 'class ParticleEngine {');
  }

  getPatternsCode() {
    return 'const PATTERNS = ' + JSON.stringify(PATTERNS) + ';';
  }

  getPlayerCode(recipe) {
    return `
      let canvas = document.getElementById('canvas');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      let engine = new ParticleEngine(canvas, canvas.width, canvas.height);
      engine.setParams(${JSON.stringify(recipe.params)});
      let pattern = PATTERNS.${recipe.category}.${recipe.preset};
      let lastTime = Date.now();

      function render() {
        let now = Date.now();
        let dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        pattern(engine, canvas.width / 2, canvas.height / 2, engine.params);
        engine.render(dt);
        requestAnimationFrame(render);
      }

      window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        engine.width = canvas.width;
        engine.height = canvas.height;
      });

      render();
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new Studio();
  document.querySelector('.category-buttons button').classList.add('active');
});