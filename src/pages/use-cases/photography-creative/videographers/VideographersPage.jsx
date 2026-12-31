import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Photography & Creative",
  industryPath:"/use-cases/photography-creative",
  name:"Videographers",
  challenge:"Showing reels and scoping edit work",
  features:["Portfolio galleries", "Packages", "Date enquiries", "Consultation requests"],
};

export default function VideographersPage(){
  return <BusinessTemplate {...content}/>;
}
