import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Hybrid Businesses",
  industryPath:"/use-cases/hybrid-businesses",
  name:"Retail Store + Repair Services",
  challenge:"Tracking sales and repair jobs",
  features:["Catalogue plus services", "Connected enquiries", "Integrations", "Custom software"],
};

export default function RetailAndRepairPage(){
  return <BusinessTemplate {...content}/>;
}
