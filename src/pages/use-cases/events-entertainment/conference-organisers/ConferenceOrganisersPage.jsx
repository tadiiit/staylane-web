import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Events & Entertainment",
  industryPath:"/use-cases/events-entertainment",
  name:"Conference Organisers",
  challenge:"Publishing agendas, speakers and passes",
  features:["Event listings", "Schedules", "Registration forms", "Venue information"],
};

export default function ConferenceOrganisersPage(){
  return <BusinessTemplate {...content}/>;
}
