import {Directory,List,Cards,FAQSection,enquiry} from '../../components/common/blocks.jsx';
import ProjectEnquiryForm from '../../components/forms/ProjectEnquiryForm.jsx';

export default function EnterprisePage(){
  return <Directory title="Enterprise" intro="Technology for multi-property and multi-location organisations."><div className="three"><List title="Systems" items={['Multi-location systems','Custom software','Dashboards']}/><List title="Engineering" items={['API integrations','System modernisation','Technical consulting']}/></div><h2 className="gap">Enterprise enquiry</h2><ProjectEnquiryForm defaults={{category:'Enterprise',service:'Enterprise Solutions'}}/></Directory>;
}
