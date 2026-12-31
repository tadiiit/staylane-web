import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './healthcare-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='healthcare-websites');

export default function HealthcareWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-healthcare-websites"/>;
}
