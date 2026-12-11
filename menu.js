// ===== MENU HAMBURGER =====
const burger = document.querySelector('.burger');
const nav = document.getElementById('navbar');

function closeMenu() {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
  burger.textContent = '☰';
}

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? '✕' : '☰';
});

// Sur téléphone : refermer le menu après un clic sur un lien
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// ===== SOUS-ONGLETS : une seule carte visible =====
const cards = document.querySelectorAll('.page-right section.card');
const subLinks = document.querySelectorAll('.subnav a');

const photo = document.querySelector('.page-photo');
const defaultPhoto = photo ? { src: photo.getAttribute('src'), alt: photo.alt } : null;

function showCard(id) {
  if (!cards.length || !subLinks.length) return;   // pas de sous-onglets = tout afficher
  let target = id ? document.getElementById(id) : null;
  if (!target || !target.matches('section.card')) target = cards[0];

  cards.forEach(c => c.hidden = (c !== target));
  subLinks.forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + target.id));

  // Photo de gauche propre à la carte (sinon photo par défaut de la page)
  if (photo) {
    photo.src = target.dataset.photo || defaultPhoto.src;
    photo.alt = target.dataset.alt || defaultPhoto.alt;
  }
}

// Au chargement (ex. arrivée depuis le menu sur career.html#pep)
showCard(location.hash.slice(1));
// À chaque clic sur un sous-onglet
window.addEventListener('hashchange', () => showCard(location.hash.slice(1)));
