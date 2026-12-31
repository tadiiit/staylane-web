import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Property Rental Companies",
  challenge:"Keeping many owners' listings accurate",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function PropertyRentalCompaniesPage(){
  return <BusinessTemplate {...content}/>;
}
