import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Online Educators",
  challenge:"Explaining live and self-paced courses",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function OnlineEducatorsPage(){
  return <BusinessTemplate {...content}/>;
}
