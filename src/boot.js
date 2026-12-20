/* The bootstrap owns game-file preparation only; player saves belong to the game. */
(()=>{'use strict';
const BOOT={version:'__VERSION__',sequence:__SEQUENCE__,loader:1},root=new URL('./',location.href),$=id=>document.getElementById(id),bytes=n=>(n/1048576).toLocaleString('ja-JP',{minimumFractionDigits:1,maximumFractionDigits:1})+' MB';
let worker,healthy=null,running=false;
function status(text){$('status').textContent=text;}
function progress(p){$('progress').max=p.totalBytes||1;$('progress').value=p.verifiedBytes;$('capacity').textContent=bytes(p.verifiedBytes)+' / '+bytes(p.totalBytes)+'（'+Math.floor(p.verifiedBytes/Math.max(1,p.totalBytes)*100)+'%）';}
function command(name,data,onProgress){return new Promise((resolve,reject)=>{const channel=new MessageChannel();channel.port1.onmessage=e=>{if(e.data.progress){onProgress?.(e.data.progress);return;}channel.port1.close();e.data.ok?resolve(e.data.result):reject(Error(e.data.error));};worker.postMessage({command:name,data},[channel.port2]);});}
async function connect(){
 if(!('serviceWorker'in navigator)||!crypto.subtle)throw Error('このブラウザではゲームデータを端末に保存できません。HTTPSで開くか、PC保存版を利用してね。');
 const swURL=new URL('sw.js',root).href,current=await navigator.serviceWorker.getRegistration(root.href);
 const registration=current?.scope===root.href?current:await navigator.serviceWorker.register(swURL,{scope:root.pathname,updateViaCache:'none'});
 await navigator.serviceWorker.ready;
 if(navigator.serviceWorker.controller?.scriptURL!==swURL)await new Promise(resolve=>{const changed=()=>{if(navigator.serviceWorker.controller?.scriptURL===swURL){navigator.serviceWorker.removeEventListener('controllerchange',changed);resolve();}};navigator.serviceWorker.addEventListener('controllerchange',changed);changed();});
 worker=navigator.serviceWorker.controller||registration.active;
}
async function networkManifest(){const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),1800);try{const r=await fetch(new URL('manifest.json',root),{cache:'no-store',signal:abort.signal});if(!r.ok)throw Error('manifest');return await r.json();}catch{return null;}finally{clearTimeout(timer);}}
async function launch(m){
 status('保存済みのゲームを起動中…');const r=await fetch(new URL(m.game,root));if(!r.ok)throw Error('保存したゲーム本体を開けませんでした。通信を確認して再試行してね。');const html=await r.text();
 document.open();document.write(html);document.close();
}
async function install(m,state,label){status(label);$('progress').removeAttribute('value');const result=await command('PREPARE',m,progress);const committed=await command('COMMIT',{manifest:m,expected:state.active?.build||null});if(!committed.active)throw Error('保存済み版が変わりました。再試行してね。');return{manifest:committed.active,result};}
async function fail(error){
 if(healthy){const saved=healthy;healthy=null;try{await launch(saved);return;}catch(e){error=e;}}
 $('error').hidden=false;$('error').textContent=error.message==='quota'?'空き容量が足りず、ゲームデータを保存できませんでした。':'ゲームデータの保存を完了できませんでした。'+(/[ぁ-龯]/.test(error.message)?error.message:'通信や保存領域の設定を確認してね。');
 if(error.message==='quota'){const state=await command('STATE').catch(()=>({})),total=state.pending?.totalBytes||0;$('hint').textContent='空き容量の目安：'+bytes(Math.ceil(total*1.2)+20*1048576)+'以上。端末の空き容量を確保して再試行してね。プレイ記録は削除しません。';}
 else $('hint').textContent='初回保存や不足素材の修復には通信が必要だよ。取得済みの正常な分は次の再試行で使える。プレイ記録は削除しません。';
 $('retry').hidden=false;status('保存は未完了です');
}
async function start(){if(running)return;running=true;healthy=null;$('error').hidden=true;$('retry').hidden=true;$('saved').hidden=true;$('progress').removeAttribute('value');$('capacity').textContent='';status('起動の準備を確認中…');
 let fresh=null,finished=false;const requested=networkManifest().then(m=>{fresh=m;finished=true;return m;});
 try{
  await connect();const state=await command('STATE');
  if(state.active){const check=await command('CHECK',state.active);if(check.healthy)healthy=state.active;}
  if(healthy){
   // A slow/offline metadata response never holds a playable saved game hostage.
   if(!finished||!fresh||fresh.loader>BOOT.loader||fresh.sequence<state.active.sequence||fresh.build===state.active.build){await launch(healthy);return;}
   const installed=await install(fresh,state,'ゲームデータを保存中…');await launch(installed.manifest);return;
  }
  fresh=await requested;const target=state.active||fresh||state.pending;
  if(!target)throw Error('接続を確認して再試行してね。');
  if(!state.active&&target.loader>BOOT.loader)throw Error('起動ページが更新されているよ。通信を確認して、ページを開き直してね。');
  const installed=await install(target,state,state.active?'保存データを修復中…':'ゲームデータを保存中…');await launch(installed.manifest);
 }catch(error){await fail(error);}finally{running=false;}
}
$('retry').onclick=start;start();
})();
