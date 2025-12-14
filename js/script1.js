/**
 * ===============================================
 * SMIU Landing Page - JavaScript Functions
 * Author: BSAI Students
 * Version: 2.0 (With AJAX Implementation)
 * ===============================================
 */

// ========== DEPARTMENTS DATA ==========
const departmentsData = [
    {
        icon: 'fa-brain',
        title: 'Artificial Intelligence',
        description: 'Pioneer the future with our BS Artificial Intelligence program. Learn machine learning, deep learning, neural networks, and AI ethics from industry experts.',
        link: '#'
    },
    {
        icon: 'fa-laptop-code',
        title: 'Computer Science',
        description: 'Master software development, algorithms, cybersecurity, and emerging technologies. Build innovative solutions for tomorrow\'s digital challenges.',
        link: '#'
    },
    {
        icon: 'fa-chart-line',
        title: 'Business Administration',
        description: 'Develop leadership skills and business acumen. Our BBA program covers management, finance, marketing, and entrepreneurship for future business leaders.',
        link: '#'
    },
    {
        icon: 'fa-broadcast-tower',
        title: 'Media & Communication',
        description: 'Train in journalism, broadcasting, digital media, and public relations. Access professional TV and FM radio studios for hands-on experience.',
        link: '#'
    },
    {
        icon: 'fa-leaf',
        title: 'Environmental Sciences',
        description: 'Address global environmental challenges through research in sustainability, conservation, climate change, and ecological management.',
        link: '#'
    },
    {
        icon: 'fa-chalkboard-teacher',
        title: 'Education',
        description: 'Shape the future of education with modern teaching methodologies, educational psychology, and curriculum development expertise.',
        link: '#'
    }
];

// ========== FACILITIES DATA ==========
const facilitiesData = [
    { icon: 'fa-book-reader', name: 'Digital Library', description: 'Extensive collection with thousands of books and digital journal access' },
    { icon: 'fa-desktop', name: 'IT Laboratories', description: 'Advanced computer labs with latest hardware and software' },
    { icon: 'fa-microphone-alt', name: 'Media Studios', description: 'Professional TV and FM radio production facilities' },
    { icon: 'fa-theater-masks', name: 'Auditorium', description: 'Modern venue for academic and cultural events' },
    { icon: 'fa-flask', name: 'Research Labs', description: 'Well-equipped laboratories for scientific research' },
    { icon: 'fa-wifi', name: 'Campus WiFi', description: 'High-speed internet connectivity throughout campus' },
    { icon: 'fa-utensils', name: 'Cafeteria', description: 'Hygienic dining facilities with diverse food options' },
    { icon: 'fa-users', name: 'Student Lounge', description: 'Comfortable spaces for collaboration and relaxation' }
];

// ========== DOM CONTENT LOADED ==========
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// ========== INITIALIZE APPLICATION ==========
function initializeApp() {
    createParticles();
    setupScrollAnimations();
    loadDepartments();
    loadFacilities();
    setupContactForm();
}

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

// ========== SCROLL TO SECTION ==========
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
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
        
        if (targetId === '#') return;
        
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

// ========== SCROLL ANIMATIONS ==========
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Check if it's stats container
                if (entry.target.classList.contains('stats-container')) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach((stat) => {
                        const target = parseInt(stat.getAttribute('data-target'));
                        animateCounter(stat, target);
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));
    
    // Observe stats container
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        observer.observe(statsContainer);
    }
}

// ========== LOAD DEPARTMENTS (AJAX SIMULATION) ==========
function loadDepartments() {
    const container = document.getElementById('departmentsContainer');
    
    // Simulate AJAX loading with setTimeout
    setTimeout(() => {
        departmentsData.forEach((dept, index) => {
            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6 animate-on-scroll';
            col.style.animationDelay = `${index * 0.1}s`;
            
            col.innerHTML = `
                <div class="department-card">
                    <div class="dept-icon">
                        <i class="fas ${dept.icon}"></i>
                    </div>
                    <h3 class="dept-title">${dept.title}</h3>
                    <p class="dept-description">${dept.description}</p>
                    <a href="${dept.link}" class="dept-link">Learn More <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
            
            container.appendChild(col);
        });
        
        // Re-setup scroll animations for new elements
        setupScrollAnimations();
    }, 500);
}

// ========== LOAD FACILITIES (AJAX SIMULATION) ==========
function loadFacilities() {
    const container = document.getElementById('facilitiesContainer');
    
    // Simulate AJAX loading with setTimeout
    setTimeout(() => {
        facilitiesData.forEach((facility, index) => {
            const item = document.createElement('div');
            item.className = 'facility-item animate-on-scroll';
            item.style.animationDelay = `${index * 0.1}s`;
            
            item.innerHTML = `
                <div class="facility-icon-wrapper">
                    <i class="fas ${facility.icon}"></i>
                </div>
                <h4 class="facility-name">${facility.name}</h4>
                <p class="facility-desc">${facility.description}</p>
            `;
            
            container.appendChild(item);
        });
        
        // Re-setup scroll animations for new elements
        setupScrollAnimations();
    }, 500);
}

// ========== CONTACT FORM SUBMISSION (AJAX) ==========
function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const btnText = document.getElementById('btnText');
        const btnLoader = document.getElementById('btnLoader');
        const formMessage = document.getElementById('formMessage');
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Show loader
        btnText.textContent = 'Sending...';
        btnLoader.classList.remove('d-none');
        
        // Simulate AJAX request
        // In real application, replace this with actual AJAX call
        setTimeout(() => {
            // Simulate successful submission
            console.log('Form Data:', formData);
            
            // Hide loader
            btnText.textContent = 'Send Message';
            btnLoader.classList.add('d-none');
            
            // Show success message
            formMessage.className = 'mt-3 success';
            formMessage.innerHTML = '<i class="fas fa-check-circle me-2"></i>Thank you for contacting SMIU! We will get back to you soon.';
            
            // Reset form
            form.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
            
        }, 2000);
        
        /* 
        // REAL AJAX IMPLEMENTATION (Uncomment when backend is ready)
        fetch('your-api-endpoint.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            btnText.textContent = 'Send Message';
            btnLoader.classList.add('d-none');
            
            if (data.success) {
                formMessage.className = 'mt-3 success';
                formMessage.innerHTML = '<i class="fas fa-check-circle me-2"></i>' + data.message;
                form.reset();
            } else {
                formMessage.className = 'mt-3 error';
                formMessage.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>' + data.message;
            }
        })
        .catch(error => {
            btnText.textContent = 'Send Message';
            btnLoader.classList.add('d-none');
            formMessage.className = 'mt-3 error';
            formMessage.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Something went wrong. Please try again.';
        });
        */
    });
}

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

// Observe images for lazy loading
window.addEventListener('load', function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
});

// ========== CONSOLE MESSAGE ==========
console.log('%c SMIU Landing Page ', 'background: linear-gradient(135deg, #f7971e 0%, #ffd200 100%); color: #0f2027; font-size: 20px; padding: 10px; font-weight: bold;');
console.log('%c Designed by BSAI Students ', 'background: #0f2027; color: #ffd200; font-size: 14px; padding: 5px;');
console.log('%c Version 2.0 - Pure CSS Animations + AJAX ', 'color: #6c757d; font-size: 12px;');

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
