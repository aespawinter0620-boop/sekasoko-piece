// Dedicated development screens share Engine transactions with the battle tray.
let fusionSort090='default';
const developmentView090={training:{sort:'species',query:'',role:'',page:0},awakening:{sort:'species',query:'',role:'',page:0}};
let awakeningView090={baseId:null,sort:'levelAsc',onlySelected:false,scroll:0,page:0};
const developmentOwned090=()=>[state.king,...state.roster];
function developmentSort090(rows,sort){return rows.slice().sort(sort==='species'?Sekasoko.speciesCompare:sort==='levelAsc'?(a,b)=>Growth.level(a)-Growth.level(b)||(a.acquiredOrder||0)-(b.acquiredOrder||0):sort==='levelDesc'?(a,b)=>Growth.level(b)-Growth.level(a)||(a.acquiredOrder||0)-(b.acquiredOrder||0):sort==='starAsc'?(a,b)=>Growth.stars(a)-Growth.stars(b)||(a.acquiredOrder||0)-(b.acquiredOrder||0):sort==='starDesc'?(a,b)=>Growth.stars(b)-Growth.stars(a)||(a.acquiredOrder||0)-(b.acquiredOrder||0):(a,b)=>(a.acquiredOrder||0)-(b.acquiredOrder||0));}
function developmentSortOptions090(value){return [['species','種族順'],['levelAsc','Lv 昇順'],['levelDesc','Lv 降順'],['starAsc','★ 昇順'],['starDesc','★ 降順'],['acquired','入手順']].map(([k,t])=>`<option value="${k}" ${value===k?'selected':''}>${t}</option>`).join('');}
function developmentCard090(p,{role='',selected=false,attribute='',disabled=false}={}){
 const st=Growth.stats(p),rank=rankText(p),stars=rank==='KING'?0:Growth.stars(p),favorite=!!p.favorite,key=rank+':'+stars+':'+Number(favorite),frame=SHOWCASE_FRAMES.deployed;
 const corners='<span class="sc-state-frame" aria-hidden="true">'+Object.entries(frame).filter(([r])=>r!=='plate').map(([r,src])=>'<img class="sc-frame-'+r+'" src="'+src+'" alt="" draggable="false">').join('')+'</span>';
 return `<div class="development-slot094"><button class="development-card090 sc-card" ${attribute} ${disabled?'disabled':''} aria-pressed="${selected}" aria-label="${libraryEscape079(role+' '+characterInfo(p).name+' '+rank+' Lv.'+Growth.level(p)+' ★'+Growth.stars(p)+' 個体 #'+p.id)}"><span class="sc-stage" data-form-key="${characterKey(p)}">${corners}${roleHTML098(p)}<img class="sc-base" src="${rank==='KING'&&!favorite?Sekasoko.SHOWCASE_MEDIA.bases.KING:emptyShowcaseBase}" data-base-key="${key}" data-base-rank="${rank}" data-base-stars="${stars}" data-base-favorite="${Number(favorite)}" alt="" draggable="false"><span class="sc-figure">${characterHTML(p)}</span></span><span class="sc-caption"><small class="development-role094 ${role.includes('子')?'consumption094':''}">${selected?'✓ ':''}${role}</small><b>${characterInfo(p).name}</b><small>${Sekasoko.roleLabels096[roleKey098(p)]||''} · ${rank} · Lv.${Growth.level(p)} · ★${Growth.stars(p)}</small><small class="development-id094">#${p.id}</small><small>EXP ${p.exp||0} · 最大HP ${st.hp} · ATK ${st.atk}</small>${Engine.stockOwned(state,p.id)?'<small>◆ 探索ストック</small>':''}</span></button></div>`;
}
function fitDevelopment094(){if(!modal.classList.contains('development090'))return;for(const g of modal.querySelectorAll('.development-grid094'))g.style.setProperty('--development-shelf094','url("'+Sekasoko.SHOWCASE_MEDIA.shelves[portraitView?'portrait':'landscape']+'")');paintShowcaseBases();fitShowcaseFigures();}
const developmentResize094=new ResizeObserver(()=>requestAnimationFrame(fitDevelopment094));developmentResize094.observe(modal);

