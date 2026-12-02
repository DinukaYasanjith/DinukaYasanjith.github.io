// Typing effect in the home section
var typed = new Typed(".text", {
    strings: ["Data Science Undergraduate", "Machine Learning Enthusiast", "Full-Stack Developer"],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});

document.addEventListener("DOMContentLoaded", () => {
    // Mobile menu open / close
    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".navbar a");

    menuBtn.addEventListener("click", () => {
        const open = navbar.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open);
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", false);
        });
    });

    // Fade cards in when they scroll into view
    const revealItems = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach(item => revealObserver.observe(item));

    // Highlight the menu link of the section currently on screen
    const sections = document.querySelectorAll("section[id]");
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(section => navObserver.observe(section));
});
