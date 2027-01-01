import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../.seo-build/prerender.js';
import config from '../site.config.json' with {type:'json'};
const file='dist/index.html';
const html=await readFile(file,'utf8');
const root='<div id="root"></div>';
const body=render();
if(!html.includes(root)||!body.includes('<h1')) throw Error('Missing root or H1');
await writeFile(file,html.replace(root,()=>'<div id="root">'+body+'</div>').replace('</head>', '<script defer src="'+config.base+'metrics.js"></script></head>'));
