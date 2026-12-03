// Touch screens: turn buttons blue on tap (.is-pressed) and keep the blue long enough to be seen,
// and let iOS apply :active. Works on every page.
(function(){
  var SEL='header .book,.opening .hero-book,.coaching-cta,.speaking-link,.clients-prev,.clients-next,.cta-button,.watch-mtv,.press-inquiry,.closing-actions a,.send-enquiry,.dark-button,.service-button,#nav a,.menu,.opening .watch,.opening .continue-link,.tedx-cover,.podcast-copy a,.booking-direct a,.footer-column a,.footer-socials a,a.featured-video,a.tv-podcast-video,.read-more,.swipe-prev,.swipe-next';
  var cur=null;
  function clear(){if(cur){cur.classList.remove('is-pressed');cur=null}}
  document.addEventListener('touchstart',function(e){clear();var b=e.target.closest&&e.target.closest(SEL);if(b){cur=b;b.classList.add('is-pressed')}},{passive:true});
  ['touchend','touchcancel'].forEach(function(t){document.addEventListener(t,function(){setTimeout(clear,450)},{passive:true,capture:true})});
})();
