/* ============================================
   VISUAL JOURNAL — GSAP ANIMATIONS & INTERACTIONS
   ============================================ */

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // ===== INIT WITHOUT PRELOADER =====
    initAnimations();
    document.querySelector('.cursor').classList.add('active');
    document.querySelector('.cursor-follower').classList.add('active');

    // ===== CUSTOM CURSOR =====
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1 });
    });

    gsap.ticker.add(() => {
        followerX += (mouseX - followerX) * 0.08;
        followerY += (mouseY - followerY) * 0.08;
        gsap.set(follower, { x: followerX, y: followerY });
    });

    // Hover states for interactive elements
    const interactiveEls = document.querySelectorAll('a, button, [data-lb], .gallery-cell, .mg-item, .timeline-image');
    interactiveEls.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });

    // Hide cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursor.style.display = 'none';
        follower.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // ===== NAVIGATION =====
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.nav-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const spans = menuBtn.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                gsap.to(spans[0], { rotation: 45, y: 8, duration: 0.3 });
                gsap.to(spans[1], { opacity: 0, duration: 0.2 });
                gsap.to(spans[2], { rotation: -45, y: -8, duration: 0.3 });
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
                gsap.to(window, {
                    scrollTo: { y: target, offsetY: 80 },
                    duration: 1.2,
                    ease: 'power3.inOut'
                });
            }
        });
    });

    // ===== GSAP ANIMATIONS =====
    function initAnimations() {
        // Hero entrance
        const heroTl = gsap.timeline({ delay: 0.3 });
        heroTl
            .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
            .to('.hero-title', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.5')
            .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6')
            .to('.hero-scroll', { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4')
            .to('.hero-counter', { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3');

        // Hero parallax on scroll
        gsap.to('.hero-bg-layer img', {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        // Hero text fade out on scroll
        gsap.to('.hero-glass', {
            opacity: 0,
            y: -60,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: '60% top',
                end: 'bottom top',
                scrub: 1
            }
        });

        // ===== GALLERY ROWS — Reveal on scroll =====
        gsap.utils.toArray('.gallery-row').forEach((row, i) => {
            gsap.from(row, {
                opacity: 0,
                y: 60,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: row,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // Individual cell parallax
        gsap.utils.toArray('.gallery-cell img').forEach(img => {
            gsap.fromTo(img,
                { scale: 1.15 },
                {
                    scale: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: img.parentElement,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1
                    }
                }
            );
        });

        // ===== FEATURED SECTION =====
        gsap.from('.featured-image-frame', {
            opacity: 0,
            x: -80,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.featured-section',
                start: 'top 70%',
                toggleActions: 'play none none none'
            }
        });

        gsap.from('.featured-text > *', {
            opacity: 0,
            x: 60,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.featured-section',
                start: 'top 60%',
                toggleActions: 'play none none none'
            }
        });

        // Featured bg parallax
        gsap.to('.featured-bg img', {
            yPercent: -15,
            ease: 'none',
            scrollTrigger: {
                trigger: '.featured-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });

        // ===== MASONRY GRID =====
        gsap.utils.toArray('.mg-item').forEach((item, i) => {
            gsap.from(item, {
                opacity: 0,
                y: 50,
                scale: 0.95,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // ===== PHILOSOPHY =====
        gsap.from('.philosophy-content > *', {
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.philosophy-section',
                start: 'top 70%',
                toggleActions: 'play none none none'
            }
        });

        // ===== TIMELINE ENTRIES =====
        gsap.utils.toArray('.timeline-entry').forEach((entry, i) => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: entry,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });

            tl.from(entry.querySelector('.timeline-dot'), {
                scale: 0,
                duration: 0.4,
                ease: 'back.out(2)'
            });

            tl.from(entry.querySelector('.timeline-image'), {
                opacity: 0,
                x: i % 2 === 0 ? -60 : 60,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.2');

            tl.from(entry.querySelector('.timeline-text'), {
                opacity: 0,
                x: i % 2 === 0 ? 60 : -60,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.6');
        });

        // ===== CONTACT =====
        gsap.from('.contact-left > *', {
            opacity: 0,
            x: -40,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 70%',
                toggleActions: 'play none none none'
            }
        });

        gsap.from('.contact-right', {
            opacity: 0,
            x: 40,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 65%',
                toggleActions: 'play none none none'
            }
        });
    }

    // ===== LIGHTBOX =====
    const lightbox = document.querySelector('.lightbox');
    const lbImg = lightbox.querySelector('img');
    const lbCounter = lightbox.querySelector('.lightbox-counter');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lb-prev');
    const lbNext = lightbox.querySelector('.lb-next');
    let lbImages = [];
    let lbIndex = 0;

    function collectImages() {
        lbImages = [];
        document.querySelectorAll('[data-lb]').forEach(el => {
            const img = el.querySelector('img');
            if (img) {
                // Get high-res version
                const src = img.src.replace(/format=\d+w/, 'format=1500w');
                lbImages.push(src);
            }
        });
    }

    function openLB(index) {
        collectImages();
        lbIndex = index;
        updateLB();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLB() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLB() {
        gsap.fromTo(lbImg, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
        lbImg.src = lbImages[lbIndex];
        lbCounter.textContent = `${lbIndex + 1} / ${lbImages.length}`;
    }

    document.querySelectorAll('[data-lb]').forEach((el, i) => {
        el.addEventListener('click', () => openLB(i));
    });

    lbClose.addEventListener('click', closeLB);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLB(); });

    lbPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
        updateLB();
    });

    lbNext.addEventListener('click', (e) => {
        e.stopPropagation();
        lbIndex = (lbIndex + 1) % lbImages.length;
        updateLB();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLB();
        if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length; updateLB(); }
        if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbImages.length; updateLB(); }
    });

    // ===== TIMELINE 3D GALLERY POPUP =====
    const tlPopup = document.getElementById('timelineGalleryPopup');
    const tlPopupImg = document.getElementById('timelineGalleryImg');
    const tlPopupTitle = document.getElementById('timelineGalleryTitle');
    const tlPopupLoc = document.getElementById('timelineGalleryLocation');
    const tlPopupStrip = document.getElementById('timelineGalleryStrip');
    const tlPopupCounter = document.getElementById('timelineGalleryCounter');
    const tlPopupClose = document.getElementById('timelineGalleryClose');
    const tlPopupPrev = document.getElementById('timelineGalleryPrev');
    const tlPopupNext = document.getElementById('timelineGalleryNext');

    let tlImages = [], tlIdx = 0, tlTitle = '', tlLoc = '';

    document.querySelectorAll('.timeline-entry[data-tl-gallery]').forEach(entry => {
        entry.style.cursor = 'pointer';
        entry.addEventListener('click', () => {
            try {
                tlImages = JSON.parse(entry.dataset.tlGallery);
                tlTitle = entry.dataset.tlTitle || '';
                tlLoc = entry.dataset.tlLocation || '';
                tlIdx = 0;
                openTL();
            } catch(e) { console.error(e); }
        });
    });

    function openTL() {
        tlPopupStrip.innerHTML = '';
        tlImages.forEach((src, i) => {
            const d = document.createElement('div');
            d.className = 'timeline-strip-item' + (i === 0 ? ' active' : '');
            d.innerHTML = '<img src="' + src.replace('format=1500w', 'format=200w') + '">';
            d.addEventListener('click', (e) => { e.stopPropagation(); tlIdx = i; updateTL(); });
            tlPopupStrip.appendChild(d);
        });
        updateTL();
        tlPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeTL() { tlPopup.classList.remove('active'); document.body.style.overflow = ''; }

    function updateTL() {
        gsap.fromTo(tlPopupImg, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
        tlPopupImg.src = tlImages[tlIdx];
        tlPopupTitle.textContent = tlTitle;
        tlPopupLoc.textContent = tlLoc;
        tlPopupCounter.textContent = (tlIdx + 1) + ' / ' + tlImages.length;
        tlPopupStrip.querySelectorAll('.timeline-strip-item').forEach((item, i) => {
            item.classList.toggle('active', i === tlIdx);
            if (i !== tlIdx) {
                const diff = i - tlIdx;
                item.style.transform = 'scale(' + Math.max(0.7, 1 - Math.abs(diff) * 0.1) + ') rotateY(' + (diff * 5) + 'deg)';
                item.style.opacity = Math.max(0.3, 1 - Math.abs(diff) * 0.2);
            } else {
                item.style.transform = 'scale(1.1) rotateY(0deg)';
                item.style.opacity = '1';
            }
        });
    }

    if (tlPopupClose) tlPopupClose.addEventListener('click', closeTL);
    if (tlPopup) tlPopup.addEventListener('click', (e) => { if (e.target === tlPopup) closeTL(); });
    if (tlPopupPrev) tlPopupPrev.addEventListener('click', (e) => { e.stopPropagation(); tlIdx = (tlIdx - 1 + tlImages.length) % tlImages.length; updateTL(); });
    if (tlPopupNext) tlPopupNext.addEventListener('click', (e) => { e.stopPropagation(); tlIdx = (tlIdx + 1) % tlImages.length; updateTL(); });
    document.addEventListener('keydown', (e) => {
        if (tlPopup && tlPopup.classList.contains('active')) {
            if (e.key === 'Escape') closeTL();
            if (e.key === 'ArrowLeft') { tlIdx = (tlIdx - 1 + tlImages.length) % tlImages.length; updateTL(); }
            if (e.key === 'ArrowRight') { tlIdx = (tlIdx + 1) % tlImages.length; updateTL(); }
        }
    });

    // ===== COUNTER ANIMATION IN HERO =====
    const heroCounter = document.querySelector('.hero-counter');
    if (heroCounter) {
        let imgCount = document.querySelectorAll('[data-lb]').length;
        heroCounter.textContent = `001 / ${String(imgCount).padStart(3, '0')}`;
    }
});
