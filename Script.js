// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize everything
    initPortfolio();
});

function initPortfolio() {
    // Remove loading screen
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 1000);

    // Typing Effect
    const texts = [
        "Full Stack Developer",
        "PHP Developer",
        "MySQL Expert",
        "Frontend Specialist",
        "Web Application Developer",
        "Problem Solver"
    ];
    
    let speed = 100;
    let eraseSpeed = 50;
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    const typingElement = document.querySelector('.typing-text');

    function type() {
        if (!typingElement || isPaused) return;
        
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            speed = eraseSpeed;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            speed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            speed = 1500; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            speed = 500; // Pause before typing next
        }

        setTimeout(type, speed);
    }

    if (typingElement) {
        setTimeout(type, 1000);
    }

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('i');
    
    if (themeToggle && themeIcon) {
        // Check for saved theme or prefer-color-scheme
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            document.body.classList.add('dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            
            if (document.body.classList.contains('dark')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
            if (menuToggle) menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // Scroll animations
    const fadeElements = document.querySelectorAll('.section, .project-card, .skill-category');
    
    const fadeInOnScroll = () => {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('fade-in');
            }
        });
    };

    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // Initial check

    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const name = this.querySelector('input[type="text"]');
            const email = this.querySelector('input[type="email"]');
            const subject = this.querySelector('input[placeholder="Subject"]');
            const message = this.querySelector('textarea');
            
            // Simple validation
            if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual backend in production)
            setTimeout(() => {
                // In production, use Formspree or your own backend
                // Example with Formspree:
                // fetch('https://formspree.io/f/your-form-id', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({
                //         name: name.value,
                //         email: email.value,
                //         subject: subject.value,
                //         message: message.value
                //     })
                // })
                
                // For demo purposes
                console.log('Form submitted:', {
                    name: name.value,
                    email: email.value,
                    subject: subject.value,
                    message: message.value
                });
                
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                
                // Reset form
                this.reset();
                
                // Restore button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // Notification function
    function showNotification(message, type = 'success') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }

    // Skill bars animation
    const skillBars = document.querySelectorAll('.skill-level');
    
    const animateSkillBars = () => {
        skillBars.forEach((bar, index) => {
            const width = bar.style.width || getComputedStyle(bar).width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.transition = `width 1.5s ease-in-out ${index * 0.2}s`;
                bar.style.width = width;
            }, 300);
        });
    };

    // Animate skill bars when they come into view
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.skill-category').forEach(skill => {
        skillObserver.observe(skill);
    });

    // Floating elements animation enhancement
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach((icon, index) => {
        // Randomize animation delay and duration slightly
        const delay = index * 0.5;
        const duration = 3 + Math.random() * 2;
        
        icon.style.animationDelay = `${delay}s`;
        icon.style.animationDuration = `${duration}s`;
    });

    // CRUD Project Modal
    initCRUDModal();
    
    // Image error handling
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            console.log(`Image failed to load: ${this.src}`);
            // Don't change source for project images
            if (!this.src.includes('images/')) {
                this.style.display = 'none';
            }
        };
    });
    
    // Add notification styles
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: var(--radius);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 9999;
            transform: translateX(120%);
            transition: transform 0.3s ease;
            max-width: 400px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        body.dark .notification {
            background: #1e293b;
            color: var(--light);
        }
        
        .notification.success {
            border-left: 4px solid var(--success);
        }
        
        .notification.error {
            border-left: 4px solid var(--danger);
        }
        
        .notification i {
            font-size: 1.2rem;
        }
        
        .notification.success i {
            color: var(--success);
        }
        
        .notification.error i {
            color: var(--danger);
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--gray);
            cursor: pointer;
            margin-left: auto;
            padding: 5px;
            border-radius: 4px;
            transition: var(--transition);
        }
        
        .notification-close:hover {
            background: rgba(0, 0, 0, 0.1);
        }
        
        body.dark .notification-close:hover {
            background: rgba(255, 255, 255, 0.1);
        }
    `;
    document.head.appendChild(notificationStyles);
}

// CRUD Modal Functionality
function initCRUDModal() {
    const crudButtons = document.querySelectorAll('[data-project="crud"]');
    const crudModal = document.getElementById('crudModal');
    
    if (!crudModal) return;
    
    const closeBtn = crudModal.querySelector('.modal-close');
    const closeModalBtn = crudModal.querySelector('.close-modal-btn');

    crudButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(crudModal);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            closeModal(crudModal);
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            closeModal(crudModal);
        });
    }

    // Close modal when clicking outside
    crudModal.addEventListener('click', (e) => {
        if (e.target === crudModal) {
            closeModal(crudModal);
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && crudModal.classList.contains('show')) {
            closeModal(crudModal);
        }
    });
}

function openModal(modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Intersection Observer for lazy loading images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

// Add loading="lazy" attribute to images for better performance
document.querySelectorAll('img').forEach(img => {
    img.loading = 'lazy';
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu and modals
    if (e.key === 'Escape') {
        // Close mobile menu
        const navMenu = document.querySelector('.nav-menu');
        const menuToggle = document.querySelector('.menu-toggle');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
        
        // Close any open modal
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            closeModal(openModal);
        }
    }
    
    // Space key scrolls down (only when not in input/textarea)
    if (e.key === ' ' && !e.target.matches('input, textarea, button')) {
        e.preventDefault();
        window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    }
});

// Add window load event for final touches
window.addEventListener('load', () => {
    // Add fade-in class to all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('fade-in');
    });
    
    // Update copyright year
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        const year = new Date().getFullYear();
        copyright.textContent = copyright.textContent.replace('2024', year);
    }
});