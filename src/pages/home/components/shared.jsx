import {L} from '../../../utils/slug.js';
const Head=({t,d})=><div className="head"><h2>{t}</h2>{d&&<p>{d}</p>}</div>;

const Bullets=({a})=><ul>{L(a).map(x=><li key={x}>{x}</li>)}</ul>;

export {Head,Bullets};
