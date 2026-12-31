import {Link} from 'react-router-dom';
import {toPath} from '../../data/navigation/links.js';
export default function A({href='',children,...p}){
  if(href.startsWith('#'))return <Link to={href==='#'?'/':toPath(href.slice(1))} {...p}>{children}</Link>;
  return <a href={href} {...p}>{children}</a>;
}
