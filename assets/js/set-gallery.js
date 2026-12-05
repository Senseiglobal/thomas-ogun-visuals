(()=>{
 const track=document.querySelector('.set-track'), links=[...track.children];
 const controls=document.querySelector('.set-controls'),buttons=[...controls.children];
 const viewer=document.querySelector('.set-viewer'),large=viewer.querySelector('img');
 let index=0,start=null,swiped=false;
 const current=()=>index;
 function go(i){const refocus=track.contains(document.activeElement);index=(i+links.length)%links.length;
   links.forEach((a,n)=>{a.hidden=n!==index;buttons[n+1].setAttribute('aria-current',String(n===index))});
   if(refocus)links[index].focus({preventScroll:true});
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>go(i===0?current()-1:i===buttons.length-1?current()+1:i-1)));
 track.addEventListener('pointerdown',e=>{swiped=false;start=e.isPrimary?[e.clientX,e.clientY]:null});
 track.addEventListener('pointercancel',()=>{start=null});
 track.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){swiped=true;go(index+(dx<0?1:-1))}});
 track.addEventListener('click',e=>{if(swiped){swiped=false;e.preventDefault();e.stopImmediatePropagation()}},true);
 track.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(current()+(e.key==='ArrowLeft'?-1:1))}});
 links.forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||!viewer.showModal)return;e.preventDefault();large.src=a.href;large.alt=a.firstElementChild.alt;viewer.showModal()}));
 viewer.querySelector('button').onclick=()=>viewer.close();
 controls.hidden=false;go(0);
})();
