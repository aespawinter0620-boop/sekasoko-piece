/* Only this game's content files and release metadata. Never reads player storage. */
'use strict';
const ROOT=new URL(self.registration.scope),NS='sekasoko-piece.offline.v1:'+ROOT.pathname,CACHE=NS+':content';
const validHash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
function manifest(value){
 if(!value||value.format!==1||value.gameId!=='sekasoko-piece'||!validHash(value.build)||!Number.isSafeInteger(value.sequence)||value.sequence<85||![1,2].includes(value.loader)||!Array.isArray(value.files)||!value.files.length||value.files.length>10000)throw Error('ゲームデータの一覧を確認できませんでした。');
 const ids=new Set();let bytes=0;
 for(const f of value.files){if(!f||!validHash(f.sha256)||!new RegExp('^runtime/'+f.sha256+'\\.(?:html|js|webp|png|ico|json|svg)$').test(f.url)||!Number.isSafeInteger(f.size)||f.size<0||ids.has(f.url))throw Error('ゲームデータの一覧が不正です。');ids.add(f.url);bytes+=f.size;}
 if(bytes!==value.totalBytes||!ids.has(value.game)||!ids.has(value.boot))throw Error('ゲームデータの容量が一致しません。');
 return value;
}
const url=path=>new URL(path,ROOT).href;
const digest=async bytes=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');
let opening;
function db(){return opening||=(new Promise((resolve,reject)=>{const r=indexedDB.open(NS,1);r.onupgradeneeded=()=>r.result.createObjectStore('meta');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);}));}
async function readState(){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction('meta'),s=tx.objectStore('meta'),result={};for(const key of ['active','previous','pending']){const r=s.get(key);r.onsuccess=()=>{result[key]=r.result||null;};}tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);});}
async function putPending(m){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction('meta','readwrite');tx.objectStore('meta').put(m,'pending');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
async function cached(cache,f){const r=await cache.match(url(f.url));if(!r||!r.ok)return false;const bytes=await r.arrayBuffer();return bytes.byteLength===f.size&&await digest(bytes)===f.sha256;}
async function inspect(m,progress=()=>{}){
 manifest(m);const cache=await caches.open(CACHE),missing=[];let index=0,verifiedBytes=0,verifiedCount=0;
 await Promise.all(Array.from({length:4},async()=>{while(index<m.files.length){const f=m.files[index++];if(await cached(cache,f)){verifiedBytes+=f.size;verifiedCount++;}else missing.push(f);progress({verifiedBytes,verifiedCount,totalBytes:m.totalBytes,totalCount:m.files.length});}}));
 return{healthy:!missing.length,missing,neededBytes:missing.reduce((n,f)=>n+f.size,0),verifiedBytes,verifiedCount,totalBytes:m.totalBytes,totalCount:m.files.length};
}
async function prepare(m,progress){
 manifest(m);await putPending(m);const checked=await inspect(m,progress),cache=await caches.open(CACHE);let index=0,error=null,downloadedBytes=0,downloadedCount=0,verifiedBytes=checked.verifiedBytes,verifiedCount=checked.verifiedCount;
 await Promise.all(Array.from({length:4},async()=>{while(!error&&index<checked.missing.length){const f=checked.missing[index++],abort=new AbortController(),timer=setTimeout(()=>abort.abort(),45000);try{
  const r=await fetch(url(f.url),{cache:'no-store',signal:abort.signal});if(!r.ok)throw Error('通信が途切れたか、ゲームデータを取得できませんでした。');
  const bytes=await r.arrayBuffer();if(bytes.byteLength!==f.size||await digest(bytes)!==f.sha256)throw Error('保存するゲームデータの内容が一致しませんでした。');
  await cache.put(url(f.url),new Response(bytes,{status:200,headers:{'Content-Type':f.type,'Content-Length':String(bytes.byteLength),'X-Sekasoko-Hash':f.sha256}}));
  downloadedBytes+=f.size;downloadedCount++;verifiedBytes+=f.size;verifiedCount++;progress({verifiedBytes,verifiedCount,totalBytes:m.totalBytes,totalCount:m.files.length,downloadedBytes,downloadedCount});
 }catch(e){error=e;}finally{clearTimeout(timer);}}}));
 if(error)throw error;
 return{verifiedBytes,verifiedCount,totalBytes:m.totalBytes,totalCount:m.files.length,downloadedBytes,downloadedCount};
}
async function commit(m,expected){
 manifest(m);if(!(await inspect(m)).healthy)throw Error('ゲームデータの保存がまだ完了していません。');
 const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction('meta','readwrite'),s=tx.objectStore('meta'),r=s.get('active');let chosen;
 r.onsuccess=()=>{const current=r.result||null;if((current?.build||null)!==expected||current&&current.sequence>m.sequence){chosen=current;return;}if(current&&current.build!==m.build)s.put(current,'previous');s.put(m,'active');s.delete('pending');chosen=m;};
 tx.oncomplete=()=>resolve({active:chosen,changed:chosen?.build!==m.build});tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
 const port=event.ports[0],source=event.source?.url;if(!port||!source||new URL(source).origin!==ROOT.origin||!new URL(source).pathname.startsWith(ROOT.pathname))return;
 event.waitUntil((async()=>{try{const {command,data}=event.data||{};let result;if(command==='STATE')result=await readState();else if(command==='CHECK')result=await inspect(data);else if(command==='PREPARE')result=await prepare(data,p=>{try{port.postMessage({progress:p});}catch{}});else if(command==='COMMIT')result=await commit(data.manifest,data.expected);else throw Error('起動準備をやり直してください。');port.postMessage({ok:true,result});}catch(e){port.postMessage({ok:false,error:e.name==='QuotaExceededError'?'quota':e.message||'ゲームデータを保存できませんでした。'});}finally{port.close();}})());
});
const rescue=()=>new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>セカソコ！</title><body style="background:#050b13;color:#ead8ae;font:16px system-ui;padding:30px"><h1>ゲームデータの保存が未完了です</h1><p>最初の保存を終えるには通信が必要だよ。接続を確認して、もう一度開いてね。プレイ記録は削除しません。</p><button style="min-height:44px" onclick="location.reload()">再試行</button></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
async function navigation(request){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),900);
 try{const r=await fetch(request,{cache:'no-store',signal:abort.signal});if(r.ok)return r;}catch{}finally{clearTimeout(timer);}
 try{const state=await readState(),cache=await caches.open(CACHE);for(const m of [state.active,state.pending,state.previous]){if(!m)continue;manifest(m);const f=m.files.find(f=>f.url===m.boot);if(await cached(cache,f))return cache.match(url(m.boot));}}catch{}
 return rescue();
}
async function content(request){
 const cache=await caches.open(CACHE),key=new URL(request.url);key.search='';const saved=await cache.match(key.href);if(saved)return saved;
 try{const r=await fetch(key.href,{cache:'no-store'});if(!r.ok)return r;const bytes=await r.arrayBuffer(),hash=key.pathname.split('/').at(-1).split('.')[0];if(await digest(bytes)!==hash)return new Response('Game data integrity mismatch',{status:503});const verified=new Response(bytes,{headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream','Content-Length':String(bytes.byteLength),'X-Sekasoko-Hash':hash}});await cache.put(key.href,verified.clone());return verified;}catch{return new Response('Game data is unavailable offline',{status:503});}
}
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;const path=u.pathname.slice(ROOT.pathname.length);if(event.request.mode==='navigate'&&(path===''||path==='index.html'))event.respondWith(navigation(event.request));else if(/^runtime\/[a-f0-9]{64}\.(?:html|js|webp|png|ico|json|svg)$/.test(path))event.respondWith(content(event.request));});
