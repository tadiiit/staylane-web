import {Directory} from '../../../components/common/blocks.jsx';
import BookingPlatform from '../../home/components/BookingPlatform.jsx';
import WebsiteIntegration from '../../home/components/WebsiteIntegration.jsx';
import BookingJourney from '../../home/components/BookingJourney.jsx';
import {SITE} from '../../../config/site.js';

const modules=[["Accommodation Management", "Properties, descriptions, images, amenities and pricing.", "/products/stay/accommodation-management"], ["Room & Unit Management", "Rooms and rentable units, capacity and unit details.", "/products/stay/room-unit-management"], ["Service Management", "Your service catalogue with descriptions and prices.", "/products/stay/service-management"], ["Add-on Management", "Optional extras offered alongside a stay.", "/products/stay/addon-management"], ["Event Management", "Events and experiences. Availability of this module is still to be verified.", "/products/stay/event-management"], ["Booking Management", "Review booking requests and their status.", "/products/stay/booking-management"], ["Calendar & Availability", "Availability, bookings and blocked dates.", "/products/stay/calendar-availability"], ["Customer Enquiries", "Customer questions kept visible for follow-up.", "/products/stay/customer-enquiries"], ["Website & API Integration", "Connect your website through supported StayLane APIs.", "/products/stay/website-api-integration"]];

export default function StayPage(){
  return <><Directory title="Manage your bookings. Grow your business." intro="Accommodation, services, add-ons, availability and enquiries in one place." trail={[['Products','/products'],['StayLane Stay']]} list={modules}><p className="row gap"><a className="btn pri" href={SITE.register}>Get Started</a><a className="btn" href={SITE.explore}>Explore Platform</a></p></Directory><BookingPlatform/><WebsiteIntegration/><BookingJourney/></>;
}
