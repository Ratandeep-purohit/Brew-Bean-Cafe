// DOM Elements
const navbar = document.querySelector('.navbar');
const mobileBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

// 1. Sticky Navbar Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Check for dark-nav requirement (for pages other than home which might need solid nav initially)
// In this design, internal pages have a header image too, so sticky nav works same way.
// However, if we wanted to enforce styling on non-home pages immediately:
if (window.location.pathname.includes('index.html') === false && window.location.pathname !== '/') {
    // Optional: could add specific logic if internal pages didn't have hero images
    // navbar.classList.add('dark-nav'); 
}

// 2. Mobile Menu Toggle
mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle Icon
    const icon = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        navbar.classList.add('scrolled'); // Ensure background is visible when menu opens
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        if (window.scrollY <= 50) {
            navbar.classList.remove('scrolled');
        }
    }
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});


// 3. Scroll Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Select elements to animate
const animatedElements = document.querySelectorAll(
    '.fade-in, .fade-in-up, .fade-in-left, .fade-in-right'
);

animatedElements.forEach(el => {
    observer.observe(el);
});

// 4. Active Link Highlight (Simple implementation based on URL)
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navLinksItems.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
