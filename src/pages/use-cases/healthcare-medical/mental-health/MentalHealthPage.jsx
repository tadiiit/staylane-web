import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Mental Health",
  challenge:"Private, calm enquiries before a first session",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function MentalHealthPage(){
  return <BusinessTemplate {...content}/>;
}
