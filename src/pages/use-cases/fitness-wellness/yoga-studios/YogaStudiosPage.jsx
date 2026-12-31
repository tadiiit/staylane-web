import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Yoga Studios",
  challenge:"Helping newcomers pick the right class level",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function YogaStudiosPage(){
  return <BusinessTemplate {...content}/>;
}
