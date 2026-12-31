import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Guest Houses",
  challenge:"Handling personal enquiries with only a few rooms",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function GuestHousesPage(){
  return <BusinessTemplate {...content}/>;
}
