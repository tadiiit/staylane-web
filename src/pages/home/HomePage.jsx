import './styles/home.css';
import Hero from './components/Hero.jsx';
import BookingPlatform from './components/BookingPlatform.jsx';
import WebsitePortfolio from './components/WebsitePortfolioSection.jsx';
import PlatformFeatures from './components/PlatformFeatures.jsx';
import WebsiteIntegration from './components/WebsiteIntegration.jsx';
import BookingJourney from './components/BookingJourney.jsx';
import WebsiteSolutions from './components/WebsiteSolutions.jsx';
import ServicesOverview from './components/ServicesOverview.jsx';
import AiExperiences from './components/AiExperiences.jsx';
import EnterpriseSection from './components/EnterpriseSection.jsx';
import WhyStayLane from './components/WhyStayLane.jsx';
import HowWeWork from './components/HowWeWork.jsx';
import Resources from './components/Resources.jsx';
import FinalCTA from './components/FinalCTA.jsx';
export default function HomePage(){
  return <div className="home"><div className="home-block"><Hero/></div><div className="home-block"><BookingPlatform/></div><div className="home-block"><WebsitePortfolio/></div><div className="home-block"><PlatformFeatures/></div><div className="home-block"><WebsiteIntegration/></div><div className="home-block"><BookingJourney/></div><div className="home-block"><WebsiteSolutions/></div><div className="home-block"><ServicesOverview/></div><div className="home-block"><AiExperiences/></div><div className="home-block"><EnterpriseSection/></div><div className="home-block"><WhyStayLane/></div><div className="home-block"><HowWeWork/></div><div className="home-block"><Resources/></div><div className="home-block"><FinalCTA/></div></div>;
}
