import {Link} from 'react-router-dom';
import {products} from '../../../data/products/products.js';

export default function ProductsMenu(){
  return <div className="menu-cols"><Link className="menu-item" to="/products/stay"><b>StayLane Booking Platform</b><span>Everything in one workspace</span></Link>
    {products.slice(0,7).map(p=><Link className="menu-item" key={p.slug} to={'/products/stay/'+p.slug}><b>{p.name}</b><span>{p.text}</span></Link>)}
    <Link to="/products/stay">View all modules</Link></div>;
}
