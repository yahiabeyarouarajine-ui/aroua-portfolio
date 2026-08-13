// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const rail = document.getElementById('rail');
navToggle.addEventListener('click', () => {
  const open = rail.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
rail.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => rail.classList.remove('open'));
});

// Scroll-spy for rail nav
const sections = document.querySelectorAll('main .section, main .hero');
const railLinks = document.querySelectorAll('.rail-list a');

const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      railLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(section => spy.observe(section));

// Ambient node-network canvas in the hero (schema / systems motif)
const canvas = document.getElementById('heroCanvas');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext('2d');
  let width, height, nodes;

  function resize() {
    width = canvas.width = canvas.offsetWidth * devicePixelRatio;
    height = canvas.height = canvas.offsetHeight * devicePixelRatio;
  }

  function makeNodes() {
    const count = Math.max(18, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 42000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    const linkDist = 150 * devicePixelRatio;

    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < linkDist) {
          ctx.strokeStyle = `rgba(46, 107, 103, ${0.14 * (1 - dist / linkDist)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.fillStyle = 'rgba(194, 121, 30, 0.45)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.6 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  resize();
  makeNodes();
  tick();

  window.addEventListener('resize', () => {
    resize();
    makeNodes();
  });
}
