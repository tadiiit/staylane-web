import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Plumbing Services",
  challenge:"Separating emergencies from planned work",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function PlumbingPage(){
  return <BusinessTemplate {...content}/>;
}
