import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Pilates Studios",
  challenge:"Separating mat, reformer and private sessions",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function PilatesStudiosPage(){
  return <BusinessTemplate {...content}/>;
}
