// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🚀 BuiltXStudio | Premium Gaming', 'color: #fff; font-size: 18px; font-weight: 300;');
    console.log('%c🎮 Crafting Digital Excellence', 'color: #888; font-size: 14px;');
    
    initCustomCursor();
    initSmoothScroll();
    initNavbarScroll();
    initAnimations();
    initCounters();
    initInteractiveElements();
    initMobileMenu();
    initParallax();
});

// ===== CUSTOM CURSOR =====
function initCustomCursor() {
    const cursorLarge = document.querySelector('.cursor--large');
    const cursorSmall = document.querySelector('.cursor--small');
    
    if (!cursorLarge || !cursorSmall) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let speed = 0.15; // Slower for more premium feel
    
    // Hide cursor initially
    cursorLarge.style.opacity = '0';
    cursorSmall.style.opacity = '0';
    
    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor on first movement
        cursorLarge.style.opacity = '1';
        cursorSmall.style.opacity = '1';
    });
    
    // Animation loop
    function animateCursor() {
        // Smooth interpolation
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        
        // Update cursor positions
        cursorLarge.style.left = cursorX + 'px';
        cursorLarge.style.top = cursorY + 'px';
        cursorSmall.style.left = mouseX + 'px';
        cursorSmall.style.top = mouseY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    // Start animation
    animateCursor();
    
    // Cursor effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .play-btn-main, .nav-link, .social-icon');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorLarge.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorLarge.style.borderColor = 'rgba(255, 255, 255, 0.8)';
            cursorSmall.style.transform = 'translate(-50%, -50%) scale(2)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorLarge.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorLarge.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            cursorSmall.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const menuToggle = document.querySelector('.menu-toggle');
                    const spans = menuToggle.querySelectorAll('.hamburger span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });
    });
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 4rem';
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.padding = '1.5rem 4rem';
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        }
    });
}

// ===== ANIMATIONS =====
function initAnimations() {
    // Fade in elements on scroll
    const fadeElements = document.querySelectorAll('.section, .game-showcase, .ai-card, .about-card, .message-card');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        fadeObserver.observe(element);
    });
    
    // Subtle pulse animation for visual elements
    const visualGlow = document.querySelector('.visual-glow');
    if (visualGlow) {
        setInterval(() => {
            visualGlow.style.opacity = '0.8';
            setTimeout(() => {
                visualGlow.style.opacity = '1';
            }, 1000);
        }, 3000);
    }
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const suffix = counter.textContent.includes('M') ? 'M' : '';
        let count = 0;
        const increment = target / 50; // Slower for premium feel
        const duration = 2000; // 2 seconds
        
        const updateCounter = () => {
            if (count < target) {
                count += increment;
                counter.textContent = suffix ? Math.floor(count) + suffix : Math.floor(count);
                setTimeout(updateCounter, duration / 100);
            } else {
                counter.textContent = suffix ? target + suffix : target;
            }
        };
        
        // Start counter when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// ===== INTERACTIVE ELEMENTS =====
function initInteractiveElements() {
    // Play button already has onclick event in HTML
    
    // Notify button functionality
    const notifyBtn = document.querySelector('.notify-btn');
    const notifyInput = document.querySelector('.notify-form input');
    
    if (notifyBtn && notifyInput) {
        notifyBtn.addEventListener('click', () => {
            const email = notifyInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && emailRegex.test(email)) {
                // Premium feedback effect
                notifyBtn.innerHTML = '<i class="fas fa-check"></i>';
                notifyBtn.style.color = '#fff';
                notifyBtn.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                
                // Reset after delay
                setTimeout(() => {
                    notifyBtn.innerHTML = 'NOTIFY ME';
                    notifyInput.value = '';
                }, 2000);
            } else {
                // Error effect
                notifyInput.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                setTimeout(() => {
                    notifyInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }, 2000);
            }
        });
        
        // Enter key support
        notifyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                notifyBtn.click();
            }
        });
    }
    
    // Contact elements click
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.href) return; // If it's already a link
            
            if (item.querySelector('i.fa-envelope')) {
                window.location.href = 'mailto:builtxstudios@gmail.com';
            } else if (item.querySelector('i.fa-phone')) {
                window.open('tel:+918210014145', '_self');
            }
        });
    });
    
    // Hover effects for cards
    const cards = document.querySelectorAll('.featured-badge, .feature-tag, .ai-feature, .principle');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        });
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = menuToggle.querySelectorAll('.hamburger span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                const spans = menuToggle.querySelectorAll('.hamburger span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
}

// ===== PARALLAX EFFECT =====
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax for hero elements
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.05}px)`;
        }
        
        // Parallax for game visual
        const gameVisual = document.querySelector('.game-visual');
        if (gameVisual) {
            gameVisual.style.transform = `translateY(${scrolled * 0.03}px)`;
        }
    });
}

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Add loaded class for animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 1500);
});

// ===== HOVER SOUND EFFECTS (Optional) =====
function initHoverSounds() {
    // This is a placeholder for hover sound effects
    // You can add subtle hover sounds for a premium feel
    const hoverElements = document.querySelectorAll('.btn-primary, .btn-secondary, .play-btn-main, .notify-btn');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            // Could add subtle sound effect here
            console.log('hover sound');
        });
    });
}

// Export functions if needed
window.BuiltXStudio = {
    initCustomCursor,
    initSmoothScroll,
    initNavbarScroll,
    initAnimations,
    initCounters,
    initInteractiveElements,
    initMobileMenu,
    initParallax
};