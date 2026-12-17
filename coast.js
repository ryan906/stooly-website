const steps = document.querySelectorAll('.steps button');
const previews = document.querySelectorAll('#demo-preview > div');
steps.forEach((step, index) => step.addEventListener('click', () => {
  steps.forEach((item, i) => {
    item.setAttribute('aria-pressed', String(i === index));
    previews[i].hidden = i !== index;
  });
  if (matchMedia('(max-width:700px)').matches && previews[index].getBoundingClientRect().top > innerHeight * 0.55) {
    previews[index].scrollIntoView({block:'center'});
  }
}));
const forms = document.querySelectorAll('.forms a');
const details = document.querySelectorAll('.detail');
function choose(index) {
  details.forEach((detail, i) => {
    detail.hidden = i !== index;
    forms[i].setAttribute('aria-current', String(i === index));
  });
}
choose(3);
forms.forEach((form, index) => form.addEventListener('click', event => {
  event.preventDefault();
  choose(index);
}));
