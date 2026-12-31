import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './beauty-salon-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='beauty-salon-websites');

export default function BeautySalonWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-beauty-salon-websites"/>;
}
