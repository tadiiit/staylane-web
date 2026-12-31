import {useState} from 'react';
import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import {SITE} from '../../../config/site.js';
const REG=SITE.register;
import './BookingPlatform.css';

function Dash(){const [v,setV]=useState('Overview');
const rows={Overview:['Sea View Suite, 3 to 5 Jan, request pending','Garden Room, enquiry awaiting reply','Family Cottage, 9 to 12 Jan, upcoming'],Bookings:['SL-1042 Sea View Suite, pending','SL-1041 Family Cottage, approved'],Enquiries:['Late check-in question, new','Airport pickup question, replied'],Stays:['The Coastal Escape, 3 units','Hill Cottage, 1 unit'],Services:['Breakfast, ready to book','Airport pickup, ready to book']};
return <div className="dash ui"><aside>{Object.keys(rows).map(k=><button key={k} className={v===k?'pri':''} onClick={()=>setV(k)}>{k}</button>)}</aside><div><h3>Your business at a glance</h3><p><small>Sample dashboard data for illustration</small></p>
<div className="stats">{[['128','Bookings','+12.8%'],['24','Enquiries','Needs attention'],['18','Active stays','Across your store'],['09','Services','Ready to book']].map(([n,a,b])=><div key={a}><b>{n}</b><span>{a}</span><small>{b}</small></div>)}</div>
{rows[v].map(x=><div className="line" key={x}>{x}</div>)}<div className="cal" aria-label="Sample availability: shaded days are booked">{Array.from({length:21},(_,i)=><i key={i} className={[2,3,4,8,9,15].includes(i)?'bk':''}>{i+1}</i>)}</div></div></div>}

export default function BookingPlatform(){
  return <section className="w"><Head t="Manage your bookings. Grow your business." d="Stays, services, add-ons, availability, bookings and enquiries in one workspace. Built for independent operators and growing teams."/><div className="row" style={{marginBottom:24}}><A className="btn pri" href={REG} target="_blank" rel="noopener">Get started</A><A className="btn" href="https://staylane.online/explore" target="_blank" rel="noopener">Explore platform</A></div><Dash/></section>;
}
