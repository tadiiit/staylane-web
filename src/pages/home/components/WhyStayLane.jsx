import './WhyStayLane.css';

export default function WhyStayLane(){
  return <section className="w split"><h2>One technology partner. Several ways forward.</h2><div>{[['Business-focused','Built around real workflows.'],['Connected','Websites and operations together.'],['Flexible','Product, website, integration or custom software.'],['Your brand','Designed for your customers.'],['Integration-ready','Appropriate APIs and connections.'],['Room to grow','For independents and larger teams.']].map(([a,b])=><div className="line" key={a}><b>{a}.</b> {b}</div>)}</div></section>;
}
