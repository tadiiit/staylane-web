import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Directory,enquiry} from '../../components/common/blocks.jsx';
import {SITE} from '../../config/site.js';
import {products} from './plans.js';
import './pricing.css';

export default function PricingPage(){
  const [key,setKey]=useState('booking');
  const product=products[key];
  return <Directory title="Pricing" intro="Choose a product to compare its plans. Prices and limits will be published once confirmed.">
    <div className="pricing-switch" role="group" aria-label="Product">{Object.entries(products).map(([k,p])=><button key={k} aria-pressed={key===k} className={key===k?'pri':''} onClick={()=>setKey(k)}>{p.label}</button>)}</div>
    <p className="pricing-note">{product.note}</p>
    <div className="pricing-grid">{product.plans.map(([name,audience,points])=><div className="card pricing-plan" key={name}><h3>{name}</h3><p>{audience}</p><ul>{points.map(x=><li key={x}>{x}</li>)}</ul>
      {name==='Free'?<a className="btn pri" href={SITE.register}>Start free</a>:<Link className="btn" to={enquiry(`${product.label}: ${name}`,'StayLane Product')}>Ask about {name}</Link>}</div>)}</div>
    <section className="pricing-enterprise"><div><h2>Enterprise</h2><p>Multiple locations, custom integrations, access control and onboarding, scoped to your organisation.</p></div><Link className="btn pri" to={enquiry(`${product.label}: Enterprise`,'Enterprise')}>Contact sales</Link></section>
    <p>Website design and development are quoted separately. <Link to="/services">See services</Link></p>
  </Directory>;
}
