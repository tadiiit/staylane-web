import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Wellness Studios",
  challenge:"Organising mixed therapies and practitioners",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function WellnessStudiosPage(){
  return <BusinessTemplate {...content}/>;
}
