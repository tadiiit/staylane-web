import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Hybrid Businesses",
  industryPath:"/use-cases/hybrid-businesses",
  name:"Beauty Salon + Cosmetics Store",
  challenge:"Joining appointments with retail stock",
  features:["Catalogue plus services", "Connected enquiries", "Integrations", "Custom software"],
};

export default function SalonAndCosmeticsStorePage(){
  return <BusinessTemplate {...content}/>;
}
