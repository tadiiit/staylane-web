import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Deep Cleaning",
  challenge:"Estimating one-off jobs from condition and size",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function DeepCleaningPage(){
  return <BusinessTemplate {...content}/>;
}
