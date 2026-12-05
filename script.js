const openLetter = document.querySelector('#openLetter');
const letter = document.querySelector('#letter');
const playButton = document.querySelector('#playButton');
const playLabel = document.querySelector('#playLabel');
const finalNote = document.querySelector('#finalNote');
const heartButton = document.querySelector('#heartButton');
const heartField = document.querySelector('#heartField');
const progressBar = document.querySelector('#progressBar');
const cursorGlow = document.querySelector('#cursorGlow');

openLetter?.addEventListener('click', () => {
  letter?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  openLetter.innerHTML = '<span>La lettre est ouverte</span><span class="button-arrow" aria-hidden="true">♥</span>';
  openLetter.style.background = '#bb8ddd';
});

playButton?.addEventListener('click', () => {
  const isPlaying = playButton.classList.toggle('is-playing');
  playButton.setAttribute('aria-pressed', String(isPlaying));
  playLabel.textContent = isPlaying ? 'Le signal est lancé…' : 'Lancer le petit signal';
  playButton.querySelector('.play-icon').textContent = isPlaying ? 'Ⅱ' : '▶';
  document.querySelector('.vinyl')?.classList.toggle('vinyl-playing', isPlaying);
  if (isPlaying) {
    finalNote.classList.add('revealed');
    window.setTimeout(() => finalNote.scrollIntoView({ behavior: 'smooth', block: 'center' }), 320);
  }
});

heartButton?.addEventListener('click', () => {
  for (let i = 0; i < 14; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = i % 3 === 0 ? '✦' : '♥';
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.bottom = `${20 + Math.random() * 12}%`;
    heart.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
    heart.style.animationDelay = `${Math.random() * 0.45}s`;
    heartField.appendChild(heart);
    window.setTimeout(() => heart.remove(), 3400);
  }
  heartButton.innerHTML = '<span aria-hidden="true">♥</span> amour envoyé';
});

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${entry.target.dataset.delay || 0}ms`;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));

document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

window.addEventListener('pointermove', (event) => {
  if (!cursorGlow || window.matchMedia('(pointer: coarse)').matches) return;
  cursorGlow.style.opacity = '1';
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
}, { passive: true });
