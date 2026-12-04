(function(){
  'use strict';
  var sidebar=document.getElementById('sidebar');
  var menu=document.getElementById('menuToggle');
  var toast=document.getElementById('toast');
  var toastTimer;
  function notify(message){
    if(!toast)return;
    toast.textContent=message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer=window.setTimeout(function(){toast.classList.remove('show');},3600);
  }
  function openView(name){
    document.querySelectorAll('.view').forEach(function(view){view.classList.toggle('active',view.id==='view-'+name);});
    document.querySelectorAll('[data-view]').forEach(function(link){link.classList.toggle('active',link.dataset.view===name);});
    var active=document.querySelector('[data-view="'+name+'"]');
    var label=active?active.textContent.trim():({overview:'Overview',animation:'Animation Studio',video:'AI Video Studio',voice:'Voice Studio',explainer:'Explainer Studio'}[name]||'Overview');
    document.getElementById('crumbCurrent').textContent=label;
    if(sidebar)sidebar.classList.remove('open');
    if(menu)menu.setAttribute('aria-expanded','false');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.querySelectorAll('[data-view]').forEach(function(link){
    link.addEventListener('click',function(event){event.preventDefault();openView(link.dataset.view);});
  });
  document.querySelectorAll('[data-open]').forEach(function(button){
    button.addEventListener('click',function(){openView(button.dataset.open);});
  });
  document.querySelectorAll('.choice').forEach(function(choice){
    choice.addEventListener('click',function(){
      var group=choice.parentElement;
      group.querySelectorAll('.choice').forEach(function(item){item.classList.remove('selected');});
      choice.classList.add('selected');
    });
  });
  document.querySelectorAll('.demo-action').forEach(function(button){
    button.addEventListener('click',function(){
      notify('This is a workspace preview. AI generation and saving will be connected in the next development phase.');
    });
  });
  if(menu&&sidebar){
    menu.addEventListener('click',function(){
      var opened=sidebar.classList.toggle('open');
      menu.setAttribute('aria-expanded',opened?'true':'false');
    });
  }
  var initialView=window.location.hash.replace('#','');
  if(['animation','video','voice','explainer'].indexOf(initialView)!==-1){openView(initialView);}
  document.querySelectorAll('.studio-tile').forEach(function(tile){
    tile.addEventListener('keydown',function(event){
      if(event.key==='Enter'||event.key===' '){event.preventDefault();openView(tile.dataset.open);}
    });
  });
})();