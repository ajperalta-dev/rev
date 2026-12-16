'use strict';
const screens = [...document.querySelectorAll('.screen')];
const overlay = document.getElementById('overlay');
const sheet = document.querySelector('.sheet');
const status = document.getElementById('stage-status');
let timers = [];
let previousFocus;

function showScreen(id) {
  for (const screen of screens) {
    const active = screen.id === id;
    screen.classList.toggle('active', active);
    screen.setAttribute('aria-hidden', String(!active));
    screen.inert = !active;
  }
  status.textContent = { splash: 'Abriendo demostración', login: 'Inicio de sesión simulado', account: 'Cuenta de demostración' }[id];
}

function openRestriction() {
  previousFocus = document.activeElement;
  overlay.hidden = false;
  document.getElementById('account').inert = true;
  document.getElementById('understood').focus({ preventScroll: true });
}

function closeRestriction() {
  overlay.hidden = true;
  document.getElementById('account').inert = false;
  const target = previousFocus instanceof HTMLElement && previousFocus.closest('#account') ? previousFocus : document.getElementById('show-restriction');
  target.focus({ preventScroll: true });
}

function start() {
  timers.forEach(clearTimeout);
  overlay.hidden = true;
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  showScreen('splash');
  timers = [
    setTimeout(() => showScreen('login'), 1100),
    setTimeout(() => showScreen('account'), 3200),
    setTimeout(openRestriction, 3700),
  ];
}

document.getElementById('understood').addEventListener('click', closeRestriction);
document.getElementById('show-restriction').addEventListener('click', openRestriction);
document.getElementById('replay').addEventListener('click', start);
sheet.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeRestriction();
  if (event.key === 'Tab') {
    event.preventDefault();
    document.getElementById('understood').focus();
  }
});

// Preload both backgrounds before beginning the timed sequence.
Promise.all([...document.images].map(img => img.decode().catch(() => {}))).then(start);
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
