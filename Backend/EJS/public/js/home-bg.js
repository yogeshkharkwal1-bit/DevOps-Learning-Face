// Sigma Portal — Background particle animation
// Generates floating particles for the dark theme background

document.addEventListener('DOMContentLoaded', function () {
    const particlesContainer = document.getElementById('particles');

    if (!particlesContainer) return;

    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const animationDuration = Math.random() * 15 + 10;
        const animationDelay = Math.random() * 5;

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = posX + 'vw';
        particle.style.top = posY + 'vh';
        particle.style.animationDuration = animationDuration + 's';
        particle.style.animationDelay = animationDelay + 's';

        // Subtle purple tint to match the theme (no blue)
        const opacity = Math.random() * 0.3 + 0.1;
        particle.style.background = 'rgba(139, 92, 246, ' + opacity + ')';

        particlesContainer.appendChild(particle);
    }
});
