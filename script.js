/* =============== Coffee Bliss — Power Script ===============
   Vanilla JS • Progressive Enhancements • By You 🚀
   كل ميزة تتحقق من وجود عناصرها قبل التفعيل.
=============================================================*/

// ===== أدوات مساعدة عامة =====
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

// Toast بسيط
const toast = (msg, timeout=2000) => {
  let box = $('#toastBox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toastBox';
    Object.assign(box.style, {
      position:'fixed', insetInlineEnd:'16px', bottom:'16px', zIndex:9999
    });
    document.body.appendChild(box);
  }
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    background:'#222', color:'#fff', padding:'10px 14px', marginTop:'10px',
    borderRadius:'12px', border:'1px solid #333', boxShadow:'0 8px 30px rgba(0,0,0,.25)',
    fontFamily:'inherit'
  });
  box.appendChild(t);
  setTimeout(()=> t.remove(), timeout);
};

// ===== سنة الحقوق =====
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== قائمة الجوال (موجودة أصلاً) =====
const hamburger = $('#hamburger');
const navLinks  = $('#navLinks');
on(hamburger,'click', ()=> navLinks?.classList.toggle('open'));

// ===== شريط التنقل: تصغير عند التمرير وتمييز الرابط النشط =====
const header = $('.header');
let lastY = 0;
const setActiveLink = () => {
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === path);
  });
};
setActiveLink();

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (!header) return;
  header.style.transition = 'transform .2s ease, background .2s ease';
  header.classList.toggle('scrolled', y > 10);
  // اختياري: إخفاء بسيط أثناء تمرير لأسفل
  if (y > 120) header.style.transform = (y > lastY) ? 'translateY(-8px)' : 'translateY(0)';
  lastY = y;
});

// ===== زر العودة للأعلى =====
(() => {
  const btn = document.createElement('button');
  btn.id = 'backTop';
  btn.setAttribute('aria-label','رجوع للأعلى');
  btn.textContent = '↑';
  Object.assign(btn.style, {
    position:'fixed', insetInlineEnd:'16px', bottom:'16px', width:'40px', height:'40px',
    borderRadius:'12px', border:'1px solid #333', background:'#0f0f0f', color:'#fff',
    display:'none', cursor:'pointer', boxShadow:'0 8px 30px rgba(0,0,0,.25)', zIndex:9998
  });
  document.body.appendChild(btn);
  on(btn,'click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
  window.addEventListener('scroll', ()=> btn.style.display = window.scrollY > 350 ? 'grid' : 'none');
})();

// ===== الوضع الداكن/الفاتح مع حفظ التفضيل =====
(() => {
  // زر اختياري: <button id="themeToggle">🌓</button> في الهيدر
  const root = document.documentElement;
  const key  = 'cb-theme';
  const saved = localStorage.getItem(key);
  if (saved) root.dataset.theme = saved; // data-theme="light" أو "dark"

  const toggleBtn = $('#themeToggle');
  const apply = (mode) => {
    root.dataset.theme = mode; localStorage.setItem(key, mode);
    toast(mode === 'light' ? 'تم تفعيل الوضع الفاتح' : 'تم تفعيل الوضع الداكن');
  };
  on(toggleBtn,'click', ()=> {
    const mode = root.dataset.theme === 'light' ? 'dark' : 'light';
    apply(mode);
  });
})();

// ===== Reveal Animations عند ظهور العناصر =====
(() => {
  // أضف class="reveal" لأي عنصر تحب يتحرك عند الظهور
  const items = $$('.reveal');
  if (!items.length || !('IntersectionObserver' in window)) return;

  items.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const io = new IntersectionObserver((entries,obs)=>{
    entries.forEach(e=>{
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  },{threshold:.12});
  items.forEach(el=> io.observe(el));
})();

// ===== تحسين الصور: lazy + no-referrer =====
$$('img').forEach(img => {
  if (!img.hasAttribute('loading')) img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
});

// ===== سلايدر الشهادات (موجود أساساً) =====
(() => {
  const slider = $('#slider');
  const dots   = $$('.dot');
  if (!slider || !dots.length) return;
  dots.forEach(dot => on(dot,'click', ()=>{
    const i = Number(dot.dataset.index);
    slider.querySelectorAll('.slide').forEach((s, idx) => s.classList.toggle('active', idx===i));
    dots.forEach(d=>d.classList.remove('active'));
    dot.classList.add('active');
  }));
})();

// ===== Lightbox للمعرض (موجود أساساً) =====
(() => {
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxClose = $('#lightboxClose');
  const galleryItems = $$('.gallery-item');
  if (!lightbox || !lightboxImg || !lightboxClose || !galleryItems.length) return;

  galleryItems.forEach(img => on(img,'click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden','false');
  }));
  on(lightboxClose,'click', () => {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden','true');
  });
  on(lightbox,'click', (e) => { if (e.target === lightbox) lightboxClose.click(); });
})();
