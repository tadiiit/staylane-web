import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Nail Studios",
  challenge:"Showing designs and add-on timings",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function NailStudiosPage(){
  return <BusinessTemplate {...content}/>;
}
