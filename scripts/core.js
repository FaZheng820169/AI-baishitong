/* AI百事通 — Core */
(function(){
'use strict';
var $=function(s){return document.getElementById(s)};

function initTheme(){
var btn=$('themeToggle'),get=function(){try{return localStorage.getItem('aiTheme')||'light'}catch(e){return'light'}},set=function(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('aiTheme',t)}catch(e){};if(btn){var i=btn.querySelector('i');if(i)i.className='fas fa-'+(t==='dark'?'sun':'moon')}};
set(get());if(btn)btn.addEventListener('click',function(){set(get()==='light'?'dark':'light')});
}

function initMobile(){
var btn=$('mobileMenuBtn'),nav=$('mobileNav'),overlay=$('mobileOverlay');
if(!btn||!nav||!overlay)return;
var open=function(){nav.classList.add('active');overlay.classList.add('active');document.body.style.overflow='hidden'},close=function(){nav.classList.remove('active');overlay.classList.remove('active');document.body.style.overflow=''};
btn.addEventListener('click',function(){nav.classList.contains('active')?close():open()});
overlay.addEventListener('click',close);
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
}

function initBackToTop(){
var btn=$('backToTop');if(!btn)return;
window.addEventListener('scroll',function(){btn.classList.toggle('visible',window.scrollY>400)},{passive:true});
btn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
}

document.addEventListener('DOMContentLoaded',function(){initTheme();initMobile();initBackToTop()});
})();
