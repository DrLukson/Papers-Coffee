const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const isOpen = navLinks.style.display === 'flex';
  navLinks.style.display = isOpen ? 'none' : 'flex';
  navLinks.style.position = 'fixed';
  navLinks.style.top = '0';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.bottom = '0';
  navLinks.style.background = 'var(--paper)';
  navLinks.style.flexDirection = 'column';
  navLinks.style.alignItems = 'center';
  navLinks.style.justifyContent = 'center';
  const ul = navLinks.querySelector('ul');
  ul.style.flexDirection = 'column';
  ul.style.alignItems = 'center';
  ul.style.gap = '28px';
});

document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  if (window.innerWidth <= 920) {
    navLinks.style.display = 'none';
  }
}));

const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.style.borderColor = window.scrollY > 40 ? 'var(--line)' : 'transparent';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));