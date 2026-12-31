import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Equipment & Space Rentals",
  industryPath:"/use-cases/equipment-space-rentals",
  name:"Camera & Photography Equipment",
  challenge:"Bundling bodies, lenses and lights",
  features:["Rental catalogue", "Durations and rates", "Availability", "Rental requests"],
};

export default function CameraRentalsPage(){
  return <BusinessTemplate {...content}/>;
}
