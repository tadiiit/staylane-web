import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Dental Clinics",
  challenge:"Explaining treatments, check-ups and urgent visits",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function DentalClinicsPage(){
  return <BusinessTemplate {...content}/>;
}
