// Touch screens: turn buttons blue while a finger is on them (.is-pressed),
// and let iOS apply :active. Works on every page.
(function(){
  var SEL='header .book,.opening .hero-book,.coaching-cta,.speaking-link,.clients-prev,.clients-next,.cta-button,.watch-mtv,.press-inquiry,.closing-actions a,.send-enquiry,.dark-button,.service-button';
  var cur=null;
  function clear(){if(cur){cur.classList.remove('is-pressed');cur=null}}
  document.addEventListener('touchstart',function(e){clear();var b=e.target.closest&&e.target.closest(SEL);if(b){cur=b;b.classList.add('is-pressed')}},{passive:true});
  ['touchend','touchcancel','scroll'].forEach(function(t){document.addEventListener(t,function(){setTimeout(clear,120)},{passive:true,capture:true})});
})();
