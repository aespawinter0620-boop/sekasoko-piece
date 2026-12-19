/* TASK-00386 v02 / 採用済み00396〜399への接続。抽選・進行・保存は行わない。 */
(function(root){
'use strict'
function connect(data,normal,special,createLayer){
 const layouts=data
 function effect(ui,scene,opts={}){
  const {P,F,c,W,H,images,protect}=ui
  const bank={...images,bgP:images.templeP,bgL:images.templeL,hero:images[opts.art||'celestia_art']}
  const guards=[],guard=(id,box)=>guards.push({id,box})
  let stack,star,anchor,external=false
  if(scene==='Entry'||scene==='Duet'){
   const map=layouts.sisters,frame=map.frames.find(q=>q.id==='A'+F+(scene==='Entry'?1:2))
   const item=k=>map.items.find(q=>q.file===frame[k])
   const surface=createLayer(c.canvas.width,c.canvas.height),fx=surface.getContext('2d')
   fx.scale(surface.width/W,surface.height/H);fx.imageSmoothingQuality='high'
   c.drawImage(bank['bg'+F],0,0,W,H)
   if(opts.shared)opts.shared(fx,frame)
   for(const key of ['light','link']){let p=item(key);fx.save();fx.globalAlpha=opts.duetAlpha?.[key]??1;fx.drawImage(bank[p.file],...p.dstCSS);fx.restore()}
   const moon=item('mask').clips.moon
   fx.save();fx.globalCompositeOperation='destination-out'
   fx.drawImage(bank[frame.mask],...moon.srcPx,...moon.dstCSS);fx.restore()
   c.drawImage(surface,0,0,W,H)
   const [x,y,r]=frame.moon;guard('moon',[x-r,y-r,2*r,2*r])
   for(const [role,art] of [['meltya','mel'],['luminaria','lumi']]){
    const box=frame[role].xywh
    if(opts.actor)opts.actor(c,art,[0,0,bank[art].naturalWidth,bank[art].naturalHeight],box)
    else c.drawImage(bank[art],...box)
   }
   for(const g of frame.guards){let [x,y,x1,y1]=g.ltrb;guard(g.actor+'.'+g.region,[x,y,x1-x,y1-y])}
   star=frame.linkAnchors.starCSS;anchor=frame.linkAnchors
   stack=[frame.background,...(opts.shared?['shared']:[]),frame.light,frame.link,'destination-out / moon','mel','lumi']
  }else{
   const ordinary=/^[FEDCBA]$/.test(scene),s=/^S[1-4]$/.test(scene)
   if(!ordinary&&!s)throw Error('Unknown cue '+scene)
   const layout=ordinary?layouts.normal:layouts.special,key=F+(ordinary?scene:scene.slice(1)),g=layout.geometry[F]
   const conf={...opts}
   if(scene==='S4'&&opts.artBox&&opts.artCrop){
    conf.actor=(ctx,k,crop,box)=>{if(k==='hero')ctx.drawImage(bank.hero,...opts.artCrop,...opts.artBox);else ctx.drawImage(bank[k],...crop,...box)}
   }
   ;(ordinary?normal:special)(c,layout,bank,key,conf)
   stack=layout.scenes[key].slice();star=opts.star||g.star
   if(stack.some(i=>i.startsWith('@lumi')))for(let p of g.protected)guard(p.id,p.box)
   if(stack.includes('@hero'))guard('hero',opts.artBox??g.art)
   if(stack.includes('@hero')||!stack.some(i=>i.startsWith('@lumi')))star=null
   external=!P&&ordinary&&'FECB'.includes(scene)
  }
  Summon386.bind(ui,{guards,phase:opts.phase,fixed:opts.fixed}).skip()
  if(ui.report().hits.length)stack=[...stack,'skip']
  return {...ui.report(),scene,stack,star,anchor,adaptedLandscape:external}
 }
 function ten(ui,model,opts={}){
  const {P,W,H}=ui
  if(opts.detail){
   const req=Ten398.detailRequest(model,ui.F,opts.detail),d=req.draw
   const entry=opts.lookup(d.no,d)
   if(!entry||!ui.images[entry.art])throw Error('Missing detail '+d.no)
   const params={...entry,rank:d.rank,name:entry.name??d.name,index:d.slot,ownedAfter:d.owned,wished:d.wish,isNew:d.first,after:model.balance,ten:model.cost,boxes:[req.shared.home,req.shared.repeat]}
   return {...Summon386.render(ui,'TenDetail',params),focusOnReturn:req.focusOnReturn,slot:d.slot,instance:d.instance}
  }
  ui.bg('temple',P?147:83,P?181:108);ui.rect(0,0,W,H,'#04102c5c')
  const result=Ten398.render(ui,model,{selected:opts.selected||0,wishCrop:opts.wishCrop,paintMark:opts.paintMark})
  const {home,repeat}=result.shared
  Summon386.bind(ui,{boxes:[home,repeat],ten:result.cost,labels:opts.labels}).tenActions()
  return {...ui.report(),scene:'TenList',slots:result.slots}
 }
 return {effect,ten}
}
root.Connect386={connect}
})(window)
