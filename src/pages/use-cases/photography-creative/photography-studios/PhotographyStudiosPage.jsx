import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Photography & Creative",
  industryPath:"/use-cases/photography-creative",
  name:"Photography Studios",
  challenge:"Selling sessions and studio time",
  features:["Portfolio galleries", "Packages", "Date enquiries", "Consultation requests"],
};

export default function PhotographyStudiosPage(){
  return <BusinessTemplate {...content}/>;
}
