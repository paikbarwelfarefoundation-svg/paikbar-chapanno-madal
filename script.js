
const langButton = document.querySelector('.lang-toggle');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

let currentLang = localStorage.getItem('paikbar-lang') || 'bn';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-bn][data-en]').forEach(el => {
    el.textContent = el.dataset[lang];
  });

  if (langButton) {
    langButton.textContent = lang === 'bn' ? 'English' : 'বাংলা';
  }

  localStorage.setItem('paikbar-lang', lang);
}

if (langButton) {
  langButton.addEventListener('click', () => {
    applyLanguage(currentLang === 'bn' ? 'en' : 'bn');
  });
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

applyLanguage(currentLang);
