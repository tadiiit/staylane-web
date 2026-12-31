import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayServiceManagementPage(){
  return <Directory title={"Service Management"} intro={"Your service catalogue with descriptions and prices."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Service Management"]]}><p><a className="btn pri" href={enquiry("Service Management",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
