const toggle = document.getElementById('toggle');
const navigation = document.getElementById('navigation');
document.documentElement.classList.add('js');
function setMenu(open) {
  navigation.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.addEventListener('pageshow', () => setMenu(false));
