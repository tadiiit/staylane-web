import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './responsive-website-design.css';

const division=divisions.find(d=>d.slug==='design');
const service=division.services.find(s=>s.slug==='responsive-website-design');

export default function ResponsiveWebsiteDesignPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-responsive-website-design"/>;
}
