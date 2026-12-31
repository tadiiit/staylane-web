import {renderToPipeableStream} from 'react-dom/server';
import {Writable} from 'node:stream';
import {createMemoryRouter,RouterProvider} from 'react-router-dom';
import {writeFileSync} from 'node:fs';
import {routes} from '../src/app/router.jsx';
import {LINKS} from '../src/data/navigation/links.js';

globalThis.localStorage={getItem:()=>null,setItem(){}};
const all=routes[0].children.map(r=>r.path).filter(p=>p!=='*');
const render=path=>new Promise((done,fail)=>{
  let html='';
  const out=new Writable({write(c,e,cb){html+=c;cb()},final(cb){done(html);cb()}});
  const s=renderToPipeableStream(<RouterProvider router={createMemoryRouter(routes,{initialEntries:[path]})}/>,{onAllReady:()=>s.pipe(out),onError:fail});
});
const bad=new Set();let failed=0;
for(const path of all){
  const html=await render(path);
  if(!html.includes('<h1')||html.includes('Page not found')){failed++;console.log('FAIL',path)}
  for(const [,h] of html.matchAll(/href="(\/[^"#?]*)/g))if(h!=='/'&&!all.includes(h))bad.add(h);
}
Object.values(LINKS).forEach(l=>{const p=l.split('#')[0];if(p&&p!=='/'&&!all.includes(p))bad.add(p)});
console.log(`${all.length} routes, ${failed} failed, ${bad.size} broken links`,[...bad]);
writeFileSync('docs/ROUTES.md','# Routes\n\n'+all.map(p=>`- \`${p}\``).join('\n')+'\n');
if(failed||bad.size)process.exit(1);
