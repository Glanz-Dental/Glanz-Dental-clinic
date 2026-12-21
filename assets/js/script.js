(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const form = $('#booking-form');
  const date = $('#date');
  const time = $('#time');
  const phone = $('#phone');
  const nav = $('#navigation');
  const menu = $('.menu');
  const reviewsToggle = $('#reviews-toggle');
  let lang = 'ar';
  let expanded = false;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const strings = {
    ar: {
      pageTitle: 'GLANZ Dental Clinic | عيادة أسنان في مصر الجديدة',
      menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة',
      more: 'عرض المزيد', less: 'عرض أقل',
      phone: 'من فضلك اكتب رقم هاتف صحيح.',
      name: 'من فضلك اكتب الاسم بالكامل.',
      friday: 'العيادة مغلقة يوم الجمعة. اختار يوم من السبت للخميس.',
      past: 'اختار تاريخ اليوم أو تاريخ بعده.',
      time: 'اختار وقت بين الساعة 2 ظهرًا و10 مساءً.',
      heading: 'طلب حجز موعد - GLANZ Dental Clinic',
      labels: ['الاسم بالكامل','رقم الهاتف','الدكتور','اليوم المفضل','الوقت المفضل','المشكلة'],
      noProblem: 'لم يتم التحديد'
    },
    en: {
      pageTitle: 'GLANZ Dental Clinic | Dental Clinic in Heliopolis',
      menuOpen: 'Open menu', menuClose: 'Close menu',
      more: 'Show more', less: 'Show less',
      phone: 'Please enter a valid phone number.',
      name: 'Please enter your full name.',
      friday: 'The clinic is closed on Fridays. Please choose Saturday through Thursday.',
      past: 'Please choose today or a future date.',
      time: 'Please choose a time between 2 PM and 10 PM.',
      heading: 'Appointment request - GLANZ Dental Clinic',
      labels: ['Full name','Phone number','Doctor','Preferred day','Preferred time','Concern'],
      noProblem: 'Not specified'
    }
  };
  const today = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Cairo', year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(new Date());
    const value = (type) => parts.find(x => x.type === type).value;
    return [value('year'),value('month'),value('day')].join('-');
  };
  const setMenu = (open) => {
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',strings[lang][open?'menuClose':'menuOpen']);
  };
  const setLanguage = (next) => {
    lang = next === 'en' ? 'en' : 'ar';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = strings[lang].pageTitle;
    $$('[data-ar][data-en]').forEach(el => { el.textContent = el.dataset[lang]; });
    $$('[data-alt-ar]').forEach(el => { el.alt = el.dataset[lang === 'ar' ? 'altAr' : 'altEn']; });
    $$('[data-label-ar]').forEach(el => {el.setAttribute('aria-label',el.dataset[lang === 'ar' ? 'labelAr' : 'labelEn']);});
    $$('[data-lang]').forEach(el => el.setAttribute('aria-pressed',String(el.dataset.lang === lang)));
    reviewsToggle.textContent = strings[lang][expanded?'less':'more'];
    setMenu(false);
    [date,time,phone,$('#name')].forEach(el => el.setCustomValidity(''));
    try { localStorage.setItem('glanz-language',lang); } catch(_){}
  };
  let saved = 'ar';
  try { saved = localStorage.getItem('glanz-language') || 'ar'; } catch(_){}
  setLanguage(saved);
  date.min = today();
  $$('[data-lang]').forEach(button => button.addEventListener('click',() => setLanguage(button.dataset.lang)));
  menu.addEventListener('click',() => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click',e => { if(e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown',e => { if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true'){setMenu(false);menu.focus();}});
  document.addEventListener('click',e => { if(menu.getAttribute('aria-expanded') === 'true' && !nav.contains(e.target) && !menu.contains(e.target)) setMenu(false); });
  $$('[data-doctor]').forEach(link => link.addEventListener('click',() => { $('#doctor').value = link.dataset.doctor; }));
  reviewsToggle.addEventListener('click',() => {
    expanded = !expanded;
    $$('.review-extra').forEach(el => el.hidden = !expanded);
    reviewsToggle.setAttribute('aria-expanded',String(expanded));
    reviewsToggle.textContent = strings[lang][expanded?'less':'more'];
  });
  $$('.faq-toggle').forEach(btn => btn.addEventListener('click',() => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    $$('.faq-toggle').forEach(other => {
      const show = other === btn && open;
      other.setAttribute('aria-expanded',String(show));
      other.querySelector('.faq-symbol').textContent = show ? '−' : '+';
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      panel.classList.toggle('open',show);
      panel.inert = !show;
    });
  }));
  function convertDigits(s){return s.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0));}
  function validation(){
    const tr=strings[lang];
    const name=$('#name');
    name.setCustomValidity(name.value && !name.value.trim() ? tr.name : '');
    const digits=convertDigits(phone.value).replace(/[\s()+.-]/g,'');
    phone.setCustomValidity(phone.value && !/^\d{10,15}$/.test(digits) ? tr.phone : '');
    const day=date.value ? new Date(date.value+'T12:00:00').getDay() : -1;
    date.min=today();
    date.setCustomValidity(date.value && date.value<date.min ? tr.past : day===5 ? tr.friday : '');
    time.setCustomValidity(time.value && (time.value<'14:00'||time.value>'22:00') ? tr.time : '');
  }
  form.addEventListener('input',validation);
  form.addEventListener('change',validation);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    validation();
    if(!form.reportValidity())return;
    const tr=strings[lang];
    const doctor=$('#doctor').selectedOptions[0].textContent;
    const vals=[$('#name').value.trim(),convertDigits(phone.value.trim()),doctor,date.value,time.value,$('#problem').value.trim()||tr.noProblem];
    const message=[tr.heading,...tr.labels.map((label,i)=>label+': '+vals[i])].join('\n');
    window.location.assign('https://wa.me/201553774852?text='+encodeURIComponent(message));
  });
  if(!reduced() && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}});
    },{threshold:0.13});
    $$('.doctor-grid,.section-heading,.case-grid,.trust-grid,.booking-grid,.faq-grid,.contact-grid').forEach(el=>observer.observe(el));
  }
})();
