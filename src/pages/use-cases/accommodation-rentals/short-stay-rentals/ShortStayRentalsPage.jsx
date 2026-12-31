import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Short-Stay Rentals",
  challenge:"Turning rooms around quickly between nightly guests",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function ShortStayRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
