import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Beauty Salons",
  challenge:"Listing many treatments with honest durations",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function BeautySalonsPage(){
  return <BusinessTemplate {...content}/>;
}
