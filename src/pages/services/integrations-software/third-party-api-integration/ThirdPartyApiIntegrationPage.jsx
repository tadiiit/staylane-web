import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './third-party-api-integration.css';

const division=divisions.find(d=>d.slug==='integrations-software');
const service=division.services.find(s=>s.slug==='third-party-api-integration');

export default function ThirdPartyApiIntegrationPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-third-party-api-integration"/>;
}
