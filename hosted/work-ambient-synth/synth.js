const canvas = document.getElementById('ripple-canvas');
const ctx = canvas.getContext('2d');
const scaleSelect = document.getElementById('scale-select');
const decayRange = document.getElementById('decay-range');
const autoPulseBtn = document.getElementById('auto-pulse-btn');
const clearBtn = document.getElementById('clear-btn');
const statusEl = document.getElementById('audio-status');

const SCALES = {
  pentatonic: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
  lydian: [174.61, 220.0, 246.94, 293.66, 329.63, 392.0, 440.0, 523.25],
  minor9: [146.83, 174.61, 220.0, 261.63, 329.63, 392.0, 440.0, 523.25]
};

let audioCtx = null;
let ripples = [];
let autoPulse = true;
let pointerDown = false;
let lastSpawn = 0;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function ensureAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  if (audioCtx) {
    statusEl.classList.add('hidden');
  }
}

function playTone(freq, decaySeconds) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const sub = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  sub.type = 'triangle';
  sub.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + decaySeconds);

  const subGain = audioCtx.createGain();
  subGain.gain.value = 0.08;

  osc.connect(gain);
  sub.connect(subGain);
  subGain.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  sub.start(now);
  osc.stop(now + decaySeconds + 0.05);
  sub.stop(now + decaySeconds + 0.05);
}

function spawnRipple(x, y, withSound = true) {
  const scale = SCALES[scaleSelect.value] || SCALES.pentatonic;
  const ratio = Math.max(0, Math.min(0.99, 1 - y / window.innerHeight));
  const freq = scale[Math.floor(ratio * scale.length)];
  const decay = Number(decayRange.value) || 2.8;

  ripples.push({
    x,
    y,
    radius: 6,
    maxRadius: 110 + ratio * 150,
    alpha: 0.9,
    accent: Math.random() > 0.55,
    speed: 1.15 + (1 - ratio) * 0.9
  });

  if (withSound) {
    playTone(freq, decay);
  }
}

canvas.addEventListener('pointerdown', (e) => {
  pointerDown = true;
  ensureAudio();
  spawnRipple(e.clientX, e.clientY, true);
  lastSpawn = performance.now();
});

canvas.addEventListener('pointermove', (e) => {
  if (!pointerDown) return;
  const now = performance.now();
  if (now - lastSpawn > 140) {
    spawnRipple(e.clientX, e.clientY, true);
    lastSpawn = now;
  }
});

window.addEventListener('pointerup', () => {
  pointerDown = false;
});

autoPulseBtn.addEventListener('click', () => {
  autoPulse = !autoPulse;
  autoPulseBtn.textContent = autoPulse ? '自动滴落：开' : '自动滴落：关';
});

clearBtn.addEventListener('click', () => {
  ripples = [];
});

// Seed initial visual ripples even before audio activation
spawnRipple(window.innerWidth * 0.38, window.innerHeight * 0.52, false);
spawnRipple(window.innerWidth * 0.62, window.innerHeight * 0.44, false);

setInterval(() => {
  if (!autoPulse) return;
  const x = window.innerWidth * (0.18 + Math.random() * 0.64);
  const y = window.innerHeight * (0.25 + Math.random() * 0.55);
  spawnRipple(x, y, Boolean(audioCtx && audioCtx.state === 'running'));
}, 2400);

function draw() {
  ctx.fillStyle = 'rgba(247, 244, 238, 0.24)';
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i];
    r.radius += r.speed;
    r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);

    ctx.beginPath();
    ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
    ctx.strokeStyle = r.accent
      ? `rgba(201, 75, 40, ${r.alpha * 0.72})`
      : `rgba(30, 27, 24, ${r.alpha * 0.48})`;
    ctx.lineWidth = r.accent ? 1.8 : 1.2;
    ctx.stroke();

    if (r.radius > 24) {
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius * 0.58, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(30, 27, 24, ${r.alpha * 0.22})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (r.alpha <= 0.01) {
      ripples.splice(i, 1);
    }
  }

  requestAnimationFrame(draw);
}
draw();
