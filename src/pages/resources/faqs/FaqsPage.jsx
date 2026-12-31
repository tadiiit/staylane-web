import {Directory,List,Cards,FAQSection,enquiry} from '../../../components/common/blocks.jsx';

export default function ResourcesFaqsPage(){
  return <Directory title="FAQs" intro="Common questions." trail={[['Resources','/resources'],["FAQs"]]}><FAQSection items={[['Do you only build accommodation websites?','No. We build for many industries.'],['Are payments included?','They are scoped separately.']]}/></Directory>;
}
