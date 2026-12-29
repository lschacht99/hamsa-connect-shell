(() => {
 const open=document.getElementById('openLetter'), skip=document.getElementById('skipLetter'), replay=document.getElementById('replayLetter'), scene=document.getElementById('mailScene'),invitation=document.getElementById('invitation'),title=document.getElementById('invitationTitle');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let busy=false;
 function reveal({instant=false}={}){
  if(busy||!invitation.hidden)return;
  busy=true;open.setAttribute('aria-expanded','true');open.disabled=true;skip.disabled=true;scene.classList.add('opening');
  setTimeout(()=>{
    invitation.hidden=false;document.body.classList.add('invitation-open');
    invitation.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});title.focus({preventScroll:true});busy=false;
  },instant||reduced?0:850);
 }
 open.addEventListener('click',()=>reveal());skip.addEventListener('click',()=>reveal());
 replay.addEventListener('click',event=>{event.preventDefault();if(busy)return;invitation.hidden=true;document.body.classList.remove('invitation-open');scene.classList.remove('opening');open.disabled=false;skip.disabled=false;open.setAttribute('aria-expanded','false');document.getElementById('arrival').scrollIntoView({behavior:reduced?'instant':'smooth'});open.focus({preventScroll:true})});
})();
