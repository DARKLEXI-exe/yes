/* ==========================================================================
   FRIENDSHIP DAY SCRAPBOOK WEBSITE - SCRIPT.JS
   Pure Vanilla JavaScript - No Frameworks or Dependencies
   Author: Vighnesh (For Avnii Hema)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. PARTICLE CANVAS (Floating Hearts, Petals, Sparkles & Blobs)
       ========================================================================== */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particleSymbols = ['❤️', '💖', '🌸', '✨', '☁️', '🦬', '💕'];
    const particles = [];
    const maxParticles = 30;

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 100;
            this.size = Math.random() * 18 + 12;
            this.speedY = Math.random() * 1.5 + 0.5;
            this.speedX = Math.sin(Math.random() * Math.PI) * 0.8;
            this.symbol = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
            this.opacity = Math.random() * 0.7 + 0.3;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 1.5;
        }

        update() {
            this.y -= this.speedY;
            this.x += Math.sin(this.y * 0.01) * 0.6;
            this.rotation += this.rotationSpeed;

            if (this.y < -50) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size}px sans-serif`;
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillText(this.symbol, 0, 0);
            ctx.restore();
        }
    }

    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    /* ==========================================================================
       2. TRAILING HEART CURSOR & CLICK BURST ANIMATION
       ========================================================================== */
    const cursorContainer = document.getElementById('cursor-container');
    let lastCursorTime = 0;

    window.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastCursorTime > 60) { // Limit spawn rate
            createCursorHeart(e.clientX, e.clientY);
            lastCursorTime = now;
        }
    });

    function createCursorHeart(x, y) {
        const heart = document.createElement('span');
        heart.className = 'cursor-heart';
        const heartsArr = ['❤️', '💖', '🌸', '✨'];
        heart.innerText = heartsArr[Math.floor(Math.random() * heartsArr.length)];
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        cursorContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }

    // Burst of hearts anywhere user clicks
    window.addEventListener('click', (e) => {
        // Prevent trigger if clicking buttons or nav
        if (e.target.closest('button') || e.target.closest('a')) return;

        for (let i = 0; i < 8; i++) {
            const burst = document.createElement('span');
            burst.className = 'cursor-heart';
            burst.innerText = ['❤️', '💖', '✨', '🌸', '🦬'][Math.floor(Math.random() * 5)];
            const offsetX = (Math.random() - 0.5) * 80;
            const offsetY = (Math.random() - 0.5) * 80;
            burst.style.left = `${e.clientX + offsetX}px`;
            burst.style.top = `${e.clientY + offsetY}px`;
            cursorContainer.appendChild(burst);

            setTimeout(() => burst.remove(), 1000);
        }
    });

    /* ==========================================================================
       3. HERO HEART SCROLL BUTTON
       ========================================================================== */
    const heroHeartBtn = document.getElementById('hero-heart-btn');
    const letter1Section = document.getElementById('letter-1');
    const envelope1 = document.getElementById('envelope-1');

    if (heroHeartBtn) {
        heroHeartBtn.addEventListener('click', () => {
            letter1Section.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                envelope1.classList.add('open');
            }, 800);
        });
    }

    /* ==========================================================================
       4. ENVELOPE OPENING & TYPEWRITER REVEAL ANIMATIONS
       ========================================================================== */
    const envelopes = [
        { wrapper: document.getElementById('envelope-1'), typewriter: document.getElementById('typewriter-1') },
        { wrapper: document.getElementById('envelope-2'), typewriter: document.getElementById('typewriter-2') },
        { wrapper: document.getElementById('envelope-3'), typewriter: document.getElementById('typewriter-3') }
    ];

    envelopes.forEach(item => {
        if (item.wrapper) {
            item.wrapper.addEventListener('click', () => {
                item.wrapper.classList.toggle('open');
            });
        }
    });

    /* ==========================================================================
       5. SCROLL REVEAL OBSERVER
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Auto open envelope when scrolled into view
                const env = entry.target.querySelector('.envelope-wrapper');
                if (env && !env.classList.contains('open')) {
                    setTimeout(() => env.classList.add('open'), 400);
                }
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       6. INTERACTIVE FUN BUTTONS & MODALS
       ========================================================================== */
    const modalOverlay = document.getElementById('modal-overlay');
    const modalCard = document.getElementById('modal-card');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    function openModal(contentHtml) {
        modalBody.innerHTML = contentHtml;
        modalOverlay.classList.add('active');
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Button 1: Don't Click
    const btnDontClick = document.getElementById('btn-dont-click');
    if (btnDontClick) {
        btnDontClick.addEventListener('click', () => {
            openModal(`
                <div class="modal-title">Curious Buffalo! 😂</div>
                <div class="modal-text">"I knew you'd click it. Curious Buffalo 😂"</div>
                <div style="font-size: 3rem; margin-top: 15px;">🦬🙈✨</div>
            `);
            triggerConfetti(['😂', '🦬', '✨']);
        });
    }

    // Button 2: Feed Buffalo Interactive Mini-Game
    const btnFeedBuffalo = document.getElementById('btn-feed-buffalo');
    let feedLevel = 20;

    if (btnFeedBuffalo) {
        btnFeedBuffalo.addEventListener('click', () => {
            renderFeedModal();
        });
    }

    function renderFeedModal() {
        openModal(`
            <div class="modal-title">Feed The Buffalo 🌾</div>
            <div class="feed-animation-container">
                <div class="animated-buffalo-avatar" id="buffalo-avatar">🦬</div>
                <div class="modal-text">Buffalo Fullness Level: <strong id="fullness-num">${feedLevel}%</strong></div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" id="progress-bar-fill" style="width: ${feedLevel}%;"></div>
                </div>
                <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 15px;">
                    <button class="fun-btn" onclick="window.feedItem('🍪', 15)">Feed Cookie 🍪</button>
                    <button class="fun-btn" onclick="window.feedItem('🌾', 10)">Feed Grass 🌾</button>
                    <button class="fun-btn" onclick="window.feedItem('🧋', 20)">Feed Boba 🧋</button>
                    <button class="fun-btn" onclick="window.feedItem('❤️', 25)">Feed Love ❤️</button>
                </div>
            </div>
        `);
    }

    window.feedItem = function(item, amount) {
        feedLevel = Math.min(100, feedLevel + amount);
        const fullnessNum = document.getElementById('fullness-num');
        const progressBarFill = document.getElementById('progress-bar-fill');
        const avatar = document.getElementById('buffalo-avatar');

        if (fullnessNum) fullnessNum.innerText = `${feedLevel}%`;
        if (progressBarFill) progressBarFill.style.width = `${feedLevel}%`;
        if (avatar) {
            avatar.innerText = item === '❤️' ? '💖🦬💖' : '😋🦬';
            setTimeout(() => avatar.innerText = '🦬', 800);
        }

        if (feedLevel >= 100) {
            triggerConfetti(['🌾', '🍪', '🧋', '❤️', '🎉']);
            setTimeout(() => {
                alert("🎉 Buffalo is 100% happy, full & protected!");
            }, 300);
        }
    };

    // Button 3: Buffalo Meter
    const btnBuffaloMeter = document.getElementById('btn-buffalo-meter');
    if (btnBuffaloMeter) {
        btnBuffaloMeter.addEventListener('click', () => {
            openModal(`
                <div class="modal-title">Official Buffalo Meter 📊</div>
                <div class="modal-text" style="text-align: left; line-height: 2;">
                    <div>🌸 <strong>Cuteness Level:</strong> 10,000%</div>
                    <div>🎭 <strong>Drama Level:</strong> 9,999%</div>
                    <div>🐂 <strong>Stubbornness:</strong> 100%</div>
                    <div>❤️ <strong>Buffalo Ownership:</strong> 100% Mine</div>
                </div>
                <div style="font-size: 2.5rem; margin-top: 15px;">💯🦬🏆</div>
            `);
        });
    }

    // Button 4: Friendship Counter
    const btnFriendshipCounter = document.getElementById('btn-friendship-counter');
    if (btnFriendshipCounter) {
        btnFriendshipCounter.addEventListener('click', () => {
            openModal(`
                <div class="modal-title">Friendship Counter ⏳</div>
                <div class="modal-text">
                    <p style="font-size: 1.2rem; margin-bottom: 10px;">We've been Best Friends for:</p>
                    <div style="font-size: 2.2rem; font-weight: 700; color: var(--rose-accent);">∞ Infinite Days</div>
                    <p style="margin-top: 12px; font-style: italic; color: #666;">And counting... forever and ever! ❤️</p>
                </div>
                <div style="font-size: 2.5rem; margin-top: 15px;">♾️✨💖</div>
            `);
        });
    }

    // Button 5: Random Compliment Generator
    const btnRandomCompliment = document.getElementById('btn-random-compliment');
    const compliments = [
        "Avnii, you have an unmatched talent for turning quiet moments into core memories! 🌸",
        "Out of 8 billion people, you're easily the top tier Buffalo! 🏆🦬",
        "Your laugh is genuinely contagious, even when you're being dramatic! 😂",
        "You make the world a warmer and kinder place just by existing! ✨",
        "No matter how far Haveri is, you'll always be my favorite human! ❤️",
        "You are rare, irreplaceable, and 100% Buffalo Approved! 🌼"
    ];

    if (btnRandomCompliment) {
        btnRandomCompliment.addEventListener('click', () => {
            const randomMsg = compliments[Math.floor(Math.random() * compliments.length)];
            openModal(`
                <div class="modal-title">Compliment for Avnii 🎁</div>
                <div class="modal-text" style="font-size: 1.2rem; font-weight: 500; color: var(--rose-accent);">
                    "${randomMsg}"
                </div>
                <div style="font-size: 2.5rem; margin-top: 15px;">💖🌸🦬</div>
            `);
            triggerConfetti(['🌸', '💖', '✨']);
        });
    }

    /* ==========================================================================
       7. CONFETTI CANNON
       ========================================================================== */
    const celebrateBtn = document.getElementById('celebrate-btn');
    if (celebrateBtn) {
        celebrateBtn.addEventListener('click', () => {
            triggerConfetti(['🎉', '❤️', '🌸', '✨', '🦬', '💖', '🎊']);
        });
    }

    function triggerConfetti(emojis = ['🎉', '❤️', '✨']) {
        const count = 50;
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.position = 'fixed';
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.top = `-20px`;
            confetti.style.fontSize = `${Math.random() * 20 + 16}px`;
            confetti.style.zIndex = '99999';
            confetti.style.pointerEvents = 'none';
            confetti.style.transition = `transform ${Math.random() * 2 + 2}s cubic-bezier(0.25, 1, 0.5, 1), opacity 3s ease`;

            document.body.appendChild(confetti);

            setTimeout(() => {
                const targetY = window.innerHeight + 50;
                const targetX = (Math.random() - 0.5) * 200;
                confetti.style.transform = `translate(${targetX}px, ${targetY}px) rotate(${Math.random() * 720}deg)`;
                confetti.style.opacity = '0';
            }, 50);

            setTimeout(() => confetti.remove(), 3500);
        }
    }

    /* ==========================================================================
       8. BACKGROUND AUDIO SYNTHESIZER (WEB AUDIO API MUSIC BOX)
       ========================================================================== */
    const musicToggleBtn = document.getElementById('music-toggle-btn');
    const musicText = document.getElementById('music-text');
    const soundWave = document.getElementById('sound-wave');

    let audioCtx = null;
    let isPlaying = false;
    let musicInterval = null;

    // Sweet pentatonic soothing notes for background ambient melody
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

    function playNote(freq) {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine'; // Warm music box tone
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 1.8);
    }

    function startMelody() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        let step = 0;
        musicInterval = setInterval(() => {
            const note = notes[step % notes.length];
            playNote(note);
            // Occasional harmony note
            if (step % 4 === 0) {
                playNote(notes[(step + 2) % notes.length] / 2);
            }
            step++;
        }, 500);
    }

    function stopMelody() {
        if (musicInterval) {
            clearInterval(musicInterval);
            musicInterval = null;
        }
    }

    if (musicToggleBtn) {
        musicToggleBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            if (isPlaying) {
                startMelody();
                musicText.innerText = "Music On 🎵";
                soundWave.classList.add('playing');
            } else {
                stopMelody();
                musicText.innerText = "Play Sound";
                soundWave.classList.remove('playing');
            }
        });
    }

});
