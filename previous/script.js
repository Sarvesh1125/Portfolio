/**
 * SARVESH NIRHALI - DYNAMIC PORTFOLIO INTERACTION ENGINE
 * 
 * Features:
 * - HTML5 Canvas Constellation Physics with Mouse Proximity
 * - Mouse Spotlight Tracker
 * - Typing Text Rotator
 * - Reading Scroll Progress & SVG Circular Back-to-Top Button
 * - IntersectionObserver Scroll Reveal & Animated Number Counters
 * - Skill & Project Interactive Category Filtering
 * - Project Deep-Dive Modals with Keyboard Navigation
 * - Contact Form Validation & Toast Notification System
 * - One-Click Quick Hello & Clipboard Copying
 * - Persistent Dark / Light Mode Switching
 */

(function () {
    'use strict';

    // -------------------------------------------------------------------------
    // 1. Theme Switcher (Dark / Light Mode)
    // -------------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const rootHtml = document.documentElement;

    // Check localStorage or system preference
    const savedTheme = localStorage.getItem('theme-preference');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    rootHtml.setAttribute('data-theme', initialTheme);

    function toggleTheme() {
        const currentTheme = rootHtml.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        rootHtml.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme-preference', newTheme);
        showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'info');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // -------------------------------------------------------------------------
    // 2. Interactive Canvas Particle Constellation Background
    // -------------------------------------------------------------------------
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particlesArray = [];

    const mousePos = {
        x: null,
        y: null,
        radius: 120
    };

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });

    window.addEventListener('mousemove', (e) => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mousePos.x = null;
        mousePos.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.8;
            this.speedY = (Math.random() - 0.5) * 0.8;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce off edges
            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

            // Mouse proximity repulsion
            if (mousePos.x !== null && mousePos.y !== null) {
                const dx = mousePos.x - this.x;
                const dy = mousePos.y - this.y;
                const distance = Math.hypot(dx, dy);

                if (distance < mousePos.radius) {
                    const angle = Math.atan2(dy, dx);
                    const force = (mousePos.radius - distance) / mousePos.radius;
                    this.x -= Math.cos(angle) * force * 2.5;
                    this.y -= Math.sin(angle) * force * 2.5;
                }
            }
        }

        draw(color) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 75);
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();

    function connectParticles(isLightMode) {
        const maxDistance = 120;
        const baseColor = isLightMode ? '2, 132, 199' : '0, 242, 254';

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a + 1; b < particlesArray.length; b++) {
                const dx = particlesArray[a].x - particlesArray[b].x;
                const dy = particlesArray[a].y - particlesArray[b].y;
                const distance = Math.hypot(dx, dy);

                if (distance < maxDistance) {
                    const opacity = (1 - distance / maxDistance) * (isLightMode ? 0.15 : 0.22);
                    ctx.strokeStyle = `rgba(${baseColor}, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isLightMode = rootHtml.getAttribute('data-theme') === 'light';
        const particleColor = isLightMode ? 'rgba(2, 132, 199, 0.45)' : 'rgba(0, 242, 254, 0.6)';

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw(particleColor);
        }
        connectParticles(isLightMode);
        animationFrameId = requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // Pause canvas physics when user switches tabs to save battery
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationFrameId);
        } else {
            animateParticles();
        }
    });

    // -------------------------------------------------------------------------
    // 3. Mouse Interactive Spotlight Glow
    // -------------------------------------------------------------------------
    const spotlight = document.getElementById('cursorSpotlight');
    if (spotlight && window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            spotlight.style.left = `${e.clientX}px`;
            spotlight.style.top = `${e.clientY}px`;
        });
    }

    // -------------------------------------------------------------------------
    // 4. Hero Section Typing Text Rotator
    // -------------------------------------------------------------------------
    const typedTextElement = document.getElementById('typedText');
    const roles = [
        'Computer Science Engineer',
        'Full-Stack Developer',
        'Modern Web Architect',
        'C++ & Algorithms Enthusiast',
        'Dynamic UI/UX Creator'
    ];

    let currentRoleIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeLoop() {
        const currentRole = roles[currentRoleIndex];

        if (isDeleting) {
            typedTextElement.textContent = currentRole.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = 50;
        } else {
            typedTextElement.textContent = currentRole.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && currentCharIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at end of text
            isDeleting = true;
        } else if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next
        }

        setTimeout(typeLoop, typingSpeed);
    }

    if (typedTextElement) {
        setTimeout(typeLoop, 800);
    }

    // -------------------------------------------------------------------------
    // 5. Scroll Progress Bar & Back to Top Indicator
    // -------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const progressCircle = document.querySelector('.progress-ring__circle');
    const circleRadius = progressCircle ? progressCircle.r.baseVal.value : 20;
    const circleCircumference = 2 * Math.PI * circleRadius;

    if (progressCircle) {
        progressCircle.style.strokeDasharray = `${circleCircumference} ${circleCircumference}`;
        progressCircle.style.strokeDashoffset = circleCircumference;
    }

    function handleScrollUpdates() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        // Top progress bar
        if (scrollProgressBar) {
            scrollProgressBar.style.width = `${scrollPercent}%`;
        }

        // Back to top floating button visibility & SVG circular ring
        if (backToTopBtn) {
            if (scrollTop > 350) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }

            if (progressCircle) {
                const offset = circleCircumference - (scrollPercent / 100) * circleCircumference;
                progressCircle.style.strokeDashoffset = offset;
            }
        }

        // Navbar blur on scroll
        if (navbar) {
            if (scrollTop > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    window.addEventListener('scroll', handleScrollUpdates, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // -------------------------------------------------------------------------
    // 6. Sticky Navbar, Mobile Drawer & Active Scroll Spy
    // -------------------------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Close menu when a link is clicked
        allNavLinks.forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
                mobileMenuBtn.classList.remove('open');
                navLinks.classList.remove('open');
            }
        });
    }

    // Scroll Spy using IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                allNavLinks.forEach((link) => {
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach((sec) => scrollSpyObserver.observe(sec));

    // -------------------------------------------------------------------------
    // 7. Scroll Reveal Animations & Animated Number Counters
    // -------------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-up, .reveal-scale, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));

    // Animated Counter Stats
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach((counter) => {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const duration = 1600; // ms
                    const stepTime = 25;
                    const totalSteps = duration / stepTime;
                    const increment = target / totalSteps;
                    let current = 0;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current);
                        }
                    }, stepTime);
                });
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Animate Skill Progress Bars when in view
    const skillBars = document.querySelectorAll('.progress-bar-fill');
    const skillBarsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.2 });

    skillBars.forEach((bar) => skillBarsObserver.observe(bar));

    // -------------------------------------------------------------------------
    // 8. Skill Category Tab Filtering
    // -------------------------------------------------------------------------
    const skillTabBtns = document.querySelectorAll('.skill-tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            skillTabBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const selectedCat = btn.getAttribute('data-category');

            skillCards.forEach((card) => {
                const cardCategories = card.getAttribute('data-category').split(' ');
                if (selectedCat === 'all' || cardCategories.includes(selectedCat)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });

    // -------------------------------------------------------------------------
    // 9. Project Filtering & 3D Tilt Micro-Interactions
    // -------------------------------------------------------------------------
    const projectFilterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // 3D Perspective Tilt on Mouse Movement for Project Cards
    if (window.matchMedia('(hover: hover)').matches) {
        projectCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) * 6;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
            });
        });
    }

    // -------------------------------------------------------------------------
    // 10. Project Modals Management
    // -------------------------------------------------------------------------
    const modalOverlay = document.getElementById('projectModalOverlay');
    const openModalTriggers = document.querySelectorAll('[data-modal]');
    const allModals = document.querySelectorAll('.project-modal');

    function openModal(modalId) {
        const targetModal = document.getElementById(modalId);
        if (!targetModal || !modalOverlay) return;

        allModals.forEach((m) => m.classList.remove('active'));
        modalOverlay.classList.add('open');
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('open');
        allModals.forEach((m) => m.classList.remove('active'));
        document.body.style.overflow = '';
    }

    openModalTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    // Close buttons inside modals
    document.querySelectorAll('.modal-close-btn, .modal-close-action').forEach((btn) => {
        btn.addEventListener('click', closeModal);
    });

    // Close on overlay backdrop click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
            closeModal();
        }
    });

    // -------------------------------------------------------------------------
    // 11. Toast Notification Utility
    // -------------------------------------------------------------------------
    const toastContainer = document.getElementById('toastContainer');

    function showToast(message, type = 'success', duration = 3500) {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Trigger slide-in
        setTimeout(() => toast.classList.add('show'), 20);

        // Slide out and remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, duration);
    }

    // -------------------------------------------------------------------------
    // 12. Instant "Say Hello" Action Box
    // -------------------------------------------------------------------------
    const quickHelloBtn = document.getElementById('quickHelloBtn');
    const quickHelloResponse = document.getElementById('quickHelloResponse');

    if (quickHelloBtn && quickHelloResponse) {
        quickHelloBtn.addEventListener('click', () => {
            quickHelloBtn.disabled = true;
            quickHelloResponse.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Connecting...`;

            setTimeout(() => {
                quickHelloResponse.innerHTML = `
                    <div style="margin-top: 8px; line-height: 1.5; color: var(--accent-cyan);">
                        <strong>✨ Hello from Sarvesh!</strong><br>
                        Thank you for exploring my portfolio. Let's build something exceptional together!
                    </div>
                `;
                showToast('Welcome! Thanks for stopping by.', 'success');
                quickHelloBtn.disabled = false;
            }, 600);
        });
    }

    // -------------------------------------------------------------------------
    // 13. Copy Email to Clipboard
    // -------------------------------------------------------------------------
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.getAttribute('data-email') || 'sarvesh.work18@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                const btnText = copyEmailBtn.querySelector('.btn-text');
                const originalText = btnText.textContent;
                btnText.textContent = 'Copied to Clipboard!';
                copyEmailBtn.style.borderColor = 'var(--accent-green)';
                showToast(`Copied ${email} to clipboard!`, 'success');

                setTimeout(() => {
                    btnText.textContent = originalText;
                    copyEmailBtn.style.borderColor = '';
                }, 2500);
            }).catch(() => {
                showToast('Unable to copy automatically. Email: sarvesh.work18@gmail.com', 'info');
            });
        });
    }

    // -------------------------------------------------------------------------
    // 14. Interactive Contact Form Validation & Submission
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const subjectInput = document.getElementById('subjectInput');
    const messageInput = document.getElementById('messageInput');
    const submitBtn = document.getElementById('submitFormBtn');

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function setError(input, errorElementId, message) {
        const errorEl = document.getElementById(errorElementId);
        if (errorEl) errorEl.textContent = message;
        input.style.borderColor = 'var(--accent-red)';
    }

    function clearError(input, errorElementId) {
        const errorEl = document.getElementById(errorElementId);
        if (errorEl) errorEl.textContent = '';
        input.style.borderColor = '';
    }

    if (contactForm) {
        // Real-time error clearance on input
        nameInput.addEventListener('input', () => clearError(nameInput, 'nameError'));
        emailInput.addEventListener('input', () => clearError(emailInput, 'emailError'));
        subjectInput.addEventListener('input', () => clearError(subjectInput, 'subjectError'));
        messageInput.addEventListener('input', () => clearError(messageInput, 'messageError'));

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                setError(nameInput, 'nameError', 'Please enter your name');
                isValid = false;
            } else {
                clearError(nameInput, 'nameError');
            }

            // Validate Email
            if (!emailInput.value.trim()) {
                setError(emailInput, 'emailError', 'Please enter your email address');
                isValid = false;
            } else if (!validateEmail(emailInput.value.trim())) {
                setError(emailInput, 'emailError', 'Please enter a valid email address');
                isValid = false;
            } else {
                clearError(emailInput, 'emailError');
            }

            // Validate Subject
            if (!subjectInput.value.trim()) {
                setError(subjectInput, 'subjectError', 'Please enter a subject');
                isValid = false;
            } else {
                clearError(subjectInput, 'subjectError');
            }

            // Validate Message
            if (!messageInput.value.trim()) {
                setError(messageInput, 'messageError', 'Please write your message');
                isValid = false;
            } else if (messageInput.value.trim().length < 10) {
                setError(messageInput, 'messageError', 'Message should be at least 10 characters long');
                isValid = false;
            } else {
                clearError(messageInput, 'messageError');
            }

            if (!isValid) return;

            // Simulate form dispatching with interactive UI feedback
            const btnText = submitBtn.querySelector('.btn-text');
            const originalBtnText = btnText.textContent;
            submitBtn.disabled = true;
            btnText.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...`;

            setTimeout(() => {
                showToast(`Thank you, ${nameInput.value.trim()}! Your message has been sent successfully.`, 'success', 5000);
                contactForm.reset();
                submitBtn.disabled = false;
                btnText.textContent = originalBtnText;

                // Also trigger mailto in background if user desires direct email client
                const mailtoLink = `mailto:sarvesh.work18@gmail.com?subject=${encodeURIComponent(subjectInput.value || 'Portfolio Contact')}&body=${encodeURIComponent(messageInput.value || '')}`;
            }, 1200);
        });
    }

})();
