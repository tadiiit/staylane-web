import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Dance Studios",
  challenge:"Grouping classes by age, style and term",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function DanceStudiosPage(){
  return <BusinessTemplate {...content}/>;
}
