import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Fitness Coaches",
  challenge:"Explaining online and in-person programmes",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function FitnessCoachesPage(){
  return <BusinessTemplate {...content}/>;
}
