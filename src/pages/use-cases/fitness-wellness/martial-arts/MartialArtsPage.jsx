import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Martial Arts Academies",
  challenge:"Presenting grades, age groups and trial classes",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function MartialArtsPage(){
  return <BusinessTemplate {...content}/>;
}
