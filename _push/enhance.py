import sys,re,json,html
from pathlib import Path
app=sys.argv[1]
file=Path(sys.argv[2] if len(sys.argv)>2 else app)/'index.html'
s=file.read_text('utf8')
if 'data-all-time' in s:sys.exit()
title,desc,label,action={
'qr':('','','QR codes generated',"watch('data','png')"),
'base64':('Base64 Encoder and Decoder | UTF-8 and URL-Safe Base64','Encode text or decode Base64 in your browser. Switch to URL-safe encoding, copy the result or save a file.','conversions',"watch('src')"),
'pomodoro':('','','focus sessions completed',"window.addEventListener('finished-focus',e=>{try{if(localStorage.countedFocus==e.detail)return;localStorage.countedFocus=e.detail}catch{} add()})"),
'breathe':('','','breathing sessions completed',"window.addEventListener('finished-breathing',add)"),
'still':('Still | Minimalist Android Launcher APK','Try color themes in the interactive preview, download the Still launcher APK and learn how to install it on Android.','APK download clicks',"""document.querySelectorAll('a[href$=".apk"]').forEach(a=>a.addEventListener('click',add))"""),
'password-challenge':("Orkut’s Password Challenge | Password Rules Game",'Try to satisfy increasingly tricky password rules in this browser puzzle. Play with a made-up password.','challenges started',"""let started=false;
document.addEventListener('input',e=>{if(e.target.id==='password' && !started && e.target.value){started=true;add()}});
document.addEventListener('click',e=>{if(e.target.closest('#reset'))started=false})"""),
'say-the-thing':('Skip Hello | How to Start a Work Chat','','pledges made',"document.querySelector('#yes-button').addEventListener('click',add,{once:true})"),
'bolo-bhai':('Bolo Bhai | Offline Voice Dictation for Windows','','demo clicks',"document.querySelector('#play-demo').addEventListener('click',add)"),
'waste-your-life':('Waste Your Life | Matrix Timer and Certificates','','certificates generated',"""new MutationObserver(events=>{if(events.some(e=>e.target.getAttribute('src')))add()}).observe(document.querySelector('#certificate-preview'),{attributes:true,attributeFilter:['src']})"""),
'tallest-wall':('','','','')
}[app]
url='https://'+app+'.websiteforsure.com/' if app in ['qr','breathe','pomodoro'] else 'https://akhilsharma.co/'+app+'/'
title=title or re.search('<title>(.*?)</title>',s)[1]
desc=desc or html.unescape(re.search('<meta name="description" content="([^"]+)',s)[1])
tags=['<title>'+html.escape(title)+'</title>',f'<link rel="canonical" href="{url}">']
for key,value in [('description',desc),('og:title',title),('og:description',desc),('og:url',url),('og:type','website')]:
 s=re.sub('<meta (name|property)="'+key+'"[^>]*>','',s)
 tags.append('<meta '+('property' if key.startswith('og:') else 'name')+'="'+key+'" content="'+html.escape(value,quote=True)+'">')
if 'application/ld+json' not in s:
 tags.append('<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@type':'WebPage','name':title,'url':url,'description':desc})+'</script>')
s=re.sub('<link rel="canonical"[^>]*>','',s)
s=re.sub('<title>.*?</title>',lambda m:'\n'.join(tags),s,count=1)
if app=='tallest-wall':
 file.write_text(s.replace('TOTAL VISITS','ALL-TIME VISITS'),'utf8')
 sys.exit()
badge='<span data-all-time hidden style="font:500 13px/1.5 system-ui;letter-spacing:normal;text-transform:none;text-align:center;margin:4px 10px;white-space:normal"></span>'
if 'buymeacoffee.com/alexawesome' not in s:
 bg,fg={'base64':('#ffca46','#161619'),'qr':('#162a57','#fff'),'breathe':('#324e40','#fff')}[app]
 s=s.replace('</main>','</main><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;padding:20px 12px 36px">'+badge+f'<a style="padding:13px 21px;background:{bg};color:{fg};border-radius:24px;font:600 15px system-ui;text-decoration:none" href="https://buymeacoffee.com/alexawesome" target="_blank" rel="noopener noreferrer">🍕 Buy me a pizza ↗</a></div>')
elif app=='pomodoro':
 s=s.replace('<footer>','<footer style="display:grid;justify-items:center;gap:6px">'+badge.replace('font:', 'background:#fff8e6;color:#192a24;padding:4px 12px;border-radius:18px;font:'))
else:
 s=s.replace('<a class="pizza-link"',badge+'<a class="pizza-link"')
 s=re.sub(r'<footer(?=[ >])','<footer style="flex-wrap:wrap;height:auto;padding-block:20px;gap:12px"',s,count=1)
if app=='breathe':s=s.replace('done=true;running=false;',"""done=true;running=false;window.dispatchEvent(new Event('finished-breathing'));""")
if app=='pomodoro':s=s.replace('record.sessions++;',"""record.sessions++;window.dispatchEvent(new CustomEvent('finished-focus',{detail:deadline}));""")
assert 'data-all-time' in s
script="""
<script>
(()=>{
 const el=document.querySelector('[data-all-time]');
 let latest=-1;
 async function refresh(method){
  try{
   const response=await fetch('https://portfolio-totals.websiteforsure.workers.dev/APP',{method,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true});
   if(!response.ok)return;
   const total=await response.json();
   if(!Number.isSafeInteger(total)||total<latest)return;
   latest=total;
   el.textContent=total.toLocaleString()+' LABEL · all time';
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
 ACTION
})();
</script>
""".replace('APP',app).replace('LABEL',label).replace('ACTION',action)
i=s.rfind('</body>') if '</body>' in s else s.rfind('</html>') if '</html>' in s else len(s)
if app=='waste-your-life':
 s=s.replace("connect-src 'self'", "connect-src 'self' https://portfolio-totals.websiteforsure.workers.dev").replace('https://alexstiffler.github.io/waste-your-life/',url)
 s=s.replace(' style="flex-wrap:wrap;height:auto;padding-block:20px;gap:12px"','').replace(badge,'<span data-all-time hidden></span>')
 file.with_name('usage.js').write_text(script.split('<script>')[1].split('</script>')[0],'utf8')
 file.with_name('usage.css').write_text('.footer.shell{flex-wrap:wrap;height:auto;padding-block:20px;gap:12px}[data-all-time]{font:500 13px/1.5 system-ui;text-align:center;color:#b2caba}','utf8')
 script='<link rel="stylesheet" href="./usage.css"><script src="./usage.js"></script>'
 i=s.rfind('</body>')
file.write_text(s[:i]+script+s[i:],'utf8')
