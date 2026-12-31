import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Commercial Cleaning",
  challenge:"Scoping contracts and out-of-hours access",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function CommercialCleaningPage(){
  return <BusinessTemplate {...content}/>;
}
