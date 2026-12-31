import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Wedding Planners",
  challenge:"Handling dates, guest counts and budgets",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function WeddingPlannersPage(){
  return <BusinessTemplate {...content}/>;
}
