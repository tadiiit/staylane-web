import {API_BASE_URL,TIMEOUT_MS} from '../config/api.js';

// Every backend request goes through here. Never put API keys in this app.
export async function apiRequest(path,{method='GET',body,headers}={}){
  const res=await fetch(API_BASE_URL+path,{
    method,
    headers:{...(body&&{'Content-Type':'application/json'}),...headers},
    body:body&&JSON.stringify(body),
    signal:AbortSignal.timeout(TIMEOUT_MS),
  });
  if(!res.ok)throw new Error(`Request failed (${res.status})`);
  return res.status===204?null:res.json();
}
