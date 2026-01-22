document.addEventListener('DOMContentLoaded', () => {

    // --- TEXT GLITCH EFFECT ON LOAD ---
    // Simple logic to randomize characters briefly before showing real text
    // Targeting .glitch-text (Intro), .glitch (Hero), and .reflection (Hero Mirror)
    const glitchTargets = document.querySelectorAll('.glitch-text');
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    glitchTargets.forEach(target => {
        let iterations = 0;
        const originalText = target.dataset.text || target.innerText;

        const interval = setInterval(() => {
            target.innerText = originalText.split("")
                .map((letter, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return letters[Math.floor(Math.random() * 26)];
                })
                .join("");

            if (iterations >= originalText.length) {
                clearInterval(interval);
            }

            iterations += 1 / 12; // Slower resolve (~3-4s total)
        }, 50); // Cinematic framerate (20fps)
    });


    // --- SCROLL REVEAL OBSERVER ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once revealed
                // scrollObserver.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const eventNodes = document.querySelectorAll('.event-node');
    eventNodes.forEach(node => {
        scrollObserver.observe(node);
    });


    // --- ATMOSPHERE CONTROLLER (Particles, Lightning, Parallax) ---
    window.initAtmosphere = () => {
        // Delay slightly to give the browser a clean frame for transition
        setTimeout(() => {
            initAshParticles();
            initLightning();
            initParallax();
            console.log("Atmospheric effects activated");
        }, 100);
    };

    // --- ASH PARTICLE SYSTEM ---
    const initAshParticles = () => {
        const ashCanvas = document.getElementById('ash-canvas');
        if (!ashCanvas) return;

        const ctx = ashCanvas.getContext('2d');
        let width, height;
        const particles = [];

        // Configuration
        const particleCount = 60; // Adjustable density
        const colors = [
            'rgba(139, 0, 0, 0.4)',   // Dark Red
            'rgba(220, 20, 60, 0.3)', // Crimson
            'rgba(100, 100, 100, 0.2)' // Faint Ash
        ];

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            ashCanvas.width = width;
            ashCanvas.height = height;
        };

        class Particle {
            constructor() {
                this.reset(true);
            }

            reset(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : height + 10;
                this.size = Math.random() * 3 + 1;
                this.speedY = Math.random() * -0.5 - 0.2;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.blur = Math.random() * 2;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                if (this.x > width) this.x = 0;
                if (this.x < 0) this.x = width;
                if (this.y < -10) this.reset();
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = this.blur;
                ctx.shadowColor = this.color;
                ctx.fill();
            }
        }

        const init = () => {
            resize();
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
            window.addEventListener('resize', resize);
            animate();
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        };

        init();
    };

    // --- ATMOSPHERIC LIGHTNING (Subtle Audio Sync) ---
    const initLightning = () => {
        const overlay = document.getElementById('home-lightning');
        if (!overlay) return;

        let lastFlashTime = 0;
        const minCooldown = 2500; // Faster response (2.5s)
        const peakThreshold = 170; // More sensitive (was 200)

        const triggerFlash = () => {
            const now = Date.now();
            if (now - lastFlashTime < minCooldown) return;

            // Noticeable Crimson Flash (Brighter crimson core)
            const intensity = 0.2 + Math.random() * 0.2; // Opacity 0.2 - 0.4
            overlay.style.backgroundColor = `rgba(220, 20, 60, ${intensity})`;
            overlay.style.transition = 'background-color 0.05s ease-out';

            const duration = 180 + Math.random() * 100; // 180ms - 280ms
            lastFlashTime = now;

            setTimeout(() => {
                overlay.style.transition = `background-color ${duration}ms ease-out`;
                overlay.style.backgroundColor = 'rgba(220, 20, 60, 0)';
            }, 60);
        };

        const detectPeak = () => {
            // Check if audio manager is active and playing
            if (!window.audioManager || !window.audioManager.ctx || window.audioManager.ctx.state !== 'running') return false;

            const audioData = window.audioManager.getAudioData();
            if (!audioData) return false;

            // Analyze low-end frequencies (beats/impacts)
            let sum = 0;
            const range = 15;
            for (let i = 0; i < range; i++) sum += audioData[i];
            const average = sum / range;

            return average > peakThreshold;
        };

        const analysisLoop = () => {
            if (detectPeak()) {
                // Increased sync probability (35%)
                if (Math.random() < 0.35) {
                    triggerFlash();
                }
            }
            requestAnimationFrame(analysisLoop);
        };

        // Fallback: Persistent random trigger if audio is too quiet or muted
        const fallbackLoop = () => {
            const nextInterval = 6000 + Math.random() * 4000; // 6s to 10s
            setTimeout(() => {
                // Only trigger if a long time has passed since last (audio-synced) flash
                if (Date.now() - lastFlashTime > 10000) {
                    triggerFlash();
                }
                fallbackLoop();
            }, nextInterval);
        };

        analysisLoop();
        fallbackLoop();
    };

    // --- PARALLAX HANDLER ---
    const initParallax = () => {
        const chapterMarkers = document.querySelectorAll('.chapter-marker');
        const heroSection = document.querySelector('.hero-section');

        const handleParallax = () => {
            const scrollY = window.scrollY;
            if (heroSection && scrollY < window.innerHeight) {
                const heroShift = scrollY * 0.15;
                heroSection.style.backgroundPositionY = `calc(50% + ${heroShift}px)`;
            }

            chapterMarkers.forEach(marker => {
                const rect = marker.getBoundingClientRect();
                const viewHeight = window.innerHeight;
                if (rect.top < viewHeight && rect.bottom > 0) {
                    const distanceFromCenter = (rect.top + rect.height / 2) - (viewHeight / 2);
                    const shift = distanceFromCenter * 0.1;
                    marker.style.transform = `translateY(${shift}px)`;
                }
            });
        };

        window.addEventListener('scroll', handleParallax);
        handleParallax();
    };

    // --- DIMENSIONAL RIFT EFFECT (Cursor Follow Reveal) ---
    const initHeroEcho = () => {
        const hero = document.getElementById('hero');
        const echo = document.querySelector('.hero-echo');
        if (!hero || !echo) return;

        // Coordinates
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let currentX = targetX;
        let currentY = targetY;

        let targetOpacity = 0;
        let currentOpacity = 0;

        let isActive = false;

        // Tracker: Update targets on movement
        const updateCoords = (e) => {
            const x = e.clientX || (e.touches && e.touches[0].clientX);
            const y = e.clientY || (e.touches && e.touches[0].clientY);

            if (x !== undefined && y !== undefined) {
                targetX = x;
                targetY = y;
            }
        };

        // Event Listeners
        hero.addEventListener('mousemove', updateCoords);
        hero.addEventListener('mouseenter', () => {
            isActive = true;
            targetOpacity = 0.75; // Increased intensity (User: 65-75%)
        });
        hero.addEventListener('mouseleave', () => {
            isActive = false;
            targetOpacity = 0;
        });

        hero.addEventListener('touchstart', (e) => {
            isActive = true;
            targetOpacity = 0.75;
            updateCoords(e);
        }, { passive: true });

        hero.addEventListener('touchmove', updateCoords, { passive: true });

        hero.addEventListener('touchend', () => {
            isActive = false;
            targetOpacity = 0;
        }, { passive: true });

        // Animation Loop: Smooth follow (Faster Response)
        const renderRift = () => {
            // Lerp factor (User wanted faster follow, was 0.08)
            const friction = 0.15;

            currentX += (targetX - currentX) * friction;
            currentY += (targetY - currentY) * friction;

            // Smoother opacity transition
            currentOpacity += (targetOpacity - currentOpacity) * 0.15;

            // Apply to CSS Variables
            echo.style.setProperty('--mouse-x', `${currentX}px`);
            echo.style.setProperty('--mouse-y', `${currentY}px`);
            echo.style.setProperty('--reveal-opacity', currentOpacity.toFixed(3));

            requestAnimationFrame(renderRift);
        };

        // Start local loop
        requestAnimationFrame(renderRift);
    };

    // Expose for immediate access during transition
    window.initHeroEcho = initHeroEcho;

    // --- INITIALIZATION LOGIC ---
    if (!document.getElementById('intro-overlay')) {
        window.initHeroEcho();
        window.initAtmosphere();
    }

});
