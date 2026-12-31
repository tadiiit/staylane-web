import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Cleaning & Home Services",
  industryPath:"/use-cases/cleaning-home-services",
  name:"Property Maintenance",
  challenge:"Logging requests across several properties",
  features:["Service packages", "Service areas", "Quote requests", "Before-and-after gallery"],
};

export default function PropertyMaintenancePage(){
  return <BusinessTemplate {...content}/>;
}
