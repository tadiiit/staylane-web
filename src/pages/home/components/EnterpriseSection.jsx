import {slug,L} from '../../../utils/slug.js';
import A from '../../../components/common/A.jsx';
import './EnterpriseSection.css';

export default function EnterpriseSection(){
  return <section className="band"><div className="w split"><div><h2>Technology that scales with your business.</h2><p>Tailored software and integrations for multi-location and complex operations.</p><p><A className="btn pri" href="#enterprise">Discuss an enterprise project</A> <A className="btn" href="#contact">Contact our team</A></p></div><div className="nodes">{L('Location A, Location B, Location C').map(x=><span className="card" key={x}>{x}</span>)}<span className="card hub">Central dashboard</span>{L('CRM, Website, Payments').map(x=><span className="card" key={x}>{x}</span>)}</div></div></section>;
}
