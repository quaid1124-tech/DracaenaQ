(()=>{
const box=document.querySelector('#cast dialog'),cards=[...document.querySelectorAll('.portraits button')],pic=box.querySelector('img')
let at=0
function show(n){
 at=(n+cards.length)%cards.length
 const card=cards[at],src=card.querySelector('img')
 pic.src=src.src;pic.alt=src.alt
 box.querySelector('h2').textContent=src.alt
 box.querySelector('p').textContent=card.dataset.note
 if(!box.open)box.showModal()
}
cards.forEach((b,i)=>b.onclick=()=>show(i))
box.querySelector('.close').onclick=()=>box.close()
box.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>show(at+(i?1:-1)))
box.onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)}
})()
