import {SITE} from '../../config/site.js';
// Phase 1: no enquiry endpoint is connected. Replace this in the integration phase.
export async function submitEnquiry(){
  throw new Error('Online submission is not connected yet.');
}
export const mailtoLink=data=>`mailto:${SITE.email}?subject=${encodeURIComponent('Enquiry: '+data.serviceName)}&body=${encodeURIComponent(Object.entries(data).map(([k,v])=>k+': '+v).join('\n'))}`;
