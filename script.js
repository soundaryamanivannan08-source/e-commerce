// ============================================
// E-Commerce Website - Interactive Features
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // 1. SCROLL REVEAL ANIMATIONS
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections for animation
    document.querySelectorAll('section, .category-card, .product-card, .testimonial-card, .feature-item, .banner-box').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // ========================================
    // 2. HEADER SCROLL EFFECT
    // ========================================
    const header = document.querySelector('.main-header');
    let lastScrollY = 0;

    window.addEventListener('scroll', function() {
        lastScrollY = window.scrollY;
        
        if (lastScrollY > 50) {
            header.classList.add('scroll-active');
        } else {
            header.classList.remove('scroll-active');
        }
    });

    // ========================================
    // 3. SMOOTH SCROLL FOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // ========================================
    // 4. ACTIVE NAV LINK ON SCROLL
    // ========================================
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let currentSection = '';
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    });

    // ========================================
    // 5. PRODUCT CARD INTERACTIONS
    // ========================================
    document.querySelectorAll('.product-card').forEach(card => {
        const addBtn = card.querySelector('.add-to-cart-btn');
        const wishBtn = card.querySelectorAll('.icon-action-btn')[0];
        
        if (addBtn) {
            addBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showNotification('Added to cart!');
                this.style.animation = 'none';
                setTimeout(() => {
                    this.style.animation = '';
                }, 10);
            });
        }
        
        if (wishBtn) {
            wishBtn.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.toggle('liked');
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-regular')) {
                    icon.classList.remove('fa-regular');
                    icon.classList.add('fa-solid');
                    showNotification('Added to favorites!');
                } else {
                    icon.classList.remove('fa-solid');
                    icon.classList.add('fa-regular');
                    showNotification('Removed from favorites');
                }
            });
        }
    });

    // ========================================
    // 6. CATEGORY CARD ANIMATIONS
    // ========================================
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });

    // ========================================
    // 7. FILTER PILLS INTERACTION
    // ========================================
    document.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', function() {
            document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            
            // Animate product cards when filter changes
            document.querySelectorAll('.product-card').forEach((card, index) => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
                }, 10);
            });
        });
    });

    // ========================================
    // 8. TAB NAVIGATION
    // ========================================
    document.querySelectorAll('.tab-link').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.tab-link').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ========================================
    // 9. CART COUNTER ANIMATION
    // ========================================
    const cartCount = document.querySelector('.cart-count');
    let count = 0;
    
    function updateCartCount() {
        count++;
        cartCount.textContent = count;
        cartCount.style.animation = 'none';
        setTimeout(() => {
            cartCount.style.animation = 'slideUp 0.3s ease';
        }, 10);
    }

    // ========================================
    // 10. COUNTDOWN TIMER
    // ========================================
    function updateCountdown() {
        let countdownElements = document.querySelectorAll('.time-block');
        if (countdownElements.length === 0) return;
        
        let hours = parseInt(countdownElements[0].querySelector('span').textContent);
        let minutes = parseInt(countdownElements[1].querySelector('span').textContent);
        let seconds = parseInt(countdownElements[2].querySelector('span').textContent);
        
        setInterval(() => {
            seconds--;
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    if (hours < 0) {
                        hours = 23;
                        minutes = 59;
                        seconds = 59;
                    }
                }
            }
            
            countdownElements[0].querySelector('span').textContent = String(hours).padStart(2, '0');
            countdownElements[1].querySelector('span').textContent = String(minutes).padStart(2, '0');
            countdownElements[2].querySelector('span').textContent = String(seconds).padStart(2, '0');
        }, 1000);
    }
    
    updateCountdown();

    // ========================================
    // 11. NOTIFICATION SYSTEM
    // ========================================
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #0066ff, #ff6b35);
            color: white;
            padding: 14px 24px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 2000;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            animation: slideInRight 0.4s ease-out;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.4s ease-out forwards';
            setTimeout(() => notification.remove(), 400);
        }, 3000);
    }

    // ========================================
    // 12. ADD SLIDE ANIMATIONS
    // ========================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        @keyframes liked {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        .icon-action-btn.liked i {
            animation: liked 0.4s ease-out;
            color: #ef4444;
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // 13. LAZY LOAD IMAGES
    // ========================================
    if ('IntersectionObserver' in window) {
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
        
        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ========================================
    // 14. NEWSLETTER FORM
    // ========================================
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            if (input.value.trim()) {
                showNotification('Successfully subscribed to newsletter!');
                input.value = '';
            }
        });
    }

    // ========================================
    // 15. CAROUSEL DOTS
    // ========================================
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.addEventListener('click', function() {
            document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ========================================
    // 16. CAROUSEL ARROWS
    // ========================================
    document.querySelectorAll('.carousel-arrow').forEach(arrow => {
        arrow.addEventListener('click', function() {
            const dots = document.querySelectorAll('.dot');
            let activeDot = Array.from(dots).findIndex(d => d.classList.contains('active'));
            
            if (this.classList.contains('next-arrow')) {
                activeDot = (activeDot + 1) % dots.length;
            } else {
                activeDot = (activeDot - 1 + dots.length) % dots.length;
            }
            
            dots.forEach(d => d.classList.remove('active'));
            dots[activeDot].classList.add('active');
        });
    });

    // ========================================
    // 17. SMOOTH PARALLAX EFFECT
    // ========================================
    document.querySelectorAll('.hero-img').forEach(img => {
        window.addEventListener('scroll', function() {
            if (window.scrollY < 600) {
                img.style.transform = `translateY(${window.scrollY * 0.3}px)`;
            }
        });
    });

    // ========================================
    // 18. ACTION BUTTON HOVER EFFECTS
    // ========================================
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ========================================
    // 19. FORM INPUT FOCUS EFFECTS
    // ========================================
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.borderColor = 'var(--primary-color)';
        });
        input.addEventListener('blur', function() {
            this.parentElement.style.borderColor = 'var(--border-color)';
        });
    });

    // ========================================
    // 20. BANNER HOVER EFFECTS
    // ========================================
    document.querySelectorAll('.banner-box').forEach(banner => {
        banner.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        banner.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // ========================================
    // 21. INITIALIZE ANIMATIONS ON LOAD
    // ========================================
    window.addEventListener('load', function() {
        document.querySelectorAll('.hero-content').forEach(el => {
            el.classList.add('fade-in-left');
        });
        
        document.querySelectorAll('.hero-image-container').forEach(el => {
            el.classList.add('fade-in-right');
        });
    });

    // ========================================
    // 22. RESPONSIVE MENU TOGGLE
    // ========================================
    const hamburgerBtn = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburgerBtn.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = hamburgerBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    console.log('✨ E-Commerce interactive features loaded successfully!');
});

// ============================================
// GLOBAL UTILITY FUNCTIONS
// ============================================

function openProductModal(productId) {
    console.log('Opening product modal for:', productId);
    // Implement modal functionality
}

function addToCart(productId) {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = parseInt(cartCount.textContent) + 1;
    }
    showNotification('Product added to cart!');
}

function toggleWishlist(element) {
    const icon = element.querySelector('i');
    icon.classList.toggle('fa-regular');
    icon.classList.toggle('fa-solid');
}

// Show notification function (if called outside DOMContentLoaded)
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #0066ff, #ff6b35);
        color: white;
        padding: 14px 24px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 2000;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        animation: slideInRight 0.4s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-out forwards';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}
