import {Link} from 'react-router-dom';
import useSeo from '../../hooks/useSeo.js';

export const Breadcrumb=({trail})=><nav aria-label="Breadcrumb" className="crumb"><Link to="/">Home</Link>{trail.map(([n,to])=><span key={n}> / {to?<Link to={to}>{n}</Link>:n}</span>)}</nav>;
export const Cards=({list})=><div className="grid">{list.map(([t,d,to])=><Link className="card" key={to} to={to}><h3>{t}</h3><p>{d}</p></Link>)}</div>;
export const List=({title,items})=><div className="card"><h3>{title}</h3><ul>{items.map(x=><li key={x}>{x}</li>)}</ul></div>;
export const FAQSection=({items})=><><h2 className="gap">Questions</h2>{items.map(([q,a])=><details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}</>;
export const enquiry=(service,category,extra={})=>'/contact?'+new URLSearchParams({service,category,...extra});
export function Directory({title,intro,list,trail,children}){
  useSeo(title,intro);
  return <section className="w"><Breadcrumb trail={trail||[[title]]}/><h1>{title}</h1><p>{intro}</p>{list&&<Cards list={list}/>}{children}</section>;
}
