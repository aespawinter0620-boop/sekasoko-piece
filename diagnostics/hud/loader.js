// Separate diagnostic entry. Never invokes the normal installer or commits a cache.
(async()=>{
 'use strict';
 const diagnostic=new URL('./',location.href),base=new URL('../../',location.href);
 const read=async url=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error(`読込失敗 (${r.status})`);return r;};
 try{
  const manifest=await(await read(new URL('manifest.json',base))).json();
  const item=manifest.files.find(f=>f.url===manifest.game);
  if(!item||!/^runtime\/[a-f0-9]{64}\.html$/.test(item.url))throw Error('ゲームデータの参照を確認できません。');
  const [game,script,css]=await Promise.all([read(new URL(item.url,base)).then(r=>r.arrayBuffer()),read(new URL('runtime.js',diagnostic)).then(r=>r.text()),read(new URL('screen.css',diagnostic)).then(r=>r.text())]);
  const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',game))].map(b=>b.toString(16).padStart(2,'0')).join('');
  if(digest!==item.sha256||game.byteLength!==item.size)throw Error('ゲームデータの一致を確認できません。');
  if(/<\/script/i.test(script)||/<\/style/i.test(css))throw Error('診断スクリプトの形式を確認してください。');
  // Read only this game's explicit keys. Other projects on this origin are untouched.
  const keys=['sekasoko-piece.save.v1','sekasoko-piece.ui.hud-position-correction.v1','sekasoko-piece.ui.skill-effects.v1','sekasoko-piece.ui.battle-speed.v1','sekasoko-piece.ui.home-background.v1'];
  const original=window.localStorage,snapshot=new Map(keys.map(k=>[k,original.getItem(k)]));
  const memory=new Map([...snapshot].filter(([,v])=>v!==null));
  const isolated={get length(){return memory.size;},key:n=>[...memory.keys()][n]??null,getItem:k=>memory.get(String(k))??null,setItem:(k,v)=>memory.set(String(k),String(v)),removeItem:k=>memory.delete(String(k)),clear:()=>memory.clear()};
  // Fail closed if storage isolation is unavailable; do not start the game.
  Object.defineProperty(window,'localStorage',{configurable:true,get:()=>isolated});
  if(window.localStorage!==isolated)throw Error('セーブの分離に失敗したため、診断を中止しました。');
  window.BoardHudDiagnostic={version:manifest.displayVersion,build:manifest.build,storageUnchanged:()=>keys.every(k=>original.getItem(k)===snapshot.get(k))};
  const tag=document.createElement('base');tag.href=base.href;
  let html=new TextDecoder().decode(game);
  html=html.replace('<head>','<head>'+tag.outerHTML).replace('</head>',`<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><style>${css}</style></head>`).replace('</body>',`<script>${script}</script></body>`);
  document.open();document.write(html);document.close();
 }catch(e){const el=document.getElementById('error');if(el)el.textContent=String(e.message||e);else document.body.textContent='診断の起動を中止しました。通常版のデータは変更していません。';}
})();
