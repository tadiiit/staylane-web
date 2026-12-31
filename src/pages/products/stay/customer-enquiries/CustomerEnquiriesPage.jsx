import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayCustomerEnquiriesPage(){
  return <Directory title={"Customer Enquiries"} intro={"Customer questions kept visible for follow-up."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Customer Enquiries"]]}><p><a className="btn pri" href={enquiry("Customer Enquiries",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
