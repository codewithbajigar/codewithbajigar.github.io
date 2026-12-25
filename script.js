// Elements
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");
const themeBtn = document.getElementById("theme-btn");
const typingText = document.getElementById("typing-text");

// Mobile navigation
function closeMenu() {
    if (!navbar || !menuBtn) return;

    navbar.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");

    const icon = menuBtn.querySelector("i");

    if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}

if (menuBtn && navbar) {
    menuBtn.setAttribute("aria-controls", "navbar");
    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("show");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }
    });

    navLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            navbar.classList.contains("show") &&
            !navbar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

// Highlight the navigation link for the visible section
const pageSections = document.querySelectorAll("section[id]");

function updateActiveLink() {
    let currentSection = "";

    pageSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 160) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);
    });
}

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

window.addEventListener("load", updateActiveLink);

// Dynamic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Contact form: open the user's email application
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name =
            document.getElementById("name")?.value.trim() || "";

        const email =
            document.getElementById("email")?.value.trim() || "";

        const subject =
            document.getElementById("subject")?.value.trim() || "";

        const message =
            document.getElementById("message")?.value.trim() || "";

        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

        const mailtoLink =
            `mailto:codewithbajigar@gmail.com?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
    });
}

// Scroll reveal
const revealElements = document.querySelectorAll(
    ".section, .home-content, .home-image"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("active");
    });
}

// Typing animation
if (typingText) {
    const roles = [
        "Java Developer",
        "Full Stack Developer",
        "Web Developer",
        "BCA Student"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (deleting) {
            charIndex--;
            typingText.textContent =
                currentRole.substring(0, charIndex);
        } else {
            charIndex++;
            typingText.textContent =
                currentRole.substring(0, charIndex);
        }

        if (!deleting && charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

        if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

        setTimeout(typeEffect, deleting ? 55 : 95);
    }

    typeEffect();
}

// Dark / light theme
if (themeBtn) {
    const themeIcon = themeBtn.querySelector("i");

    function applyTheme(theme) {
        const isLight = theme === "light";

        document.body.classList.toggle("light-theme", isLight);

        if (themeIcon) {
            themeIcon.className = isLight
                ? "fas fa-sun"
                : "fas fa-moon";
        }

        themeBtn.setAttribute(
            "aria-label",
            isLight
                ? "Switch to dark theme"
                : "Switch to light theme"
        );
    }

    const savedTheme = localStorage.getItem("theme");

    applyTheme(savedTheme === "light" ? "light" : "dark");

    themeBtn.addEventListener("click", () => {
        const isCurrentlyLight =
            document.body.classList.contains("light-theme");

        const nextTheme = isCurrentlyLight ? "dark" : "light";

        applyTheme(nextTheme);
        localStorage.setItem("theme", nextTheme);
    });
}