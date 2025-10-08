// Scroll suave
const links = document.querySelectorAll('nav a');
for (const link of links) {
  link.addEventListener('click', smoothScroll);
}
function smoothScroll(e) {
  e.preventDefault();
  const href = this.getAttribute('href');
  const target = document.querySelector(href);
  target.scrollIntoView({ behavior: 'smooth' });
}

// Acessibilidade
const body = document.body;
const toggleContrast = document.getElementById('toggle-contrast');
const increaseFont = document.getElementById('increase-font');
const decreaseFont = document.getElementById('decrease-font');
const resetFont = document.getElementById('reset-font');
let fontSize = 100;

toggleContrast.addEventListener('click', () => {
  body.classList.toggle('high-contrast');
});

// Ajuste de fonte
increaseFont.addEventListener('click', () => {
  fontSize += 10;
  body.style.fontSize = fontSize + '%';
});
decreaseFont.addEventListener('click', () => {
  fontSize -= 10;
  body.style.fontSize = fontSize + '%';
});
resetFont.addEventListener('click', () => {
  fontSize = 100;
  body.style.fontSize = '100%';
});

// Atalhos de teclado para acessibilidade
document.addEventListener('keydown', function(e) {
  if(e.altKey && e.key === 'c') toggleContrast.click(); // Alt+C
  if(e.altKey && e.key === '+') increaseFont.click();    // Alt++
  if(e.altKey && e.key === '-') decreaseFont.click();    // Alt+-
  if(e.altKey && e.key === '0') resetFont.click();       // Alt+0
});
