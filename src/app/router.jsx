import {lazy} from 'react';
import PageLayout from '../components/layout/PageLayout.jsx';

const P0=lazy(()=>import('../pages/home/index.jsx'));
const P1=lazy(()=>import('../pages/products/ProductsPage.jsx'));
const P2=lazy(()=>import('../pages/products/stay/StayPage.jsx'));
const P3=lazy(()=>import('../pages/products/stay/accommodation-management/AccommodationManagementPage.jsx'));
const P4=lazy(()=>import('../pages/products/stay/room-unit-management/RoomUnitManagementPage.jsx'));
const P5=lazy(()=>import('../pages/products/stay/service-management/ServiceManagementPage.jsx'));
const P6=lazy(()=>import('../pages/products/stay/addon-management/AddonManagementPage.jsx'));
const P7=lazy(()=>import('../pages/products/stay/event-management/EventManagementPage.jsx'));
const P8=lazy(()=>import('../pages/products/stay/booking-management/BookingManagementPage.jsx'));
const P9=lazy(()=>import('../pages/products/stay/calendar-availability/CalendarAvailabilityPage.jsx'));
const P10=lazy(()=>import('../pages/products/stay/customer-enquiries/CustomerEnquiriesPage.jsx'));
const P11=lazy(()=>import('../pages/products/stay/website-api-integration/WebsiteApiIntegrationPage.jsx'));
const P12=lazy(()=>import('../pages/use-cases/UseCasesPage.jsx'));
const P13=lazy(()=>import('../pages/use-cases/accommodation-rentals/AccommodationRentalsPage.jsx'));
const P14=lazy(()=>import('../pages/use-cases/accommodation-rentals/hotels/HotelsPage.jsx'));
const P15=lazy(()=>import('../pages/use-cases/accommodation-rentals/resorts/ResortsPage.jsx'));
const P16=lazy(()=>import('../pages/use-cases/accommodation-rentals/vacation-rentals/VacationRentalsPage.jsx'));
const P17=lazy(()=>import('../pages/use-cases/accommodation-rentals/serviced-apartments/ServicedApartmentsPage.jsx'));
const P18=lazy(()=>import('../pages/use-cases/accommodation-rentals/guest-houses/GuestHousesPage.jsx'));
const P19=lazy(()=>import('../pages/use-cases/accommodation-rentals/villas/VillasPage.jsx'));
const P20=lazy(()=>import('../pages/use-cases/accommodation-rentals/hostels/HostelsPage.jsx'));
const P21=lazy(()=>import('../pages/use-cases/accommodation-rentals/holiday-homes/HolidayHomesPage.jsx'));
const P22=lazy(()=>import('../pages/use-cases/accommodation-rentals/bed-and-breakfast/BedAndBreakfastPage.jsx'));
const P23=lazy(()=>import('../pages/use-cases/accommodation-rentals/cottages-cabins/CottagesCabinsPage.jsx'));
const P24=lazy(()=>import('../pages/use-cases/accommodation-rentals/boutique-stays/BoutiqueStaysPage.jsx'));
const P25=lazy(()=>import('../pages/use-cases/accommodation-rentals/short-stay-rentals/ShortStayRentalsPage.jsx'));
const P26=lazy(()=>import('../pages/use-cases/accommodation-rentals/long-stay-rentals/LongStayRentalsPage.jsx'));
const P27=lazy(()=>import('../pages/use-cases/accommodation-rentals/property-rental-companies/PropertyRentalCompaniesPage.jsx'));
const P28=lazy(()=>import('../pages/use-cases/fitness-wellness/FitnessWellnessPage.jsx'));
const P29=lazy(()=>import('../pages/use-cases/fitness-wellness/yoga-studios/YogaStudiosPage.jsx'));
const P30=lazy(()=>import('../pages/use-cases/fitness-wellness/pilates-studios/PilatesStudiosPage.jsx'));
const P31=lazy(()=>import('../pages/use-cases/fitness-wellness/gyms-fitness-centres/GymsFitnessCentresPage.jsx'));
const P32=lazy(()=>import('../pages/use-cases/fitness-wellness/personal-trainers/PersonalTrainersPage.jsx'));
const P33=lazy(()=>import('../pages/use-cases/fitness-wellness/fitness-coaches/FitnessCoachesPage.jsx'));
const P34=lazy(()=>import('../pages/use-cases/fitness-wellness/wellness-studios/WellnessStudiosPage.jsx'));
const P35=lazy(()=>import('../pages/use-cases/fitness-wellness/meditation-centres/MeditationCentresPage.jsx'));
const P36=lazy(()=>import('../pages/use-cases/fitness-wellness/dance-studios/DanceStudiosPage.jsx'));
const P37=lazy(()=>import('../pages/use-cases/fitness-wellness/martial-arts/MartialArtsPage.jsx'));
const P38=lazy(()=>import('../pages/use-cases/fitness-wellness/sports-training/SportsTrainingPage.jsx'));
const P39=lazy(()=>import('../pages/use-cases/fitness-wellness/swimming-schools/SwimmingSchoolsPage.jsx'));
const P40=lazy(()=>import('../pages/use-cases/beauty-personal-care/BeautyPersonalCarePage.jsx'));
const P41=lazy(()=>import('../pages/use-cases/beauty-personal-care/beauty-salons/BeautySalonsPage.jsx'));
const P42=lazy(()=>import('../pages/use-cases/beauty-personal-care/hair-salons/HairSalonsPage.jsx'));
const P43=lazy(()=>import('../pages/use-cases/beauty-personal-care/nail-studios/NailStudiosPage.jsx'));
const P44=lazy(()=>import('../pages/use-cases/beauty-personal-care/spas/SpasPage.jsx'));
const P45=lazy(()=>import('../pages/use-cases/beauty-personal-care/massage-centres/MassageCentresPage.jsx'));
const P46=lazy(()=>import('../pages/use-cases/beauty-personal-care/skincare-clinics/SkincareClinicsPage.jsx'));
const P47=lazy(()=>import('../pages/use-cases/beauty-personal-care/barbershops/BarbershopsPage.jsx'));
const P48=lazy(()=>import('../pages/use-cases/beauty-personal-care/makeup-artists/MakeupArtistsPage.jsx'));
const P49=lazy(()=>import('../pages/use-cases/healthcare-medical/HealthcareMedicalPage.jsx'));
const P50=lazy(()=>import('../pages/use-cases/healthcare-medical/single-practices/SinglePracticesPage.jsx'));
const P51=lazy(()=>import('../pages/use-cases/healthcare-medical/medical-clinics/MedicalClinicsPage.jsx'));
const P52=lazy(()=>import('../pages/use-cases/healthcare-medical/dental-clinics/DentalClinicsPage.jsx'));
const P53=lazy(()=>import('../pages/use-cases/healthcare-medical/mental-health/MentalHealthPage.jsx'));
const P54=lazy(()=>import('../pages/use-cases/healthcare-medical/physiotherapy/PhysiotherapyPage.jsx'));
const P55=lazy(()=>import('../pages/use-cases/healthcare-medical/diagnostic-centres/DiagnosticCentresPage.jsx'));
const P56=lazy(()=>import('../pages/use-cases/healthcare-medical/telehealth/TelehealthPage.jsx'));
const P57=lazy(()=>import('../pages/use-cases/cleaning-home-services/CleaningHomeServicesPage.jsx'));
const P58=lazy(()=>import('../pages/use-cases/cleaning-home-services/residential-cleaning/ResidentialCleaningPage.jsx'));
const P59=lazy(()=>import('../pages/use-cases/cleaning-home-services/commercial-cleaning/CommercialCleaningPage.jsx'));
const P60=lazy(()=>import('../pages/use-cases/cleaning-home-services/deep-cleaning/DeepCleaningPage.jsx'));
const P61=lazy(()=>import('../pages/use-cases/cleaning-home-services/carpet-cleaning/CarpetCleaningPage.jsx'));
const P62=lazy(()=>import('../pages/use-cases/cleaning-home-services/window-cleaning/WindowCleaningPage.jsx'));
const P63=lazy(()=>import('../pages/use-cases/cleaning-home-services/property-maintenance/PropertyMaintenancePage.jsx'));
const P64=lazy(()=>import('../pages/use-cases/cleaning-home-services/plumbing/PlumbingPage.jsx'));
const P65=lazy(()=>import('../pages/use-cases/cleaning-home-services/electrical-services/ElectricalServicesPage.jsx'));
const P66=lazy(()=>import('../pages/use-cases/cleaning-home-services/gardening-landscaping/GardeningLandscapingPage.jsx'));
const P67=lazy(()=>import('../pages/use-cases/events-entertainment/EventsEntertainmentPage.jsx'));
const P68=lazy(()=>import('../pages/use-cases/events-entertainment/event-planners/EventPlannersPage.jsx'));
const P69=lazy(()=>import('../pages/use-cases/events-entertainment/wedding-planners/WeddingPlannersPage.jsx'));
const P70=lazy(()=>import('../pages/use-cases/events-entertainment/event-venues/EventVenuesPage.jsx'));
const P71=lazy(()=>import('../pages/use-cases/events-entertainment/conference-organisers/ConferenceOrganisersPage.jsx'));
const P72=lazy(()=>import('../pages/use-cases/events-entertainment/workshop-organisers/WorkshopOrganisersPage.jsx'));
const P73=lazy(()=>import('../pages/use-cases/events-entertainment/entertainment-companies/EntertainmentCompaniesPage.jsx'));
const P74=lazy(()=>import('../pages/use-cases/events-entertainment/activity-providers/ActivityProvidersPage.jsx'));
const P75=lazy(()=>import('../pages/use-cases/photography-creative/PhotographyCreativePage.jsx'));
const P76=lazy(()=>import('../pages/use-cases/photography-creative/wedding-photographers/WeddingPhotographersPage.jsx'));
const P77=lazy(()=>import('../pages/use-cases/photography-creative/photography-studios/PhotographyStudiosPage.jsx'));
const P78=lazy(()=>import('../pages/use-cases/photography-creative/videographers/VideographersPage.jsx'));
const P79=lazy(()=>import('../pages/use-cases/photography-creative/production-companies/ProductionCompaniesPage.jsx'));
const P80=lazy(()=>import('../pages/use-cases/photography-creative/equipment-rental/EquipmentRentalPage.jsx'));
const P81=lazy(()=>import('../pages/use-cases/education-coaching/EducationCoachingPage.jsx'));
const P82=lazy(()=>import('../pages/use-cases/education-coaching/tutors/TutorsPage.jsx'));
const P83=lazy(()=>import('../pages/use-cases/education-coaching/coaching-centres/CoachingCentresPage.jsx'));
const P84=lazy(()=>import('../pages/use-cases/education-coaching/training-institutes/TrainingInstitutesPage.jsx'));
const P85=lazy(()=>import('../pages/use-cases/education-coaching/music-schools/MusicSchoolsPage.jsx'));
const P86=lazy(()=>import('../pages/use-cases/education-coaching/language-schools/LanguageSchoolsPage.jsx'));
const P87=lazy(()=>import('../pages/use-cases/education-coaching/online-educators/OnlineEducatorsPage.jsx'));
const P88=lazy(()=>import('../pages/use-cases/education-coaching/career-coaches/CareerCoachesPage.jsx'));
const P89=lazy(()=>import('../pages/use-cases/professional-services/ProfessionalServicesPage.jsx'));
const P90=lazy(()=>import('../pages/use-cases/professional-services/consultants/ConsultantsPage.jsx'));
const P91=lazy(()=>import('../pages/use-cases/professional-services/accountants/AccountantsPage.jsx'));
const P92=lazy(()=>import('../pages/use-cases/professional-services/legal-professionals/LegalProfessionalsPage.jsx'));
const P93=lazy(()=>import('../pages/use-cases/professional-services/financial-advisors/FinancialAdvisorsPage.jsx'));
const P94=lazy(()=>import('../pages/use-cases/professional-services/marketing-agencies/MarketingAgenciesPage.jsx'));
const P95=lazy(()=>import('../pages/use-cases/professional-services/professional-firms/ProfessionalFirmsPage.jsx'));
const P96=lazy(()=>import('../pages/use-cases/equipment-space-rentals/EquipmentSpaceRentalsPage.jsx'));
const P97=lazy(()=>import('../pages/use-cases/equipment-space-rentals/equipment-rentals/EquipmentRentalsPage.jsx'));
const P98=lazy(()=>import('../pages/use-cases/equipment-space-rentals/camera-rentals/CameraRentalsPage.jsx'));
const P99=lazy(()=>import('../pages/use-cases/equipment-space-rentals/vehicle-rentals/VehicleRentalsPage.jsx'));
const P100=lazy(()=>import('../pages/use-cases/equipment-space-rentals/sports-equipment-rentals/SportsEquipmentRentalsPage.jsx'));
const P101=lazy(()=>import('../pages/use-cases/equipment-space-rentals/studio-rentals/StudioRentalsPage.jsx'));
const P102=lazy(()=>import('../pages/use-cases/equipment-space-rentals/meeting-room-rentals/MeetingRoomRentalsPage.jsx'));
const P103=lazy(()=>import('../pages/use-cases/equipment-space-rentals/venue-rentals/VenueRentalsPage.jsx'));
const P104=lazy(()=>import('../pages/use-cases/retail-ecommerce/RetailEcommercePage.jsx'));
const P105=lazy(()=>import('../pages/use-cases/retail-ecommerce/fashion/FashionPage.jsx'));
const P106=lazy(()=>import('../pages/use-cases/retail-ecommerce/mobile-accessories/MobileAccessoriesPage.jsx'));
const P107=lazy(()=>import('../pages/use-cases/retail-ecommerce/consumer-electronics/ConsumerElectronicsPage.jsx'));
const P108=lazy(()=>import('../pages/use-cases/retail-ecommerce/cosmetics/CosmeticsPage.jsx'));
const P109=lazy(()=>import('../pages/use-cases/retail-ecommerce/furniture/FurniturePage.jsx'));
const P110=lazy(()=>import('../pages/use-cases/retail-ecommerce/home-decor/HomeDecorPage.jsx'));
const P111=lazy(()=>import('../pages/use-cases/retail-ecommerce/jewellery/JewelleryPage.jsx'));
const P112=lazy(()=>import('../pages/use-cases/retail-ecommerce/sports-products/SportsProductsPage.jsx'));
const P113=lazy(()=>import('../pages/use-cases/hybrid-businesses/HybridBusinessesPage.jsx'));
const P114=lazy(()=>import('../pages/use-cases/hybrid-businesses/hotel-spa-restaurant/HotelSpaRestaurantPage.jsx'));
const P115=lazy(()=>import('../pages/use-cases/hybrid-businesses/studio-and-equipment-rental/StudioAndEquipmentRentalPage.jsx'));
const P116=lazy(()=>import('../pages/use-cases/hybrid-businesses/salon-and-cosmetics-store/SalonAndCosmeticsStorePage.jsx'));
const P117=lazy(()=>import('../pages/use-cases/hybrid-businesses/accommodation-and-activities/AccommodationAndActivitiesPage.jsx'));
const P118=lazy(()=>import('../pages/use-cases/hybrid-businesses/retail-and-repair/RetailAndRepairPage.jsx'));
const P119=lazy(()=>import('../pages/services/ServicesPage.jsx'));
const P120=lazy(()=>import('../pages/services/design/DesignPage.jsx'));
const P121=lazy(()=>import('../pages/services/design/ui-ux-design/UiUxDesignPage.jsx'));
const P122=lazy(()=>import('../pages/services/design/website-redesign/WebsiteRedesignPage.jsx'));
const P123=lazy(()=>import('../pages/services/design/responsive-website-design/ResponsiveWebsiteDesignPage.jsx'));
const P124=lazy(()=>import('../pages/services/design/animated-website-design/AnimatedWebsiteDesignPage.jsx'));
const P125=lazy(()=>import('../pages/services/design/3d-configurator-viewer/ThreeDConfiguratorViewerPage.jsx'));
const P126=lazy(()=>import('../pages/services/design/interactive-3d-website-design/InteractiveThreeDWebsiteDesignPage.jsx'));
const P127=lazy(()=>import('../pages/services/web-development/WebDevelopmentPage.jsx'));
const P128=lazy(()=>import('../pages/services/web-development/accommodation-websites/AccommodationWebsitesPage.jsx'));
const P129=lazy(()=>import('../pages/services/web-development/rental-websites/RentalWebsitesPage.jsx'));
const P130=lazy(()=>import('../pages/services/web-development/service-business-websites/ServiceBusinessWebsitesPage.jsx'));
const P131=lazy(()=>import('../pages/services/web-development/yoga-pilates-fitness-websites/YogaPilatesFitnessWebsitesPage.jsx'));
const P132=lazy(()=>import('../pages/services/web-development/cleaning-websites/CleaningWebsitesPage.jsx'));
const P133=lazy(()=>import('../pages/services/web-development/healthcare-websites/HealthcareWebsitesPage.jsx'));
const P134=lazy(()=>import('../pages/services/web-development/event-websites/EventWebsitesPage.jsx'));
const P135=lazy(()=>import('../pages/services/web-development/beauty-salon-websites/BeautySalonWebsitesPage.jsx'));
const P136=lazy(()=>import('../pages/services/web-development/photography-websites/PhotographyWebsitesPage.jsx'));
const P137=lazy(()=>import('../pages/services/web-development/ecommerce-websites/EcommerceWebsitesPage.jsx'));
const P138=lazy(()=>import('../pages/services/web-development/corporate-websites/CorporateWebsitesPage.jsx'));
const P139=lazy(()=>import('../pages/services/web-development/custom-website-development/CustomWebsiteDevelopmentPage.jsx'));
const P140=lazy(()=>import('../pages/services/integrations-software/IntegrationsSoftwarePage.jsx'));
const P141=lazy(()=>import('../pages/services/integrations-software/third-party-api-integration/ThirdPartyApiIntegrationPage.jsx'));
const P142=lazy(()=>import('../pages/services/integrations-software/custom-api-development/CustomApiDevelopmentPage.jsx'));
const P143=lazy(()=>import('../pages/services/integrations-software/staylane-api-integration/StaylaneApiIntegrationPage.jsx'));
const P144=lazy(()=>import('../pages/services/integrations-software/custom-software-integration/CustomSoftwareIntegrationPage.jsx'));
const P145=lazy(()=>import('../pages/services/integrations-software/custom-business-software/CustomBusinessSoftwarePage.jsx'));
const P146=lazy(()=>import('../pages/services/integrations-software/custom-tool-development/CustomToolDevelopmentPage.jsx'));
const P147=lazy(()=>import('../pages/services/integrations-software/business-automation/BusinessAutomationPage.jsx'));
const P148=lazy(()=>import('../pages/services/web-development/other-websites/OtherWebsitesPage.jsx'));
const P149=lazy(()=>import('../pages/resources/ResourcesPage.jsx'));
const P150=lazy(()=>import('../pages/resources/guides/GuidesPage.jsx'));
const P151=lazy(()=>import('../pages/resources/guides/website-development/WebsiteDevelopmentGuidePage.jsx'));
const P152=lazy(()=>import('../pages/resources/guides/booking-systems/BookingSystemsGuidePage.jsx'));
const P153=lazy(()=>import('../pages/resources/guides/accommodation-management/AccommodationManagementGuidePage.jsx'));
const P154=lazy(()=>import('../pages/resources/guides/ecommerce/EcommerceGuidePage.jsx'));
const P155=lazy(()=>import('../pages/resources/guides/api-integration/ApiIntegrationGuidePage.jsx'));
const P156=lazy(()=>import('../pages/resources/guides/business-automation/BusinessAutomationGuidePage.jsx'));
const P157=lazy(()=>import('../pages/resources/blog/BlogPage.jsx'));
const P158=lazy(()=>import('../pages/resources/documentation/DocumentationPage.jsx'));
const P159=lazy(()=>import('../pages/resources/faqs/FaqsPage.jsx'));
const P160=lazy(()=>import('../pages/pricing/PricingPage.jsx'));
const P161=lazy(()=>import('../pages/about/AboutPage.jsx'));
const P162=lazy(()=>import('../pages/enterprise/EnterprisePage.jsx'));
const P163=lazy(()=>import('../pages/contact/ContactPage.jsx'));
const P164=lazy(()=>import('../pages/book/BookPage.jsx'));
const P165=lazy(()=>import('../pages/auth/login/LoginPage.jsx'));
const P166=lazy(()=>import('../pages/auth/register/RegisterPage.jsx'));
const P167=lazy(()=>import('../pages/auth/forgot-password/ForgotPasswordPage.jsx'));
const P168=lazy(()=>import('../pages/auth/reset-password/ResetPasswordPage.jsx'));
const P169=lazy(()=>import('../pages/auth/verify-email/VerifyEmailPage.jsx'));
const P170=lazy(()=>import('../pages/not-found/NotFoundPage.jsx'));

