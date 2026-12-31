import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Medical Clinics",
  challenge:"Helping patients find the right doctor and hours",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function MedicalClinicsPage(){
  return <BusinessTemplate {...content}/>;
}
