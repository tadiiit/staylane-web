import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Hostels",
  challenge:"Selling beds and private rooms side by side",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function HostelsPage(){
  return <BusinessTemplate {...content}/>;
}
