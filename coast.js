const menu = document.querySelector('.menu');
document.addEventListener('click', event => {
  if (menu.open && !event.target.closest('.menu summary')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const steps = [...document.querySelectorAll('.steps button')];
function showFeature(selected) {
  for (const button of steps) {
    const active = selected === button;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}
if (steps.length) {
  showFeature(steps[0]);
  document.querySelector('.showcase').classList.add('enhanced');
  steps.forEach(button => button.addEventListener('click', () => showFeature(button)));
}

const types = [...document.querySelectorAll('.forms a')];
function choose(selected) {
  for (const type of types) {
    const active = type === selected;
    type.setAttribute('aria-current', String(active));
    document.getElementById(type.hash.slice(1)).hidden = !active;
  }
}
if (types.length) {
  choose(types.find(type => type.hash === location.hash) || types[3]);
  types.forEach(type => type.addEventListener('click', event => {
    event.preventDefault();
    choose(type);
  }));
}
