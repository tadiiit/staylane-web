import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Cosmetics",
  challenge:"Organising shades and ingredients",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function CosmeticsPage(){
  return <BusinessTemplate {...content}/>;
}
