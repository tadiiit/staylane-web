import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './photography-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='photography-websites');

export default function PhotographyWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-photography-websites"/>;
}
