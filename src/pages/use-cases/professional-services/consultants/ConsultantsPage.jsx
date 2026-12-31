import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Professional & Business Services",
  industryPath:"/use-cases/professional-services",
  name:"Consultants",
  challenge:"Explaining expertise and qualifying leads",
  features:["Service pages", "Team profiles", "Consultation enquiries", "CRM connection"],
};

export default function ConsultantsPage(){
  return <BusinessTemplate {...content}/>;
}
