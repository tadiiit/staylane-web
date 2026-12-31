import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Mobile Phones & Accessories",
  challenge:"Matching accessories to phone models",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function MobileAccessoriesPage(){
  return <BusinessTemplate {...content}/>;
}
