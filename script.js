const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

function setMenu(open) {
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('active', open);
    document.body.classList.toggle('overflow-hidden', open);
    if (open) mobileClose.focus();
    else mobileToggle.focus({ preventScroll: true });
}

mobileToggle.setAttribute('aria-controls', mobileMenu.id);
mobileToggle.setAttribute('aria-expanded', 'false');
mobileToggle.addEventListener('click', () => setMenu(true));
mobileMenu.addEventListener('click', event => {
    if (event.target.closest('a, button') || event.target.parentElement === mobileMenu) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('active')) setMenu(false);
});
matchMedia('(min-width: 768px)').addEventListener('change', () => {
    if (mobileMenu.classList.contains('active')) setMenu(false);
});

// ── FAQ Accordion ───────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const isOpen = item.classList.contains('open');

        item.classList.toggle('open');
        button.setAttribute('aria-expanded', !isOpen);
    });
});

const previews = document.querySelectorAll('.viewer button');
const screens = document.querySelectorAll('.screens img');
const descriptions = document.querySelectorAll('.captions span');

function showScreen(index) {
    previews.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === index));
        screens[i].hidden = i !== index;
        descriptions[i].setAttribute('aria-hidden', String(i !== index));
    });
}
previews.forEach((button, index) => button.addEventListener('click', () => showScreen(index)));
