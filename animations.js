/* animations.js — Scroll-triggered reveal + animated skill bars */
(function () {
  let barsAnimated = false;

  function animateBars() {
    if (barsAnimated) return;
    barsAnimated = true;
    document.querySelectorAll('.sb-fill[data-w]').forEach(bar => {
      bar.style.width = bar.getAttribute('data-w') + '%';
    });
    document.querySelectorAll('.sb-pct[data-v]').forEach(label => {
      label.textContent = label.getAttribute('data-v') + '%';
    });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        // Trigger bar animation when skills section enters view
        if (entry.target.id === 'skills' || entry.target.closest('#skills')) {
          setTimeout(animateBars, 300);
        }
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Also observe #skills directly for bar trigger
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const barObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setTimeout(animateBars, 300);
    }, { threshold: 0.1 });
    barObs.observe(skillsSection);
  }
})();
