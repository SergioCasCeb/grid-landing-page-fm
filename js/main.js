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


// Counter Animation with intersection observer to trigger when the element is in view
if ("IntersectionObserver" in window) {
    let counterObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                let counter = entry.target;
                let target = parseInt(counter.innerText);
                let step = target / 100;
                let current = 0;
                let timer = setInterval(function () {
                    current += step;
                    counter.innerText = Math.floor(current);
                    if (parseInt(counter.innerText) >= target) {
                        clearInterval(timer);
                    }
                }, 10);
                counterObserver.unobserve(counter);
            }
        })
    });

    let stats = document.querySelectorAll('#card-stats');
    stats.forEach(function (stat) {
        counterObserver.observe(stat);
    })
}