import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import './PlatformFeatures.css';

const FEATS=[['Stay Management','Properties, images, rooms and pricing in one place.','property-management'],['Services & Add-ons','Optional extras presented alongside your stays.','additional-services'],['Availability Calendar','See availability, bookings and blocked dates.','calendar-availability'],['Booking Management','Review booking requests in one workspace.','booking-management'],['Customer Enquiries','Keep questions visible for follow-up.','customer-management'],['Connected API','Link your website through supported StayLane APIs.','booking-integrations']];

export default function PlatformFeatures(){
  return <section className="w"><Head t="Everything in one workspace" d="A clearer way to run bookings."/><div className="three">{FEATS.map(([t,d,p],i)=><A className="feat" key={t} href={'#p-'+p}><small>0{i+1}</small><h3>{t}</h3><p>{d}</p></A>)}</div><p><A className="btn" href="#p-staylane-stay">Explore all platform features</A></p></section>;
}
