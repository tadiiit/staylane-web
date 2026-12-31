export const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
export const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
export const day=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
