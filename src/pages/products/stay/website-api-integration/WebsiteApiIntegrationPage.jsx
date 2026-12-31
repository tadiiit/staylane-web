import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayWebsiteApiIntegrationPage(){
  return <Directory title={"Website & API Integration"} intro={"Connect your website through supported StayLane APIs."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Website & API Integration"]]}><p><a className="btn pri" href={enquiry("Website & API Integration",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
