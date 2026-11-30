const body = document.querySelector('body');
const html = document.documentElement;

const navBtn = document.getElementById('nav-btn');
const navigation = document.getElementById('navigation');
const mask = document.getElementById('mask');
const main = document.getElementById('main');
const footer = document.getElementById('footer');

const setMenuOpen = (isOpen) => {
    navigation.classList.toggle('mobile-nav--open', isOpen);
    navBtn.classList.toggle('nav-btn--active', isOpen);
    navBtn.setAttribute('aria-expanded', String(isOpen));
    navigation.inert = !isOpen;
    mask.classList.toggle('mask--open', isOpen);
    html.classList.toggle('no-scroll', isOpen);
    body.classList.toggle('no-scroll', isOpen);
    main.inert = isOpen;
    footer.inert = isOpen;
};

navBtn.addEventListener('click', () => {
    setMenuOpen(!navigation.classList.contains('mobile-nav--open'));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' &&
        navigation.classList.contains('mobile-nav--open')) {
        setMenuOpen(false);
        navBtn.focus();
    }
});