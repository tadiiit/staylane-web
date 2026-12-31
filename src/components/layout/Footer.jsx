import {Link} from 'react-router-dom';
import {SITE} from '../../config/site.js';
import {industries} from '../../data/industries/industries.js';
import {divisions} from '../../data/services/services.js';
import './Footer.css';

const col=(title,list)=><div key={title}><h3>{title}</h3>{list.map(([n,to])=><Link key={to} to={to}>{n}</Link>)}</div>;

export default function Footer(){
  return <footer><div className="w"><Link className="logo" to="/">StayLane</Link><p>Websites, software and business systems.</p>
    <div className="eco" style={{margin:'28px 0'}}>
      {col('Products',[['StayLane Booking Platform','/products/stay'],['Booking demo','/book']])}
      {col('Use Cases',industries.map(i=>[i.name,'/use-cases/'+i.slug]))}
      {col('Services',divisions.map(d=>[d.name,'/services/'+d.slug]))}
      {col('Resources',[['Guides','/resources/guides'],['Blog','/resources/blog'],['Documentation','/resources/documentation'],['FAQs','/resources/faqs']])}
      {col('Company',[['About','/about'],['Enterprise','/enterprise'],['Contact','/contact'],['Log In','/login']])}
    </div>
    <p>General, sales and support: <a href={'mailto:'+SITE.email}>{SITE.email}</a></p><p>© {new Date().getFullYear()} StayLane</p>
  </div></footer>;
}
