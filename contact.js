// Contact page: phone menu, standard fade-up reveal, message form status.
(()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.body.classList.add('has-motion');
  const io=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.transitionDelay=(i*200)+'ms';e.target.classList.add('is-in');io.unobserve(e.target)})},{threshold:.3});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 }
 const form=document.getElementById('message-form'),status=document.getElementById('message-status');
 form.addEventListener('submit',e=>{
  if(!form.checkValidity())return;
  if(location.protocol==='file:'){e.preventDefault();status.textContent='Sending is not available in this local preview.';return;}
  status.textContent='Sending…';
 });
})();
