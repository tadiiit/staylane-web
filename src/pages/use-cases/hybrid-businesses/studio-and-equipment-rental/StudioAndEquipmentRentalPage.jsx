import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Hybrid Businesses",
  industryPath:"/use-cases/hybrid-businesses",
  name:"Photography Studio + Equipment Rental",
  challenge:"Separating session and kit availability",
  features:["Catalogue plus services", "Connected enquiries", "Integrations", "Custom software"],
};

export default function StudioAndEquipmentRentalPage(){
  return <BusinessTemplate {...content}/>;
}
