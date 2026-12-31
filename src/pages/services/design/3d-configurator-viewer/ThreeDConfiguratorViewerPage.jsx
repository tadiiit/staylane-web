import ServiceTemplate from '../../../../components/services/ServiceTemplate.jsx';
import {divisions} from '../../../../data/services/services.js';

import './3d-configurator-viewer.css';

const division=divisions.find(d=>d.slug==='design');
const service=division.services.find(s=>s.slug==='3d-configurator-viewer');

export default function ThreeDConfiguratorViewerPage(){
  return <ServiceTemplate division={division} service={service} prefix="svc-three-d-configurator-viewer"/>;
}
