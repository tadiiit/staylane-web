import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Event Planners",
  challenge:"Showing past events and capturing briefs",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function EventPlannersPage(){
  return <BusinessTemplate {...content}/>;
}
