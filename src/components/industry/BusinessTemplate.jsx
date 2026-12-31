import {Link} from 'react-router-dom';
import {Directory,List,FAQSection,enquiry} from '../common/blocks.jsx';

export default function BusinessTemplate({industry,industryPath,name,challenge,features}){
  const to=enquiry('Website for '+name,'Website Design & Development',{industry,business:name});
  return <Directory title={'Websites and software for '+name} intro={challenge+'.'} trail={[['Use Cases','/use-cases'],[industry,industryPath],[name]]}>
    <div className="split"><div className="ui"><h3>{name}: example layout</h3>{features.map(f=><div className="line" key={f}>{f}</div>)}<p>Illustrative interface.</p></div>
      <div><p>We plan your website around this need: {challenge.toLowerCase()}.</p><Link className="btn pri" to={to}>Enquire for {name}</Link></div></div>
    <div className="three"><List title="Customer journey" items={['Finds your business','Explores '+features[0].toLowerCase(),'Sends a request','Your team replies']}/><List title="Integrations to consider" items={['Booking or enquiry system','Email','Payments, where needed']}/><List title="Deliverables" items={['Responsive website','Enquiry form','Content structure','Handover']}/></div>
    <FAQSection items={[['Is this ready made?','We adapt a base or build to your needs, agreed before work starts.'],['How is it priced?','We quote after discussing your requirements.']]}/>
  </Directory>;
}
