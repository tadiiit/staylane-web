import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayEventManagementPage(){
  return <Directory title={"Event Management"} intro={"Events and experiences. Availability of this module is still to be verified."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Event Management"]]}><p><a className="btn pri" href={enquiry("Event Management",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
