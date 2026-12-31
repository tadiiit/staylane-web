import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Villas",
  challenge:"Conveying space, privacy and staffing for group enquiries",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function VillasPage(){
  return <BusinessTemplate {...content}/>;
}
