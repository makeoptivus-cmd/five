// Create floating particles
function createParticles() {
    const container = document.querySelector('.particle-container');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        container.appendChild(particle);
    }
}

// Scroll reveal animation
const observerOptions = {
    threshold: 0
};

// (Paste the rest of your JavaScript code from original file here without changes)
