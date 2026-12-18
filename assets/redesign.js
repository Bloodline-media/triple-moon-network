const audio=document.querySelector('#radio-audio'),status=document.querySelector('#status'),nav=document.querySelector('#nav'),menu=document.querySelector('.menu-toggle');
const pages=[...document.querySelectorAll('.page')];
const routes=pages.map(p=>p.dataset.page);let pending=false;
const aliases={'radio-hub':'radio','schedule':'shows','home':'home','networks':'networks','discover':'discover','interviews':'interviews'};
function route(){
 const requested=location.hash.slice(1)||'home';let name=aliases[requested]||requested;const target=document.getElementById(requested);
 if(!routes.includes(name))name=target?.closest('.page')?.dataset.page||'home';
 pages.forEach(p=>p.hidden=p.dataset.page!==name);
 document.body.classList.toggle('tv-expanded',name==='tv');
 document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===name?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 nav.classList.remove('open');menu.setAttribute('aria-expanded','false');
 // The Hosobi iframe is outside every route and never unloaded or reparented.
 if(target&&!routes.includes(requested))requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));else if(name==='home'||name==='tv')window.scrollTo({top:0,behavior:'instant'});else requestAnimationFrame(()=>document.querySelector('#main').scrollIntoView({block:'start',behavior:'instant'}));
}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
window.addEventListener('hashchange',route);
function update(message,playing=false){status.textContent=message;document.querySelectorAll('[data-play]').forEach(b=>{b.textContent=b.classList.contains('round')?(playing?'Ⅱ':'▶'):(playing?'Ⅱ Pause radio':'▶ Listen live');b.setAttribute('aria-label',playing?'Pause Triple Moon Radio':'Play Triple Moon Radio')})}
// Try audible radio playback on arrival. If the browser blocks automatic
// playback, use the visitor's first ordinary tap, or the explicit play button.
let awaitingGesture=false;
async function startRadio({automatic=false}={}){
 if(pending||!audio.paused)return;
 awaitingGesture=false;
 document.querySelectorAll('audio').forEach(a=>{if(a!==audio)a.pause()});
 document.querySelectorAll('details iframe').forEach(f=>{if(f.hasAttribute('data-src')){f.removeAttribute('src');f.closest('details').open=false}});
 pending=true;update('Connecting to Live365…');
 try{if(audio.error)audio.load();await audio.play()}
 catch(e){
  if(e.name==='NotAllowedError'){awaitingGesture=true;update('Tap anywhere to start radio · Live365')}
  else if(e.name!=='AbortError')update('Unable to connect · Open Live365')
 }finally{pending=false}
}
async function toggle(){
 awaitingGesture=false;
 if(!audio.paused||pending){audio.pause();pending=false;update('Paused · Live365');return}
 await startRadio()
}
document.addEventListener('click',event=>{
 if(!awaitingGesture||!event.isTrusted)return;
 const target=event.target;
 if(target.closest('[data-play], [data-guest], audio, video, iframe, input, select, textarea, summary, #close-guest, a[target="_blank"]'))return;
 startRadio();
},true);
document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',toggle));audio.addEventListener('playing',()=>{pending=false;update('Playing live · Live365',true)});audio.addEventListener('pause',()=>{pending=false;update('Paused · Live365')});audio.addEventListener('waiting',()=>update('Buffering…',true));audio.addEventListener('error',()=>{pending=false;update('Stream unavailable · Open Live365')});audio.volume=.8;document.querySelector('#volume').addEventListener('input',e=>audio.volume=Number(e.target.value));
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{const f=d.querySelector('iframe[data-src]');if(f){if(d.open){awaitingGesture=false;audio.pause();f.src=f.dataset.src}else f.removeAttribute('src')}}));
document.querySelectorAll('audio:not(#radio-audio)').forEach(a=>{a.addEventListener('play',()=>{awaitingGesture=false;document.querySelectorAll('audio').forEach(b=>{if(a!==b)b.pause()});const note=a.parentElement.querySelector('.radio-feedback');if(note)note.textContent='Connecting…'});a.addEventListener('playing',()=>{const note=a.parentElement.querySelector('.radio-feedback');if(note)note.textContent='Playing'});a.addEventListener('error',()=>{const note=a.parentElement.querySelector('.radio-feedback');if(note)note.textContent='Stream unavailable here. Try the official player.'})});
const data=window.TRIPLE_MOON;const root=document.querySelector('#episode-list');for(const p of data.programs.filter(p=>p.category==='interviews')){const link=document.createElement('a');link.href='https://www.youtube.com/watch?v='+encodeURIComponent(p.source);link.target='_blank';link.rel='noopener noreferrer';const img=document.createElement('img');img.src=p.thumbnail||'https://i.ytimg.com/vi/'+p.source+'/hqdefault.jpg';img.alt='';img.loading='lazy';const title=document.createElement('strong');title.textContent=p.title;link.append(img,title);root.append(link)}
function row(title,date,url){const el=document.createElement('div');el.className='schedule-row';const name=document.createElement(url?'a':'strong');name.textContent=title;if(url){name.href=url;name.target='_blank';name.rel='noopener noreferrer'}const time=document.createElement('time');time.textContent=date;el.append(name,time);return el}
const upcoming=document.querySelector('#upcoming-list'),schedule=document.querySelector('#schedule-list'),past=document.querySelector('#past-schedule');
for(const p of data.upcoming){upcoming?.append(row(p.title,new Date(p.start).toLocaleString('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})+' ET','https://www.youtube.com/watch?v='+p.source))}
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
for(const p of data.schedule){(p.date>=today?schedule:past)?.append(row(p.title,new Date(p.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+(p.time?' · '+p.time+' ET':'')))}
const guests={
 nothing:{name:'Nothing Less Radio',url:'https://nothinglessradio.net/',src:'https://nothinglessradio.net/',tip:'Press Play in the station player for live radio.'},
 savage:{name:'SavageLife Radio · Replays',url:'https://www.savagelifeentertainment.com/#radio',src:'https://www.youtube.com/embed/CZHUZdKfIMc?playlist=H6XsX2xCDnM,aCWWVjcZALw&playsinline=1&rel=0',tip:'Recorded selections from SavageLife Radio. Use the official station link for its own player.'}
};
const guest=document.querySelector('#guest-player'),guestFrame=document.querySelector('#guest-frame');
document.querySelectorAll('[data-guest]').forEach(button=>button.addEventListener('click',()=>{
 const g=guests[button.dataset.guest];if(!g)return;awaitingGesture=false;audio.pause();
 document.querySelector('#guest-title').textContent=g.name;document.querySelector('#guest-tip').textContent=g.tip;document.querySelector('#open-guest').href=g.url;
 const frame=document.createElement('iframe');frame.src=g.src;frame.title=g.name+' player';frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;guestFrame.replaceChildren(frame);guest.hidden=false;
 if(location.hash!=='#guest-player')location.hash='guest-player';else guest.scrollIntoView({block:'start'});
}));
document.querySelector('#close-guest').addEventListener('click',()=>{guestFrame.replaceChildren();guest.hidden=true;location.hash='radio'});
route();
(()=>{
 const total=document.getElementById('tm-visit-total'),note=document.getElementById('tm-visit-note');
 const key='tm-website-visit-recorded-v1', cache='tm-confirmed-visits-v2';
 let last=109,attempted=false,busy=false;
 try{const n=Number(localStorage.getItem(cache));if(Number.isSafeInteger(n)&&n>last)last=n}catch{}
 function show(label){total.textContent=last.toLocaleString();note.textContent=label}
 show('Previous total · Checking for updates…');
 async function refresh(){
  if(busy||document.visibilityState!=='visible'||document.prerendering||!navigator.onLine)return;
  busy=true;
  let hit=false;
  if(!attempted){
   attempted=true;
   try{
    if(!navigator.webdriver&&performance.getEntriesByType('navigation')[0]?.type==='navigate'&&!sessionStorage.getItem(key)){
     sessionStorage.setItem(key,'1');hit=true;
    }
   }catch{}
  }
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
  try{
   const r=await fetch('https://abacus.jasoncameron.dev/'+(hit?'hit':'get')+'/bloodline-media.github.io/triple-moon-network-visits-dec17',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
   if(!hit&&r.status===404&&last===109&&(await r.clone().json()).error==='Key not found'){
    show('Previous visits · Waiting for new visits');return;
   }
   if(!r.ok)throw Error();
   const {value}=await r.json();
   if(!Number.isSafeInteger(value)||value<0||109+value<last)throw Error();
   last=109+value;
   show('Recorded website visits');
   try{localStorage.setItem(cache,String(last))}catch{}
  }catch{show('Last known total · Retrying automatically')}
  finally{clearTimeout(timer);busy=false}
 }
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('online',refresh);
 setInterval(refresh,60000);
 refresh();
})();

// Keep the television viewport sized to the top of the page.
// The player is never removed, assigned a new URL, or moved into another DOM parent.
const anchor=document.querySelector('.tv-anchor'),dock=anchor.querySelector('.persistent-tv');
function sizeTV(){
 const available=Math.max(1,anchor.clientWidth-2);
 const internalWidth=Math.max(400,available);
 const displayHeight=Math.min(Math.max(available*0.65625,260),Math.max(260,innerHeight*.64));
 const internalHeight=Math.max(280,displayHeight/(available/internalWidth));
 const topScale=available/internalWidth;
 for(const [k,v] of Object.entries({'--tv-view-width':internalWidth+'px','--tv-view-height':internalHeight+'px','--tv-display-height':internalHeight*topScale+'px','--tv-top-scale':topScale}))anchor.style.setProperty(k,v);
 anchor.style.minHeight=(internalHeight*topScale+90)+'px';
}
sizeTV();new ResizeObserver(sizeTV).observe(anchor);
window.addEventListener('resize',sizeTV);
// The TV remains in normal document flow; only the radio player is persistent on scroll.
startRadio({automatic:true});
