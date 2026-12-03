(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var M='lecture',P='words',G='exam';var TPL={cornell:'<i style="left:28%;top:0;bottom:44px;width:3px"></i><i style="left:0;right:0;bottom:44px;height:3px"></i><b style="left:8px;top:12px">cues</b><b style="left:32%;top:12px">notes</b><b style="left:8px;bottom:14px">summary</b>',
outline:'<b style="left:12px;top:8px">I. Main idea</b><b style="left:36px;top:32px">a. detail</b><b style="left:36px;top:56px">b. detail</b><b style="left:12px;top:84px">II. Main idea</b><b style="left:36px;top:108px">a. example</b>',
mind:'<i style="left:42%;top:42%;width:70px;height:34px;border-radius:50%;background:#1FA2A6"></i><b style="left:6%;top:12px">idea</b><b style="right:8%;top:16px">cause</b><b style="left:10%;bottom:14px">example</b><b style="right:10%;bottom:12px">effect</b>',
chart:'<i style="left:33%;top:0;bottom:0;width:3px"></i><i style="left:66%;top:0;bottom:0;width:3px"></i><i style="left:0;right:0;top:34px;height:3px"></i><b style="left:6px;top:8px">topic</b><b style="left:36%;top:8px">pros</b><b style="left:69%;top:8px">cons</b>',
sentence:'<b style="left:12px;top:8px">1. fact</b><b style="left:12px;top:36px">2. fact</b><b style="left:12px;top:64px">3. fact</b><b style="left:12px;top:92px">4. fact</b><b style="left:12px;top:120px">5. fact</b>',
sketch:'<i style="left:14px;top:14px;width:60px;height:60px;border-radius:50%;background:#FFE27A"></i><b style="left:90px;top:30px">key idea →</b><i style="right:20px;bottom:20px;width:60px;height:50px;background:#1FA2A6"></i><b style="left:20px;bottom:20px">a quick sketch</b>'};
var INFO={cornell:['Cornell notes','Notes on the right, cue questions on the left, a summary at the bottom: built for revision.',['Take notes in the wide column during class.','Add questions and keywords in the cue column the same day.','Write a two-line summary, then quiz yourself from the cues.']],
outline:['Outline notes','Headings and indented points mirror the structure of a well-organised chapter.',['Write each main heading on the left margin.','Indent supporting points beneath it.','Leave space between sections to add detail later.']],
mind:['Mind map','A central topic with branches shows how ideas connect, ideal for big-picture understanding.',['Write the topic in the middle of a blank page.','Add a branch for each main idea, then smaller twigs for details.','Use colours or arrows to link related branches.']],
chart:['Charting method','Columns and rows let you compare people, dates, causes or theories side by side.',['Decide on your categories before the class or chapter.','Fill one row for each item you study.','Read across rows to spot patterns and differences.']],
sentence:['Sentence method','One fact per numbered line keeps up with fast speakers when there is no time to organise.',['Write each new point as a short line.','Number the lines as you go.','Rewrite into an outline or Cornell page the same evening.']],
sketch:['Sketchnotes','Short words mixed with simple drawings, boxes and arrows make ideas memorable.',['Use stick figures and icons, not art.','Box the most important ideas.','Connect ideas with arrows to show cause and effect.']]};
function mt(){var k;if(M==='lecture')k=P==='visual'?'sketch':(G==='exam'?'cornell':'sentence');else if(M==='textbook')k=P==='visual'?'mind':(G==='exam'?'cornell':'outline');else if(M==='compare')k='chart';else k=P==='visual'?'mind':'outline';
 var i=INFO[k],t=$('mt-t');t.innerHTML=TPL[k];t.style.animation='none';void t.offsetWidth;t.style.animation='';$('mt-n').textContent=i[0];$('mt-d').textContent=i[1];$('mt-s').innerHTML=i[2].map(function(s){return '<li>'+s+'</li>';}).join('');}
[['mt-m',function(v){M=v;}],['mt-p',function(v){P=v;}],['mt-g',function(v){G=v;}]].forEach(function(p){all('#'+p[0]+' button').forEach(function(b){b.addEventListener('click',function(){p[1](b.dataset.v);all('#'+p[0]+' button').forEach(function(x){x.classList.toggle('on',x===b);});mt();});});});if($('mt-n'))mt();
function pc(){var p=+$('pc-p').value,w=+$('pc-w').value,s=+$('pc-s').value,d=+$('pc-d').value,n=$('pc-n').checked;$('pc-pv').textContent=p;$('pc-wv').textContent=w;$('pc-sv').textContent=s+' wpm';$('pc-dv').textContent=d;
 var mins=p*w/s*(n?1.3:1),per=Math.ceil(mins/d),ppd=Math.ceil(p/d);$('pc-m').textContent=per;$('pc-pd').textContent=ppd;$('pc-tt').textContent=Math.floor(mins/60)+' h '+Math.round(mins%60)+' min';
 var f=new Date();f.setDate(f.getDate()+d);$('pc-f').textContent=f.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});$('pc-r').setAttribute('stroke-dashoffset',515-515*Math.min(1,per/120));
 $('pc-x').textContent=per>90?'That is a heavy load. Split it into two sessions a day, or ask whether every chapter needs a close read.':per<15?'Very manageable. Short daily sessions are perfect for remembering what you read.':'Read at the same time each day, and stop each session at the end of a section.';}
if($('pc-p')){['pc-p','pc-w','pc-s','pc-d'].forEach(function(i){$(i).addEventListener('input',pc);});$('pc-n').addEventListener('change',pc);pc();}
})();
