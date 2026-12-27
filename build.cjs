const fs=require('node:fs');
const template=fs.readFileSync('src/index.html','utf8');
const library=fs.readFileSync('vendor/three.min.js','utf8');
if(template.split('THREELIB').length!==2)throw Error('Expected one THREELIB slot');
fs.writeFileSync('index.html',template.replace('THREELIB',()=>library));
