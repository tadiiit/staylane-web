import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Serviced Apartments",
  challenge:"Serving business guests who stay weeks and need invoices",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function ServicedApartmentsPage(){
  return <BusinessTemplate {...content}/>;
}
