import {useEffect,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import MegaMenu from './MegaMenu.jsx';
import {SITE} from '../../config/site.js';
import {load,save} from '../../utils/storage.js';
import './Header.css';

export default function Header(){
  const [menu,setMenu]=useState(null),[mobile,setMobile]=useState(false),[theme,setTheme]=useState(()=>load('sl-theme','light'));
  const {pathname}=useLocation();
  useEffect(()=>{setMenu(null);setMobile(false)},[pathname]);
  useEffect(()=>{document.documentElement.dataset.theme=theme;save('sl-theme',theme)},[theme]);
  return <header><nav onKeyDown={e=>e.key==='Escape'&&setMenu(null)}>
    <Link className="logo" to="/">StayLane</Link>
    <button className="menu-toggle" aria-expanded={mobile} onClick={()=>setMobile(!mobile)}>Menu</button>
    <div className={'links'+(mobile?' open':'')}>
      {['Products','Use Cases','Services'].map(m=><button key={m} className="m" aria-expanded={menu===m} onClick={()=>setMenu(menu===m?null:m)}>{m} ▾</button>)}
      {['Resources','Pricing','Enterprise','About'].map(x=><Link key={x} to={'/'+x.toLowerCase()}>{x}</Link>)}
      <a href={SITE.login}>Log In</a>
      <button onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'Light':'Dark'}</button>
      <a className="btn" href={SITE.register}>Get Started</a>
      <Link className="btn pri" to="/contact">Contact Us</Link>
      {menu&&<MegaMenu menu={menu}/>}
    </div>
  </nav></header>;
}
