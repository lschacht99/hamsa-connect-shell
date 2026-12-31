// Private, date-only trip range editor. Trip changes only through Save.
const dayMs=86400000;
const validDay=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
const iso=d=>d.toISOString().slice(0,10),dayAt=d=>new Date(d+'T12:00:00Z'),asMonth=d=>d.slice(0,7)+'-01';
const label=(d,options)=>dayAt(d).toLocaleDateString('en-US',{...options,timeZone:'UTC'});
const shortLabel=d=>label(d,{month:'short',day:'numeric',year:'numeric'}),longLabel=d=>label(d,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
export const calendarAddDays=(d,n)=>iso(new Date(dayAt(d).getTime()+n*dayMs));
export function calendarAddMonths(month,n){const d=dayAt(asMonth(month));d.setUTCMonth(d.getUTCMonth()+n);return iso(d);}
export function calendarRangeLength(start,end){return validDay(start)&&validDay(end)&&end>=start?Math.round((dayAt(end)-dayAt(start))/dayMs)+1:0;}
export function calendarRangeInitial(start,end){if(!validDay(start)||!validDay(end)||end<start)throw Error('Invalid existing trip dates');return {start,end,month:asMonth(start),focus:start,error:''};}
export function calendarRangeSelect(state,date){
 if(!validDay(date))return state;
 if(!state.start||state.end)return {...state,start:date,end:'',focus:date,error:''};
 const [start,end]=[state.start,date].sort();
 if(calendarRangeLength(start,end)>30)return {...state,focus:date,error:'Choose a trip of up to 30 days.'};
 return {...state,start,end,focus:date,error:''};
}
export function calendarRangeCells(month){
 const first=asMonth(month),end=calendarAddMonths(first,1),leading=dayAt(first).getUTCDay(),days=calendarRangeLength(first,calendarAddDays(end,-1));
 return [...Array(leading).fill(''),...Array.from({length:days},(_,i)=>calendarAddDays(first,i)),...Array((7-((leading+days)%7))%7).fill('')];
}
const escapeAttr=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function dateCell(date,state,focus){
 if(!date)return '<span class="trip-range-blank" aria-hidden="true"></span>';
 const first=date===state.start,last=date===state.end,selected=Boolean(state.start&&(date===state.start||state.end&&date>=state.start&&date<=state.end));
 const classes=['trip-range-day',selected?'is-selected':'',first?'is-start':'',last?'is-end':'',first&&!state.end?'is-pending':'',selected&&!first&&!last?'is-between':''].filter(Boolean).join(' ');
 const descriptor=first&&last?'start and end date':first?'start date':last?'end date':selected?'within selected range':'';
 return '<button type="button" class="'+classes+'" data-trip-range-day="'+date+'" tabindex="'+(date===focus?'0':'-1')+'" aria-pressed="'+selected+'" aria-label="'+escapeAttr(longLabel(date)+(descriptor?', '+descriptor:''))+'"><span>'+Number(date.slice(-2))+'</span></button>';
}
export function calendarRangeMarkup(state){
 const cells=calendarRangeCells(state.month),focus=cells.includes(state.focus)?state.focus:cells.find(Boolean);
 const selectedDays=calendarRangeLength(state.start,state.end);
 const prompt=state.error||(!state.start?'Select your start date.':!state.end?'Now select your end date.':selectedDays===1?'1 day selected. Tap a date to choose a new range.':selectedDays+' days selected. Tap a date to choose a new range.');
 return '<input type="hidden" id="quickStartDate" value="'+(state.start||'')+'"><input type="hidden" id="quickEndDate" value="'+(state.end||'')+'"><div class="trip-range-selection"><div><small>Start</small><strong>'+(state.start?shortLabel(state.start):'Choose date')+'</strong></div><div><small>End</small><strong>'+(state.end?shortLabel(state.end):'Choose date')+'</strong></div><button type="button" class="trip-range-clear" data-trip-range-clear'+(!state.start?' disabled':'')+'>Clear</button></div><div class="trip-range-month-nav"><button type="button" data-trip-range-month="-1" aria-label="Previous month"><span aria-hidden="true">‹</span></button><strong id="tripRangeMonth">'+label(state.month,{month:'long',year:'numeric'})+'</strong><button type="button" data-trip-range-month="1" aria-label="Next month"><span aria-hidden="true">›</span></button></div><div class="trip-range-weekdays" aria-hidden="true">'+['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>'<span>'+d+'</span>').join('')+'</div><div class="trip-range-grid" role="group" aria-label="'+escapeAttr(label(state.month,{month:'long',year:'numeric'})+' calendar')+'">'+cells.map(d=>dateCell(d,state,focus)).join('')+'</div><p id="tripRangeStatus" class="trip-range-status'+(state.error?' is-error':'')+'" role="status" aria-live="polite">'+prompt+'</p>';
}
export function mountTripDateRange(container,start,end){
 let state=calendarRangeInitial(start,end);
 const save=container.parentElement?.querySelector('[data-action="quickDatesSave"]');
 const paint=(focusSelector='')=>{container.innerHTML=calendarRangeMarkup(state);if(save)save.disabled=!state.start||!state.end||Boolean(state.error);if(focusSelector)container.querySelector(focusSelector)?.focus({preventScroll:true});};
 const daySelector=date=>'[data-trip-range-day="'+date+'"]';
 const goTo=date=>{if(!validDay(date))return;state={...state,month:asMonth(date),focus:date};paint(daySelector(date));};
 container.addEventListener('click',event=>{
  const day=event.target.closest?.('[data-trip-range-day]'),month=event.target.closest?.('[data-trip-range-month]'),clear=event.target.closest?.('[data-trip-range-clear]');
  if(day){state=calendarRangeSelect(state,day.dataset.tripRangeDay);paint(daySelector(day.dataset.tripRangeDay));}
  else if(month){const n=Number(month.dataset.tripRangeMonth),next=calendarAddMonths(state.month,n);if(!validDay(next))return;state={...state,month:next,focus:next};paint('[data-trip-range-month="'+n+'"]');}
  else if(clear){state={...state,start:'',end:'',error:''};paint(daySelector(state.focus));}
 });
 container.addEventListener('keydown',event=>{
  const button=event.target.closest?.('[data-trip-range-day]');if(!button)return;
  const date=button.dataset.tripRangeDay;
  const offsets={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-dayAt(date).getUTCDay(),End:6-dayAt(date).getUTCDay()};
  if(Object.hasOwn(offsets,event.key)){event.preventDefault();goTo(calendarAddDays(date,offsets[event.key]));}
  else if(event.key==='PageUp'||event.key==='PageDown'){event.preventDefault();const next=calendarAddMonths(asMonth(date),event.key==='PageUp'?-1:1),last=calendarAddDays(calendarAddMonths(next,1),-1);goTo(next.slice(0,8)+String(Math.min(Number(date.slice(-2)),Number(last.slice(-2)))).padStart(2,'0'));}
 });
 paint();
}
