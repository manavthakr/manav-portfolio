/* cursor.js — Custom glow cursor with ring follower */
(function () {
  const cur  = document.getElementById('cur');
  const curR = document.getElementById('cur-r');
  let rx = 0, ry = 0;
  const mouse = { x: 0, y: 0 };

  document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    cur.style.left = e.clientX + 'px';
    cur.style.top  = e.clientY + 'px';
  });

  function animateRing() {
    rx += (mouse.x - rx) * .12;
    ry += (mouse.y - ry) * .12;
    curR.style.left = rx + 'px';
    curR.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, .sk-card, .proj-card, .cert-card, .cl, .mini-stat, .role-tag';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.style.transform  = 'translate(-50%,-50%) scale(2.5)';
      curR.style.transform = 'translate(-50%,-50%) scale(1.6)';
    });
    el.addEventListener('mouseleave', () => {
      cur.style.transform  = 'translate(-50%,-50%) scale(1)';
      curR.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
})();
