import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Hybrid Businesses",
  industryPath:"/use-cases/hybrid-businesses",
  name:"Accommodation + Activities + Events",
  challenge:"Offering experiences during a stay",
  features:["Catalogue plus services", "Connected enquiries", "Integrations", "Custom software"],
};

export default function AccommodationAndActivitiesPage(){
  return <BusinessTemplate {...content}/>;
}
