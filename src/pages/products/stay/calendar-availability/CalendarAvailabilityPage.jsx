import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayCalendarAvailabilityPage(){
  return <Directory title={"Calendar & Availability"} intro={"Availability, bookings and blocked dates."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Calendar & Availability"]]}><p><a className="btn pri" href={enquiry("Calendar & Availability",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
