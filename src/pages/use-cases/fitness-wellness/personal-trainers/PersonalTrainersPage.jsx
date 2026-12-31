import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Personal Trainers",
  challenge:"Showing method, availability and travel area",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function PersonalTrainersPage(){
  return <BusinessTemplate {...content}/>;
}
