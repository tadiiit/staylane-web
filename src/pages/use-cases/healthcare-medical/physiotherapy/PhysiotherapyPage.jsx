import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Healthcare & Medical",
  industryPath:"/use-cases/healthcare-medical",
  name:"Physiotherapy Centres",
  challenge:"Describing conditions treated and first visits",
  features:["Practitioner profiles", "Treatment information", "Clinic locations", "Appointment request forms"],
};

export default function PhysiotherapyPage(){
  return <BusinessTemplate {...content}/>;
}
