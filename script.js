// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const floatingBooking = document.getElementById('floatingBooking');
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        
        // Animate hamburger menu
        const hamburgers = mobileMenuBtn.querySelectorAll('.hamburger');
        hamburgers.forEach((hamburger, index) => {
            if (mobileMenu.classList.contains('active')) {
                if (index === 0) {
                    hamburger.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                } else if (index === 1) {
                    hamburger.style.opacity = '0';
                } else if (index === 2) {
                    hamburger.style.transform = 'rotate(45deg) translate(-5px, -6px)';
                }
            } else {
                hamburger.style.transform = 'none';
                hamburger.style.opacity = '1';
            }
        });
    });
    
    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            const hamburgers = mobileMenuBtn.querySelectorAll('.hamburger');
            hamburgers.forEach(hamburger => {
                hamburger.style.transform = 'none';
                hamburger.style.opacity = '1';
            });
        });
    });
    
    // Floating booking widget visibility
    function toggleFloatingBooking() {
        const scrollPosition = window.scrollY;
        if (scrollPosition > 300) {
            floatingBooking.classList.add('visible');
        } else {
            floatingBooking.classList.remove('visible');
        }
    }
    
    // Initial check
    toggleFloatingBooking();
    
    // Listen for scroll events
    window.addEventListener('scroll', toggleFloatingBooking);
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe sections for animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Form handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the data to your server
            console.log('Form submitted:', formObject);
            
            // Show success message (you can customize this)
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }
    
    // Booking form handling
    const heroBookingForm = document.querySelector('.hero-booking-form');
    if (heroBookingForm) {
        const checkAvailabilityBtn = heroBookingForm.querySelector('.btn-primary');
        if (checkAvailabilityBtn) {
            checkAvailabilityBtn.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get booking form data
                const checkinDate = heroBookingForm.querySelector('input[type="date"]:first-of-type').value;
                const checkoutDate = heroBookingForm.querySelector('input[type="date"]:last-of-type').value;
                const guests = heroBookingForm.querySelector('select').value;
                
                // Validate dates
                if (!checkinDate || !checkoutDate) {
                    alert('Please select both check-in and check-out dates.');
                    return;
                }
                
                const checkin = new Date(checkinDate);
                const checkout = new Date(checkoutDate);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (checkin < today) {
                    alert('Check-in date cannot be in the past.');
                    return;
                }
                
                if (checkout <= checkin) {
                    alert('Check-out date must be after check-in date.');
                    return;
                }
                
                // Here you would typically redirect to booking system or send data to server
                console.log('Booking search:', {
                    checkin: checkinDate,
                    checkout: checkoutDate,
                    guests: guests
                });
                
                // For demo purposes, show an alert
                alert(`Searching availability for ${guests} from ${checkinDate} to ${checkoutDate}. Redirecting to booking system...`);
            });
        }
    }
    
    // Floating booking widget form handling
    const floatingBookingBtn = floatingBooking.querySelector('.btn-primary');
    if (floatingBookingBtn) {
        floatingBookingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // For demo purposes, scroll to hero booking form
            const heroBookingForm = document.querySelector('.hero-booking-form');
            if (heroBookingForm) {
                heroBookingForm.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    }
    
    // Gallery lightbox effect (simple implementation)
    const galleryItems = document.querySelectorAll('.gallery-item img');
    galleryItems.forEach(img => {
        img.addEventListener('click', function() {
            // Create lightbox overlay
            const lightbox = document.createElement('div');
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                cursor: pointer;
            `;
            
            // Create image element
            const lightboxImg = document.createElement('img');
            lightboxImg.src = this.src;
            lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 8px;
            `;
            
            lightbox.appendChild(lightboxImg);
            document.body.appendChild(lightbox);
            
            // Close lightbox on click
            lightbox.addEventListener('click', function() {
                document.body.removeChild(lightbox);
            });
            
            // Close lightbox on escape key
            const handleEscape = function(e) {
                if (e.key === 'Escape') {
                    document.body.removeChild(lightbox);
                    document.removeEventListener('keydown', handleEscape);
                }
            };
            document.addEventListener('keydown', handleEscape);
        });
    });
    
    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    function updateNavbarBackground() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }
    
    window.addEventListener('scroll', updateNavbarBackground);
    
    // Set minimum date for booking inputs to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
    
    // Auto-set checkout date when checkin is selected
    const checkinInputs = document.querySelectorAll('input[type="date"]:first-of-type');
    checkinInputs.forEach(checkinInput => {
        checkinInput.addEventListener('change', function() {
            const checkoutInput = this.parentElement.parentElement.nextElementSibling?.querySelector('input[type="date"]') ||
                                 this.closest('.booking-grid').querySelector('input[type="date"]:last-of-type');
            
            if (checkoutInput && this.value) {
                const checkinDate = new Date(this.value);
                const checkoutDate = new Date(checkinDate);
                checkoutDate.setDate(checkoutDate.getDate() + 1);
                
                checkoutInput.setAttribute('min', checkoutDate.toISOString().split('T')[0]);
                
                if (!checkoutInput.value || new Date(checkoutInput.value) <= checkinDate) {
                    checkoutInput.value = checkoutDate.toISOString().split('T')[0];
                }
            }
        });
    });
    
    // Parallax effect for hero background (desktop only)
    if (window.innerWidth > 768) {
        const heroBackground = document.querySelector('.hero-background');
        
        function updateParallax() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (heroBackground) {
                heroBackground.style.transform = `translateY(${rate}px)`;
            }
        }
        
        window.addEventListener('scroll', updateParallax);
    }
    
    // Add loading animation to cards when they come into view
    const cards = document.querySelectorAll('.accommodation-card, .experience-card, .testimonial-card');
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
});

// Utility function to format currency
function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
}

// Utility function to format dates
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to calculate nights between dates
function calculateNights(checkin, checkout) {
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const timeDiff = checkoutDate.getTime() - checkinDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

// Booking availability checker (mock function)
function checkAvailability(checkin, checkout, guests) {
    return new Promise((resolve) => {
        // Simulate API call delay
        setTimeout(() => {
            // Mock availability data
            const availability = {
                skyLodge: {
                    available: true,
                    price: 290,
                    currency: 'USD'
                },
                riverLodge: {
                    available: Math.random() > 0.3, // 70% chance of availability
                    price: 260,
                    currency: 'USD'
                }
            };
            
            resolve(availability);
        }, 1000);
    });
}

// Newsletter subscription (if you add a newsletter form)
function subscribeNewsletter(email) {
    return new Promise((resolve, reject) => {
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            reject(new Error('Please enter a valid email address.'));
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            console.log('Newsletter subscription:', email);
            resolve({ success: true, message: 'Thank you for subscribing!' });
        }, 500);
    });
}