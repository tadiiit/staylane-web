import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './ecommerce-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='ecommerce-websites');

export default function EcommerceWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-ecommerce-websites"/>;
}
