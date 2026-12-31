import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Entertainment Companies",
  challenge:"Booking acts by date and location",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function EntertainmentCompaniesPage(){
  return <BusinessTemplate {...content}/>;
}
