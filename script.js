// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🚀 BuiltXStudio | Premium Gaming', 'color: #00A8FF; font-size: 18px; font-weight: bold;');
    console.log('%c🎮 Crafting Digital Excellence', 'color: #fff; font-size: 14px;');
    
    initCustomCursor();
    initSmoothScroll();
    initNavbarScroll();
    initAnimations();
    initCounters();
    initInteractiveElements();
    initMobileMenu();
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
    let speed = 0.2;
    
    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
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
    const interactiveElements = document.querySelectorAll('a, button, .play-btn-main, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorLarge.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorLarge.style.borderColor = 'rgba(0, 168, 255, 0.8)';
            cursorSmall.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorLarge.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorLarge.style.borderColor = 'rgba(0, 168, 255, 0.5)';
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
    const fadeElements = document.querySelectorAll('.section, .game-showcase, .ai-card, .about-card');
    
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
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(element);
    });
    
    // Pulse animation for featured badge
    const featuredBadge = document.querySelector('.featured-badge');
    if (featuredBadge) {
        setInterval(() => {
            featuredBadge.style.transform = 'scale(1.05)';
            setTimeout(() => {
                featuredBadge.style.transform = 'scale(1)';
            }, 300);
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
        const increment = target / 100;
        
        const updateCounter = () => {
            if (count < target) {
                count += increment;
                counter.textContent = suffix ? Math.floor(count) + suffix : Math.floor(count);
                setTimeout(updateCounter, 20);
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
    // Play button functionality
    const playButton = document.querySelector('.play-btn-main');
    if (playButton) {
        playButton.addEventListener('click', () => {
            playButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>LOADING...</span>';
            setTimeout(() => {
                alert('Redirecting to Shadow Ascension...\n\nNote: This is a demo. In production, this would link to the actual game.');
                playButton.innerHTML = '<i class="fas fa-play"></i><span>PLAY NOW</span>';
            }, 1000);
        });
    }
    
    // Notify button functionality
    const notifyBtn = document.querySelector('.notify-btn');
    const notifyInput = document.querySelector('.notify-form input');
    
    if (notifyBtn && notifyInput) {
        notifyBtn.addEventListener('click', () => {
            const email = notifyInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && emailRegex.test(email)) {
                notifyBtn.innerHTML = '<i class="fas fa-check"></i><span>SUBSCRIBED</span>';
                notifyBtn.style.background = 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)';
                setTimeout(() => {
                    notifyBtn.innerHTML = '<span>NOTIFY ME</span>';
                    notifyBtn.style.background = 'linear-gradient(135deg, #00A8FF 0%, #0097E6 100%)';
                    notifyInput.value = '';
                }, 2000);
            } else {
                notifyInput.style.borderColor = '#ff4757';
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
    
    // Contact email click
    const contactEmail = document.querySelector('.contact-item');
    if (contactEmail) {
        contactEmail.addEventListener('click', () => {
            window.location.href = 'mailto:builtxstudios@gmail.com';
        });
    }
    
    // Social links hover effect
    const socialLinks = document.querySelectorAll('.link-group a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateX(0)';
        });
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = menuToggle.querySelectorAll('.hamburger span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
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
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.backgroundPosition = `center ${rate}px`;
    }
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});