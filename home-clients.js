// What clients say: 3D box carousel. Turns every 3 s, pauses while hovered,
// focused or off-screen; arrows and faces jump directly.
(function(){
  var root=document.querySelector('.clients'); if(!root) return;
  var box=root.querySelector('.clients-box');
  var slides=[].slice.call(root.querySelectorAll('.clients-slide'));
  var faces=[].slice.call(root.querySelectorAll('.clients-face'));
  if(slides.length<2) return;
  var DELAY=3000, i=0, timer=null, busy=false, hovered=false, visible=true;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  function go(n,dir){
    n=(n+slides.length)%slides.length; if(n===i||busy) return;
    dir=dir||(n>i?'next':'prev');
    var old=slides[i]; i=n;
    box.classList.remove('go-next','go-prev'); void box.offsetWidth;
    box.classList.add('go-'+dir);
    old.classList.remove('is-active'); old.classList.add('is-leaving');
    slides[i].classList.add('is-active');
    faces.forEach(function(f,k){f.classList.toggle('is-active',k===i);f.setAttribute('aria-current',k===i?'true':'false')});
    busy=!still;
    setTimeout(function(){old.classList.remove('is-leaving');busy=false},still?0:820);
  }
  function play(){stop(); if(!still&&!hovered&&visible) timer=setInterval(function(){go(i+1,'next')},DELAY)}
  function stop(){clearInterval(timer);timer=null}
  function user(fn){return function(){fn();play()}}

  root.querySelector('.clients-next').addEventListener('click',user(function(){go(i+1,'next')}));
  root.querySelector('.clients-prev').addEventListener('click',user(function(){go(i-1,'prev')}));
  faces.forEach(function(f,k){f.addEventListener('click',user(function(){go(k)}))});
  root.addEventListener('mouseenter',function(){hovered=true;stop()});
  root.addEventListener('mouseleave',function(){hovered=false;play()});
  root.addEventListener('focusin',function(){hovered=true;stop()});
  root.addEventListener('focusout',function(){hovered=false;play()});
  // swipe on phones
  var x0=null;
  box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  box.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){go(dx<0?i+1:i-1,dx<0?'next':'prev');play()}},{passive:true});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;visible?play():stop()},{threshold:.3}).observe(root)}
  faces.forEach(function(f,k){f.setAttribute('aria-current',k===0?'true':'false')});
  play();
})();
