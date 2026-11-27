const navBtn = document.getElementById('nav-btn');
const navigation = document.getElementById('navigation');
const mask = document.getElementById('mask');
const body = document.querySelector('body');

navBtn.addEventListener('click', () => {
    navBtn.classList.toggle('nav-btn--active');
    navigation.classList.toggle('mobile-nav--open');
    mask.classList.toggle('mask--open');
    body.classList.toggle('no-scroll');
});