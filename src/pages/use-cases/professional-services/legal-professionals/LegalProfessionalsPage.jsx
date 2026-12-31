import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Professional & Business Services",
  industryPath:"/use-cases/professional-services",
  name:"Legal Professionals",
  challenge:"Presenting practice areas with careful intake",
  features:["Service pages", "Team profiles", "Consultation enquiries", "CRM connection"],
};

export default function LegalProfessionalsPage(){
  return <BusinessTemplate {...content}/>;
}
