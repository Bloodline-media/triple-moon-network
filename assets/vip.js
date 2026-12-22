(()=>{
 const dialog=document.getElementById('vip'),form=document.getElementById('vip-form'),gift=document.getElementById('vip-gift'),button=form.querySelector('button'),error=form.querySelector('[role=alert]'),fields=form.elements;
 const key='tmVIP1',seen=()=>{try{return sessionStorage.getItem(key)}catch{}},joined=()=>{try{return localStorage.getItem(key)}catch{}};
 function perks(){
  form.hidden=true;gift.hidden=false;
  gift.querySelectorAll('[data-art]').forEach(i=>i.src=i.dataset.art);
  dialog.scrollTop=0;
  if(dialog.open)gift.querySelector('h3').focus();
 }
 function show(){
  if(dialog.open)return;
  if(joined())perks();
  dialog.showModal();dialog.scrollTop=0;
  try{sessionStorage.setItem(key,'seen')}catch{}
 }
 document.querySelectorAll('.vip-launch').forEach(b=>b.addEventListener('click',show));
 document.getElementById('vip-x').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{if(location.hash==='#vip')history.replaceState(null,'',location.pathname+location.search)});
 window.addEventListener('hashchange',()=>{if(location.hash==='#vip')show();else if(dialog.open)dialog.close()});
 if(location.hash==='#vip'||(!seen()&&!joined()&&['','#home'].includes(location.hash)))show();
 fields.sms_opt_in.onchange=()=>{
  const enabled=fields.sms_opt_in.checked;
  document.getElementById('vip-phone').hidden=!enabled;
  fields.phone.required=enabled;
  if(enabled)fields.phone.focus();else fields.phone.value='';
 };
 form.onsubmit=async e=>{
  e.preventDefault();if(button.disabled)return;
  const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
  Object.assign(data,{status:'Pending',email_opt_in:fields.email_opt_in.checked,sms_opt_in:fields.sms_opt_in.checked,consent_version:'tm-vip-1'});
  if(!data.sms_opt_in)delete data.phone;
  else if(!/^[+()0-9 .-]+$/.test(data.phone)||!/^\d{7,15}$/.test(data.phone.replace(/\D/g,''))){error.textContent='Check your phone number.';return}
  button.disabled=true;button.textContent='Joining…';error.textContent='';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
  try{
   const res=await fetch('https://app.base44.com/api/apps/6b2a7eb8251eb77be4745b19/entities/VIPFan',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal});
   if(!res.ok||!(await res.json()).id)throw Error();
   try{localStorage.setItem(key,'joined')}catch{}
   form.reset();perks();
  }catch{error.textContent='We couldn’t confirm your registration. Try again or contact savageboom57@gmail.com.'}
  finally{clearTimeout(timer);button.disabled=false;button.textContent='Join the VIP Fan Club'}
 };
})();
