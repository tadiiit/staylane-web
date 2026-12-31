import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Massage Centres",
  challenge:"Matching therapy type to therapist",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function MassageCentresPage(){
  return <BusinessTemplate {...content}/>;
}
