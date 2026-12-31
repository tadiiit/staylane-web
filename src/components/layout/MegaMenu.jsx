import ProductsMenu from './menus/ProductsMenu.jsx';
import UseCasesMenu from './menus/UseCasesMenu.jsx';
import ServicesMenu from './menus/ServicesMenu.jsx';
import './MegaMenu.css';

const menus={'Products':ProductsMenu,'Use Cases':UseCasesMenu,'Services':ServicesMenu};

export default function MegaMenu({menu}){
  const Menu=menus[menu];
  return <div className="mega"><Menu/></div>;
}