export const routes=[{element:<PageLayout/>,children:[
  {path:'/',element:<P0/>},
  {path:'/products',element:<P1/>},
  {path:'/products/stay',element:<P2/>},
  {path:'/products/stay/accommodation-management',element:<P3/>},
  {path:'/products/stay/room-unit-management',element:<P4/>},
  {path:'/products/stay/service-management',element:<P5/>},
  {path:'/products/stay/addon-management',element:<P6/>},
  {path:'/products/stay/event-management',element:<P7/>},
  {path:'/products/stay/booking-management',element:<P8/>},
  {path:'/products/stay/calendar-availability',element:<P9/>},
  {path:'/products/stay/customer-enquiries',element:<P10/>},
  {path:'/products/stay/website-api-integration',element:<P11/>},
  {path:'/use-cases',element:<P12/>},
  {path:'/use-cases/accommodation-rentals',element:<P13/>},
  {path:'/use-cases/accommodation-rentals/hotels',element:<P14/>},
  {path:'/use-cases/accommodation-rentals/resorts',element:<P15/>},
  {path:'/use-cases/accommodation-rentals/vacation-rentals',element:<P16/>},
  {path:'/use-cases/accommodation-rentals/serviced-apartments',element:<P17/>},
  {path:'/use-cases/accommodation-rentals/guest-houses',element:<P18/>},
  {path:'/use-cases/accommodation-rentals/villas',element:<P19/>},
  {path:'/use-cases/accommodation-rentals/hostels',element:<P20/>},
  {path:'/use-cases/accommodation-rentals/holiday-homes',element:<P21/>},
  {path:'/use-cases/accommodation-rentals/bed-and-breakfast',element:<P22/>},
  {path:'/use-cases/accommodation-rentals/cottages-cabins',element:<P23/>},
  {path:'/use-cases/accommodation-rentals/boutique-stays',element:<P24/>},
  {path:'/use-cases/accommodation-rentals/short-stay-rentals',element:<P25/>},
  {path:'/use-cases/accommodation-rentals/long-stay-rentals',element:<P26/>},
  {path:'/use-cases/accommodation-rentals/property-rental-companies',element:<P27/>},
  {path:'/use-cases/fitness-wellness',element:<P28/>},
  {path:'/use-cases/fitness-wellness/yoga-studios',element:<P29/>},
  {path:'/use-cases/fitness-wellness/pilates-studios',element:<P30/>},
  {path:'/use-cases/fitness-wellness/gyms-fitness-centres',element:<P31/>},
  {path:'/use-cases/fitness-wellness/personal-trainers',element:<P32/>},
  {path:'/use-cases/fitness-wellness/fitness-coaches',element:<P33/>},
  {path:'/use-cases/fitness-wellness/wellness-studios',element:<P34/>},
  {path:'/use-cases/fitness-wellness/meditation-centres',element:<P35/>},
  {path:'/use-cases/fitness-wellness/dance-studios',element:<P36/>},
  {path:'/use-cases/fitness-wellness/martial-arts',element:<P37/>},
  {path:'/use-cases/fitness-wellness/sports-training',element:<P38/>},
  {path:'/use-cases/fitness-wellness/swimming-schools',element:<P39/>},
  {path:'/use-cases/beauty-personal-care',element:<P40/>},
  {path:'/use-cases/beauty-personal-care/beauty-salons',element:<P41/>},
  {path:'/use-cases/beauty-personal-care/hair-salons',element:<P42/>},
  {path:'/use-cases/beauty-personal-care/nail-studios',element:<P43/>},
  {path:'/use-cases/beauty-personal-care/spas',element:<P44/>},
  {path:'/use-cases/beauty-personal-care/massage-centres',element:<P45/>},
  {path:'/use-cases/beauty-personal-care/skincare-clinics',element:<P46/>},
  {path:'/use-cases/beauty-personal-care/barbershops',element:<P47/>},
  {path:'/use-cases/beauty-personal-care/makeup-artists',element:<P48/>},
  {path:'/use-cases/healthcare-medical',element:<P49/>},
  {path:'/use-cases/healthcare-medical/single-practices',element:<P50/>},
  {path:'/use-cases/healthcare-medical/medical-clinics',element:<P51/>},
  {path:'/use-cases/healthcare-medical/dental-clinics',element:<P52/>},
  {path:'/use-cases/healthcare-medical/mental-health',element:<P53/>},
  {path:'/use-cases/healthcare-medical/physiotherapy',element:<P54/>},
  {path:'/use-cases/healthcare-medical/diagnostic-centres',element:<P55/>},
  {path:'/use-cases/healthcare-medical/telehealth',element:<P56/>},
  {path:'/use-cases/cleaning-home-services',element:<P57/>},
  {path:'/use-cases/cleaning-home-services/residential-cleaning',element:<P58/>},
  {path:'/use-cases/cleaning-home-services/commercial-cleaning',element:<P59/>},
  {path:'/use-cases/cleaning-home-services/deep-cleaning',element:<P60/>},
  {path:'/use-cases/cleaning-home-services/carpet-cleaning',element:<P61/>},
  {path:'/use-cases/cleaning-home-services/window-cleaning',element:<P62/>},
  {path:'/use-cases/cleaning-home-services/property-maintenance',element:<P63/>},
  {path:'/use-cases/cleaning-home-services/plumbing',element:<P64/>},
  {path:'/use-cases/cleaning-home-services/electrical-services',element:<P65/>},
  {path:'/use-cases/cleaning-home-services/gardening-landscaping',element:<P66/>},
  {path:'/use-cases/events-entertainment',element:<P67/>},
  {path:'/use-cases/events-entertainment/event-planners',element:<P68/>},
  {path:'/use-cases/events-entertainment/wedding-planners',element:<P69/>},
  {path:'/use-cases/events-entertainment/event-venues',element:<P70/>},
  {path:'/use-cases/events-entertainment/conference-organisers',element:<P71/>},
  {path:'/use-cases/events-entertainment/workshop-organisers',element:<P72/>},
  {path:'/use-cases/events-entertainment/entertainment-companies',element:<P73/>},
  {path:'/use-cases/events-entertainment/activity-providers',element:<P74/>},
  {path:'/use-cases/photography-creative',element:<P75/>},
  {path:'/use-cases/photography-creative/wedding-photographers',element:<P76/>},
  {path:'/use-cases/photography-creative/photography-studios',element:<P77/>},
  {path:'/use-cases/photography-creative/videographers',element:<P78/>},
  {path:'/use-cases/photography-creative/production-companies',element:<P79/>},
  {path:'/use-cases/photography-creative/equipment-rental',element:<P80/>},
  {path:'/use-cases/education-coaching',element:<P81/>},
  {path:'/use-cases/education-coaching/tutors',element:<P82/>},
  {path:'/use-cases/education-coaching/coaching-centres',element:<P83/>},
  {path:'/use-cases/education-coaching/training-institutes',element:<P84/>},
  {path:'/use-cases/education-coaching/music-schools',element:<P85/>},
  {path:'/use-cases/education-coaching/language-schools',element:<P86/>},
  {path:'/use-cases/education-coaching/online-educators',element:<P87/>},
  {path:'/use-cases/education-coaching/career-coaches',element:<P88/>},
  {path:'/use-cases/professional-services',element:<P89/>},
  {path:'/use-cases/professional-services/consultants',element:<P90/>},
  {path:'/use-cases/professional-services/accountants',element:<P91/>},
  {path:'/use-cases/professional-services/legal-professionals',element:<P92/>},
  {path:'/use-cases/professional-services/financial-advisors',element:<P93/>},
  {path:'/use-cases/professional-services/marketing-agencies',element:<P94/>},
  {path:'/use-cases/professional-services/professional-firms',element:<P95/>},
  {path:'/use-cases/equipment-space-rentals',element:<P96/>},
  {path:'/use-cases/equipment-space-rentals/equipment-rentals',element:<P97/>},
  {path:'/use-cases/equipment-space-rentals/camera-rentals',element:<P98/>},
  {path:'/use-cases/equipment-space-rentals/vehicle-rentals',element:<P99/>},
  {path:'/use-cases/equipment-space-rentals/sports-equipment-rentals',element:<P100/>},
  {path:'/use-cases/equipment-space-rentals/studio-rentals',element:<P101/>},
  {path:'/use-cases/equipment-space-rentals/meeting-room-rentals',element:<P102/>},
  {path:'/use-cases/equipment-space-rentals/venue-rentals',element:<P103/>},
  {path:'/use-cases/retail-ecommerce',element:<P104/>},
  {path:'/use-cases/retail-ecommerce/fashion',element:<P105/>},
  {path:'/use-cases/retail-ecommerce/mobile-accessories',element:<P106/>},
  {path:'/use-cases/retail-ecommerce/consumer-electronics',element:<P107/>},
  {path:'/use-cases/retail-ecommerce/cosmetics',element:<P108/>},
  {path:'/use-cases/retail-ecommerce/furniture',element:<P109/>},
  {path:'/use-cases/retail-ecommerce/home-decor',element:<P110/>},
  {path:'/use-cases/retail-ecommerce/jewellery',element:<P111/>},
  {path:'/use-cases/retail-ecommerce/sports-products',element:<P112/>},
  {path:'/use-cases/hybrid-businesses',element:<P113/>},
  {path:'/use-cases/hybrid-businesses/hotel-spa-restaurant',element:<P114/>},
  {path:'/use-cases/hybrid-businesses/studio-and-equipment-rental',element:<P115/>},
  {path:'/use-cases/hybrid-businesses/salon-and-cosmetics-store',element:<P116/>},
  {path:'/use-cases/hybrid-businesses/accommodation-and-activities',element:<P117/>},
  {path:'/use-cases/hybrid-businesses/retail-and-repair',element:<P118/>},
  {path:'/services',element:<P119/>},
  {path:'/services/design',element:<P120/>},
  {path:'/services/design/ui-ux-design',element:<P121/>},
  {path:'/services/design/website-redesign',element:<P122/>},
  {path:'/services/design/responsive-website-design',element:<P123/>},
  {path:'/services/design/animated-website-design',element:<P124/>},
  {path:'/services/design/3d-configurator-viewer',element:<P125/>},
  {path:'/services/design/interactive-3d-website-design',element:<P126/>},
  {path:'/services/web-development',element:<P127/>},
  {path:'/services/web-development/accommodation-websites',element:<P128/>},
  {path:'/services/web-development/rental-websites',element:<P129/>},
  {path:'/services/web-development/service-business-websites',element:<P130/>},
  {path:'/services/web-development/yoga-pilates-fitness-websites',element:<P131/>},
  {path:'/services/web-development/cleaning-websites',element:<P132/>},
  {path:'/services/web-development/healthcare-websites',element:<P133/>},
  {path:'/services/web-development/event-websites',element:<P134/>},
  {path:'/services/web-development/beauty-salon-websites',element:<P135/>},
  {path:'/services/web-development/photography-websites',element:<P136/>},
  {path:'/services/web-development/ecommerce-websites',element:<P137/>},
  {path:'/services/web-development/corporate-websites',element:<P138/>},
  {path:'/services/web-development/custom-website-development',element:<P139/>},
  {path:'/services/integrations-software',element:<P140/>},
  {path:'/services/integrations-software/third-party-api-integration',element:<P141/>},
  {path:'/services/integrations-software/custom-api-development',element:<P142/>},
  {path:'/services/integrations-software/staylane-api-integration',element:<P143/>},
  {path:'/services/integrations-software/custom-software-integration',element:<P144/>},
  {path:'/services/integrations-software/custom-business-software',element:<P145/>},
  {path:'/services/integrations-software/custom-tool-development',element:<P146/>},
  {path:'/services/integrations-software/business-automation',element:<P147/>},
  {path:'/services/web-development/other-websites',element:<P148/>},
  {path:'/resources',element:<P149/>},
  {path:'/resources/guides',element:<P150/>},
  {path:'/resources/guides/website-development',element:<P151/>},
  {path:'/resources/guides/booking-systems',element:<P152/>},
  {path:'/resources/guides/accommodation-management',element:<P153/>},
  {path:'/resources/guides/ecommerce',element:<P154/>},
  {path:'/resources/guides/api-integration',element:<P155/>},
  {path:'/resources/guides/business-automation',element:<P156/>},
  {path:'/resources/blog',element:<P157/>},
  {path:'/resources/documentation',element:<P158/>},
  {path:'/resources/faqs',element:<P159/>},
  {path:'/pricing',element:<P160/>},
  {path:'/about',element:<P161/>},
  {path:'/enterprise',element:<P162/>},
  {path:'/contact',element:<P163/>},
  {path:'/book',element:<P164/>},
  {path:'/login',element:<P165/>},
  {path:'/register',element:<P166/>},
  {path:'/forgot-password',element:<P167/>},
  {path:'/reset-password',element:<P168/>},
  {path:'/verify-email',element:<P169/>},
  {path:'*',element:<P170/>},
]}];
