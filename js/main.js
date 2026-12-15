(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
// header
var hdr=$('.hdr');function onScroll(){if(hdr)hdr.classList.toggle('scrolled',window.scrollY>40)}window.addEventListener('scroll',onScroll,{passive:true});onScroll();
// drawer
var dr=$('.drawer');$$('.burger').forEach(function(b){b.addEventListener('click',function(){dr.classList.add('open')})});$$('.drawer .x, .drawer a').forEach(function(b){b.addEventListener('click',function(){dr.classList.remove('open')})});
// reveal
var rv=$$('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});rv.forEach(function(el,i){var sib=el.parentElement?$$(':scope > .rv',el.parentElement).indexOf(el):0;el.style.transitionDelay=Math.min(sib,5)*90+'ms';io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
setTimeout(function(){rv.forEach(function(el){el.classList.add('in')})},5000);
// favourites
$$('.fav').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();b.classList.toggle('on');var i=$('i',b);i.className=b.classList.contains('on')?'fa-solid fa-heart':'fa-regular fa-heart'})});
// search tabs
$$('.stabs button').forEach(function(b){b.addEventListener('click',function(){$$('.stabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var t=$('#stype');if(t)t.value=b.dataset.v})});
// count up
var cu=$$('[data-count]');if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,end=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=null;function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1600,1),v=end*(1-Math.pow(1-p,3));el.textContent=pre+v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',')+suf;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step);io2.unobserve(el)})},{threshold:.5});cu.forEach(function(el){io2.observe(el)})}
// testimonials
var ts=$$('.tslide'),td=$$('.tdots button'),ti=0,tt;function show(n){ti=(n+ts.length)%ts.length;ts.forEach(function(s,i){s.classList.toggle('on',i===ti)});td.forEach(function(b,i){b.classList.toggle('on',i===ti)})}
if(ts.length){td.forEach(function(b,i){b.addEventListener('click',function(){show(i);clearInterval(tt);tt=setInterval(function(){show(ti+1)},6500)})});tt=setInterval(function(){show(ti+1)},6500)}
// forms
$$('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=$('.ok',f);if(ok){ok.classList.add('show')}var b=$('button[type=submit]',f);if(b){b.dataset.t=b.dataset.t||b.innerHTML;b.innerHTML='<i class="fa-solid fa-check"></i> '+(f.dataset.demo||'Sent')}})});
// listings filter
var grid=$('#results');if(grid){var cards=$$('.pcard',grid),cnt=$('#count'),empty=$('.empty');
 var q=new URLSearchParams(location.search);['type','loc','beds','max','deal'].forEach(function(k){var el=$('#f-'+k);if(el&&q.get(k))el.value=q.get(k)});
 function apply(){var ty=$('#f-type').value,lo=$('#f-loc').value.toLowerCase(),bd=+$('#f-beds').value,mx=+$('#f-max').value,dl=$('#f-deal').value,n=0;
  cards.forEach(function(c){var ok=(!ty||c.dataset.type===ty)&&(!lo||c.dataset.hood.toLowerCase().indexOf(lo)>-1||c.dataset.addr.toLowerCase().indexOf(lo)>-1)&&(+c.dataset.beds>=bd)&&(!mx||+c.dataset.price<=mx)&&(!dl||c.dataset.deal===dl);c.style.display=ok?'':'none';var pin=$('#pin-'+c.dataset.id);if(pin)pin.style.display=ok?'':'none';if(ok)n++});
  cnt.textContent=n;empty.style.display=n?'none':'block'}
 $$('.fbar select, .fbar input').forEach(function(el){el.addEventListener('change',apply);el.addEventListener('input',apply)});$('.fbar form').addEventListener('submit',function(e){e.preventDefault();apply()});
 $('#sort').addEventListener('change',function(){var v=this.value;cards.sort(function(a,b){if(v==='low')return a.dataset.price-b.dataset.price;if(v==='high')return b.dataset.price-a.dataset.price;if(v==='big')return b.dataset.sqft-a.dataset.sqft;return a.dataset.id-b.dataset.id});cards.forEach(function(c){grid.appendChild(c)})});
 $$('.views button').forEach(function(b){b.addEventListener('click',function(){$$('.views button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var l=b.dataset.v==='list';grid.classList.toggle('listv',l);cards.forEach(function(c){c.classList.toggle('list',l)})})});
 cards.forEach(function(c){var pin=$('#pin-'+c.dataset.id);c.addEventListener('mouseenter',function(){pin&&pin.classList.add('hl')});c.addEventListener('mouseleave',function(){pin&&pin.classList.remove('hl')})});
 $$('.pin').forEach(function(p){p.addEventListener('click',function(){var c=$('.pcard[data-id="'+p.id.slice(4)+'"]');if(c){c.scrollIntoView({behavior:'smooth',block:'center'});c.style.boxShadow='0 0 0 3px #b08d57';setTimeout(function(){c.style.boxShadow=''},1500)}})});
 apply()}
// gallery lightbox
var lb=$('.lb');if(lb){var imgs=$$('.gal .g img').map(function(i){return i.getAttribute('src')}),li=0,big=$('img',lb);function op(n){li=(n+imgs.length)%imgs.length;big.src=imgs[li];lb.classList.add('open')}
 $$('.gal .g').forEach(function(g,i){g.addEventListener('click',function(){op(i)})});$('.x',lb).onclick=function(){lb.classList.remove('open')};$('.p',lb).onclick=function(){op(li-1)};$('.n',lb).onclick=function(){op(li+1)};d.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')op(li-1);if(e.key==='ArrowRight')op(li+1)})}
// day picker
$$('.days button').forEach(function(b){b.addEventListener('click',function(){$$('.days button').forEach(function(x){x.classList.remove('on')});b.classList.add('on')})});
// mortgage calc
var calc=$('.calc');if(calc){var P=+calc.dataset.price;function fmt(n){return '$'+Math.round(n).toLocaleString('en-US')}
 function upd(){var dp=+$('#dp').value,rate=+$('#rate').value,yrs=+$('#yrs').value,loan=P*(1-dp/100),r=rate/100/12,n=yrs*12,m=r?loan*r/(1-Math.pow(1+r,-n)):loan/n;$('#dpv').textContent=dp+'% ('+fmt(P*dp/100)+')';$('#ratev').textContent=rate.toFixed(2)+'%';$('#yrsv').textContent=yrs+' years';$('#mout').textContent=fmt(m);$('#loanv').textContent=fmt(loan)}
 $$('input',calc).forEach(function(i){i.addEventListener('input',upd)});upd()}
})();
