import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Holiday Homes",
  challenge:"Filling peak weeks without double bookings",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function HolidayHomesPage(){
  return <BusinessTemplate {...content}/>;
}
