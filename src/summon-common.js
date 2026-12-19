// Adopted 00386 common display primitives, live values only.
(function(root){
'use strict'
const defaults={balance:0,one:200,ten:2000,streak:0,limit:30,ownedAfter:0,name:'',art:'',title:'',rank:'F',level:1,stars:1,stats:[],skill:'',skillText:'',passives:[],rates:Sekasoko.Summoning.ranks};
function bind(ui,values={}){
const d={...defaults,...values},label=(key,s)=>d.labels?.[key]??s
const {P,F,c,W,H,U,G,S,C,A,K,jp,sans,num,lin,ver,rect,edge,paint,layer,hit,protect,shade,t,note,nm,en,fmt,plate,btn,panel,circle,dia,rule,line,tag,star,orbit,fit,fig,bg,fade,gem,cash,topbar,images}=ui
const common=commerceParts081(ui,d),{mark,shield,check,magnify,arrow,bar,hint,text,ctx,path,merchant,model}=common
const sky='#aacbf2',ice='#a9edf8',gold='#ffe6aa',jade='#91f4d9',white='#eef3ff',peach='#ffc6a7'
const {balance,one,ten,streak,limit,ownedAfter,rates}=d
const after=d.after??balance-one
if(!Number.isInteger(limit)||limit<1||!Number.isInteger(streak)||streak<0||streak>=limit)throw RangeError('天井回数または連続未出現回数')
const skipArea={id:'skip',label:'演出をスキップ',box:P?[286,16,88,40]:[732,16,88,40],phase:'抽選確定後の演出時のみ。残高欄と入れ替え、確定済み結果へ。'}
const motion=[{id:'cast',label:'ルミナリアの顔',box:P?[95,146,69,74]:[279,50,46,47]},{id:'sphere',label:'天体儀',box:P?[196,161,88,82]:[345,61,57,53]},{id:'hand',label:'掌と指先',box:P?[196,238,73,36]:[345,109,46,23]}]
const cost=(x,y,amount,max=93)=>{gem(x,y,20);text(fmt(amount)+' WD',x+17,y,14,C,'left',max)}
function guarantee(x,y,w,remaining){
 const m=x+w/2,end=remaining===1
 const border=end?'#ffe097':'#b89b68'
 shade(()=>paint(edge(x,y,w,60,8),ver(y,60,...(end?['#643343','#321f3d','#10142a']:['#16334a','#101f35','#070d20'])),border,1.25),5)
 if(end){fade(m,y+30,w*.56,44,'#ffd67b40','#f6be5a00');for(let a of [-1,1]){star(m+a*(w/2-26),y+26,7,gold);star(m+a*(w/2-40),y+15,3,'#fffcef')}}
 if(end)t(label('next','次の1回で S 確定'),m,y+24,19,gold,jp,700,'center',1.5)
 else{
  text(label('until','S 確定まで'),m-107,y+23,14,U,'left')
  t('あと '+remaining+' 回',m+67,y+23,19,gold,jp,700,'center',1.1)
 }
 let ww=w-42,dx=ww/limit
 for(let i=0;i<limit;i++)rect(x+21+dx*i,y+44,Math.max(dx*.35,dx-1.8),4,i<limit-remaining?'#ffe1a1':(end?'#fbf6d9':'#62758a'))
 if(end)star(x+w-21-dx/2,y+46,6)
}
function invoke(id,x,y,w,h,count,price,hot){
 shade(()=>plate(x,y,w,h,hot?1:0,9,true),5)
 let cx=x+w/2; t(count===1?label('one','1回召喚'):label('ten','10連召喚'),cx,y+h*.33,17,U,jp,700,'center',1)
 let q=count===1?35:43
 gem(cx-q,y+h*.72,17);text(fmt(price)+' WD',cx-q+14,y+h*.72,13,ice,'left',w/2+q-24)
 hit(id,(count===1?'1回':'10連')+'召喚 '+fmt(price)+' WD',x,y,w,h)
}
function altar(mode){
 let end=mode==='Guaranteed',pair=mode==='Summon',left=end?1:limit-streak
 bg('temple',100,P?233:110);topbar('召喚','THE  MOONLIT  TEMPLE','HOME',balance)
 let x=P?153:317.5,y=P?146:50,h=P?492:316
 fade(P?164:292,P?631:366,P?165:122,P?15:12,'#08182aaa','#09132800')
 fit('lumi',x-135,y,270,h,1);for(let a of motion)protect(a.id,...a.box)
 if(P){
  guarantee(20,70,350,left)
  plate(257,337,117,40);text(label('rates','抽選内容'),315,357,14,U);hit('pool',label('rates','抽選内容'),257,337,117,40)
  fade(195,659,192,36,'#051028ed','#08204bbf','#070e2100')
  t(label('summoner','召喚士  ルミナリア'),195,657,18,U,jp,700,'center',1.8)
  rule(49,680,292)
  note(pair?'10連は単発10回分。途中のSで天井をリセット。':'Sを引くと、次の確定までの回数は'+limit+'回に戻ります。',195,708,12,white,'center',355)
  if(pair){invoke('one',18,738,170,82,1,one,false);invoke('ten',201,738,171,82,10,ten,true)}
  else invoke('one',46,738,298,82,1,one,true)
 }else{
  panel(480,77,342,297,29)
  t(label('summoner','召喚士  ルミナリア'),651,111,18,U,jp,700,'center',1.5)
  guarantee(500,136,302,left)
  note(pair?'10連は単発10回分。途中のSで天井をリセット。':'Sを引くと、次の確定までの回数は'+limit+'回に戻ります。',651,219,11.5,white,'center',296)
  if(pair){invoke('one',499,242,146,72,1,one,false);invoke('ten',656,242,147,72,10,ten,true)}
  else invoke('one',508,242,286,72,1,one,true)
  text(label('rates','抽選内容')+'  ›',651,339,14,G);hit('pool',label('rates','抽選内容'),579,319,144,40)
 }
 return {skipArea}
}


function ratesCard(){
 bg('temple',97,101);topbar(label('rates','抽選内容'),'THE  MOONLIT  TEMPLE','召喚',balance)
 const x=P?14:28,y=P?69:62,w=W-2*x,h=P?750:309
 panel(x,y,w,h,32)
 let m=P?195:216,yy=P?118:100
 t(label('heading','ランク別の提供割合'),m,yy,20,U,jp,700,'center',1)
 let l=P?37:62,barw=P?202:211
 let color=['#f2c1f4','#ffe1a3','#ff908c','#cba5ff','#81c6ff','#83dfb7','#dce5f0']
 for(let [i,[k,r]] of rates.entries()){
  let cy=yy+(P?53:37)+i*(P?40:30)
  shield(l+13,cy,k,P?23:20)
  rect(l+42,cy-3.5,barw,7,'#62758a4d')
  rect(l+42,cy-3.5,barw*r/Math.max(25,...rates.map(q=>q[1])),7,lin(0,cy-3,0,cy+3,color[i],color[i]+'a5'))
  nm(r+' %',l+barw+106,cy,16,color[i],'right')
 }
 if(P)rule(48,443,294);else rect(407,99,1,232,'#c1a3618c')
 let r=P?195:610,base=P?477:96,idx=0
 function row(s,dy,z=13,col=white){text(d.notes?.[idx++]??s,r,base+dy,z,col,'center',P?315:352)}
 row('通常抽選  ／  1回 '+one+' WD',0,15,gold)
 row('実装済みの手駒が対象。王・看板姉妹は対象外。',P?34:30)
 row('同ランク内は各種均等。重複も別個体で永久入手。',P?61:54)
 row('未遭遇の名前・姿・能力は非公開です。',P?88:78,12.5,sky)
 rule(r-144,base+(P?116:100),288)
 row('Sが'+(limit-1)+'回続けて出ないと、次の1回はS確定。',P?144:124,13.5,gold)
 row('10連は'+fmt(ten)+' WD。割引・追加保証はありません。',P?173:149,12.5)
 row('順番に抽選し、Sが出るたびに天井をリセット。',P?199:173,12.5)
 btn('return','召喚画面に戻る',r-142,P?738:295,284,P?50:46,true)
}
function artBase(detail=false){
 bg('temple',P?102:119,P?237:100)
 if(P)rect(0,423,390,421,ver(423,421,'#06112600','#050e22da','#050a18'))
 else rect(418,0,426,390,lin(418,0,844,0,'#08153000','#09152aba','#071023de'))
 let x=P?195:223,top=P?70:15,h=P?(detail?293:438):357
 let r=P?(detail?109:141):129
 orbit(x,top+h*.48,r,27,'#e7ae60')
 fade(x,top+h,160,19,'#fbf1dd90','#ffeeb000')
 shade(()=>fit(d.art,x-170,top,340,h,1),8,'#d7e6f865')
 let q=ui.report().images.find(o=>o.key===d.art).box
 if(!detail)hit('art','立ち絵から能力・必殺・パッシブを開く',...q)
 else protect('art',...q)
 if(P) t(detail?label('detail','手駒詳細'):label('result','召喚結果'),21,34,20,U,jp,700,'left',1.3)
 else t(detail?label('detail','手駒詳細'):label('result','召喚結果'),488,35,19,U,jp,700,'left',1.3)
 cash(W-(P?154:163),17,after,138)
}
function result(isNew){
 artBase()
 let m=P?195:625,yt=P?552:105
 if(isNew){
  paint(edge(m-(d.wished===false?35:132),yt-14,70,28,5),ver(yt-14,28,'#a14554','#641d39'),gold,1.1)
  en('NEW',m-(d.wished===false?0:97),yt,15,'#ffebac',1.25)
  if(d.wished!==false){mark(m-35,yt,32)
  text(label('wish','欲しい手駒を入手'),m-14,yt,15,jade,'left',164)}
 }else{
  hint(label('duplicate','重複入手'),m-83,yt,92,G);text(label('owned','所持数'),m-11,yt,13,sky,'left')
  t((d.ownedBefore??ownedAfter-1)+' → '+ownedAfter+' 体',m+85,yt,18,U,jp,700,'center',.8,162)
 }
 let y=yt+(P?50:42)
 t(d.title,m,y,15,G,jp,700,'center',2.8,289)
 shield(m-98,y+42,d.rank,29);t(d.name,m+23,y+42,26,U,jp,700,'center',2,205)
 rule(m-147,y+72,294)
 text(d.resultText??(isNew?'初永久入手のWD報酬は図鑑で受け取れます。':'Lv.'+d.level+'・★'+d.stars+'の別個体として永久入手しました。'),m,y+(P?99:93),13,ice,'center',342)
 note(label('hint','立ち絵をタップして能力と技を確認'),m,y+(P?128:119),12.5,white)
 singleActions()
}
function singleActions(){
 const m=P?195:625,by=P?757:303
 btn('back',label('return','召喚画面へ'),m-175,by,128,P?61:60,false,15)
 plate(m-36,by,211,P?61:60,1,8,true)
 t(label('again','もう一度召喚'),m+69,by+18,16,U,jp,700,'center',.8)
 cost(m+33,by+43,one)
 hit('again',label('again','もう一度召喚')+' '+fmt(one)+' WD',m-36,by,211,P?61:60)
}
function inspect(){
 artBase(true)
 let x=P?12:407,y=P?380:63,w=P?366:422,h=P?447:315
 panel(x,y,w,h,31)
 let m=x+w/2,l=x+(P?21:25),r=x+w-(P?21:25)
 let by=y+(P?42:28)
 shield(m-118,by,d.rank,24);t(d.title+'  '+d.name,m+13,by,18.5,U,jp,700,'center',.5,235)
 let s=by+(P?46:32)
 text('Lv.'+d.level+'  /  ★'+d.stars,l,s,13,gold,'left')
 ;d.stats.forEach((v,i)=>text(v,l+(P?96:108)+i*(P?63:73),s,13,white,'center',62))
 rule(l,s+(P?26:17),r-l)
 let a=s+(P?56:36)
 text('必殺',l,a,13,G,'left');t(d.skill,l+47,a,16.5,U,jp,700,'left',1.1,r-l-48)
 note(d.skillText,l,a+(P?27:23),12.5,white,'left',r-l)
 let j=a+(P?65:48)
 text('パッシブ',l,j,13,G,'left');line(l+71,j,r-l-71)
 let list=d.passives
 if(list.length>4)throw RangeError('パッシブは4行まで')
 for(let [i,[name,s]] of list.entries()){
  let yy=j+(P?34:23)+(P?32:22)*i
  text(name,l+1,yy,13,ice,'left',47);note(s,l+49,yy,P?12.5:12.7,white,'left',r-l-48)
 }
 btn('back-result',label('resultBack','召喚結果に戻る'),l,y+h-(P?77:57),r-l,P?54:42,true,15)
}

function skip(){
 for(let a of (d.guards??motion))protect(a.id,...a.box)
 if(!d.fixed||d.phase!=='animation')return
 btn('skip',label('skip','スキップ'),...skipArea.box,false,13)
}
function tenActions(){
 const [back,again]=d.boxes??(P?[[16,759,141,54],[167,759,207,54]]:[[389,325,171,46],[572,325,220,46]])
 btn('summon-home',label('tenHome','召喚画面へ戻る'),...back,false,P?14:16)
 const [x,y,w,h]=again,mid=x+w/2,cy=y+h/2,caption=label('tenAgain','もう一度10連')
 btn('summon-repeat','',...again,true)
 ui.report().hits.at(-1).label=caption+'　'+fmt(ten)+' WD'
 t(caption,mid-48,cy,P?14:15,U,jp,700,'center',0,w/2-17)
 gem(mid+10,cy,18);text(fmt(ten)+' WD',mid+22,cy,13,C,'left',w/2-37)
}
function tenDetail(){
 const seq=String(d.index??2).padStart(2,'0'),m=P?195:590,y=P?487:81,R=P?[23,83,344,378]:[45,22,316,340],ax=R[0]+R[2]/2,ay=R[1]+R[3],L=P?24:403,width=P?342:374
 bg('temple',P?104:66,P?387:82)
 if(P)rect(0,407,390,437,ver(407,437,'#08162b00','#07132a','#040b19','#040b19'))
 else rect(318,0,526,390,lin(318,0,844,0,'#07112600','#07142cf8','#071227df'))
 orbit(ax,P?263:193,P?144:138,27,'#6d99ca')
 fade(ax,ay,160,16,'#fff6d7c2','#fce9c000')
 layer('character',()=>shade(()=>fit(d.art,...R,1),8,'#f5debe62'))
 protect('art-'+seq,...R)
 btn('list','‹  一覧へ',...(P?[16,13,88,44]:[390,12,90,44]),false,14)
 t(label('detail','手駒詳細'),P?170:550,27,18,U,jp,700,'center',1)
 en(seq+' / 10',P?170:550,46,12,G,1.5);cash(P?239:657,P?17:16,d.after??balance,135)
 if(d.wished!==false){
 mark(m-91,y,26);protect('wish-mark',m-102,y-13,26*6/7,26)
 t(label('wish','欲しい手駒を入手'),m-14,y,14,jade,jp,700,'center',1,127)
 }
 if(d.isNew!==false){const mx=m+(d.wished===false?0:78);paint(edge(mx-19,y-9,38,18,3),ver(y-9,18,'#fff0bd','#f6c374'),gold);en('NEW',mx,y,10,'#482414',.5)}
 t(d.title,m,y+24,15,G,jp,700,'center',1.3,285)
 shield(m-90,y+(P?59:53),d.rank,28);t(d.name,m+19,y+(P?59:53),25,U,jp,700,'center',1.6,180)
 const infoY=P?581:165
 for(let [offset,s] of [[-84,'Lv.'+d.level],[-27,'★'+d.stars],[64,'所持  '+(values.ownedAfter??2)+'体']])text(s,m+offset,infoY,13,offset===-27?G:U,'center',offset===64?115:49)
 const top=P?608:188
 protect('ability',L,top,width,123);rule(L,top-(P?9:7),width)
 d.stats.forEach((v,i)=>{let a=L+width*(i+.5)/4,[k,...rest]=String(v).split(' ');en(k,a,top+12,12,G,1.25);nm(rest.join(' '),a,top+34,21,U,'center',width/4-6)
 if(i)rect(L+i*width/4,top+8,.75,30,ver(top+8,30,'#ebcc8800','#c7a363bb','#ebcc8800'))})
 line(L,top+54,width)
 t('必殺技',L+9,top+76,14,G,jp,700,'left');t(d.skill,L+88,top+76,17,U,jp,700,'left',.5,width-93)
 t('パッシブ',L+9,top+110,13,G,jp,700,'left')
 note(d.passives.map(p=>p[0]).join('・'),L+88,top+110,13,white,'left',width-93)
 tenActions()
}
function draw(key){
 const scenes={Pity:()=>altar('Pity'),Guaranteed:()=>altar('Guaranteed'),Summon:()=>altar('Summon'),Rates:ratesCard,New:()=>result(true),Duplicate:()=>result(false),Inspect:inspect,Skip:skip,TenActions:tenActions,TenDetail:tenDetail,SingleActions:singleActions}
 if(!Object.hasOwn(scenes,key))throw Error(key)
 const extra=scenes[key]();return {...extra,...ui.report(),scene:key}
}
return {draw,guarantee,invoke,ratesCard,artBase,result,inspect,skip,singleActions,tenActions,tenDetail,skipArea,motion}
}
root.Summon386={defaults,bind,render:(ui,key,d)=>bind(ui,d).draw(key)}
})(window)
