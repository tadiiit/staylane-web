import {useEffect} from 'react';
import {SITE} from '../../../config/site.js';

export default function LoginPage(){
  useEffect(()=>{window.location.replace(SITE.login)},[]);
  return <section className="w"><h1>Opening your dashboard</h1><p><a href={SITE.login}>Continue if nothing happens</a></p></section>;
}
