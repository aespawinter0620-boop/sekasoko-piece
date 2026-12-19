// Adopted 00392 v01 display geometry, driven by persistent live shop state.
function shopPlaque081(ui,X,Y,sold=false,index=0,owner=null){
const {P,ver,shade,paint,edge,line,dia,t,sans}=ui;

   const w=P?74:60,h=P?20:15,top=Y-(P?15:10),xx=X-w/2,cy=top+h/2
   const box=[xx,top,w,h],label=sold?'売り切れ':'取り置き'
   const outline=sold?ver(top,h,'#e7edf7','#9ba6b3','#66748b','#d9e2ec'):ver(top,h,'#fff4c4','#cf913a','#996222','#ffde87')
   const surface=sold?ver(top,h,'#333b4c','#232b38','#181d26','#131824'):ver(top,h,'#243452','#10243b','#081626','#06101f')
   shade(()=>paint(edge(xx,top,w,h,P?5:4),surface,outline,P?1.25:1),1.5,'#070604dc',1)
   if(P)paint(edge(xx+2,top+2,w-4,h-4,3),null,sold?'#bacfe457':'#deb97157',.55)
   line(xx+6,top,w-12,sold?'#e5ecf5':'#fff9cd',.8)
   for(let sign of [-1,1]){
     let px=X+sign*(w/2-(P?7:5))
     dia(px,cy,P?2.6:1.65,sold?'#758195':'#b2772a')
     dia(px,cy,P?1.6:1.05,sold?'#dee6f2':'#ffe8a6')
   }
   t(label,X,cy,P?12.5:11.5,sold?'#e0e6ef':'#ffe6a8',sans,700,'center',P?.45:0,w-(P?19:12))
   return {text:label,slot:index+1,owner:sold?null:owner,box,interactive:false}
 
}
// Adopted 00392 v01 investment display. Transactions live in the engine.
(function(root){
'use strict'
const anchors={"P":{"box":[12,579,366,251],"host":{"centerX":107.5,"feetY":565,"height":426},"guards":[{"id":"mel.face","box":[47.743,139,77.623,76.39]},{"id":"mel.left-of-screen","box":[31.11,205.842,56.677,40.043]},{"id":"mel.fingertips","box":[144.155,226.479,50.824,30.803]},{"id":"mel.shoes","box":[43.431,534.505,52.672,30.495]}]},"L":{"box":[487,75,334,288],"host":{"centerX":231,"feetY":372,"height":317},"guards":[{"id":"mel.face","box":[186.533,55,57.761,56.845]},{"id":"mel.left-of-screen","box":[174.155,104.739,42.175,29.798]},{"id":"mel.fingertips","box":[258.276,120.096,37.82,22.921]},{"id":"mel.shoes","box":[183.324,349.308,39.195,22.692]}]}}
function draw(ui,scene,params={}){
 if(!/^(FE|AS)_(Check|Unlock)$/.test(scene))throw Error(scene)
 const {P,F,c,U,G,C,A,S,jp,sans,fmt,nm,rule,line,fade,dia,t,note,rect,ver,lin,circle,shade,btn,panel,layer,star,cash,protect}=ui
 const [pair,step]=scene.split('_'),isS=pair==='AS',unlock=step==='Unlock',d={...params}
 const {from,to,balance,cost,slots,nextSlots,cap,nextCap,discount,offer,regular,name}=d
 const after=d.after??balance-cost,geo=anchors[F],{box,host,guards}=geo
 const [x,y,w,h]=box,X=x+w/2,Y=y+(P?38:44),B=y+(P?103:115),M=y+(P?149:174),T=P?758:284,H=P?48:49
 const color=isS?'#ffdc83':A,ivory='#fff2d1'
 const label=(key,s)=>d.labels?.[key]??s
 function separator(u,v,l){rect(u,v,.7,l,ver(v,l,'#dfb87000','#c5a05d','#dfb87000'))}
 function rank(a,b,r,k){
 const col=({S:['#503486','#311746','#172d67'],A:['#91471c','#62290c','#361409'],E:['#06514c','#094542','#092b35'],F:['#6e4c32','#432f20','#2d1e16']})[k]||['#24486a','#1f3658','#19233d']
 circle(a,b,r,'#0a1021',ver(b-r,2*r,'#fff6c4','#ce9441','#ffe8a5'),1.2)
 circle(a,b,r-3,ver(b-r,r*2,...col),k==='E'?A:G,.6)
 for(let j=0;j<4;j++)dia(a+Math.cos(j*Math.PI/2)*r,b+Math.sin(j*Math.PI/2)*r,2.5,'#ffefbd')
 if(k==='S')for(let j=0;j<36;j++){c.save();c.translate(a,b);c.rotate(j*Math.PI/18);rect(-.5,3-r,1,3.5,'#e5d9ff8f');c.restore()}
 shade(()=>t(k,a,b,r*1.26,k==='E'?A:k==='F'?'#e7bc88':k==='A'?'#ffcd68':'#ffedbb',jp,700,'center',0,r*1.35),3)
 if(r>=20)star(a+r*.7,b-r*.72,4)
 }
 function arr(a,b,l){c.save();c.strokeStyle=G;c.lineWidth=1.3;c.beginPath();c.moveTo(a-l,b);c.lineTo(a+l,b);c.lineTo(a+l-5,b-4);c.moveTo(a+l,b);c.lineTo(a+l-5,b+4);c.stroke();c.restore()}
 for(let g of guards)protect(g.id,...g.box)
 if(d.hud)cash(P?239:685,17,unlock?after:balance,135)
 layer('upgrade.frame',()=>panel(...box,32))
 layer('upgrade.title',()=>{
 const tx=unlock?X-87:X-36
 fade(tx,Y,56,34,isS?'#d5a15048':'#7df5bf39','#8e6c3800')
 if(unlock){
 fade(X,Y,146,32,isS?'#fbc05f32':'#69e9ce26','#00000000')
 for(let j of [-1,1])for(let i=0;i<3;i++)star(X+j*(113+i*10),Y+[1,5,0][i],[5,3,2][i],i===2?color:ivory)
 }else{rank(X-99,Y,17,from);arr(X-69,Y,6)}
 rank(tx,Y,unlock?22.5:19.5,to)
 shade(()=>t(unlock?label('up',to+'ランクに昇格'):label('title','投資の確認'),X+(unlock?23:57),Y,unlock?22:21,ivory,jp,700,'center',unlock?1:1,unlock?163:121),3)
 rule(x+25,y+(P?68:78),w-50)
 })
 layer('upgrade.benefits',()=>{
 if(unlock){
 t(label('benefit',isS?'全種の指名購入を解放':'陳列枠が'+nextSlots+'つになりました'),X,B-15,19.5,isS?color:U,jp,700,'center',.6,w-42)
 t(label('caption',isS?'在庫は無制限です':nextCap+'ランク解放 ・ 品揃えを無料更新'),X,B+14,15,isS?U:A,sans,700,'center',0,w-36)
 }else if(isS){
 t(label('warning','取り置きと'+discount+'%割引が終了します'),X,B-14,P?16:15,'#ffb87b',jp,700,'center',.6,w-32)
 note(name,X-(P?116:102),B+13,13,U,'center',P?94:87)
 nm(fmt(offer),X-20,B+14,18,C,'center',62);arr(X+22,B+14,8)
 nm(fmt(regular),X+66,B+14,18,U,'center',61);ui.en('WD',X+107,B+15,12,G,0)
 }else{
 separator(X,B-30,P?56:57)
 for(let i of [-1,1]){
 let a=X+i*(P?77:70)
 note(i<0?label('slots','陳列枠'):label('cap','販売上限'),a,B-17,14,S)
 nm(i<0?slots:cap,a-35,B+10,21,U,'center',35);arr(a-6,B+10,9)
 t(i<0?nextSlots+'枠':nextCap,a+29,B+10,23,A,jp,700,'center',0,54)
 }
 }
 line(x+25,y+(P?131:153),w-50)
 })
 layer('upgrade.money',()=>{
 separator(X,M-(P?17:20),P?42:49)
 for(let i of [-1,1]){
 const a=X+i*(P?78:75),k=i<0?cost:after,wide=fmt(k).length>4
 note(i<0?label('cost','投資額'):unlock?label('balance','残高'):label('after','投資後'),a-34-(wide?9:0),M,12,S,'center',49)
 nm(fmt(k),a+11,M,17,i<0?G:C,'center',wide?53:41);ui.en('WD',a+45+(wide?7:0),M+1,11,G,0)
 }
 })
 if(unlock)btn(isS?'nominate':'browse',label('continue',isS?'手駒を指名する':'品揃えを見る'),x+30-(P?0:2),T,w-(P?60:56),H,true,17)
 else{
 const sx=P?36:509,total=P?308:280,left=total*(isS?.53:.4)
 btn(isS?'returnToPurchase':'cancel',label('back',isS?'購入に戻る':'店に戻る'),sx,T,left,H,isS,15)
 btn('invest',label('invest',isS?to+'に昇格':fmt(cost)+' WDで昇格'),sx+left+10,T,total-left,H,!isS,15)
 }
 return {...ui.report(),host,box,scene,balance:unlock?after:balance,cost,after,phase:step,rank:unlock?to:from}
}
root.Upgrade392={anchors,draw}
})(window)
