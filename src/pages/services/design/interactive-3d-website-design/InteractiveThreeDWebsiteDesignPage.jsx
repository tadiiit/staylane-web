import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './interactive-3d-website-design.css';

const division=divisions.find(d=>d.slug==='design');
const service=division.services.find(s=>s.slug==='interactive-3d-website-design');

export default function InteractiveThreeDWebsiteDesignPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-interactive-three-d-website-design"/>;
}
