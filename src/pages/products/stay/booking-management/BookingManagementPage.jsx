import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayBookingManagementPage(){
  return <Directory title={"Booking Management"} intro={"Review booking requests and their status."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Booking Management"]]}><p><a className="btn pri" href={enquiry("Booking Management",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
