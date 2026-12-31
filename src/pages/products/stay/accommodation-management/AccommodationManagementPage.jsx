import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayAccommodationManagementPage(){
  return <Directory title={"Accommodation Management"} intro={"Properties, descriptions, images, amenities and pricing."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Accommodation Management"]]}><p><a className="btn pri" href={enquiry("Accommodation Management",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
