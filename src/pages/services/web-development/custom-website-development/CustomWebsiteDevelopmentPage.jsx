import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './custom-website-development.css';

const division=divisions.find(d=>d.slug==='web-development');
const service=division.services.find(s=>s.slug==='custom-website-development');

export default function CustomWebsiteDevelopmentPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-custom-website-development"/>;
}
