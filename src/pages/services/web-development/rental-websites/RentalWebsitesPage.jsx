import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './rental-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='rental-websites');

export default function RentalWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-rental-websites"/>;
}
