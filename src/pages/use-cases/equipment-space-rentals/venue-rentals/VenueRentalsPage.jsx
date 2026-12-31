import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Venue Rental",
  challenge:"Handling full-day requests and site visits",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function VenueRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
