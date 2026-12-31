import {useState} from 'react';
import {slug} from '../../utils/slug.js';
import A from './A.jsx';
import './WebsitePortfolio.css';
const SHOW=[
['stays','Stays','Accommodation website','#2a6f86,#0f3142','M0 75L20 55 35 66 60 40 100 72V100H0Z','Hotels, Resorts, Villas, Boutique Stays'],
['booking','Booking','Accommodation booking website','#5560c9,#20245c','M15 45H85V90H15ZM15 58H85M32 45V30M68 45V30','Guest Houses, Serviced Apartments, Hostels'],
['aurevia','Wellness','Wellness and Pilates website','#b98597,#4d2f45','M50 30a9 9 0 1 0 .1 0M20 85Q50 45 80 85ZM10 92H90','Pilates Studios, Yoga Studios, Wellness Studios'],
['javelinahollows','Vacation','Vacation rental website','#d28a4c,#5e2b17','M0 82Q30 60 55 78T100 70V100H0ZM72 76V45M72 62H63V52M72 56H82V46','Vacation Rentals, Holiday Homes, Cottages & Cabins'],
['painting','Painting','Painting and home services website','#4f9466,#183b29','M20 30H70V46H20ZM70 38H80V60H48V70M43 70H53V92H43Z','Painting Businesses, Home Repair Businesses, Residential Cleaning']];

function Work({only}){
const list=['aurevia','booking','stays','painting','javelinahollows'].filter(id=>!only||only.includes(id)).map(id=>SHOW.find(s=>s[0]===id)),[on,setOn]=useState(Math.max(0,list.findIndex(s=>s[0]==='stays'))),cur=list[on];
return <div className="show"><div className="panels">{list.map(([id,short,name,c,p],i)=><div key={id} className={'panel'+(i===on?' on':'')} style={{background:`linear-gradient(160deg,${c})`}} onMouseEnter={()=>setOn(i)}>
<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d={p} fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.35)" strokeWidth=".8"/></svg>
<button aria-expanded={i===on} onClick={()=>setOn(i)}>{short}</button>
{i===on&&<div className="info"><p>{name}</p><A className="btn" target="_blank" rel="noopener" href={`https://${id}.staylane.online`}>View live website</A></div>}</div>)}</div>
<div className="row center pills">{cur[5].split(', ').map(n=><A key={n} href={'#b-'+slug(n)}>{n}</A>)}</div></div>}

export default Work;
