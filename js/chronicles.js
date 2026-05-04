/* ============================================
   CHRONICLES OF SILENCE — GSAP Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // ===== INIT WITHOUT PRELOADER =====
    initAnimations();
    document.querySelector('.cur').classList.add('on');
    document.querySelector('.cur-ring').classList.add('on');

    // ===== CUSTOM CURSOR =====
    const cursorDot = document.querySelector('.cur');
    const cursorRing = document.querySelector('.cur-ring');
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.08 });
    });

    gsap.ticker.add(() => {
        ringX += (mouseX - ringX) * 0.07;
        ringY += (mouseY - ringY) * 0.07;
        gsap.set(cursorRing, { x: ringX, y: ringY });
    });

    // Hover states
    const hoverElements = document.querySelectorAll('a, button, [data-lb], .tunnel-cell, .mg2-item, .axis-label');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
            cursorRing.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
            cursorRing.classList.remove('hover');
        });
    });

    // Hide on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursorDot.style.display = 'none';
        cursorRing.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // ===== TIMELINE AXIS SCROLL =====
    const axisFill = document.querySelector('.timeline-axis-fill');
    const axisDots = document.querySelectorAll('.axis-label');
    const sections = document.querySelectorAll('[data-section]');

    window.addEventListener('scroll', () => {
        const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
        if (axisFill) axisFill.style.height = scrollPct + '%';

        sections.forEach((sec, i) => {
            const rect = sec.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.5 && rect.bottom > 0) {
                axisDots.forEach(d => d.classList.remove('active'));
                if (axisDots[i]) axisDots[i].classList.add('active');
            }
        });
    });

    // Axis dot clicks
    axisDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const target = dot.dataset.target;
            if (target) {
                const el = document.querySelector(target);
                if (el) {
                    gsap.to(window, { scrollTo: { y: el, offsetY: 60 }, duration: 1, ease: 'power3.inOut' });
                }
            }
        });
    });

    // ===== MOBILE MENU =====
    const menuBtn = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mob-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const spans = menuBtn.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                gsap.to(spans[0], { rotation: 45, y: 7, duration: 0.3 });
                gsap.to(spans[1], { opacity: 0, duration: 0.2 });
                gsap.to(spans[2], { rotation: -45, y: -7, duration: 0.3 });
            } else {
                gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
                gsap.to(spans[1], { opacity: 1, duration: 0.2 });
                gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const spans = menuBtn.querySelectorAll('span');
                gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
                gsap.to(spans[1], { opacity: 1, duration: 0.2 });
                gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                gsap.to(window, { scrollTo: { y: target, offsetY: 60 }, duration: 1.2, ease: 'power3.inOut' });
            }
        });
    });

    // ===== GSAP ANIMATIONS =====
    function initAnimations() {
        // Tunnel frames entrance
        gsap.utils.toArray('.tunnel-frame').forEach((frame, i) => {
            gsap.to(frame, {
                opacity: parseFloat(getComputedStyle(frame).opacity) || 0.1,
                duration: 1.5,
                delay: i * 0.12,
                ease: 'power2.out'
            });
        });

        // Hero entrance sequence
        const heroTl = gsap.timeline({ delay: 0.3 });
        heroTl
            .to('.hero-center-img', { opacity: 1, duration: 1.2, ease: 'power2.out' })
            .to('.hero-chron-label', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6')
            .to('.hero-chron-title', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.5')
            .to('.hero-chron-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
            .to('.hero-scroll-hint', { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3');

        // Hero parallax
        gsap.to('.hero-center-img img', {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: { trigger: '.hero-chron', start: 'top top', end: 'bottom top', scrub: 1 }
        });

        gsap.to('.hero-text-layer', {
            opacity: 0,
            y: -40,
            ease: 'none',
            scrollTrigger: { trigger: '.hero-chron', start: '50% top', end: 'bottom top', scrub: 1 }
        });

        // ===== TUNNEL ROWS =====
        gsap.utils.toArray('.tunnel-row').forEach(row => {
            gsap.from(row, {
                opacity: 0,
                y: 80,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none none' }
            });
        });

        // Cell parallax
        gsap.utils.toArray('.tunnel-cell img').forEach(img => {
            gsap.fromTo(img,
                { scale: 1.15 },
                { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } }
            );
        });

        // DOF: clear blur on scroll
        gsap.utils.toArray('.tunnel-cell.dof').forEach(cell => {
            ScrollTrigger.create({
                trigger: cell,
                start: 'top 80%',
                onEnter: () => cell.classList.add('clear'),
                once: true
            });
        });

        // ===== FEATURED SECTION =====
        gsap.from('.feat-img-wrap', {
            opacity: 0,
            x: -100,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.featured-chron', start: 'top 70%', toggleActions: 'play none none none' }
        });

        gsap.from('.feat-text > *', {
            opacity: 0,
            x: 60,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.featured-chron', start: 'top 60%', toggleActions: 'play none none none' }
        });

        gsap.to('.feat-bg img', {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: '.featured-chron', start: 'top bottom', end: 'bottom top', scrub: 1 }
        });

        // ===== MASONRY =====
        gsap.utils.toArray('.mg2-item').forEach(item => {
            gsap.from(item, {
                opacity: 0,
                y: 40,
                scale: 0.96,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: { trigger: item, start: 'top 90%', toggleActions: 'play none none none' }
            });
        });

        // ===== PHILOSOPHY =====
        gsap.from('.philo-inner > *', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.philo-chron', start: 'top 70%', toggleActions: 'play none none none' }
        });

        // ===== CONTACT =====
        gsap.from('.c-left > *', {
            opacity: 0,
            x: -30,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.contact-chron', start: 'top 70%', toggleActions: 'play none none none' }
        });

        gsap.from('.c-right', {
            opacity: 0,
            x: 30,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.contact-chron', start: 'top 65%', toggleActions: 'play none none none' }
        });
    }

    // ===== LIGHTBOX =====
    const lightbox = document.querySelector('.lb2');
    const lbImg = lightbox.querySelector('img');
    const lbCounter = lightbox.querySelector('.lb2-count');
    const lbClose = lightbox.querySelector('.lb2-close');
    const lbPrev = lightbox.querySelector('.lb2-p');
    const lbNext = lightbox.querySelector('.lb2-n');
    let lbImages = [];
    let lbIndex = 0;

    function collectImages() {
        lbImages = [];
        document.querySelectorAll('[data-lb]').forEach(el => {
            const img = el.querySelector('img');
            if (img) {
                lbImages.push(img.src.replace(/format=\d+w/, 'format=1500w'));
            }
        });
    }

    function openLB(index) {
        collectImages();
        lbIndex = index;
        updateLB();
    lightbox.classList.add('on');
        document.body.style.overflow = 'hidden';
    }

    function closeLB() {
    lightbox.classList.remove('on');
        document.body.style.overflow = '';
    }

    function updateLB() {
        gsap.fromTo(lbImg, { opacity: 0, scale: 0.93 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
        lbImg.src = lbImages[lbIndex];
        lbCounter.textContent = `${lbIndex + 1} / ${lbImages.length}`;
    }

    document.querySelectorAll('[data-lb]').forEach((el, i) => {
        el.addEventListener('click', () => openLB(i));
    });

    lbClose.addEventListener('click', closeLB);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLB(); });
    lbPrev.addEventListener('click', (e) => { e.stopPropagation(); lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length; updateLB(); });
    lbNext.addEventListener('click', (e) => { e.stopPropagation(); lbIndex = (lbIndex + 1) % lbImages.length; updateLB(); });

    document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('on')) return;
        if (e.key === 'Escape') closeLB();
        if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length; updateLB(); }
        if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbImages.length; updateLB(); }
    });
});