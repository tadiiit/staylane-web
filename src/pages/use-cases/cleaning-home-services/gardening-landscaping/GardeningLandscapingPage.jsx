import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Gardening & Landscaping",
  challenge:"Balancing seasonal upkeep and design projects",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function GardeningLandscapingPage(){
  return <BusinessTemplate {...content}/>;
}
