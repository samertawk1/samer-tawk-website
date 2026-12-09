(()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 const form=document.getElementById('enquiry-form');
 const interest=new URLSearchParams(location.search).get('interest');
 const choice=interest==='speaking'?'Customized keynote':null;
 if(choice){[...form.querySelectorAll('[name="Interest"]')].find(input=>input.value===choice)?.setAttribute('checked','');}
 const status=document.getElementById('form-status'),send=form.querySelector('.send-enquiry'),done=document.getElementById('booking-done'),inbox='booking@samertawk.com';
 document.getElementById('enquiry-key').value=SiteForms.keys[inbox]||'';
 function showDone(){form.reset();form.hidden=true;done.hidden=false;done.classList.add('is-in');document.getElementById('booking-form').scrollIntoView({block:'start'});done.focus({preventScroll:true});}
 // Back from the plain (no-script) route: show the thank-you
 if(new URLSearchParams(location.search).get('sent')){showDone();history.replaceState(null,'',location.pathname+location.hash);}
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  if(location.protocol==='file:'){status.textContent='Online submission is not available in this local file preview. Please use the email link below to contact Samer.';return;}
  const first=form.elements.namedItem('First Name').value.trim(),last=form.elements.namedItem('Last Name').value.trim();
  form.elements.namedItem('subject').value=`Book Samer — ${first} ${last}`;
  document.getElementById('enquiry-next').value=location.origin+location.pathname+'?sent=1#booking-form';
  send.disabled=true;send.textContent='Sending…';status.textContent='';
  const res=await SiteForms.send(form,inbox);
  send.disabled=false;send.textContent='Send';
  if(res.ok){showDone();return;}
  console.warn('Enquiry not sent:',res.why);
  status.innerHTML='Your enquiry could not be sent just now. Please email <a href="mailto:'+inbox+'">'+inbox+'</a>.';
 });
})();
