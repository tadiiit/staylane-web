import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ProductsStayAddonManagementPage(){
  return <Directory title={"Add-on Management"} intro={"Optional extras offered alongside a stay."} trail={[['Products','/products'],['StayLane Stay','/products/stay'],["Add-on Management"]]}><p><a className="btn pri" href={enquiry("Add-on Management",'StayLane Product')}>Ask about this module</a></p></Directory>;
}
