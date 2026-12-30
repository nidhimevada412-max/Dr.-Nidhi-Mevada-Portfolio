(()=>{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
root.classList.add('js');
// Loader
addEventListener('load',()=>$('#loader').classList.add('done'));
// Theme
let dark=matchMedia('(prefers-color-scheme:dark)').matches;
try{const t=localStorage.getItem('theme');if(t)dark=t==='dark'}catch(e){}
root.classList.toggle('dark',dark);
$('#theme').onclick=()=>{const d=root.classList.toggle('dark');try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}};
// Mobile menu
const nav=$('nav'),menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>nav.classList.remove('open');
// Scroll progress and active link
const onScroll=()=>{
 $('#progress').style.width=scrollY/(root.scrollHeight-innerHeight)*100+'%';
 let id='';$$('main section').forEach(s=>{if(s.getBoundingClientRect().top<150&&$('nav a[href="#'+s.id+'"]'))id=s.id});
 $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));
};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Reveal and counters
const count=el=>{const n=+el.dataset.count,t0=performance.now();const f=t=>{const k=Math.min((t-t0)/1200,1);el.textContent=k<1?Math.floor(n*k):n;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');if(!calm)e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}}),{threshold:.05});
$$('.reveal').forEach(s=>io.observe(s));
// Typing effect
const words=['cardiopulmonary rehabilitation','ICU management','tele-rehabilitation'],out=$('#typed');let w=0,c=0,del=false;
const type=()=>{c+=del?-1:1;out.textContent=words[w].slice(0,c);let wait=del?35:70;
 if(c===words[w].length){del=true;wait=1600}else if(!c){del=false;w=(w+1)%words.length}
 setTimeout(type,wait)};
if(!calm)type();
// Ripple
$$('.btn').forEach(b=>b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),s=document.createElement('span'),d=r.width;s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.append(s);setTimeout(()=>s.remove(),600)}));
// Lightbox
const box=$('#box');
$$('.shot').forEach(b=>b.onclick=()=>{const i=b.firstElementChild,x=box.querySelector('img');x.src=i.src;x.alt=i.alt;box.showModal()});
// Placeholder social links do nothing until a URL is set
$$('a[data-ph]').forEach(a=>a.onclick=e=>{if(a.getAttribute('href')==='#')e.preventDefault()});
// Contact form: opens the visitor's email app (works on static hosting)
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:nidhimevada412@gmail.com?subject='+encodeURIComponent('Website enquiry from '+f.get('n'))+'&body='+encodeURIComponent(f.get('m')+'\n\n'+f.get('e'))};
$('#year').textContent=new Date().getFullYear();
})();
