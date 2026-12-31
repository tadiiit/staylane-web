import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Accommodation & Rentals",
  industryPath:"/use-cases/accommodation-rentals",
  name:"Cottages & Cabins",
  challenge:"Describing access, heating and remote locations",
  features:["Property galleries", "Room and unit details", "Availability and requests", "Guest enquiries"],
};

export default function CottagesCabinsPage(){
  return <BusinessTemplate {...content}/>;
}
