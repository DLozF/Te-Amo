// ===== DOM Elements =====
const landingScreen = document.getElementById('landingScreen');
const hugSection = document.getElementById('hugSection');
const hugButton = document.getElementById('hugButton');
const character = document.getElementById('character');
const hugContainer = document.getElementById('hugContainer');
const heartsContainer = document.getElementById('heartsContainer');
const hugMessages = document.querySelectorAll('.hug-message');
const messageSection = document.getElementById('messageSection');
const replayButton = document.getElementById('replayButton');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const floatingElements = document.getElementById('floatingElements');

// ===== State =====
let isPlaying = false;
let hugAnimationComplete = false;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingElements();
});

// ===== Floating Elements (Hearts & Peonies) =====
function createFloatingElements() {
    const elements = ['💗', '🌸', '💕', '🌸', '💗'];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        const randomElement = elements[Math.floor(Math.random() * elements.length)];
        element.className = randomElement === '🌸' ? 'floating-peony' : 'floating-heart';
        element.textContent = randomElement;
        element.style.left = Math.random() * 100 + '%';
        element.style.animationDelay = Math.random() * 15 + 's';
        element.style.animationDuration = (15 + Math.random() * 10) + 's';
        element.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        floatingElements.appendChild(element);
    }
}

// ===== Hug Button Click =====
hugButton.addEventListener('click', () => {
    // Hide landing screen
    landingScreen.classList.add('hidden');
    
    // Show hug section
    setTimeout(() => {
        hugSection.classList.add('active');
        startHugAnimation();
    }, 500);
});

// ===== Hug Animation Sequence =====
function startHugAnimation() {
    // Create hearts around character
    createHearts();
    
    // Start the hugging animation by removing paused class
    setTimeout(() => {
        character.classList.remove('paused');
        hugContainer.classList.add('zoom');
    }, 500);
    
    // Show messages one by one
    hugMessages.forEach((message, index) => {
        const delay = parseInt(message.dataset.delay);
        setTimeout(() => {
            showMessage(message);
        }, delay + 1000);
    });
    
    // Phase 3: Show message section after all messages
    setTimeout(() => {
        showFinalMessage();
    }, 10000);
}

// ===== Create Hearts Around Character =====
function createHearts() {
    const heartPositions = [
        { top: '20%', left: '10%', delay: 0 },
        { top: '30%', left: '80%', delay: 0.5 },
        { top: '60%', left: '5%', delay: 1 },
        { top: '70%', left: '85%', delay: 1.5 },
        { top: '40%', left: '90%', delay: 2 },
        { top: '50%', left: '0%', delay: 2.5 },
        { top: '80%', left: '15%', delay: 3 },
        { top: '10%', left: '50%', delay: 3.5 },
    ];
    
    heartPositions.forEach((pos, index) => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💗';
        heart.style.top = pos.top;
        heart.style.left = pos.left;
        heart.style.animationDelay = pos.delay + 's';
        heartsContainer.appendChild(heart);
        
        // Activate heart with delay
        setTimeout(() => {
            heart.classList.add('active');
        }, pos.delay * 1000 + 500);
    });
}

// ===== Show Individual Message =====
function showMessage(messageElement) {
    // Hide all messages first
    hugMessages.forEach(msg => msg.classList.remove('visible'));
    
    // Show current message
    messageElement.classList.add('visible');
}

// ===== Show Final Message Section =====
function showFinalMessage() {
    hugAnimationComplete = true;
    
    // Fade out hug section
    hugSection.style.opacity = '0';
    
    setTimeout(() => {
        hugSection.classList.remove('active');
        hugSection.style.opacity = '';
        
        // Show message section
        messageSection.classList.add('active');
    }, 500);
}

// ===== Replay Button =====
replayButton.addEventListener('click', () => {
    // Reset everything
    resetAnimation();
    
    // Hide message section
    messageSection.classList.remove('active');
    
    // Show hug section
    setTimeout(() => {
        hugSection.classList.add('active');
        startHugAnimation();
    }, 500);
});

// ===== Reset Animation =====
function resetAnimation() {
    // Reset character - add paused class to stop animation
    character.classList.add('paused');
    hugContainer.classList.remove('zoom');
    
    // Clear hearts
    heartsContainer.innerHTML = '';
    
    // Reset messages
    hugMessages.forEach(msg => msg.classList.remove('visible'));
    
    // Reset state
    hugAnimationComplete = false;
}

// ===== Music Toggle =====
musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.textContent = '🎵';
    } else {
        backgroundMusic.volume = 0.3;
        backgroundMusic.play().catch(e => {
            console.log('Audio play failed:', e);
            // Show user that audio couldn't play
            musicToggle.textContent = '🔇';
        });
        musicToggle.classList.add('playing');
        musicToggle.textContent = '🎶';
    }
    isPlaying = !isPlaying;
});

// ===== Touch/Click Effects =====
document.addEventListener('click', (e) => {
    createClickHeart(e.clientX, e.clientY);
});

function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '💗';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 1.5rem;
        pointer-events: none;
        z-index: 9999;
        animation: clickHeart 1s ease-out forwards;
    `;
    document.body.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => heart.remove(), 1000);
}

// Add click heart animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes clickHeart {
        0% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(1.5) translateY(-50px);
        }
    }
`;
document.head.appendChild(style);

// ===== Keyboard Accessibility =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        if (!landingScreen.classList.contains('hidden')) {
            hugButton.click();
        }
    }
});

// ===== Preload Resources =====
window.addEventListener('load', () => {
    // Preload music if exists
    backgroundMusic.load();
    
    // Add smooth entrance
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});