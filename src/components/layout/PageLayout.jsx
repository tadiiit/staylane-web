import {Suspense,useEffect} from 'react';
import {Outlet,useLocation} from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function PageLayout(){
  const {pathname}=useLocation();
  useEffect(()=>{window.scrollTo(0,0)},[pathname]);
  return <><Header/><main key={pathname}><Suspense fallback={<p className="w" role="status">Loading…</p>}><Outlet/></Suspense></main><Footer/></>;
}
