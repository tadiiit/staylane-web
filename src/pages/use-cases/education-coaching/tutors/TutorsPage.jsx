import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Tutors",
  challenge:"Matching subject, level and lesson time",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function TutorsPage(){
  return <BusinessTemplate {...content}/>;
}
