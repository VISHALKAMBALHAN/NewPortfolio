// --- Mobile Menu Function ---
function myMenuFunction() {
    const menu = document.getElementById("myNavMenu");
    menu.classList.toggle("responsive");
}

// --- Dark Mode ---
const body = document.querySelector("body");
const toggleSwitch = document.getElementById("toggle-switch");

toggleSwitch.addEventListener("click", () => {
    body.classList.toggle("dark");
});

// --- Typing Effect ---
try {
    var typingEffect = new Typed(".typedText", {
        strings: ["Designer", "Coder", "Developer"],
        loop: true,
        typeSpeed: 100,
        backSpeed: 80,
        backDelay: 2000,
    });
} catch (e) {
    console.error("Typed.js library not found or failed to initialize.", e);
}


// --- Scroll Animation ---
try {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 2000,
        reset: true
    });

    sr.reveal('.featured-text .hello', { delay: 100 });
    sr.reveal('.featured-name', { delay: 200 });
    sr.reveal('.featured-text .text-info', { delay: 300 });
    sr.reveal('.text-btn', { delay: 400 });
    sr.reveal('.social-icons', { delay: 500 });
    sr.reveal('.featured-image', { delay: 300 });

    sr.reveal('.project-box', { interval: 200 });
    sr.reveal('.top-header', {});

    const srLeft = ScrollReveal({
        origin: 'left',
        distance: '80px',
        duration: 2000,
        reset: true
    });

    srLeft.reveal('.about-me', { delay: 100 });
    srLeft.reveal('.contact-info', { delay: 100 });

    const srRight = ScrollReveal({
        origin: 'right',
        distance: '80px',
        duration: 2000,
        reset: true
    });

    srRight.reveal('.skill', { delay: 100 });

} catch(e) {
    console.error("ScrollReveal library not found or failed to initialize.", e);
}


// --- Active link on scroll ---
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id');

        const link = document.querySelector("#myNavMenu a[href*=" + sectionId + "]");

        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                 document.querySelector('.nav-link.active-link').classList.remove('active-link');
                link.classList.add('active-link');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);