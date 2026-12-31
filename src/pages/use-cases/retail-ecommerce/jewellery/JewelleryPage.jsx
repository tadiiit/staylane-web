import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Jewellery",
  challenge:"Presenting detail, sizing and custom orders",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function JewelleryPage(){
  return <BusinessTemplate {...content}/>;
}
