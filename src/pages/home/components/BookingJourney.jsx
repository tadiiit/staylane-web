import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import './BookingJourney.css';

const STEPS=[['Discover a stay','The Coastal Escape: photos, location and amenities.'],['Explore rooms','Capacity, check-in times, availability and pricing.'],['Add services','Airport pickup, breakfast or laundry, where offered.'],['Find experiences','Optional tours, cooking classes or yoga, where offered.'],['Send a request','Dates, guests, extras and contact details for your team to review.']];

export default function BookingJourney(){
  return <section className="w"><Head t="More than accommodation. A complete booking experience."/><ol className="steps">{STEPS.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol><div className="card"><b>Request submitted is not a confirmed reservation.</b><p>Your team reviews it; confirmation follows approval, availability and any payment conditions.</p><A className="btn pri" href="#book">Try the booking demo</A></div></section>;
}
