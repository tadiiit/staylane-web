import {industries} from '../industries/industries.js';
import {divisions} from '../services/services.js';
export const IND=industries.map(i=>[i.name]);
export const SERV=Object.fromEntries(divisions.map(d=>[d.name,d.services]));
export const items=c=>SERV[c].map(s=>[s.name]);
