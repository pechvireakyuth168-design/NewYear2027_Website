// Snowfall + click-position fireworks. Change the values below to customize.
const canvas = document.getElementById('effects');
const ctx = canvas.getContext('2d');
let width, height, snow = [], sparks = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function makeSnow() {
  snow = Array.from({ length: Math.min(120, Math.floor(width / 9)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 2.4 + .6, speed: Math.random() * 1.1 + .35,
    drift: (Math.random() - .5) * .55, alpha: Math.random() * .55 + .25
  }));
}
makeSnow();
window.addEventListener('resize', makeSnow);

function firework(x, y) {
  const colors = ['#17647b', '#d4a64b', '#8bbdb1', '#ffffff', '#7e9ed0'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 75; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4.8 + 1;
    sparks.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
      life: 1, decay: Math.random() * .018 + .012, color, size: Math.random() * 2 + 1 });
  }
}
window.addEventListener('pointerdown', (e) => firework(e.clientX, e.clientY));

function draw() {
  ctx.clearRect(0, 0, width, height);
  for (const flake of snow) {
    flake.y += flake.speed; flake.x += flake.drift + Math.sin(flake.y / 35) * .25;
    if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
    if (flake.x < -5) flake.x = width + 5;
    if (flake.x > width + 5) flake.x = -5;
    ctx.globalAlpha = flake.alpha; ctx.fillStyle = '#8aa9a3';
    ctx.beginPath(); ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2); ctx.fill();
  }
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vx *= .985; p.vy = p.vy * .985 + .035; p.life -= p.decay;
    ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}
draw();

// Music: browsers require a user click before audio can start.
const audio = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
musicToggle.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      document.getElementById('musicIcon').textContent = '♫';
      document.getElementById('musicLabel').textContent = 'Pause music';
    } catch {
      document.getElementById('musicLabel').textContent = 'Add MP3 first';
    }
  } else {
    audio.pause();
    document.getElementById('musicIcon').textContent = '♫';
    document.getElementById('musicLabel').textContent = 'Play music';
  }
});

// Make a wish: shower the page with money emojis.
function moneyRain() {
  const moneyEmojis = ['💸', '💵', '💰', '🤑', '💴', '💶'];
  const count = 10; // Increase this number for even more money emojis.

  for (let i = 0; i < count; i++) {
    const coin = document.createElement('span');
    coin.className = 'money-emoji';
    coin.textContent = moneyEmojis[Math.floor(Math.random() * moneyEmojis.length)];

    // Random horizontal position, size, delay and falling speed.
    coin.style.left = Math.random() * 100 + 'vw';
    coin.style.fontSize = (22 + Math.random() * 27) + 'px';
    coin.style.animationDuration = (2.4 + Math.random() * 2.8) + 's';
    coin.style.animationDelay = (Math.random() * 0.9) + 's';
    coin.style.setProperty('--sway', (Math.random() * 180 - 90) + 'px');

    document.body.appendChild(coin);
    coin.addEventListener('animationend', () => coin.remove(), { once: true });
  }

  // Add a little celebratory firework too.
  firework(width * (0.25 + Math.random() * 0.5), height * 0.28);
}

document.getElementById('wishButton').addEventListener('click', moneyRain);
