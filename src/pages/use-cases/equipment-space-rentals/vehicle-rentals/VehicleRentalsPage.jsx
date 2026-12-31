import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Vehicle Rental",
  challenge:"Collecting dates, pickup point and licence details",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function VehicleRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
