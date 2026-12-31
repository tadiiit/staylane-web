import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './cleaning-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='cleaning-websites');

export default function CleaningWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-cleaning-websites"/>;
}
