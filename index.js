const envelope = document.getElementById('envelope');
envelope.addEventListener('click', () => {
  if(!envelope.classList.contains('open')){
    envelope.classList.add('open');
  }
});

const starsWrap = document.getElementById('stars');
for(let i=0;i<60;i++){
  const s = document.createElement('div');
  s.className = 'star';
  s.style.left = Math.random()*100 + '%';
  s.style.top = Math.random()*100 + '%';
  s.style.animationDelay = (Math.random()*3) + 's';
  starsWrap.appendChild(s);
}

const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const heartsWrap = document.getElementById('hearts');
const stage = document.getElementById('stage');
const surprise = document.getElementById('surprise');

let scale = 1;
function dodge(){
  const stageRect = document.querySelector('.buttons').getBoundingClientRect();
  const maxX = Math.max(stageRect.width - 90, 40);
  const maxY = 30;
  const x = (Math.random() - 0.5) * maxX;
  const y = (Math.random() - 0.5) * maxY;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  scale = Math.min(scale + 0.12, 2.2);
  yesBtn.style.transform = `scale(${scale})`;
}

noBtn.addEventListener('mouseenter', dodge);
noBtn.addEventListener('click', dodge);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); dodge(); }, {passive:false});

function spawnHearts(count){
  for(let i=0;i<count;i++){
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'heart';
      h.textContent = ['💛','💫','🩷','✨'][Math.floor(Math.random()*4)];
      h.style.left = Math.random()*100 + '%';
      h.style.fontSize = (14 + Math.random()*18) + 'px';
      h.style.animationDuration = (2.4 + Math.random()*2) + 's';
      heartsWrap.appendChild(h);
      setTimeout(() => h.remove(), 4500);
    }, i*70);
  }
}

/* fireworks */
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let fwParticles = [];
let fwRunning = false;

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const fwColors = ['#d98fa0','#c9a45c','#f7ecd9','#e0b3c2'];

function launchFirework(){
  const x = Math.random()*canvas.width;
  const y = Math.random()*canvas.height*0.5 + 40;
  const color = fwColors[Math.floor(Math.random()*fwColors.length)];
  const count = 34;
  for(let i=0;i<count;i++){
    const angle = (Math.PI*2*i)/count;
    const speed = 1.6 + Math.random()*1.8;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed,
      life: 60 + Math.random()*20,
      age: 0,
      color
    });
  }
}

function fwLoop(){
  if(!fwRunning) return;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  fwParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.02;
    p.age++;
    const alpha = Math.max(1 - p.age/p.life, 0);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = alpha;
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  fwParticles = fwParticles.filter(p => p.age < p.life);
  requestAnimationFrame(fwLoop);
}

let fwInterval;
function startFireworks(){
  fwRunning = true;
  launchFirework();
  fwInterval = setInterval(launchFirework, 550);
  fwLoop();
  setTimeout(() => {
    clearInterval(fwInterval);
    setTimeout(() => { fwRunning = false; ctx.clearRect(0,0,canvas.width,canvas.height); }, 1500);
  }, 6000);
}

function revealLines(){
  ['l1','l2','l3'].forEach((id, i) => {
    setTimeout(() => {
      document.getElementById(id).classList.add('show');
    }, 700 + i*750);
  });
}

yesBtn.addEventListener('click', () => {
  stage.classList.add('hidden');
  spawnHearts(30);
  setTimeout(() => {
    surprise.classList.add('show');
    startFireworks();
    revealLines();
    setInterval(() => spawnHearts(6), 1400);
  }, 500);
});
