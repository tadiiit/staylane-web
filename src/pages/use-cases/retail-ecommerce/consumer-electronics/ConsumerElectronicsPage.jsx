import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Retail & E-commerce",
  industryPath:"/use-cases/retail-ecommerce",
  name:"Consumer Electronics",
  challenge:"Comparing specifications and warranties",
  features:["Product catalogue", "Cart and checkout", "Inventory", "Orders"],
};

export default function ConsumerElectronicsPage(){
  return <BusinessTemplate {...content}/>;
}
