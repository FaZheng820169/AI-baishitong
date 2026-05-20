(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var $$=function(s){return document.querySelectorAll(s)};

function load(id){
var d=KnowledgeData[id]||{},t='';
if(d.difficulty){if(d.difficulty==='intro')t='入门';else if(d.difficulty==='intermediate')t='中级';else if(d.difficulty==='advanced')t='高级';else t=d.difficulty}
if(d.readTime)t+=(t?' · ':'')+d.readTime;
var tags=d.tags||[],tg='';
tags.forEach(function(tgv){tg+='<span class="detail-tag">'+tgv+'</span>'});
var c=d.content||'';
if(!c)c='<div class="admonition info"><div class="admonition-icon"><i class="fas fa-info-circle"></i></div><div class="admonition-content"><strong>内容建设中</strong><p>该章节正在编写中，即将上线。</p></div></div>';
$('#contentTitle').textContent=d.title||id;
$('#contentDesc').textContent=d.subtitle||'';
$('#contentDetail').innerHTML='<div class="detail-meta-line">'+t+'</div><div class="detail-body">'+c+'</div>'+(tags.length?'<div class="detail-tags">'+tg+'</div>':'');
buildTOC(c)
}
function buildTOC(html){
var toc=$('#tocNav');if(!toc)return;if(!html){toc.innerHTML='';return}
var h=html.match(/<h[23][^>]*>(.*?)<\/h[23]>/gi)||[];
if(!h.length){toc.innerHTML='';return}
var items='';h.forEach(function(hd,i){var txt=hd.replace(/<[^>]+>/g,'').trim();items+='<a href="#" class="toc-link'+((/^<h3/i).test(hd)?' toc-h3':'')+'" data-idx="'+i+'">'+txt+'</a>'});
toc.innerHTML=items;
$$('.toc-link').forEach(function(link,i){link.addEventListener('click',function(e){e.preventDefault();var hs=document.querySelectorAll('.detail-body h2,.detail-body h3');if(hs[i])hs[i].scrollIntoView({behavior:'smooth'})})})
}
function setActive(id){
$$('.nav-item,.nav-chapter-header,.nav-subchapter-header,.nav-home').forEach(function(el){el.classList.remove('active')});
var item=document.querySelector('.nav-item[data-id="'+id+'"]');if(item)item.classList.add('active');
var sub=item?item.closest('.nav-subchapters'):null;if(sub)sub.classList.add('active');
var it=item?item.closest('.nav-items'):null;if(it)it.classList.add('active');
if(id==='home'){var hm=$('#navHome');if(hm)hm.classList.add('active')}
}
function buildNav(){
var c=$('#navTree');if(!c)return;
var h='<div class="nav-section-label">知识体系</div><ul class="nav-tree-list">';
NavigationData.chapters.forEach(function(ch){h+='<li class="nav-chapter"><button class="nav-chapter-header" data-id="'+ch.id+'"><svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><span>'+ch.title+'</span></button><ul class="nav-subchapters" data-parent="'+ch.id+'">';
ch.subchapters.forEach(function(sc){h+='<li><button class="nav-subchapter-header" data-id="'+sc.id+'"><svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><span>'+sc.title+'</span></button><ul class="nav-items" data-parent="'+sc.id+'">';
sc.items.forEach(function(item){h+='<li class="nav-item" data-id="'+item.id+'">'+item.title+'</li>'});
h+='</ul></li>'});h+='</ul></li>'});
h+='</ul>';c.innerHTML=h
}
function bind(){
var nt=$('#navTree');if(!nt)return;
nt.addEventListener('click',function(e){var el=e.target.closest('.nav-item');if(el&&el.dataset.id){load(el.dataset.id);setActive(el.dataset.id);return}var btn=e.target.closest('button');if(btn&&btn.dataset.id){var ul=btn.nextElementSibling;if(ul&&(ul.classList.contains('nav-subchapters')||ul.classList.contains('nav-items'))){var is=ul.classList.toggle('active');var ic=btn.querySelector('.expand-icon');if(ic)ic.style.transform=is?'rotate(90deg)':''}return}});
var nh=$('#navHome');if(nh)nh.addEventListener('click',function(){load('home');setActive('home')});
var tb=$('#sidebarToggle'),sb=$('#sidebar');if(tb&&sb)tb.addEventListener('click',function(){sb.classList.toggle('collapsed');var svg=tb.querySelector('svg');if(svg)svg.innerHTML=sb.classList.contains('collapsed')?'<polyline points="9 6 15 12 9 18"/>':'<polyline points="15 6 9 12 15 18"/>'})
}
document.addEventListener('DOMContentLoaded',function(){buildNav();bind();load('home');setActive('home')})
})();