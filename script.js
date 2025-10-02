// Mobile Menu Toggle
const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Typed.js Effect
const typed = new Typed('.multiple-text', {
    strings: ["Frontend Developer", "Web Designer", "Problem Solver"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Scroll Reveal
ScrollReveal().reveal('#home h1, #home p, .social-media', { delay: 200, origin:'bottom', distance:'20px', duration:800 });
ScrollReveal().reveal('#about, #projects, #contact', { delay: 300, origin:'bottom', distance:'20px', duration:800 });
