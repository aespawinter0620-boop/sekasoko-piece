'use strict';
// Offline interaction and geometry checks. State fixtures exist only in this test's in-memory HTML.
const { chromium }=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const artifacts=path.join(__dirname,'..','artifacts','responsive');
fs.mkdirSync(artifacts,{recursive:true});
const {readGameHTML,serveFixture}=require('./html_fixture.cjs');
const html=readGameHTML();
// #113: one of each NAMED starter, F base values, assault and recipient matchup.
// Use a 25 HP guard to preserve the original two-hit redirect before support reaches the target.
const armyCollection=require('./army_fixture.cjs');
const qaHTML=html.replace('Sekasoko.Items.settle(state);','Sekasoko.Items.settle(state,()=>1);').replace('function acquire(state,unitId,draw=Math.random)','function acquire(state,unitId,draw=()=>0)').replace("let skillEffectsMode='normal'","let skillEffectsMode='off'").replace('function act(state, action, draw = Math.random, evadeDraw = draw)', 'function act(state, action, draw = () => 0, evadeDraw = () => 1)').replace('let state = initialState(), selectedId',`globalThis.__qaSeedCaptures = ${armyCollection.seedCaptures.toString()};globalThis.__qaSeedEnemies = ${armyCollection.seedEnemies.toString()};let state = (globalThis.__qaState = __qaSeedEnemies(Engine.createRun(${JSON.stringify(armyCollection())}),MASTER)), selectedId`)
  .replace('state=Engine.createRun(collection,true);','state=(globalThis.__qaState=Engine.createRun(collection,true));')
  // Existing synthetic fixtures replace ownership; isolate them from persistent storage.
  .replace('function saveState() {',"function saveState() { collection={player:JSON.parse(JSON.stringify(state.player)),king:{...state.king,id:state.kingId,type:'king'},crystals:state.crystals||0,deploymentLayout:{...state.deploymentLayout},roster:state.roster.map(p=>({...p})),formation:state.formation.slice(),nextId:state.nextId}; return true;").replace('globalThis.Sekasoko.inspect =','globalThis.__qaFormation=showFormation;globalThis.__qaShowcaseRows=()=>showcaseView.rows;globalThis.Sekasoko.inspect =');
