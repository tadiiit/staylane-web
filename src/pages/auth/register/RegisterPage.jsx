import {useEffect} from 'react';
import {SITE} from '../../../config/site.js';

export default function RegisterPage(){
  useEffect(()=>{window.location.replace(SITE.register)},[]);
  return <section className="w"><h1>Opening your dashboard</h1><p><a href={SITE.register}>Continue if nothing happens</a></p></section>;
}
