import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {submitEnquiry,mailtoLink} from '../../features/enquiries/submitEnquiry.js';
import {industries} from '../../data/industries/industries.js';
import './ProjectEnquiryForm.css';

const categories=['General','StayLane Product','Design Services','Website Design & Development','API Integrations & Custom Software','Enterprise'];
const extras={'StayLane Product':'Property type and number of units','Website Design & Development':'Current website, if any, and pages you need','API Integrations & Custom Software':'Which systems need to connect?','Enterprise':'Number of locations or business units'};

export default function ProjectEnquiryForm({defaults={}}){
  const [q]=useSearchParams();
  const [category,setCategory]=useState(q.get('category')||defaults.category||'General');
  const [state,setState]=useState({status:'idle'});
  const field=(name,label,props={})=><label>{label}<input name={name} {...props}/></label>;
  async function submit(e){
    e.preventDefault();
    const data={...Object.fromEntries(new FormData(e.target)),enquiryCategory:category,sourcePage:q.get('source')||document.referrer||window.location.pathname};
    setState({status:'loading'});
    try{await submitEnquiry(data);setState({status:'success'})}
    catch(err){setState({status:'error',message:err.message,link:mailtoLink(data)})}
  }
  return <form className="enquiry" onSubmit={submit}>
    <label>Enquiry category<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
    {field('serviceName','Required service or product',{required:true,defaultValue:q.get('service')||defaults.service||''})}
    {field('name','Full name',{required:true,autoComplete:'name'})}{field('businessName','Business name')}
    {field('email','Email',{required:true,type:'email',autoComplete:'email'})}{field('phone','Phone',{type:'tel'})}{field('country','Country',{required:true})}
    <label>Industry<select name="industry" defaultValue={q.get('industry')||''}><option value="">Select</option>{industries.map(i=><option key={i.slug}>{i.name}</option>)}</select></label>
    {field('businessCategory','Business category',{defaultValue:q.get('business')||''})}
    {extras[category]&&field('details',extras[category])}
    <label>Project description<textarea name="projectDescription" rows="4" required minLength={20}/></label>
    {field('budgetRange','Budget range')}
    <label>Preferred contact method<select name="preferredContactMethod"><option>Email</option><option>Phone</option></select></label>
    <button className="pri" disabled={state.status==='loading'}>{state.status==='loading'?'Sending…':'Send enquiry'}</button>
    <p role="status">{state.status==='success'&&'Your enquiry was received.'}{state.status==='error'&&<>{state.message} <a href={state.link}>Send it by email instead</a></>}</p>
  </form>;
}
