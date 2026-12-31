import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Long-Stay Rentals",
  challenge:"Screening monthly enquiries and agreeing terms",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function LongStayRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
