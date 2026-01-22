/**
 * EMERGENCY AUDIO FALLBACK - CONTINUOUS VERSION
 * Force background audio playback and persistence across all pages.
 */

class EmergencyAudioManager {
    constructor() {
        // 1) FORCE AUDIO CREATION
        this.audioSrc = 'assets/audio/Running_Up_That_Hill_From_Stranger_Things_Imperial_Orchestra_256kbps.webm';
        this.audio = new Audio(this.audioSrc);

        // 3) AUDIO SETTINGS
        this.audio.loop = true;
        this.audio.volume = 0.6; // Safe default

        // --- Persistence ---
        // Load state and position
        const storedEnabled = localStorage.getItem('audioEnabled');
        this.audioEnabled = storedEnabled !== 'false'; // Default to true if null

        const storedPosition = localStorage.getItem('audioPosition');
        this.audio.currentTime = parseFloat(storedPosition || 0);

        this.isUnlocked = false;

        // 2) USER INTERACTION UNLOCK
        this.unlockAudio = this.unlockAudio.bind(this);
        this.toggle = this.toggle.bind(this);
        this.start = this.start.bind(this);
        this.saveState = this.saveState.bind(this);

        // Listeners for first interaction (anywhere on the page)
        ['click', 'touchstart', 'keydown'].forEach(type => {
            document.addEventListener(type, this.unlockAudio, { once: true });
        });

        // Periodic state saving
        setInterval(this.saveState, 1000);
        window.addEventListener('beforeunload', this.saveState);

        // Initial UI sync
        this.syncUI();

        // Attempt immediate playback (might work on subpages if already engaged)
        if (this.audioEnabled) {
            this.start();
        }
    }

    saveState() {
        if (this.audio) {
            localStorage.setItem('audioPosition', this.audio.currentTime);
            localStorage.setItem('audioEnabled', this.audioEnabled);
        }
    }

    async unlockAudio() {
        if (this.isUnlocked) return;
        this.isUnlocked = true;

        console.log("Audio system unlocked via user interaction.");

        // If enabled, start playing from current position
        if (this.audioEnabled) {
            this.start();
        }
    }

    // Start method (called by main.js or unlock)
    start() {
        if (this.audioEnabled && this.audio.paused) {
            this.audio.play().then(() => {
                console.log("Audio playback resumed at:", this.audio.currentTime);
                this.syncUI();
            }).catch(err => {
                // If it fails (usually autoplay block), it will try again on next unlock interaction
                console.warn("Autoplay block detected on start(). Waiting for interaction.");
            });
        }
    }

    toggle(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }

        // Initialize/Unlock if not already
        this.isUnlocked = true;

        this.audioEnabled = !this.audioEnabled;
        this.saveState();

        if (this.audioEnabled) {
            this.audio.play().then(() => this.syncUI()).catch(err => console.warn("Toggle play failed:", err));
        } else {
            this.audio.pause();
            this.syncUI();
        }
    }

    syncUI() {
        const btn = document.getElementById('mute-btn');
        if (!btn) return;

        const img = btn.querySelector('img');
        if (this.audioEnabled && !this.audio.paused) {
            if (img) {
                img.src = 'assets/images/audio on.png';
                img.className = 'sound-img on';
            }
        } else {
            if (img) {
                img.src = 'assets/images/audio off.jpeg';
                img.className = 'sound-img off';
            }
        }
    }

    // Ducking/Unducking stubs
    duck() {
        if (this.audio) this.audio.volume = 0.2;
    }

    unduck() {
        if (this.audio) this.audio.volume = 0.6;
    }
}

// 5) SAFETY: Prevent multiple instances
if (!window.audioManager) {
    window.audioManager = new EmergencyAudioManager();
}

// Re-bind the toggle button on DOM content loaded (for all pages)
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('mute-btn');
    if (btn) {
        btn.removeEventListener('click', window.audioManager.toggle);
        btn.addEventListener('click', (e) => window.audioManager.toggle(e));
    }
    window.audioManager.syncUI();
});
