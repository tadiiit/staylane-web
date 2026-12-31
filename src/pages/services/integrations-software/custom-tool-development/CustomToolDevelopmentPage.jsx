import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './custom-tool-development.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='custom-tool-development');

export default function CustomToolDevelopmentPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-custom-tool-development"/>;
}
