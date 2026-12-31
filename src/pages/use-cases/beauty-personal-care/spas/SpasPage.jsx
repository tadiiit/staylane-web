import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Spas",
  challenge:"Selling rituals, packages and gift visits",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function SpasPage(){
  return <BusinessTemplate {...content}/>;
}
