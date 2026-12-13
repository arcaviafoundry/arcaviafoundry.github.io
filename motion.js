const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Footer'daki yıl
for (const element of document.querySelectorAll('[data-year]')) {
  element.textContent = new Date().getFullYear();
}

// Yapışkan header: aşağı kaydırınca gizle, yukarı kaydırınca göster
const header = document.querySelector('.site-header');
let lastY = window.scrollY;
let ticking = false;
function updateHeader() {
  const y = window.scrollY;
  const height = header.offsetHeight;
  header.classList.toggle('is-scrolled', y > 8);
  if (y > height * 2 && y > lastY + 4 && !header.contains(document.activeElement)) {
    header.classList.add('is-hidden');
  } else if (y < lastY - 4 || y <= height) {
    header.classList.remove('is-hidden');
  }
  lastY = y;
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateHeader);
  }
}, { passive: true });
header.addEventListener('focusin', () => header.classList.remove('is-hidden'));

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');

  const targets = document.querySelectorAll('.games-head, .game-card');
  targets.forEach((element, index) => {
    // Kartlar aynı satırda sırayla belirsin
    element.style.setProperty('--delay', (index % 3) * 90 + 'ms');
  });

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((element) => observer.observe(element));
}
