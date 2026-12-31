import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Resorts",
  challenge:"Presenting rooms, dining and activities as one trip",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function ResortsPage(){
  return <BusinessTemplate {...content}/>;
}
