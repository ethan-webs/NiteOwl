// NiteOwl VPN - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initServerMap();
    initSmoothScrolling();
    initAnimations();
    initPricingCards();
    initFAQAccordion();
});

// Interactive Server Map
function initServerMap() {
    const worldMap = document.getElementById('worldMap');
    if (!worldMap) return;

    // Server locations data
    const serverLocations = [
        { name: 'New York', x: 25, y: 35, country: 'USA', servers: 45 },
        { name: 'London', x: 48, y: 25, country: 'UK', servers: 32 },
        { name: 'Tokyo', x: 85, y: 30, country: 'Japan', servers: 28 },
        { name: 'Sydney', x: 90, y: 70, country: 'Australia', servers: 18 },
        { name: 'Frankfurt', x: 50, y: 30, country: 'Germany', servers: 25 },
        { name: 'Singapore', x: 75, y: 55, country: 'Singapore', servers: 22 },
        { name: 'Toronto', x: 20, y: 30, country: 'Canada', servers: 15 },
        { name: 'Amsterdam', x: 48, y: 28, country: 'Netherlands', servers: 20 },
        { name: 'Mumbai', x: 70, y: 45, country: 'India', servers: 12 },
        { name: 'São Paulo', x: 30, y: 70, country: 'Brazil', servers: 8 },
        { name: 'Seoul', x: 82, y: 32, country: 'South Korea', servers: 14 },
        { name: 'Stockholm', x: 52, y: 22, country: 'Sweden', servers: 10 }
    ];

    // Create server dots
    serverLocations.forEach(location => {
        const serverDot = document.createElement('div');
        serverDot.className = 'server-dot';
        serverDot.style.left = location.x + '%';
        serverDot.style.top = location.y + '%';
        serverDot.innerHTML = '<i class="fas fa-server"></i>';
        
        // Add tooltip
        serverDot.title = `${location.name}, ${location.country} - ${location.servers} servers`;
        
        // Add click event
        serverDot.addEventListener('click', () => {
            showServerInfo(location);
        });
        
        // Add hover effects
        serverDot.addEventListener('mouseenter', () => {
            serverDot.style.transform = 'scale(1.2)';
            serverDot.style.zIndex = '10';
        });
        
        serverDot.addEventListener('mouseleave', () => {
            serverDot.style.transform = 'scale(1)';
            serverDot.style.zIndex = '1';
        });
        
        worldMap.appendChild(serverDot);
    });

    // Add CSS for server dots
    const style = document.createElement('style');
    style.textContent = `
        .server-dot {
            position: absolute;
            width: 20px;
            height: 20px;
            background: var(--accent-color);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 0 10px rgba(249, 215, 28, 0.5);
            animation: pulse-dot 2s ease-in-out infinite;
        }
        
        .server-dot i {
            font-size: 10px;
            color: var(--primary-bg);
        }
        
        @keyframes pulse-dot {
            0%, 100% { 
                box-shadow: 0 0 10px rgba(249, 215, 28, 0.5);
                transform: scale(1);
            }
            50% { 
                box-shadow: 0 0 20px rgba(249, 215, 28, 0.8);
                transform: scale(1.1);
            }
        }
        
        .server-info-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .server-info-modal.show {
            opacity: 1;
            visibility: visible;
        }
        
        .server-info-content {
            background: var(--secondary-bg);
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            border: 2px solid var(--accent-color);
        }
        
        .server-info-content h3 {
            color: var(--accent-color);
            margin-bottom: 15px;
        }
        
        .server-info-content p {
            color: var(--text-muted);
            margin-bottom: 10px;
        }
        
        .close-modal {
            background: var(--accent-color);
            color: var(--primary-bg);
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 20px;
        }
    `;
    document.head.appendChild(style);
}

// Show server information modal
function showServerInfo(location) {
    // Remove existing modal
    const existingModal = document.querySelector('.server-info-modal');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'server-info-modal';
    modal.innerHTML = `
        <div class="server-info-content">
            <h3><i class="fas fa-server"></i> ${location.name}</h3>
            <p><strong>Country:</strong> ${location.country}</p>
            <p><strong>Servers:</strong> ${location.servers}</p>
            <p><strong>Status:</strong> <span style="color: var(--accent-color);">Online</span></p>
            <p><strong>Ping:</strong> ${Math.floor(Math.random() * 50) + 10}ms</p>
            <button class="close-modal" onclick="this.closest('.server-info-modal').remove()">Close</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                const offsetTop = targetSection.offsetTop - headerHeight - topBarHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .pricing-card, .section-title, .section-subtitle');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Stagger animation for feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Stagger animation for pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
}

// Pricing card interactions
function initPricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        const button = card.querySelector('.btn');
        
        button.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show success message (you can replace this with actual payment processing)
            showNotification('Plan selected! Redirecting to checkout...', 'success');
        });
    });
}

// FAQ Accordion enhancements
function initFAQAccordion() {
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    // Add notification styles
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 400px;
            background: var(--secondary-bg);
            border: 2px solid var(--accent-color);
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
            color: var(--text-light);
        }
        
        .notification-content i:first-child {
            color: var(--accent-color);
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--text-muted);
            cursor: pointer;
            margin-left: auto;
        }
        
        .notification-close:hover {
            color: var(--accent-color);
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        notificationStyle.id = 'notification-styles';
        document.head.appendChild(notificationStyle);
    }

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Hero CTA button interactions
document.addEventListener('DOMContentLoaded', function() {
    const heroButtons = document.querySelectorAll('.hero-cta .btn');
    
    heroButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Get Started')) {
                // Scroll to pricing section
                const pricingSection = document.querySelector('#pricing');
                if (pricingSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                    const offsetTop = pricingSection.offsetTop - headerHeight - topBarHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            } else if (this.textContent.includes('Learn More')) {
                // Scroll to features section
                const featuresSection = document.querySelector('#features');
                if (featuresSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                    const offsetTop = featuresSection.offsetTop - headerHeight - topBarHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Add loading animation for better UX
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded styles
    const loadedStyle = document.createElement('style');
    loadedStyle.textContent = `
        body:not(.loaded) {
            overflow: hidden;
        }
        
        body:not(.loaded)::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--primary-bg);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        body:not(.loaded)::after {
            content: '🦉';
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 4rem;
            z-index: 10001;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }
    `;
    document.head.appendChild(loadedStyle);
});
