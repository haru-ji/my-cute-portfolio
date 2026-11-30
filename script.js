/* RIZALYN Portfolio — interactions */

document.body.classList.add('js-ready');

/* /dont touch this has to run before the rest, otherwise the theme flashes white on load */
/* Apply the saved theme before first paint to avoid a flash. */
(function applyStoredTheme() {
    try {
        if (localStorage.getItem('portfolioTheme') === 'light') {
            document.body.classList.add('light-theme');
        }
    } catch (error) {
        /* localStorage can be unavailable in private modes. */
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    setupThemeToggle();
    setupHamburgerMenu();
    setupSmoothScroll();
    setupActiveNav();
    setupRevealOnScroll();
    setupTypingAnimation();
    setupContactForm();
    setupNameLetterHover();
    setupYear();
});

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = readStorage('portfolioTheme');
    const startingTheme = savedTheme === 'light' ? 'light' : 'dark';

    setTheme(startingTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
            setTheme(nextTheme);
            writeStorage('portfolioTheme', nextTheme);
        });
    }
}

function setTheme(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const isLight = theme === 'light';

    document.body.classList.toggle('light-theme', isLight);

    if (themeToggle) {
        themeToggle.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
        themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    }

    if (themeMeta) {
        themeMeta.setAttribute('content', isLight ? '#f6f5f8' : '#0a0a0e');
    }
}

function setupHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navRight = document.getElementById('navRight');
    const navScrim = document.getElementById('navScrim');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navRight) return;

    const setMenuState = (isOpen) => {
        hamburger.classList.toggle('active', isOpen);
        navRight.classList.toggle('active', isOpen);
        /* /dont touch this locks the page behind the drawer, without it mobile scrolls under the menu */
        document.body.classList.toggle('menu-open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');

        if (navScrim) {
            navScrim.classList.toggle('active', isOpen);
            navScrim.setAttribute('aria-hidden', String(!isOpen));
        }
    };

    const closeMenu = () => setMenuState(false);

    hamburger.addEventListener('click', () => {
        setMenuState(!navRight.classList.contains('active'));
    });

    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    if (navScrim) {
        navScrim.addEventListener('click', closeMenu);
    }

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.navbar') && !event.target.closest('.nav-scrim')) {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) {
            closeMenu();
        }
    });
}

function setupSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });

            if (link.classList.contains('skip-link')) {
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });
}

function setupActiveNav() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('section[id]'));

    if (!navLinks.length || !sections.length) return;

    const updateActiveLink = () => {
        /* /fix 140 is eyeballed (nav height plus a bit), if the navbar height changes this drifts */
        const scrollPosition = window.scrollY + 140;
        let currentSection = '';

        sections.forEach((section) => {
            if (section.offsetTop <= scrollPosition) {
                currentSection = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
}

function setupRevealOnScroll() {
    const revealItems = document.querySelectorAll('.reveal');

    if (!revealItems.length) return;

    if (!('IntersectionObserver' in window)) {
        revealItems.forEach((item) => item.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
    });

    revealItems.forEach((item) => observer.observe(item));
}

function setupTypingAnimation() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;

    const phrases = ['Graphic Designer', 'Calligraphy Artist'];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        typingText.textContent = phrases[0];
        return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    /* /dont touch this these speeds are tuned by feel, faster looks twitchy and slower looks broken */
    const typingSpeed = 95;
    const deletingSpeed = 45;
    const delayBetweenPhrases = 2000;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            if (charIndex > 0) {
                charIndex--;
                typingText.textContent = currentPhrase.substring(0, charIndex);
                setTimeout(type, deletingSpeed);
            } else {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(type, 450);
            }
        } else if (charIndex < currentPhrase.length) {
            charIndex++;
            typingText.textContent = currentPhrase.substring(0, charIndex);
            setTimeout(type, typingSpeed);
        } else {
            isDeleting = true;
            setTimeout(type, delayBetweenPhrases);
        }
    }

    type();
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const submitButton = contactForm.querySelector('.submit-button');

        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!isValidName(name)) {
            showNotification('Please enter a valid name using letters only', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
        }

        try {
            const formData = new FormData(contactForm);
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Message could not be sent');
            }

            showNotification('Message successfully sent', 'success');
            contactForm.reset();
        } catch (error) {
            /* /fix should log this somewhere, right now a failed send just disappears */
            showNotification('Message failed to send. Please try again.', 'error');
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';
            }
        }
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidName(name) {
    return /^(?:\p{L}+)(?:[ '\-]\p{L}+)*$/u.test(name);
}

function showNotification(message, type) {
    document.querySelectorAll('.notification').forEach((item) => item.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.setAttribute('role', 'status');
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('is-hiding');
        setTimeout(() => notification.remove(), 320);
    }, 4000);
}

function setupNameLetterHover() {
    const nameElements = document.querySelectorAll('.hero-name, .intro-name');
    if (!nameElements.length) return;

    /* /dont touch this chops the name into spans so each letter can lift, it does break copying the name */
    nameElements.forEach((element) => {
        if (element.querySelector('.name-letter')) return;

        const text = (element.textContent || '').replace(/\s+/g, ' ').trim();
        element.textContent = '';

        for (const character of text) {
            if (character === ' ') {
                const space = document.createElement('span');
                space.className = 'name-space';
                space.innerHTML = '&nbsp;';
                element.appendChild(space);
            } else {
                const letter = document.createElement('span');
                const glyph = document.createElement('span');
                letter.className = 'name-letter';
                glyph.className = 'name-letter-glyph';
                glyph.textContent = character;
                letter.appendChild(glyph);
                element.appendChild(letter);
            }
        }
    });
}

function setupYear() {
    const year = document.getElementById('year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        /* Ignore unavailable storage. */
    }
}
