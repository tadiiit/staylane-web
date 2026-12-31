import A from '../../../components/common/A.jsx';
import {SITE} from '../../../config/site.js';
const REG=SITE.register;
import './FinalCTA.css';

export default function FinalCTA(){
  return <section className="w"><div className="cta"><h2>Let’s build something better for your business.</h2><div className="row center"><A className="btn" href={REG} target="_blank" rel="noopener">Get started</A><A className="btn" href="#contact">Contact our team</A></div><A href="#enterprise">Enterprise enquiries</A></div></section>;
}
