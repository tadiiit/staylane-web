import {Link} from 'react-router-dom';
import {divisions} from '../../../data/services/services.js';

export default function ServicesMenu(){
  return <div className="menu-cols">{divisions.map(d=><div key={d.slug}><Link className="menu-head" to={'/services/'+d.slug}>{d.name}</Link>
    {d.services.filter(s=>!s.other).slice(0,7).map(s=><Link className="menu-item" key={s.slug} to={`/services/${d.slug}/${s.slug}`}><b>{s.name}</b></Link>)}
    {d.slug==='web-development'&&<Link className="menu-item" to="/services/web-development/other-websites"><b>Other websites →</b></Link>}</div>)}</div>;
}
