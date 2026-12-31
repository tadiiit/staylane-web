import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {SITE} from '../config/site.js';
const tag=(sel,make)=>document.head.querySelector(sel)||document.head.appendChild(make());
export default function useSeo(title,description){
  const {pathname}=useLocation();
  useEffect(()=>{
    document.title=title+' | StayLane';
    tag('meta[name="description"]',()=>Object.assign(document.createElement('meta'),{name:'description'})).content=description;
    tag('link[rel="canonical"]',()=>Object.assign(document.createElement('link'),{rel:'canonical'})).href=SITE.url+pathname;
  },[title,description,pathname]);
}
