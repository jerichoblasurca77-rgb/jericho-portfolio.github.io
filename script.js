document.querySelectorAll('.filters button').forEach(function(b){
b.addEventListener('click',function(){
document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});
b.classList.add('on');
var f=b.dataset.f;
document.querySelectorAll('.card').forEach(function(c){c.style.display=(f==='all'||c.dataset.c===f)?'':'none'});
});
});

(function(){var d=document.documentElement;d.classList.add('js');
var els=document.querySelectorAll('section h2,.about>div,.sk>div,.grid .card,.edu>div,.contact');
els.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=((i%4)*90)+'ms'});
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}else{
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1100)}})},{threshold:.15});
els.forEach(function(e){io.observe(e)})}
var bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
addEventListener('scroll',function(){var h=d.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
})();

(function(){
var lb=document.createElement('div');lb.className='lb';
lb.innerHTML='<button type="button" aria-label="Close">Close ✕</button><figure><img alt=""><figcaption></figcaption></figure>';
document.body.appendChild(lb);
var im=lb.querySelector('img'),cap=lb.querySelector('figcaption');
function close(){lb.classList.remove('open')}
document.querySelectorAll('.cert').forEach(function(c){c.addEventListener('click',function(){
var s=c.querySelector('img');im.src=s.src;im.alt=s.alt;cap.textContent=s.alt;lb.classList.add('open')})});
lb.addEventListener('click',function(e){if(e.target!==im)close()});
addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
