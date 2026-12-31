import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Telehealth",
  challenge:"Explaining remote consultations and how to join",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function TelehealthPage(){
  return <BusinessTemplate {...content}/>;
}
