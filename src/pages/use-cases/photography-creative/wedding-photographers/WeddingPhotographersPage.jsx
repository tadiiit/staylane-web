import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Photography & Creative",
  industryPath:"/use-cases/photography-creative",
  name:"Wedding Photographers",
  challenge:"Checking a date and comparing coverage packages",
  features:["Portfolio galleries", "Packages", "Date enquiries", "Consultation requests"],
};

export default function WeddingPhotographersPage(){
  return <BusinessTemplate {...content}/>;
}
