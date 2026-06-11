/* ===================================
   DOM ELEMENTS
   =================================== */

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

/* ===================================
   MENU TOGGLE FUNCTIONALITY
   =================================== */

/**
 * Toggle mobile menu open/close
 */
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

/**
 * Close menu when a nav link is clicked
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/**
 * Close menu when clicking outside
 */
document.addEventListener('click', (event) => {
    const isClickInsideNav = event.target.closest('.nav-container');

    if (!isClickInsideNav && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ===================================
   SMOOTH SCROLLING
   =================================== */

/**
 * Smooth scroll to section with offset for fixed header
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Only handle internal anchors
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

/* ===================================
   SCROLL ANIMATIONS
   =================================== */

/**
 * Intersection Observer for scroll animations
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-fade');
            // Optional: unobserve after animation
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

/* ===================================
   HEADER SCROLL EFFECT
   =================================== */

/**
 * Add shadow to header on scroll
 */
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.25)';
    } else {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

/* ===================================
   FORM HANDLING
   =================================== */

/**
 * Handle contact form submission
 */
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        
        // Validate form
        if (!name || !email || !phone || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Validate phone (basic validation)
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(phone)) {
            showNotification('Please enter a valid phone number', 'error');
            return;
        }
        
        // Show success message
        showNotification('Message sent successfully! We will contact you soon.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Optional: Send to server (uncomment if backend is available)
        // sendFormData({ name, email, phone, subject, message });
    });
}

/* ===================================
   NOTIFICATION SYSTEM
   =================================== */

/**
 * Show notification message
 * @param {string} message - Message to display
 * @param {string} type - Type of notification: 'success', 'error', 'info'
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${
            type === 'success' ? '#4caf50' :
            type === 'error' ? '#f44336' :
            '#2196f3'
        };
        color: white;
        border-radius: 6px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;
    
    // Add animation
    const style = document.createElement('style');
    if (!document.getElementById('notificationStyles')) {
        style.id = 'notificationStyles';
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
        `;
        document.head.appendChild(style);
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

/* ===================================
   SEND FORM DATA TO SERVER (Optional)
   =================================== */

/**
 * Send form data to backend (uncomment and configure as needed)
 * @param {object} data - Form data to send
 */
/*
async function sendFormData(data) {
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showNotification('Message sent successfully!', 'success');
        } else {
            showNotification('Error sending message. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Error sending message. Please try again.', 'error');
    }
}
*/

/* ===================================
   ACTIVE NAV LINK HIGHLIGHTING
   =================================== */

/**
 * Highlight active navigation link based on scroll position
 */
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

/* ===================================
   ADD ACTIVE CLASS STYLES VIA CSS
   =================================== */

/**
 * Add CSS for active nav link if not already in stylesheet
 */
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        background-color: rgba(255, 255, 255, 0.2);
        border-bottom: 2px solid white;
    }
`;
document.head.appendChild(style);

/* ===================================
   LAZY LOADING IMAGES
   =================================== */

/**
 * Lazy load images when they come into view
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ===================================
   KEYBOARD NAVIGATION
   =================================== */

/**
 * Enhanced keyboard navigation
 */
document.addEventListener('keydown', (e) => {
    // Close menu on Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ===================================
   SCROLL TO TOP BUTTON
   =================================== */

/**
 * Create and manage scroll-to-top button
 */
function initScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.id = 'scrollToTop';
    scrollButton.innerHTML = '↑';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #FF8C00 0%, #E67E00 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 999;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollButton);
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
            scrollButton.style.opacity = '1';
        } else {
            scrollButton.style.display = 'none';
            scrollButton.style.opacity = '0';
        }
    });
    
    // Scroll to top on click
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollButton.addEventListener('mouseover', () => {
        scrollButton.style.transform = 'translateY(-5px)';
        scrollButton.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
    });
    
    scrollButton.addEventListener('mouseout', () => {
        scrollButton.style.transform = 'translateY(0)';
        scrollButton.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
    });
}

// Initialize scroll-to-top button when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollToTopButton);
} else {
    initScrollToTopButton();
}

/* ===================================
   PERFORMANCE OPTIMIZATION
   =================================== */

/**
 * Debounce function for scroll and resize events
 */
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

/* ===================================
   ACCESSIBILITY ENHANCEMENTS
   =================================== */

/**
 * Add focus styles for keyboard navigation
 */
const accessibilityStyle = document.createElement('style');
accessibilityStyle.textContent = `
    button:focus,
    a:focus,
    input:focus,
    select:focus,
    textarea:focus {
        outline: 2px solid #FF8C00;
        outline-offset: 2px;
    }
    
    .skip-to-content {
        position: absolute;
        top: -40px;
        left: 0;
        background: #FF8C00;
        color: white;
        padding: 8px;
        z-index: 100;
    }
    
    .skip-to-content:focus {
        top: 0;
    }
`;
document.head.appendChild(accessibilityStyle);

/* ===================================
   DOCUMENT READY CHECK
   =================================== */

/**
 * Log that script is loaded successfully
 */
console.log('Baba Mastnath University Website - Script loaded successfully');

// Initialize any additional functionality
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - All elements initialized');
});

/* ===================================
   FORM FIELD VALIDATION IN REAL-TIME
   =================================== */

/**
 * Real-time form validation
 */
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');

if (emailInput) {
    emailInput.addEventListener('change', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#f44336';
        } else {
            emailInput.style.borderColor = '#4caf50';
        }
    });
    
    emailInput.addEventListener('focus', () => {
        emailInput.style.borderColor = '#FF8C00';
    });
    
    emailInput.addEventListener('blur', () => {
        if (emailInput.value && !emailInput.style.borderColor.includes('rgb')) {
            emailInput.style.borderColor = '#e0e0e0';
        }
    });
}

if (phoneInput) {
    phoneInput.addEventListener('change', () => {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(phoneInput.value)) {
            phoneInput.style.borderColor = '#f44336';
        } else {
            phoneInput.style.borderColor = '#4caf50';
        }
    });
    
    phoneInput.addEventListener('focus', () => {
        phoneInput.style.borderColor = '#FF8C00';
    });
    
    phoneInput.addEventListener('blur', () => {
        if (phoneInput.value && !phoneInput.style.borderColor.includes('rgb')) {
            phoneInput.style.borderColor = '#e0e0e0';
        }
    });
}

/* ===================================
   RESPONSIVE FONT SIZING
   =================================== */

/**
 * Adjust font sizes for better mobile experience
 */
window.addEventListener('resize', debounce(() => {
    if (window.innerWidth < 768) {
        document.documentElement.style.fontSize = '14px';
    } else {
        document.documentElement.style.fontSize = '16px';
    }
}, 250));

// Initialize on load
if (window.innerWidth < 768) {
    document.documentElement.style.fontSize = '14px';
}

/* ===================================
   END OF SCRIPT
   =================================== */
