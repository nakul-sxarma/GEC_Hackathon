/* Main interactive script for GEC Innovate 2025 */
(function(){
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const page = document.body.getAttribute('data-page');

  /* Utility: trap focus for modals (minimal) */
  function trapFocus(modal){
    const focusable = modal.querySelectorAll('button, [href], input, select, textarea');
    const first = focusable[0];
    const last = focusable[focusable.length-1];
    function handler(e){
      if(e.key==='Tab'){
        if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
        else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
      } else if(e.key==='Escape'){ closeModal(); }
    }
    modal.addEventListener('keydown', handler);
  }

  /* Year */
  const yearEl = $('#year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* Navigation toggle */
  const navToggle = $('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', ()=>{
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.addEventListener('click', e=>{ if(e.target.tagName==='A') navLinks.classList.remove('open'); });
  }

  /* Floating query modal (shared) */
  const fab = $('#fab-query');
  const modal = $('#query-modal');
  const queryForms = $$('#query-form, #query-form-page');
  function openModal(){ if(!modal) return; modal.classList.add('active'); modal.setAttribute('aria-hidden','false'); const field=modal.querySelector('input,textarea,select'); if(field) field.focus(); trapFocus(modal); }
  function closeModal(){ if(!modal) return; modal.classList.remove('active'); modal.setAttribute('aria-hidden','true'); }
  if(fab && modal){ fab.addEventListener('click', openModal); }
  if(modal){
    modal.addEventListener('click', e=>{ if(e.target===modal) closeModal(); });
    modal.querySelectorAll('[data-close]').forEach(btn=> btn.addEventListener('click', closeModal));
  }

  /* Persist and simulate query submission */
  queryForms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      data.id = Date.now();
      const key = 'gec_queries';
      const prev = JSON.parse(localStorage.getItem(key) || '[]');
      prev.push(data);
      localStorage.setItem(key, JSON.stringify(prev));
      const statusEl = form.querySelector('[id^=query-status]');
      if(statusEl){ statusEl.textContent = 'Submitted! We\'ll reply via email.'; }
      form.reset();
      setTimeout(()=>{ if(modal && modal.classList.contains('active')) closeModal(); }, 800);
    });
  });

  /* Hero canvas animation (lightweight particle swirl) */
  const canvas = $('#hero-anim');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let w, h, particles; const COUNT = 42;
    function resize(){ w = canvas.width = window.innerWidth; h = canvas.height = canvas.parentElement.offsetHeight; init(); }
    function init(){ particles = Array.from({length:COUNT}, (_,i)=>({ a: Math.random()*Math.PI*2, r: 40+Math.random()*Math.min(w,h)/3, speed: .0008 + Math.random()*0.0015, size: 1+Math.random()*2 })); }
    function frame(t){ ctx.clearRect(0,0,w,h); ctx.save(); ctx.translate(w/2,h/2); particles.forEach(p=>{ p.a += p.speed * 16; const x = Math.cos(p.a)*p.r; const y = Math.sin(p.a)*p.r * .6; ctx.beginPath(); ctx.fillStyle = `hsla(${(p.a*50)%360},70%,70%,0.35)`; ctx.arc(x,y,p.size,0,Math.PI*2); ctx.fill(); }); ctx.restore(); requestAnimationFrame(frame); }
    window.addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
  }

  /* Simple number stat simulation (gamification baseline) */
  if(page==='home'){
    const pc = $('#participant-count');
    const sc = $('#submission-count');
    const td = $('#trending-domain');
    const domains = ['AI/ML','Web Dev','Blockchain','IoT','Cybersecurity','Sustainability'];
    let base = 120 + Math.floor(Math.random()*40);
    let reg = 60 + Math.floor(Math.random()*30);
    function tick(){
      base += Math.random()<.6 ? 1 : 0;
      reg += Math.random()<.5 ? 1 : 0;
      if(pc) pc.textContent = base;
      if(sc) sc.textContent = reg;
      if(td && Math.random()<.25) td.textContent = domains[Math.floor(Math.random()*domains.length)];
    }
    tick(); setInterval(tick, 4000);
  }

  /* Carousel logic */
  function initCarousel(root){
    if(!root) return;
    const track = root.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const prev = root.querySelector('.carousel-btn.prev');
    const next = root.querySelector('.carousel-btn.next');
    const dotsWrap = root.querySelector('.carousel-dots');
    slides.forEach((_,i)=>{
      const b = document.createElement('button');
      b.setAttribute('aria-label','Go to slide '+(i+1));
      b.setAttribute('role','tab');
      if(i===0) b.setAttribute('aria-selected','true');
      dotsWrap.appendChild(b);
    });
    let index = 0; let busy=false;
    function update(){
      const width = slides[0].getBoundingClientRect().width;
      track.scrollTo({ left: index * (width + 16), behavior:'smooth' });
      dotsWrap.querySelectorAll('button').forEach((b,i)=> b.setAttribute('aria-selected', i===index ? 'true':'false'));
    }
    function go(dir){ if(busy) return; index = (index + dir + slides.length) % slides.length; update(); }
    prev && prev.addEventListener('click', ()=> go(-1));
    next && next.addEventListener('click', ()=> go(1));
    dotsWrap.addEventListener('click', e=>{ if(e.target.tagName==='BUTTON'){ index = [...dotsWrap.children].indexOf(e.target); update(); }});
    let auto = setInterval(()=> go(1), 6500);
    root.addEventListener('pointerenter', ()=> clearInterval(auto));
    root.addEventListener('pointerleave', ()=> auto = setInterval(()=> go(1), 6500));
    window.addEventListener('resize', update);
  }
  $$('.carousel').forEach(initCarousel);

  /* Participation Wizard */
  if(page==='participate'){
    const steps = $$('.step');
    const progress = $('#progress-bar');
    let current = 1; const total = steps.length;
    function show(step){ steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step)===step)); current = step; if(progress) progress.style.width = ((step-1)/(total-1))*100 + '%'; }
    show(1);

    // Step 1 -> 2
    const radios = $$('input[name=ptype]');
    const toStep2 = $('#to-step-2');
    let selection = null;
    radios.forEach(r=> r.addEventListener('change', ()=> { selection = r.value; toStep2.disabled = false; }));
    toStep2 && toStep2.addEventListener('click', ()=> { computeFees(); show(2); });

    // Step 2 logic
    const feeSelected = $('#fee-selected');
    const feeAmount = $('#fee-amount');
    const utrInput = $('#utr-input');
    const toStep3 = $('#to-step-3');
    const copyUPI = $('#copy-upi');
    const upiIdEl = $('#upi-id');
    const feeMap = { hackathon: 499, promptothon: 299, both: 699 };
    function computeFees(){ if(!selection) return; if(feeSelected) feeSelected.textContent = selection; if(feeAmount) feeAmount.textContent = '₹'+ feeMap[selection]; }
    if(utrInput){ utrInput.addEventListener('input', ()=> { toStep3.disabled = utrInput.value.trim().length < 5; }); }
    if(copyUPI){ copyUPI.addEventListener('click',()=>{ navigator.clipboard.writeText(upiIdEl.textContent).then(()=>{ copyUPI.textContent='Copied!'; setTimeout(()=> copyUPI.textContent='Copy', 1200); }); }); }
    toStep3 && toStep3.addEventListener('click', ()=> { $('#utr-final').value = utrInput.value.trim(); show(3); });

    // Step 3 form
    const regForm = $('#reg-form');
    regForm && regForm.addEventListener('submit', e=>{
      e.preventDefault();
      if(!regForm.reportValidity()) return;
      const data = Object.fromEntries(new FormData(regForm).entries());
      data.selection = selection; data.timestamp = new Date().toISOString();
      const storeKey='gec_regs';
      const prev = JSON.parse(localStorage.getItem(storeKey) || '[]');
      prev.push(data); localStorage.setItem(storeKey, JSON.stringify(prev));
      buildTicket(data); show(4); progress.style.width='100%';
    });

    // File upload UI
    const uploadLabel = document.querySelector('.upload');
    const fileInput = $('#project-file');
    const uploadText = $('#upload-text');
    if(uploadLabel && fileInput){
      uploadLabel.addEventListener('click', ()=> fileInput.click());
      fileInput.addEventListener('change', ()=> { if(fileInput.files[0]) uploadText.textContent = fileInput.files[0].name; });
      ;['dragenter','dragover'].forEach(ev=> uploadLabel.addEventListener(ev, e=>{ e.preventDefault(); e.stopPropagation(); uploadLabel.style.borderColor='var(--accent)'; }));
      ;['dragleave','drop'].forEach(ev=> uploadLabel.addEventListener(ev, e=>{ e.preventDefault(); e.stopPropagation(); uploadLabel.style.borderColor='var(--border)'; if(ev==='drop'){ const f = e.dataTransfer.files[0]; if(f) { fileInput.files = e.dataTransfer.files; uploadText.textContent=f.name; } } }));
    }

    // Back buttons
    $$('[data-prev]').forEach(btn => btn.addEventListener('click', ()=> { if(current>1) show(current-1); }));

    // Ticket builder + download
    function buildTicket(data){
      const body = $('#ticket-body');
      const type = $('#ticket-type');
      if(body){ body.textContent = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nDomain: ${data.domain}\nType: ${data.selection}\nUTR: ${data.utr}\nTime: ${new Date(data.timestamp).toLocaleString()}`; }
      if(type){ type.textContent = data.selection; }
      const dl = $('#download-ticket');
      if(dl){ dl.onclick = () => downloadTicket(data); }
    }
    function downloadTicket(data){
      const content = `GEC Innovate 2025 Ticket\n==========================\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nDomain: ${data.domain}\nType: ${data.selection}\nUTR: ${data.utr}\nTimestamp: ${new Date(data.timestamp).toLocaleString()}\n\nPlease present this upon check-in.`;
      const blob = new Blob([content], {type:'text/plain'});
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'GEC_Innovate_Ticket.txt'; a.click(); setTimeout(()=> URL.revokeObjectURL(a.href), 1500);
    }
  }

  /* Scroll reveal (basic) */
  const observer = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('reveal'); observer.unobserve(en.target); } });
  }, { threshold: .18 }) : null;
  if(observer){ $$('.feature-card, .why-card, .timeline-step, .mentor, .domain-card').forEach(el=>{ el.style.opacity=.001; el.style.transform='translateY(12px)'; observer.observe(el); }); }
  const style = document.createElement('style'); style.textContent = `.reveal{opacity:1!important;transform:translateY(0)!important;transition:.8s cubic-bezier(.16,.84,.44,1);}`; document.head.appendChild(style);

})();

