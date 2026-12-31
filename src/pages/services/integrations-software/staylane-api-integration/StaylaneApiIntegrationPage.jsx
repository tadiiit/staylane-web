import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './staylane-api-integration.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='staylane-api-integration');

export default function StaylaneApiIntegrationPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-staylane-api-integration"/>;
}
