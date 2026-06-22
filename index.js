document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------------------------------
    // 1. LENIS SMOOTH SCROLL INITIALIZATION
    // -----------------------------------------------------------------
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // -----------------------------------------------------------------
    // 2. CUSTOM CURSOR & MAGNETIC BUTTONS
    // -----------------------------------------------------------------
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorText = document.querySelector('.cursor-text');

    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: 'power2.out'
        });
        gsap.to(cursorDot, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: 'power2.out'
        });
    });

    // Magnetic buttons
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // Hover interactions for cursor
    const charWrappers = document.querySelectorAll('.char-wrapper');
    charWrappers.forEach(char => {
        const theme = char.closest('.slide-panel').getAttribute('data-theme');
        let accentColor = '#ffffff';
        if (theme === 'tamper-evident') accentColor = 'var(--tamper-accent)';
        if (theme === 'ice-cream') accentColor = 'var(--icecream-accent)';
        if (theme === 'sweet-box') accentColor = 'var(--sweetbox-accent)';
        if (theme === 'oval') accentColor = 'var(--oval-accent)';
        if (theme === 'round-square') accentColor = 'var(--roundsquare-accent)';
        if (theme === 'rectangle') accentColor = 'var(--rectangle-accent)';
        if (theme === 'round') accentColor = 'var(--round-accent)';

        char.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            cursorText.textContent = "TICKLE";
            gsap.to(cursor, {
                borderColor: accentColor,
                backgroundColor: `${accentColor}10`,
                scale: 1.1
            });
            gsap.to(cursorDot, {
                backgroundColor: accentColor,
                scale: 1.5
            });
        });

        char.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            gsap.to(cursor, {
                borderColor: 'rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.03)',
                scale: 1
            });
            gsap.to(cursorDot, {
                backgroundColor: '#ffffff',
                scale: 1
            });
        });
    });

    // -----------------------------------------------------------------
    // 3. GSAP HORIZONTAL SCROLL & HERO PARALLAX
    // -----------------------------------------------------------------
    // Hero elements parallax
    gsap.to('.hero-title', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Horizontal scroll panels
    // Horizontal scroll panels (Auto-playing & Button-controlled)
    const panels = gsap.utils.toArray('.slide-panel');
    const wrapper = document.querySelector('.horizontal-scroll-wrapper');
    
    // Toggle Fixed Bottom Nav & Side Arrows visibility
    ScrollTrigger.create({
        trigger: '.slider-section-pinned',
        start: 'top 20%',
        end: 'bottom 80%',
        onEnter: () => {
            document.querySelector('.fixed-bottom-nav').classList.add('active');
            document.getElementById('prev-slide-btn').classList.add('active');
            document.getElementById('next-slide-btn').classList.add('active');
        },
        onLeave: () => {
            document.querySelector('.fixed-bottom-nav').classList.remove('active');
            document.getElementById('prev-slide-btn').classList.remove('active');
            document.getElementById('next-slide-btn').classList.remove('active');
        },
        onEnterBack: () => {
            document.querySelector('.fixed-bottom-nav').classList.add('active');
            document.getElementById('prev-slide-btn').classList.add('active');
            document.getElementById('next-slide-btn').classList.add('active');
        },
        onLeaveBack: () => {
            document.querySelector('.fixed-bottom-nav').classList.remove('active');
            document.getElementById('prev-slide-btn').classList.remove('active');
            document.getElementById('next-slide-btn').classList.remove('active');
        },
    });

    let currentIndex = 0;
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');
    let autoPlayTimer;

    // Reset initial states for animations
    panels.forEach((panel) => {
        const title = panel.querySelector('.slide-title');
        const img = panel.querySelector('.main-product-img');
        const char = panel.querySelector('.char-wrapper');
        
        if (title) gsap.set(title, { x: -80, opacity: 0 });
        if (img) gsap.set(img, { scale: 0.7, opacity: 0, rotation: 15 });
        if (char) gsap.set(char, { scale: 0, rotation: 45 });
    });

    function animatePanel(index) {
        const panel = panels[index];
        const title = panel.querySelector('.slide-title');
        const img = panel.querySelector('.main-product-img');
        const char = panel.querySelector('.char-wrapper');
        
        const tl = gsap.timeline();
        if (title) tl.to(title, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0);
        if (img) tl.to(img, { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'back.out(1.2)' }, 0.2);
        if (char) tl.to(char, { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.7)' }, 0.5);
    }
    
    function updateArrows() {
        // Arrows are always active for infinite looping
        prevBtn.classList.remove('disabled');
        nextBtn.classList.remove('disabled');
    }

    function goToSlide(index, autoPlay = false) {
        // Handle looping boundaries
        if (index < 0) index = panels.length - 1;
        if (index >= panels.length) index = 0;
        
        // Hide previous panel elements
        const prevPanel = panels[currentIndex];
        const prevTitle = prevPanel.querySelector('.slide-title');
        const prevImg = prevPanel.querySelector('.main-product-img');
        const prevChar = prevPanel.querySelector('.char-wrapper');
        
        if (prevTitle) gsap.to(prevTitle, { x: -80, opacity: 0, duration: 0.4, ease: 'power2.in' });
        if (prevImg) gsap.to(prevImg, { scale: 0.7, opacity: 0, rotation: 15, duration: 0.4, ease: 'power2.in' });
        if (prevChar) gsap.to(prevChar, { scale: 0, rotation: 45, duration: 0.4, ease: 'power2.in' });
        
        currentIndex = index;
        updateArrows();
        
        // Slide the wrapper
        gsap.to(wrapper, {
            x: `-${100 * currentIndex}vw`,
            duration: 1,
            ease: 'power3.inOut',
            onComplete: () => {
                animatePanel(currentIndex);
            }
        });

        if (!autoPlay) resetAutoPlay();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1, true);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        autoPlayTimer = setInterval(nextSlide, 5000);
    }

    // Initialize arrows state and first panel
    updateArrows();
    gsap.set(wrapper, { x: 0 });
    animatePanel(0);
    resetAutoPlay();

    // Click events for navigation arrows
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));

    // -----------------------------------------------------------------
    // 4. CHARACTER FACE CREATION & INTERACTIVE ANIMATIONS
    // -----------------------------------------------------------------
    const facesConfig = {
        'sweet': {
            tx: 50, ty: 48, scale: 0.95,
            leftEyeNormal: '<path class="eye-outer" d="M -5 0 Q 0 -4 5 0" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            rightEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="-1.5" cy="2" r="2.2" fill="white" /><circle class="eye-pupil-sub" cx="-2.5" cy="3" r="0.8" fill="white" />',
            mouthNormal: '<path class="char-mouth" d="M -6 2 Q 0 2 6 2" stroke="black" stroke-width="3.5" fill="none" stroke-linecap="round" /><path class="tongue-path" d="M -3 3 C -3 8, 3 8, 3 3 Z" />',
            
            leftEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.2" fill="white" />',
            rightEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.2" fill="white" />',
            mouthHover: '<path class="char-mouth" d="M -7 -1 Q 0 8 7 -1" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            
            leftEyeClick: '<path class="eye-outer" d="M -6 0 Q 0 -5 6 0" stroke="black" stroke-width="4.5" fill="none" stroke-linecap="round" />',
            rightEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="8" fill="black" /><circle class="eye-pupil" cx="-2.5" cy="2.5" r="2.8" fill="white" />',
            mouthClick: '<path class="char-mouth" d="M -8 1 Q 0 2 8 1" stroke="black" stroke-width="4" fill="none" stroke-linecap="round" /><path class="tongue-path" d="M -5 2 C -5 14, 5 14, 5 2 Z" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1.1, y: 1.1 },
            eyeScaleClick: { x: 1.2, y: 1.2 }
        },
        'ice-cream': {
            tx: 50, ty: 40, scale: 0.95,
            leftEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="-1.5" cy="-2" r="2.2" fill="white" />',
            rightEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="-1.5" cy="-2" r="2.2" fill="white" />',
            mouthNormal: '<path class="char-mouth" d="M -6 0 Q 0 5 6 0" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            
            leftEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="7" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.5" fill="white" />',
            rightEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="7" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.5" fill="white" />',
            mouthHover: '<path class="char-mouth" d="M -7 -2 Q 0 8 7 -2" stroke="black" stroke-width="3.5" fill="none" stroke-linecap="round" />',
            
            leftEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="8" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="3" fill="white" />',
            rightEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="8" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="3" fill="white" />',
            mouthClick: '<path class="char-mouth" d="M -9 -3 Q 0 15 9 -3 Z" fill="black" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1.1, y: 1.1 },
            eyeScaleClick: { x: 1.3, y: 1.3 }
        },
        'laddoo': {
            tx: 52, ty: 48, scale: 1.1,
            leftEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="7.5" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.2" fill="white" />',
            rightEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="7.5" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.2" fill="white" />',
            mouthNormal: '<circle class="char-mouth" cx="0" cy="4" r="4.5" fill="black" />',
            
            leftEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="8.5" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.5" fill="white" />',
            rightEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="8.5" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="2.5" fill="white" />',
            mouthHover: '<circle class="char-mouth" cx="0" cy="5" r="6" fill="black" />',
            
            leftEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="10" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="3.5" fill="white" />',
            rightEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="10" fill="black" /><circle class="eye-pupil" cx="0" cy="0" r="3.5" fill="white" />',
            mouthClick: '<circle class="char-mouth" cx="0" cy="6" r="9" fill="black" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1.2, y: 1.2 },
            eyeScaleClick: { x: 1.4, y: 1.4 }
        },
        'thean-mittai': {
            tx: 50, ty: 48, scale: 0.95,
            leftEyeNormal: '<path class="eye-outer" d="M -5 2 Q 0 -3 5 2" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            rightEyeNormal: '<path class="eye-outer" d="M -5 2 Q 0 -3 5 2" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            mouthNormal: '<path class="char-mouth" d="M -6 0 Q 0 5 6 0" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            
            leftEyeHover: '<path class="eye-outer" d="M -6 3 Q 0 -4 6 3" stroke="black" stroke-width="4" fill="none" stroke-linecap="round" />',
            rightEyeHover: '<path class="eye-outer" d="M -6 3 Q 0 -4 6 3" stroke="black" stroke-width="4" fill="none" stroke-linecap="round" />',
            mouthHover: '<path class="char-mouth" d="M -7 -1 Q 0 7 7 -1" stroke="black" stroke-width="3.5" fill="none" stroke-linecap="round" />',
            
            leftEyeClick: '<path class="eye-outer" d="M -8 4 Q 0 -6 8 4" stroke="black" stroke-width="5.5" fill="none" stroke-linecap="round" />',
            rightEyeClick: '<path class="eye-outer" d="M -8 4 Q 0 -6 8 4" stroke="black" stroke-width="5.5" fill="none" stroke-linecap="round" />',
            mouthClick: '<path class="char-mouth" d="M -9 -2 Q 0 14 9 -2 Z" fill="black" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1.1, y: 1.1 },
            eyeScaleClick: { x: 1.3, y: 1.3 }
        },
        'green-chilli': {
            tx: 45, ty: 50, scale: 0.85,
            leftEyeNormal: '<path class="eye-outer" d="M -5 -2 L 5 2 M -5 2 L 5 -2" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            rightEyeNormal: '<path class="eye-outer" d="M -5 -2 L 5 2 M -5 2 L 5 -2" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            mouthNormal: '<path class="char-mouth" d="M -7 2 Q 0 -3 7 2" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            
            leftEyeHover: '<path class="eye-outer" d="M -6 -3 L 6 3 M -6 3 L 6 -3" stroke="black" stroke-width="3.5" stroke-linecap="round" />',
            rightEyeHover: '<path class="eye-outer" d="M -6 -3 L 6 3 M -6 3 L 6 -3" stroke="black" stroke-width="3.5" stroke-linecap="round" />',
            mouthHover: '<circle class="char-mouth" cx="0" cy="5" r="5" fill="black" />',
            
            leftEyeClick: '<path class="eye-outer" d="M -7 -4 L 7 4 M -7 4 L 7 -4" stroke="black" stroke-width="4.5" stroke-linecap="round" /><path class="tear-path" d="M -3 0 Q -5 10 -8 15 Q -10 18 -6 18 Q -2 18 -3 10 Z" />',
            rightEyeClick: '<path class="eye-outer" d="M -7 -4 L 7 4 M -7 4 L 7 -4" stroke="black" stroke-width="4.5" stroke-linecap="round" /><path class="tear-path" d="M 3 0 Q 5 10 8 15 Q 10 18 6 18 Q 2 18 3 10 Z" />',
            mouthClick: '<circle class="char-mouth" cx="0" cy="5" r="8" fill="black" /><path class="flame-path" d="M -12 -5 Q -15 -25 0 -35 Q 15 -25 12 -5 Q 5 -12 0 -5 Z" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1.1, y: 1.1 },
            eyeScaleClick: { x: 1.3, y: 1.3 }
        },
        'leg-piece': {
            tx: 45, ty: 42, scale: 0.9,
            leftEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="2" cy="-2" r="2.2" fill="white" />',
            rightEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="2" cy="-2" r="2.2" fill="white" />',
            mouthNormal: '<path class="char-mouth" d="M -6 0 Q 0 5 6 0" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            
            leftEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="7.5" fill="black" /><circle class="eye-pupil" cx="2.5" cy="-2.5" r="2.5" fill="white" />',
            rightEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="7.5" fill="black" /><circle class="eye-pupil" cx="2.5" cy="-2.5" r="2.5" fill="white" />',
            mouthHover: '<path class="char-mouth" d="M -7 -1 Q 0 8 7 -1" stroke="black" stroke-width="3.5" fill="none" stroke-linecap="round" />',
            
            leftEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="9" fill="black" /><circle class="eye-pupil" cx="3" cy="-3" r="3.2" fill="white" />',
            rightEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="9" fill="black" /><circle class="eye-pupil" cx="3" cy="-3" r="3.2" fill="white" />',
            mouthClick: '<path class="char-mouth" d="M -9 -2 Q 0 13 9 -2 Z" fill="black" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1.1, y: 1.1 },
            eyeScaleClick: { x: 1.3, y: 1.3 }
        },
        'strawberry': {
            tx: 50, ty: 55, scale: 0.85,
            leftEyeNormal: '<circle class="eye-outer" cx="0" cy="0" r="6.5" fill="black" /><circle class="eye-pupil" cx="-1" cy="-1.5" r="2.2" fill="white" />',
            rightEyeNormal: '<path class="eye-outer" d="M -5 -1 Q 0 -5 5 -1" stroke="black" stroke-width="3.2" fill="none" stroke-linecap="round" />',
            mouthNormal: '<path class="char-mouth" d="M -6 -1 Q 0 4 6 -1" stroke="black" stroke-width="3" fill="none" stroke-linecap="round" />',
            
            leftEyeHover: '<circle class="eye-outer" cx="0" cy="0" r="7.5" fill="black" /><circle class="eye-pupil" cx="0" cy="-2" r="2.5" fill="white" />',
            rightEyeHover: '<path class="eye-outer" d="M -6 -1 Q 0 -6 6 -1" stroke="black" stroke-width="4.2" fill="none" stroke-linecap="round" />',
            mouthHover: '<path class="char-mouth" d="M -7 -2 Q 2 6 7 -2" stroke="black" stroke-width="3.5" fill="none" stroke-linecap="round" />',
            
            leftEyeClick: '<circle class="eye-outer" cx="0" cy="0" r="9" fill="black" /><circle class="eye-pupil" cx="1" cy="-3" r="3" fill="white" />',
            rightEyeClick: '<path class="eye-outer" d="M -8 -1 Q 0 -8 8 -1" stroke="black" stroke-width="5.5" fill="none" stroke-linecap="round" />',
            mouthClick: '<path class="char-mouth" d="M -8 -2 Q 0 11 8 -2" stroke="black" stroke-width="4" fill="none" stroke-linecap="round" />',
            
            eyeScale: { x: 1, y: 1 },
            eyeScaleHover: { x: 1, y: 0.8 },
            eyeScaleClick: { x: 1.2, y: 0.3 }
        }
    };

    // Helper to dynamically render/transition facial states
    function setFaceState(char, charName, state) {
        const config = facesConfig[charName];
        const leftEyeGroup = char.querySelector('.left-eye-group');
        const rightEyeGroup = char.querySelector('.right-eye-group');
        const mouthGroup = char.querySelector('.mouth-group');
        if (!leftEyeGroup || !rightEyeGroup || !mouthGroup) return;

        if (state === 'normal') {
            leftEyeGroup.innerHTML = config.leftEyeNormal;
            rightEyeGroup.innerHTML = config.rightEyeNormal;
            mouthGroup.innerHTML = config.mouthNormal;
            gsap.to(leftEyeGroup, { scaleX: config.eyeScale.x, scaleY: config.eyeScale.y, duration: 0.2 });
            gsap.to(rightEyeGroup, { scaleX: config.eyeScale.x, scaleY: config.eyeScale.y, duration: 0.2 });
        } else if (state === 'hover') {
            leftEyeGroup.innerHTML = config.leftEyeHover;
            rightEyeGroup.innerHTML = config.rightEyeHover;
            mouthGroup.innerHTML = config.mouthHover;
            gsap.to(leftEyeGroup, { scaleX: config.eyeScaleHover.x, scaleY: config.eyeScaleHover.y, duration: 0.2 });
            gsap.to(rightEyeGroup, { scaleX: config.eyeScaleHover.x, scaleY: config.eyeScaleHover.y, duration: 0.2 });
        } else if (state === 'click') {
            leftEyeGroup.innerHTML = config.leftEyeClick;
            rightEyeGroup.innerHTML = config.rightEyeClick;
            mouthGroup.innerHTML = config.mouthClick;
            gsap.to(leftEyeGroup, { scaleX: config.eyeScaleClick.x, scaleY: config.eyeScaleClick.y, duration: 0.1 });
            gsap.to(rightEyeGroup, { scaleX: config.eyeScaleClick.x, scaleY: config.eyeScaleClick.y, duration: 0.1 });
        }
    }

    // Dynamically inject faces into character SVGs
    Object.keys(facesConfig).forEach(charName => {
        const charWrapper = document.querySelector(`[data-character="${charName}"]`);
        if (!charWrapper) return;

        const svg = charWrapper.querySelector('.char-face-svg');
        const config = facesConfig[charName];

        let extraG = '';
        if (charName === 'thean-mittai') {
            extraG = `
                <g class="extra-lines">
                    <path class="expr-line" d="M -12 -25 Q -8 -30 -4 -26" />
                    <path class="expr-line" d="M -3 -27 Q 0 -33 3 -28" />
                    <path class="expr-line" d="M 4 -26 Q 8 -30 12 -25" />
                </g>
            `;
        }

        svg.innerHTML = `
            <g class="face-group" transform="translate(${config.tx}, ${config.ty}) scale(${config.scale})">
                <!-- Cheeks Blush -->
                <circle class="blush blush-left" cx="-17" cy="4" r="5" fill="#ff4d6d" opacity="0.3" />
                <circle class="blush blush-right" cx="17" cy="4" r="5" fill="#ff4d6d" opacity="0.3" />
                
                <!-- Eyebrows -->
                <g class="eyebrows-group">
                    <path class="eyebrow eyebrow-left" d="M -16 -13 Q -11 -15 -6 -12" stroke="black" stroke-width="2" fill="none" stroke-linecap="round" />
                    <path class="eyebrow eyebrow-right" d="M 6 -12 Q 11 -15 16 -13" stroke="black" stroke-width="2" fill="none" stroke-linecap="round" />
                </g>

                <!-- Left Eye Group -->
                <g class="eye-group left-eye-group" transform="translate(-11, -5)">
                    ${config.leftEyeNormal}
                </g>
                
                <!-- Right Eye Group -->
                <g class="eye-group right-eye-group" transform="translate(11, -5)">
                    ${config.rightEyeNormal}
                </g>

                <!-- Mouth Group -->
                <g class="mouth-group">
                    ${config.mouthNormal}
                </g>

                <!-- Extra decorations -->
                ${extraG}
            </g>
        `;
    });

    // -----------------------------------------------------------------
    // 5. INTERACTION LOGIC (MOUSE MOVE & HOVER & CLICK)
    // -----------------------------------------------------------------
    charWrappers.forEach(char => {
        const charName = char.getAttribute('data-character');
        const config = facesConfig[charName];
        const bubble = char.querySelector('.char-bubble');
        const productImg = char.closest('.product-showcase').querySelector('.main-product-img');

        let isClicked = false;

        // Custom Bubble Phrases on click/hover
        const hoverPhrases = {
            'green-chilli': 'Spicy! 🌶️',
            'ice-cream': 'So Cold! ❄️',
            'laddoo': 'Happy! 🍯',
            'leg-piece': 'Juicy! 🍗',
            'strawberry': 'Shy.. 🍓',
            'sweet': 'Sweet! 🍬',
            'thean-mittai': 'Drippy! 🍊'
        };

        const clickPhrases = {
            'green-chilli': ['TOO HOT!! 🔥', 'SPICY RAGE!! 🌋', 'MY EYES!! 🥵'],
            'ice-cream': ['FREEZING!! 🥶', 'ICE AGE!! 🧊', 'BRRRRR!! ❄️'],
            'laddoo': ['BOUNCY HIT!! 🎉', 'SUGAR RUSH!! 🚀', 'OH YEAH!! 🍯'],
            'leg-piece': ['DON\'T EAT ME! 🍗', 'SAVORY FLAVOR! 🤤', 'RUNNING CHICKEN! 🐔'],
            'strawberry': ['KYAAAA!! 🌸', 'CHIBI BLUSH! 💕', 'OH MY! 🍓'],
            'sweet': ['SWEET BLAST!! 🍬', 'ENERGY LEVEL 999! ⚡', 'DELICIOUS! 🎂'],
            'thean-mittai': ['HONEY EXPLOSION! 🍯', 'SWEET JUICE! 💦', 'POP CANDY! 🍬']
        };

        // 1. Mouse Tracking (Pupils follow mouse cursor)
        char.addEventListener('mousemove', (e) => {
            if (isClicked) return;
            const rect = char.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

            const pupils = char.querySelectorAll('.eye-pupil, .eye-pupil-sub');
            gsap.to(pupils, {
                x: x * 2.2,
                y: y * 2.2,
                duration: 0.1,
                overwrite: 'auto'
            });
        });

        // 2. Hover State (Mild Reaction)
        char.addEventListener('mouseenter', () => {
            if (isClicked) return;
            bubble.textContent = hoverPhrases[charName];
            setFaceState(char, charName, 'hover');

            // Small hover scale for container
            gsap.to(productImg, { scale: 0.95, duration: 0.4 });
            
            // Idle float speed increase on hover
            char.style.animationPlayState = 'paused';
            gsap.to(char, { y: -20, rotation: 5, duration: 0.3, ease: 'power2.out' });

            // Start ambient particles
            startAmbientParticles(char, charName);
        });

        char.addEventListener('mouseleave', () => {
            if (isClicked) return;
            setFaceState(char, charName, 'normal');

            // Reset pupils and image scale
            const pupils = char.querySelectorAll('.eye-pupil, .eye-pupil-sub');
            gsap.to(pupils, { x: 0, y: 0, duration: 0.3 });
            gsap.to(productImg, { scale: 0.9, duration: 0.5 });
            
            // Resume float animation
            char.style.animationPlayState = 'running';
            gsap.to(char, { y: 0, rotation: 0, duration: 0.5, ease: 'power1.out' });

            // Stop ambient particles
            stopAmbientParticles(char);
        });

        // 3. Click State (Extreme Reaction!)
        char.addEventListener('click', () => {
            if (isClicked) return;
            isClicked = true;

            const phrases = clickPhrases[charName];
            bubble.textContent = phrases[Math.floor(Math.random() * phrases.length)];

            // Shaking product image
            gsap.to(productImg, {
                x: 'random(-10, 10)',
                y: 'random(-10, 10)',
                rotation: 'random(-5, 5)',
                repeat: 5,
                yoyo: true,
                duration: 0.05,
                onComplete: () => {
                    gsap.to(productImg, { x: 0, y: 0, rotation: 0, scale: 0.9, duration: 0.3 });
                }
            });

            // Giant jump & spin for character
            gsap.timeline()
                .to(char, {
                    y: -80,
                    scale: 1.25,
                    rotation: 360,
                    duration: 0.5,
                    ease: 'back.out(1.5)'
                })
                .to(char, {
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 0.5,
                    ease: 'bounce.out',
                    onComplete: () => {
                        isClicked = false;
                        const isHovered = char.parentElement.querySelector(':hover') === char;
                        if (!isHovered) {
                            setFaceState(char, charName, 'normal');
                            bubble.textContent = hoverPhrases[charName];
                        } else {
                            setFaceState(char, charName, 'hover');
                            bubble.textContent = hoverPhrases[charName];
                        }
                    }
                });

            // Extreme face expression
            setFaceState(char, charName, 'click');

            // Apply special overlay effect on character image
            let flashClass = '';
            if (charName === 'green-chilli') flashClass = 'spicy-red-glow';
            if (charName === 'ice-cream') flashClass = 'frozen-blue-glow';
            if (charName === 'strawberry') flashClass = 'blush-pink-glow';
            if (charName === 'sweet') flashClass = 'sugar-purple-glow';
            if (charName === 'thean-mittai') flashClass = 'honey-gold-glow';

            if (flashClass) {
                char.classList.add(flashClass);
                setTimeout(() => char.classList.remove(flashClass), 800);
            }

            // Explode a massive batch of particles!
            spawnParticleExplosion(char, charName);
        });
    });

    // -----------------------------------------------------------------
    // 6. PARTICLES ENGINE (AMBIENT & BURST)
    // -----------------------------------------------------------------
    let ambientIntervals = {};

    function startAmbientParticles(charElement, charName) {
        if (ambientIntervals[charName]) return;
        
        ambientIntervals[charName] = setInterval(() => {
            createParticle(charElement, charName, false);
        }, 300);
    }

    function stopAmbientParticles(charElement) {
        const charName = charElement.getAttribute('data-character');
        if (ambientIntervals[charName]) {
            clearInterval(ambientIntervals[charName]);
            delete ambientIntervals[charName];
        }
    }

    function spawnParticleExplosion(charElement, charName) {
        for (let i = 0; i < 20; i++) {
            createParticle(charElement, charName, true);
        }
    }

    function createParticle(parent, charName, isExplosion = false) {
        const particle = document.createElement('div');
        particle.className = 'char-particle';
        
        let content = '';
        let color = '#fff';
        
        switch (charName) {
            case 'green-chilli':
                content = ['🔥', '🌶️', '💥'][Math.floor(Math.random() * 3)];
                color = '#ff3f3f';
                break;
            case 'ice-cream':
                content = ['❄️', '🥶', '💧', '💎'][Math.floor(Math.random() * 4)];
                color = '#00d2ff';
                break;
            case 'laddoo':
                content = ['✨', '⭐️', '🍯', '☀️'][Math.floor(Math.random() * 4)];
                color = '#ff9f00';
                break;
            case 'leg-piece':
                content = ['🤤', '🍗', '✨', '🍖'][Math.floor(Math.random() * 4)];
                color = '#ff6b35';
                break;
            case 'strawberry':
                content = ['❤️', '💕', '🍓', '🌸'][Math.floor(Math.random() * 4)];
                color = '#ff4081';
                break;
            case 'sweet':
                content = ['🍬', '🍭', '🍥', '✨'][Math.floor(Math.random() * 4)];
                color = '#e040fb';
                break;
            case 'thean-mittai':
                content = ['💦', '💧', '🍊', '🍯'][Math.floor(Math.random() * 4)];
                color = '#ffd54f';
                break;
        }

        particle.textContent = content;
        particle.style.position = 'absolute';
        particle.style.pointerEvents = 'none';
        particle.style.fontSize = isExplosion ? `${gsap.utils.random(1.2, 2.2)}rem` : `${gsap.utils.random(0.8, 1.4)}rem`;
        particle.style.color = color;
        particle.style.zIndex = '5';
        particle.style.textShadow = `0 0 10px ${color}80`;

        parent.appendChild(particle);

        const startX = parent.offsetWidth / 2;
        const startY = parent.offsetHeight / 2;

        if (isExplosion) {
            const angle = gsap.utils.random(0, Math.PI * 2);
            const force = gsap.utils.random(50, 150);
            const targetX = startX + Math.cos(angle) * force;
            const targetY = startY + Math.sin(angle) * force;

            gsap.fromTo(particle, 
                { x: startX, y: startY, scale: 0, opacity: 1 },
                {
                    x: targetX,
                    y: targetY - gsap.utils.random(20, 80),
                    scale: gsap.utils.random(0.5, 1.2),
                    opacity: 0,
                    rotation: gsap.utils.random(-180, 180),
                    duration: gsap.utils.random(0.8, 1.5),
                    ease: 'power3.out',
                    onComplete: () => particle.remove()
                }
            );
        } else {
            const driftX = gsap.utils.random(-40, 40);
            const driftY = gsap.utils.random(-80, -150);

            gsap.fromTo(particle,
                { x: startX + gsap.utils.random(-20, 20), y: startY + 10, scale: 0.5, opacity: 0 },
                {
                    x: startX + driftX,
                    y: startY + driftY,
                    scale: gsap.utils.random(1, 1.5),
                    opacity: gsap.utils.random(0.7, 1),
                    rotation: gsap.utils.random(-45, 45),
                    duration: gsap.utils.random(1.5, 2.5),
                    ease: 'sine.out',
                    onComplete: () => {
                        gsap.to(particle, {
                            opacity: 0,
                            scale: 0.2,
                            duration: 0.4,
                            onComplete: () => particle.remove()
                        });
                    }
                }
            );
        }
    }

    // -----------------------------------------------------------------
    // 7. AUTO IDLE REACTIONS & BLINK MECHANISM
    // -----------------------------------------------------------------
    function triggerIdleReactions() {
        const wrappers = Array.from(charWrappers);
        
        // Auto Blink Loop
        setInterval(() => {
            const randomChar = wrappers[Math.floor(Math.random() * wrappers.length)];
            const leftEyeOuter = randomChar.querySelectorAll('.left-eye-group .eye-outer');
            const rightEyeOuter = randomChar.querySelectorAll('.right-eye-group .eye-outer');
            const leftPupils = randomChar.querySelectorAll('.left-eye-group circle');
            const rightPupils = randomChar.querySelectorAll('.right-eye-group circle');
            
            if (leftEyeOuter.length === 0 || rightEyeOuter.length === 0) return;

            const isHovered = randomChar.parentElement.querySelector(':hover') === randomChar;
            if (isHovered) return;

            const blinkTl = gsap.timeline();
            blinkTl.to([leftEyeOuter, rightEyeOuter], { scaleY: 0.1, duration: 0.1, yoyo: true, repeat: 1, transformOrigin: 'center center' })
                   .to([leftPupils, rightPupils], { scaleY: 0.1, duration: 0.1, yoyo: true, repeat: 1, transformOrigin: 'center center' }, 0);

        }, 3000);

        // Auto Random Emotional Reactions + Particles
        setInterval(() => {
            const randomChar = wrappers[Math.floor(Math.random() * wrappers.length)];
            const charName = randomChar.getAttribute('data-character');
            
            const isHovered = randomChar.parentElement.querySelector(':hover') === randomChar;
            if (isHovered) return;

            // Pick a random exciting face state
            const states = ['hover', 'click'];
            const randomState = states[Math.floor(Math.random() * states.length)];
            
            // Pop some cute emojis
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    if(document.contains(randomChar)) createParticle(randomChar, charName, false);
                }, i * 250);
            }

            // Change face state briefly
            setFaceState(randomChar, charName, randomState);
            
            // Give a cute little hop
            gsap.to(randomChar, {
                y: -15,
                rotation: gsap.utils.random(-8, 8),
                duration: 0.3,
                yoyo: true,
                repeat: 1,
                ease: 'power2.out'
            });

            // Revert face after a short delay
            setTimeout(() => {
                const stillHovered = randomChar.parentElement.querySelector(':hover') === randomChar;
                if (!stillHovered) {
                    setFaceState(randomChar, charName, 'normal');
                }
            }, 1800);

        }, 4500);
    }
    triggerIdleReactions();

    // -----------------------------------------------------------------
    // 8. FORM & INTERACTIVITY POLISH
    // -----------------------------------------------------------------
    const scrollTriggerBtn = document.querySelector('.scroll-trigger-btn');
    if (scrollTriggerBtn) {
        scrollTriggerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = document.querySelector(scrollTriggerBtn.getAttribute('href'));
            lenis.scrollTo(targetSection);
        });
    }

    // Nav links scrolling
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId === '#') {
                lenis.scrollTo(0);
            } else {
                const targetSec = document.querySelector(targetId);
                lenis.scrollTo(targetSec);
            }
        });
    });

    // Update active nav link based on scroll section
    ScrollTrigger.create({
        trigger: '#home',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveLink('#home'),
        onEnterBack: () => setActiveLink('#home')
    });

    ScrollTrigger.create({
        trigger: '.slider-section-pinned',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveLink('#explore'),
        onEnterBack: () => setActiveLink('#explore')
    });

    ScrollTrigger.create({
        trigger: '#features',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveLink('#features'),
        onEnterBack: () => setActiveLink('#features')
    });

    function setActiveLink(href) {
        navLinks.forEach(link => {
            if (link.getAttribute('href') === href) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
});
