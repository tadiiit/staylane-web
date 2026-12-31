import A from '../../../components/common/A.jsx';
import './Hero.css';

export default function Hero(){
  return <section className="w split hero2"><div><h1>Websites. Software. Business Systems.</h1><p>We help businesses build better digital experiences and run their operations with booking technology, custom websites, API integrations and business software.</p><div className="row"><A className="btn pri" href="#products">Explore StayLane</A><A className="btn" href="#contact">Discuss your project</A></div></div>
<div className="stack"><div className="ui browser"><div className="shot" style={{background:'linear-gradient(150deg,#2a6f86,#9cc7bd)'}}>The Coastal Escape</div><div className="stats"><div><b>128</b><span>Sample bookings</span></div><div><b>24</b><span>Sample enquiries</span></div></div></div><div className="ui phone"><b>Sea View Suite</b><p>3 to 5 Jan, 2 guests</p><A className="btn pri" href="#book">Request</A></div></div></section>;
}
