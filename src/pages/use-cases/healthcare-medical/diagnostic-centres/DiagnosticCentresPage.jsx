import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Diagnostic Centres",
  challenge:"Listing tests with preparation instructions",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function DiagnosticCentresPage(){
  return <BusinessTemplate {...content}/>;
}
