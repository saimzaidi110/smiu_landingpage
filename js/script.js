/**
 * ===============================================
 * SMIU Landing Page - JavaScript Functions
 * Author: BSAI Students
 * Version: 1.0
 * ===============================================
 */

// ========== INITIALIZE AOS ANIMATION ==========
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar-custom');
    const scrollBtn = document.getElementById('scrollBtn');
    
    // Navbar background on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide scroll to top button
    if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// ========== UPDATE ACTIVE NAV LINK ==========
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ========== SCROLL TO TOP FUNCTIONALITY ==========
document.getElementById('scrollBtn').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu after clicking
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// ========== CREATE ANIMATED PARTICLES ==========
function createParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size
        const size = Math.random() * 100 + 50;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// ========== COUNTER ANIMATION ==========
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, stepTime);
}

// ========== INTERSECTION OBSERVER FOR COUNTER ==========
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll('.stat-number');
            
            statNumbers.forEach((stat) => {
                const target = parseInt(stat.getAttribute('data-target'));
                setTimeout(() => {
                    animateCounter(stat, target);
                }, 200);
            });
            
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// ========== LAZY LOADING IMAGES ==========
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

// ========== INITIALIZE OBSERVERS ==========
window.addEventListener('load', function() {
    // Create particles
    createParticles();
    
    // Observe stats container
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        counterObserver.observe(statsContainer);
    }
    
    // Observe images for lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
});

// ========== DEPARTMENT CARD TILT EFFECT ==========
const departmentCards = document.querySelectorAll('.department-card');

departmentCards.forEach(card => {
    card.addEventListener('mousemove', handleTilt);
    card.addEventListener('mouseleave', resetTilt);
});

function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
}

function resetTilt(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
}

// ========== GALLERY LIGHTBOX EFFECT (Optional Enhancement) ==========
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        if (img) {
            // You can add a lightbox library here like Fancybox or create custom modal
            console.log('Gallery item clicked:', img.src);
        }
    });
});

// ========== FORM VALIDATION (If you add contact form) ==========
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Add your validation logic here
        const formData = new FormData(form);
        
        // Example: Send data via AJAX
        console.log('Form submitted:', Object.fromEntries(formData));
        
        // Show success message
        alert('Thank you for contacting SMIU!');
        form.reset();
    });
}

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll event
const debouncedScroll = debounce(function() {
    updateActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ========== PREVENT RIGHT CLICK ON IMAGES (Optional) ==========
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', function(e) {
        // Uncomment to disable right-click on images
        // e.preventDefault();
    });
});

// ========== CONSOLE MESSAGE ==========
console.log('%c SMIU Landing Page ', 'background: linear-gradient(135deg, #f7971e 0%, #ffd200 100%); color: #0f2027; font-size: 20px; padding: 10px; font-weight: bold;');
console.log('%c Designed by BSAI Students ', 'background: #0f2027; color: #ffd200; font-size: 14px; padding: 5px;');
console.log('%c Version 1.0 ', 'color: #6c757d; font-size: 12px;');
