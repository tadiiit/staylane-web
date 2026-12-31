import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayRoomUnitManagementPage(){
  return <Directory title={"Room & Unit Management"} intro={"Rooms and rentable units, capacity and unit details."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Room & Unit Management"]]}><p><a className="btn pri" href={enquiry("Room & Unit Management",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
