import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Meeting Room Rental",
  challenge:"Showing capacity and hourly availability",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function MeetingRoomRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
