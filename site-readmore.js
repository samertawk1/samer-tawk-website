// "Read more" on phones: reveals the rest of a collapsed text block.
(function(){
  document.querySelectorAll('.read-more').forEach(function(b){
    var t=document.getElementById(b.getAttribute('aria-controls')); if(!t) return;
    t.classList.add('is-collapsible');
    b.addEventListener('click',function(){
      var open=t.classList.toggle('is-open');
      b.setAttribute('aria-expanded',open?'true':'false');
      b.textContent=open?'READ LESS':'READ MORE';
      if(!open) t.scrollIntoView({block:'nearest',behavior:'smooth'});
    });
  });
})();
