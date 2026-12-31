import {useState} from 'react';
import {L} from '../../utils/slug.js';
import {load,save,day} from '../../utils/storage.js';
import useSeo from '../../hooks/useSeo.js';

const UNITS={'Garden Room':[3500,2],'Sea View Suite':[6200,3],'Family Cottage':[8800,5]};

const EXTRA={'Airport pickup':1200,'Breakfast':600,'Spa session':2500};

const SLOTS=L('09:30, 11:00, 14:15, 16:30'), EVENTS={'Sunrise yoga, 10 January':8,'Cooking class, 16 January':6};

function Booking(){
useSeo('Booking demo','Try a sample stay, service or event request.');
const [tab,setTab]=useState('Stay'),[all,setAll]=useState(()=>load('sl-book',[])),[f,setF]=useState({unit:'Garden Room',guests:1,extras:[],time:'',event:Object.keys(EVENTS)[0]}),[msg,setMsg]=useState('');
const set=(k,v)=>{setF({...f,[k]:v});setMsg('')};
const input=(k,label,type,p={})=><label>{label}<input type={type} value={f[k]||''} onChange={e=>set(k,e.target.value)} required {...p}/></label>;
const nights=f.in&&f.out?(new Date(f.out)-new Date(f.in))/864e5:0;
const total=nights>0?nights*UNITS[f.unit][0]+f.extras.reduce((s,x)=>s+EXTRA[x],0):0;
const taken=t=>all.some(b=>b.type==='Service'&&b.date===f.date&&b.time===t);
const left=e=>EVENTS[e]-all.filter(b=>b.event===e).reduce((s,b)=>s+ +b.guests,0);
const submit=e=>{e.preventDefault();let b={id:'SL'+Date.now().toString().slice(-6),type:tab,name:f.name,email:f.email};
if(tab==='Stay'){if(nights<1)return setMsg('Choose a check-out date after check-in.');if(f.guests>UNITS[f.unit][1])return setMsg(`${f.unit} holds up to ${UNITS[f.unit][1]} guests.`);if(all.some(x=>x.unit===f.unit&&f.in<x.out&&f.out>x.in))return setMsg('That unit is already requested for those dates. Pick other dates or another unit.');Object.assign(b,{unit:f.unit,in:f.in,out:f.out,info:`${f.unit}, ${f.in} to ${f.out}, ₹${total}${f.extras.length?', with '+f.extras.join(', '):''}`})}
else if(tab==='Service'){if(!f.date||!f.time||taken(f.time))return setMsg('Choose a date and a free time.');Object.assign(b,{date:f.date,time:f.time,info:`Appointment ${f.date} at ${f.time}`})}
else{if(f.guests>left(f.event))return setMsg('Not enough seats left.');Object.assign(b,{event:f.event,guests:f.guests,info:`${f.event}, ${f.guests} seat(s)`})}
const next=[...all,b];setAll(next);save('sl-book',next);setF({...f,time:''});setMsg(`Demo request ${b.id} saved on this device. It is not a confirmed or paid booking.`)};
const cancel=id=>{const n=all.filter(b=>b.id!==id);setAll(n);save('sl-book',n)};
return <section className="w"><h1>Book a demo stay, service or event</h1><p>Sample rooms and prices. Availability is checked against requests saved in this browser.</p>
<div className="row" style={{marginTop:20}}>{L('Stay, Service, Event').map(t=><button key={t} className={tab===t?'pri':''} onClick={()=>{setTab(t);setMsg('')}}>{t}</button>)}</div>
<div className="split"><form className="ui" onSubmit={submit}>
{tab==='Stay'&&<><label>Room or unit<select value={f.unit} onChange={e=>set('unit',e.target.value)}>{Object.entries(UNITS).map(([n,[p,c]])=><option key={n} value={n}>{n}: ₹{p} a night, up to {c}</option>)}</select></label>{input('in','Check-in','date',{min:day()})}{input('out','Check-out','date',{min:f.in||day()})}{input('guests','Guests','number',{min:1})}{Object.entries(EXTRA).map(([n,p])=><label key={n}><input type="checkbox" style={{width:'auto'}} checked={f.extras.includes(n)} onChange={e=>set('extras',e.target.checked?[...f.extras,n]:f.extras.filter(x=>x!==n))}/> {n} ₹{p}</label>)}<h3>Total ₹{total}</h3></>}
{tab==='Service'&&<>{input('date','Date','date',{min:day()})}<div className="row">{SLOTS.map(t=><button type="button" key={t} disabled={taken(t)} className={f.time===t?'pri':''} onClick={()=>set('time',t)}>{t}{taken(t)?' taken':''}</button>)}</div></>}
{tab==='Event'&&<><label>Session<select value={f.event} onChange={e=>set('event',e.target.value)}>{Object.keys(EVENTS).map(n=><option key={n} value={n}>{n} ({left(n)} seats left)</option>)}</select></label>{input('guests','Seats','number',{min:1})}</>}
{input('name','Your name','text')}{input('email','Email','email')}<button className="pri">Request booking</button><p role="status">{msg}</p></form>
<div><h3>Your requests</h3>{all.length?all.map(b=><div className="card" key={b.id} style={{marginTop:12}}><b>{b.id}, pending</b><p>{b.info}</p><p>{b.name}</p><button onClick={()=>cancel(b.id)}>Cancel request</button></div>):<p>No requests yet. Make one with the form.</p>}</div></div></section>}

export default Booking;
