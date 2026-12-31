import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import './WebsiteIntegration.css';

export default function WebsiteIntegration(){
  return <section className="w"><Head t="Your website. Your bookings. One connected system." d="Customers use your website. StayLane supports the work behind it through its API."/><div className="flow"><div className="card"><h3>Your website</h3><Bullets a="Property pages, Dates and guests, Services and add-ons, Enquiry form"/></div><b>⇄</b><div className="card hub"><h3>StayLane API layer</h3><Bullets a="API key held server-side, Property and service data, Availability, Quotes and enquiries"/></div><b>⇄</b><div className="card"><h3>Business workspace</h3><Bullets a="Manage properties, Organise services, View availability, Follow up enquiries"/></div></div>
<p>An availability check, quote, enquiry, request, payment and confirmed reservation are different steps.</p><div className="three">{[['Your existing website','Connect listings and supported booking workflows.'],['A new website','We design it and connect it to StayLane.'],['A custom integration','We assess your frontend or backend and build the API work.']].map(([t,d])=><div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div><p><A className="btn" href="#s-staylane-api-integration">Explore website integration</A></p></section>;
}
