/* Adopted shared SVG figures; original UI geometry and media remain separate. */
const Icon=(()=>{
const art={
 mirror:'<g transform="rotate(32 12 12)"><path fill="#ffdc84" d="M10 14h4v5l1 2-3 3-3-3 1-2z"/><ellipse cx="12" cy="9.3" rx="7" ry="8" fill="#99e3ff" stroke="#ffe7a0" stroke-width="2.2"/><path fill="#225188" d="M7 11l7-8 3 3-8 9z"/><path stroke="white" stroke-width="2.4" d="M9 12l6-7"/></g>',
 shield:'<path fill="#6acce9" stroke="#fbe1a1" stroke-width="1.8" d="M12 1.8L22 5c0 9-2 12-10 17C4 17 2 14 2 5z"/><path fill="#155087" d="M12 4v15q8-5 8-12z"/><path d="M12 5l1.5 4 4.8 1-4.8 1.6L12 17l-1.5-5.4L6 10l4.5-1z" fill="#fff6c5"/>',
 poison:'<path d="M12 1C1 1-1 14 5 16l2 1v4h2v-3h2v4h2v-4h2v3h2v-4l2-1C25 14 23 1 12 1Z" fill="#d8a2ff"/><path fill="#1a0f39" d="M5 8l6 2q-1 4-4 3T5 8M19 8l-6 2q1 4 4 3T19 8M12 12l2 4h-4z"/>',
 bleed:'<path d="M12 1C10 6 4 10 4 14.5a8 8 0 0 0 16 0C20 10 14 6 12 1Z" fill="#fc4764" stroke="#ff9d90" stroke-width="1.5"/><path d="M9 10q-6 7 2 9-4-4-2-9" fill="white"/>',
 bat:'<path fill="#ff88ad" d="M0 4Q5 4 10 10L9 5l3 2 3-2-1 5Q19 4 24 4l-2 6 2 5q-4-3-6 2-4-3-6 4-2-7-6-4-2-5-6-2l2-5Z"/><path fill="#351835" d="M3 8l6 4-5-1 1 2zM21 8l-6 4 5-1-1 2z"/>',
 cow:'<path fill="#ffde92" d="M1 1Q4 9 9 7l3-2 3 2q5 2 8-6 2 11-6 11l-2 9-3 2-3-2-2-9Q-1 12 1 1Z"/><path d="M0 12l7 2-1 3zM24 12l-7 2 1 3z" fill="#f5bb61"/><path d="M9 11l3 3 3-3-3-2z" fill="#643822"/><path d="M10 18h4" stroke="#56372a" stroke-width="1.8"/>',
 medal:'<path fill="#e4a541" d="M6 12h12l3 11-6-2-3-4-3 4-6 2z"/><path d="M12 0l4 2 4 1 1 5-1 5-3 3-5 2-5-2-3-3-1-5 1-5 4-1z" fill="#ffe198"/><circle fill="#774c13" cx="12" cy="9" r="6.9"/><path d="M12 3l4.6 6-4.6 6-4.6-6z" fill="#ffe7a3"/><path d="M12 3v12l4.6-6z" fill="#edaf39"/>',
 lock:'<path d="M6.5 12V8a5.5 5.5 0 0 1 11 0v4" fill="none" stroke="#bfebff" stroke-width="3"/><rect x="3" y="10" width="18" height="12" rx="2.6" fill="#84d7ff"/><path d="M3 12l18-2v3L3 16z" fill="#ccf4ff"/><path d="M10 15a2 2 0 1 1 4 0l-1 1 1 4h-4l1-4z" fill="#11294b"/>',
 pawn:'<path d="M3 22v-2l1.5-2C5 15 9 16 9 11H7V9h3A4.5 4.5 0 1 1 14 9h3v2h-2c0 5 4 4 4.5 7l1.5 2v2Z" fill="#7f9aae" stroke="#e8e0c1" stroke-linejoin="round" stroke-width=".65"/><path d="M12 1q5 3 1 8h2l-1 2q0 6 4 7h-6z" fill="#364e68"/><path d="M7 10h10M5 18.5h14" stroke="#f7d58c" stroke-width=".9"/>',
 wing:'<path fill="#fff3bd" d="M2 21Q4 11 7 10L23 1q-1 6-10 10l8-3q-2 6-11 7l7 1q-2 4-11 3l-2 4z"/>',
 horn:'<path fill="#ff8196" d="M1 1Q1 11 11 8v5Q-2 17 1 1M23 1q0 10-10 7v5Q26 17 23 1M4 14l6 2 2 3 2-3 6-2-2 5-6 4-6-4z"/>',
 snow:'<g fill="none" stroke="#b7f8ff" stroke-width="1.8" stroke-linecap="round">'+[0,60,120].map(a=>'<path transform="rotate('+a+' 12 12)" d="M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3"/>').join('')+'</g>'
};
const mark=(key,size=14)=>'<svg class="ui-symbol" aria-hidden="true" width="'+size+'" height="'+size+'" style="display:inline-block;vertical-align:middle;flex:none;overflow:visible;pointer-events:none" viewBox="0 0 24 24">'+art[key]+'</svg>';
const crest=()=>`<svg class="ui-symbol ui-counter-crest" aria-hidden="true" viewBox="-90 -90 180 180" width="180" height="180" fill="none">
<defs>
<linearGradient id="gl" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#bd802a"/><stop offset=".18" stop-color="#fff6cc"/><stop offset=".34" stop-color="#dba854"/><stop offset=".56" stop-color="#fff5c4"/><stop offset=".78" stop-color="#be7928"/><stop offset="1" stop-color="#fff1bc"/></linearGradient>
<linearGradient id="bl" x1=".25" y1="0" x2=".7" y2="1"><stop stop-color="#638ccc"/><stop offset=".38" stop-color="#103664"/><stop offset="1" stop-color="#060d29"/></linearGradient>
<radialGradient id="shine"><stop stop-color="#8df5ff" stop-opacity=".75"/><stop offset="1" stop-color="#4899ff" stop-opacity="0"/></radialGradient>
<path id="flare" d="M0-11L2-2 8 0 2 2 0 11-2 2-8 0-2-2Z"/>
<path id="e" d="M0-45C10-37 23-33 36-32C36-4 34 23 0 46C-34 23-36-4-36-32C-23-33-10-37 0-45Z"/>
<g id="filigree"><path fill="url(#gl)" d="M24-21Q43-17 54-30L65-42Q63-21 43-13L54-14Q51-5 40-3L49-2Q45 6 32 8L26 23 22 3Z"/><path stroke="#855321" d="M33-15Q53-19 60-32M35-6L46-10M34 3L40 1"/><path d="M37 17q12-14 15-5-5-3-7 3-6 12-16 11" stroke="url(#gl)" stroke-width="1.2"/></g>
</defs>
<circle r="85" fill="url(#shine)"/><circle r="71" fill="#081427" fill-opacity=".4" stroke="#cceaff" stroke-width=".8"/><circle r="65" stroke="#8cd7ff" stroke-width="2.7" stroke-dasharray="1 4.105"/><circle r="60" stroke="url(#gl)" stroke-width="1"/>
${Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+')"><path d="M0-81l4 10-4 7-4-7z" fill="url(#gl)"/><path d="M0-75l1.6 4L0-68l-1.6-3z" fill="#1475c8"/><path d="M-7-70l-10 4-5 5-5 1M7-70l10 4 5 5 5 1" stroke="#ffdc85" stroke-width=".8"/></g>').join('')}
<use href="#filigree"/><use href="#filigree" transform="scale(-1 1)"/>
<use href="#e" fill="url(#bl)" stroke="#4b3219" stroke-width="6"/><use href="#e" stroke="url(#gl)" stroke-width="4"/>
<use href="#e" transform="scale(.85)" stroke="#f5d685" stroke-width="1.1"/>
<path d="M0-37Q12-27 29-26Q29 15 0 38Z" fill="#050e28" opacity=".43"/>
<path d="M0-38l5 25 20 6L5-1 0 37-5-1-25-7-5-13Z" fill="url(#gl)"/>
<path d="M0-24l10 17L0 14-10-7Z" stroke="#fff4ad" stroke-width="1.6" fill="#0d77ce"/><path d="M0-23v16h-9Z" fill="#b7ffff"/><path d="M0 13V-7h9Z" fill="#092066"/><path d="M0-7V-23l9 16Z" fill="#58d8ff"/>
<path d="M-19 9Q-12 16-7 16L-2 30M19 9Q12 16 7 16L2 30" stroke="url(#gl)" stroke-width="1.5"/>
<use href="#flare" fill="#fff9e1" transform="translate(-31 -31)"/><use href="#flare" fill="#fff9e1" transform="translate(32 14) scale(.62)"/><use href="#flare" fill="white" transform="translate(0 -21) scale(.6)"/>
</svg>`;

const escape=text=>String(text??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const dict={'🪞':'mirror','🛡':'shield','☠':'poison','🩸':'bleed','🦇':'bat','🐄':'cow','⭐':'medal','🔒':'lock','🪽':'wing','😈':'horn'};
const pictograph=/[\p{Extended_Pictographic}\uFE0F]/u;
const glyph=(text,size=14)=>{const key=String(text||'').replaceAll('️','');return dict[key]?mark(dict[key],size):pictograph.test(key)&&!['♥','♡','★','✦','✧','♛','♟','⚑'].includes(key)?mark('pawn',size):escape(key);};
const text=(value,size=13)=>{let html=escape(value);for(const [key,name]of Object.entries(dict))html=html.replaceAll(key+'️',key).replaceAll(key,mark(name,size));return html.replace(/\p{Extended_Pictographic}/gu,key=>glyph(key,size));};
const effect=(e,size=12)=>{const key={mirror:'mirror',meikyoShisui:'mirror',bleed:'bleed',poison:'poison',progenitor:'bat',cowKin:'cow',escort:'shield',homing:'shield',fortress:'shield',absoluteGuard:'shield',counterStart:'shield',wingBlessing:'wing'}[e.kind||e.id];return key?mark(key,size):glyph(e.icon||'✦',size);};
const pawn=()=>'<span class="missing-figure">'+mark('pawn',60)+'<em>画像なし</em></span>';
const skill=(id,value)=>id==='counterStart'?crest():['escort','fortress','unyieldingStance','absoluteGuard','homing','maternalBlessing','ironWall'].includes(id)?mark('shield',96):id==='valkyrieDescent'?mark('wing',96):id==='luciferDescent'?mark('horn',96):glyph(value,96);
return Object.freeze({mark,crest,escape,glyph,text,effect,pawn,skill});
})();
