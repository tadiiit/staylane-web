import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Fashion & Apparel",
  challenge:"Managing sizes, colours and returns",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function FashionPage(){
  return <BusinessTemplate {...content}/>;
}
