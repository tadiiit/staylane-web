import {slug,L} from '../../../utils/slug.js';
import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import './WebsiteSolutions.css';

const Links=({s})=>L(s).map(x=>{const [a,b]=x.split(':');return <A key={a} href={'#'+b}>{a}</A>});

const SITES='Accommodation & Rentals:s-accommodation-websites, Yoga & Pilates:s-yoga-pilates-websites, Gym & Fitness:s-gym-fitness-websites, Beauty & Salon:s-beauty-salon-websites, Cleaning & Home:s-cleaning-websites, Events & Venues:s-event-venue-websites, Photography:s-photography-websites, E-commerce:s-e-commerce-websites, Corporate:s-corporate-websites, Custom:s-custom-website-development';

export default function WebsiteSolutions(){
  return <section className="w"><Head t="A better website starts with understanding your business."/><div className="row pills plain"><Links s={SITES}/></div><p style={{marginTop:20}}><A className="btn pri" href="#c-website-design-development">Explore website solutions</A> <A className="btn" href="#use-cases">View all industries</A></p></section>;
}
