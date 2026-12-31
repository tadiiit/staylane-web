import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Meditation Centres",
  challenge:"Welcoming first-timers to scheduled sittings",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function MeditationCentresPage(){
  return <BusinessTemplate {...content}/>;
}
