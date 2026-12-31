import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Language Schools",
  challenge:"Placing learners by level and schedule",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function LanguageSchoolsPage(){
  return <BusinessTemplate {...content}/>;
}
