import {Directory,List,Cards,FAQSection,enquiry} from '../../../../components/common/blocks.jsx';

export default function ServicesWebDevelopmentOtherWebsitesPage(){
  return <Directory title="Other websites" intro="More types of website we build." trail={[['Services','/services'],['Website Design & Development','/services/web-development'],['Other websites']]} list={[["Beauty Salon Websites", "Treatments, Price list, Staff", "/services/web-development/beauty-salon-websites"], ["Photography Websites", "Galleries, Packages, Date enquiry", "/services/web-development/photography-websites"], ["E-commerce Websites", "Storefront, Categories, Search and filters", "/services/web-development/ecommerce-websites"], ["Corporate Websites", "Company, Services, Team", "/services/web-development/corporate-websites"], ["Custom Website Development", "Frontend, Backend, Database", "/services/web-development/custom-website-development"]]}></Directory>;
}
