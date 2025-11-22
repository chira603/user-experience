// ================================
// LUMI - Coming Soon Page JavaScript
// ================================

// Countdown Timer
function initializeCountdown() {
    // Set target date (December 15, 2025)
    const targetDate = new Date('December 15, 2025 00:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update display
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        // Check if countdown is finished
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown').innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <h2 style="color: var(--success); font-size: 2rem;">🎉 Launch Day!</h2>
                    <p style="color: var(--text-secondary); margin-top: 1rem;">The wait is over. New features are live!</p>
                </div>
            `;
        }
    }
    
    // Update immediately and then every second
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Animate progress bars on scroll
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0%';
                
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Animate feature cards on scroll
function animateFeatureCards() {
    const cards = document.querySelectorAll('.feature-card-soon');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
}

// Animate roadmap items
function animateRoadmap() {
    const items = document.querySelectorAll('.roadmap-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    items.forEach((item, index) => {
        item.style.opacity = '0';
        if (index % 2 === 0) {
            item.style.transform = 'translateX(-50px)';
        } else {
            item.style.transform = 'translateX(50px)';
        }
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
}

// Newsletter form submission
function initializeNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = form.querySelector('input[type="email"]').value;
        const button = form.querySelector('button');
        
        // Disable button and show loading
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
        
        // Simulate API call
        setTimeout(() => {
            // Success state
            button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
            button.style.background = 'var(--success)';
            
            // Show success notification
            showNotification(email);
            
            // Reset form
            setTimeout(() => {
                form.reset();
                button.disabled = false;
                button.innerHTML = '<i class="fas fa-bell"></i> Notify Me';
                button.style.background = '';
            }, 3000);
        }, 1500);
    });
}

// Show success notification
function showNotification(email) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: var(--dark-card);
        padding: 1.5rem 2rem;
        border-radius: 1rem;
        border: 2px solid var(--success);
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: start; gap: 1rem;">
            <div style="width: 40px; height: 40px; background: var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fas fa-check" style="color: white;"></i>
            </div>
            <div style="flex: 1;">
                <h4 style="color: var(--success); margin-bottom: 0.5rem;">Successfully Subscribed!</h4>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin: 0;">
                    We'll send updates to <strong style="color: var(--text-primary);">${email}</strong>
                </p>
            </div>
            <button onclick="this.closest('div').remove()" style="
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                font-size: 1.25rem;
                padding: 0;
                transition: color 0.3s;
            ">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Animate numbers counting up
function animateNumbers() {
    const numbers = document.querySelectorAll('.proof-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[\d,]/g, '');
                const duration = 2000;
                const steps = 50;
                const increment = number / steps;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        target.textContent = text;
                        clearInterval(timer);
                    } else {
                        const displayNumber = Math.floor(current);
                        target.textContent = displayNumber.toLocaleString() + suffix;
                    }
                }, duration / steps);
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    numbers.forEach(number => observer.observe(number));
}

// Smooth scroll for anchor links
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Add parallax effect to hero section
function initializeParallax() {
    const hero = document.querySelector('.coming-soon-hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Add hover effect to social proof cards
function initializeSocialProofEffects() {
    const cards = document.querySelectorAll('.proof-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Confetti effect for countdown completion (future use)
function triggerConfetti() {
    // Simple confetti effect using emoji
    const confettiColors = ['🎉', '🎊', '✨', '🎈', '🎆'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.cssText = `
            position: fixed;
            top: -50px;
            left: ${Math.random() * 100}vw;
            font-size: ${Math.random() * 20 + 20}px;
            z-index: 9999;
            pointer-events: none;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add confetti animation to CSS
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .pulse-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        background: var(--primary);
        border-radius: 50%;
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0%, 100% {
            opacity: 1;
            transform: scale(1);
        }
        50% {
            opacity: 0.5;
            transform: scale(1.2);
        }
    }
`;
document.head.appendChild(confettiStyle);

// Initialize all features on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCountdown();
    animateProgressBars();
    animateFeatureCards();
    animateRoadmap();
    initializeNewsletterForm();
    animateNumbers();
    initializeSmoothScroll();
    initializeParallax();
    initializeSocialProofEffects();
    
    // Console easter egg
    console.log('%c🚀 Lumi Coming Soon!', 'color: #6366f1; font-size: 24px; font-weight: bold;');
    console.log('%cExcited about our upcoming features? Join the waitlist!', 'color: #10b981; font-size: 14px;');
    console.log('%cWant early access? Email us at beta@lumi.study', 'color: #8b5cf6; font-size: 12px;');
});

// Export for debugging
if (typeof window !== 'undefined') {
    window.lumiComingSoon = {
        triggerConfetti,
        showNotification
    };
}
