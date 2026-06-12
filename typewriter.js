/* typewriter.js — Cycling typewriter effect for hero role text */
(function () {
  const roles = [
    'Frontend Engineer',
    'Business Analyst',
    'ReactJS Developer',
    'Python Developer',
    'Technical Account Manager',
    'Full-Stack Builder'
  ];

  let ri  = 0;   // role index
  let ci  = 0;   // char index
  let del = false;
  const el = document.getElementById('typed');

  if (!el) return;

  function type() {
    const role = roles[ri];
    if (!del) {
      el.textContent = role.slice(0, ++ci);
      if (ci === role.length) {
        del = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = role.slice(0, --ci);
      if (ci === 0) {
        del = false;
        ri  = (ri + 1) % roles.length;
      }
    }
    setTimeout(type, del ? 55 : 85);
  }

  type();
})();
