const $ = s => document.querySelector(s)
const input = $('input')
const escapeHTML = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const picker=$('#picker')
const searchText=new Map()
for(const s of Object.values(sheets)){
  for(const card of s.cards) searchText.set(card,[s.name,s.icon,...card].join(' ').toLowerCase())
}
picker.add(new Option('Search results · choose technology',''))
picker.options[0].disabled=true
for(const [id,s] of Object.entries(sheets)) picker.add(new Option(s.name+' · '+s.cards.length+' examples',id))
picker.onchange=()=>{location.hash=picker.value; reset()}
$('#example').onclick=()=>{
  $('#welcome').open=false
  input.value='Git accidental staging'
  input.oninput()
  input.focus()
}
let topic = 'All', timer
function highlight(code){
  return escapeHTML(code.trimEnd()).replace(/(#[^\n]* |\/\/[^\n]*)$|\b(const|let|def|import|function|class|export|return|from|async|await|for|in|if|else|using|var|public|new|print|int|auto|void|true|false|None)\b/gm,
    (s,c)=>c?'<i>'+s+'</i>':'<strong>'+s+'</strong>')
}
async function copy(code,btn){
  try {
    await navigator.clipboard.writeText(code.trimEnd())
    $('#toast').textContent='Copied to clipboard'
  } catch {
    const range=document.createRange()
    range.selectNodeContents(btn.closest('article').querySelector('pre'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('#toast').textContent='Selected code · use Copy'
  }
  clearTimeout(timer)
  timer=setTimeout(()=>$('#toast').textContent='',2200)
}
function render(){
  const key = Object.hasOwn(sheets,location.hash.slice(1)) ? location.hash.slice(1) : 'python'
  const sheet=sheets[key], q=input.value.toLowerCase().trim()
  picker.value=q?'':key
  $('#welcome').hidden=!!q
  const nav=$('nav')
  nav.innerHTML=Object.entries(sheets).map(([id,s])=>
    '<a data-count="'+s.cards.length+'" href="#'+id+'" '+(!q&&id===key?'aria-current="page"':'')+'><img width="20" height="20" alt="" src="'+s.icon+'.svg">'+s.name+'</a>').join('')
  if(!q){
    const active=nav.querySelector('[aria-current]')
    const side=$('aside')
    const item=active.getBoundingClientRect(), pane=side.getBoundingClientRect()
    if(item.top<pane.top || item.bottom>pane.bottom)
      side.scrollTop+=item.top-pane.top-(pane.height-item.height)/2
  }
  document.title=(q?'Search':sheet.name)+' · Cheat sheets · Akhil Sharma'
  $('#intro').hidden=!!q
  $('#art').innerHTML='<img alt="" src="'+sheet.icon+'.svg">'
  $('#version').textContent=sheet.v
  $('h1').textContent=sheet.name
  $('#description').textContent=sheet.desc
  $('#docs').href='https://'+sheet.url
  $('#docs').textContent=sheet.name+' reference ↗'
  const topics=['All',...new Set(sheet.cards.map(c=>c[0]))]
  $('#filters').innerHTML=q?'<button>Clear search ×</button>':topics.map(t=>
    '<button aria-pressed="'+(topic===t)+'">'+t+'</button>').join('')
  $('#filters').onclick=e=>{
    if(e.target.tagName!=='BUTTON')return
    const top=$('#filters').getBoundingClientRect().top
    topic=q?'All':e.target.textContent
    input.value=''
    render()
    if(!q && top<=77 && innerWidth>850) scrollTo(0,$('#intro').getBoundingClientRect().bottom+scrollY-76)
    else scrollTo(0,0)
  }
  const terms=q.split(/\s+/)
  const groups=q?Object.values(sheets).map(s=>[s.name,s.cards.filter(c=>{
    const text=searchText.get(c)
    return terms.every(word=>text.includes(word))
  })]):topics.slice(1).filter(t=>topic==='All'||topic===t).map(t=>[t,sheet.cards.filter(c=>c[0]===t)])
  const output=$('#results')
  output.replaceChildren()
  let remaining=q?120:Infinity
  const draw=()=>{
    for(const [name,cards] of groups){
      if(!cards.length||remaining<=0)continue
      output.insertAdjacentHTML('beforeend','<h2>'+name+'<span>'+cards.length+'</span></h2><div class="grid"></div>')
      const grid=output.lastElementChild
      for(const [,title,info,code] of cards.slice(0,remaining)){
        const card=document.createElement('article')
        card.innerHTML='<div><h3>'+escapeHTML(title)+'</h3><button title="Copy code"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4Q15 2 13 2H4Q2 2 2 4V13Q2 15 4 15H5"/></svg></button></div><p>'+escapeHTML(info)+'</p><pre>'+highlight(code)+'</pre>'
        const btn=card.querySelector('button')
        btn.setAttribute('aria-label','Copy '+title)
        btn.onclick=()=>copy(code,btn)
        grid.append(card)
        remaining--
      }
    }
    if(q && groups.reduce((n,[,cs])=>n+cs.length,0)>output.querySelectorAll('article').length){
      const more=document.createElement('button')
      more.className='more'
      more.textContent='Show more results'
      more.onclick=()=>{
        remaining=output.querySelectorAll('article').length+120
        output.replaceChildren()
        draw()
      }
      output.append(more)
    }
  }
  draw()
  if(!output.children.length)output.textContent='No matches. Try a command, keyword or technology name.'
}
function reset(){
  input.value=''
  topic='All'
  render()
  scrollTo(0,0)
}
$('nav').onclick=e=>{if(e.target.closest('a')?.hash===location.hash)reset()}
window.onhashchange=reset
input.oninput=()=>{render();scrollTo(0,0)}
document.onkeydown=e=>{
  if(e.key==='/'&&e.target!==input&&!e.ctrlKey&&!e.metaKey){e.preventDefault();input.focus()}
  if(e.key==='Escape' && e.target!==picker){reset();input.blur()}
}
render()
