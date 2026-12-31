import {useState} from 'react';
import {Link} from 'react-router-dom';
import {industries} from '../../../data/industries/industries.js';
import {posters} from '../../../data/navigation/posters.js';

export default function UseCasesMenu(){
  const [slug,setSlug]=useState('healthcare-medical');
  const industry=industries.find(i=>i.slug===slug),poster=posters[slug];
  return <div className="uc-menu">
    <div className="uc-tabs">{industries.map(i=><button key={i.slug} aria-pressed={i.slug===slug} onClick={()=>setSlug(i.slug)} onMouseEnter={()=>setSlug(i.slug)} onFocus={()=>setSlug(i.slug)}>{i.name}</button>)}</div>
    <div className="uc-list">{industry.children.slice(0,7).map(c=><Link className="menu-item" key={c.slug} to={`/use-cases/${slug}/${c.slug}`}><b>{c.name}</b><span>{c.challenge}</span></Link>)}
      <Link to={'/use-cases/'+slug}>View all {industry.name} →</Link></div>
    <Link className="uc-poster" to={'/use-cases/'+slug} style={{background:poster.color}}>{poster.image?<img src={poster.image} alt={industry.name}/>:<span>{poster.text}</span>}</Link>
  </div>;
}
