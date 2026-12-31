import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Gyms & Fitness Centres",
  challenge:"Turning visitors into trial and membership enquiries",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function GymsFitnessCentresPage(){
  return <BusinessTemplate {...content}/>;
}
