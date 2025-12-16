// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');

mobileMenuBtn.addEventListener('click', () => {
    const isActive = mobileMenu.classList.toggle('active');
    if (isActive) {
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    } else {
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
});

// Close mobile menu when a link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Subscribe form
const subscribeForm = document.getElementById('subscribe-form');
const successMessage = document.getElementById('success-message');
const emailInput = document.getElementById('email-input');
const subscribeAnotherBtn = document.getElementById('subscribe-another');

subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (emailInput.value) {
        setTimeout(() => {
            subscribeForm.style.display = 'none';
            successMessage.classList.add('active');
        }, 500);
    }
});

subscribeAnotherBtn.addEventListener('click', () => {
    subscribeForm.style.display = 'flex';
    successMessage.classList.remove('active');
    emailInput.value = '';
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
