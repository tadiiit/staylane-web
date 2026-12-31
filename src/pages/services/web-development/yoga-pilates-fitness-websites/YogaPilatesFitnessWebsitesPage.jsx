import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './yoga-pilates-fitness-websites.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='yoga-pilates-fitness-websites');

export default function YogaPilatesFitnessWebsitesPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-yoga-pilates-fitness-websites"/>;
}
