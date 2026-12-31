import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Workshop Organisers",
  challenge:"Filling limited seats per session",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function WorkshopOrganisersPage(){
  return <BusinessTemplate {...content}/>;
}
