import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Education & Coaching",
  industryPath:"/use-cases/education-coaching",
  name:"Training Institutes",
  challenge:"Presenting syllabi and intake dates",
  features:["Course catalogue", "Teacher profiles", "Lesson enquiries", "Registration"],
};

export default function TrainingInstitutesPage(){
  return <BusinessTemplate {...content}/>;
}
