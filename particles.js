/* particles.js — Animated particle network background */
(function () {
  const canvas = document.getElementById('bg');
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  const mouse = { x: 0, y: 0 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    mouse.x = W / 2;
    mouse.y = H / 2;
  }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const COLORS = [
    'rgba(79,139,255,',
    'rgba(124,58,237,',
    'rgba(6,182,212,'
  ];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.vx   = (Math.random() - .5) * .25;
      this.vy   = (Math.random() - .5) * .25;
      this.r    = Math.random() * 1.2 + .3;
      this.age  = 0;
      this.life = Math.random() * 300 + 100;
      this.c    = COLORS[Math.floor(Math.random() * COLORS.length)];                             
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.age++;
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 100) {
        const f = 100 / d;
        this.x += dx / d * f * .25;
        this.y += dy / d * f * .25;
      }
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H || this.age > this.life) {
        this.reset();
      }
    }
    draw() {
      const alpha = Math.sin(this.age / this.life * Math.PI) * .65;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.c + alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < 100; i++) pts.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      pts[i].update();
      pts[i].draw();
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 90) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(79,139,255,${.06 * (1 - d / 90)})`;
          ctx.lineWidth   = .5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  }
  loop();
})();
