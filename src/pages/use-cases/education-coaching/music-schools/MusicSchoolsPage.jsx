import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Music Schools",
  challenge:"Scheduling lessons, recitals and terms",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function MusicSchoolsPage(){
  return <BusinessTemplate {...content}/>;
}
