/* AI百事通 — Core */
(function(){
'use strict';
var $ = function(s) { return document.getElementById(s); };

function initTheme() {
  var btn = $('themeToggle');
  var getTheme = function() {
    try {
      return localStorage.getItem('aiTheme') || 'light';
    } catch(e) {
      return 'light';
    }
  };
  var setTheme = function(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('aiTheme', theme);
    } catch(e) {}
    if (btn) {
      var icon = btn.querySelector('i');
      if (icon) {
        icon.className = 'fas fa-' + (theme === 'dark' ? 'sun' : 'moon');
      }
    }
  };
  setTheme(getTheme());
  if (btn) {
    btn.addEventListener('click', function() {
      var current = getTheme();
      setTheme(current === 'light' ? 'dark' : 'light');
    });
  }
}

function initMobile() {
  var btn = $('mobileMenuBtn');
  var nav = $('mobileNav');
  var overlay = $('mobileOverlay');
  if (!btn || !nav || !overlay) return;
  
  var open = function() {
    nav.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  var close = function() {
    nav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  btn.addEventListener('click', function() {
    nav.classList.contains('active') ? close() : open();
  });
  overlay.addEventListener('click', close);
  nav.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', close);
  });
}

function initBackToTop() {
  var btn = $('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', function() {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initMobile();
  initBackToTop();
});
})();
