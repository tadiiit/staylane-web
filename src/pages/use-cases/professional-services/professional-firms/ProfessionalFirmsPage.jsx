import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Professional & Business Services",
  industryPath:"/use-cases/professional-services",
  name:"Professional Service Firms",
  challenge:"Organising several teams and offices",
  features:["Service pages", "Team profiles", "Consultation enquiries", "CRM connection"],
};

export default function ProfessionalFirmsPage(){
  return <BusinessTemplate {...content}/>;
}
