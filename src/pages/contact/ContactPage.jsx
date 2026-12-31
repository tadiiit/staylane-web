import {Directory,List,Cards,FAQSection,enquiry} from '../../components/common/blocks.jsx';
import ProjectEnquiryForm from '../../components/forms/ProjectEnquiryForm.jsx';
import {SITE} from '../../config/site.js';

export default function ContactPage(){
  return <Directory title="Contact StayLane" intro="Product, website, API, software and enterprise enquiries."><p>Email: <a href={'mailto:'+SITE.email}>{SITE.email}</a></p><ProjectEnquiryForm/></Directory>;
}
