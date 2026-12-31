import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Single Practices",
  challenge:"One practitioner who needs simple appointment requests",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function SinglePracticesPage(){
  return <BusinessTemplate {...content}/>;
}
