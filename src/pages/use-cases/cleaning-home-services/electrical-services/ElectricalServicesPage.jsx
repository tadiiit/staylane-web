import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Electrical Services",
  challenge:"Presenting credentials and inspection work",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function ElectricalServicesPage(){
  return <BusinessTemplate {...content}/>;
}
