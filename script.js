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

        // Close all other items
        document.querySelectorAll('.faq-item.open').forEach(openItem => {
            if (openItem !== item) {
                openItem.classList.remove('open');
                openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            }
        });

        // Toggle current
        item.classList.toggle('open');
        button.setAttribute('aria-expanded', !isOpen);
    });
});

const previews = document.querySelectorAll('.viewer button');
const screens = document.querySelectorAll('.screens img');
const descriptions = [
    document.querySelector('.viewer p')?.textContent,
    'This scan shows Type 4 on the Bristol Stool Scale. The entry also records the color and texture.',
    'The 30-day chart shows how Alex’s score changed from one day to the next.'
];

function showScreen(index) {
    previews.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === index));
        screens[i].hidden = i !== index;
    });
    document.querySelector('.viewer p').textContent = descriptions[index];
}
previews.forEach((button, index) => button.addEventListener('click', () => showScreen(index)));
