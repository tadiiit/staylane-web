import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Bed & Breakfast",
  challenge:"Explaining breakfast, arrival times and each room",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function BedAndBreakfastPage(){
  return <BusinessTemplate {...content}/>;
}
