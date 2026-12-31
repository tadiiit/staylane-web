import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './custom-api-development.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='custom-api-development');

export default function CustomApiDevelopmentPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-custom-api-development"/>;
}
