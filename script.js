document.addEventListener('DOMContentLoaded', function(){
  // Init AOS
  AOS.init({duration:800, once:true});

  const preloader = document.getElementById('preloader');
  setTimeout(()=>{preloader && preloader.classList.add('loaded'); preloader && (preloader.style.display='none');},1000);

  // Open card and audio
  const openBtn = document.getElementById('openBtn');
  const openCard = document.getElementById('openCard');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');

  musicToggle.addEventListener('click', ()=>{
    if(bgMusic.paused) { bgMusic.play(); musicToggle.classList.add('playing'); }
    else { bgMusic.pause(); musicToggle.classList.remove('playing'); }
  });

  openBtn.addEventListener('click', ()=>{
    // Close overlay, play music, trigger confetti
    openCard.classList.add('open--hidden');
    setTimeout(()=>openCard.style.display='none',600);
    bgMusic.play().catch(()=>{});
    musicToggle.classList.add('playing');
    // confetti
    confetti({particleCount:120, spread:160, origin:{y:0.6}});
  });

  // Countdown
  function pad(n){return n<10?('0'+n):n}
  const target = new Date('2026-09-15T19:00:00');
  function updateCountdown(){
    const now = new Date();
    let diff = Math.max(0, target - now);
    const days = Math.floor(diff / (1000*60*60*24)); diff -= days*(1000*60*60*24);
    const hours = Math.floor(diff / (1000*60*60)); diff -= hours*(1000*60*60);
    const minutes = Math.floor(diff / (1000*60)); diff -= minutes*(1000*60);
    const seconds = Math.floor(diff/1000);
    document.getElementById('days').textContent = pad(days);
    document.getElementById('hours').textContent = pad(hours);
    document.getElementById('minutes').textContent = pad(minutes);
    document.getElementById('seconds').textContent = pad(seconds);
  }
  updateCountdown(); setInterval(updateCountdown,1000);

  // Simple slider
  const slidesWrap = document.getElementById('slides');
  const imgs = slidesWrap.querySelectorAll('img');
  let idx = 0;
  function showIndex(i){
    idx = (i+imgs.length)%imgs.length;
    slidesWrap.style.transform = `translateX(-${idx*100}%)`;
  }
  document.getElementById('prev').addEventListener('click', ()=> showIndex(idx-1));
  document.getElementById('next').addEventListener('click', ()=> showIndex(idx+1));
  // auto play
  setInterval(()=> showIndex(idx+1), 5000);

  // Make slides container flexible widths
  function initSlides(){
    slidesWrap.style.width = `${imgs.length * 100}%`;
    imgs.forEach(i=> i.style.width = `${100/imgs.length}%`);
  }
  initSlides();

  // RSVP removed — handling not needed

  // Particles background (simple)
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = document.querySelector('.hero').offsetHeight;
  window.addEventListener('resize', ()=>{ W = canvas.width = window.innerWidth; H = canvas.height = document.querySelector('.hero').offsetHeight; });

  // Balloons background (replaces simple gold dots)
  let balloons = [];
  function rand(min,max){return Math.random()*(max-min)+min}
  const balloonColors = ["#d4af37","#ffd27a","#ffe9b3","#c9a16b"];

  function createBalloons(count){
    balloons = [];
    for(let i=0;i<count;i++){
      const sx = rand(0,W);
      const sy = rand(H*0.2, H + H*0.6);
      const scale = rand(0.7,1.3);
      const ry = rand(12,36) * scale; // vertical radius
      const rx = ry * rand(0.8,1.1); // horizontal radius
      balloons.push({
        x: sx,
        y: sy,
        rx, ry,
        vx: rand(-0.3,0.3),
        vy: rand(0.3,1.0), // upward speed
        wobble: rand(0,Math.PI*2),
        color: balloonColors[Math.floor(rand(0,balloonColors.length))],
        alpha: rand(0.85,1),
        stringLen: rand(40,90)
      });
    }
  }

  function drawBalloons(){
    ctx.clearRect(0,0,W,H);
    balloons.forEach(b=>{
      // update
      b.wobble += 0.01;
      b.x += Math.sin(b.wobble) * b.vx;
      b.y -= b.vy; // move up
      // recycle when off top
      if(b.y + b.ry < -50){
        b.y = H + rand(20,200);
        b.x = rand(0,W);
      }

      // draw balloon body
      ctx.save();
      ctx.translate(b.x, b.y);
      // subtle shadow/gradient
      const g = ctx.createRadialGradient(-b.rx*0.3, -b.ry*0.6, 2, 0,0, Math.max(b.rx,b.ry)*1.2);
      g.addColorStop(0, 'rgba(255,255,255,0.65)');
      g.addColorStop(0.1, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0.08)');

      ctx.beginPath();
      ctx.ellipse(0,0,b.rx,b.ry,0,0,Math.PI*2);
      ctx.fillStyle = g;
      ctx.globalAlpha = b.alpha;
      ctx.fill();

      // knot
      ctx.beginPath();
      ctx.moveTo(-4, b.ry*0.6);
      ctx.lineTo(4, b.ry*0.6);
      ctx.lineTo(0, b.ry*0.8);
      ctx.closePath();
      ctx.fillStyle = b.color;
      ctx.fill();

      // string
      ctx.beginPath();
      ctx.moveTo(0, b.ry*0.8);
      const sx1 = Math.sin(b.wobble*1.3) * 8;
      ctx.quadraticCurveTo(sx1, b.ry*0.8 + b.stringLen*0.4, sx1*0.2, b.ry*0.8 + b.stringLen);
      ctx.strokeStyle = 'rgba(200,200,200,0.25)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.restore();
      ctx.globalAlpha = 1;
    });
    requestAnimationFrame(drawBalloons);
  }

  // initialize counts based on viewport
  function initBalloonsBySize(){
    const isMobile = window.innerWidth < 700;
    const count = isMobile ? 10 : 22;
    createBalloons(count);
  }

  initBalloonsBySize();
  drawBalloons();

  window.addEventListener('resize', ()=>{
    W = canvas.width = window.innerWidth;
    H = canvas.height = document.querySelector('.hero').offsetHeight;
    initBalloonsBySize();
  });

});
