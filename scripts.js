// Liquid Glass Website with Advanced Animations

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initClock();
    initLiquidAnimations();
    initCounters();
    initScrollAnimations();
    initFormInteractions();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Simulate loading
    setTimeout(() => {
        loadingScreen.classList.add('loaded');
        
        // Remove from DOM after animation
        setTimeout(() => {
            loadingScreen.remove();
        }, 800);
    }, 3000);
}

// Animated Clock
function initClock() {
    const hourHand = document.querySelector('.hour-hand');
    const minuteHand = document.querySelector('.minute-hand');
    const secondHand = document.querySelector('.second-hand');
    
    function updateClock() {
        const now = new Date();
        const hours = now.getHours() % 12;
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        const milliseconds = now.getMilliseconds();
        
        // Calculate angles with smooth milliseconds
        const secondAngle = (seconds + milliseconds / 1000) * 6; // 360/60 = 6 degrees per second
        const minuteAngle = (minutes + seconds / 60) * 6; // 360/60 = 6 degrees per minute
        const hourAngle = (hours + minutes / 60) * 30; // 360/12 = 30 degrees per hour
        
        // Apply rotations with smooth transitions
        secondHand.style.transform = `translateX(-50%) rotate(${secondAngle}deg)`;
        minuteHand.style.transform = `translateX(-50%) rotate(${minuteAngle}deg)`;
        hourHand.style.transform = `translateX(-50%) rotate(${hourAngle}deg)`;
        
        // Add subtle glow effect on second change
        if (milliseconds < 100) {
            secondHand.style.boxShadow = '0 0 10px var(--accent)';
        } else {
            secondHand.style.boxShadow = 'none';
        }
    }
    
    // Update clock immediately and then every frame for smoothness
    updateClock();
    setInterval(updateClock, 1000 / 60); // 60 FPS
}

// Liquid Animations
function initLiquidAnimations() {
    // Create liquid cursor effect
    document.addEventListener('mousemove', function(e) {
        const liquidElements = document.querySelectorAll('.liquid-card, .liquid-btn');
        
        liquidElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate distance from center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const distanceX = (x - centerX) / centerX;
            const distanceY = (y - centerY) / centerY;
            
            // Apply subtle tilt effect
            element.style.transform = `perspective(1000px) rotateY(${distanceX * 2}deg) rotateX(${-distanceY * 2}deg) translateY(-5px)`;
        });
    });
    
    // Reset transform on mouse leave
    document.addEventListener('mouseleave', function() {
        const liquidElements = document.querySelectorAll('.liquid-card, .liquid-btn');
        liquidElements.forEach(element => {
            element.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)';
        });
    });
    
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.liquid-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
}

// Ripple Effect
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
    `;
    
    element.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation to styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                        
                        // Add celebration effect
                        counter.style.animation = 'counterPop 0.5s ease-out';
                    }
                    
                    // Format number with commas for large numbers
                    if (target >= 1000) {
                        counter.textContent = Math.floor(current).toLocaleString();
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
    
    // Add counter pop animation
    const counterStyle = document.createElement('style');
    counterStyle.textContent = `
        @keyframes counterPop {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); color: var(--accent-light); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(counterStyle);
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.liquid-card, .section-title, .hero-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for cards
                if (entry.target.classList.contains('liquid-card')) {
                    const delay = Array.from(animatedElements).indexOf(entry.target) * 100;
                    entry.target.style.transitionDelay = `${delay}ms`;
                }
            }
        });
    }, { threshold: 0.1 });
    
    // Set initial state and observe
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Parallax effect for liquid background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const liquidShapes = document.querySelectorAll('.liquid-shape');
        
        liquidShapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Form Interactions
