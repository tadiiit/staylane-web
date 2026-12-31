import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Home Decor",
  challenge:"Merchandising rooms and collections",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function HomeDecorPage(){
  return <BusinessTemplate {...content}/>;
}
