import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Coaching Centres",
  challenge:"Organising batches and admissions",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function CoachingCentresPage(){
  return <BusinessTemplate {...content}/>;
}
