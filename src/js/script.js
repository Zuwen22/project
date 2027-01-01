const menu = document.querySelector('.menu');
const hamburger = document.querySelector('.hamburger');
const mobile = window.matchMedia('(max-width: 991px)');

function setMenuOpen(open) {
    menu.classList.toggle('menu_active', open);
    hamburger.classList.toggle('hamburger_active', open);
    hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', () => {
    setMenuOpen(!menu.classList.contains('menu_active'));
});

document.addEventListener('click', (event) => {
    if (!hamburger.contains(event.target) && menu.classList.contains('menu_active')) {
        setMenuOpen(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('menu_active')) {
        setMenuOpen(false);
        hamburger.focus();
    }
});

document.addEventListener('focusin', (event) => {
    if (!event.target.closest('nav') && menu.classList.contains('menu_active')) {
        setMenuOpen(false);
    }
});

mobile.addEventListener('change', () => {
    setMenuOpen(false);
});
