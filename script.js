// ==========================================
// 1. PAGE LOADER DISMISSAL
// ==========================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        setTimeout(() => {
            loader.remove();
        }, 500); // Wait for transition to complete before deleting from DOM
    }
});

// ==========================================
// 2. STICKY NAVBAR & ACTIVE NAVIGATION LINK TRACKING
// ==========================================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    trackActiveNavigation();
});

// Track which section is currently on screen to highlight appropriate nav item
function trackActiveNavigation() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');
    
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 150; // offset for sticky header

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
            item.classList.add('active');
        }
    });
}

// ==========================================
// 3. MOBILE MENU TOGGLE
// ==========================================
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Close menu when clicking navigation buttons
    document.querySelectorAll('.btn-nav').forEach(btn => {
        btn.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ==========================================
// 4. ROOM BOOKING POPUP MODAL CONTROL
// ==========================================
const bookingModal = document.getElementById('booking-modal');
const bookingForm = document.getElementById('booking-form');
const bookingSuccessMsg = document.getElementById('booking-success-msg');
const bookingRoomSelect = document.getElementById('booking-roomtype');

// Set checkin and checkout date constraints
const checkinInput = document.getElementById('booking-checkin');
const checkoutInput = document.getElementById('booking-checkout');

if (checkinInput && checkoutInput) {
    const today = new Date().toISOString().split('T')[0];
    checkinInput.min = today;
    
    checkinInput.addEventListener('change', () => {
        checkoutInput.min = checkinInput.value;
    });
}

function openBookingModal(preferredRoomType = '') {
    if (bookingModal) {
        bookingModal.style.display = 'flex';
        // Trigger reflow for animation transition
        bookingModal.offsetHeight;
        bookingModal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
        
        // Pre-fill room selection if clicked from a specific room card
        if (bookingRoomSelect && preferredRoomType) {
            bookingRoomSelect.value = preferredRoomType;
        }
    }
}

function closeBookingModal() {
    if (bookingModal) {
        bookingModal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Re-enable background scrolling
        
        setTimeout(() => {
            bookingModal.style.display = 'none';
            // Reset success display and form if user closes modal
            if (bookingForm && bookingSuccessMsg) {
                bookingForm.classList.remove('hidden');
                bookingSuccessMsg.classList.add('hidden');
                bookingForm.reset();
            }
        }, 400); // Match transit time
    }
}

// Close modal if user clicks outside of the modal card
if (bookingModal) {
    bookingModal.addEventListener('click', (event) => {
        if (event.target === bookingModal) {
            closeBookingModal();
        }
    });
}

function handleBookingSubmit(event) {
    event.preventDefault();
    
    // Perform simple validation check
    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const checkin = document.getElementById('booking-checkin').value;
    const checkout = document.getElementById('booking-checkout').value;
    const roomType = document.getElementById('booking-roomtype').value;
    
    if (!name || !phone || !checkin || !checkout || !roomType) {
        alert('Please fill out all required fields.');
        return;
    }
    
    // Simulate API reservation request with loading state on submit button
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Processing Request... <i class="fas fa-spinner fa-spin"></i>';
    
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Hide form and show success message
        bookingForm.classList.add('hidden');
        bookingSuccessMsg.classList.remove('hidden');
    }, 1500);
}

// ==========================================
// 5. GALLERY LIGHTBOX MODAL
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(imgSrc, captionText) {
    if (lightbox && lightboxImg && lightboxCaption) {
        lightboxImg.src = imgSrc;
        lightboxCaption.textContent = captionText;
        
        lightbox.style.display = 'flex';
        // Trigger reflow
        lightbox.offsetHeight;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('show');
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            lightbox.style.display = 'none';
        }, 400);
    }
}

// ==========================================
// 6. CONTACT FORM SUBMISSION
// ==========================================
const contactForm = document.getElementById('contact-form');
const contactSuccessMsg = document.getElementById('contact-success-msg');

function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('contact-name').value.trim();
    const contact = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    if (!name || !contact || !message) {
        alert('Please fill out all required fields.');
        return;
    }
    
    // Simulate contact form submit logic
    const submitBtn = document.getElementById('contact-submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending Message... <i class="fas fa-spinner fa-spin"></i>';
    
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Hide form fields or display confirmation alert
        contactForm.reset();
        contactSuccessMsg.classList.remove('hidden');
        
        // Automatically hide the alert after 6 seconds
        setTimeout(() => {
            contactSuccessMsg.classList.add('hidden');
        }, 6000);
    }, 1200);
}

// ==========================================
// 7. FLOATING WHATSAPP CHAT CONTROL
// ==========================================
const waBubble = document.getElementById('wa-bubble');
const waTimePlaceholder = document.getElementById('wa-time-placeholder');

// Auto set current time inside the greeting bubble
if (waTimePlaceholder) {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // convert 0 to 12
    minutes = minutes < 10 ? '0' + minutes : minutes;
    waTimePlaceholder.textContent = `${hours}:${minutes} ${ampm}`;
}

function toggleWhatsAppChatBubble() {
    if (waBubble) {
        waBubble.classList.toggle('hidden');
    }
}

// Close WhatsApp chat bubble when clicking anywhere outside of the container
document.addEventListener('click', (event) => {
    const waContainer = document.getElementById('whatsapp-container');
    if (waContainer && waBubble && !waContainer.contains(event.target)) {
        waBubble.classList.add('hidden');
    }
});

// ==========================================
// 8. SCROLL INTERSECTION OBSERVER ANIMATIONS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Add scroll animation target class to section elements and grids
    const revealTargets = [
        '.section-header', 
        '.about-text-content', 
        '.feature-card', 
        '.room-card', 
        '.facility-item', 
        '.gallery-item', 
        '.testimonial-card',
        '.contact-info-panel', 
        '.contact-form-panel',
        '.map-container'
    ];
    
    revealTargets.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('reveal-on-scroll');
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of element is visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        revealObserver.observe(el);
    });
});
