import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Fitness & Wellness",
  industryPath:"/use-cases/fitness-wellness",
  name:"Swimming Schools",
  challenge:"Matching children to ability levels and lanes",
  features:["Class timetable", "Instructor profiles", "Studio information", "Session enquiries"],
};

export default function SwimmingSchoolsPage(){
  return <BusinessTemplate {...content}/>;
}
