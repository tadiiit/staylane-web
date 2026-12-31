import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Boutique Stays",
  challenge:"Making character and design the reason to book",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function BoutiqueStaysPage(){
  return <BusinessTemplate {...content}/>;
}
