import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Professional & Business Services",
  industryPath:"/use-cases/professional-services",
  name:"Accountants",
  challenge:"Separating filing, bookkeeping and advisory work",
  features:["Service pages", "Team profiles", "Consultation enquiries", "CRM connection"],
};

export default function AccountantsPage(){
  return <BusinessTemplate {...content}/>;
}
