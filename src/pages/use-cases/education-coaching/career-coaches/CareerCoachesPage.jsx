import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Career Coaches",
  challenge:"Framing a first consultation",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function CareerCoachesPage(){
  return <BusinessTemplate {...content}/>;
}
