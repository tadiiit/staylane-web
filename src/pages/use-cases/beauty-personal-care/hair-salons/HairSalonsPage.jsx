import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Hair Salons",
  challenge:"Letting clients choose a stylist and length of visit",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function HairSalonsPage(){
  return <BusinessTemplate {...content}/>;
}
