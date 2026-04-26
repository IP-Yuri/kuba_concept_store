document.addEventListener("DOMContentLoaded", function() {
    
    /* --------------------------------------------------------------------------
       1. Intersection Observer for Scroll Reveals
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.avyr-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Check if element has a staggering delay
                const delay = entry.target.getAttribute('data-reveal-delay') || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, delay);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before it comes fully into view
        threshold: 0.1
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* --------------------------------------------------------------------------
       2. Parallax Effect for Hero Background
       -------------------------------------------------------------------------- */
    const heroBg = document.querySelector('.kuba-background img');
    
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            // Subtle parallax (moves image down at a fraction of scroll speed)
            heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        });
    }

    /* --------------------------------------------------------------------------
       3. Custom Luxury Cursor
       -------------------------------------------------------------------------- */
    const cursor = document.createElement('div');
    cursor.classList.add('luxury-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Expand cursor on interactive elements
    const interactives = document.querySelectorAll('a, button, input');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-expand'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-expand'));
    });

    /* --------------------------------------------------------------------------
       4. Mobile Hamburger Menu Toggle
       -------------------------------------------------------------------------- */
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.kuba-nav');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('nav-open');
            mobileNav.classList.toggle('nav-open');
        });

        // Close menu when clicking a link
        const navLinks = mobileNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('nav-open');
                mobileNav.classList.remove('nav-open');
            });
        });
    }
});
