import {Link} from 'react-router-dom';
import Visual from './Visual.jsx';
import useSeo from '../../hooks/useSeo.js';
import {Breadcrumb,List,FAQSection,Cards,enquiry} from '../common/blocks.jsx';

export default function ServiceTemplate({division,service,prefix}){
  const {name,challenge,features,visual,slug}=service;
  const to=enquiry(name,division.name);
  useSeo(name,`${name} by StayLane: ${features.slice(0,3).join(', ').toLowerCase()} and more.`);
  const related=division.services.filter(s=>s.slug!==slug).slice(0,3);
  return <section className={'w '+prefix}>
    <Breadcrumb trail={[['Services','/services'],[division.name,'/services/'+division.slug],[name]]}/>
    <div className={'split '+prefix+'-hero'}><div><h1>{name}</h1><p>{challenge}. We plan and build around that problem.</p>
      <div className="row"><Link className="btn pri" to={to}>Discuss {name}</Link><a className="btn" href="#process">See the process</a></div></div><Visual type={visual} name={name}/></div>
    <h2 className="gap">What it covers</h2><div className="grid">{features.map(f=><div className="card" key={f}><h3>{f}</h3></div>)}</div>
    <div className="three" id="process"><List title="Process" items={['Understand the problem','Agree scope and design','Build and review','Test and hand over']}/><List title="Deliverables" items={['Agreed scope document',name+' work as scoped','Responsive testing','Handover notes']}/><List title="Example journey" items={['A visitor arrives with a need','Finds the right information','Takes action','Your team follows up']}/></div>
    <FAQSection items={[['What does it cost?','We quote after understanding your requirements.'],['What should I prepare?',`Describe the current problem (${challenge.toLowerCase()}), your goals and any existing systems.`]]}/>
    <h2 className="gap">Related services</h2><Cards list={related.map(s=>[s.name,s.challenge,`/services/${division.slug}/${s.slug}`])}/>
    <p className="gap"><Link className="btn pri" to={to}>Send an enquiry</Link></p>
  </section>;
}
