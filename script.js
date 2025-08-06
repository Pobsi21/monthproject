// Digital Love Letter App - Vanilla JavaScript
class DigitalLoveLetter {
    constructor() {
        this.currentPin = [];
        this.correctPin = ['0', '8', '1', '1'];
        this.isPlaying = false;
        this.currentScreen = 'unlock-screen';
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.showScreen('unlock-screen');
    }

    bindEvents() {
        // PIN entry events
        document.querySelectorAll('.number-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const number = e.currentTarget.dataset.number;
                if (number) {
                    this.addToPin(number);
                }
            });
        });

        // Clear PIN button
        document.getElementById('clear-pin').addEventListener('click', () => {
            this.clearPin();
        });

        // Navigation events
        document.querySelectorAll('.nav-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.showScreen(`${section}-section`);
            });
        });

        // Back button events
        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.back;
                this.showScreen(target);
            });
        });

        // Music player events
        const playButton = document.getElementById('play-button');
        if (playButton) {
            playButton.addEventListener('click', () => {
                this.toggleMusic();
            });
        }

        // Add hover effects to cards
        this.addHoverEffects();
    }

    addToPin(number) {
        if (this.currentPin.length < 4) {
            this.currentPin.push(number);
            this.updatePinDisplay();
            
            if (this.currentPin.length === 4) {
                this.checkPin();
            }
        }
    }

    clearPin() {
        this.currentPin = [];
        this.updatePinDisplay();
    }

    updatePinDisplay() {
        for (let i = 0; i < 4; i++) {
            const pinDigit = document.getElementById(`pin-${i}`);
            if (pinDigit) {
                if (i < this.currentPin.length) {
                    pinDigit.classList.add('filled');
                } else {
                    pinDigit.classList.remove('filled');
                }
            }
        }
    }

    checkPin() {
        const enteredPin = this.currentPin.join('');
        const correctPin = this.correctPin.join('');
        
        if (enteredPin === correctPin) {
            this.unlockSuccess();
        } else {
            this.unlockFailed();
        }
    }

    unlockSuccess() {
        // Show success screen briefly
        this.showScreen('success-screen');
        
        // After 1.5 seconds, show main menu
        setTimeout(() => {
            this.showScreen('main-menu');
        }, 1500);
    }

    unlockFailed() {
        // Add shake animation or red flash
        const giftContainer = document.querySelector('.gift-container');
        if (giftContainer) {
            giftContainer.style.animation = 'none';
            giftContainer.offsetHeight; // Trigger reflow
            giftContainer.style.animation = 'shake 0.5s ease-in-out';
        }
        
        // Clear PIN after a short delay
        setTimeout(() => {
            this.clearPin();
        }, 1000);
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
            
            // Trigger animations for the new screen
            this.triggerScreenAnimations(screenId);
        }
    }

    triggerScreenAnimations(screenId) {
        const screen = document.getElementById(screenId);
        if (!screen) return;

        // Reset and trigger fade-in animations
        const animatedElements = screen.querySelectorAll('.photo-card, .nav-card');
        animatedElements.forEach((element, index) => {
            element.style.animation = 'none';
            element.offsetHeight; // Trigger reflow
            element.style.animation = `fade-in 0.6s ease-out ${index * 150}ms forwards`;
        });
    }

    toggleMusic() {
        this.isPlaying = !this.isPlaying;
        const playIcon = document.getElementById('play-icon');
        const progress = document.getElementById('progress');
        
        if (playIcon) {
            playIcon.textContent = this.isPlaying ? '?' : '?';
        }
        
        // Simulate progress bar movement when playing
        if (this.isPlaying) {
            this.animateProgress();
        }
    }

    animateProgress() {
        const progress = document.getElementById('progress');
        if (!progress || !this.isPlaying) return;
        
        let currentWidth = parseInt(progress.style.width) || 33;
        
        const interval = setInterval(() => {
            if (!this.isPlaying) {
                clearInterval(interval);
                return;
            }
            
            currentWidth += 1;
            if (currentWidth > 100) {
                currentWidth = 0;
            }
            
            progress.style.width = `${currentWidth}%`;
        }, 200);
    }

    addHoverEffects() {
        // Add hover effects to interactive elements
        document.querySelectorAll('.nav-card, .photo-card, .number-btn').forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = (this.style.transform || '') + ' scale(1.02)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = this.style.transform.replace(' scale(1.02)', '');
            });
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DigitalLoveLetter();
});

// Add shake animation for failed PIN
const shakeKeyframes = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
}
`;

// Inject shake animation into the document
const style = document.createElement('style');
style.textContent = shakeKeyframes;
document.head.appendChild(style);

// Add floating hearts animation for special moments
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '?';
    heart.style.cssText = `
        position: fixed;
        color: var(--blue-love);
        font-size: 1.5rem;
        pointer-events: none;
        z-index: 1000;
        animation: floatingHeart 3s ease-out forwards;
        left: ${Math.random() * 100}%;
        top: 100%;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        document.body.removeChild(heart);
    }, 3000);
}

// Add floating heart animation
const floatingHeartKeyframes = `
@keyframes floatingHeart {
    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }
    100% {
        transform: translateY(-100vh) rotate(360deg);
        opacity: 0;
    }
}
`;

style.textContent += floatingHeartKeyframes;

// Trigger floating hearts on successful unlock
document.addEventListener('DOMContentLoaded', () => {
    const originalUnlockSuccess = DigitalLoveLetter.prototype.unlockSuccess;
    DigitalLoveLetter.prototype.unlockSuccess = function() {
        // Create floating hearts
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createFloatingHeart(), i * 200);
        }
        
        originalUnlockSuccess.call(this);
    };
});