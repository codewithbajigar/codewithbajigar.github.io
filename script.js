
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");

// Mobile menu
menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// Close menu after clicking a link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");

        menuBtn.querySelector("i").classList.remove("fa-xmark");
        menuBtn.querySelector("i").classList.add("fa-bars");
    });
});

// Active navigation link while scrolling
window.addEventListener("scroll", () => {
    let currentSection = "";

    document.querySelectorAll("section[id]").forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});

// Dynamic copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: open the user's email application
document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailtoLink = `mailto:codewithbajigar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
});
// Scroll Reveal
const revealElements = document.querySelectorAll(
    ".section, .home-content, .home-image"
);

function revealOnScroll() {
    revealElements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            element.classList.add("active");
        }
    });
}

revealElements.forEach(element => {
    element.classList.add("reveal");
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
// Typing Animation
const roles = [
    "Java Developer",
    "Full Stack Developer",
    "Web Developer",
    "BCA Student"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        typingText.textContent = currentRole.substring(0, charIndex--);
    } else {
        typingText.textContent = currentRole.substring(0, charIndex++);
    }

    if (!deleting && charIndex === currentRole.length + 1) {
        deleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();

// Dark / Light Theme
const themeBtn = document.getElementById("theme-btn");
const themeIcon = themeBtn.querySelector("i");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeIcon.className = isLight
        ? "fas fa-sun"
        : "fas fa-moon";

    localStorage.setItem("theme", isLight ? "light" : "dark");
});

// Remember selected theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
    themeIcon.className = "fas fa-sun";
}