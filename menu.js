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

function showCard(id) {
  if (!cards.length) return;              // page sans cartes (accueil…)
  let target = id ? document.getElementById(id) : null;
  if (!target || !target.matches('section.card')) target = cards[0];

  cards.forEach(c => c.hidden = (c !== target));
  subLinks.forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + target.id));
}

// Au chargement (ex. arrivée depuis le menu sur career.html#pep)
showCard(location.hash.slice(1));
// À chaque clic sur un sous-onglet
window.addEventListener('hashchange', () => showCard(location.hash.slice(1)));
