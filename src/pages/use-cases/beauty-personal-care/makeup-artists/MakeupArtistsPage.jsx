import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Makeup Artists",
  challenge:"Taking dated enquiries with travel and trials",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function MakeupArtistsPage(){
  return <BusinessTemplate {...content}/>;
}
