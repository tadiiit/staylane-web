import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Photography & Creative",
  industryPath:"/use-cases/photography-creative",
  name:"Equipment Rental Businesses",
  challenge:"Listing kit with rental periods and deposits",
  features:["Portfolio galleries", "Packages", "Date enquiries", "Consultation requests"],
};

export default function EquipmentRentalPage(){
  return <BusinessTemplate {...content}/>;
}
