// Sends a site form to Web3Forms in the background (free plan, 250 messages a month).
// Each inbox has its own access key. Keys are public by design (they only say where to deliver),
// so they can sit in the page. Get one at https://web3forms.com by entering the inbox address.
window.SiteForms={
 keys:{
  'booking@samertawk.com':'',
  'coaching@samertawk.com':'',
  'contact@samertawk.com':''
 },
 // Collect the form's fields; repeated names (checkboxes) are joined with commas.
 data(form){const out={};new FormData(form).forEach((v,k)=>{out[k]=k in out?out[k]+', '+v:v;});return out;},
 async send(form,inbox){
  const key=this.keys[inbox];
  if(!key) return {ok:false,why:'no access key for '+inbox};
  const body=this.data(form);body.access_key=key;delete body.redirect;
  try{
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
   const j=await r.json().catch(()=>({}));
   return {ok:r.ok&&j.success===true,why:j.message||('HTTP '+r.status)};
  }catch(e){return {ok:false,why:String(e)};}
 }
};
