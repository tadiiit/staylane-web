import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Hotels",
  challenge:"Selling many room types with clear rates and check-in rules",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function HotelsPage(){
  return <BusinessTemplate {...content}/>;
}
