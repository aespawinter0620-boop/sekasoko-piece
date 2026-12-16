/* Decode the portable archive without changing any embedded media bytes. */
function decodePortable93(text) {
  const alphabet=Array.from({length:94},(_,i)=>String.fromCharCode(i+33)).filter(c=>c!=='<').join('');
  const lookup=new Int16Array(128).fill(-1);for(let i=0;i<alphabet.length;i++)lookup[alphabet.charCodeAt(i)]=i;
  const out=new Uint8Array(Math.ceil(text.length*7/8));let offset=0,bits=0,buffer=0,value=-1;
  for(let i=0;i<text.length;i++){const code=text.charCodeAt(i),digit=code<128?lookup[code]:-1;if(digit<0)continue;if(value<0){value=digit;continue;}
    value+=digit*93;buffer|=value<<bits;bits+=(value&8191)>456?13:14;while(bits>=8){out[offset++]=buffer&255;buffer>>>=8;bits-=8;}value=-1;
  }
  if(value>=0)out[offset++]=(buffer|value<<bits)&255;
  return out.subarray(0,offset);
}
if(typeof module==='object'&&module.exports)module.exports={decodePortable93};
else (async()=>{
  try{
    const packed=decodePortable93(document.getElementById('portablePayload').textContent);
    const html=await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    document.open();document.write(html);document.close();
  }catch(error){document.getElementById('portableLoading').textContent='起動できませんでした。Safariを更新して、もう一度開いてね。';console.error(error);}
})();
