// Adopted royal archive parts; original compositions preserved with live values.
function archiveParts079(ui,d){
const {c,P,W,H,U,G,C,S,A,jp,num,sans,ver,layer,t,note,nm,en,btn,orbit,gem,star,fit,rule,tag,panel,rect,paint,circle,edge,fade,shade,dia,plate,fig,bg,line,topbar,hit,protect}=ui
function icon(k,x,y,z=24,col=G){
 c.save();c.translate(x,y);c.scale(z/32,z/32)
 let st=(p,a=1.65,f=null)=>paint(new Path2D(p),f,col,a)
 if(k==='codex'){st('M0 -9 Q-6 -13 -13 -11 V9 Q-6 7 0 12 Q6 7 13 9 V-11 Q6 -13 0 -9 V11 M-15 -9 V12 Q-5 11 0 14 Q5 11 15 12 V-9',1.5);for(let i of [-6,-2,2])st('M-10 '+i+' l6 1 M4 '+(i+1)+' l6 -1',1.25)}
 if(k==='shop')st('M-11 0 V12 H11 V0 M-10 -12 H10 L15 -3 H-15 Z M-15 -3 Q-14 4 -7 0 Q-3 4 0 0 Q3 4 7 0 Q14 4 15 -3 M-4 -12 L-6 -3 M4 -12 L6 -3 M-5 12 V5 H0 V12 M4 5 H8 V8 H4 Z',1.75)
 if(k==='summon'){circle(0,0,11.6,null,col,1.25);circle(0,0,9,null,col,.75);st('M0 -15 L3 -3 12 0 3 3 0 15 -3 3 -12 0 -3 -3 Z',.9,col);dia(0,0,2.3,'#18304b');for(let i of [-1,1])for(let j of [-1,1])star(9*i,9*j,4)}
 if(k==='lock'){st('M-7 -2 V-7 C-7 -15 7 -15 7 -7 V-2 M-10 -2 H10 V13 H-10 Z',2);circle(0,4,1.7,col);st('M0 4 V8')}
 c.restore()
}
function entry(id,label,x,y,r=26,labelSize=15){
 hit(id,label,x-44,y-34,88,92)
 shade(()=>circle(x,y,r,'#060f22','#efcb82',1.4));circle(x,y,r-3,ver(y-r,2*r,'#1c3252','#07172b','#10263e'),'#b89451',.85)
 icon(id,x,y,r*1.05,'#ffdf99')
 for(let a=0;a<4;a++){let X=x+Math.cos(a*Math.PI/2)*r,Y=y+Math.sin(a*Math.PI/2)*r;dia(X,Y,4.1,G);dia(X,Y,2.65,'#0f4e8c');star(X,Y,2.4,U)}
 fade(x,y+42,70,22,'#020912f0','#040916cf','#00000000');shade(()=>t(label,x,y+(labelSize===14?40:43),labelSize,U,jp,700,'center',1,86),3)
}
function home(){
 protect('guide.face',...(P?[99,122,96,108]:[282,31,92,94]))
 layer('entries',()=>d.entries.forEach(([k,l],i)=>entry(k,l,P?311:549+101*i,P?329+116*i:168)))
}
function royal(o,x,y,w,h){plate(x,y,w,h);fig(o,x+6,y+(h-63)/2,53,63,true);t(o.name,x+66,y+h/2-12,13,U,jp,700,'left',0,w-72);note(o.status,x+66,y+h/2+13,12,G,'left');hit('royal-'+o.asset,o.name,x,y,w,h)}
const states=[['未遭遇',S],['遭遇のみ',C],['永久入手',A]]
function atlasFrame(x,y,w,h,seen,sel){
 let p=edge(x,y,w,h,8);paint(p,ver(y,h,seen?'#11253ba9':'#0c1421bb','#091221ed','#07101ffb'),sel?'#ffdb83':'#b9a06ac9',sel?1.6:.8)
 if(sel){paint(edge(x+3,y+3,w-6,h-6,6),null,'#dcb97190',.7);for(let a of [x+1,x+w-1])dia(a,y+h*.48,3)}
}

return {entry,icon,atlasFrame,royal}}
function archiveDecor079(ui,data={}){
const {P,F,c,W,H,U,G,S,C,A,K,jp,sans,num,lin,ver,rect,edge,paint,layer,hit,protect,shade,t,note,nm,en,fmt,plate,btn,panel,circle,dia,rule,line,tag,star,orbit,fit,fig,bg,fade,gem,cash,topbar,images}=ui;
const {entry,icon,atlasFrame,royal}=archiveParts079(ui,{});
const {met=0,owned=0,possible=0,forms=0,royals=0,balance=0}=data;
const each=20,step=10,bonus=100,score=owned+forms,full=possible+royals,pct=full?(score/full*100).toFixed(1):'0.0',unitCount=data.unitCount||0,milestones=data.milestones||0,wd1=data.individualWD||0,wd2=data.milestoneWD||0,due=data.due||0;
const titles={entries:[['codex','図鑑'],['shop','ショップ'],['summon','召喚']]};
const jade='#89f5d3',pale='#dce8f4',gold='#ffe4a1',brick='#ffbaa6',ctx=fn=>{c.save();fn();c.restore();};
function path(p,fill,col,z=1){paint(new Path2D(p),fill,col,z)}
function mark(x,y,h=30){
 if(data.hideMark)return
 ctx(()=>{c.translate(x,y);c.scale(h/32,h/32)
 shade(()=>{path('M-11 -14 L11 -14 L11 15 L0 9 L-11 15Z',lin(-11,0,11,0,'#045158','#10917c','#035550'),gold,1.5)},3,'#001210',1)
 path('M-8.7 11 V-11 H8.7 V11',null,'#d2ffcc88',.65)
 path('M-4 4 Q-8 -4 6 -9 Q7 -3 4 0 L1 0 L2.5 1 Q1 4 -4 4Z','#ffedb2')
 path('M-6 7 Q-3 0 4 -6',null,'#07503e',1.1);path('M-6 7 L-3 2',null,'#fff6ce',1.2)
 path('M-13 -14H13',null,'#fff0b6',2.5);circle(-13,-14,1.3,G);circle(13,-14,1.3,G)
 })
}
function check(x,y,s=1,col=jade){ctx(()=>{c.translate(x,y);c.scale(s,s);path('M-5 0 L-1.4 3.4 L5.5 -4',null,col,2.3)})}
function magnify(x,y,s=1){ctx(()=>{c.translate(x,y);c.scale(s,s);circle(-2,-2,6.7,null,gold,1.65);path('M3 3L9 9',null,gold,2)})}
function arrow(x,y,col=G,dir=1){ctx(()=>{c.translate(x,y);c.scale(dir,1);path('M-2 -4 L2.5 0 L-2 4',null,col,1.75)})}
function shield(x,y,rank,w=24){
 const fc=rank==='S'?['#873234','#481321']:['#203655','#09142b']
 paint(edge(x-w/2,y-w/2,w,w,4),ver(y-w/2,w,...fc),rank==='S'?gold:'#d3b478',1);t(rank,x,y,w*.68,gold,num,700)
}
function bar(x,y,w,q){
 rect(x,y-2,w,4,'#52647a69');rect(x,y-2,w*q,4,lin(x,0,x+w*q,0,'#937042','#ffe39d','#fffbe1'))
 dia(x+w*q,y,5,'#5c451e');dia(x+w*q,y,3.6,'#fff1cc')
}
function text(s,x,y,size=14,col=U,align='center',max=999){t(s,x,y,size,col,sans,600,align,0,max)}
function heading(title,back='一覧'){bg('lib',135,132);topbar(title,'THE  ROYAL  ARCHIVE',back)}
function hint(s,x,y,w,col=G){tag(s,x-w/2,y-11,w,col,12,22)}
function wallet(x,y,w,h,paid=false){
 plate(x,y,w,h,0,8,true);gem(x+(P?34:26),y+h/2,P?37:29)
 const xx=x+(P?65:49)
 note(paid?'受取後の残高':'未受取の報酬',xx,y+h/2-13,12,pale,'left')
 nm(fmt(paid?balance+due:due),xx,y+h/2+10,24,C,'left')
 en('WD',xx+83,y+h/2+14,14,G,.6)
 if(due<=0&&!paid){check(x+w-99,y+h/2);text('受取済み',x+w-53,y+h/2,13,A)}
 else if(paid){check(x+w-82,y+h/2);text('受取済み',x+w-44,y+h/2,13,A)}
 else btn('claim','一括受取',x+w-(P?154:133),y+(h-44)/2,P?143:123,44,true,16)
}
function home(){
 if(!data.homeOverlay)c.drawImage(images['home'+F],0,0,W,H)
 protect('guide.face',...(P?[99,122,96,108]:[282,31,92,94]))
 for(let [i,[id,name]] of titles.entries.entries()){
 let x=P?344:565+101*i,y=P?454+87*i:120
 const disabled=i>0&&!(data.ready||{})[id]
 ctx(()=>{if(disabled)c.globalAlpha=.73;entry(id,name,x,y,23,14)})
 if(disabled){
  const it=ui.report().hits.pop();protect(id+'.disabled',...it.box)
  hint('準備中',x,y+71,62,'#d1d7e0')
 }else if(i===0&&due>0){
  const yy=P?y-52:y-51
  shade(()=>paint(edge(x-36,yy-12,72,24,6),ver(yy-12,24,'#a94744','#732128','#4d111e'),gold,1),5)
  gem(x-23,yy,16);text('未受取',x+9,yy,12,'#fff5df')
  dia(x,yy+12,3,gold);circle(x+21,y-19,6.3,'#b12b36','#ffe6a8',1.5);circle(x+20,y-21,1.6,'#fff6bf')
  let m=ui.report().hits.at(-1);m.box[1]-=31;m.box[3]+=31;m.label='図鑑・報酬未受取'
 }
 }
}
function progress(){
 let x=P?14:19,y=P?71:69,w=W-x*2,h=P?111:66
 paint(edge(x,y,w,h,9),ver(y,h,'#132b42f4','#0a172af5','#0a1326fa'),'#c1a262',.95)
 let l=x+15,r=P?x+w-16:x+262
 text('完成率',l,y+23,13,G,'left');nm(pct+'%',l+55,y+22,23,U,'left')
 text(score+' / '+full,r,y+23,15,pale,'right');bar(l,y+45,r-l,score/full)
 const stats=[['遭遇',met,possible,C],['永久入手',owned,possible,A],['王形態',forms,royals,G]]
 let sx=P?x+5:x+287,wd=P?(w-10)/3:(w-295)/3
 stats.forEach(([label,n,m,col],i)=>{
  let xx=sx+wd*(i+.5),yy=y+(P?68:20)
  if(i||!P)rect(xx-wd/2,yy-8,1,36,'#ae935957')
  text(label,xx,yy,12,col);nm(n+' / '+m,xx,yy+22,P?16:18,U)
 })
}
function listRow(o,x,y,w,h,idx){
 const state=([1,2].includes(o?.state)?o.state:0),ok=state===2,sc=state===0?S:(ok?A:C)
 atlasFrame(x,y,w,h,state,false)
 if(state){
  fig(o,x+7,y+9,w-14,h-57,true)
  shield(x+15,y+16,o.rank,21)
  hit('open-'+o.asset,o.name,x,y,w,h)
 }else{
  let h0=y+(h-43)/2
  fade(x+w/2,h0,49,48,'#33465e9a','#19283b00');circle(x+w/2,h0,22,'#091326bd','#8ba1b676',1);icon('lock',x+w/2,h0,22,'#a8bace')
 }
 t(state?o.name:'？？？',x+w/2,y+h-35,14,U,jp,700,'center',.4,w-9)
 const yy=y+h-15
 if(ok){circle(x+w/2-26,yy,6.8,'#21403d',A,.8);check(x+w/2-26,yy,.7)}
 text(['未遭遇','遭遇のみ','永久入手'][state],x+w/2+(ok?8:0),yy,11.5,sc)
}
function claim(){
 bg('lib',104,110)
 const x=P?16:43,y=P?61:19,w=P?358:758,h=P?722:352
 panel(x,y,w,h,41)
 let cx=P?195:227,cy=P?276:166
 en('ROYAL   ARCHIVE',cx,P?117:62,13,G,2.9)
 t('図鑑報酬を受け取りました',cx,P?160:96,P?21:19,U,jp,700,'center',1.1)
 orbit(cx,cy,P?78:55,24,'#3498ef');gem(cx,cy,P?97:69)
 for(let i=0;i<5;i++)star(cx+(P?102:78)*Math.cos(i*2.36),cy+(P?77:41)*Math.sin(i*2.36),3+i%3,'#ffe2a2')
 let yy=P?399:263
 nm('+'+fmt(due),cx-20,yy,P?39:34,C);en('WD',cx+77,yy+6,18,U,.7)
 let l=P?48:433,r=P?342:757,m=(l+r)/2
 if(P)rule(l,441,r-l);else rect(400,50,.8,284,'#bba06b70')
 let top=P?474:71
 function item(label,amount,Y){note(label,l,Y,13,U,'left');nm(fmt(amount),r-36,Y,18,U,'right');en('WD',r-13,Y+1,12,G)}
 item('初永久入手　'+unitCount+'種 × '+each,wd1,top)
 item(step+'種ごとの報酬　'+milestones+'回',wd2,top+34)
 rule(l,top+60,r-l);text('所持残高',l,top+94,13,G,'left')
 nm(fmt(balance),r-152,top+94,17,pale,'right');text('→',r-127,top+94,15,G)
 nm(fmt(balance+due),r-37,top+94,23,C,'right');en('WD',r-14,top+96,13,G)
 let rr=top+149
 paint(edge(l,rr-21,r-l,42,6),'#0b2933d7','#568d89',.95);circle(m-98,rr,8,'#05534d',jade,1);check(m-98,rr,.8)
 text('受取済み',m-54,rr,13,A);text('未受取   0 WD',m+57,rr,14,U)
 btn('codex','図鑑に戻る',l,P?692:286,r-l,51,true)
}


return {mark,shield,text,wallet,home,progress,listRow,claim,entry,icon,atlasFrame};
}
