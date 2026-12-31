import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Furniture",
  challenge:"Showing dimensions, finishes and delivery",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function FurniturePage(){
  return <BusinessTemplate {...content}/>;
}
