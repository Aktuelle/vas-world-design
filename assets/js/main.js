/**
 * VAS World Design - Portfolio Website
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render all dynamic content first
    renderContent();

    // 2. Initialize functions dependent on DOM elements
    initNavigation();
    initSmoothScroll();
    initHeaderScroll();
    initTestimonialSlider();
    initFormValidation();
    initAOS();
    initLightbox();
    initWebProjectsFilter();
    initCopyright();
    initThemeToggle();
});

/**
 * specific theme toggle
 */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = toggleBtn.querySelector('i');
    const body = document.body;

    // Check localStorage
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }

    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-mode');

        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            localStorage.setItem('theme', 'dark');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });
}

/**
 * Dynamic Copyright Year
 */
function initCopyright() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

/**
 * Render Data from data.js
 */
function renderContent() {
    // Check if data exists
    if (typeof portfolioData === 'undefined' || typeof projectsData === 'undefined' || typeof testimonialsData === 'undefined') {
        console.error('Data not loaded. Make sure data.js is included.');
        return;
    }

    // Helper: Create Image with Skeleton and WebP support
    const createImageHTML = (src, alt, fallback = null) => {
        // Use fallback if provided (for WebP support)
        const sourceWebp = src.endsWith('.webp') ? src : null;
        const sourceFallback = fallback || src;
        
        if (sourceWebp) {
            return `
                <div class="skeleton">
                    <picture>
                        <source srcset="${sourceWebp}" type="image/webp">
                        <img src="${sourceFallback}" alt="${alt}" loading="lazy" onload="this.parentElement.parentElement.classList.remove('skeleton'); this.style.opacity='1'" style="opacity: 0; transition: opacity 0.3s ease;">
                    </picture>
                </div>
            `;
        } else {
            return `
                <div class="skeleton">
                    <img src="${src}" alt="${alt}" loading="lazy" onload="this.parentElement.classList.remove('skeleton'); this.style.opacity='1'" style="opacity: 0; transition: opacity 0.3s ease;">
                </div>
            `;
        }
    };

    // --- Render Featured Work (First 4 items) ---
    const workGrid = document.getElementById('work-grid');
    if (workGrid) {
        // Take first 4 items from portfolioData
        const featuredWork = portfolioData.slice(0, 4);

        workGrid.innerHTML = featuredWork.map(item => `
            <div class="work-item">
                <div class="work-image">
                    ${createImageHTML(item.image, item.title, item.fallback)}
                    <div class="work-overlay">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- Render Portfolio Gallery ---
    const portfolioGrid = document.getElementById('portfolio-grid');
    if (portfolioGrid) {
        portfolioGrid.innerHTML = portfolioData.map((item, index) => `
            <div class="portfolio-item" data-category="${item.category || 'all'}" data-lightbox="portfolio-${index}">
                <div class="portfolio-image">
                    ${createImageHTML(item.image, item.title, item.fallback)}
                    <div class="portfolio-overlay">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <div class="lightbox-trigger">
                            <i class="fas fa-expand-alt"></i>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- Render Web Projects ---
    const webProjectsGrid = document.getElementById('web-projects-grid');
    if (webProjectsGrid) {
        webProjectsGrid.innerHTML = projectsData.map(project => `
            <div class="web-project-item" data-category="${project.category}">
                <div class="project-image">
                    ${createImageHTML(project.image, project.title)}
                    <div class="project-overlay">
                        <div class="project-info">
                            <h3>${project.title}</h3>
                            <p class="project-description">${project.description}</p>
                            <div class="project-tools">
                                ${project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
                            </div>
                            <div class="project-feedback">
                                <i class="fas fa-quote-left"></i>
                                <p>${project.feedback}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <div class="project-tools">
                        ${project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
                    </div>
                    <div class="project-actions">
                        <a href="${project.link}" class="btn btn-primary" target="_blank">
                            <i class="fas fa-external-link-alt"></i> View Live
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- Render Testimonials ---
    const testimonialsTrack = document.getElementById('testimonials-track');
    if (testimonialsTrack) {
        testimonialsTrack.innerHTML = testimonialsData.map(t => `
            <div class="testimonial-item">
                <div class="testimonial-content">
                    <div class="quote-icon">
                        <i class="fas fa-quote-left"></i>
                    </div>
                    <p class="testimonial-text">${t.text}</p>
                    <div class="client-info">
                        <h4 class="client-name">${t.name}</h4>
                        <p class="client-position">${t.position}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

/**
 * Mobile Navigation Toggle
 */
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    // Close mobile menu when clicking on a nav link (Event Delegation)
    if (navMenu) {
        navMenu.addEventListener('click', (e) => {
            if (e.target.matches('.nav-link') || e.target.closest('.nav-link')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Set active nav link based on current section
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/**
 * Smooth Scrolling for Anchor Links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Header Style Change on Scroll
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Testimonial Slider
 */
function initTestimonialSlider() {
    const track = document.querySelector('.testimonials-track');
    const testimonials = document.querySelectorAll('.testimonial-item');

    if (!track || !testimonials.length) return;

    let currentIndex = 0;
    const totalSlides = testimonials.length;

    // Remove any direct styling from items to allow CSS grid/flex to work
    testimonials.forEach((testimonial) => {
        testimonial.style.display = '';
    });

    // Function to update slider position
    function updateSlider(index) {
        // Ensure index is within bounds
        if (index < 0) {
            currentIndex = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        // Move the track
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }



    // Auto-play testimonials
    let slideInterval;

    function startInterval() {
        slideInterval = setInterval(() => {
            updateSlider(currentIndex + 1);
        }, 3000); // 3 seconds interval (Faster)
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    // Start auto-play
    startInterval();

    // Pause auto-play on hover
    // Note: We need to target the container that has pointer events
    const testimonialSlider = document.querySelector('.testimonials-slider');
    // Also add listeners to the track for safety
    const containerToCheck = testimonialSlider || track.parentElement;

    if (containerToCheck) {
        containerToCheck.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        containerToCheck.addEventListener('mouseleave', () => {
            startInterval();
        });
    }
}

/**
 * Form Validation and Submission
 */
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Basic form validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const projectType = document.getElementById('projectType').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !projectType || !message) {
                alert('Please fill in all fields');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Form submission would normally go here
            // For now, just show a success message
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Floating label effect for form inputs
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

    formInputs.forEach(input => {
        // Add placeholder attribute to make the floating label work
        input.setAttribute('placeholder', ' ');

        // Check if input has value on page load
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        }

        // Add event listeners for focus and blur
        input.addEventListener('focus', () => {
            input.classList.add('has-focus');
        });

        input.addEventListener('blur', () => {
            input.classList.remove('has-focus');
            if (input.value.trim() !== '') {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
    });
}

/**
 * Initialize AOS Animation Library
 */
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }
}

/**
 * Lightbox Functionality
 */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    let currentIndex = 0;
    let portfolioData = [];

    // Collect portfolio data
    portfolioItems.forEach((item, index) => {
        const image = item.querySelector('img');
        const title = item.querySelector('.portfolio-overlay h3');
        const description = item.querySelector('.portfolio-overlay p');

        portfolioData.push({
            src: image.src,
            alt: image.alt,
            title: title ? title.textContent : '',
            description: description ? description.textContent : ''
        });
    });

    // Open lightbox
    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus management for accessibility
        closeBtn.focus();
    }

    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Update lightbox content
    function updateLightboxContent() {
        const data = portfolioData[currentIndex];
        lightboxImage.src = data.src;
        lightboxImage.alt = data.alt;
        lightboxTitle.textContent = data.title;
        lightboxDescription.textContent = data.description;

        // Update navigation button states
        prevBtn.style.display = currentIndex === 0 ? 'none' : 'flex';
        nextBtn.style.display = currentIndex === portfolioData.length - 1 ? 'none' : 'flex';
    }

    // Navigate to previous image
    function prevImage() {
        if (currentIndex > 0) {
            currentIndex--;
            updateLightboxContent();
        }
    }

    // Navigate to next image
    function nextImage() {
        if (currentIndex < portfolioData.length - 1) {
            currentIndex++;
            updateLightboxContent();
        }
    }

    // Event listeners for portfolio items
    portfolioItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });

        // Add keyboard support for portfolio items
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });

        // Make portfolio items focusable
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View ${portfolioData[index].title}`);
    });

    // Close button event listener
    closeBtn.addEventListener('click', closeLightbox);

    // Navigation button event listeners
    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);

    // Close on overlay click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-overlay')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                prevImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextImage();
                break;
        }
    });

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                nextImage();
            } else {
                // Swipe right - previous image
                prevImage();
            }
        }
    }

    // Performance optimization: Preload images
    function preloadImages() {
        portfolioData.forEach(data => {
            const img = new Image();
            img.src = data.src;
        });
    }

    // Preload images after a short delay to not block initial page load
    setTimeout(preloadImages, 1000);
}

/**
 * Web Projects Filter Functionality
 */
function initWebProjectsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.web-project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filter projects
            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .fade-in {
        opacity: 0;
        transition: opacity 1s ease;
    }
    
    .fade-in.animate {
        opacity: 1;
    }
    
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .fade-in-up.animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(animationStyles);