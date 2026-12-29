// Guide tools only appear during downward page scrolling on mobile.
// Small browser-chrome and elastic scroll fluctuations do not change direction.
export function guideScrollState(previous, y, threshold=12){
  y=Math.max(0,Number(y)||0);
  const delta=y-previous.y;
  if(y<28)return {y,delta:0,visible:false};
  if(!delta)return previous;
  const accumulated=(Math.sign(delta)===Math.sign(previous.delta)?previous.delta:0)+delta;
  return Math.abs(accumulated)>=threshold?{y,delta:0,visible:accumulated>0}:{y,delta:accumulated,visible:previous.visible};
}
if(typeof window!=='undefined'){
  const position=()=>Math.max(0,Number(window.scrollY)||0);
  let state={y:position(),delta:0,visible:false};
  const guide=()=>document.querySelector('.guide-floating-tools');
  function reset(){state={y:position(),delta:0,visible:false};guide()?.classList.remove('guide-tools-visible')}
  window.addEventListener('hashchange',reset);
  window.addEventListener('orientationchange',reset,{passive:true});
  window.addEventListener('scroll',()=>{
    const el=guide();
    if(!el||document.querySelector('dialog[open]')){state={y:position(),delta:0,visible:false};return}
    state=guideScrollState(state,position());
    // Closing the disclosure when the bar is hidden avoids an offscreen open menu.
    if(!state.visible&&!el.contains(document.activeElement)){
      const open=el.querySelector('details[open]');if(open)open.open=false;
    }
    el.classList.toggle('guide-tools-visible',state.visible||el.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible'));
  },{passive:true});
}
