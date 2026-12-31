import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Event Venues",
  challenge:"Presenting capacity, layouts and free dates",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function EventVenuesPage(){
  return <BusinessTemplate {...content}/>;
}
