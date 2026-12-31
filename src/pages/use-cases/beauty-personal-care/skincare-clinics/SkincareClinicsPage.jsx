import BusinessTemplate from '../../../../components/industry/BusinessTemplate.jsx';

const content={
  industry:"Beauty & Personal Care",
  industryPath:"/use-cases/beauty-personal-care",
  name:"Skincare Clinics",
  challenge:"Explaining consultations before treatments",
  features:["Treatment menu", "Price list", "Staff profiles", "Appointment requests"],
};

export default function SkincareClinicsPage(){
  return <BusinessTemplate {...content}/>;
}
