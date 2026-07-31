/* JZ Multimedia Solutions — site script */
(function(){
  'use strict';

  document.addEventListener('DOMContentLoaded', function(){

    /* ---- Year stamp ---- */
    document.querySelectorAll('[data-year]').forEach(function(el){
      el.textContent = new Date().getFullYear();
    });

    /* ---- Header scroll state ---- */
    var header = document.querySelector('.site-header');
    if(header){
      var onScroll = function(){
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive:true });
    }

    /* ---- Mobile nav ---- */
    var menuBtn = document.querySelector('.menu-btn');
    var mobileNav = document.querySelector('.mobile-nav');
    if(menuBtn && mobileNav){
      menuBtn.addEventListener('click', function(){
        var open = mobileNav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
      });
      mobileNav.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){
          mobileNav.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded','false');
          document.body.style.overflow = '';
        });
      });
    }

    /* ---- Active nav link ---- */
    var path = (location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.nav-desktop a, .mobile-nav a').forEach(function(a){
      var href = a.getAttribute('href');
      if(href === path || (path === '' && href === 'index.html')){
        a.classList.add('active');
      }
    });

    /* ---- Scroll reveal ---- */
    var revealEls = document.querySelectorAll('.reveal');
    if('IntersectionObserver' in window && revealEls.length){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold:0.14, rootMargin:'0px 0px -40px 0px' });
      revealEls.forEach(function(el, i){
        el.style.setProperty('--i', el.closest('.reveal-stagger') ? (i % 8) : 0);
        io.observe(el);
      });
    } else {
      revealEls.forEach(function(el){ el.classList.add('is-visible'); });
    }

    /* ---- FAQ accordion ---- */
    document.querySelectorAll('.faq-item').forEach(function(item){
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      if(!q || !a) return;
      q.addEventListener('click', function(){
        var isOpen = item.classList.contains('is-open');
        item.closest('.faq-list').querySelectorAll('.faq-item').forEach(function(other){
          other.classList.remove('is-open');
          other.querySelector('.faq-a').style.maxHeight = null;
          other.querySelector('.faq-q').setAttribute('aria-expanded','false');
        });
        if(!isOpen){
          item.classList.add('is-open');
          a.style.maxHeight = a.scrollHeight + 'px';
          q.setAttribute('aria-expanded','true');
        }
      });
    });

    /* ---- Contact form validation ---- */
    var form = document.querySelector('#contact-form');
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var valid = true;
        form.querySelectorAll('[data-required]').forEach(function(field){
          var errEl = field.parentElement.querySelector('.err');
          var value = field.value.trim();
          var ok = value.length > 0;
          if(field.type === 'email' && ok){
            ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
          }
          if(!ok){
            valid = false;
            if(errEl) errEl.textContent = field.type === 'email' ? 'Enter a valid email address.' : 'This field is required.';
            field.style.borderColor = '#B0442E';
          } else {
            if(errEl) errEl.textContent = '';
            field.style.borderColor = '';
          }
        });
        if(valid){
          form.reset();
          form.style.display = 'none';
          var success = document.querySelector('.form-success');
          if(success) success.classList.add('is-visible');
        }
      });
    }

  });
})();
