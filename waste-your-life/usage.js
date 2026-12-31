
(()=>{
 const el=document.querySelector('[data-all-time]');
 let latest=-1;
 async function refresh(method){
  try{
   const response=await fetch('https://portfolio-totals.websiteforsure.workers.dev/waste-your-life',{method,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true});
   if(!response.ok)return;
   const total=await response.json();
   if(!Number.isSafeInteger(total)||total<latest)return;
   latest=total;
   el.textContent=total.toLocaleString()+' certificates generated · all time';
   el.hidden=false;
  }catch{}
 }
 const add=()=>refresh('POST');
 function watch(id,button){
  let timer,last='';
  const get=id=>document.getElementById(id);
  function queue(){
   clearTimeout(timer);
   timer=setTimeout(()=>{
    const value=button?(get(button).disabled?'':get(id).value):get('dst').value;
    if(value && value!==last)add();
    last=value;
   },850)
  }
  get(id).addEventListener('input',queue);
  if(!button)document.addEventListener('click',e=>{if(e.target.closest('#swap,#paste,#enc,#dec,#clear,#safe'))queue()})
 }
 refresh('GET');
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh('GET')});
 new MutationObserver(events=>{if(events.some(e=>e.target.getAttribute('src')))add()}).observe(document.querySelector('#certificate-preview'),{attributes:true,attributeFilter:['src']})
})();
