'use strict';
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),http=require('node:http');
const {decodePortable125}=require('../src/portable-loader.js');
function readGameHTML(){const root=path.join(__dirname,'..'),manifestPath=path.join(root,'manifest.json');if(fs.existsSync(manifestPath)){const m=JSON.parse(fs.readFileSync(manifestPath,'utf8')),files=new Map(m.files.map(f=>[f.url,f]));return fs.readFileSync(path.join(root,m.game),'utf8').replace(/runtime\/[a-f0-9]{64}\.(?:webp|png|ico|json|svg)/g,url=>{const f=files.get(url);if(!f)throw Error('Unknown game dependency '+url);return 'data:'+f.type+';base64,'+fs.readFileSync(path.join(root,url)).toString('base64');});}const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),packed=html.match(/<script type="application\/octet-stream" id="portablePayload">([\s\S]*?)<\/script>/);return packed?zlib.gunzipSync(decodePortable125(packed[1])).toString('utf8'):html;}
async function serveFixture(html){
  // Metadata icons previously had no URL at about:blank. Embed the same bytes
  // in the HTTP fixture so the existing zero external-request assertion stays.
  html=html.replace(/href="(assets\/icons\/[^"?]+)(?:\?[^" ]*)?"/g,(_,file)=>`href="data:image/${file.endsWith('.ico')?'x-icon':'png'};base64,${fs.readFileSync(path.join(__dirname,'..',file)).toString('base64')}"`);
  const server=http.createServer((req,res)=>{if(req.url!=='/'){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));server.unref();return{url:`http://127.0.0.1:${server.address().port}/`,close:()=>new Promise(resolve=>server.close(resolve))};}
module.exports={readGameHTML,serveFixture};