assert.notEqual(qaHTML,html,'The test-only state capture must match the UI entry point.');
// Captured before VER.004 from the verified VER.003 HTML; keeps CI comparison independent of ignored artifacts.
const BASELINE003={"390x844":{"width":339.984375,"height":218.546875},"375x667":{"width":324.984375,"height":208.90625},"320x568":{"width":280,"height":180},"844x390":{"width":437.109375,"height":280.984375},"667x375":{"width":390,"height":250.703125},"812x375":{"width":413.765625,"height":265.984375},"844x330":{"width":365.546875,"height":234.984375},"1440x1000":{"width":1043,"height":670.5}};
// Recorded VER.006 geometry: army scaling must preserve the accepted UI layout.
const BASELINE006={"390x844":{"board":{"x":24,"y":381.09375,"width":342,"height":430.90625},"frame":{"x":14,"y":371.09375,"width":362,"height":450.90625},"hud":{"x":14,"y":8,"width":362,"height":61},"status":{"x":14,"y":77,"width":362,"height":177.59375}},"375x667":{"board":{"x":33.9296875,"y":248.015625,"width":307.140625,"height":386.984375},"frame":{"x":23.9296875,"y":238.015625,"width":327.140625,"height":406.984375},"hud":{"x":14,"y":8,"width":347,"height":61},"status":{"x":14,"y":77,"width":347,"height":151}},"320x568":{"board":{"x":42.546875,"y":243.03125,"width":234.90625,"height":295.96875},"frame":{"x":33.546875,"y":234.03125,"width":252.90625,"height":313.96875},"hud":{"x":11,"y":6,"width":298,"height":57},"status":{"x":11,"y":70,"width":298,"height":156}},"844x390":{"board":{"x":27,"y":17,"width":532,"height":342},"frame":{"x":17,"y":7,"width":552,"height":362},"hud":{"x":582,"y":7,"width":245,"height":91},"status":{"x":582,"y":106,"width":245,"height":271}},"667x375":{"board":{"x":27,"y":80.4375,"width":410,"height":263.5625},"frame":{"x":17,"y":70.4375,"width":430,"height":283.5625},"hud":{"x":460,"y":7,"width":190,"height":91},"status":{"x":460,"y":106,"width":190,"height":256}},"812x375":{"board":{"x":27,"y":17.015625,"width":508.65625,"height":326.984375},"frame":{"x":17,"y":7.015625,"width":528.65625,"height":346.984375},"hud":{"x":558.65625,"y":7,"width":236.34375,"height":91},"status":{"x":558.65625,"y":106,"width":236.34375,"height":256}},"844x330":{"board":{"x":23,"y":14.015625,"width":446.4375,"height":286.984375},"frame":{"x":14,"y":5.015625,"width":464.4375,"height":304.984375},"hud":{"x":488.4375,"y":5,"width":341.5625,"height":81},"status":{"x":488.4375,"y":92,"width":341.5625,"height":226}},"1440x1000":{"board":{"x":27,"y":266.359375,"width":1093,"height":702.640625},"frame":{"x":17,"y":256.359375,"width":1113,"height":722.640625},"hud":{"x":1143,"y":7,"width":280,"height":91},"status":{"x":1143,"y":106,"width":280,"height":881}}};
const PORTRAIT={width:390,height:844}, LANDSCAPE={width:844,height:390};
const viewports=[PORTRAIT,{width:375,height:667},{width:320,height:568},LANDSCAPE,{width:667,height:375},{width:812,height:375},{width:844,height:330},{width:1440,height:1000}];
(async()=>{
 const fixtureServer=await serveFixture(qaHTML);
 const browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--no-sandbox']});
 const page=await browser.newPage({viewport:PORTRAIT,deviceScaleFactor:1});
 const errors=[],requests=[],comparisons=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 page.on('request',r=>{if(/^https?:/.test(r.url())&&!(r.isNavigationRequest()&&r.url()===fixtureServer.url))requests.push(r.url());});
 let passed=0;
 async function openPlayerTray(){const button=page.locator('#trayHands');if(await button.isVisible())await button.click();}
 async function waitWithKing(){const id=await page.evaluate(()=>Sekasoko.inspect().units.find(u=>u.side==='player'&&u.type==='king').id);const king=page.locator(`[data-unit-id="${id}"]`);if(await king.getAttribute('aria-pressed')!=='true')await king.click();await page.locator('#trayWait').click();}
 async function check(name,fn){await fn();passed++;console.log(`PASS ${name}`);}
 async function resize(viewport){await page.setViewportSize(viewport);await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));}
 async function load(viewport=PORTRAIT,classic=true){await resize(viewport);await page.goto('about:blank');await page.goto(fixtureServer.url,{waitUntil:'load'});if(await page.locator('#homeSurface').isVisible())await page.locator('#homeScene [data-home-action="explore"]').click();await page.waitForSelector('.unit');if(classic)await sparseBattle();}
 async function normaliseBattle(){await page.evaluate(()=>{
   const s=__qaState;s.hands??={player:[],enemy:[]};let changed=false;const pieces=[...s.units,...s.hands.player,...s.hands.enemy],used=new Set(pieces.filter(u=>u.originSide==='player'&&u.rosterId).map(u=>u.rosterId));
   for(const u of pieces){if(!Object.hasOwn(u,'originSide')){u.originSide=u.side;changed=true;}if(!Object.hasOwn(u,'currentSide')){u.currentSide=u.side;changed=true;}if(!Object.hasOwn(u,'location')){u.location=s.units.includes(u)?'board':'hand';changed=true;}if(!Object.hasOwn(u,'rosterId')){u.rosterId=null;changed=true;if(u.originSide==='player'&&u.type!=='king'){let owned=s.roster.find(p=>p.type===u.type&&!used.has(p.id));if(!owned){owned={id:`qa-owned-${u.id}`,type:u.type};s.roster.push(owned);}u.rosterId=owned.id;used.add(owned.id);}}}
   if(changed){const ids=pieces.filter(u=>u.originSide==='player'&&u.type!=='king').map(u=>u.rosterId);if(ids.length<=11)s.formation=ids;}__qaSeedCaptures(s);
 });}
 async function holdCaptured(types,side='player'){
   await normaliseBattle();await page.evaluate(({types,side})=>{const s=__qaState;for(let i=0;i<types.length;i++){const type=types[i],source=s.units.find(u=>u.side!==side&&u.type===type&&u.type!=='king')||s.units.find(u=>u.side!==side&&u.type!=='king');const piece=source||{id:`qa-held-${side}-${s.nextId++}`,originSide:side==='player'?'enemy':'player',rosterId:null};if(source)s.units=s.units.filter(u=>u.id!==source.id);piece.type=type;piece.side=side;piece.currentSide=side;piece.location='hand';piece.hp=0;piece.maxHp=Sekasoko.MASTER[type].hp;piece.x=null;piece.y=null;s.hands[side].push(piece);}s.candidates=Sekasoko.Engine.rewardPreview(s).map(p=>p.type);__qaSeedCaptures(s,true);},{types,side});
 }
 async function sparseBattle(){
   const anchor=await page.evaluate(()=>{
     const s=__qaState,id=s.units.find(u=>u.side==='player'&&u.type==='king').id;s.roster=['knight','archer','slime'].map(type=>s.roster.find(p=>p.type===type));s.formation=s.roster.map(p=>p.id);
     const defs=[['king','player',0,2],['knight','player',1,1],['archer','player',0,4],['slime','player',1,4],['king','enemy',6,2],['slime','enemy',5,1],['goblin','enemy',5,2],['slime','enemy',5,3]];
     s.units=defs.map(([type,side,x,y],i)=>({id:i?`qa-sparse-${i}`:id,type,side,x,y,hp:Sekasoko.MASTER[type].hp,maxHp:Sekasoko.MASTER[type].hp}));s.history={};s.hands={player:[],enemy:[]};s.battleFinalized=false;s.candidates=[];s.lastRewards=[];s.lastRewardDetails=[];s.lastReturns=[];return id;
   });await normaliseBattle();await page.locator(`[data-unit-id="${anchor}"]`).click();await page.mouse.click(1,1);
 }
 async function snapshot(){return await page.evaluate(()=>Sekasoko.inspect());}
 async function finishRecruitment(){
   await page.waitForSelector('#acquireBtn,#floorManage,#retryBtn');
   for(let i=0;i<5&&await page.locator('#acquireBtn').count();i++){
     await page.waitForFunction(()=>!document.querySelector('#acquireBtn')||!document.querySelector('#acquireBtn').disabled);
     if(!await page.locator('#acquireBtn').count())break;
     await page.locator('#acquireBtn').click();
     await page.waitForFunction(()=>document.querySelector('#sendToReserve')||Sekasoko.inspect().acquisition?.pendingResult==null);
     if(await page.locator('#sendToReserve').count())await page.locator('#sendToReserve').click();
     await page.waitForFunction(()=>Sekasoko.inspect().acquisition?.pendingResult==null);
   }
   if(await page.evaluate(()=>Sekasoko.inspect().phase==='victory')){await page.waitForSelector('#floorManage');await page.locator('#floorManage').click();await page.locator('[data-showcase-tab="owned"]').click();}
 }

 async function ready(){if(await page.evaluate(()=>Sekasoko.inspect().phase==='placement'))await page.locator('#waitBtn').click();await page.waitForFunction(()=>Sekasoko.inspect().phase==='player'&&!document.querySelector('#waitBtn').disabled);}
 async function select(type='knight'){
   await normaliseBattle();const id=await page.evaluate(type=>__qaState.units.find(u=>u.type===type&&u.side==='player').id,type);
   await page.locator(`[data-unit-id="${id}"]`).click();return id;
 }
 async function installUnits(defs){const anchor=await page.evaluate(defs=>{const s=__qaState,id=s.units.find(u=>u.side==='player'&&u.type==='king').id;s.units=defs.map((d,i)=>({...d,id:i===0?id:d.id,hp:d.hp??Sekasoko.MASTER[d.type].hp,maxHp:Sekasoko.MASTER[d.type].hp}));s.history={};s.hands={player:[],enemy:[]};s.battleFinalized=false;s.candidates=[];s.lastRewards=[];s.lastRewardDetails=[];s.lastReturns=[];return id;},defs);await normaliseBattle();await page.locator(`[data-unit-id="${anchor}"]`).click();await page.mouse.click(1,1);}
 async function passiveFixture(royal=false,viewport=PORTRAIT){await load(viewport);const defs=[{id:'qa-chain-pk',type:'king',side:'player',x:0,y:2},{id:'qa-chain-orc',type:'orc',side:'player',x:3,y:2},{id:'qa-chain-a1',type:'archer',side:'player',x:2,y:2},{id:'qa-chain-a2',type:'firefly',side:'player',x:3,y:0},{id:'qa-chain-guard',type:'golem',side:'enemy',x:4,y:1,hp:25}];if(royal)defs.push({id:'qa-chain-target',type:'king',side:'enemy',x:4,y:2,hp:1},{id:'qa-chain-a3',type:'firefly',side:'player',x:3,y:3});else defs.push({id:'qa-chain-target',type:'goblin',side:'enemy',x:4,y:2,hp:33},{id:'qa-chain-ek',type:'king',side:'enemy',x:6,y:2});await installUnits(defs);return{actor:'qa-chain-orc',target:'qa-chain-target',guard:'qa-chain-guard'};}
 async function observePassiveNotifications(){await page.evaluate(()=>{globalThis.__qaPassiveNotifications=[];globalThis.__qaPassiveCues=[];new MutationObserver(()=>{if(document.querySelector('#toast').textContent.includes('ランク 捕獲！'))__qaPassiveNotifications.push(document.querySelector('#toast').textContent);}).observe(document.querySelector('#toast'),{childList:true});new MutationObserver(rs=>{for(const r of rs)for(const n of r.addedNodes)if(n instanceof Element&&n.matches('.passive-cue,.support-score100'))__qaPassiveCues.push({source:n.dataset.sourceId,effect:n.dataset.effect});}).observe(document.body,{childList:true,subtree:true});});}
 async function selectedPresentation(){return {
   text:await page.locator('#inspectorBody').textContent(),
   selection:await page.locator('.unit.is-selected').getAttribute('data-unit-id'),
   moves:await page.locator('.cell.legal').evaluateAll(es=>es.map(e=>`${e.dataset.x},${e.dataset.y}`).sort()),
   targets:await page.locator('.unit.is-target').evaluateAll(es=>es.map(e=>e.dataset.unitId).sort()),
   attackMode:await page.locator('#normalAttackBtn').getAttribute('aria-pressed')
 };}
 async function fixture(){
   await page.evaluate(()=>{
     const s=__qaState;s.turn=17;s.totalActions=16;
     s.roster.push({id:'qa-owned-slime',type:'slime'});
     s.units.find(u=>u.type==='knight'&&u.side==='player').hp=2;
     s.units.find(u=>u.type==='king'&&u.side==='player').hp=9;
     s.log.unshift('回転検証：捕獲手駒と残りHPを保持。');
   });await holdCaptured(['slime','goblin','slime']);
 }
 async function boardRect(){return await page.locator('#board').evaluate(e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};});}
 async function fixed(before){assert.deepEqual(await boardRect(),before,'board position and size must be independent of UI content');}
 async function assertLayout(bottomInset=0){
   const report=await page.evaluate(bottomInset=>{
     const issues=[],b=document.querySelector('#board').getBoundingClientRect();
     const rect=e=>e.getBoundingClientRect(),inside=r=>r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1;
     const contained=(r,c)=>r.left>=c.left-1&&r.top>=c.top-1&&r.right<=c.right+1&&r.bottom<=c.bottom+1;
     const portrait=innerHeight>=innerWidth,cols=portrait?5:7,rows=portrait?7:5;
     const cells=[...document.querySelectorAll('.cell')],units=Sekasoko.inspect().units;
     if(document.documentElement.scrollWidth>innerWidth+1)issues.push('horizontal document overflow');
     if(!inside(b)||b.bottom>innerHeight-bottomInset+1)issues.push('board outside unobscured viewport');
     const frame=rect(document.querySelector('.board-wrap'));if(!inside(frame)||frame.bottom>innerHeight-bottomInset+1)issues.push('board frame clips viewport');
     if(cells.length!==35)issues.push(`cell count ${cells.length}`);
     const first=rect(cells[0]);
     if(Math.abs(first.height/first.width-(portrait?.90:10/9))>.002)issues.push(`cell H/W must equal portrait .90 / landscape 10/9 (${first.width}×${first.height})`);
     if(Math.abs(b.width/b.height-(portrait?50/63:63/50))>.003)issues.push('board display aspect ratio');
     const seen=new Set();
     for(const cell of cells){
       const r=rect(cell),x=+cell.dataset.x,y=+cell.dataset.y,col=portrait?y:x,row=portrait?6-x:y;
       if(Math.abs(r.width-first.width)>1||Math.abs(r.height-first.height)>1)issues.push(`unequal cell ${x},${y}`);
       if(Math.abs(r.left-(b.left+col*b.width/cols))>1||Math.abs(r.top-(b.top+row*b.height/rows))>1)issues.push(`incorrect independent projection ${x},${y}`);
       const actualCol=Math.round((r.left-b.left)/r.width),actualRow=Math.round((r.top-b.top)/r.height);seen.add(`${actualCol},${actualRow}`);
       const cx=r.left+r.width/2,cy=r.top+r.height/2;if(!inside(r))issues.push(`cell outside viewport ${x},${y}`);
       const occupied=units.find(u=>u.x===x&&u.y===y),hit=document.elementFromPoint(cx,cy);
       if(occupied?hit?.closest('[data-unit-id]')?.dataset.unitId!==occupied.id:hit?.closest('.cell')!==cell)issues.push(`wrong hit layer ${x},${y}`);
     }
     if(seen.size!==35)issues.push('display projection is not bijective');
     const compact=document.body.classList.contains('compact-landscape'),hud=rect(document.querySelector('#hud')||document.querySelector('.topbar')),status=rect(document.querySelector('.inspector'));
     if(!inside(hud)||(!compact&&!inside(status)))issues.push('HUD/status outside viewport');
     if(compact?!contained(hud,rect(document.querySelector('#enemyTray'))):portrait?status.bottom>b.top+1:(status.left<b.right-1||hud.left<b.right-1||hud.bottom>status.top+1))issues.push('portrait-above / landscape-right HUD and status layout');
     for(const selector of ['#floorNum','#turnNum','#phaseBadge','#menuBtn']){const e=document.querySelector(selector),r=rect(e),region=hud;if(!e.checkVisibility({checkVisibilityCSS:true})||!inside(r)||!contained(r,region))issues.push(`HUD/action control not visible ${selector}`);}
     const body=document.querySelector('#inspectorBody'),bodyRect=rect(document.querySelector('#inspectorScroll')),hasSelection=!!document.querySelector('.unit.is-selected,.hand-piece.is-hand-selected');
     if(compact?(!document.querySelector('#detailsBtn').checkVisibility({checkVisibilityCSS:true})||document.querySelector('#detailsBtn').disabled===hasSelection||body.checkVisibility({checkVisibilityCSS:true})):(hasSelection?(!body.checkVisibility({checkVisibilityCSS:true})||!inside(bodyRect)||!contained(bodyRect,status)):body.checkVisibility({checkVisibilityCSS:true})))issues.push('selected details visibility does not match selection');
     const upright=e=>{let m=new DOMMatrix();for(let n=e;n&&n!==document.body;n=n.parentElement){const t=getComputedStyle(n).transform;if(t!=='none')m=new DOMMatrix(t).multiply(m);}return Math.abs(m.b)<.001&&Math.abs(m.c)<.001&&m.a>0&&m.d>0;};
     const ink=[],intersects=(a,b)=>a.left<b.right-.1&&b.left<a.right-.1&&a.top<b.bottom-.1&&b.top<a.bottom-.1;
     for(const e of document.querySelectorAll('[data-unit-id]')){
       const u=units.find(u=>u.id===e.dataset.unitId);if(!u){issues.push('stale unit after action');continue;}
       const cell=document.querySelector(`.cell[data-x="${u.x}"][data-y="${u.y}"]`),c=rect(cell),r=rect(e),token=rect(e.querySelector('.token')),hp=e.querySelector('.hp'),h=rect(hp),emoji=e.querySelector('.emoji');
       if(!inside(r)||!hp.checkVisibility({checkVisibilityCSS:true})||!inside(h)||hp.textContent!==u.hp+' / '+u.maxHp)issues.push(`unit/HP not visible or synchronized ${u.id}`);
       if(!contained(r,c)||!contained(token,c)||!contained(h,c))issues.push(`piece or HP overlaps another cell ${u.id}`);
       if(Math.abs((r.left+r.width/2)-(c.left+c.width/2))>1||Math.abs((r.top+r.height/2)-(c.top+c.height/2))>1)issues.push(`unit not on projected logical cell ${u.id}`);
       for(const p of [r,h])if(document.elementFromPoint(p.left+p.width/2,p.top+p.height/2)?.closest('[data-unit-id]')!==e)issues.push(`unit/HP center blocked ${u.id}`);
       if(!upright(emoji)||!upright(hp))issues.push(`icon or HP rotated ${u.id}`);
       const name=e.querySelector('.unit-name');if(name?.checkVisibility({checkVisibilityCSS:true}))issues.push(`board name should be hidden ${u.id}`);
       if(!e.getAttribute('aria-label').includes(Sekasoko.characterInfo(u).name))issues.push(`accessible unit name missing ${u.id}`);
       const range=document.createRange();range.selectNodeContents(hp);ink.push({id:u.id,rect:range.getBoundingClientRect()});
     }
     for(let i=0;i<ink.length;i++)for(let j=i+1;j<ink.length;j++)if(intersects(ink[i].rect,ink[j].rect))issues.push(`adjacent HP text overlap ${ink[i].id}/${ink[j].id}`);
     return{issues,compact,viewport:[innerWidth,innerHeight],board:b.toJSON(),frame:frame.toJSON(),hud:hud.toJSON(),status:status.toJSON(),cell:[first.width,first.height]};
   },bottomInset);assert.deepEqual(report.issues,[],JSON.stringify(report));return report;
 }
 async function stage(name){await page.waitForFunction(name=>document.querySelector('#board').dataset.animation===name,name);}
 async function projectedUnits(){
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   const issues=await page.evaluate(()=>{
     const b=document.querySelector('#board').getBoundingClientRect(),p=innerHeight>=innerWidth,cols=p?5:7,rows=p?7:5,out=[];
     for(const u of Sekasoko.inspect().units){const e=document.querySelector(`[data-unit-id="${u.id}"]`);if(!e){out.push(`missing ${u.id}`);continue;}const r=e.getBoundingClientRect(),x=b.left+((p?u.y:u.x)+.5)*b.width/cols,y=b.top+((p?6-u.x:u.y)+.5)*b.height/rows;if(Math.abs(r.left+r.width/2-x)>1||Math.abs(r.top+r.height/2-y)>1)out.push(`stale projection ${u.id}`);if(e.querySelector('.hp').textContent!==u.hp+' / '+u.maxHp)out.push(`stale HP ${u.id}`);}
     return out;
   });assert.deepEqual(issues,[]);
 }
 async function moveFrames(id,path){
   const report=await page.evaluate(({id,path})=>{
     const e=document.querySelector(`[data-unit-id="${id}"]`),p=innerHeight>=innerWidth,cols=p?5:7,rows=p?7:5,b=document.querySelector('#board').getBoundingClientRect();
     const animations=e.getAnimations().filter(a=>a.effect?.target===e),frames=animations.flatMap(a=>a.effect.getKeyframes()).filter(f=>f.left!==undefined&&f.top!==undefined);
     const expected=path.map(q=>({left:(p?q.y:q.x)/cols*100,top:(p?6-q.x:q.y)/rows*100}));
     const values=frames.map(f=>({left:String(f.left).endsWith('%')?parseFloat(f.left):parseFloat(f.left)/b.width*100,top:String(f.top).endsWith('%')?parseFloat(f.top):parseFloat(f.top)/b.height*100}));return{expected,values};
   },{id,path});assert.ok(report.values.length>=2,'move must expose real projected WAAPI keyframes');for(const f of report.values)assert.ok(report.expected.some(p=>Math.abs(p.left-f.left)<.1&&Math.abs(p.top-f.top)<.1),JSON.stringify(report));
 }
 async function bumpDirection(actorId,target){
   const report=await page.evaluate(({actorId,target})=>{
     const actor=Sekasoko.inspect().units.find(u=>u.id===actorId),token=document.querySelector(`[data-unit-id="${actorId}"] .token`),b=document.querySelector('#board').getBoundingClientRect(),p=innerHeight>=innerWidth,cols=p?5:7,rows=p?7:5;
     const point=q=>({x:(p?q.y:q.x)*b.width/cols,y:(p?6-q.x:q.y)*b.height/rows}),a=point(actor),t=point(target);
     const vectors=token.getAnimations().flatMap(a=>a.effect.getKeyframes()).filter(f=>f.transform&&f.transform!=='none').map(f=>{const m=new DOMMatrix(f.transform);return[m.e,m.f];});vectors.sort((a,b)=>Math.hypot(...b)-Math.hypot(...a));return{expected:[t.x-a.x,t.y-a.y],actual:vectors[0]};
   },{actorId,target});assert.ok(report.actual&&Math.hypot(...report.actual)>1,'attack must expose a real lunge keyframe');const cosine=(report.expected[0]*report.actual[0]+report.expected[1]*report.actual[1])/(Math.hypot(...report.expected)*Math.hypot(...report.actual));assert.ok(cosine>.98,JSON.stringify(report));
 }
 async function effectAnchors(targetId,target){
   const report=await page.evaluate(({targetId,target})=>{
     const b=document.querySelector('#board').getBoundingClientRect(),p=innerHeight>=innerWidth,cols=p?5:7,rows=p?7:5,cx=b.left+((p?target.y:target.x)+.5)*b.width/cols,cy=b.top+((p?6-target.x:target.y)+.5)*b.height/rows,out=[];
     const dying=document.querySelector(`[data-unit-id="${targetId}"]`);if(dying){const r=dying.getBoundingClientRect();if(Math.hypot(r.left+r.width/2-cx,r.top+r.height/2-cy)>Math.max(22,b.width/cols*.4))out.push('dying piece retained old projection');}
     for(const e of document.querySelectorAll('.floating-damage')){const r=e.getBoundingClientRect();if(Math.abs(r.left+r.width/2-cx)>b.width/cols||Math.abs(r.top+r.height/2-cy)>b.height/rows)out.push('damage popup retained old projection');}return out;
   },{targetId,target});assert.deepEqual(report,[]);
 }
 async function selectNormalAttack(){assert.equal(await page.locator('#normalAttackBtn').isVisible(),false);}
 async function openLog(){await page.locator('#menuBtn').click();await page.locator('#logBtn').click();}
 async function assertCTA(selector){
   const button=page.locator(selector);await button.scrollIntoViewIfNeeded();
   const report=await button.evaluate(e=>{
     const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2),m=document.querySelector('#modal'),mr=m.getBoundingClientRect();
     return {visible:e.checkVisibility(),enabled:!e.disabled,inside:r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,hit:hit===e||e.contains(hit),modalInside:mr.left>=0&&mr.top>=0&&mr.right<=innerWidth+1&&mr.bottom<=innerHeight+1,overflow:m.scrollWidth-m.clientWidth};
   });
   assert.deepEqual(report,{visible:true,enabled:true,inside:true,hit:true,modalInside:true,overflow:0});
 }
 async function assertCTAForOwned(card){await card.scrollIntoViewIfNeeded();const report=await card.evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e.checkVisibility({checkVisibilityCSS:true})&&r.top>=0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&(hit===e||e.contains(hit));});assert.equal(report,true,'owned piece card must remain reachable');}
 async function rotateModal(selector){
   const before=await snapshot();
   for(const viewport of [PORTRAIT,LANDSCAPE,PORTRAIT]){
     await resize(viewport);await assertCTA(selector);assert.deepEqual(await snapshot(),before);
   }
 }
 async function attackKing(floor=1){
   await holdCaptured(['slime','goblin']);await page.evaluate(floor=>{
     const s=__qaState;s.floor=floor;
     const a=s.units.find(u=>u.type==='archer'&&u.side==='player');a.x=3;a.y=2;
     s.units.find(u=>u.type==='king'&&u.side==='enemy').hp=1;
   },floor);
   await select('archer');const id=await page.evaluate(()=>__qaState.units.find(u=>u.type==='king'&&u.side==='enemy').id);
   await page.locator(`[data-unit-id="${id}"]`).click();
 }
 try{
   for(const viewport of viewports)await check(`${viewport.width}×${viewport.height}: true24 unit/HP taps, portrait .90 / landscape 10/9 projection and VER.024 fixed board and portrait commands`,async()=>{
     await load(viewport,false);assert.equal((await snapshot()).units.length,24);const b=await boardRect(),initialKnight=await select();const metrics=await assertLayout();await fixed(b);const parity=BASELINE006[`${viewport.width}x${viewport.height}`];assert.ok(metrics.compact||metrics.hud.height<parity.hud.height,'Normal HUD stays compact; a zero-width residual uses the tray HUD');assert.ok(metrics.compact||metrics.status.height>0,'Status uses only the remaining space, with modal detail access at zero width');const old=BASELINE003[`${viewport.width}x${viewport.height}`];assert.ok(metrics.cell[0]>=28&&metrics.cell[1]>=25,'Projected cells remain readable and tappable');comparisons.push({viewport,old,actual:metrics,areaGrowth:b.width*b.height/(old.width*old.height)});await page.screenshot({path:path.join(artifacts,`${viewport.width}x${viewport.height}-ver007-24units.png`)});
     await page.locator(`[data-unit-id="${initialKnight}"]`).click();const fullArmy=await snapshot();
     for(const u of fullArmy.units){
       const target=page.locator(`[data-unit-id="${u.id}"]`);
       for(const part of [target,target.locator('.hp')]){const r=await part.boundingBox();await page.mouse.click(r.x+r.width/2,r.y+r.height/2);assert.equal(await target.getAttribute('aria-pressed'),'true');await page.mouse.click(1,1);assert.equal(await page.locator('.unit.is-selected').count(),0);}
       assert.deepEqual(await snapshot(),fullArmy);await fixed(b);
     }
     await sparseBattle();await select();await fixed(b);
     const enemy=await page.evaluate(()=>__qaState.units.find(u=>u.type==='goblin'&&u.side==='enemy').id);await page.locator(`[data-unit-id="${enemy}"]`).click();await fixed(b);await assertLayout();
     await page.locator(`[data-unit-id="${enemy}"]`).click();await fixed(b);await assertLayout();
     await page.evaluate(()=>{const a=__qaState.units.find(u=>u.type==='archer'&&u.side==='player');a.x=3;a.y=2;});await select('archer');await selectNormalAttack();await fixed(b);await assertLayout();
     if(await page.locator('#cancelAttackBtn').isVisible())await page.locator('#cancelAttackBtn').click();await fixed(b);
     await openLog();await fixed(b);await page.keyboard.press('Escape');await fixed(b);
     await page.locator('#menuBtn').click();await fixed(b);await page.locator('#closeMenuBtn').click();await fixed(b);
     await page.screenshot({path:path.join(artifacts,`${viewport.width}x${viewport.height}.png`)});
     const before=await snapshot();await page.locator('.cell[data-x="3"][data-y="3"]').click();assert.deepEqual(await snapshot(),before);await page.locator('.cell[data-x="3"][data-y="3"]').click();await ready();assert.equal((await snapshot()).totalActions,before.totalActions+2);await fixed(b);await assertLayout();
   });
   await check('All 35 display centers obey the independent inverse transform and asymmetric real clicks preserve logical rules',async()=>{
     for(const viewport of [PORTRAIT,LANDSCAPE]){
       await load(viewport);const portrait=viewport.height>=viewport.width;
       const initial=await snapshot(),initialBoard=await boardRect();
       for(const [side,col,row] of portrait?[['player',2,6],['enemy',2,0]]:[['player',0,2],['enemy',6,2]]){
         const k=initial.units.find(u=>u.side===side&&u.type==='king'),r=await page.locator(`[data-unit-id="${k.id}"]`).boundingBox(),cols=portrait?5:7,rows=portrait?7:5;
         assert.ok(Math.abs(r.x+r.width/2-(initialBoard.x+(col+.5)*initialBoard.width/cols))<1);assert.ok(Math.abs(r.y+r.height/2-(initialBoard.y+(row+.5)*initialBoard.height/rows))<1);
       }
       const anchor=await page.evaluate(()=>{
         const s=__qaState,id=s.units[0].id,defs=[['king','player',0,2],['knight','player',1,0],['archer','player',2,4],['mage','player',3,0],['king','enemy',6,2],['goblin','enemy',4,1],['slime','enemy',5,3],['orc','enemy',6,4]];
         s.units=defs.map(([type,side,x,y],i)=>({id:i?`qa-asym-${i}`:id,type,side,x,y,hp:Sekasoko.MASTER[type].hp,maxHp:Sekasoko.MASTER[type].hp}));return id;
       });
       await normaliseBattle();await page.locator(`[data-unit-id="${anchor}"]`).click();await page.mouse.click(1,1);await assertLayout();
       const before=await snapshot(),b=await boardRect(),cols=portrait?5:7,rows=portrait?7:5;
       for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
         const x=portrait?6-row:col,y=portrait?col:row,px=b.x+(col+.5)*b.width/cols,py=b.y+(row+.5)*b.height/rows;
         const logical=await page.evaluate(({px,py})=>{const e=document.elementsFromPoint(px,py).find(e=>e.matches('.cell'));return e?{x:+e.dataset.x,y:+e.dataset.y}:null;},{px,py});assert.deepEqual(logical,{x,y});
         await page.mouse.click(px,py);const occupant=before.units.find(u=>u.x===x&&u.y===y);
         if(occupant){assert.equal(await page.locator('.unit.is-selected').getAttribute('data-unit-id'),occupant.id);await page.mouse.click(1,1);}else assert.equal(await page.locator('.unit.is-selected').count(),0);
         assert.deepEqual(await snapshot(),before);
       }
       const point=(x,y)=>({x:b.x+((portrait?y:x)+.5)*b.width/cols,y:b.y+((portrait?6-x:y)+.5)*b.height/rows});
       await page.mouse.click(...Object.values(point(1,0)));assert.equal(await page.locator('.unit.is-selected').getAttribute('data-unit-id'),'qa-asym-1');
       await page.mouse.click(...Object.values(point(2,1)));assert.deepEqual(await snapshot(),before);await page.mouse.click(...Object.values(point(2,1)));await ready();const after=await snapshot();assert.equal(after.totalActions,before.totalActions+2);assert.deepEqual([after.units.find(u=>u.id==='qa-asym-1').x,after.units.find(u=>u.id==='qa-asym-1').y],[2,1]);await assertLayout();
       await page.screenshot({path:path.join(artifacts,`asymmetric-${viewport.width}x${viewport.height}.png`)});
     }
   });
   await check('Battle floors are neutral and placement-only logical camps retain 15 / 5 / 15 cells',async()=>{
     for(const viewport of [PORTRAIT,LANDSCAPE]){
       await load(viewport);
       const result=await page.evaluate(()=>{
         const b=document.querySelector('#board'),cell=x=>document.querySelector(`.cell[data-x="${x}"]`);
         const neutral=getComputedStyle(cell(0)).backgroundColor===getComputedStyle(cell(6)).backgroundColor;
         b.dataset.phase='placement';const different=getComputedStyle(cell(0)).backgroundColor!==getComputedStyle(cell(6)).backgroundColor;
         const counts=['player','neutral','enemy'].map(c=>document.querySelectorAll(`.cell[data-camp="${c}"]`).length);
         b.dataset.phase=Sekasoko.inspect().phase;return{neutral,different,counts};
       });assert.deepEqual(result,{neutral:true,different:true,counts:[15,5,15]});
     }
   });
   await check('Portrait→landscape→portrait retains selected stats, exact highlights, damaged HP, candidates and full state',async()=>{
     await load(PORTRAIT,false);await fixture();await select();assert.equal((await snapshot()).units.length,21);assert.equal((await snapshot()).hands.player.length,3);
     const before=await snapshot(),presentation=await selectedPresentation();
     assert.match(presentation.text,/セオ/);assert.match(presentation.text,/2/);
     for(const viewport of [LANDSCAPE,PORTRAIT]){
       await resize(viewport);await assertLayout();
       assert.deepEqual(await snapshot(),before);assert.deepEqual(await selectedPresentation(),presentation);
       assert.deepEqual((await snapshot()).candidates.slice().sort(),[]);
     }
   });
   await check('Ranged red targets survive rotation and a real target click deals damage followed by one AI response',async()=>{
     await load();await page.evaluate(()=>{
       const s=__qaState,a=s.units.find(u=>u.side==='player'&&u.type==='archer');a.x=3;a.y=2;
       const target=s.units.find(u=>u.side==='enemy'&&u.type==='slime');target.x=4;target.y=2;const other=s.units.find(u=>u.side==='enemy'&&u.type==='slime'&&u.id!==target.id);other.x=6;other.y=4; // Keep this damage/rotation fixture free of automatic slime merging.
     });
     const archer=await select('archer');await selectNormalAttack();const before=await snapshot(),presentation=await selectedPresentation();assert.equal(presentation.attackMode,'false');
     assert.ok(presentation.targets.length>0,'ranged fixture must expose red enemy targets');
     assert.ok(await page.locator('.cell.attackable').count()>0);
     for(const viewport of [LANDSCAPE,PORTRAIT]){
       await resize(viewport);await assertLayout();
       assert.deepEqual(await snapshot(),before);assert.deepEqual(await selectedPresentation(),presentation);
     }
     const target=before.units.find(u=>u.side==='enemy'&&u.type==='slime'&&u.x===4&&u.y===2);
     await page.locator(`[data-unit-id="${target.id}"]`).click();await ready();
     const after=await snapshot();assert.equal(after.units.find(u=>u.id===target.id).hp,target.hp-9);
     assert.equal(after.totalActions,before.totalActions+2);assert.equal(after.turn,before.turn+2);
     assert.ok(after.units.some(u=>u.id===archer));
     await page.waitForTimeout(750);assert.deepEqual(await snapshot(),after);
   });
   await check('Rotation during a player move animation preserves the action and produces exactly one AI response',async()=>{
     async function perform(rotating){
       await load();await fixture();await select();const before=await snapshot();
       await page.locator('.cell[data-x="3"][data-y="1"]').click();assert.deepEqual(await snapshot(),before);await page.locator('.cell[data-x="3"][data-y="1"]').click();
       if(rotating){
         await stage('move');const actorId=before.units.find(u=>u.type==='knight'&&u.side==='player').id;await moveFrames(actorId,[{x:1,y:1},{x:2,y:1},{x:3,y:1}]);
         const inFlight=await snapshot();assert.equal(inFlight.totalActions,before.totalActions+1);
         await resize(LANDSCAPE);assert.deepEqual(await snapshot(),inFlight);await projectedUnits();
         await resize(PORTRAIT);await projectedUnits();await page.screenshot({path:path.join(artifacts,'move-rotation.png')});
       }
       await ready();const after=await snapshot();assert.equal(after.totalActions,before.totalActions+2);
       await page.waitForTimeout(750);assert.deepEqual(await snapshot(),after);return after;
     }
     const control=await perform(false),rotated=await perform(true);assert.deepEqual(rotated,control);await assertLayout();
   });
   for(const lethal of [false,true])await check(`${lethal?'Death':'Attack'} animation rotation reprojects effects, matches control state and runs AI once${lethal?' with one capture notification':''}`,async()=>{
     async function perform(rotating){
       await load(rotating?PORTRAIT:LANDSCAPE);
       await page.evaluate(lethal=>{
         const s=__qaState,a=s.units.find(u=>u.type==='archer'&&u.side==='player');a.x=2;a.y=2;
         const k=s.units.find(u=>u.type==='king'&&u.side==='enemy');k.x=6;k.y=4;
         const target=s.units.find(u=>u.type==='goblin'&&u.side==='enemy');target.x=4;target.y=1;target.hp=lethal?1:33;
         const slimes=s.units.filter(u=>u.type==='slime'&&u.side==='enemy');slimes[0].x=5;slimes[0].y=0;slimes[1].x=6;slimes[1].y=3;
         globalThis.__qaCandidateNotifications=[];
         new MutationObserver(records=>{for(const record of records)if(record.type==='childList'&&document.querySelector('#toast').textContent.includes('ランク 捕獲！'))__qaCandidateNotifications.push(document.querySelector('#toast').textContent);}).observe(document.querySelector('#toast'),{childList:true,subtree:true});
       },lethal);
       const actor=await select('archer');await selectNormalAttack();const before=await snapshot(),target=before.units.find(u=>u.type==='goblin'&&u.side==='enemy');
       await page.locator(`[data-unit-id="${target.id}"]`).click();await stage('attack');await bumpDirection(actor,target);
       if(lethal)await stage('death');
       if(rotating){
         const inFlight=await snapshot();assert.equal(inFlight.totalActions,before.totalActions+1);
         await resize(LANDSCAPE);assert.deepEqual(await snapshot(),inFlight);await projectedUnits();if(lethal)await effectAnchors(target.id,target);
         await page.screenshot({path:path.join(artifacts,`${lethal?'death':'attack'}-rotation.png`)});
       }
       await ready();const after=await snapshot();assert.equal(after.totalActions,before.totalActions+2);assert.equal(after.roster.length,before.roster.length);await projectedUnits();
       if(lethal){const captured=after.hands.player.find(u=>u.id===target.id);assert.ok(captured);assert.equal(captured.location,'hand');assert.equal(captured.originSide,'enemy');assert.equal(captured.hp,0);assert.deepEqual(after.candidates,['goblin']);assert.equal(await page.locator(`[data-unit-id="${target.id}"]`).count(),0);const notifications=await page.evaluate(()=>__qaCandidateNotifications);assert.equal(notifications.length,1);assert.match(notifications[0],/ゴブリン/);}else assert.equal(after.units.find(u=>u.id===target.id).hp,target.hp-9);
       await page.waitForTimeout(750);assert.deepEqual(await snapshot(),after);return after;
     }
     const control=await perform(false),rotated=await perform(true);assert.deepEqual(rotated,control);await assertLayout();
   });
   await check('Full24-army enemy-thinking rotation preserves candidates, roster, log and schedules one AI action',async()=>{
     async function perform(rotating){
       await load(PORTRAIT,false);await fixture();await select();const before=await snapshot();
       await waitWithKing();
       if(rotating){
         await page.waitForFunction(()=>Sekasoko.inspect().phase==='enemy'&&document.querySelector('#waitBtn').disabled);
         const waiting=await snapshot();assert.equal(waiting.totalActions,before.totalActions+1);
         await resize(LANDSCAPE);assert.deepEqual(await snapshot(),waiting);
         await resize(PORTRAIT);
       }
       await ready();const after=await snapshot();assert.equal(after.totalActions,before.totalActions+2);
       await page.waitForTimeout(750);assert.deepEqual(await snapshot(),after);return after;
     }
     assert.deepEqual(await perform(true),await perform(false));await assertLayout();
   });
   for(const interrupt of ['guard','attack','death','support'])await check(`Passive-chain ${interrupt} rotation preserves actual recipients, one captured individual and ${interrupt==='support'?'one royal reward with no AI':'one AI reply'}`,async()=>{
     const royal=interrupt==='support';
     async function perform(rotating){
       const ids=await passiveFixture(royal,rotating?PORTRAIT:LANDSCAPE);await page.locator(`[data-unit-id="${ids.actor}"]`).click();await selectNormalAttack();const before=await snapshot();
       const predicted=await page.evaluate(({actor,target})=>{const p=Sekasoko.Engine.predictAttack(__qaState,actor,target);if(p.ok)Sekasoko.Items.settle(p.state,()=>1);return p;},ids);assert.equal(predicted.ok,true);assert.deepEqual(await snapshot(),before);assert.equal(predicted.damageById[ids.guard],25);assert.equal(predicted.state.units.find(u=>u.id===ids.target)?.hp,royal?undefined:15);
       await observePassiveNotifications();await page.locator(`[data-unit-id="${ids.target}"]`).click();await stage(interrupt);
       if(interrupt==='attack')await bumpDirection(ids.actor,before.units.find(u=>u.id===ids.target));
       if(interrupt==='guard'||interrupt==='support'){
         const cue=page.locator(`:is(.passive-cue,.support-score100)[data-effect="${interrupt}"]`).first();assert.equal(await cue.isVisible(),true);const source=await cue.getAttribute('data-source-id');assert.ok(interrupt==='guard'?source===ids.guard:['qa-chain-a1','qa-chain-a2'].includes(source));
       }
       if(rotating){const inFlight=await snapshot();assert.deepEqual(inFlight,predicted.state);await resize(LANDSCAPE);assert.deepEqual(await snapshot(),inFlight);await projectedUnits();if(interrupt==='death')await effectAnchors(ids.guard,before.units.find(u=>u.id===ids.guard));await page.screenshot({path:path.join(artifacts,`ver006-${interrupt}-chain-rotation.png`)});}
       if(royal){await finishRecruitment();await page.waitForSelector('#nextFloorBtn');}else await ready();const after=await snapshot();assert.equal(after.totalActions,before.totalActions+(royal?1:2));assert.equal(after.turn,before.turn+(royal?0:2));assert.ok(!after.units.some(u=>u.id===ids.guard));
       const notices=await page.evaluate(()=>__qaPassiveNotifications);assert.equal(notices.length,1);assert.match(notices[0],/ゴーレム/);assert.equal(await page.locator('#board .passive-cue,.support-chain100').count(),0);
       if(royal){assert.equal(after.phase,'victory');assert.equal(after.roster.length,before.roster.length+1);assert.deepEqual(after.lastRewards,['golem']);assert.deepEqual(after.candidates,[]);assert.equal(await page.locator('.rewards .loot-chip').count(),1);const cues=await page.evaluate(()=>__qaPassiveCues);assert.ok(!cues.some(c=>c.source==='qa-chain-a3'));await assertCTA('#nextFloorBtn');}
       else{assert.equal(after.phase,'player');assert.equal(after.units.find(u=>u.id===ids.target).hp,15);assert.equal(after.units.find(u=>u.id===ids.actor).hp,101);assert.equal(after.roster.length,before.roster.length);assert.deepEqual(after.candidates,['golem']);await projectedUnits();await assertLayout();}
       await page.waitForTimeout(750);assert.deepEqual(await snapshot(),after);return after;
     }
     const control=await perform(false),rotated=await perform(true);assert.deepEqual(rotated,control);
   });
   await check('Passive descriptions, enhanced ATK and enemy guardian details stay scroll reachable in compact panels without moving the board',async()=>{
     for(const viewport of [{width:320,height:568},PORTRAIT,{width:844,height:330},LANDSCAPE]){
       await load(viewport);await installUnits([{id:'qa-detail-pk',type:'king',side:'player',x:0,y:2},{id:'qa-detail-knight',type:'knight',side:'player',x:1,y:1},{id:'qa-detail-archer',type:'archer',side:'player',x:0,y:4},{id:'qa-detail-golem',type:'golem',side:'player',x:1,y:3},{id:'qa-detail-orc',type:'orc',side:'player',x:1,y:2},{id:'qa-detail-ek',type:'king',side:'enemy',x:6,y:2},{id:'qa-detail-enemy-orc',type:'orc',side:'enemy',x:4,y:2},{id:'qa-detail-enemy-knight',type:'knight',side:'enemy',x:4,y:1},{id:'qa-detail-enemy-golem',type:'golem',side:'enemy',x:4,y:3},{id:'qa-detail-enemy-archer',type:'archer',side:'enemy',x:5,y:0}]);
       const before=await snapshot(),b=await boardRect();
       for(const [id,name]of [['qa-detail-knight','鼓舞'],['qa-detail-archer','支援'],['qa-detail-golem','守護'],['qa-detail-enemy-archer','支援']]){
         await page.locator(`[data-unit-id="${id}"]`).click();await page.locator('#detailsBtn').click();assert.match(await page.locator('#modal .passive-info').textContent(),new RegExp(name));const description=page.locator('#modal .passive-description').filter({has:page.locator('summary',{hasText:name})});await description.locator('summary').click();const p=description.locator('p');await p.scrollIntoViewIfNeeded();const bounds=await p.boundingBox();assert.ok(bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<=viewport.width+1&&bounds.y+bounds.height<=viewport.height+1);if(id.includes('enemy'))assert.equal(await page.locator('#detailAttackBtn').count(),0);await page.locator('#backFromDetailsBtn').click();await fixed(b);
       }
       await page.locator('[data-unit-id="qa-detail-enemy-orc"]').click();assert.equal((await page.locator('.effective-atk').textContent()).trim(),'24');assert.match(await page.locator('#protectionInfo').textContent(),/ゴーレム.*196/);await page.locator('#detailsBtn').click();assert.match(await page.locator('#modal .protection-info').textContent(),/ゴーレム.*196/);await page.locator('#modal .protection-info').scrollIntoViewIfNeeded();const box=await page.locator('#modal .protection-info').boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=viewport.width+1&&box.y+box.height<=viewport.height+1);await page.locator('#backFromDetailsBtn').click();await fixed(b);assert.deepEqual(await snapshot(),before);await page.screenshot({path:path.join(artifacts,`ver006-passive-details-${viewport.width}x${viewport.height}.png`)});
     }
   });
   await check('Help dialog survives both orientations and its return CTA remains scroll accessible',async()=>{
     await load();await page.locator('#menuBtn').click();await page.locator('#helpBtn').click();assert.equal(await page.locator('.master-table tbody tr').count(),374);
     await rotateModal('#backToBoardBtn');await page.locator('#backToBoardBtn').click();assert.equal(await page.locator('#overlay').isVisible(),false);
   });
   await check('All11 long-name rewards and102 owned pieces remain individually reachable with next-floor CTA at small portrait and landscape',async()=>{
     const cdp=await page.context().newCDPSession(page);
     try{for(const viewport of [{width:320,height:568},LANDSCAPE,{width:844,height:330}]){
       await load(viewport,false);const notched=viewport.width===844&&viewport.height===390;await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:notched?{top:0,left:47,bottom:21,right:47}:{top:0,left:0,bottom:0,right:0}});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
       const anchor=await page.evaluate(()=>{
         const s=__qaState,types=['dragon','mage','hamster','golem','knight','archer','slime','goblin','orc'];
         for(let i=0;i<80;i++)s.roster.push({id:`qa-large-owned-${i}`,type:types[i%types.length]});
         const captured=s.units.filter(u=>u.side==='enemy'&&u.type!=='king');s.units=s.units.filter(u=>u.side==='player'||u.type==='king');captured.forEach((u,i)=>{u.type=types[i%types.length];u.maxHp=Sekasoko.MASTER[u.type].hp;u.side='player';u.currentSide='player';u.location='hand';u.x=null;u.y=null;u.hp=0;});s.hands.player=captured;s.candidates=Sekasoko.Engine.rewardPreview(s).map(p=>p.type);__qaSeedCaptures(s,true);
         const a=s.units.find(u=>u.type==='archer'&&u.side==='player');a.x=3;a.y=2;s.units.find(u=>u.type==='king'&&u.side==='enemy').hp=1;return a.id;
       });
       await page.locator(`[data-unit-id="${anchor}"]`).click();const king=(await snapshot()).units.find(u=>u.side==='enemy'&&u.type==='king');await page.locator(`[data-unit-id="${king.id}"]`).click();await finishRecruitment();await page.waitForSelector('#nextFloorBtn');
       const won=await snapshot();assert.equal(won.phase,'victory');assert.equal(won.lastRewards.length,11);assert.equal(won.roster.length,102);assert.equal(await page.locator('.rewards .loot-chip').count(),11);assert.ok(await page.locator('[data-owned-id]').count()<=24);if(await page.locator('.sc-results summary').count())await page.locator('.sc-results summary').click();
       for(const chip of await page.locator('.rewards .loot-chip').all()){await chip.scrollIntoViewIfNeeded();assert.ok(await chip.isVisible());const r=await chip.boundingBox();assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=viewport.width+1&&r.y+r.height<=viewport.height+1);}
       if(await page.locator('.sc-results[open] summary').count())await page.locator('.sc-results summary').click();const reached=new Set();const shelf=page.locator('#showcaseShelf');for(let step=0;step<50;step++){for(const card of await page.locator('[data-owned-id]').all()){const id=await card.getAttribute('data-owned-id');if(id!==won.kingId)reached.add(id);}const end=await shelf.evaluate(e=>{const old=e.scrollTop;e.scrollTop+=e.clientHeight;e.dispatchEvent(new Event('scroll'));return e.scrollTop===old;});if(end)break;}assert.equal(reached.size,102);
       await assertCTA('#nextFloorBtn');if(notched){const r=await page.locator('#modal').boundingBox();assert.ok(r.x>=46&&r.x+r.width<=798&&r.y+r.height<=370,'notched formation modal must respect47px sides and21px bottom');}assert.deepEqual(await snapshot(),won);await page.screenshot({path:path.join(artifacts,`ver005-large-formation-${viewport.width}x${viewport.height}.png`)});
       await page.locator('#nextFloorBtn').click();await ready();const next=await snapshot();assert.equal(next.floor,2);assert.equal(next.units.filter(u=>u.side==='player').length,12);assert.equal(next.units.filter(u=>u.side==='enemy').length,2);assert.equal(next.roster.length,102);await assertLayout(notched?21:0);
     }}finally{await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,left:0,bottom:0,right:0}});await cdp.detach();}
   });
   await check('Defeat dialog preserves its state through rotation and retry is reachable in both orientations',async()=>{
     await load();await holdCaptured(['slime']);await page.evaluate(()=>{
       const k=__qaState.units.find(u=>u.type==='king'&&u.side==='player');k.x=4;k.y=2;k.hp=1;
     });
     await waitWithKing();await page.waitForSelector('#retryBtn');assert.equal((await snapshot()).phase,'defeat');
     await rotateModal('#retryBtn');await page.locator('#retryBtn').click();await page.locator('[data-home-action="explore"]').click();await page.locator('#nextFloorBtn').click();await ready();assert.equal((await snapshot()).floor,1);
   });
   await check('100F clear exposes all11 rewards, survives both orientations and retries to a fresh24-unit army',async()=>{
     await load(PORTRAIT,false);const anchor=await page.evaluate(()=>{const s=__qaState,types=['dragon','mage','hamster','golem','knight','archer','slime','goblin','orc'];s.floor=100;const captured=s.units.filter(u=>u.side==='enemy'&&u.type!=='king');s.units=s.units.filter(u=>u.side==='player'||u.type==='king');captured.forEach((u,i)=>{u.type=types[i%types.length];u.maxHp=Sekasoko.MASTER[u.type].hp;u.side='player';u.currentSide='player';u.location='hand';u.x=null;u.y=null;u.hp=0;});s.hands.player=captured;s.candidates=Sekasoko.Engine.rewardPreview(s).map(p=>p.type);__qaSeedCaptures(s,true);const a=s.units.find(u=>u.type==='archer'&&u.side==='player');a.x=3;a.y=2;s.units.find(u=>u.type==='king'&&u.side==='enemy').hp=1;return a.id;});
     await page.locator(`[data-unit-id="${anchor}"]`).click();const king=(await snapshot()).units.find(u=>u.side==='enemy'&&u.type==='king');await page.locator(`[data-unit-id="${king.id}"]`).click();await page.waitForSelector('#retryBtn');assert.equal((await snapshot()).phase,'clear');assert.equal((await snapshot()).lastRewards.length,11);assert.equal(await page.locator('.rewards .loot-chip').count(),11);
     for(const viewport of [{width:320,height:568},LANDSCAPE,{width:844,height:330}]){await resize(viewport);for(const chip of await page.locator('.rewards .loot-chip').all()){await chip.scrollIntoViewIfNeeded();const r=await chip.boundingBox();assert.ok(r.y>=0&&r.y+r.height<=viewport.height+1);}await assertCTA('#retryBtn');}
     await page.screenshot({path:path.join(artifacts,'ver005-clear11-rewards.png')});await page.locator('#retryBtn').click();await page.locator('[data-home-action="explore"]').click();await page.locator('#nextFloorBtn').click();await ready();const reset=await snapshot();assert.equal(reset.floor,1);assert.equal(reset.roster.length,22);assert.equal(reset.units.length,14);
   });
   await check('Chromium safe-area override keeps controls, board, HP and hit targets clear of side notches and home indicator',async()=>{
     await load(LANDSCAPE,false);await select();const before=await snapshot();assert.equal(before.units.length,24);
     const cdp=await page.context().newCDPSession(page);
     try{
       await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,left:47,bottom:21,right:47}});
       const report=await page.evaluate(()=>{
         const probe=document.createElement('div');probe.style.cssText='position:fixed;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(probe);
         const c=getComputedStyle(probe),insets=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft];probe.remove();
         const selectors=['.topbar','#board','#inspectorScroll','#menuBtn','[data-unit-id] .hp'];
         const violations=selectors.flatMap(selector=>[...document.querySelectorAll(selector)].filter(e=>{
           const r=e.getBoundingClientRect();return r.left<46||r.right>innerWidth-46||r.bottom>innerHeight-20||r.top<0;
         }).map(()=>selector));
         return {insets,violations};
       });
       assert.deepEqual(report.insets,['0px','47px','21px','47px']);assert.deepEqual(report.violations,[]);
       await assertLayout(21);assert.deepEqual(await snapshot(),before);
       await page.screenshot({path:path.join(artifacts,'844x390-safe-area.png')});
     }finally{await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,left:0,bottom:0,right:0}});await cdp.detach();}
   });
   await check('Dense 3×3 pieces and HP badges remain separate and individually clickable in both orientations',async()=>{
     for(const viewport of [PORTRAIT,LANDSCAPE]){
       await load(viewport);await page.evaluate(()=>{
         const s=__qaState;s.units.push({id:'qa-dense-mage',type:'mage',side:'enemy',x:0,y:0,hp:4,maxHp:4});
         s.units.forEach((u,i)=>{u.x=2+i%3;u.y=1+Math.floor(i/3);});
       });
       await normaliseBattle();const first=(await snapshot()).units[0].id;await page.locator(`[data-unit-id="${first}"]`).click();await page.mouse.click(1,1);
       const before=await snapshot(),b=await boardRect();await assertLayout();
       for(const u of before.units){
         const token=page.locator(`[data-unit-id="${u.id}"]`),hp=token.locator('.hp');
         await token.click();assert.equal(await token.getAttribute('aria-pressed'),'true');await page.mouse.click(1,1);
         await hp.click();assert.equal(await token.getAttribute('aria-pressed'),'true');await page.mouse.click(1,1);
         await fixed(b);assert.deepEqual(await snapshot(),before);
       }
       await page.screenshot({path:path.join(artifacts,`dense-${viewport.width}x${viewport.height}.png`)});
     }
   });
   await check('Capture popup does not resize either orientation and leaves board controls usable',async()=>{
     for(const viewport of [PORTRAIT,LANDSCAPE]){
       await load(viewport);await page.evaluate(()=>{const a=__qaState.units.find(u=>u.type==='archer'&&u.side==='player');a.x=3;a.y=2;const e=__qaState.units.find(u=>u.type==='slime'&&u.side==='enemy');e.x=4;e.y=2;e.hp=1;});
       await select('archer');const b=await boardRect(),enemy=await page.evaluate(()=>__qaState.units.find(u=>u.type==='slime'&&u.side==='enemy').id);
       await page.locator(`[data-unit-id="${enemy}"]`).click();await ready();await fixed(b);assert.match(await page.locator('#toast').textContent(),/捕獲！/);await assertLayout();
       await select();await fixed(b);assert.equal(await page.locator('.unit.is-selected').count(),1);
       const before=await snapshot();await waitWithKing();await ready();assert.equal((await snapshot()).totalActions,before.totalActions+2);await fixed(b);
     }
   });
   await check('Portrait top-notch and home-indicator safe areas preserve .90 board geometry and status controls',async()=>{
     await load(PORTRAIT,false);await select();const before=await snapshot();assert.equal(before.units.length,24);const cdp=await page.context().newCDPSession(page);
     try{
       await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:44,left:0,bottom:34,right:0}});
       const violations=await page.evaluate(()=>['.topbar','#board','#inspectorScroll','#menuBtn','[data-unit-id] .hp'].flatMap(selector=>[...document.querySelectorAll(selector)].filter(e=>{const r=e.getBoundingClientRect();return r.top<43||r.bottom>innerHeight-33;}).map(()=>selector)));
       assert.deepEqual(violations,[]);await assertLayout(34);assert.deepEqual(await snapshot(),before);await page.screenshot({path:path.join(artifacts,'390x844-safe-area.png')});
     }finally{await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,left:0,bottom:0,right:0}});await cdp.detach();}
   });
   await check('All22 natural captured individuals are reachable on their orientation axis, scroll gestures do not select, and hand selection survives both orientations',async()=>{
     for(const viewport of [PORTRAIT,LANDSCAPE])for(const side of ['player','enemy']){
       await load(viewport,false);const anchor=await page.evaluate(side=>{const s=__qaState,id=s.units.find(u=>u.side==='player'&&u.type==='king').id,pieces=s.units.filter(u=>u.type!=='king');s.units=s.units.filter(u=>u.type==='king');for(const u of pieces)Object.assign(u,{side,currentSide:side,location:'hand',x:null,y:null,hp:0});s.hands={player:[],enemy:[]};s.hands[side]=pieces;s.candidates=Sekasoko.Engine.rewardPreview(s).map(p=>p.type);return id;},side);await page.locator(`[data-unit-id="${anchor}"]`).click();await page.mouse.click(1,1);await openPlayerTray();const before=await snapshot(),b=await boardRect(),ids=before.hands[side].map(u=>u.id),list=page.locator(`#${side}HandList`);assert.equal(ids.length,22);assert.equal(await page.locator(`#${side}HandCount`).textContent(),'22');assert.equal(await list.locator('[data-hand-id]').count(),22);assert.equal(new Set(ids).size,22);await assertLayout();
       for(const id of ids){const card=list.locator(`[data-hand-id="${id}"]`);await card.scrollIntoViewIfNeeded();const r=await card.boundingBox(),lr=await list.boundingBox();assert.ok(r.x>=lr.x-1&&r.x+r.width<=lr.x+lr.width+1&&r.y>=0&&r.y+r.height<=viewport.height+1);const hit=await card.evaluate(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('[data-hand-id]')===e;});assert.equal(hit,true);await card.click();assert.equal(await card.getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.unit.is-selected').count(),0);assert.equal(await page.locator('.cell.deployable').count(),side==='player'?33:0);await card.click();assert.equal(await page.locator('.hand-piece.is-hand-selected').count(),0);assert.deepEqual(await snapshot(),before);await fixed(b);}
       await list.evaluate(e=>{e.scrollLeft=0;e.scrollTop=0;});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));const first=list.locator('[data-hand-id]').first(),fr=await first.boundingBox();await page.mouse.move(fr.x+8,fr.y+fr.height/2);await page.mouse.down();await page.mouse.move(fr.x+Math.min(fr.width-5,28),fr.y+fr.height/2,{steps:4});await page.mouse.up();assert.equal(await page.locator('.hand-piece.is-hand-selected').count(),0);assert.deepEqual(await snapshot(),before);
       await list.hover();await page.mouse.wheel(viewport.width>viewport.height?0:350,viewport.width>viewport.height?350:0);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));assert.ok(await list.evaluate(e=>e.scrollLeft+e.scrollTop)>0);const chosen=list.locator(`[data-hand-id="${ids.at(-1)}"]`);await chosen.scrollIntoViewIfNeeded();await chosen.click();const shown={text:await page.locator('#inspectorBody').textContent(),id:await chosen.getAttribute('data-hand-id'),squares:await page.locator('.cell.deployable').evaluateAll(es=>es.map(e=>`${e.dataset.x},${e.dataset.y}`).sort())};assert.equal(await chosen.getAttribute('aria-pressed'),'true');await assertLayout();
       await resize(viewport.height>viewport.width?LANDSCAPE:PORTRAIT);assert.deepEqual(await snapshot(),before);assert.equal(await page.locator(`[data-hand-id="${shown.id}"]`).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('#inspectorBody').textContent(),shown.text);assert.deepEqual(await page.locator('.cell.deployable').evaluateAll(es=>es.map(e=>`${e.dataset.x},${e.dataset.y}`).sort()),shown.squares);await assertLayout();await resize(viewport);await fixed(b);await page.screenshot({path:path.join(artifacts,`ver007-${side}-hand22-${viewport.width}x${viewport.height}.png`)});await page.keyboard.press('Escape');assert.equal(await page.locator('.hand-piece.is-hand-selected').count(),0);assert.deepEqual(await snapshot(),before);
     }
   });
   await check('A full-HP deployment beside the enemy king rotates during its animation, rejects busy inputs and receives exactly one AI response',async()=>{
     async function perform(rotating){
       await load(rotating?PORTRAIT:LANDSCAPE);await installUnits([{id:'qa-rotate-deploy-pk',type:'king',side:'player',x:0,y:2},{id:'qa-rotate-deploy-orc',type:'orc',side:'player',x:2,y:2},{id:'qa-rotate-deploy-ek',type:'king',side:'enemy',x:6,y:2},{id:'qa-rotate-deploy-source1',type:'slime',side:'enemy',x:6,y:4},{id:'qa-rotate-deploy-source2',type:'slime',side:'enemy',x:5,y:4}]);await holdCaptured(['knight','slime']);await page.locator('[data-unit-id="qa-rotate-deploy-orc"]').click();const before=await snapshot(),held=before.hands.player.find(u=>u.type==='knight'),spare=before.hands.player.find(u=>u.type==='slime');await openPlayerTray();await page.locator(`[data-hand-id="${held.id}"]`).click();await page.locator('.cell[data-x="6"][data-y="1"]').click();await stage('deploy');const inFlight=await snapshot(),piece=inFlight.units.find(u=>u.id===held.id);assert.equal(piece.hp,80);assert.equal(piece.side,'player');assert.equal(piece.originSide,'enemy');assert.equal(piece.location,'board');assert.deepEqual([piece.x,piece.y],[6,1]);assert.equal(inFlight.totalActions,before.totalActions+1);assert.equal(inFlight.hands.player.length,1);assert.equal(await page.locator(`[data-hand-id="${spare.id}"]`).isDisabled(),true);await page.evaluate(id=>{document.querySelector(`[data-hand-id="${id}"]`).click();document.querySelector('#waitBtn').click();document.querySelector('.cell[data-x="0"][data-y="0"]').click();},spare.id);assert.deepEqual(await snapshot(),inFlight);
       if(rotating){await resize(LANDSCAPE);assert.deepEqual(await snapshot(),inFlight);await projectedUnits();await page.screenshot({path:path.join(artifacts,'ver007-deploy-animation-rotation.png')});}await ready();const after=await snapshot();assert.equal(after.totalActions,before.totalActions+2);assert.equal(after.turn,before.turn+2);assert.equal(after.units.find(u=>u.id===held.id).hp,77);assert.equal(after.roster.length,before.roster.length);assert.equal(after.hands.player.length,1);assert.ok(!after.hands.player.some(u=>u.id===held.id));assert.equal([...after.units,...after.hands.player,...after.hands.enemy].filter(u=>u.id===held.id).length,1);assert.equal(await page.locator('.hand-piece.is-hand-selected').count(),0);await projectedUnits();await assertLayout();await page.waitForTimeout(750);assert.deepEqual(await snapshot(),after);return after;
     }
     assert.deepEqual(await perform(true),await perform(false));
   });
   await check('Responsive and rotation flows produce no browser errors or external requests',async()=>{
     assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
   });
   console.log(`\n${passed}/${passed} responsive checks passed`);
 }finally{fs.writeFileSync(path.join(artifacts,'ver007-comparison.json'),JSON.stringify(comparisons,null,2)+'\n');await browser.close();await fixtureServer.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
