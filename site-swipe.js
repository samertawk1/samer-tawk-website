// Phone swipe rows: slide one card at a time automatically (3 s, reasons 5 s),
// with back/forward arrows; finger swiping still works. Loops at the end.
// Pauses while touched and while the row is off-screen. Phones only.
(function(){
  var phone=window.matchMedia('(max-width:800px)');
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var arrow=function(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(d<0?'M15 4 7 12l8 8':'m9 4 8 8-8 8')+'"/></svg>'};
  document.querySelectorAll('.swipe-row').forEach(function(row){
    var delay=row.classList.contains('reasons-grid')?6000:3000, timer=null, visible=false, touching=false;
    var nav=document.createElement('div'); nav.className='swipe-nav';
    nav.innerHTML='<button class="swipe-prev" type="button" aria-label="Previous">'+arrow(-1)+'</button><button class="swipe-next" type="button" aria-label="Next">'+arrow(1)+'</button>';
    row.insertAdjacentElement('afterend',nav);
    function stepSize(){var c=row.children[0];if(!c)return row.clientWidth;var g=parseFloat(getComputedStyle(row).columnGap)||0;return c.getBoundingClientRect().width+g}
    function go(dir){
      var max=row.scrollWidth-row.clientWidth-2, beh=still?'auto':'smooth';
      if(dir>0&&row.scrollLeft>=max) row.scrollTo({left:0,behavior:beh});
      else if(dir<0&&row.scrollLeft<=2) row.scrollTo({left:max+2,behavior:beh});
      else row.scrollBy({left:dir*stepSize(),behavior:beh});
    }
    function play(){stop(); if(phone.matches&&visible&&!touching&&!document.hidden) timer=setInterval(function(){go(1)},delay)}
    function stop(){clearInterval(timer);timer=null}
    nav.querySelector('.swipe-next').addEventListener('click',function(){go(1);play()});
    nav.querySelector('.swipe-prev').addEventListener('click',function(){go(-1);play()});
    row.addEventListener('touchstart',function(){touching=true;stop()},{passive:true});
    row.addEventListener('touchend',function(){touching=false;play()},{passive:true});
    document.addEventListener('visibilitychange',play);
    if(phone.addEventListener) phone.addEventListener('change',play);
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;play()},{threshold:.5}).observe(row)}
    else{visible=true;play()}
  });
})();
