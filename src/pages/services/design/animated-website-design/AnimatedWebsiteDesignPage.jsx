import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './animated-website-design.css';

const division=divisions.find(d=>d.slug==='design');
const service=division.services.find(s=>s.slug==='animated-website-design');

export default function AnimatedWebsiteDesignPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-animated-website-design"/>;
}
