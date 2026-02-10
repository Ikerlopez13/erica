const envelopeContainer = document.getElementById('envelope-container');
const envelope = document.querySelector('.envelope');
const letterContainer = document.querySelector('.container');

envelopeContainer.addEventListener('click', () => {
    envelope.classList.add('open');

    // Wait for the animation to finish (e.g. 1 second)
    setTimeout(() => {
        // Hide envelope
        envelopeContainer.style.display = 'none';

        // Show letter
        letterContainer.classList.remove('hidden');
    }, 1500); // 1.5s delay
});

const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
let scaleFactor = 1;
const phrases = ["¿Segura?", "¿De verdad?", "¿Estás 100% segura?", "¡Piénsalo bien!", "¡Mira que te querré mucho!", "¡Anda, di que sí!"];
let phraseIndex = 0;

noBtn.addEventListener('click', () => {
    scaleFactor += 0.5;
    yesBtn.style.transform = `scale(${scaleFactor})`;

    // Optional: Change No button text
    noBtn.innerText = phrases[phraseIndex];
    phraseIndex = (phraseIndex + 1) % phrases.length;
});

yesBtn.addEventListener('click', function () {
    // alert("¡Sabía que dirías que sí! ❤️"); // Removed as requested

    // Hide letter/envelope container to clean up (optional, but celebration covers it anyway)
    document.querySelector('.container').style.display = 'none';
    document.getElementById('envelope-container').style.display = 'none';

    // Show celebration
    document.getElementById('celebration-container').classList.remove('hidden');

    // Create LOTS of confetti
    createConfetti(150);
    setInterval(() => createConfetti(50), 2000); // Keep it going
});

// Removed showCristiano() function as it's now handled inline


function createConfetti(amount = 50) {
    const colors = ['#ff6b6b', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];

    for (let i = 0; i < amount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '1000';
        document.body.appendChild(confetti);

        const animation = confetti.animate([
            { transform: `translate3d(0,0,0)`, opacity: 1 },
            { transform: `translate3d(${Math.random() * 100 - 50}px, 100vh, 0)`, opacity: 0 }
        ], {
            duration: Math.random() * 2000 + 1500,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        animation.onfinish = () => confetti.remove();
    }
}
