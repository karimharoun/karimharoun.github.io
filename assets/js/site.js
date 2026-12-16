const root = document.documentElement;
const themeButton = document.querySelector('#light-toggle');
function updateThemeButton() {
  themeButton.setAttribute('aria-pressed', root.dataset.theme === 'dark');
}
updateThemeButton();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeButton();
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

const menuButton = document.querySelector('.navbar-toggler');
function showMenu(open) {
  menuButton.classList.toggle('collapsed', !open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => showMenu(menuButton.classList.contains('collapsed')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menuButton.classList.contains('collapsed')) {
    showMenu(false);
    menuButton.focus();
  }
});

const progress = document.querySelector('progress');
function updateProgress() {
  const height = root.scrollHeight - root.clientHeight;
  progress.value = height > 0 ? window.scrollY / height : 0;
}
window.addEventListener('scroll', updateProgress, { passive: true });
new ResizeObserver(updateProgress).observe(document.body);
