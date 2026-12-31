import {Directory,List,Cards,FAQSection,enquiry} from '../../components/common/blocks.jsx';

export default function AboutPage(){
  return <Directory title="About StayLane" intro="Helping businesses build stronger digital experiences and smarter operations through websites, software and technology."><div className="three"><List title="What we offer" items={['Booking platform','Websites','APIs and custom software']}/><List title="How we work" items={['Understand','Plan','Build','Launch and improve']}/></div></Directory>;
}