function initFormInteractions() {
    const form = document.querySelector('.message-form');
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Add input validation effects
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Add submission animation
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            showNotification('Message sent successfully!', 'success');
            
            // Reset form
            form.reset();
            inputs.forEach(input => {
                input.parentElement.classList.remove('focused', 'has-value');
            });
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Notification System
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `liquid-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        .liquid-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            border: 1px solid var(--glass-border);
            border-radius: 15px;
            padding: 1rem 1.5rem;
            color: var(--text);
            z-index: 10000;
            transform: translateX(150%);
            transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            box-shadow: var(--glass-shadow);
            border-left: 4px solid ${type === 'success' ? 'var(--accent)' : 'var(--youtube)'};
        }
        .liquid-notification.show {
            transform: translateX(0);
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .liquid-notification.success i {
            color: var(--accent);
        }
        .liquid-notification.error i {
            color: var(--youtube);
        }
    `;
    document.head.appendChild(notificationStyle);
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
            notificationStyle.remove();
        }, 400);
    }, 4000);
}

// Social Media Interactions
function initSocialInteractions() {
    const socialLinks = document.querySelectorAll('.social-icon, .social-btn, .social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').includes('youtube.com') || 
                this.getAttribute('href').includes('instagram.com')) {
                e.preventDefault();
                
                // Add click animation
                this.style.animation = 'socialPulse 0.6s ease-out';
                
                // Open in new tab after animation
                setTimeout(() => {
                    window.open(this.getAttribute('href'), '_blank');
                    this.style.animation = '';
                }, 300);
            }
        });
    });
    
    // Add social pulse animation
    const socialStyle = document.createElement('style');
    socialStyle.textContent = `
        @keyframes socialPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(socialStyle);
}

// Initialize social interactions
document.addEventListener('DOMContentLoaded', initSocialInteractions);

// Advanced Liquid Effects
function createAdvancedLiquidEffects() {
    // Create floating particles
    createFloatingParticles();
    
    // Add mouse trail effect
    createMouseTrail();
}

function createFloatingParticles() {
    const particlesContainer = document.querySelector('.liquid-background');
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'advanced-particle';
        
        // Random properties
        const size = Math.random() * 6 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            animation: floatParticle ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add particle animation
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes floatParticle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.5;
            }
            25% {
                transform: translate(20px, -30px) scale(1.2);
                opacity: 0.8;
            }
            50% {
                transform: translate(-15px, 20px) scale(0.8);
                opacity: 0.3;
            }
            75% {
                transform: translate(30px, 15px) scale(1.1);
                opacity: 0.7;
            }
        }
    `;
    document.head.appendChild(particleStyle);
}

function createMouseTrail() {
    const trailContainer = document.createElement('div');
    trailContainer.className = 'mouse-trail';
    trailContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(trailContainer);
    
    let trail = [];
    const trailLength = 5;
    
    document.addEventListener('mousemove', (e) => {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: var(--accent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX - 3}px;
            top: ${e.clientY - 3}px;
            transition: all 0.1s ease;
        `;
        
        trailContainer.appendChild(dot);
        trail.push(dot);
        
        if (trail.length > trailLength) {
            const oldDot = trail.shift();
            if (oldDot) {
                oldDot.style.opacity = '0';
                setTimeout(() => {
                    if (oldDot.parentNode) {
                        oldDot.remove();
                    }
                }, 100);
            }
        }
        
        // Update trail positions with delay
        trail.forEach((dot, index) => {
            const delay = (trailLength - index) * 0.02;
            setTimeout(() => {
                dot.style.transform = `scale(${1 - index * 0.2})`;
            }, delay * 1000);
        });
    });
}

// Initialize advanced effects
document.addEventListener('DOMContentLoaded', createAdvancedLiquidEffects);

// Performance optimization
function optimizePerformance() {
    // Reduce animations when page is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            document.body.style.animationPlayState = 'paused';
        } else {
            document.body.style.animationPlayState = 'running';
        }
    });
    
    // Throttle scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(function() {
                scrollTimeout = null;
                // Handle scroll actions here
            }, 1000 / 30); // 30 FPS
        }
    });
}

// Initialize performance optimization
document.addEventListener('DOMContentLoaded', optimizePerformance);