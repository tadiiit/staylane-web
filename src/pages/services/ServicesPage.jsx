import {Directory,List,Cards,FAQSection,enquiry} from '../../components/common/blocks.jsx';

export default function ServicesPage(){
  return <Directory title="Services" intro="Design, website development, integrations and custom software." list={[["Design Services", "UI/UX Design, Website Redesign, Responsive Website Design, Animated Website Design, 3D Configurator & Viewer, ", "/services/design"], ["Website Design & Development", "Accommodation Websites, Rental Websites, Service Business Websites, Yoga, Pilates & Fitness Websites, Cleaning", "/services/web-development"], ["API Integrations & Custom Software", "Third-Party API Integration, Custom API Development, StayLane API Integration, Custom Software Integration, Cu", "/services/integrations-software"]]}></Directory>;
}
