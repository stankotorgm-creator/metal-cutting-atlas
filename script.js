const links = [...document.querySelectorAll('[data-screen]')];
const screens = [...document.querySelectorAll('.screen')];

function displayScreen() {
  const requested = location.hash.slice(1);
  const current = screens.some(screen => screen.id === requested) ? requested : 'overview';
  screens.forEach(screen => { screen.hidden = screen.id !== current; });
  links.forEach(link => {
    if (link.dataset.screen === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', displayScreen);
displayScreen();

document.getElementById('task-filter').addEventListener('change', event => {
  const value = event.target.value;
  document.querySelectorAll('#tasks tbody tr').forEach(row => {
    row.hidden = value !== 'all' && row.dataset.kind !== value;
  });
});
