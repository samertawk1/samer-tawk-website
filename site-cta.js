// Booking band reveal: adds .is-in once when 30% of the band is on screen.
(function(){
  var band=document.querySelector('.cta-band'); if(!band||!('IntersectionObserver' in window)) return;
  band.classList.add('js-reveal');
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){band.classList.add('is-in');io.disconnect()}},{threshold:.3});
  io.observe(band);
})();
