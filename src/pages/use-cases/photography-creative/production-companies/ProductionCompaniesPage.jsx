import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Photography & Creative",
  industryPath:"/use-cases/photography-creative",
  name:"Production Companies",
  challenge:"Qualifying larger briefs and crews",
  features:["Portfolio galleries", "Packages", "Date enquiries", "Consultation requests"],
};

export default function ProductionCompaniesPage(){
  return <BusinessTemplate {...content}/>;
}
