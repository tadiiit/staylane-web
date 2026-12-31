import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './website-redesign.css';

const division=divisions.find(d=>d.slug==='design');
const service=division.services.find(s=>s.slug==='website-redesign');

export default function WebsiteRedesignPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-website-redesign"/>;
}
