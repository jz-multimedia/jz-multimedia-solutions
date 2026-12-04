(function(){
  var toggle=document.querySelector('.menu-toggle');
  var nav=document.querySelector('#primary-navigation');
  function closeMenu(){
    if(!toggle||!nav)return;
    nav.classList.remove('mobile-open');
    toggle.setAttribute('aria-expanded','false');
  }
  if(toggle&&nav){
    toggle.addEventListener('click',function(){
      var open=toggle.getAttribute('aria-expanded')!=='true';
      toggle.setAttribute('aria-expanded',String(open));
      nav.classList.toggle('mobile-open',open);
    });
    nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',closeMenu);});
    document.addEventListener('keydown',function(event){if(event.key==='Escape')closeMenu();});
    document.addEventListener('click',function(event){
      if(toggle.getAttribute('aria-expanded')==='true'&&!nav.contains(event.target)&&!toggle.contains(event.target))closeMenu();
    });
    window.addEventListener('resize',function(){if(window.innerWidth>650)closeMenu();});
  }
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
})();