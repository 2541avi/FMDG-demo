/* ============================================
   Artisian Treats Premium Chocolate - JavaScript
   ============================================ */

// WhatsApp Enquiry Function
function enquireWhatsApp(productName) {
    const phoneNumber = '91XXXXXXXXXX'; // Replace with actual business number
    const message = encodeURIComponent(`Hi, I'm interested in ${productName} from Artisian Treats. Please share details.`);
    
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
}

// Modal Functions
function openModal(productName, description, imageUrl) {
    const modal = document.getElementById('productModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalWhatsapp = document.getElementById('modalWhatsapp');
    
    modalImage.src = imageUrl;
    modalImage.alt = productName;
    modalTitle.textContent = productName;
    modalDescription.textContent = description;
    
    // Update WhatsApp link
    const phoneNumber = '91XXXXXXXXXX'; // Replace with actual business number
    const message = encodeURIComponent(`Hi, I'm interested in ${productName} from Artisian Treats. Please share details.`);
    modalWhatsapp.href = `https://wa.me/${phoneNumber}?text=${message}`;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openHamperModal(hamperName, description, imageUrl) {
    const modal = document.getElementById('hamperModal');
    const modalImage = document.getElementById('hamperModalImage');
    const modalTitle = document.getElementById('hamperModalTitle');
    const modalDescription = document.getElementById('hamperModalDescription');
    const modalWhatsapp = document.getElementById('hamperModalWhatsapp');
    
    if (modal && modalImage && modalTitle && modalDescription && modalWhatsapp) {
        modalImage.src = imageUrl;
        modalImage.alt = hamperName;
        modalTitle.textContent = hamperName;
        modalDescription.textContent = description;
        
        // Update WhatsApp link
        const phoneNumber = '91XXXXXXXXXX'; // Replace with actual business number
        const message = encodeURIComponent(`Hi, I'm interested in the ${hamperName} from Artisian Treats. Please share details.`);
        modalWhatsapp.href = `https://wa.me/${phoneNumber}?text=${message}`;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const productModal = document.getElementById('productModal');
    const hamperModal = document.getElementById('hamperModal');
    
    if (productModal) {
        productModal.classList.remove('active');
    }
    if (hamperModal) {
        hamperModal.classList.remove('active');
    }
    document.body.style.overflow = '';
}

// Smooth Scroll for Navigation Links
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinkItems = navLinks.querySelectorAll('a');
        navLinkItems.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navLinks.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(250, 248, 245, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(44, 24, 16, 0.08)';
        } else {
            navbar.style.backgroundColor = 'rgba(250, 248, 245, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe product cards for animation
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe hamper cards for animation
    const hamperCardsForAnimation = document.querySelectorAll('.hamper-card');
    hamperCardsForAnimation.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe category cards for animation
    const categoryCardsForAnimation = document.querySelectorAll('.category-card');
    categoryCardsForAnimation.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe service cards for animation
    const serviceCardsForAnimation = document.querySelectorAll('.service-card');
    serviceCardsForAnimation.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add fade-in-visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-visible {
            opacity: 1 !important;
            transform: translateY(0) translateX(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Product card click handler - opens modal
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.dataset.product;
            const description = this.dataset.description;
            const imageUrl = this.dataset.image;
            
            openModal(productName, description, imageUrl);
        });
    });

    // Hamper card click handler - opens modal
    const hamperCards = document.querySelectorAll('.hamper-card');
    hamperCards.forEach(card => {
        card.addEventListener('click', function() {
            const hamperName = this.dataset.hamper;
            const description = this.dataset.description;
            const imageUrl = this.dataset.image;
            
            openHamperModal(hamperName, description, imageUrl);
        });
    });

    // Category card click handler - opens modal
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('.category-title').textContent;
            const description = this.querySelector('.category-description').textContent;
            const imageUrl = this.querySelector('.category-image img').src;
            
            openModal(categoryName, description, imageUrl);
        });
    });

    // Modal close handlers
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('productModal');
    const hamperModalClose = document.getElementById('hamperModalClose');
    const hamperModalOverlay = document.getElementById('hamperModal');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    if (hamperModalClose) {
        hamperModalClose.addEventListener('click', closeModal);
    }
    
    if (hamperModalOverlay) {
        hamperModalOverlay.addEventListener('click', function(e) {
            if (e.target === hamperModalOverlay) {
                closeModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Keyboard accessibility for product cards
    productCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${card.dataset.product}`);
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const productName = this.dataset.product;
                const description = this.dataset.description;
                const imageUrl = this.dataset.image;
                
                openModal(productName, description, imageUrl);
            }
        });
    });

    // Keyboard accessibility for hamper cards
    hamperCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${card.dataset.hamper}`);
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const hamperName = this.dataset.hamper;
                const description = this.dataset.description;
                const imageUrl = this.dataset.image;
                
                openHamperModal(hamperName, description, imageUrl);
            }
        });
    });

    // Keyboard accessibility for category cards
    categoryCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${card.querySelector('.category-title').textContent}`);
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const categoryName = this.querySelector('.category-title').textContent;
                const description = this.querySelector('.category-description').textContent;
                const imageUrl = this.querySelector('.category-image img').src;
                
                openModal(categoryName, description, imageUrl);
            }
        });
    });

    // Parallax effect for hero image (reduced for mobile)
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroHeight = document.querySelector('.hero').offsetHeight;
            
            if (scrolled < heroHeight) {
                const parallaxValue = scrolled * 0.15;
                heroImage.style.transform = `translateY(${parallaxValue}px)`;
            }
        });
    }

    // Preload images for smoother experience
    const preloadImages = () => {
        const images = document.querySelectorAll('img[src]');
        images.forEach(img => {
            const src = img.getAttribute('src');
            if (src) {
                const preloadImg = new Image();
                preloadImg.src = src;
            }
        });
    };

    preloadImages();

    // Console welcome message
    console.log('%c🍫 Artisian Treats Premium Chocolates', 'font-size: 20px; font-weight: bold; color: #C9A962;');
    console.log('%cCrafted for Gifting Excellence', 'font-size: 12px; color: #6B6B6B;');
});

// Utility function to detect touch device
function isTouchDevice() {
    return (('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0));
}

// Add touch device class to body
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// Handle visibility change (tab switching)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden
    } else {
        // Page is visible again
    }
});
