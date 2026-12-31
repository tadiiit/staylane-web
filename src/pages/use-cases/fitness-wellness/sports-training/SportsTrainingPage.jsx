import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Sports Training Centres",
  challenge:"Scheduling coached squads and courts",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function SportsTrainingPage(){
  return <BusinessTemplate {...content}/>;
}
