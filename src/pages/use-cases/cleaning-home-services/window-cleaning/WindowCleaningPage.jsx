import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Window Cleaning",
  challenge:"Planning repeat rounds by area and height",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function WindowCleaningPage(){
  return <BusinessTemplate {...content}/>;
}
