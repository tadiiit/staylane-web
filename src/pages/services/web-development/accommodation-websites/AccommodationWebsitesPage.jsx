import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './accommodation-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='accommodation-websites');

export default function AccommodationWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-accommodation-websites"/>;
}
