import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './event-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='event-websites');

export default function EventWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-event-websites"/>;
}
