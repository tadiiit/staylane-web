import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Sports Equipment Rental",
  challenge:"Matching sizes and quantities",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function SportsEquipmentRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
