import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Hybrid Businesses",
  industryPath:"/use-cases/hybrid-businesses",
  name:"Hotel + Spa + Restaurant",
  challenge:"Linking a stay with treatments and tables",
  features:["Catalogue plus services", "Connected enquiries", "Integrations", "Custom software"],
};

export default function HotelSpaRestaurantPage(){
  return <BusinessTemplate {...content}/>;
}
