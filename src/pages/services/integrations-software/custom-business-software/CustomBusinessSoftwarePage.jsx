import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './custom-business-software.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='custom-business-software');

export default function CustomBusinessSoftwarePage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-custom-business-software"/>;
}
