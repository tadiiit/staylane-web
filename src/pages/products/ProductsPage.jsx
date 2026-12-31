import {Directory,List,Cards,FAQSection,enquiry} from '../../components/common/blocks.jsx';

export default function ProductsPage(){
  return <Directory title="Products" intro="Software StayLane provides." list={[['StayLane Booking Platform','Stays, services, add-ons, availability and enquiries.','/products/stay']]}></Directory>;
}
