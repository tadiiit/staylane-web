import useSeo from '../../hooks/useSeo.js';
import HomePage from './HomePage.jsx';

export default function Home(){
  useSeo('Websites, Software, Business Systems','Booking software, websites, API integrations and custom software.');
  return <HomePage/>;
}
