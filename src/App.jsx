import React, { useEffect } from 'react';
import './style.css';
import profileImage from './assets/profile.jpg';

function App() {
  useEffect(() => {
    /* ── Scroll Progress ───────────────────────────── */
    const bar = document.getElementById('progress-bar');
    const handleScroll = () => {
      bar.style.width = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100, 100) + '%';
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    /* ── Animated Canvas Gradient ─────────────────── */
    const cv = document.getElementById('gradient-canvas'), ctx = cv.getContext('2d');
    let W, H;
    const resize = () => { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();
    const blobs = [
      {x:.2,y:.2,vx:.0003,vy:.0004,r:.4,c:[15,40,100]},
      {x:.8,y:.7,vx:-.0002,vy:-.0003,r:.35,c:[30,80,200]},
      {x:.5,y:.9,vx:.0004,vy:-.0002,r:.3,c:[10,30,80]},
    ];
    const draw = () => {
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
    };
    draw();
  }, []);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    /* ── Particles ─────────────────────────────────── */
    const w=document.getElementById('particles-wrap');
    for(let i=0;i<18;i++){
      const p=document.createElement('div'); p.className='particle';
      const s=Math.random()*4+2;
      p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;bottom:${-10+Math.random()*10}%;animation-duration:${6+Math.random()*10}s;animation-delay:${Math.random()*6}s;`;
      w.appendChild(p);
    }
  }, []);

  useEffect(() => {
    /* ── Parallax ──────────────────────────────────── */
    const pShapes = document.querySelectorAll('.parallax-shape[data-parallax]');
    const handleScroll = () => {
      const sy=window.scrollY;
      pShapes.forEach(el=>{ el.style.transform=`translateY(${sy*parseFloat(el.dataset.parallax)}px)`; });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    /* ── Scroll Reveal ─────────────────────────────── */
    const ro = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting){e.target.classList.add('visible');ro.unobserve(e.target);} }),{threshold:.1});
    document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));
  }, []);

  useEffect(() => {
    /* ── Skill Bars ────────────────────────────────── */
    const bo = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting){e.target.style.width=e.target.dataset.width+'%';bo.unobserve(e.target);} }),{threshold:.3});
    document.querySelectorAll('.skill-bar-fill').forEach(b=>bo.observe(b));
  }, []);

  useEffect(() => {
    /* ── Active Nav ────────────────────────────────── */
    const navAs = document.querySelectorAll('.nav-links a');
    const so = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting) navAs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)); }),{threshold:.4});
    document.querySelectorAll('section[id]').forEach(s=>so.observe(s));
  }, []);

  useEffect(() => {
    /* ── Theme Toggle ──────────────────────────────── */
    const themeToggle = document.getElementById('theme-toggle');
    const handleThemeToggle = () => {
      document.documentElement.dataset.theme = document.documentElement.dataset.theme==='dark'?'light':'dark';
    };
    themeToggle.addEventListener('click', handleThemeToggle);
    return () => themeToggle.removeEventListener('click', handleThemeToggle);
  }, []);

  useEffect(() => {
    /* ── Mobile Menu ───────────────────────────────── */
    const hb=document.getElementById('hamburger'), mm=document.getElementById('mobile-menu');
    const handleHamburger = () => { hb.classList.toggle('open'); mm.classList.toggle('open'); };
    hb.addEventListener('click', handleHamburger);
    window.closeMobile = () => { hb.classList.remove('open'); mm.classList.remove('open'); };
    return () => {
      hb.removeEventListener('click', handleHamburger);
      delete window.closeMobile;
    };
  }, []);

  return (
    <>
      <div id="progress-bar"></div>
      <canvas id="gradient-canvas"></canvas>

      {/* NAVBAR */}
      <nav>
        <a href="#hero" className="nav-logo">RSK</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#internships">Internships</a></li>
          <li><a href="#certifications">Certifications</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-right">
          <button id="theme-toggle" aria-label="Toggle theme"></button>
          <div className="hamburger" id="hamburger"><span></span><span></span><span></span></div>
        </div>
      </nav>
      <div className="mobile-menu" id="mobile-menu">
        <a href="#about" onClick={() => window.closeMobile()}>About</a>
        <a href="#skills" onClick={() => window.closeMobile()}>Skills</a>
        <a href="#projects" onClick={() => window.closeMobile()}>Projects</a>
        <a href="#internships" onClick={() => window.closeMobile()}>Internships</a>
        <a href="#certifications" onClick={() => window.closeMobile()}>Certifications</a>
        <a href="#contact" onClick={() => window.closeMobile()}>Contact</a>
      </div>

      {/* HERO */}
      <section id="hero">
        <div className="parallax-shape shape-1" data-parallax="0.15"></div>
        <div className="parallax-shape shape-2" data-parallax="-0.1"></div>
        <div className="parallax-shape shape-3" data-parallax="0.2"></div>
        <div className="particles-wrap" id="particles-wrap"></div>
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badge"><span className="dot"></span>Available for Opportunities</div>
              <h1 className="hero-name">Rohith Satya<br /><span>Kandavalli</span></h1>
              <p className="hero-title">Aspiring Full Stack Developer</p>
              <p className="hero-tagline">"<span id="typing-text"></span><span className="typing-cursor"></span>"</p>
              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">View Projects ↗</a>
                <a href="#contact" className="btn btn-outline">Get In Touch</a>
              </div>
            </div>
            <div className="hero-image-wrap">
              <div className="orbit orbit-1"><div className="orbit-dot"></div></div>
              <div className="orbit orbit-2"><div className="orbit-dot"></div></div>
              <div className="profile-ring">
               <div className="profile-img">
                <img src={profileImage} alt="Rohith Profile" className="profile-photo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-divider"></div>

      {/* ABOUT */}
      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="section-label reveal">About Me</div>
              <h2 className="section-title reveal reveal-delay-1">Crafting Digital<br />Experiences</h2>
              <p className="section-sub reveal reveal-delay-2">A passionate Computer Science undergraduate from Bhimavaram, Andhra Pradesh, building full-stack web applications and exploring the intersection of AI, data, and software engineering.</p>
              <div style={{marginTop:'2rem'}}>
                <div className="info-card reveal reveal-delay-2">
                  <div className="info-icon">📍</div>
                  <div><div className="info-label">Location</div><div className="info-value">Bhimavaram, Andhra Pradesh, India</div></div>
                </div>
                <div className="info-card reveal reveal-delay-3">
                  <div className="info-icon">📧</div>
                  <div><div className="info-label">Email</div><div className="info-value">rohithkandavalli07@gmail.com</div></div>
                </div>
                <div className="info-card reveal reveal-delay-4">
                  <div className="info-icon">📱</div>
                  <div><div className="info-label">Phone</div><div className="info-value">+91 7601099694</div></div>
                </div>
              </div>
            </div>
            <div>
              <div className="section-label reveal">Education</div>
              <h2 className="section-title reveal reveal-delay-1">Academic<br />Journey</h2>
              <div className="education-timeline" style={{marginTop:'2rem'}}>
                <div className="edu-item reveal reveal-delay-2">
                  <div className="edu-dot"></div>
                  <div className="edu-degree">B.Tech — Computer Science &amp; Engineering</div>
                  <div className="edu-school">D.N.R College of Engineering and Technology</div>
                  <div className="edu-year">2022 – 2026</div>
                  <span className="edu-grade">CGPA: 7.89</span>
                </div>
                <div className="edu-item reveal reveal-delay-3">
                  <div className="edu-dot"></div>
                  <div className="edu-degree">Intermediate (MPC)</div>
                  <div className="edu-school">Sri Chaitanya Junior College</div>
                  <span className="edu-grade">69%</span>
                </div>
                <div className="edu-item reveal reveal-delay-4">
                  <div className="edu-dot"></div>
                  <div className="edu-degree">SSC</div>
                  <div className="edu-school">Sairam E.M High School</div>
                  <span className="edu-grade">76%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-divider"></div>

      {/* SKILLS */}
      <section id="skills">
        <div className="container">
          <div className="section-label reveal">Skills</div>
          <h2 className="section-title reveal reveal-delay-1">Technical Arsenal</h2>
          <p className="section-sub reveal reveal-delay-2">Technologies and tools I work with to build robust, scalable applications.</p>
          <div className="skills-grid" style={{marginTop:'3rem'}}>
            <div className="skill-category reveal reveal-delay-1">
              <div className="skill-cat-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>Frontend
              </div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">HTML / CSS</span><span className="skill-pct">90%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="90"></div></div></div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">JavaScript</span><span className="skill-pct">80%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="80"></div></div></div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">React JS</span><span className="skill-pct">75%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="75"></div></div></div>
            </div>
            <div className="skill-category reveal reveal-delay-2">
              <div className="skill-cat-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>Backend
              </div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">Java</span><span className="skill-pct">78%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="78"></div></div></div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">Python</span><span className="skill-pct">80%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="80"></div></div></div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">C</span><span className="skill-pct">70%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="70"></div></div></div>
            </div>
            <div className="skill-category reveal reveal-delay-3">
              <div className="skill-cat-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>Database
              </div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">SQL</span><span className="skill-pct">68%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="68"></div></div></div>
              <div className="skill-item"><div className="skill-info"><span className="skill-name">MongoDB</span><span className="skill-pct">65%</span></div><div className="skill-bar-bg"><div className="skill-bar-fill" data-width="65"></div></div></div>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-divider"></div>

      {/* PROJECTS */}
      <section id="projects">
        <div className="container">
          <div className="section-label reveal">Projects</div>
          <h2 className="section-title reveal reveal-delay-1">Featured Work</h2>
          <p className="section-sub reveal reveal-delay-2">End-to-end projects showcasing full-stack development and AI integration capabilities.</p>
          <div className="projects-grid" style={{marginTop:'3rem'}}>
            <div className="project-card reveal reveal-delay-2">
              <div className="project-banner project-banner-1">
                <div className="project-banner-glow"></div>
                <div className="project-banner-icon">🤖</div>
                <div className="project-overlay">View Project</div>
              </div>
              <div className="project-body">
                <div className="project-name">AI-Powered Book Recommendation System</div>
                <p className="project-desc">An intelligent recommendation engine leveraging Natural Language Processing to understand reader preferences and deliver personalized book suggestions with semantic similarity matching.</p>
                <div className="project-tags"><span className="tag">Python</span><span className="tag">NLP</span><span className="tag">Machine Learning</span><span className="tag">AI</span></div>
              </div>
            </div>
            <div className="project-card reveal reveal-delay-3">
              <div className="project-banner project-banner-2">
                <div className="project-banner-glow" style={{background:'#10b981'}}></div>
                <div className="project-banner-icon">🛒</div>
                <div className="project-overlay">View Project</div>
              </div>
              <div className="project-body">
                <div className="project-name">E-commerce Web Application</div>
                <p className="project-desc">A full-featured e-commerce platform with product catalog, cart management, user authentication, and seamless checkout flow — built with modern web technologies.</p>
                <div className="project-tags"><span className="tag">React JS</span><span className="tag">Node.js</span><span className="tag">MongoDB</span><span className="tag">Full Stack</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-divider"></div>

      {/* INTERNSHIPS */}
      <section id="internships">
        <div className="container">
          <div className="section-label reveal">Experience</div>
          <h2 className="section-title reveal reveal-delay-1">Internships</h2>
          <p className="section-sub reveal reveal-delay-2">Hands-on industry experience across development and data domains.</p>
          <div className="internship-timeline" style={{marginTop:'3rem'}}>
            <div className="internship-item reveal reveal-delay-2">
              <div className="int-dot"></div>
              <div className="internship-card">
                <div className="int-title">Full Stack Python Development</div>
                <div className="int-period">📅 Oct 2024 – Dec 2024</div>
                <p className="int-desc">Developed and deployed end-to-end web applications using Python frameworks, REST APIs, and database integration. Gained hands-on experience with the full software development lifecycle.</p>
              </div>
            </div>
            <div className="internship-item reveal reveal-delay-3">
              <div className="int-dot"></div>
              <div className="internship-card">
                <div className="int-title">Data Analytics</div>
                <div className="int-period">📅 Jul 2025 – Oct 2025</div>
                <p className="int-desc">Analyzed large datasets to extract actionable insights using Python, data visualization tools, and statistical methods. Built dashboards and automated reporting pipelines.</p>
              </div>
            </div>
            <div className="internship-item reveal reveal-delay-4">
              <div className="int-dot"></div>
              <div className="internship-card">
                <div className="int-title">Data Structures &amp; Algorithms — Java</div>
                <div className="int-period">📅 Dec 2025 – Jan 2026</div>
                <p className="int-desc">Deepened expertise in core DSA concepts — trees, graphs, dynamic programming and algorithmic problem solving — implemented and optimized in Java for production-level efficiency.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-divider"></div>

      {/* CERTIFICATIONS */}
      <section id="certifications">
        <div className="container">
          <div className="section-label reveal">Credentials</div>
          <h2 className="section-title reveal reveal-delay-1">Certifications</h2>
          <p className="section-sub reveal reveal-delay-2">Recognized credentials from industry-leading learning platforms.</p>
          <div className="cert-grid" style={{marginTop:'3rem'}}>
            <div className="cert-card reveal reveal-delay-2">
              <div className="cert-badge">🏆</div>
              <div><div className="cert-name">C++ Programming</div><div className="cert-issuer">GeeksforGeeks</div></div>
            </div>
            <div className="cert-card reveal reveal-delay-3">
              <div className="cert-badge">📊</div>
              <div><div className="cert-name">SQL for Data Science</div><div className="cert-issuer">Great Learning</div></div>
            </div>
            <div className="cert-card reveal reveal-delay-4">
              <div className="cert-badge">☕</div>
              <div><div className="cert-name">Java Programming</div><div className="cert-issuer">Udemy — Yassin Marco</div></div>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-divider"></div>

      {/* CONTACT */}
      <section id="contact">
        <div className="container">
          <div className="contact-inner">
            <div className="section-label reveal">Contact</div>
            <h2 className="section-title reveal reveal-delay-1">Let's Connect</h2>
            <p className="section-sub reveal reveal-delay-2">I'm actively looking for internships and full-time opportunities. Whether you have a project idea, a collaboration, or just want to say hello — reach out!</p>
            <div className="contact-cards reveal reveal-delay-3">
              <a href="mailto:rohithkandavalli07@gmail.com" className="contact-card">
                <div className="contact-card-icon">📧</div>
                <div className="contact-card-label">Email</div>
                <div className="contact-card-value">rohithkandavalli07@gmail.com</div>
              </a>
              <a href="tel:+917601099694" className="contact-card">
                <div className="contact-card-icon">📱</div>
                <div className="contact-card-label">Phone</div>
                <div className="contact-card-value">+91 7601099694</div>
              </a>
            </div>
            <div className="reveal reveal-delay-4">
              <a href="mailto:rohithkandavalli07@gmail.com" className="btn btn-primary" style={{margin:'0 auto', display:'inline-flex'}}>
                Send Me a Message ✉️
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>Designed &amp; built by <span>Rohith Satya Kandavalli</span> &nbsp;·&nbsp; Bhimavaram, India &nbsp;·&nbsp; 2024–2026</p>
      </footer>
    </>
  );
}

export default App;