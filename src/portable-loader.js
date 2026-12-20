/* Decode the portable archive without changing any embedded media bytes. */
function decodePortable(text,base=125) {
  const alphabet=(base===93?Array.from({length:94},(_,i)=>i+33).filter(c=>c!==60):Array.from({length:127},(_,i)=>i+1).filter(c=>c!==13&&c!==60)).map(c=>String.fromCharCode(c)).join('');
  const lookup=new Int16Array(128).fill(-1);for(let i=0;i<alphabet.length;i++)lookup[alphabet.charCodeAt(i)]=i;
  const out=new Uint8Array(Math.ceil(text.length*7/8));let offset=0,bits=0,buffer=0,value=-1;
  for(let i=0;i<text.length;i++){const code=text.charCodeAt(i),digit=code<128?lookup[code]:-1;if(digit<0)continue;if(value<0){value=digit;continue;}
    value+=digit*base;buffer|=value<<bits;bits+=(value&8191)>base*base-8193?13:14;while(bits>=8){out[offset++]=buffer&255;buffer>>>=8;bits-=8;}value=-1;
  }
  if(value>=0)out[offset++]=(buffer|value<<bits)&255;
  return out.subarray(0,offset);
}
const decodePortable93=text=>decodePortable(text,93),decodePortable125=text=>decodePortable(text,125);
if(typeof module==='object'&&module.exports)module.exports={decodePortable93,decodePortable125};
else (async()=>{
  try{
    const packed=decodePortable125(document.getElementById('portablePayload').textContent);
    const html=await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    document.open();document.write(html.replace('</head>','<style>@keyframes sekasokoBootIn{from{opacity:0}to{opacity:1}}body{animation:sekasokoBootIn .24s ease-out}@media(prefers-reduced-motion:reduce){body{animation:none}}</style></head>'));document.close();
  }catch(error){document.getElementById('portableLoading').textContent='起動できませんでした。Safariを更新して、もう一度開いてね。';console.error(error);}
})();
