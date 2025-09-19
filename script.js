// Language pack
const i18n = {
  en:{
    "hero.title":"HI, IT’S MY PORTFOLIO",
    "hero.sub":"Explore my world of web design and development with clean motion and bold aesthetics.",
    "hero.cta":"View portfolio",
    "hero.about":"About me",
    "about.hi":"Hi! I’m Sabina — web designer & developer.",
    "about.p1":"I build custom websites from scratch: clean design, smooth animations, and powerful functionality tailored to your vision.",
    "about.p2":"Every project is unique and should reflect your style. I craft clear structure, fast performance, and delightful motion.",
    "about.p3":"I speak Russian, English, Polish, Romanian, Portuguese, and Ukrainian, enabling truly multilingual experiences.",
    "about.p4":"With several years in design, I now expand my portfolio by building sites end‑to‑end with HTML, CSS, and JavaScript.",
    "contact.title":"CONTACT ME",
    "contact.note":"Your message will be sent to: taritasabina2@gmail.com",
    "contact.first":"First name",
    "contact.last":"Last name",
    "contact.email":"Email",
    "contact.subject":"Project subject",
    "contact.message":"What do you want to build?",
    "contact.send":"Send message",
    "contact.mail":"Open email"
  },
  ru:{
    "hero.title":"ПРИВЕТ, ЭТО МОЁ ПОРТФОЛИО",
    "hero.sub":"Исследуй мой мир веб‑дизайна и разработки: чистая анимация, смелая эстетика и внимание к деталям.",
    "hero.cta":"Смотреть портфолио",
    "hero.about":"Обо мне",
    "about.hi":"Привет! Я Сабина — веб‑дизайнер и разработчик.",
    "about.p1":"Создаю сайты с нуля: чистый дизайн, плавные анимации и мощный функционал под твою задачу.",
    "about.p2":"Каждый проект уникален и отражает стиль клиента. Делаю чёткую структуру, быструю скорость и приятные микро‑эффекты.",
    "about.p3":"Говорю на русском, английском, польском, румынском, португальском и украинском — делаю мультиязычные сайты.",
    "about.p4":"С несколькими годами опыта в дизайне сейчас расширяю портфолио, создавая проекты на HTML, CSS и JavaScript.",
    "contact.title":"НАПИШИ МНЕ",
    "contact.note":"Твоё сообщение придёт на: taritasabina2@gmail.com",
    "contact.first":"Имя",
    "contact.last":"Фамилия",
    "contact.email":"Email",
    "contact.subject":"Тема проекта",
    "contact.message":"Что хочешь сделать?",
    "contact.send":"Отправить",
    "contact.mail":"Открыть Email"
  }
};

// Language toggle
const langBtns = document.querySelectorAll('.lang-toggle button');
let currentLang = 'en';
const applyLang = (lang) => {
  currentLang = lang;
  langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang===lang));
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.getAttribute('data-i18n');
    node.textContent = i18n[lang][key] || node.textContent;
  });
  document.documentElement.lang = lang;
};
langBtns.forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

// Smooth nav
document.querySelectorAll('[data-nav], [data-scroll]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const target = el.getAttribute('href') || el.getAttribute('data-scroll');
    const node = document.querySelector(target);
    if(node) node.scrollIntoView({ behavior:'smooth', block:'start' });
  });
});

// First-screen to portfolio slide
const viewBtn = document.getElementById('viewPortfolio');
const stack = document.getElementById('stack');
viewBtn.addEventListener('click', () => {
  stack.classList.add('shift'); // slide stack up
  document.getElementById('portfolio').scrollIntoView({behavior:'smooth'});
});

// Appear on view
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
    }
  });
}, {threshold:.12});

document.querySelectorAll('section .tile').forEach(t=>{
  t.style.opacity=0; t.style.transform='translateY(18px)';
  observer.observe(t);
  t.addEventListener('mouseenter', ()=> cursor.classList.add('big'));
  t.addEventListener('mouseleave', ()=> cursor.classList.remove('big'));
});
document.addEventListener('scroll', ()=>{
  document.querySelectorAll('section .tile').forEach(t=>{
    const rect=t.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80){
      t.style.opacity=1; t.style.transform='translateY(0)';
    }
  });
});

