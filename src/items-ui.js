// Exploration items share shop rank, the atomic save, and the existing battle tray.
const ItemMaster089=Sekasoko.ITEM_MASTER;
let itemPane089=false,itemChoice089=null,itemTarget089=null,itemScroll089={left:0,top:0};
const itemEscape089=libraryEscape079;
function closeItems089(){itemPane089=false;itemChoice089=itemTarget089=null;paintItems089();}
function openItems089(){if(busy||state.phase!=='player')return;itemPane089=true;attackMode=false;itemChoice089=itemTarget089=null;render();}
function itemSelection089(id){ambushDestination=null;itemChoice089=id;const targets=Engine.itemTargets(state,id,selectedId);itemTarget089=targets.some(p=>p.id===itemTarget089)?itemTarget089:targets[0]?.id||null;render();}
function paintItems089(){
 const tray=$('playerTray'),rail=$('itemRail089'),preview=$('itemPreview089');if(!rail)return;
 const open=itemPane089&&state.phase==='player'&&!!find(selectedId)&&!homeVisible;
 tray.classList.toggle('has-items089',open);rail.hidden=!open;preview.hidden=!open||!itemChoice089;if(!open)return;
 const old=$('itemList089');if(old?.dataset.mode==='list'){itemScroll089={left:old.scrollLeft,top:old.scrollTop};}
 const m=ItemMaster089[itemChoice089],targets=m?Engine.itemTargets(state,m.id,selectedId):[],target=targets.find(p=>p.id===itemTarget089),result=target?Engine.itemPreview(state,m.id,target.id,selectedId):null;
 rail.innerHTML='<button id="itemBack089" aria-label="アイテムから戻る">↩<small>戻る</small></button><div id="itemList089" class="item-list089"></div>';
 $('itemBack089').onclick=()=>{if(busy)return;if(itemChoice089){itemChoice089=itemTarget089=null;}else closeItems089();render();};const list=$('itemList089');list.dataset.mode=m?'confirm':'list';
 for(const item of (m?[m]:Object.values(ItemMaster089))){
  const candidates=Engine.itemTargets(state,item.id,selectedId),usable=candidates.some(p=>Engine.itemPreview(state,item.id,p.id,selectedId).ok),b=document.createElement('button');b.className='item-card089';b.disabled=busy||!usable;b.classList.toggle('chosen',item.id===itemChoice089);b.setAttribute('aria-label',item.name+' 使用可'+Items089.available(state,item.id)+'個');b.innerHTML=`<img src="${item.image}" alt=""><b>${item.name}</b><small>${Items089.available(state,item.id)}個</small>`;b.onclick=()=>{if(!itemChoice089){itemScroll089={left:list.scrollLeft,top:list.scrollTop};itemSelection089(item.id);}};list.append(b);
 }
 if(m){
  for(const p of targets){const b=document.createElement('button');b.className='item-target089';b.disabled=busy;b.innerHTML=`<b>${characterInfo(p).name}</b><small>${p.owned?'所有 #'+p.id:'HP '+p.hp+'/'+p.maxHp}${p.id===itemTarget089?' ✓':''}</small>`;b.onclick=()=>{itemTarget089=p.id;paintItems089();};list.append(b);}
  const b=document.createElement('button');b.id='itemUse089';b.className='primary';b.textContent='使う';b.disabled=busy||!result?.ok;b.onclick=useItemUI089;rail.append(b);
 }
 if(!m){list.scrollLeft=itemScroll089.left;list.scrollTop=itemScroll089.top;}
 if(m){const supply=m.id==='potion'?state.itemsRun089?.supply||0:0,deferred=state.itemsRun089?.deferred?.[m.id]||0;preview.innerHTML=`<div><img class="item-preview-icon089" src="${m.image}" alt=""><h3>${m.name}</h3><p>${m.description}</p><p class="item-result089">${result?.text||result?.error||'対象を選んでね'}</p><small>使用可 ${Items089.available(state,m.id)}個 · 通常所持 ${Items089.count(state,m.id)}個${supply?' · 支給 '+supply+'個（優先）':''}${deferred?' · 次の新規探索から '+deferred+'個':''}</small></div>`;}
}
async function useItemUI089(){
 if(busy||!itemPane089||state.phase!=='player')return;
 const token=generation,context={generation:token,revision:projectionRevision,skipVisual:false,positions:new Map(state.units.map(u=>[u.id,{x:u.x,y:u.y}])),maxHp:new Map(state.units.map(u=>[u.id,u.maxHp])),actor:null,battleSpeed,deathDuration:150,guardDuration:40,supportDuration:80};
 busy=true;const r=commitExplorationChange(()=>Engine.useItem(state,itemChoice089,itemTarget089,selectedId));if(!r){busy=false;render();return;}render();
 try{await animateEvents(r.events,context);await context.captureVisuals;}catch(e){console.error(e);}if(token!==generation)return;busy=false;
 if(state.phase!=='player'){closeItems089();render();showResult();}else{render();toast('使用したよ。行動・手番はそのまま。');}
}
let itemShop089={slot:null,page:0,confirm:false,receipt:''};
const shelfLabels100=['上段','中段','下段'];
function itemShopPage100(page,reset=false){
 const v=itemShop089,all=state.shop081.items100,pages=Math.ceil(all.length/3);
 v.page=(page+pages)%pages;
 const rows=all.slice(v.page*3,v.page*3+3);
 if(reset||!rows.some(x=>x.slot===v.slot)){
   v.slot=(rows.find(x=>!x.sold)||rows[0]).slot;v.confirm=false;v.receipt='';
 }
 return rows;
}
function openItemShop089(){
 if(busy||!state.shop081.items100&&!commitExplorationChange(()=>Items089.open(state)))return;
 itemShop089.confirm=false;itemShop089.receipt='';itemShopPage100(itemShop089.page);showShop081('items');
}
async function paintItemShop089(ui,stage,images,copy,k,revision){
 const v=itemShop089,page=itemShopPage100(v.page),P=ui.P,q=state.shop081,balance=state.economy.wd,fmt=n=>n.toLocaleString('ja-JP');
 const index=page.findIndex(x=>x.slot===v.slot),selected=page[index],m=ItemMaster089[selected.id],label=shelfLabels100[index];
 const status=p=>p.sold?'売り切れ':ItemMaster089[p.id].price>balance?'WD不足':'';
 const ready=()=>!busy&&revision===shopPaint081&&shopView081.mode==='items';
 stage.dataset.itemPage=v.page;stage.dataset.itemSelected=v.slot;stage.dataset.itemConfirm=String(v.confirm);
 ui.bg('shop',90,80);shopHost081(ui,images);
 ui.t('アイテム売場',P?106:120,36,P?18:21,ui.U,ui.jp,700,'left',0,P?125:245);
 ui.cash(P?239:684,18,balance,135);ui.note(q.rank+'店',P?60:90,P?90:94,15,ui.G);
 const btn=(id,text,rect,fn,primary=false)=>{
   const b=commerceButton080(stage,ui,id,text,rect,()=>{if(ready()&&!v.confirm)fn();},primary);
   b.disabled=v.confirm;return b;
 };
 btn('item-home','‹ HOME',P?[16,15,83,44]:[20,15,83,44],closeShop081);
 btn('item-pieces','手駒売場',[P?16:20,112,128,45],()=>showShop081('main'));
 btn('item-tab','アイテム売場',[P?16:20,164,128,45],paintShop081,true);
 const imgs=await Promise.all(page.map(p=>wdImage078(ItemMaster089[p.id].image)));
 if(!stage.isConnected||revision!==shopPaint081||shopView081.mode!=='items')return;
 const control=(i,rect,id)=>{
   const p=page[i],item=ItemMaster089[p.id];
   const b=libraryControl079(stage,[shelfLabels100[i],item.name,fmt(item.price)+' WD',status(p)].join(' ').trim(),rect,()=>{
     if(!ready()||v.confirm)return;
     v.slot=p.slot;paintShop081();
   },id,k);
   b.disabled=v.confirm;b.dataset.itemId=p.id;b.dataset.slot=p.slot;b.setAttribute('aria-pressed',String(i===index));
 };
 // Shelf outline, art, price and hit target all share one row rectangle.
 page.forEach((p,i)=>{
   const item=ItemMaster089[p.id],chosen=i===index,cx=P?272:393,w=P?156:135,h=P?90:56;
   const y=P?228+i*94:117+i*58,rect=[cx-w/2,y,w,h];
   if(chosen)ui.paint(ui.edge(...rect,7),'#ffc54a45','#ffdf87',1.5);
   if(p.sold){
     const width=P?112:86;
     ui.paint(ui.edge(cx-width/2,y+h/2-12,width,27,5),'#271711eb','#c39556');
     ui.t('売り切れ',cx,y+h/2+2,P?14:12);
   }else{
     const size=P?58:31,ph=P?25:20,pw=P?134:121,py=y+h-ph-3;
     ui.c.drawImage(imgs[i],cx-size/2,y+2,size,size);
     ui.plate(cx-pw/2,py,pw,ph,chosen?1:0,5,true);
     ui.t(item.name+'  '+fmt(item.price)+' WD',cx,py+ph/2,P?13:11,chosen?ui.U:ui.G,ui.sans,700,'center',0,pw-8);
     if(status(p)){
       const x=cx+(P?22:14),ty=y+(P?16:7);
       ui.paint(ui.edge(x,ty,48,19,4),'#720f1e','#ffcb8d');
       ui.note('WD不足',x+24,ty+10,10,ui.U);
     }
   }
   control(i,rect,'item-product-'+p.slot);
 });
 const pages=Math.ceil(q.items100.length/3);
 if(pages>1){
   const turn=step=>{itemShopPage100(v.page+step,true);paintShop081();};
   btn('item-prev','‹',P?[202,572,54,46]:[319,310,54,46],()=>turn(-1));
   btn('item-next','›',P?[288,572,54,46]:[413,310,54,46],()=>turn(1));
   ui.note((v.page+1)+' / '+pages,P?272:393,P?595:333,13,ui.U);
 }
 if(v.confirm)return confirmItem100(ui,copy,revision,selected,label,balance);
 const text=status(selected),price=fmt(m.price)+' WD',owned='所持 '+fmt(Items089.count(state,m.id))+'個';
 if(P){
   ui.panel(13,712,364,119,18);
   ui.c.drawImage(imgs[index],28,726,36,39);
   ui.t(m.name,68,746,17,ui.U,ui.jp,700,'left',0,97);
   ui.note(label,181,745,12,ui.C);
   ui.note(m.description+' · '+price,31,780,13,ui.G,'left',170);
   ui.note(owned,31,806,12,ui.S,'left',170);
   if(v.receipt)ui.note(v.receipt,280,737,12,ui.A,'center',161);
 }else{
   ui.panel(490,69,336,303,18);
   ui.t(m.name,510,100,16,ui.U,ui.jp,700,'left',0,90);
   ui.note(m.description,601,100,11,ui.G,'left',117);
   ui.note(owned,805,100,11,ui.S,'right',82);
   page.forEach((p,i)=>{
     const x=ItemMaster089[p.id],rect=[509,126+i*52,298,46],cy=rect[1]+23,chosen=i===index;
     ui.plate(...rect,chosen?1:0,5,true);
     ui.note(shelfLabels100[i],539,cy,12,chosen?ui.C:ui.S);
     ui.c.save();if(p.sold)ui.c.globalAlpha=.55;
     ui.c.drawImage(imgs[i],556,cy-15,30,30);
     ui.note(x.name,590,cy,13,ui.U,'left',68);ui.c.restore();
     if(!p.sold)ui.note(fmt(x.price)+' WD',695,cy,12,ui.G,'center',72);
     ui.note(status(p)||(chosen?'選択中':''),767,cy,12,p.sold?ui.G:status(p)?'#ffaba1':ui.C);
     control(i,rect,'item-row-'+i);
   });
   ui.note(label+'  '+price,564,311,13,ui.G,'center',107);
   if(v.receipt)ui.note(v.receipt,564,338,11,ui.A,'center',113);
 }
 const b=btn('item-buy-preview',text||'購入確認へ ›',P?[204,755,153,52]:[627,293,177,51],()=>{
   if(!status(selected)){v.confirm=true;paintShop081();}
 },!text);
 b.id='itemBuyPreview089';b.disabled=!!text;
}
function confirmItem100(ui,copy,revision,p,label,balance){
 const v=itemShop089,m=ItemMaster089[p.id],fmt=n=>n.toLocaleString('ja-JP');
 const box=ui.P?[13,526,364,288]:[469,77,364,288];
 ui.panel(...box,18);
 const el=copy(box,`<div class="item-confirm-body100">
   <header><img src="${m.image}" alt=""><h3>${label} · ${m.name} × 1</h3></header>
   <p>${itemEscape089(m.description)}　所持 ${fmt(Items089.count(state,p.id))}個</p>
   <p>購入価格　<b>${fmt(m.price)} WD</b></p>
   <p>残高　${fmt(balance)} → ${fmt(balance-m.price)} WD</p>
 </div><footer class="item-purchase-actions089"><button id="itemBuyCancel089">取消</button><button id="itemBuyConfirm089" class="primary">1個 購入する</button></footer>`);
 el.classList.add('item-shop089','item-confirm100');el.setAttribute('aria-label','アイテム購入確認');
 const valid=()=>v.confirm&&v.slot===p.slot&&!busy&&revision===shopPaint081&&shopView081.mode==='items';
 el.querySelector('#itemBuyCancel089').onclick=()=>{if(valid()){v.confirm=false;paintShop081();}};
 const b=el.querySelector('#itemBuyConfirm089');b.disabled=p.sold||m.price>balance;
 b.onclick=()=>{
   if(!valid()||b.disabled)return;
   b.disabled=true;busy=true;
   const r=commitExplorationChange(()=>Items089.buy(state,p.slot));
   busy=false;v.confirm=false;
   if(r){v.receipt=label+'の'+m.name+'を購入';render();}
   paintShop081();
 };
}
document.querySelector('.inspector').append($('itemPreview089'));
