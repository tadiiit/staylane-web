import {useState} from 'react';
import './Visual.css';
const flows={flow:['Request','Rules','Update','Notify'],api:['Your website','Your server','API','Database']};
export default function Visual({type,name}){
  const [v,setV]=useState(35);
  const range=<input type="range" min="0" max="100" value={v} onChange={e=>setV(+e.target.value)} aria-label="Adjust preview"/>;
  return <figure className={'visual visual-'+type}>
    {type==='product3d'&&<><div className="visual-scene"><div className="visual-cube" style={{transform:`rotateX(-18deg) rotateY(${v*3.6}deg)`}}>{[0,90,180,270].map(a=><i key={a} style={{transform:`rotateY(${a}deg) translateZ(70px)`}}/>)}</div></div>{range}</>}
    {type==='compare'&&<><div className="visual-compare"><div className="visual-old">Old layout</div><div className="visual-new" style={{clipPath:`inset(0 0 0 ${v}%)`}}>New layout</div></div>{range}</>}
    {type==='wire'&&<div className="visual-wire"><i/><i/><i/><i/><i/></div>}
    {type==='devices'&&<div className="visual-devices"><i>Desktop</i><i>Tablet</i><i>Phone</i></div>}
    {type==='motion'&&<div className="visual-motion"><i/><i/><i/></div>}
    {(type==='site'||type==='shop')&&<div className="visual-site"><b>{name.replace(' Websites','')}</b>{(type==='shop'?['Product','Cart','Checkout']:['Gallery','Details','Enquiry']).map(x=><span key={x}>{x}</span>)}</div>}
    {flows[type]&&<div className="visual-flow">{flows[type].map(x=><span key={x}>{x}</span>)}</div>}
    {type==='api'&&<pre>{'POST /api/public/enquiries\nX-API-KEY: (kept on your server)'}</pre>}
    <figcaption>Illustrative preview, not a client project.</figcaption></figure>;
}