// Glitter canvas
const glitter = document.getElementById('glitter');
const ctx = glitter.getContext('2d');
let W, H, particles;
const resize = () => {
  W = glitter.width = window.innerWidth;
  H = glitter.height = window.innerHeight;
  particles = Array.from({length: Math.min(160, Math.floor(W*H/18000))}, () => ({
    x: Math.random()*W,
    y: Math.random()*H,
    r: Math.random()*1.3 + 0.4,
    a: Math.random()*Math.PI*2,
    s: Math.random()*0.4 + 0.1,
    tw: Math.random()*0.8 + 0.4
  }));
};
window.addEventListener('resize', resize); resize();

function draw(){
  ctx.clearRect(0,0,W,H);
  for(const p of particles){
    p.a += 0.003 + p.s*0.002;
    p.x += Math.cos(p.a)*p.s;
    p.y += Math.sin(p.a)*p.s*0.6;
    if(p.x< -10) p.x=W+10; if(p.x>W+10) p.x=-10;
    if(p.y< -10) p.y=H+10; if(p.y>H+10) p.y=-10;
    const tw = (Math.sin(performance.now()*0.002*p.tw + p.a)+1)/2;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r*(0.6+tw*0.9), 0, Math.PI*2);
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*6);
    g.addColorStop(0, `rgba(140, 200, 255, ${0.85*(0.5+tw*0.5)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();

// Custom cursor main dot
const cursor = document.getElementById('cursor');
let cx = window.innerWidth/2, cy = window.innerHeight/2, tx = cx, ty = cy;
document.addEventListener('mousemove', (e)=>{
  tx = e.clientX; ty = e.clientY;
  cursor.style.left = tx+'px'; cursor.style.top = ty+'px';
});

// Cursor trailing particles
const tail = document.getElementById('cursorTail');
const tctx = tail.getContext('2d');
const resizeTail = () => {
  tail.width = window.innerWidth; tail.height = window.innerHeight;
};
resizeTail(); window.addEventListener('resize', resizeTail);
const sparks = [];
document.addEventListener('mousemove', (e)=>{
  for(let i=0;i<2;i++){
    sparks.push({
      x: e.clientX, y: e.clientY,
      vx: (Math.random()-0.5)*0.8,
      vy: (Math.random()-0.5)*0.8,
      life: 28 + Math.random()*14,
      r: 1 + Math.random()*1.4
    });
  }
});
function drawTail(){
  tctx.clearRect(0,0,tail.width, tail.height);
  for(let i=sparks.length-1;i>=0;i--){
    const s = sparks[i];
    s.x += s.vx; s.y += s.vy; s.life -= 1;
    const o = Math.max(0, s.life/40);
    tctx.beginPath();
    tctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    tctx.fillStyle = `rgba(120,190,255, ${o*0.5})`;
    tctx.fill();
    if(s.life<=0) sparks.splice(i,1);
  }
  requestAnimationFrame(drawTail);
}
drawTail();

// Hover effects for interactive elements
document.querySelectorAll('button, a').forEach(el=>{
  el.addEventListener('mouseenter', ()=> cursor.classList.add('big'));
  el.addEventListener('mouseleave', ()=> cursor.classList.remove('big'));
});

// Contact form via Formspree (replace YOUR_FORMSPREE_ID)
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  status.textContent = currentLang==='ru' ? 'Отправляю…' : 'Sending…';
  try{
    const res = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
      method:'POST',
      headers:{ 'Accept':'application/json' },
      body: new FormData(form)
    });
    if(res.ok){
      status.textContent = currentLang==='ru' ? 'Спасибо! Я свяжусь с тобой в ближайшее время.' : 'Thanks! I will get back to you shortly.';
      form.reset();
    }else{
      status.textContent = currentLang==='ru' ? 'Не удалось отправить. Попробуй «Открыть Email» ниже.' : 'Could not send. Please try “Open email” below.';
    }
  }catch(err){
    status.textContent = currentLang==='ru' ? 'Ошибка сети. Используй «Открыть Email».' : 'Network error. Use “Open email”.';
  }
});

// Mailto fallback
const mailto = document.getElementById('mailto');
mailto.addEventListener('click', (e)=>{
  const first = document.getElementById('first').value || '';
  const last = document.getElementById('last').value || '';
  const subject = document.getElementById('subject').value || 'New website from scratch';
  const message = document.getElementById('message').value || '';
  const body = encodeURIComponent(`Name: ${first} ${last}\nEmail: ${document.getElementById('email').value}\n\n${message}`);
  mailto.href = `mailto:taritasabina2@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
});

// Initialize language from browser
const prefersRU = (navigator.language || '').toLowerCase().startsWith('ru');
applyLang(prefersRU ? 'ru' : 'en');
