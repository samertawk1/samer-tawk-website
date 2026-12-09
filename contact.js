// Contact page: phone menu, and the four topic tiles that switch the black panel.
(()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});

 const paths={
  speaking:['SPEAKING','Book Samer to speak.','Keynotes, workshops and panels for conferences, companies and schools, in English or Arabic.','booking@samertawk.com'],
  coaching:['COACHING','Train with Samer.','Strength, endurance and comeback training, built on two Olympic cycles and a return from injury.','coaching@samertawk.com'],
  media:['MEDIA','Interviews & press.','Interviews, podcasts and features on the comeback, the Olympics and skiing in Lebanon.','contact@samertawk.com'],
  other:['OTHER','Something else.','Partnerships, invitations or a simple hello. Every message is read.','contact@samertawk.com']
 };
 const tiles=[...document.querySelectorAll('.path-tile')],panel=document.getElementById('contact-panel'),form=document.getElementById('panel-form');
 const $=id=>document.getElementById(id);
 function choose(key,animate){
  const d=paths[key]; if(!d) return;
  tiles.forEach(t=>{const on=t.dataset.path===key;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});
  panel.setAttribute('aria-labelledby','tab-'+key);
  $('panel-tag').textContent=d[0];$('panel-title').textContent=d[1];$('panel-line').textContent=d[2];
  $('panel-mail').textContent=d[3];$('panel-mail').href='mailto:'+d[3];
  $('panel-book').hidden=key!=='speaking';form.hidden=key==='speaking';
  form.action='https://formsubmit.co/'+d[3];$('panel-topic').value=d[0];$('panel-subject').value='New '+d[0].toLowerCase()+' message from samertawk.com';
  if(animate){panel.classList.remove('panel-swap');void panel.offsetWidth;panel.classList.add('panel-swap');}
 }
 tiles.forEach((t,i)=>{
  t.addEventListener('click',()=>{
   choose(t.dataset.path,true);
   // slide down to this topic's contact details
   const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
   document.querySelector('.panel-side').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
  });
  t.addEventListener('keydown',e=>{const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!step)return;e.preventDefault();const next=tiles[(i+step+tiles.length)%tiles.length];next.focus();choose(next.dataset.path,true);});
 });
 // contact.html#coaching (Train with Samer) or #media (Media inquiry) opens that topic
 const start=location.hash.slice(1);
 if(paths[start]){choose(start,false);}

 // Send in the background and stay on the page. Messages go through FormSubmit to the topic's inbox.
 const status=$('panel-status'),done=$('panel-done'),send=form.querySelector('[type=submit]');
 function current(){return tiles.find(t=>t.getAttribute('aria-selected')==='true')?.dataset.path||'other';}
 function showForm(){done.hidden=true;done.classList.remove('is-in');form.hidden=current()==='speaking';}
 function showDone(){form.reset();form.hidden=true;done.hidden=false;done.classList.remove('is-in');void done.offsetWidth;done.classList.add('is-in');done.focus({preventScroll:true});}
 $('panel-again').addEventListener('click',()=>{showForm();form.querySelector('input[name=Name]').focus();});
 tiles.forEach(t=>t.addEventListener('click',showForm));
 // Back from the plain (no-script) route: show the thank-you
 if(new URLSearchParams(location.search).get('sent')){showDone();history.replaceState(null,'',location.pathname+location.hash);}

 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  if(location.protocol==='file:'){status.textContent='Sending is not available in a local preview.';return;}
  const inbox=paths[current()][3];
  $('panel-next').value=location.origin+location.pathname+'?sent=1#'+current();
  send.disabled=true;send.textContent='SENDING…';status.textContent='';
  try{
   const r=await fetch('https://formsubmit.co/ajax/'+inbox,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   const j=await r.json().catch(()=>({}));
   if(r.ok&&String(j.success)==='true'){showDone();}
   else{console.warn('FormSubmit:',j.message||r.status);status.innerHTML='Your message could not be sent just now. Please email <a href="mailto:'+inbox+'">'+inbox+'</a>.';}
  }catch(err){
   // Network or browser blocked the background send: fall back to the normal form post
   form.submit();return;
  }finally{send.disabled=false;send.textContent='SEND';}
 });
})();
