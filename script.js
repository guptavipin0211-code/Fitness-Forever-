document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // MOBILE NAVIGATION MENU
    // ==========================================
    const burgerToggle = document.getElementById('burgerToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (burgerToggle && navMenu) {
        burgerToggle.addEventListener('click', () => {
            burgerToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !burgerToggle.contains(e.target) && navMenu.classList.contains('active')) {
                burgerToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ==========================================
    // STICKY HEADER & ACTIVE NAV LINKS
    // ==========================================
    const header = document.querySelector('.main-header');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlighting based on scroll position
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for sticky header
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // INTERSECTION OBSERVER - SCROLL REVEAL
    // ==========================================
    const revealElements = document.querySelectorAll(
        '.reveal-slide-up, .reveal-slide-left, .reveal-slide-right, .reveal-scale, .reveal-fade'
    );

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class to animate elements
                entry.target.classList.add('active');
                // Optional: Unobserve element after animation triggers to run once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters screen
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================
    // STATS COUNT-UP ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseFloat(element.getAttribute('data-target'));
        const decimals = parseInt(element.getAttribute('data-decimals') || '0');
        const duration = 2000; // Animation length in ms
        let startTime = null;

        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const currentValue = progress * target;

            if (decimals > 0) {
                element.textContent = currentValue.toFixed(decimals);
            } else {
                element.textContent = Math.floor(currentValue).toLocaleString();
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure correct final value is displayed
                if (decimals > 0) {
                    element.textContent = target.toFixed(decimals);
                } else {
                    element.textContent = target.toLocaleString() + '+';
                }
            }
        };

        window.requestAnimationFrame(step);
    };

    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => animateCounter(num));
                    observer.unobserve(entry.target); // Trigger count up only once
                }
            });
        }, {
            threshold: 0.3
        });

        statsObserver.observe(statsSection);
    }

    // ==========================================
    // FORM SUBMIT HANDLER (INTERACTIVE SIMULATION)
    // ==========================================
    const trialForm = document.getElementById('freeTrialForm');
    const formStatus = document.getElementById('formStatus');

    if (trialForm && formStatus) {
        trialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get user name for personalized output
            const nameInput = document.getElementById('name').value;
            const firstName = nameInput.split(' ')[0] || 'there';

            // Simulate form submission animation
            const submitBtn = trialForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>REGISTERING...</span>';

            setTimeout(() => {
                // Reset form state
                trialForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Show success status styling
                formStatus.className = 'form-status success';
                formStatus.innerHTML = `<strong>Success!</strong> Congratulations ${firstName}, your 7-day VIP Pass is booked! Check your email for details.`;
                
                // Remove success message after 8 seconds
                setTimeout(() => {
                    formStatus.className = 'form-status';
                    formStatus.innerHTML = '';
                }, 8000);

            }, 1500); // 1.5 second loading feel
        });
    }

    // ==========================================
    // INTERACTIVE PARALLAX/ACCENT DYNAMICS
    // ==========================================
    // Subtle visual reaction on cursor move (Hero Floating cards shift slightly)
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        const floatingBadges = document.querySelectorAll('.floating-badge');
        
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
            
            floatingBadges.forEach((badge, idx) => {
                const depth = (idx + 1) * 0.4; // Outer elements move more
                badge.style.transform = `translate(${xAxis * depth}px, ${yAxis * depth}px)`;
            });
        });
    }
});
