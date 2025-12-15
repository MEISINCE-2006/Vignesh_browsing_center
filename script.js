const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const heroSection = document.querySelector('.hero');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const carouselIndicators = document.querySelectorAll('.indicator');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal-close');
const modalBtn = document.querySelector('.modal-btn');
const contactForm = document.querySelector('.contact-form');
const counters = document.querySelectorAll('.counter');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
let isScrolling = false;
function toggleNav() {
    navMenu.classList.toggle('active');
}
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        isScrolling = true;
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        setTimeout(() => {
            isScrolling = false;
        }, 1000);
    }
}
function updateNavbar() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
function showSlide(index) {
    carouselSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    carouselIndicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
    currentSlide = index;
}
function nextSlide() {
    currentSlide = (currentSlide + 1) % carouselSlides.length;
    showSlide(currentSlide);
}
function prevSlide() {
    currentSlide = (currentSlide - 1 + carouselSlides.length) % carouselSlides.length;
    showSlide(currentSlide);
}
function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}
function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            counter.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            counter.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}
function createObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                if (entry.target.classList.contains('counter')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.feature-card, .service-card, .stat').forEach(card => {
        observer.observe(card);
    });
    counters.forEach(counter => {
        observer.observe(counter);
    });
}
function validateForm(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    if (!name || name.length < 2) {
        showError('Please enter a valid name (at least 2 characters)');
        return false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Please enter a valid email address');
        return false;
    }
    if (!message || message.length < 10) {
        showError('Please enter a message (at least 10 characters)');
        return false;
    }
    return true;
}
function showError(message) {
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #dc2626;
        background: #fef2f2;
        border: 1px solid #fecaca;
        padding: 12px;
        border-radius: 5px;
        margin-bottom: 1rem;
        font-size: 0.9rem;
    `;
    contactForm.insertBefore(errorDiv, contactForm.firstChild);
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}
function showSuccess(message) {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        color: #059669;
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        padding: 12px;
        border-radius: 5px;
        margin-bottom: 1rem;
        font-size: 0.9rem;
    `;
    contactForm.insertBefore(successDiv, contactForm.firstChild);
    contactForm.reset();
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
    updateThemeIcon();
}
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}
function updateThemeIcon() {
    if (themeIcon) {
        themeIcon.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    }
}
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    showSlide(0);
    createObserver();
    setInterval(nextSlide, 5000);
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            smoothScroll(target);
        });
    });
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });
    if (modalBtn) modalBtn.addEventListener('click', openModal);
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            if (validateForm(formData)) {
                showSuccess('Thank you for your message! We\'ll get back to you soon.');
            }
        });
    }
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        updateNavbar();
    }
});
document.addEventListener('keydown', (e) => {
    if (modal && modal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeModal();
        }
    }
});e