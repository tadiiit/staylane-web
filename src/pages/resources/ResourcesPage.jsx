import {Directory,List,Cards,FAQSection,enquiry} from '../../components/common/blocks.jsx';

export default function ResourcesPage(){
  return <Directory title="Resources" intro="Guides, articles, documentation and answers." list={[['Guides','Practical introductions','/resources/guides'],['Blog','Articles to come','/resources/blog'],['Documentation','Product and API documentation','/resources/documentation'],['FAQs','Common questions','/resources/faqs']]}></Directory>;
}
