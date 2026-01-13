/* Mobile Menu Toggle */
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

/* Active Navigation Link on Scroll */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            let activeLink = document.querySelector(`header nav a[href*="${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
    
    /* Close mobile menu when scrolling */
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

/* Smooth Scroll for Navigation Links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            /* Close mobile menu after clicking */
            menuIcon.classList.remove('fa-xmark');
            navbar.classList.remove('active');
        }
    });
});

/* ScrollReveal Animations */
ScrollReveal({
    distance: '60px',
    duration: 2000,
    delay: 200,
    reset: false
});

/* Home Section Animations */
ScrollReveal().reveal('.greeting, .name', { 
    origin: 'left',
    interval: 200
});

ScrollReveal().reveal('.role-container, .description', { 
    origin: 'left',
    interval: 100,
    delay: 400
});

ScrollReveal().reveal('.cta-group, .social-links', { 
    origin: 'bottom',
    interval: 100,
    delay: 600
});

ScrollReveal().reveal('.avatar-container', { 
    origin: 'right',
    delay: 300
});

ScrollReveal().reveal('.floating-badge', { 
    origin: 'right',
    interval: 200,
    delay: 600
});

/* Section Headers */
ScrollReveal().reveal('.section-header', { 
    origin: 'top',
    distance: '30px'
});

/* About Section */
ScrollReveal().reveal('.about-image', { 
    origin: 'left',
    delay: 300
});

ScrollReveal().reveal('.about-text', { 
    origin: 'right',
    interval: 100,
    delay: 300
});

ScrollReveal().reveal('.stat-item', { 
    origin: 'bottom',
    interval: 150,
    delay: 500
});

/* Experience Section */
ScrollReveal().reveal('.timeline-item', { 
    origin: 'left',
    interval: 200,
    delay: 200
});

/* Projects Section */
ScrollReveal().reveal('.project-card', { 
    origin: 'bottom',
    interval: 150,
    delay: 200
});

/* Skills Section */
ScrollReveal().reveal('.skills-category-card', { 
    origin: 'bottom',
    interval: 200,
    delay: 200
});

/* Contact Section */
ScrollReveal().reveal('.contact-info-card', { 
    origin: 'left',
    delay: 200
});

ScrollReveal().reveal('.contact-form-card', { 
    origin: 'right',
    delay: 300
});

/* Typed.js - Animated Role Text */
const typed = new Typed('.multiple-text', {
    strings: [
        'Project Manager',
        'Frontend Developer',
        'Technical Writer',
        'Agile Practitioner'
    ],
    typeSpeed: 80,
    backSpeed: 60,
    backDelay: 1500,
    loop: true,
    smartBackspace: true
});

/* Form Submission Handler */
const contactForm = document.querySelector('.contact-form-card');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        emailjs.sendForm(
            "service_6ywf9xo",   //SERVICE ID 
            "template_6j72fqe", //EmailJS Template ID
            contactForm,
            "UqIUb_PxE-o-BIWBx"   //Public Key
        )
        .then(() => {
            alert("Message sent successfully! I will contact you soon.");
            contactForm.reset();
        })
        .catch((error) => {
            alert("Message failed to send. Try again!");
            console.error("EmailJS Error:", error);
        });
    });
}

/* Add dynamic year to footer */
const footerYear = document.querySelector('.footer-content p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} Areeba Tariq. All rights reserved.`;
}

/* Intersection Observer for fade-in effects on scroll */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

/* Add loading animation to images */
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('load', () => {
        img.style.opacity = '1';
    });
});

/* Add hover effect to project cards */
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.zIndex = '1';
    });
});

/* Parallax effect for home section */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-badge');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

/* Add active state to timeline items on scroll */
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.5
});

timelineItems.forEach(item => {
    timelineObserver.observe(item);
});

console.log('🚀 Portfolio loaded successfully!');