import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './corporate-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='corporate-websites');

export default function CorporateWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-corporate-websites"/>;
}
