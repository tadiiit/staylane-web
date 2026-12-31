import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './business-automation.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='business-automation');

export default function BusinessAutomationPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-business-automation"/>;
}
