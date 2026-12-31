import {useState} from 'react';
import {slug,L} from '../../../utils/slug.js';
import A from '../../../components/common/A.jsx';
import './Resources.css';

function AI(){const styles={Coastal:'#1f6f86',Sunset:'#b4572f',Forest:'#2f6b45'},[s,setS]=useState('Coastal');
return <div className="three"><div className="card"><h3>Prompt</h3><p>“Create a boutique hotel website with a coastal theme, rooms, gallery, services and an enquiry form.”</p></div><div className="card"><div className="shot" style={{background:styles[s]}}>The Coastal Escape</div><div className="row">{L('Rooms, Services, Availability, Enquire').map(x=><small className="line" key={x}>{x}</small>)}</div></div><div className="card"><h3>Style</h3><div className="row" style={{marginTop:12}}>{Object.keys(styles).map(k=><button key={k} className={s===k?'pri':''} onClick={()=>setS(k)}>{k}</button>)}</div><p style={{marginTop:12}}>A concept preview. The AI builder is not yet available.</p></div></div>}

export default function Resources(){
  return <section className="w"><h3>Guides and knowledge</h3><div className="row pills plain">{L('Website development, Booking systems, Accommodation, Website integration, API integration, Business software, AI and automation').map(x=><A key={x} href="#resources">{x}</A>)}</div></section>;
}
