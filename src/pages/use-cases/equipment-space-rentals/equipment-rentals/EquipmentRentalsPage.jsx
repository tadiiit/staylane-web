import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Equipment Rental",
  challenge:"Tracking stock, deposits and returns",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function EquipmentRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
