const entries = [...document.querySelectorAll('.entry')];
const days = new Map(entries.map(e => [e.querySelector('time').dateTime,e]));
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
const day = offset => new Date(Date.parse(today)+offset*86400000).toISOString().slice(0,10);
let streak = 0;
while(days.has(day(-streak))) streak++;
const stats = document.querySelector('#stats');
stats.append(' · '+streak+' day streak · '+entries.reduce((n,e)=>n+Number(e.dataset.words),0)+' words');
const grid = document.querySelector('#grid');
const start = -357 - (new Date(today).getUTCDay()+6)%7;
for(let i=start;i<=0;i++){
  const date=day(i), entry=days.get(date);
  const cell=document.createElement(entry?'a':'i');
  cell.title=date;
  if(entry){
    cell.href=entry.href;
    cell.setAttribute('aria-label',date+' '+entry.querySelector('strong').textContent);
  }
  grid.append(cell);
}
const form=document.querySelector('form');
form.hidden=false;
form.onsubmit=e=>e.preventDefault();
form.oninput=()=>{
  const query=form.querySelector('input').value.trim().toLowerCase();
  const tag=form.querySelector('select').value;
  for(const row of entries){
    row.hidden=!row.textContent.toLowerCase().includes(query) ||
      Boolean(tag && !JSON.parse(row.dataset.tags).includes(tag));
  }
  for(const heading of document.querySelectorAll('main>h2')){
    let row=heading.nextElementSibling;
    while(row?.matches('.entry[hidden]')) row=row.nextElementSibling;
    heading.hidden=!row?.matches('.entry');
  }
  document.querySelector('#empty').hidden=entries.some(e=>!e.hidden);
};
