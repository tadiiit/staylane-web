import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './ui-ux-design.css';

const division=divisions.find(d=>d.slug==='design');
const service=division.services.find(s=>s.slug==='ui-ux-design');

export default function UiUxDesignPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-ui-ux-design"/>;
}
