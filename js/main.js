const body = document.querySelector('body');
const html = document.documentElement;

const navBtn = document.getElementById('nav-btn');
const navigation = document.getElementById('navigation');
const navLinks = document.querySelectorAll('.nav__link');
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


//Todo: Add focus trap for navigation when opened. In order to implement this, it still needs to be fixed and tested.
// navigation.addEventListener('keydown', (event) => {
//     if (event.key !== 'Tab') return;
//     const firstEl = navLinks[0];
//     const lastEl = navLinks[navLinks.length - 1];

//     if (document.activeElement === lastEl && isTab(event)) {
//         // Shift focus to the first item
//         firstEl.focus();
//     }

//     if (document.activeElement === firstEl && isShiftTab(event)) {
//         // Shift focus to the last item
//         lastEl.focus();
//     }
// })

// function isTab(event) {
//     return !event.shiftKey && event.key === 'Tab'
// }

// function isShiftTab(event) {
//     return event.shiftKey && event.key === 'Tab'
// }

// Counter Animation with intersection observer to trigger when the element is in view
if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                let counter = entry.target;
                const counterValue = counter.dataset.value;
                const target = Number(counterValue);
                const isInt = Number.isInteger(target);

                //******Simple version with a linear animation******/
                // let step = target / 100;
                // let current = 0;
                // let timer = setInterval(function () {
                //     current += step;

                //     //If the target is an integer increase value by whole numbers, if not increase by decimal numbers
                //     if (isInt) {
                //         counter.innerText = Math.floor(current);
                //     } else {
                //         counter.innerText = Number(current.toFixed(1));
                //     }
                //     if (counter.innerText >= target) {
                //         //At the end of the loop set the counter to the target value to avoid any rounding issues
                //         counter.innerText = target;
                //         clearInterval(timer);
                //     }
                // }, 10);
                // counterObserver.unobserve(counter);

                //*********Eased animation version*********/
                const duration = 3000;
                const startTime = performance.now();

                function animate(timestamp) {
                    const progress = Math.min(
                        (timestamp - startTime) / duration,
                        1
                    );
                    const easedProgress = 1 - Math.pow(1 - progress, 3);
                    const current = target * easedProgress;

                    // Keep integer counters whole and show one decimal for non-integers.
                    if (isInt) {
                        counter.innerText = Math.floor(current);
                    } else {
                        counter.innerText = Number(current.toFixed(1));
                    }

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        // Set the exact target at the end to avoid rounding issues.
                        counter.innerText = target;
                    }
                }

                requestAnimationFrame(animate);
                counterObserver.unobserve(counter);
            }
        });
    });


    const stats = document.querySelectorAll('.card-stats');
    stats.forEach(function (stat) {
        counterObserver.observe(stat);
    })
}