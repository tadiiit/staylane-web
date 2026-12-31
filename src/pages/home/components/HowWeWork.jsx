import {Head,Bullets} from './shared.jsx';
import A from '../../../components/common/A.jsx';
import './HowWeWork.css';

export default function HowWeWork(){
  return <section className="w"><Head t="How we work"/><ol className="steps four">{[['Understand','Your business, customers and challenges.'],['Plan','Scope, design and integrations.'],['Build and integrate','Website, software and APIs.'],['Launch and improve','Test, deploy and refine.']].map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol><A className="btn" href="#contact">Start a conversation</A></section>;
}
