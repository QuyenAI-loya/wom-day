const body = document.querySelector('body');

function sparkAnimation(positionX, positionY) {
    for (let i = 0; i < 30; i++) {
        const spark = document.createElement('i');
        spark.style.left = `${positionX}px`;
        spark.style.top = `${positionY}px`;

        const randomX = (Math.random() - 0.5) * window.innerWidth/1.5;
        const randomY = (Math.random() - 0.5) * window.innerHeight/1.5;

        spark.style.setProperty('--randomX', `${randomX}px`);
        spark.style.setProperty('--randomY', `${randomY}px`);

        const randomSize = Math.random() * 30 + 2;
        spark.style.width = `${randomSize}px`;
        spark.style.height = `${randomSize}px`;

        const duration = Math.random() * 2 + 0.5;
        spark.style.animation = `animate ${duration}s ease forwards`;
        const colors = ['#f3edc2ff', '#f6d5f8ff', '#fd4eceff', '#f416d9'];
        spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];


        body.appendChild(spark);
        setTimeout(() => {
            spark.remove();
        }, 1000);
    }
} 

// Get DOM elements
const title = document.getElementById('title');
const envelope = document.getElementById('envelope');
const card = document.getElementById('card');
const heartSeal = document.querySelector('.heart-seal');

// Heart seal click interaction
heartSeal.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent triggering envelope click

    Array(8).fill(null).forEach((_, index) => {
        setTimeout(() => {
            const randomX = (Math.random() - 0.5) * 400 + envelope.offsetLeft + 150;
            const randomY = (Math.random() - 0.5) * 300 + envelope.offsetTop + 100;
            sparkAnimation(randomX, randomY);
        }, index * 100);
    });

    envelope.style.opacity = '0';
    setTimeout(() => {
        title.classList.add('hidden');
        envelope.classList.add('hidden');
        card.classList.add('show');
    }, 100);
});

// Keep the mouse move spark animation for background effect
body.addEventListener('mousemove', (event) => {
    Array(3).fill(null).forEach((_, index) => {
        const randomX = (Math.random()) * window.innerWidth;
        const randomY = (Math.random()) * window.innerHeight;
        sparkAnimation(randomX, randomY);
    });
});
