import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './service-business-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='service-business-websites');

export default function ServiceBusinessWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-service-business-websites"/>;
}
