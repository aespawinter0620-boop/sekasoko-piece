// Adopted ten-draw display parts.
(function(root){
'use strict'
const num2=n=>String(n).padStart(2,'0')
const layers=Object.freeze(['heading','balance','message','frame','rarity','face','veil','rim','index','new','achieved','name','owned','selection'])
function key(id){
 if(!['number','string'].includes(typeof id)||!/^\d{1,5}$/.test(String(id))||!Number(id))throw new TypeError('キャラNo.が必要です')
 return String(id).padStart(5,'0')
}
function count(v){
 if(!Number.isSafeInteger(v)||v<0)throw new RangeError('負でない整数が必要です')
 return v
}
// Permanent history is a separate input. No mutations, grant, debit or RNG.
function prepare(input){
 const {draws,acquiredBefore,wantedBefore,ownedAfter,balance,cost}=input
 if(!Array.isArray(draws)||draws.length!==10)throw new RangeError('抽選順に10枠必要です')
 if(!Array.isArray(acquiredBefore)||!Array.isArray(wantedBefore)||!ownedAfter)throw new TypeError('入手履歴・登録・確定後所持数が必要です')
 const history=new Set(acquiredBefore.map(key)), wanted=new Set(wantedBefore.map(key))
 const owned=new Map(Object.entries(ownedAfter).map(([k,v])=>[key(k),count(v)]))
 const seen=new Map()
 const rows=Array.from(draws,(d,i)=>{
   const no=key(d.no),prior=seen.get(no)||0
   if(typeof d.name!=='string'||!d.name.trim()||!(/^[SABCDEF]$/).test(d.rank))throw new TypeError('名前・ランクを確認してください')
   if(!owned.has(no)||owned.get(no)<prior+1)throw new RangeError('確定後所持数の不足 '+no)
   const first=!history.has(no)&&prior===0, wish=first&&wanted.has(no)
   seen.set(no,prior+1)
   return Object.freeze({slot:i+1,no,id:Number(no),instance:d.instance??null,name:d.name,
    label:d.label||d.name,rank:d.rank,face:d.face||'face'+Number(no),owned:owned.get(no),
    first,wish,duplicate:!first,repeat:prior>0,occurrence:prior+1})
 })
 return Object.freeze({rows:Object.freeze(rows),balance:count(balance),cost:count(cost)})
}
function geometry(F){
 if(!['P','L'].includes(F))throw new RangeError('P または L')
 const p=F==='P',cols=p?2:5, W=p?390:844, H=p?844:390
 const slots=Array.from({length:10},(_,i)=>[(p?16.5:41)+i%cols*(p?183:154),(p?103:57)+Math.floor(i/cols)*(p?125:132),p?174:146,p?116:124])
 const shared={
  balance:p?[239,17,135,35]:[657,11,135,35],
  home:p?[16,759,141,54]:[389,325,171,46],
  repeat:p?[167,759,207,54]:[572,325,220,46],
  detail:{list:p?[16,13,88,44]:[390,12,90,44],art:p?[23,83,344,378]:[45,22,316,340],
    ability:p?[24,608,342,123]:[403,188,374,123],balance:p?[239,17,135,35]:[657,16,135,35]}
 }
 return {orientation:F,viewport:[W,H],cols,slots,shared}
}
// The caller passes the actual fitted content rect (not the outer letterbox).
function slotAt(F,x,y,rect){
 const {slots,viewport:[W,H]}=geometry(F)
 if(rect){
  if(!(rect.width>0&&rect.height>0))return null
  x=(x-rect.left)*W/rect.width;y=(y-rect.top)*H/rect.height
 }
 const n=slots.findIndex(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)
 return n===-1?null:n+1
}
function detailRequest(model,F,n){
 if(!Number.isInteger(n)||n<1||n>10)throw new RangeError('枠番号は1〜10です')
 const g=geometry(F)
 return {type:'open-detail',orientation:F,slot:n,draw:model.rows[n-1],source:g.slots[n-1],
   focusOnReturn:'slot-'+num2(n),balance:model.balance,cost:model.cost,shared:g.shared}
}
// No detail view or common action button is rendered here.
function selection(u,n){
 if(n==null||n===0)return
 if(!Number.isInteger(n)||n<1||n>10)throw new RangeError('枠番号は1〜10です')
 const [x,y,w,h]=geometry(u.F).slots[n-1]
 u.layer('selection',()=>{
   const border=u.edge(x-2.25,y-2.25,w+4.5,h+4.5,8.5)
   u.paint(border,null,'#153b4d',3.2)
   u.paint(border,null,'#87ffef',1.8)
   u.paint(u.edge(x+1.75,y+1.75,w-3.5,h-3.5,6),null,'#fffcdd',1.1)
 })
}
function render(u,model,opts={}){
 const {c,P,F,W,H,images,jp,sans,num,U,G,lin,ver,rect,fade,t,note,nm,paint,circle,line,rule,edge,fit,shade,tag,star,cash,layer,hit,protect}=u
 const results=model.rows, geo=geometry(F), achieved=results.filter(r=>r.wish)
 const notice=achieved.length===1?achieved[0].label:achieved.length+'種類'
 const skip=new Set(opts.omit||[]),on=k=>!skip.has(k)
 const stage=(k,fn)=>{if(on(k))layer(k,fn)}
 const id=num2
 const theme={S:['#ffdc85','#923958','#431325'],A:['#ffda80','#ae7429','#46331c'],B:['#ffa79d','#973c48','#531b2b'],C:['#dfb4ff','#8848c0','#402467'],D:['#8dcaff','#2663aa','#102c58'],E:['#8cefc5','#147465','#0d3d3c'],F:['#d9e6f2','#586b85','#263b55']}
 const inlay=(x,y,w,h,col)=>paint(edge(x,y,w,h,5),null,col,.65)
 function mark(x,y,h){
  if(opts.paintMark){opts.paintMark(u,x,y,h);protect('wish-mark',x,y,h*72/84,h);return}
  if(!images.wish)throw new Error('00376 のしおりが必要です')
  c.save();c.translate(x,y);c.scale(h/84,h/84)
  const p=new Path2D('M 7 7 L 64 7 Q 70 9 67 13 L 61 13 L 61 77 L 36 64 L 10 77 L 10 13 L 5 13 Q 1 11 7 7 Z')
  c.clip(p); const [a,b,d,e]=opts.wishCrop||[0,0,images.wish.naturalWidth||images.wish.width,images.wish.naturalHeight||images.wish.height];c.drawImage(images.wish,a,b,d,e,0,0,72,84);c.restore();protect('wish-mark',x,y,h*72/84,h)
 }
 function rank(s,x,y,n=24){
   const special=s==='S',a=n/2
   paint(edge(x-a,y-a,n,n,4),ver(y-a,n,...special?['#76212c','#3b0a1c']:['#172f50','#071427']),special?'#ffe49a':'#dcb879',.92)
   t(s,x+.4,y+.15,n*.7,special?'#ffde79':'#ffedc4',num,700)
 }
 function newText(x,y){
  paint(edge(x-19,y-8.5,38,17,3),ver(y-9,18,'#fff6be','#f1bb63'),'#ffecba',.7)
  t('NEW',x+.3,y+.3,10.5,'#5d2313',num,800,'center',.35)
 }
 function card(r,x,y,w,h){
  const s=r.rank==='S',a=theme[r.rank],cx=x+w/2,cy=y+h/2
  const cut=edge(x,y,w,h,7)
  hit('slot-'+id(r.slot),id(r.slot)+'　'+r.name+'の詳細',x,y,w,h)
  stage('frame',()=>shade(()=>paint(cut,'#071629'),s?7:4,s?'#ffe3a466':'#000b'))
  c.save();c.clip(cut)
  stage('rarity',()=>{
    rect(x,y,w,h,lin(x,y,x+w,y+h,a[2],'#0d1d36','#071224'))
    fade(cx,cy,w*.68,h*.93,a[0]+'e6',a[1]+'bb',a[2]+'00')
    if(s){
     rect(x,y,w,h,lin(x,y,x+w*.9,y+h*.7,'#ba5ad87a','#5140ff85','#4cdbff77','#50f1c368','#ffde7480','#f5818977','#ce77f6aa'))
     fade(cx,cy,w*.6,h*.54,'#fff7ddec','#ffb75e99','#ffbc6000')
    }
    for(let j of [1,.91])circle(cx,y+h*.50,h*.52*j,null,s?'#fff7ca99':a[0]+'66',.62)
  })
  const side=h*(r.id===23?.83:r.id===79?.94:.97),sy=y+(r.id===23?7:1.8),sx=cx-side/2+(!P&&[23,79,46].includes(r.id)?5:0)
  stage('face',()=>{
    if(!images[r.face])throw new Error('Face 未指定 '+r.no)
    shade(()=>fit(r.face,sx,sy,side,side),3.6,'#090c26a3',.7)
  })
  protect('face-'+id(r.slot),cx-h*.224,sy+6,h*.448,h*.526)
  stage('veil',()=>rect(x,y+h-46,w,46,ver(y+h-46,46,'#07132500','#060e20cf','#050d1cf9','#050b1afc')))
  if(s)stage('rarity',()=>{for(let [X,Y,R] of [[36,15,4],[15,64,3.5],[w-16,69,4.5],[w-39,31,2]])shade(()=>star(x+X,y+Y,R),3,'#ffe49a',0)})
  c.restore()
  stage('rim',()=>{
    const rim=s?lin(x,y,x+w,y+h,'#fff0ae','#ffa5c8','#b4cbff','#94fff5','#fff2ae','#ffc6af','#ffe29e'):ver(y,h,'#f9da95','#947248','#816334','#ccac6b')
    paint(cut,null,rim,s?1.65:1)
    inlay(x+2.8,y+2.8,w-5.6,h-5.6,s?'#fff5c8c2':'#edd29a55')
  })
  stage('index',()=>{
    shade(()=>rank(r.rank,x+18,y+18,23),2.6,'#030714b0',1)
    shade(()=>t(id(r.slot),x+18,y+41,11.5,'#fff6d8',num,600,'center',.6),2.6,'#01081a',.4)
  })
  if(r.first)stage('new',()=>shade(()=>newText(x+w-25.5,y+15.5),2.5,'#0008'))
  if(r.wish)stage('achieved',()=>{
    const X=x+w-24
    shade(()=>mark(X-12,y+25,28),2.1,'#0009')
    paint(edge(X-16.5,y+51,33,16,3),'#063c3dec','#7be8c6',.65)
    t('達成',X,y+59,10.8,'#b2ffe9',sans,700)
    protect('wish-'+id(r.slot),X-17,y+25,34,43)
  })
  stage('rim',()=>line(x+8,y+h-29.7,w-16,s?'#f8dc97':'#ad9363',.62))
  const top=y+h-16,extra=r.owned>=100?Math.min(27,4+(String(r.owned).length-2)*7):0
  stage('name',()=>t(r.label,x+10,top,P?15.2:14.5,U,jp,700,'left',.15,w-68-extra))
  stage('owned',()=>{
    note('所持',x+w-49-extra,top+1,10.8,'#bccde1','left')
    nm(r.owned,x+w-11,top,14.8,G,'right',17+Math.max(0,extra-4))
  })
 }
 const x=P?20:43,y=P?34:29
 stage('heading',()=>{
   shade(()=>t('召喚結果',x,y,21.3,U,jp,700,'left',1),4)
   tag('10連',x+103,y-11,44,G,12.2,22)
 })
 if(on('balance'))cash(P?239:657,P?17:11,model.balance,135)
 const hasWish=achieved.length&&on('achieved')
 stage('message',()=>{
    if(P){
      rule(26,64,338)
      if(hasWish){
       shade(()=>mark(68,71,25))
       t('欲しい手駒を入手',97,83,14.4,'#abffdf',jp,700,'left',.6)
       note(notice,270,84,13,U,'center',81)
      }else shade(()=>t('10体の手駒を永久入手',195,83,14.9,U,jp,700,'center',1.6))
    }else{
      line(209,29,83);line(552,29,83)
      shade(()=>note('手駒をタップして詳細を表示',422,29,13.3,'#edf2ff'))
    }
 })
 results.forEach((r,i)=>card(r,...geo.slots[i]))
 stage('message',()=>{
  if(P){
   line(27,739,58);line(305,739,58)
   shade(()=>note('手駒をタップして詳細を表示',195,739,12.9,'#e6efff'))
  }else if(hasWish){
   mark(53,331,33);t('欲しい手駒を入手',90,348,15.2,'#b4ffe3',jp,700,'left',.8)
   t(notice,278,348,14.3,U,jp,700,'center',.8,109)
  }else shade(()=>t('10体の手駒を永久入手',187,348,16.2,U,jp,700,'center',1.1))
 })
 if(on('selection'))selection(u,opts.selected)
 return {shared:geo.shared,balance:model.balance,cost:model.cost,slots:results.map((r,i)=>({slot:r.slot,box:geo.slots[i],no:r.no,first:r.first,wish:r.wish,duplicate:r.duplicate,repeat:r.repeat}))}
}
root.Ten398=Object.freeze({version:'v01',prepare,geometry,render,selection,slotAt,detailRequest,layers})
})(typeof window==='object'?window:globalThis)
