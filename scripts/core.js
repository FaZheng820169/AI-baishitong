(function(){
'use strict';
function initTheme(){
var btn=document.getElementById('themeToggle'),get=function(){return localStorage.getItem('aiTheme')||'light'},set=function(t){document.documentElement.setAttribute('data-theme',t);localStorage.setItem('aiTheme',t);if(btn){var i=btn.querySelector('i');if(i){i.className=t==='dark'?'fas fa-sun':'fas fa-moon'}}};
set(get());if(btn)btn.addEventListener('click',function(){set(get()==='light'?'dark':'light')})
}
function initMobile(){
var btn=document.getElementById('mobileMenuBtn'),nav=document.getElementById('mobileNav'),overlay=document.getElementById('mobileOverlay');
if(!btn||!nav||!overlay)return;
var open=function(){nav.classList.add('active');overlay.classList.add('active');document.body.style.overflow='hidden'},close=function(){nav.classList.remove('active');overlay.classList.remove('active');document.body.style.overflow=''};
btn.addEventListener('click',function(){nav.classList.contains('active')?close():open()});
overlay.addEventListener('click',close);
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)})
}
function initBackToTop(){
var btn=document.getElementById('backToTop');if(!btn)return;
window.addEventListener('scroll',function(){btn.classList.toggle('visible',window.scrollY>400)},{passive:true});
btn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})})
}
document.addEventListener('DOMContentLoaded',function(){initTheme();initMobile();initBackToTop()})
})();
