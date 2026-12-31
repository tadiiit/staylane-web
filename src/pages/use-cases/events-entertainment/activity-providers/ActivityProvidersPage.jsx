import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Activity Providers",
  challenge:"Listing timed slots, age limits and weather terms",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function ActivityProvidersPage(){
  return <BusinessTemplate {...content}/>;
}
