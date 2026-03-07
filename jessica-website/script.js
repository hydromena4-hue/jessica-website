const book = document.getElementById('book');
const openHint = document.getElementById('open-hint');
const butterflyLayer = document.getElementById('butterfly-layer');
const flowerLayer = document.getElementById('flower-layer');
const petalLayer = document.getElementById('petal-layer');
const heartLayer = document.getElementById('heart-layer');
const sparkleLayer = document.getElementById('sparkle-layer');
const memoryGrid = document.getElementById('memory-grid');
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

let hasOpened = false;
let ambientStarted = false;

// Easy customization area:
const memoryPhotos = [
  { src: 'image1..png', caption: 'Your beautiful smile' },
  { src: 'image2..png', caption: 'Our sweet memory' },
  { src: 'image3..png', caption: 'Forever my favorite' },
  { src: 'image1..png', caption: 'Joy in every moment' }
];

function buildMemoryGallery() {
  memoryGrid.innerHTML = '';

  memoryPhotos.forEach((photo) => {
    const frame = document.createElement('figure');
    frame.className = 'memory-frame';

    frame.innerHTML = `
      <img src="${photo.src}" alt="Memory of Jessica" loading="lazy" />
      <figcaption>${photo.caption}</figcaption>
    `;

    memoryGrid.appendChild(frame);
  });
}

function spawnSparkles(amount = 12) {
  for (let i = 0; i < amount; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = Math.random() > 0.45 ? '✨' : '⭐';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.bottom = `${Math.random() * 35}%`;
    sparkle.style.fontSize = `${Math.random() * 14 + 12}px`;
    sparkle.style.animationDuration = `${Math.random() * 2 + 2}s`;
    sparkleLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 4200);
  }
}

function spawnHearts(amount = 8) {
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.5 ? '💗' : '💖';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `-${Math.random() * 30}px`;
    heart.style.fontSize = `${Math.random() * 18 + 16}px`;
    heart.style.setProperty('--dx', `${Math.random() * 160 - 80}px`);
    heart.style.animationDuration = `${Math.random() * 5 + 7}s`;
    heartLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 13000);
  }
}

function releaseButterflies(amount = 10) {
  const butterflies = ['🦋', '🪻', '🦋'];

  for (let i = 0; i < amount; i += 1) {
    const butterfly = document.createElement('span');
    butterfly.className = 'butterfly';
    butterfly.textContent = butterflies[Math.floor(Math.random() * butterflies.length)];
    butterfly.style.left = `${45 + Math.random() * 10}%`;
    butterfly.style.top = `${50 + Math.random() * 12}%`;
    butterfly.style.fontSize = `${Math.random() * 16 + 20}px`;
    butterfly.style.setProperty('--fly-x', `${Math.random() * 90 - 45}vw`);
    butterfly.style.setProperty('--fly-y', `${Math.random() * -70 - 20}vh`);
    butterfly.style.setProperty('--rot', `${Math.random() * 180 - 90}deg`);
    butterfly.style.animationDuration = `${Math.random() * 4 + 5}s`;

    butterflyLayer.appendChild(butterfly);
    setTimeout(() => butterfly.remove(), 9200);
  }
}

function bloomFlowers(amount = 14) {
  for (let i = 0; i < amount; i += 1) {
    const flower = document.createElement('span');
    flower.className = 'flower';
    flower.textContent = Math.random() > 0.5 ? '🌸' : '🌷';
    flower.style.left = `${Math.random() * 100}%`;
    flower.style.top = `${Math.random() * 92 + 2}%`;
    flower.style.fontSize = `${Math.random() * 20 + 20}px`;
    flower.style.animationDuration = `${Math.random() * 1.2 + 1.4}s`;

    flowerLayer.appendChild(flower);
    setTimeout(() => flower.remove(), 5500);
  }
}

function floatPetals(amount = 20) {
  for (let i = 0; i < amount; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = Math.random() > 0.5 ? '🌸' : '💮';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.top = `${-Math.random() * 30}%`;
    petal.style.fontSize = `${Math.random() * 12 + 14}px`;
    petal.style.setProperty('--drift', `${Math.random() * 220 - 110}px`);
    petal.style.animationDuration = `${Math.random() * 5 + 7}s`;

    petalLayer.appendChild(petal);
    setTimeout(() => petal.remove(), 12500);
  }
}

function startAmbientLoops() {
  if (ambientStarted) return;
  ambientStarted = true;

  spawnSparkles(24);
  spawnHearts(16);
  floatPetals(22);

  setInterval(() => spawnSparkles(9), 1300);
  setInterval(() => spawnHearts(5), 2600);
  setInterval(() => floatPetals(8), 2400);
  setInterval(() => releaseButterflies(3), 3700);
}

function openBookExperience() {
  if (hasOpened) return;
  hasOpened = true;

  book.classList.add('open');
  openHint.textContent = 'Our love letter is now open 💞';

  releaseButterflies(16);
  bloomFlowers(24);
  floatPetals(30);
  spawnSparkles(30);
  spawnHearts(22);

  startAmbientLoops();
}

function toggleMusic() {
  if (music.paused) {
    music.play().then(() => {
      musicToggle.textContent = '❚❚ Pause';
      musicToggle.setAttribute('aria-label', 'Pause romantic music');
    }).catch(() => {
      musicToggle.textContent = '▶ Music';
    });
  } else {
    music.pause();
    musicToggle.textContent = '▶ Music';
    musicToggle.setAttribute('aria-label', 'Play romantic music');
  }
}

book.addEventListener('click', openBookExperience);
book.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openBookExperience();
  }
});

musicToggle.addEventListener('click', toggleMusic);

buildMemoryGallery();
spawnSparkles(14);
spawnHearts(10);
