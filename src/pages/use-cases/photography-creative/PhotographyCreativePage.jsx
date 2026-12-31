import {Directory,List,Cards,FAQSection,enquiry} from '../../../components/common/blocks.jsx';

export default function UseCasesPhotographyCreativePage(){
  return <Directory title={"Photography & Creative"} intro={"Websites and software for photography & creative businesses."} trail={[['Use Cases','/use-cases'],["Photography & Creative"]]} list={[["Wedding Photographers", "Checking a date and comparing coverage packages", "/use-cases/photography-creative/wedding-photographers"], ["Photography Studios", "Selling sessions and studio time", "/use-cases/photography-creative/photography-studios"], ["Videographers", "Showing reels and scoping edit work", "/use-cases/photography-creative/videographers"], ["Production Companies", "Qualifying larger briefs and crews", "/use-cases/photography-creative/production-companies"], ["Equipment Rental Businesses", "Listing kit with rental periods and deposits", "/use-cases/photography-creative/equipment-rental"]]}></Directory>;
}
