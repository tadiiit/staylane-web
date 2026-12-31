import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Professional & Business Services",
  industryPath:"/use-cases/professional-services",
  name:"Marketing Agencies",
  challenge:"Collecting goals and budgets",
  features:["Service pages", "Team profiles", "Consultation enquiries", "CRM connection"],
};

export default function MarketingAgenciesPage(){
  return <BusinessTemplate {...content}/>;
}
