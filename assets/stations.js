'use strict';
(()=>{
const id=s=>document.getElementById(s);
const live=id('radio'), guest=id('guest-player'),slot=id('station-frame'), buttons=[...document.querySelectorAll('[data-station]')];
const sources={
 nothing:['Nothing Less Radio','https://nothinglessradio.net/','Press Play in the bottom bar for the live broadcast.'],
 savage:['SavageLife Radio · YouTube replays','https://www.savagelifeentertainment.com/#radio','Press Play for recorded selections from SavageLife Radio. For the station’s own playlist, open the official player and tap Play at the bottom.']
};
let current='triple';
const triple=live.querySelector('iframe'), original=triple.getAttribute('src');
function tune(key){
 if(key===current)return;
 if(!sources[key]&&key!=='triple')return;
 current=key;
 slot.replaceChildren();
 document.querySelectorAll('audio').forEach(a=>a.pause());
 const stopTV=id('stop-tv');
 if(stopTV&&!stopTV.disabled)stopTV.click();
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.station===key));
 live.hidden=key!=='triple'; guest.hidden=!live.hidden;
 if(!live.hidden){if(original&&triple.getAttribute('src')!==original)triple.src=original;return}
 if(triple.hasAttribute('src'))triple.removeAttribute('src');
 const [name,url,tip]=sources[key];
 guest.querySelector('h2').textContent=name;
 guest.querySelector('p').textContent=tip;
 id('open-station').href=url;
 const player=document.createElement('iframe');
 player.title=name+' player';
 player.allow='autoplay; fullscreen';
 id('open-station').textContent=key==='savage'?'Open SavageLife’s official radio player ↗':'Open Nothing Less Radio ↗';
 player.src=key==='savage'?'https://www.youtube.com/embed/CZHUZdKfIMc?playlist=H6XsX2xCDnM,aCWWVjcZALw&playsinline=1&rel=0':url;
 slot.append(player);
}
buttons.forEach(b=>b.onclick=()=>tune(b.dataset.station));
document.querySelectorAll('[data-tune]').forEach(b=>b.onclick=()=>{tune(b.dataset.tune);id('radio-hub').scrollIntoView({block:'start'})});
id('close-station').onclick=()=>{tune('triple');buttons[0].focus()};
document.querySelectorAll('a[href="#radio-hub"]').forEach(a=>a.addEventListener('click',()=>{if(a.closest('.tm-music'))tune('triple')}));
})();