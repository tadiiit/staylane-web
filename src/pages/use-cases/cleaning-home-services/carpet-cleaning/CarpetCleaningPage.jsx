import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Carpet Cleaning",
  challenge:"Pricing by room, fabric and stain",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function CarpetCleaningPage(){
  return <BusinessTemplate {...content}/>;
}
