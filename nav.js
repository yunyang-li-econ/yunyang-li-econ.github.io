const nav = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
const narrow = matchMedia('(max-width:58rem)');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a=>document.querySelector(a.hash));
function showMenu(open){
  nav.hidden = narrow.matches && !open;
  toggle.hidden = !narrow.matches;
  toggle.setAttribute('aria-expanded', String(!nav.hidden));
}
function current(){
  const top = document.querySelector('header').offsetHeight + 45;
  let index = 0;
  sections.forEach((s,i)=>{ if (s.getBoundingClientRect().top <= top) index=i; });
  if (scrollY > 0 && innerHeight+scrollY >= document.documentElement.scrollHeight-2) {
    const target = links.findIndex(a=>a.hash===location.hash);
    index = target >= 0 && sections[target].getBoundingClientRect().top > 0 ? target : links.length-1;
  }
  links.forEach((a,i)=>{
    if(i===index) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
toggle.onclick=()=>showMenu(nav.hidden);
document.addEventListener('click',e=>{
  if(!toggle.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && narrow.matches && !nav.hidden){showMenu(false);toggle.focus();}
});
narrow.addEventListener('change',()=>showMenu(false));
for(const ev of ['scroll','hashchange','load','resize']) addEventListener(ev,current,{passive:true});
showMenu(false);
current();

// Justify single lines and final lines only when the text nearly fills the column.
const blocks = [...document.querySelectorAll('main p, main li, .byline')];
function alignFullLines(){
  blocks.forEach(block=>block.classList.remove('full-line'));
  const range = document.createRange();
  const full = blocks.filter(block=>{
    if(block.firstElementChild?.tagName==='P') return false;
    range.selectNodeContents(block);
    const byline = block.querySelector('.byline');
    if(byline) range.setEndBefore(byline);
    const line = Array.from(range.getClientRects()).filter(rect=>rect.width>0).pop();
    if(!line) return false;
    const box = block.getBoundingClientRect();
    const threshold = block.matches('.citation') ? .9 : .8;
    return line.right-box.left >= box.width*threshold;
  });
  full.forEach(block=>block.classList.add('full-line'));
}
new ResizeObserver(alignFullLines).observe(document.querySelector('main'));
document.fonts.ready.then(alignFullLines);
