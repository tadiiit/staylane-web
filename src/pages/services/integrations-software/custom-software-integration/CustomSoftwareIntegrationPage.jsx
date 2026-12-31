import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './custom-software-integration.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='custom-software-integration');

export default function CustomSoftwareIntegrationPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-custom-software-integration"/>;
}
