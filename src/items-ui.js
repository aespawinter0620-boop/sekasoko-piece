// Exploration items share shop rank, the atomic save, and the existing battle tray.
const Items089=Sekasoko.Items,ItemMaster089=Sekasoko.ITEM_MASTER;
let itemPane089=false,itemChoice089=null,itemTarget089=null,itemScroll089={left:0,top:0};
const itemEscape089=libraryEscape079;
function closeItems089(){itemPane089=false;itemChoice089=itemTarget089=null;paintItems089();}
function openItems089(){if(busy||state.phase!=='player')return;itemPane089=true;attackMode=false;itemChoice089=itemTarget089=null;paintItems089();}
function itemSelection089(id){itemChoice089=id;const targets=Engine.itemTargets(state,id,selectedId);itemTarget089=targets.some(p=>p.id===itemTarget089)?itemTarget089:targets[0]?.id||null;paintItems089();}
function paintItems089(){
 const tray=$('playerTray'),rail=$('itemRail089'),preview=$('itemPreview089');if(!rail)return;
 const open=itemPane089&&state.phase==='player'&&!!find(selectedId)&&!homeVisible;
 tray.classList.toggle('has-items089',open);rail.hidden=!open;preview.hidden=!open||!itemChoice089;if(!open)return;
 const old=$('itemList089');if(old?.dataset.mode==='list'){itemScroll089={left:old.scrollLeft,top:old.scrollTop};}
 const m=ItemMaster089[itemChoice089],targets=m?Engine.itemTargets(state,m.id,selectedId):[],target=targets.find(p=>p.id===itemTarget089),result=target?Engine.itemPreview(state,m.id,target.id,selectedId):null;
 rail.innerHTML='<button id="itemBack089" aria-label="アイテムから戻る">↩<small>戻る</small></button><div id="itemList089" class="item-list089"></div>';
 $('itemBack089').onclick=()=>{if(busy)return;if(itemChoice089){itemChoice089=itemTarget089=null;paintItems089();}else closeItems089();};const list=$('itemList089');list.dataset.mode=m?'confirm':'list';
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
let itemShop089={id:'potion',page:0,quantity:1,confirm:false,receipt:''};
function itemShopPage0902(page,reset=false){
 const v=itemShop089,all=Object.values(ItemMaster089),pages=Math.ceil(all.length/3);
 v.page=(page+pages)%pages;const rows=all.slice(v.page*3,v.page*3+3);
 if(reset||!rows.some(x=>x.id===v.id&&Items089.unlocked(state,x.id))){v.id=rows.find(x=>Items089.unlocked(state,x.id))?.id||null;v.quantity=1;v.receipt='';}
 return rows;
}
function openItemShop089(){itemShop089.confirm=false;itemShop089.receipt='';itemShopPage0902(itemShop089.page);showShop081('items');}
async function paintItemShop089(ui,stage,images,copy,k,revision){
 const v=itemShop089,page=itemShopPage0902(v.page),m=ItemMaster089[v.id],P=ui.P,balance=Sekasoko.Economy.ensure(state).wd,rank=Shop081.ensure(state).rank,fmt=n=>n.toLocaleString('ja-JP');
 stage.dataset.itemPage=v.page;stage.dataset.itemSelected=v.id||'';stage.dataset.itemConfirm=String(v.confirm);
 ui.bg('shop',90,80);shopHost081(ui,images,v.confirm);ui.t('アイテム売場',P?106:120,36,P?18:21,ui.U,ui.jp,700,'left',0,P?125:245);ui.cash(P?239:684,18,balance,135);ui.note(rank+'店',P?60:90,P?90:94,15,ui.G);
 const btn=(id,label,rect,fn,primary=false)=>{const b=commerceButton080(stage,ui,id,label,rect,fn,primary);b.disabled=v.confirm;return b;};
 btn('item-home','‹ HOME',P?[16,15,83,44]:[20,15,83,44],closeShop081);
 btn('item-pieces','手駒売場',[P?16:20,112,128,45],()=>showShop081('main'));
 btn('item-tab','アイテム売場',[P?16:20,164,128,45],()=>{if(!v.confirm)paintShop081();},true);
 const imgs=await Promise.all(page.map(x=>wdImage078(x.image)));if(!stage.isConnected||shopView081.mode!=='items'||revision!==shopPaint081)return;
 const select=x=>{if(v.confirm||!Items089.unlocked(state,x.id))return;v.id=x.id;v.quantity=1;v.receipt='';paintShop081();};
 page.forEach((x,i)=>{
  const cx=P?278:393,y=P?265+i*112:125+i*64,locked=!Items089.unlocked(state,x.id),w=P?92:54,chosen=x.id===v.id;
  if(chosen)ui.plate(cx-(P?65:62),y-(P?78:45),P?130:124,P?108:60,1,6,true);
  ui.c.save();if(locked){ui.c.filter='brightness(0)';ui.c.globalAlpha=.65;}ui.c.drawImage(imgs[i],cx-w/2,y-w*.8,w,w);ui.c.restore();
  ui.plate(cx-(P?65:62),y+(P?18:11),P?130:124,P?31:25,0,5,true);ui.note(locked?'🔒 '+x.rank+'店で解放':x.name+' '+fmt(x.price)+' WD',cx,y+(P?34:24),P?13:11,locked?ui.S:ui.G);
  const rect=P?[211,188.8+i*112,134,110]:[329,79.1+i*64,128,62],b=libraryControl079(stage,locked?'🔒 '+x.rank+'店で解放':x.name,rect,()=>select(x),'item-product-'+x.id,k);
  b.disabled=locked||v.confirm;b.dataset.itemId=x.id;b.setAttribute('aria-pressed',String(chosen));
 });
 const pages=Math.ceil(Object.keys(ItemMaster089).length/3),turn=step=>{if(v.confirm)return;itemShopPage0902(v.page+step,true);paintShop081();};
 btn('item-prev','‹',P?[211,610,54,46]:[324,320,54,46],()=>turn(-1));btn('item-next','›',P?[297,610,54,46]:[420,320,54,46],()=>turn(1));ui.note((v.page+1)+' / '+pages,P?280:399,P?633:343,14,ui.G);
 if(!v.confirm){
  if(!P){
   ui.panel(490,69,336,303,18);ui.note(m?m.name+' · '+m.description:'このページは未解放',509,100,13,ui.G,'left',298);
   for(let i=0;i<3;i++){const x=page[i],locked=!x||!Items089.unlocked(state,x.id),chosen=x?.id===v.id,rect=[509,127+i*52,298,46];ui.plate(...rect,chosen?1:0,5,true);ui.note(x?(locked?'🔒 '+x.rank+'店で解放':x.name+' · '+fmt(x.price)+' WD'):'—',525,150+i*52,13,locked?ui.S:ui.G,'left',268);const b=libraryControl079(stage,x?(locked?'🔒 '+x.rank+'店で解放':x.name+' 一覧'):'空き行',rect,()=>x&&select(x),'item-row-'+i,k);b.disabled=locked;b.dataset.itemId=x?.id||'';b.setAttribute('aria-pressed',String(chosen));}
   ui.note(m?fmt(m.price)+' WD':'未選択',563,309,13,ui.C);ui.note(m?'所持 '+fmt(Items089.count(state,m.id))+'個':'購入不可',563,332,11,ui.S);
   if(v.receipt)ui.note(v.receipt,658,357,10,ui.G,'center',300);
  }else{
   ui.panel(13,712,364,119,18);const d=copy([25,721,175,100],m?`<div class="item-shop-copy089"><h3><img src="${m.image}" alt="">${m.name}</h3><p>${itemEscape089(m.description)} · ${fmt(m.price)} WD</p><small>所持 ${fmt(Items089.count(state,m.id))}個</small>${v.receipt?'<p role="status">'+itemEscape089(v.receipt)+'</p>':''}</div>`:'<p>このページは未解放<br>購入できる商品がありません</p>');d.classList.add('item-shop089');
  }
  const rect=P?[213,764,144,49]:[627,293,177,51];ui.btn('item-buy-preview','購入確認へ ›',...rect,true,14);const b=libraryControl079(stage,'購入確認へ ›',rect,()=>{if(!m||v.confirm)return;v.confirm=true;paintShop081();},'item-buy-preview',k);b.id='itemBuyPreview089';b.disabled=!m||!Items089.unlocked(state,m.id);return;
 }
 if(!m){v.confirm=false;paintShop081();return;}
 const box=P?[13,511,364,322]:[469,58,364,322],total=m.price*v.quantity,after=balance-total,long=[balance,total,after,v.quantity].some(n=>fmt(n).length>12);ui.panel(...box,18);
 const el=copy(box,`<div class="item-confirm-body0902"><header class="item-confirm-title0902"><img src="${m.image}" alt=""><h3>${m.name}<small>所持 ${fmt(Items089.count(state,m.id))}個</small></h3></header><div class="item-confirm-unit0902"><span>単価</span><b>${fmt(m.price)} WD</b></div><div class="item-confirm-quantity0902"><span>数量</span><b><span id="itemQty089">${fmt(v.quantity)}</span>個</b></div><div class="item-qty089">${['−10','−1','＋1','＋10','MAX'].map((t,i)=>`<button data-qty089="${i}">${t}</button>`).join('')}</div><div class="item-confirm-total0902"><span>合計</span><b>${fmt(total)} WD</b></div><div class="item-confirm-balance0902"><span>残高</span><b>${fmt(balance)}</b><span>→</span><b>${fmt(after)}</b></div>${Items089.active(state)?'<p class="item-confirm-notice0902">次の新規探索から使用可能</p>':''}</div><footer class="item-purchase-actions089"><button id="itemBuyCancel089">取消</button><button id="itemBuyConfirm089" class="primary">${fmt(v.quantity)}個 購入する</button></footer>`);
 el.classList.add('item-shop089','item-confirm0902');el.classList.toggle('is-long',long);el.setAttribute('aria-label','アイテム購入確認');el.style.setProperty('--item-control-min',44/k+'px');
 for(const b of el.querySelectorAll('[data-qty089]'))b.onclick=()=>{if(!v.confirm||busy||revision!==shopPaint081)return;const i=+b.dataset.qty089;v.quantity=i===4?Math.floor(balance/m.price):Math.max(0,Math.min(Number.MAX_SAFE_INTEGER,v.quantity+[-10,-1,1,10][i]));paintShop081();};
 el.querySelector('#itemBuyCancel089').onclick=()=>{if(!v.confirm||busy||revision!==shopPaint081)return;v.confirm=false;paintShop081();};
 const b=el.querySelector('#itemBuyConfirm089');b.disabled=!Items089.unlocked(state,m.id)||v.quantity<1||!Number.isSafeInteger(total)||total>balance;
 b.onclick=()=>{if(busy||b.disabled||!v.confirm||revision!==shopPaint081||Sekasoko.Items.active(state))return;b.disabled=true;busy=true;const r=commitExplorationChange(()=>Items089.buy(state,m.id,v.quantity));busy=false;if(r){v.receipt=`${m.name} ${fmt(r.quantity)}個を購入 · 残高 ${fmt(r.balance)} WD`;v.confirm=false;render();}paintShop081();};
}

document.querySelector('.inspector').append($('itemPreview089'));
