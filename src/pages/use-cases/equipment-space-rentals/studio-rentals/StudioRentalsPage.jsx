import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Studio Rental",
  challenge:"Selling hourly blocks with add-on kit",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function StudioRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
