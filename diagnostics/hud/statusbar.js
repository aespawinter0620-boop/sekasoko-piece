/* Independent diagnostic: no game loader, HTML rewrite, storage, cache or SW operations. */
(()=>{
 'use strict';
 const build='HUD-SB-0911.1',correctionPx=0,variant=document.body.dataset.variant;
 const $=id=>document.getElementById(id),round=n=>Math.round(n*1000)/1000;
 function inspect(){
  const vv=window.visualViewport,probe=getComputedStyle($('safeProbe'));
  const metas=[...document.querySelectorAll('meta[name="apple-mobile-web-app-status-bar-style"]')].map(m=>m.content);
  return{
   build,baseline:'VER.091.1 / v0.0.91.1',variant,correctionPx,
   launch:navigator.standalone===true?'iOS home':matchMedia('(display-mode: standalone)').matches?'standalone':'normal Web',
   portrait:matchMedia('(orientation:portrait)').matches,
   meta:{count:metas.length,values:metas,expectedCount:variant==='A'?1:0,valid:variant==='A'?metas.length===1&&metas[0]==='black-translucent':metas.length===0},
   viewportMeta:document.querySelector('meta[name="viewport"]')?.content,
   safeArea:{top:parseFloat(probe.paddingTop)||0,bottom:parseFloat(probe.paddingBottom)||0},
   viewport:{innerWidth,innerHeight,clientWidth:document.documentElement.clientWidth,clientHeight:document.documentElement.clientHeight,
    visualWidth:vv?.width??innerWidth,visualHeight:vv?.height??innerHeight,offsetTop:vv?.offsetTop??0,offsetLeft:vv?.offsetLeft??0,scale:vv?.scale??1,scrollY},
   screen:{width:screen.width,height:screen.height,devicePixelRatio},
   samples:[...document.querySelectorAll('.sample')].filter(e=>e.getClientRects().length).map(e=>{
    const r=e.getBoundingClientRect(),c=getComputedStyle(e);
    return{id:e.id,text:e.textContent,x:round(r.x),y:round(r.y),height:round(r.height),visualY:round(r.y-(vv?.offsetTop||0)),
     font:c.font,fontSize:c.fontSize,lineHeight:c.lineHeight,transform:c.transform,translate:c.translate,filter:c.filter,shadow:c.textShadow};
   }),
   url:location.origin+location.pathname,userAgent:navigator.userAgent,
   coordinateNote:'Y is the DOM text block top in CSS px, not its glyph baseline or a measured physical screen origin. Compare physical positions in screenshots; if positions differ, cause remains undetermined.'
  };
 }
 function update(){
  const r=inspect();$('identity').textContent='診断'+variant+' · '+build;
  $('summary').textContent='起動：'+r.launch+' ／ '+(r.portrait?'縦':'横')+'\n半透明meta：'+r.meta.count+'件 '+(r.meta.values.join(', ')||'タグなし')+'\n縦位置補正：OFF / 0px\nsafe-area 上 '+r.safeArea.top+' / 下 '+r.safeArea.bottom+'px\n表示領域：'+round(r.viewport.visualHeight)+'px ／ 上端 '+round(r.viewport.offsetTop)+'px\n比較文字Y：'+r.samples.map(s=>s.id+'='+s.y).join(' / ');
  $('condition').hidden=r.meta.valid;$('readings').textContent=JSON.stringify(r,null,2);
  const height=Math.ceil(r.viewport.innerHeight),ruler=$('ruler');ruler.style.height=height+'px';
  if(ruler.dataset.height!==String(height)){
   ruler.dataset.height=String(height);ruler.replaceChildren();
   for(let y=0;y<height;y+=10){const tick=document.createElement('i');tick.className='tick'+(y%20===0?' major':'');tick.style.top=y+'px';if(y%20===0){const label=document.createElement('span');label.textContent=y;tick.append(label);}ruler.append(tick);}
  }
 }
 $('copy').onclick=async()=>{
  const out=$('export');out.value=JSON.stringify(inspect(),null,2);
  try{await navigator.clipboard.writeText(out.value);$('message').textContent='診断値をコピーしたよ。';}
  catch{out.hidden=false;out.focus();out.select();$('message').textContent='下の診断値を選択してコピーしてね。';}
 };
 let frame=0;const refresh=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update();});};
 for(const name of['resize','orientationchange','pageshow'])window.addEventListener(name,refresh);
 window.visualViewport?.addEventListener('resize',refresh);window.visualViewport?.addEventListener('scroll',refresh);
 window.StatusbarDiagnostic=Object.freeze({build,correctionPx,inspect});update();
})();
