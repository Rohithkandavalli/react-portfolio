/* ── Scroll Progress ───────────────────────────── */
const bar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  bar.style.width = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100, 100) + '%';
});

/* ── Animated Canvas Gradient ─────────────────── */
(function(){
  const cv = document.getElementById('gradient-canvas'), ctx = cv.getContext('2d');
  let W, H;
  const resize = () => { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; };
  window.addEventListener('resize', resize); resize();
  const blobs = [
    {x:.2,y:.2,vx:.0003,vy:.0004,r:.4,c:[15,40,100]},
    {x:.8,y:.7,vx:-.0002,vy:-.0003,r:.35,c:[30,80,200]},
    {x:.5,y:.9,vx:.0004,vy:-.0002,r:.3,c:[10,30,80]},
  ];
  (function draw(){
    ctx.clearRect(0,0,W,H);
    blobs.forEach(b=>{
      b.x+=b.vx; b.y+=b.vy;
      if(b.x<0||b.x>1)b.vx*=-1; if(b.y<0||b.y>1)b.vy*=-1;
      const g=ctx.createRadialGradient(b.x*W,b.y*H,0,b.x*W,b.y*H,b.r*Math.max(W,H));
      g.addColorStop(0,`rgba(${b.c[0]},${b.c[1]},${b.c[2]},.5)`);
      g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    });
    requestAnimationFrame(draw);
  })();
})();

/* ── Typewriter ────────────────────────────────── */
const tagline = "Building intelligent and scalable web applications with modern technologies";
const tel = document.getElementById('typing-text');
let idx=0, del=false, pause=false;
function type(){
  if(pause){pause=false;setTimeout(type,1800);return;}
  if(!del){
    if(idx<tagline.length){tel.textContent=tagline.slice(0,++idx);setTimeout(type,38);}
    else{pause=true;del=true;setTimeout(type,1800);}
  } else {
    if(idx>0){tel.textContent=tagline.slice(0,--idx);setTimeout(type,18);}
    else{del=false;setTimeout(type,500);}
  }
}
type();

/* ── Particles ─────────────────────────────────── */
(function(){
  const w=document.getElementById('particles-wrap');
  for(let i=0;i<18;i++){
    const p=document.createElement('div'); p.className='particle';
    const s=Math.random()*4+2;
    p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;bottom:${-10+Math.random()*10}%;animation-duration:${6+Math.random()*10}s;animation-delay:${Math.random()*6}s;`;
    w.appendChild(p);
  }
})();

/* ── Parallax ──────────────────────────────────── */
const pShapes = document.querySelectorAll('.parallax-shape[data-parallax]');
window.addEventListener('scroll', ()=>{
  const sy=window.scrollY;
  pShapes.forEach(el=>{ el.style.transform=`translateY(${sy*parseFloat(el.dataset.parallax)}px)`; });
});

/* ── Scroll Reveal ─────────────────────────────── */
const ro = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting){e.target.classList.add('visible');ro.unobserve(e.target);} }),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

/* ── Skill Bars ────────────────────────────────── */
const bo = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting){e.target.style.width=e.target.dataset.width+'%';bo.unobserve(e.target);} }),{threshold:.3});
document.querySelectorAll('.skill-bar-fill').forEach(b=>bo.observe(b));

/* ── Active Nav ────────────────────────────────── */
const navAs = document.querySelectorAll('.nav-links a');
const so = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting) navAs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)); }),{threshold:.4});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));

/* ── Theme Toggle ──────────────────────────────── */
document.getElementById('theme-toggle').addEventListener('click',()=>{
  document.documentElement.dataset.theme = document.documentElement.dataset.theme==='dark'?'light':'dark';
});

/* ── Mobile Menu ───────────────────────────────── */
const hb=document.getElementById('hamburger'), mm=document.getElementById('mobile-menu');
hb.addEventListener('click',()=>{ hb.classList.toggle('open'); mm.classList.toggle('open'); });
function closeMobile(){ hb.classList.remove('open'); mm.classList.remove('open'); }