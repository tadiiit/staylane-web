import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Professional & Business Services",
  industryPath:"/use-cases/professional-services",
  name:"Financial Advisors",
  challenge:"Stating services and arranging reviews",
  features:["Service pages", "Team profiles", "Consultation enquiries", "CRM connection"],
};

export default function FinancialAdvisorsPage(){
  return <BusinessTemplate {...content}/>;
}
