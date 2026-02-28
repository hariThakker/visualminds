document.addEventListener('DOMContentLoaded', () => {

    // --- Custom Cursor Glow ---
    const cursorGlow = document.getElementById('cursor-glow');

    document.addEventListener('mousemove', (e) => {
        // Smoothly follow cursor
        requestAnimationFrame(() => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    });

    // Expand cursor glow when hovering over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .card, .glass-panel');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '600px';
            cursorGlow.style.height = '600px';
            cursorGlow.style.opacity = '0.7';
        });
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '400px';
            cursorGlow.style.height = '400px';
            cursorGlow.style.opacity = '0.5';
        });
    });

    // --- Navbar Hide/Show on Scroll ---
    let lastScrollY = window.scrollY;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });

    // --- Interaction Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe standard fade-in elements
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => scrollObserver.observe(el));

    // Staggered animations for cards
    const staggerContainers = document.querySelectorAll('.services-grid');

    const staggerObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.stagger-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 150); // 150ms delay between each item
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    staggerContainers.forEach(container => staggerObserver.observe(container));

    // --- Interactive Mouse Parallax for Node Network ---
    const heroVisual = document.querySelector('.hero-visual');
    const nodes = document.querySelectorAll('.node');

    if (window.innerWidth > 900) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            // Calculate mouse position relative to center of visual area (-1 to 1)
            const xAxis = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const yAxis = ((e.clientY - rect.top) / rect.height) * 2 - 1;

            nodes.forEach((node, index) => {
                // Different depth factors based on node index to create parallax
                const depth = (index + 1) * 10;
                requestAnimationFrame(() => {
                    node.style.transform = `translate(${xAxis * depth}px, ${yAxis * depth}px)`;
                });
            });
        });

        heroVisual.addEventListener('mouseleave', () => {
            nodes.forEach(node => {
                requestAnimationFrame(() => {
                    node.style.transform = 'translate(0, 0)';
                });
            });
        });
    }

    // Form submission prevention (demo only)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Sent! ✨';
            btn.style.backgroundColor = 'var(--accent-secondary)';
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = 'var(--accent-primary)';
                form.reset();
            }, 3000);
        });
    }
});
