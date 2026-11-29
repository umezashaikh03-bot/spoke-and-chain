// Mobile menu
const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// Open or closed badge (Sun closed, Sat 9-16, Mon-Fri 8-18)
(function () {
  const el = document.getElementById('status'), d = new Date(), day = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
  const hours = day === 0 ? null : day === 6 ? [9, 16] : [8, 18];
  const open = hours && h >= hours[0] && h < hours[1];
  el.textContent = open ? 'Open now' : 'Closed right now';
  el.classList.toggle('open', !!open);
})();

// Form validation
const form = document.getElementById('form'), ok = document.getElementById('ok');
const rules = {
  name: v => v.trim() ? '' : 'Enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address, like name@example.com.',
  msg: v => v.trim().length >= 10 ? '' : 'Describe the problem in at least 10 characters.'
};
function check(id) {
  const input = form.elements[id], msg = rules[id](input.value);
  form.querySelector(`[data-for="${id}"]`).textContent = msg;
  input.setAttribute('aria-invalid', !!msg);
  return !msg;
}
Object.keys(rules).forEach(id => form.elements[id].addEventListener('blur', () => check(id)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const valid = Object.keys(rules).map(check).every(Boolean);
  ok.textContent = valid ? `Thanks, ${form.elements.name.value.trim()}. We will reply within one working day.` : '';
  if (valid) form.reset();
});
