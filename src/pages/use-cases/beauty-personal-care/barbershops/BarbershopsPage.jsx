import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Barbershops",
  challenge:"Handling walk-ins alongside booked chairs",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function BarbershopsPage(){
  return <BusinessTemplate {...content}/>;
}
