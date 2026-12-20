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
function openItemShop089(){itemShop089.confirm=false;itemShop089.receipt='';showShop081('items');}
async function paintItemShop089(ui,stage,images,copy,k,revision){
 const v=itemShop089,m=ItemMaster089[v.id],P=ui.P,balance=Sekasoko.Economy.ensure(state).wd,rank=Shop081.ensure(state).rank,all=Object.values(ItemMaster089),page=all.slice(v.page*3,v.page*3+3);
 ui.bg('shop',90,80);ui.topbar('アイテム売場','THE MOONLIT SHOP','HOME',balance);shopHost081(ui,images,v.confirm);ui.note(rank+'店',P?60:90,P?100:104,16,ui.G);
 const btn=(id,label,rect,fn,primary=false)=>commerceButton080(stage,ui,id,label,rect,fn,primary);
 btn('item-home','‹ HOME',P?[12,12,88,44]:[16,12,88,44],closeShop081);if(!v.confirm){btn('item-pieces','手駒売場',P?[12,132,136,46]:[18,118,130,46],()=>showShop081('main'));btn('item-tab','アイテム売場',P?[12,186,136,46]:[18,170,130,46],()=>{v.confirm=false;paintShop081();},true);}
 const imgs=await Promise.all(page.map(x=>wdImage078(x.image)));if(!stage.isConnected||shopView081.mode!=='items'||revision!==shopPaint081)return;
 {
  page.forEach((x,i)=>{const cx=P?278:393,y=P?265+i*112:125+i*64,locked=!Items089.unlocked(state,x.id),image=imgs[i],w=P?92:54;ui.c.save();if(locked){ui.c.filter='brightness(0)';ui.c.globalAlpha=.65;}ui.c.drawImage(image,cx-w/2,y-w*.8,w,w);ui.c.restore();ui.plate(cx-(P?65:62),y+(P?18:11),P?130:124,P?31:25,0,5,true);ui.note(locked?x.rank+'店で解放':x.name+' '+x.price+' WD',cx,y+(P?34:24),P?14:11,ui.G);const b=libraryControl079(stage,locked?x.rank+'店で解放':x.name,[cx-(P?67:64),y-w*.85,P?134:128,P?114:62],()=>{v.id=x.id;v.quantity=1;v.receipt='';paintShop081();},'item-product-'+x.id,k);b.disabled=locked||v.confirm;});
  if(!v.confirm){btn('item-prev','‹',P?[211,610,54,46]:[324,320,54,46],()=>{v.page=(v.page+4)%5;paintShop081();});btn('item-next','›',P?[297,610,54,46]:[420,320,54,46],()=>{v.page=(v.page+1)%5;paintShop081();});ui.note(v.page+1+' / 5',P?280:399,P?633:343,14,ui.G);}
 }
 const box=P?(v.confirm?[13,425,364,405]:[13,712,364,119]):[487,74,334,290];ui.panel(...box,18);const[x,y,w,h]=box;
 const el=copy([x+12,y+10,w-24,h-20],`<div class="item-shop-copy089"><h3><img src="${m.image}" alt="">${m.name} <small>所持 ${Items089.count(state,m.id)}個</small></h3><p>${m.description} · 単価 ${m.price.toLocaleString()} WD</p>${v.receipt?'<p role="status">'+itemEscape089(v.receipt)+'</p>':''}${v.confirm?`<p>数量 <b id="itemQty089">${v.quantity}</b>個</p><div class="item-qty089">${['−10','−1','＋1','＋10','MAX'].map((t,i)=>`<button data-qty089="${i}">${t}</button>`).join('')}</div><p>合計 <b>${(m.price*v.quantity).toLocaleString()}</b> WD</p><p>${balance.toLocaleString()} → <b>${(balance-m.price*v.quantity).toLocaleString()}</b> WD</p><p>${Items089.active(state)?'探索中断中：次の新規探索から使用可能':'次の探索へ持ち込めます'}</p><div class="item-purchase-actions089"><button id="itemBuyCancel089">取消</button><button id="itemBuyConfirm089" class="primary">${v.quantity}個 購入する</button></div>`:`<button id="itemBuyPreview089" class="primary">購入確認へ ›</button>`}</div>`);el.classList.add('item-shop089');el.style.setProperty('--item-control-min',44/k+'px');
 if(v.confirm){for(const b of el.querySelectorAll('[data-qty089]'))b.onclick=()=>{const i=+b.dataset.qty089;v.quantity=i===4?Math.floor(balance/m.price):Math.max(0,Math.min(Number.MAX_SAFE_INTEGER, v.quantity+[-10,-1,1,10][i]));paintShop081();};el.querySelector('#itemBuyCancel089').onclick=()=>{v.confirm=false;paintShop081();};const b=el.querySelector('#itemBuyConfirm089');b.disabled=!Items089.unlocked(state,m.id)||v.quantity<1||!Number.isSafeInteger(m.price*v.quantity)||m.price*v.quantity>balance;b.onclick=()=>{if(busy||b.disabled)return;b.disabled=true;busy=true;const r=commitExplorationChange(()=>Items089.buy(state,m.id,v.quantity));busy=false;if(r){v.receipt=`${m.name} ${r.quantity}個を購入 · 残高 ${r.balance} WD${r.deferred?' · 次の新規探索から使用可能':''}`;v.confirm=false;render();}paintShop081();};}else{const b=el.querySelector('#itemBuyPreview089');b.disabled=!Items089.unlocked(state,m.id);b.onclick=()=>{v.confirm=true;paintShop081();};}
}

document.querySelector('.inspector').append($('itemPreview089'));
