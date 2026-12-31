import {slug,L} from '../../../utils/slug.js';
import {SERV,items} from '../../../data/navigation/home.js';
import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import './ServicesOverview.css';

export default function ServicesOverview(){
  return <section className="w"><Head t="Technology built around your business."/><div className="three">{Object.keys(SERV).map(c=><A className="card" key={c} href={'#c-'+slug(c)}><h3>{c}</h3><Bullets a={items(c).slice(0,5).map(x=>x[0]).join(', ')}/></A>)}</div><p><A className="btn" href="#services">Explore our services</A></p></section>;
}