function awakeningPossible090(base){if(base.type==='king'||!Engine.canDevelop(state,base.id)||Growth.stars(base)>=10)return false;const child=state.roster.find(p=>p.id!==base.id&&p.type===base.type&&!Engine.materialError(state,p.id,'awakening'));if(!child)return false;const preview=Engine.awakeningPreview(state,base.id,[child.id]);return preview.ok&&preview.to>preview.from;}
function showDevelopment090(kind,restoreScroll=0){
 if(busy||!Engine.developmentAvailable(state))return;
 const v=developmentView090[kind],parent=kind==='awakening';
 const all=developmentOwned090().filter(p=>Engine.canDevelop(state,p.id));
 const eligible=parent?all.filter(awakeningPossible090):all;
 const label=parent?'覚醒の親を選択':'強化する個体';
 const hint=parent?'覚醒可能 '+new Set(eligible.map(p=>p.type)).size+'種類 · 残す親と、同種の子を選択':'経験の結晶 '+(state.crystals||0)+' EXP · 対象と成長を確認';
 openModal('development',`<header><div class="eyebrow">GROW YOUR COMPANION</div><h2 id="modalTitle">${label} <span id="developmentRole104"></span></h2><p>${hint}</p></header>
   <nav class="development-toolbar090"><label>検索<input id="developmentQuery090" value="${libraryEscape079(v.query)}" type="search"></label><label>並べ替え<select id="developmentSort090">${developmentSortOptions090(v.sort)}</select></label></nav>
   ${Sekasoko.legacy095?'':showcaseRoleBar(v.role)}
   <div class="development-scroll090 development-grid094"></div>
   <footer class="development-footer090"><button id="developmentBack090">${homeVisible?'HOMEへ':'戻る'}</button><button id="developmentPrev090">前へ</button><span id="developmentPage104"></span><button id="developmentNext090">次へ</button></footer>`);
 const grid=modal.querySelector('.development-grid094'),roles=modal.querySelectorAll('[data-shelf-role]');
 const query=$('developmentQuery090'),prev=$('developmentPrev090'),next=$('developmentNext090');
 function refresh(scroll=0){
   const q=v.query.trim().normalize('NFKC').toLowerCase(),role=roles.length?v.role:'';
   const matches=eligible.filter(p=>(!role||roleKey098(p)===role)&&(!q||(characterInfo(p).name+' '+p.id).normalize('NFKC').toLowerCase().includes(q)));
   const rows=developmentSort090(matches,v.sort),pages=Math.max(1,Math.ceil(rows.length/24));
   v.page=Math.max(0,Math.min(v.page,pages-1));
   for(const b of roles)b.setAttribute('aria-pressed',String(b.dataset.shelfRole===role));
   $('developmentRole104').textContent=roles.length?(Sekasoko.roleLabels096[role]||'すべて')+' · '+rows.length+'体':'';
   $('developmentPage104').textContent=rows.length?`${v.page+1}/${pages}`:'';
   prev.hidden=next.hidden=!rows.length;prev.disabled=!v.page;next.disabled=v.page+1>=pages;
   grid.innerHTML=rows.slice(v.page*24,(v.page+1)*24).map(p=>developmentCard090(p,{role:parent?'残す親':'強化対象',attribute:`data-development-owned="${p.id}"`})).join('');
   if(!rows.length){
     const none=parent?'覚醒できる親はまだいません':'強化できる個体がいません';
     const advice=parent?'覚醒には★10未満の非王の親と、消費できる同種の子が必要です。ロック・編成などの素材条件も確認してください。':'育成可能な所持個体と探索の状態を確認し、HOMEから入り直してください。';
     grid.innerHTML=`<section class="development-empty094"><h3>${eligible.length?'検索結果は0体です':none}</h3><p>${eligible.length?'ロールや検索条件を変えてください。':advice}</p><button id="developmentEmpty094">${eligible.length?'条件をクリア':parent?'強化を確認する':'戻る'}</button></section>`;
     $('developmentEmpty094').onclick=()=>{
       if(!eligible.length)return parent?showDevelopment090('training'):closeModal();
       query.value=v.query=v.role='';v.page=0;refresh();
     };
   }
   grid.scrollTop=scroll;requestAnimationFrame(fitDevelopment094);
 }
 for(const b of roles)b.onclick=()=>{if(v.role!==b.dataset.shelfRole){v.role=b.dataset.shelfRole;v.page=0;refresh();}};
 query.oninput=query.onchange=()=>{if(v.query!==query.value){v.query=query.value;v.page=0;refresh();}};
 $('developmentSort090').onchange=e=>{v.sort=e.target.value;v.page=0;refresh();};
 prev.onclick=()=>{v.page--;refresh();};next.onclick=()=>{v.page++;refresh();};
 $('developmentBack090').onclick=closeModal;
 grid.onclick=e=>{
   const id=e.target.closest('[data-development-owned]')?.dataset.developmentOwned;
   if(!id)return;
   const scroll=grid.scrollTop,back=()=>showDevelopment090(kind,scroll);
   if(parent)showAwakening(id,[],back);else showTraining(id,back);
 };
 refresh(restoreScroll);
}
function showAwakening(baseId,chosen=[],backTo=null){
 const base=ownedPiece(baseId),first=Engine.awakeningPreview(state,baseId,chosen);if(!first.ok){toast(first.error);return;}
 if(awakeningView090.baseId!==baseId)awakeningView090={baseId,sort:'levelAsc',onlySelected:false,scroll:0,page:0};const v=awakeningView090;
 openModal('awakening',`<header><div class="eyebrow">AWAKEN YOUR COMPANION</div><h2 id="modalTitle">${characterInfo(base).name}の覚醒</h2>${developmentCard090(base,{role:'残す親',disabled:true})}</header><nav class="development-toolbar090"><label>子の並べ替え<select id="awakeSort090">${developmentSortOptions090(v.sort)}</select></label><label><input id="awakeSelected090" type="checkbox" ${v.onlySelected?'checked':''}>選択中のみ</label></nav><div id="awakeningMaterials" class="development-scroll090 awakening-materials development-grid094"></div><div class="development-pager090"><button id="awakePrev">前へ</button><span id="awakePage"></span><button id="awakeNext">次へ</button></div><footer class="development-footer090"><div id="awakeningPreview" role="status"></div><div class="development-actions090"><button id="awakeBack">戻る</button><button id="awakeClear090">解除</button><button id="awakeAuto090">自動選択</button><button id="awakeConfirm" class="primary">覚醒確認</button></div></footer>`);
 function refresh(){
  const box=$('awakeningMaterials'),result=Engine.awakeningPreview(state,baseId,chosen);if(!result.ok){toast(result.error);return;}
  const rows=developmentSort090(state.roster.filter(p=>p.id!==baseId&&p.type===base.type&&!Engine.materialError(state,p.id,'awakening')&&(!v.onlySelected||chosen.includes(p.id))),v.sort),pages=Math.max(1,Math.ceil(rows.length/24));v.page=Math.min(v.page,pages-1);
  box.innerHTML=rows.slice(v.page*24,(v.page+1)*24).map(p=>developmentCard090(p,{role:'消費する子',selected:chosen.includes(p.id),attribute:`data-awake-material="${p.id}"`})).join('')||'<p class="development-empty094">条件に合う子がいません。選択中のみの絞り込み、ロック・編成などの素材条件を確認してください。</p>';box.scrollTop=v.scroll;
  $('awakeningPreview').innerHTML=`選択 <b>${chosen.length}体</b> · 親 ★${result.from} → <b>★${result.to}</b> · 継承EXP <b>＋${result.inheritedEXP}</b>${result.discarded?`<strong> · 超過${result.discarded}体分は消滅</strong>`:''}`;
  requestAnimationFrame(fitDevelopment094);$('awakePage').textContent=`${v.page+1}/${pages}`;$('awakePrev').disabled=v.page===0;$('awakeNext').disabled=v.page===pages-1;$('awakeConfirm').disabled=!chosen.length;
 }
 $('awakeningMaterials').onscroll=e=>v.scroll=e.target.scrollTop;
 $('awakeningMaterials').onclick=e=>{const id=e.target.closest('[data-awake-material]')?.dataset.awakeMaterial;if(!id)return;chosen=chosen.includes(id)?chosen.filter(x=>x!==id):[...chosen,id];refresh();};
 $('awakeSort090').onchange=e=>{v.sort=e.target.value;v.page=0;v.scroll=0;refresh();};$('awakeSelected090').onchange=e=>{v.onlySelected=e.target.checked;v.page=0;v.scroll=0;refresh();};
 for(const[id,n]of [['awakePrev',-1],['awakeNext',1]])$(id).onclick=()=>{v.page+=n;v.scroll=0;refresh();};
 $('awakeClear090').onclick=()=>{chosen=[];refresh();};$('awakeAuto090').onclick=()=>{chosen=Engine.awakeningAutoSelect(state,baseId,chosen);refresh();};$('awakeBack').onclick=()=>backTo?backTo():showDevelopment090('awakening');
 $('awakeConfirm').onclick=()=>{
  const result=Engine.awakeningPreview(state,baseId,chosen);if(!result.ok||!chosen.length){toast(result.error||'適格な素材を選んでね。');return;}
  openModal('awakeningConfirm',`<header><div class="eyebrow">CONFIRM MATERIAL CONSUMPTION</div><h2 id="modalTitle">${chosen.length}体の子を消費する？</h2></header><div class="development-scroll090 development-grid094">${developmentCard090(base,{role:'残す親',disabled:true})}${chosen.map(id=>developmentCard090(ownedPiece(id),{role:'消費する子',selected:true,disabled:true})).join('')}</div><footer class="development-footer090"><p>親 ★${result.from} → ★${result.to} · 継承EXP ＋${result.inheritedEXP}<br>Lv ${Growth.level(base)} → ${Growth.level(result.future)} · 最大HP ${result.before.hp} → ${result.after.hp} · ATK ${result.before.atk} → ${result.after.atk}${result.discarded?`<br><strong>★10超過${result.discarded}体分は消滅</strong>`:''}<br>子は永久に消費するよ。</p><div class="development-actions090"><button id="awakeCancel">選択へ戻る</button><button id="awakeApply" class="primary">確認して消費する</button></div></footer>`);
  requestAnimationFrame(fitDevelopment094);$('awakeCancel').onclick=()=>showAwakening(baseId,chosen,backTo);$('awakeApply').onclick=async()=>{if(busy||$('awakeApply').disabled)return;busy=true;$('awakeApply').disabled=true;const r=commitExplorationChange(()=>Engine.awaken(state,baseId,chosen,true));busy=false;if(!r){showAwakening(baseId,chosen,backTo);return;}await presentAutomaticDescents(r.events);render();if(backTo)backTo();else showDevelopment090('awakening');toast(`★${r.from} → ★${r.to}`);};
 };
 refresh();
}
// Accepted standalone circular assets already contain their golden rims.
const homeDevelopment090=document.createElement('nav');homeDevelopment090.className='home-development090';homeDevelopment090.setAttribute('aria-label','育成');
const homeDevelopmentIcons091={training:'assets/home/ver091/training.webp',awakening:'assets/home/ver091/awakening.webp',fusion:'assets/home/ver091/fusion.webp'};
homeDevelopment090.innerHTML=['training','awakening','fusion'].map((id,i)=>`<button data-home-action="${id}" aria-label="${['強化','覚醒','ランクアップ合成'][i]}"><img src="${homeDevelopmentIcons091[id]}" alt=""><b>${['強化','覚醒','ランクアップ'][i]}</b></button>`).join('');$('homeScene').append(homeDevelopment090);
