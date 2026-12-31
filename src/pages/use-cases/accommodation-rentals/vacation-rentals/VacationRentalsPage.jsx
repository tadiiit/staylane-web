import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Vacation Rentals",
  challenge:"Showing whole homes with house rules and seasonal prices",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function VacationRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
