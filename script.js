/* =========================
   Sticky Navbar
========================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }

});


/* =========================
   Reveal Sections Animation
========================= */

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (sectionTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);
revealSections();


/* =========================
   Active Navigation Link
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active-link");
        }

    });

});


/* =========================
   Animated Statistics Counter
========================= */

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            if (count < target) {

                count += speed;

                counter.innerText =
                    Math.ceil(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

};

const statsSection =
document.querySelector(".stats-container");

if (statsSection) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounter();

                observer.disconnect();

            }

        });

    });

    observer.observe(statsSection);

}


/* =========================
   Typing Effect
========================= */

const typingText =
document.querySelector(".typing-text");

if (typingText) {

    const words = [
        "Full Stack Developer",
        "Java Developer",
        "Spring Boot Developer",
        "Problem Solver"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord =
        words[wordIndex];

        if (!isDeleting) {

            typingText.textContent =
            currentWord.substring(
                0,
                charIndex++
            );

            if (charIndex >
                currentWord.length) {

                isDeleting = true;

                setTimeout(
                    typeEffect,
                    1500
                );

                return;
            }

        } else {

            typingText.textContent =
            currentWord.substring(
                0,
                charIndex--
            );

            if (charIndex < 0) {

                isDeleting = false;

                wordIndex =
                (wordIndex + 1)
                % words.length;
            }

        }

        setTimeout(
            typeEffect,
            isDeleting ? 60 : 120
        );

    }

    typeEffect();

}


/* =========================
   Scroll Progress Bar
========================= */

window.addEventListener("scroll", () => {

    const scrollTop =
    document.documentElement.scrollTop;

    const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const scrollPercent =
    (scrollTop / scrollHeight) * 100;

    const progressBar =
    document.getElementById("progress-bar");

    if (progressBar) {
        progressBar.style.width =
        scrollPercent + "%";
    }

});


/* =========================
   Back To Top Button
========================= */

const topBtn =
document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.display =
            "flex";

        } else {

            topBtn.style.display =
            "none";

        }

    });

    topBtn.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================
   Footer Current Year
========================= */

const year =
document.getElementById("year");

if (year) {

    year.textContent =
    new Date().getFullYear();

}