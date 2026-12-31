import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Residential Cleaning",
  challenge:"Quoting by home size and visit frequency",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function ResidentialCleaningPage(){
  return <BusinessTemplate {...content}/>;
}
