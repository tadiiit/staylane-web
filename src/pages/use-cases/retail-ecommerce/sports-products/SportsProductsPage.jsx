import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Sports Products",
  challenge:"Filtering by sport and size",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function SportsProductsPage(){
  return <BusinessTemplate {...content}/>;
}
