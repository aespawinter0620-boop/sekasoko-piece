// A separate top layer preserves the underlying battle, item preview, and modal.
const Guide105=(()=>{
  const esc=Icon.escape;
  const terms=Object.freeze({
    支援:'味方の通常攻撃か敵単体への攻撃必殺の全段・固有追撃後、指定した敵が生存していれば、射程内の味方がID順に攻撃。範囲・全体・複数対象の技や支援からは発生しない。',
    連携:'支援した駒の順に各Hitの倍率がATK150%→200%→250%…と上がる。多段も同じ駒なら同倍率。シャンパンコール中は各＋50ポイント。行動ごとにリセット。',
    反撃:'攻撃でHPが減って生き残り、攻撃者が射程内なら反撃できる。基本は50%でATK100%。自軍の行動を消費せず、支援も呼ばない。',
    迎撃:'敵が移動直後に行った通常攻撃を直接受け、HPが減って反撃できるときは必ず反撃。肩代わり・支援・反撃・移動なしの攻撃には通常の反撃率を使う。',
    見切:'回避後に明鏡が残り、攻撃者が射程内ならさらに1消費して反撃。反撃・見切からは連鎖しない。確定回避中は明鏡の残数不問・消費なし。',
    追撃:'先の攻撃に続いて同じ駒が追加で攻撃。回数・倍率・続行条件は技ごとに異なる。味方の支援とは別に数える。',
    会心:'通常・支援のダメージを基本200%にする。ロゼは250%。確定会心と自然発生は重複しない。必殺・反撃は対象外。',
    即死:'HP残量にかかわらず対象を戦闘不能にする。KINGは対象外。命中が必要な技と、ターン終了時に直接判定する特性がある。',
    二刀:'通常・支援が2Hitになる。命中や回避は1Hitずつ判定。必殺のHit数は増えない。',
    捕獲:'戦闘不能の敵を自軍の駒台へ移し、再出撃に使えるようにする。KINGや消滅した駒は対象外。永久所有とは別。',
    飛行:'移動経路上の敵味方を飛び越えられる。着地は空きマスのみ。MOVの上限や足止めは有効。',
    かばう:'味方の代わりに攻撃を受ける。守護は隣接する味方が対象で、タンク同士でも有効。1Hitにつき1回だけで連鎖しない。',
    絶対守護:'敵軍3ターン、距離を問わず自身以外の味方をかばう。KINGも対象。通常の守護より優先する。',
    回避:'対象の1Hitをかわし、命中扱いにならない。命中が条件の効果や被弾によるゲージ加算も起こらない。',
    ダメージ軽減:'受ける攻撃ダメージを割合で減らす。複数の軽減は残る割合を掛け合わせる。20%軽減と50%軽減を組み合わせると元の40%になる。',
    ダメージ無効:'対象のダメージを0にする。攻撃が命中すれば被弾扱いだが、実際のHP減少を条件とする効果は発生しない。',
    まもり札:'次に1以上のダメージを受ける攻撃1Hitを0にして消える。回避や他の無効化では消費しない。毒・出血は対象外。重複不可。',
    自力移動:'自分のMOVを使い、移動可能なマスへ進むこと。ほかの駒に動かされた場合は含まない。',
    強制移動:'他の駒の効果で位置が変わること。自力移動に数えず、足止め中も受ける。',
    位置交換:'指定した2体が経路を無視して互いのマスに移る。足止め中は自分から交換できないが、交換の対象にはなれる。',
    毒:'対象側のターン終了時、現在の最大HP×毒の数×1%のダメージ。端数切り捨て・最低1。上限も自然失効もなく、解除や陣営変更で消える。',
    出血:'対象側のターン終了時、毒の後に有効な出血の合計だけ固定ダメージを1回受ける。上限なし。各付与分は7回で消え、追加しても古い分は延長しない。',
    魅了:'通常攻撃時、1つにつき10%で敵の代わりに自分を攻撃。二刀は2Hit、支援なし。最大10。付与ターンを除く対象側10ターンで消え、再付与で期限更新。',
    挑発:'攻撃先を挑発した駒に制限する。複数なら残HPの多い順、同値はID順。攻撃先固定が優先される。移動・待機は可能。',
    攻撃先固定:'ターン開始時に決まった相手だけを通常攻撃・攻撃必殺・支援の対象にできる。射程外でも別の敵は狙えない。移動・待機・非攻撃技・反撃・見切は自由。',
    足止め:'自力移動と自発的な位置交換ができない。射程内への攻撃、ほかの技、支援、外からの強制移動は可能。',
    時間停止:'行動・支援・反撃・見切ができない。効果中も攻撃の対象になる。',
    煙幕:'支援封じを与える効果。対象側3ターン、味方への支援に参加できない。',
    支援封じ:'味方に続いて支援攻撃を行えない。自分の通常攻撃や必殺は使え、ほかの味方から支援を受けることもできる。',
    封印:'効果中は必殺を発動できない。通常攻撃や支援は可能。',
    威嚇:'効果中は割合強化後のATKを半減し、端数を切り捨てる。',
    目くらまし:'通常攻撃・支援のRNGを1に固定する。支援の射程延長は無効。必殺の射程は変わらない。',
    鎌傷:'次にHPが満タンでないときに受ける回復量を半減し、1回で消える。重複せず、付与者から離れても残る。',
    明鏡:'1つにつき回避率＋10%、最大10。明鏡で回避すると半数を消費（端数切り上げ）。見切にはさらに1つ必要。',
    魔力蓄積:'自軍ターン開始ごとにATK＋30%を加算。上限なし。支援を含む攻撃の終了時に、回避・無効でも全解除。',
    注目:'攻撃の受け手になると回避や0ダメージでも1Hitごとに＋1。1つにつきATK＋10%、最大10。毒・自傷では増えない。',
    治癒:'隣接する味方が攻撃を受けて生存すると、次のHitの前に治癒を持つ駒のATK100%分を回復。回避時は発生しない。',
    吸血:'攻撃で自身のHPを回復する。始祖は敵を直接撃破すると、撃破直前の敵の出血数×自身の最大HPの1%を回復。味方撃破や後の出血死は対象外。',
    母神の加護:'敵軍3ターン、発動時の味方全員の反撃ダメージを2倍にする。通常の反撃を持たない味方にも反撃率50%を付与。見切は倍増しない。',
    帝王の号令:'自身以外の盤上の味方全員に戦闘中ATK＋10%を加算。最大3回で＋30%。',
    全力応援:'次の通常攻撃のダメージ＋100%。支援・必殺には使わず、重複しない。',
    追い風:'次の自軍3ターン、対象のMOV＋1。攻撃の射程は変わらない。',
    必殺ゲージ奪取2:'命中時、被弾によるゲージ加算の後で、相手の残量と自身の空きの範囲で最大2を奪い、同じ数を自身に加える。HP減少は不要。',
    必殺ゲージ消去:'対象のHPを実際に減らしたとき、被弾によるゲージ加算後に対象の必殺ゲージを0にする。自身には加算しない。',
    隣接:'上下左右の1マス。斜めは含まない。',
    横3マス:'縦画面で指定マスとその左右1マスずつ。盤外は除く。',
    十字5マス:'指定マスとその上下左右1マスずつ。斜め・盤外は除く。',
    正方形9マス:'指定マスと周囲8マス。斜めも含み、盤外は除く。',
    ひし形13マス:'指定マスを中心に上下左右へ合計2歩以内の全マス。中心を含み、盤外は除く。',
    初期最大HP:'戦闘開始時の育成・覚醒を反映した最大HP。戦闘中に増減した現在の最大HPとは区別する。',
    自軍ターン:'説明の基準となる駒が所属する陣営のターン。敵の駒から見れば敵側のターンを指す。',
    敵軍ターン:'説明の基準となる駒と反対の陣営のターン。その駒自身が行動した回数とは別に数える。',
    '1Hit':'攻撃の一撃分。多段攻撃では1Hitごとに命中や回避を判定する。命中しても実際にHPが減るとは限らない。',
    '1連携':'起点の攻撃から味方の支援がすべて終わるまでのひとまとまり。多段の支援も同じ連携に含む。'
  });
  const words=Object.keys(terms);
  const pattern=new RegExp('《[^》]+》|'+[...words].sort((a,b)=>b.length-a.length).join('|'),'g');
  const token=(word,label=word)=>`<button type="button" class="word105" data-term="${esc(word)}">${esc(label)}</button>`;
  function link(text){
    return esc(text).replace(pattern,s=>s.startsWith('《')?token(s.slice(1,-1),s):token(s));
  }
  const reference=(id,side)=>side==='skill'?SKILLS[id]:Sekasoko.PASSIVES[id];
  function live(piece){return piece&&state?.units.includes(piece)&&piece.hp>0?piece:null;}
  function attrs(s,piece){
    return `data-ref105="${s.kind==='ultimate'||SKILLS[s.id]?.name===s.name?'skill':'passive'}" data-id105="${esc(s.id)}"`+
      (live(piece)?` data-unit105="${esc(piece.id)}"`:'');
  }
  function values(s,piece,brief){
    if(!live(piece))return '';
    const current=Engine.abilityValues(state,piece,s.id);
    if(!current)return '';
    let html=current.value?`<span class="value105">現在　${esc(current.value)}</span>`:'';
    if(!brief&&current.targets.length){
      html+=`<label class="target105">現在の対象別の値（確認用）<select data-measure105><option value="">対象を選択</option>`+
        current.targets.map(t=>`<option value="${esc(t.value)}">${esc(t.name)} #${esc(t.id)}（${t.x+1}, ${t.y+1}）</option>`).join('')+
        '</select><output aria-live="polite"></output></label>';
    }
    return html;
  }
  function detail(s,piece){
    if(!s)return '';
    return `<span class="copy105" ${attrs(s,piece)}>${link(s.description)}${values(s,piece,false)}</span>`;
  }
  function brief(kind,s,piece){
    return `<div ${attrs(s,piece)}><button type="button" class="word105" data-ability105><b>${kind}　${esc(s.name)}</b></button> ${link(s.summary||s.description)}${values(s,piece,true)}</div>`;
  }
  function role(value,id){
    const p=Engine.passivesFor(value).find(q=>q.id===id);
    return p?`<span ${attrs(p,value)}>${link('《'+p.name+'》')}${detail(p,value)}</span>`:'';
  }
  const glossaryButton='<button type="button" data-glossary>用語一覧</button>';
  let dialog;
  function openGuide(title,html){
    if(!dialog){
      dialog=document.createElement('dialog');
      dialog.className='guide105';
      document.body.append(dialog);
      dialog.addEventListener('cancel',event=>{event.preventDefault();back();});
    }
    const previous=dialog.lastElementChild;
    if(previous)previous.hidden=true;
    const panel=document.createElement('section');
    panel.innerHTML=`<header>${previous?'<button type="button" data-back105>戻る</button>':''}<h2>${esc(title)}</h2><button type="button" data-close105>閉じる</button></header><div class="guide-scroll105" tabindex="0">${html}</div>`;
    dialog.append(panel);
    dialog.setAttribute('aria-label',title);
    if(!dialog.open)dialog.showModal();
    panel.querySelector('button').focus({preventScroll:true});
  }
  function close(){
    dialog.close();dialog.remove();dialog=null;
  }
  function back(){
    if(dialog.childElementCount===1)return close();
    dialog.lastElementChild.remove();
    const panel=dialog.lastElementChild;
    panel.hidden=false;
    dialog.setAttribute('aria-label',panel.querySelector('h2').textContent);
    panel.querySelector('button').focus({preventScroll:true});
  }
  function glossary(){
    const groups=[['戦闘・攻撃',0,10],['防御・移動',10,20],['弱体',20,33],['強化・特殊',33,44],['範囲・共通',44,54]];
    openGuide('用語一覧 · '+words.length,groups.map(([name,a,b])=>`<h3>${name}</h3><div class="words105">${words.slice(a,b).map(w=>token(w)).join('')}</div>`).join(''));
  }
  function explain(button){
    const context=button.closest('[data-ref105]')?.dataset;
    const entry=context&&reference(context.id105,context.ref105),unit=context?.unit105?statusUnit(context.unit105):null;
    if(button.hasAttribute('data-ability105'))return openGuide(entry.name,detail(entry,unit)+glossaryButton);
    const word=button.dataset.term;
    // Look up active named effects only. Dictionary entries never assign abilities.
    const named=!terms[word]&&[...Object.values(SKILLS),...Object.values(Sekasoko.PASSIVES)].find(s=>s.name===word&&s.summary&&
      (SKILLS[s.id]===s||Object.keys(MASTER).some(t=>Engine.passivesFor(t).includes(s))));
    let html=`<p class="copy105">${esc(terms[word]||named?.description||entry?.description||word)}</p>`;
    if(entry&&entry!==named&&(terms[word]||named))html+=`<h3>${esc(entry.name)}の場合</h3><p class="copy105">${esc(entry.description)}${values(entry,unit,true)}</p>`;
    if(!dialog)html+=glossaryButton;
    openGuide(word,html);
  }
  // Only the inspector and detail modal get buttons. Board badges stay passive.
  const sideLabel=side=>side==='player'?'味方側':'敵側';
  const statusUnit=id=>state.units.find(p=>String(p.id)===String(id)&&p.hp>0);
  const sentEffect=(e,u)=>e.role==='source'&&e.targetId!=null&&e.targetId!==u.id;
  const effectKey=e=>e.kind||e.id;
  function statusEntries(u){
    const list=Engine.statusEffects(state,u.id).filter(e=>e.id!=='water088');
    if(Engine.passivesFor(u).some(p=>['meikyoShisui','mirror096'].includes(p.id))){
      const stacks=Engine.buffStacks(u);
      list.unshift({kind:'mirror',name:'明鏡 '+stacks+'/10',stacks,detail:'回避率 '+Math.round(Engine.evasionChance(u,state)*100)+'%'});
    }
    // The call is stored on the caster but applies to every eligible supporter.
    const call=state.tacticalEffects?.find(e=>e.kind==='champagneCall'&&e.sourceSide===u.side&&e.sourceId!==u.id);
    if(call){
      const current=Engine.statusEffects(state,call.sourceId).find(e=>e.kind==='champagneCall');
      if(current)list.push({...current,role:'target'});
    }
    return list;
  }
  function statusTitle(u){
    return Engine.statusEffects(state,u.id).map(e=>e.name+(sentEffect(e,u)?'（付与元）':'')).join(' ／ ');
  }
  function status(u){
    if(!u||u.hp<=0||!state.units.includes(u))return '';
    const attr=`type="button" data-status="${esc(String(u.id))}"`;
    return `<div class="buff-status"><button ${attr}>状態</button>`+statusEntries(u).map((e,i)=>{
      const name=esc(effectName(e,u));
      return `<button ${attr} data-effect="${i}" aria-label="${name}" title="${name}">${Icon.effect(e,14)}${e.stacks??e.remaining??''}</button>`;
    }).join('')+'</div>';
  }
  function effectGroup(e,u){
    if(sentEffect(e,u))return '特殊';
    const k=effectKey(e);
    if(e.id?.startsWith('DEB-')||['attentionLock','scytheWound099','prison096','taunt','borrowDebt087'].includes(k))return '弱体';
    if(['extension','bottleKeep','reaperXIII','chips075','critical075','progenitor','mirror'].includes(k))return '特殊';
    return '強化';
  }
  function effectTime(e,u){
    const k=effectKey(e);
    switch(k){
      case 'protectiveCharm':return '残り1Hit';
      case 'fullCheer':return '次の通常攻撃1回';
      case 'scytheWound099':return '次の回復1回';
      case 'attentionLock':return 'このターン中';
      case 'mana096':return '蓄積'+e.stacks+'回・攻撃後に全解除';
      case 'bottleKeep':return '次の必殺発動まで';
      case 'chips075':return 'ジャックポットで全消費';
      case 'cowKin':return '盤上の同陣営BOV '+u.cowAllies+'体に連動';
      case 'reaperXIII':return '即死判定まで'+sideLabel(u.side)+'のターンあと'+(13-u.reaper103.turns%13)+'回';
      case 'extension':return '次の'+sideLabel(e.expiresSide)+'のターン開始時';
      case 'fateScale':return sideLabel(e.expiresSide)+'の次の1行動終了まで';
      case 'bleed':return Engine.bleedSchedule(u).groups.map(g=>`${g.stacks}個（残り${g.remaining}回）`).join('・');
      case 'charm':return sideLabel(u.side)+'のターン残り'+(u.charm.expiresAt-Math.max(Engine.completedTurns(state,u.side),u.charm.startsAfter||0))+'回';
      case 'taunt':if(e.remaining==null)return '挑発の範囲内';break;
    }
    if(e.remaining==null)return '戦闘中';
    const side=e.expiresSide??u[k]?.expiresSide??(k==='boardControl'?u.boardControlWard?.expiresSide:u.side);
    return sideLabel(side)+'のターン残り'+e.remaining+'回';
  }
  function effectValue(e,u){
    const k=effectKey(e);
    switch(k){
      case 'reaperXIII':return 'ATK・最大HP＋'+u.reaper103.fallen*13+'%';
      case 'charm':return '自傷率 '+e.stacks*10+'%';
      case 'poison':return e.damage!=null?'基本 '+e.damage+'ダメージ':e.detail;
      case 'bleed':return '固定 '+e.stacks+'ダメージ';
      case 'scytheWound099':return '回復量半減';
      case 'prison096':case 'smokescreen':return '支援不可';
      case 'timeStop':return '行動・支援・反撃・見切不可';
      case 'immobilize':return '自力移動不可';
      case 'extension':return '射程3・ATK200%';
      case 'fateScale':return '通常・支援が確定会心';
      case 'maternalBlessing':return '反撃ダメージ2倍';
      case 'protectiveCharm':return 'ダメージ無効';
      case 'fortress':return 'ダメージ軽減 '+SKILLS[SKILL_LOADOUTS[characterKey(u)].ultimate].reduction+'%';
      case 'absoluteGuard':return '味方全員をかばう';
      case 'counterStart':return '射程3・30%でATK300%反撃';
      case 'bloodMirror':return '攻撃者の出血1個につき実HP減少の10%を反射';
      case 'champagneCall':return '支援倍率＋50ポイント';
      case 'luckyStart075':return '抽選率＋25ポイント';
      case 'mistVeil':return '回避率100%';
      case 'taunt':return '攻撃先を制限';
      case 'attentionLock':return characterInfo(find(e.sourceId)).name+'に固定';
      case 'bottleKeep':return '保管 '+e.stacks+'/3';
      case 'progenitor':return '';
      default:return e.detail||'';
    }
  }
  function effectName(e,u){
    let name=({critical075:'会心',smokescreen:'煙幕《支援封じ》',luckyStart075:'ダブルダイス・序盤補正'})[effectKey(e)]||e.name;
    if(sentEffect(e,u))name+=' → '+characterInfo(find(e.targetId)).name;
    return name;
  }
  function effectBody(e,u){
    const k=effectKey(e),target=sentEffect(e,u)?find(e.targetId):u;
    const word=({mirror:'明鏡',scytheWound099:'鎌傷',mana096:'魔力蓄積',attentionLock:'攻撃先固定',
      attention:'注目',imperialOrder:'帝王の号令',poison:'毒',bleed:'出血',charm:'魅了',critical075:'会心'})[k]||e.name;
    const passive=Engine.passivesFor(u).find(p=>p.id===k);
    const description={
      fortress:'自身が受ける攻撃を軽減。他のダメージ軽減と乗算。',
      bloodMirror:'実HPが減り生存した1Hitごとに実攻撃者へ反射。端数切り捨て。反撃より先に発生し、防御・反応不可。',
      mistVeil:'相手のターン中、回避できる攻撃をすべて回避。明鏡は消費しない。',
      extension:'付与者のターン開始時に対象が射程3以内で攻撃できれば1回再攻撃。不発でも終了。',
      boardControl:'相手のターン中だけダメージ無効。',
      itemMight089:'この階でアイテムを使用。補正後のATKを2倍にする。重複不可。',
      itemGiant089:'この階でアイテムを使用。使用時のHPと最大HPを2倍にする。重複不可。',
      divineBlessing:'天啓と悪魔の囁きでATKを1回につき20%加算。鼓舞と合算し、上限なし。',
      progenitor:e.detail||'始祖たる所以で直接倒した相手から吸収した分。戦闘中のみ加算する。',
      royalGrowth:'降臨後、自軍ターン終了ごとにATK＋1。割合補正前に加算し、次の階で解除。',
      critical075:terms.会心+(Engine.passivesFor(u).some(p=>p.id==='loadedHand')?'対象の必殺ゲージが偶数なら確定。':''),
      luckyStart075:'自軍第3ターン終了まで、会心とハイローを各50%で独立2回抽選する。以後は各25%。',
      attentionLock:e.detail,champagneCall:SKILLS.champagneCall.description,fateScale:SKILLS.fateScale.description
    }[k]||terms[word]||passive?.description||e.description;
    const paragraphs=[];
    if(e.sourceId!=null&&e.sourceId!==u.id)paragraphs.push('付与元　'+characterInfo(find(e.sourceId)).name);
    if(description)paragraphs.push(description);
    if(k==='bleed'){
      const {amounts}=Engine.bleedSchedule(u);
      paragraphs.push('追加・解除なしの出血ダメージ（次回から）\n'+amounts.join(' → ')+' → 0');
    }
    const ways=[];
    if(['poison','bleed','charm'].includes(k))ways.push('生命の潮');
    if(['poison','bleed','charm','immobilize'].includes(k))ways.push('時の巻き戻し');
    if(k==='charm')ways.push('相手のお会計');
    const remedy=Engine.itemDebuffs(state,target).some(d=>d.key===k||d.effect?.kind===k);
    if(remedy&&target.side==='player')ways.push('万能薬');
    if(['poison','bleed','charm'].includes(k))ways.push('陣営変更');
    if(ways.length)paragraphs.push('解除　'+ways.join('・'));
    if(!remedy&&['scytheWound099','attentionLock','prison096','extension','borrowDebt087'].includes(k))paragraphs.push('万能薬では解除できません。');
    if(e.sourceId!=null&&e.sourceId!==target.id&&e.role)paragraphs.push('付与元か対象が盤上を離れると終了。');
    return paragraphs.map(s=>`<p>${link(s)}</p>`).join('');
  }
  function effectSummary(e,u){
    return [effectValue(e,u),effectTime(e,u)].filter(Boolean).join(' ／ ');
  }
  function showEffect(id,index){
    const u=statusUnit(id),e=u&&statusEntries(u)[index];
    if(!e)return;
    openGuide(effectName(e,u),`<p>${esc(characterInfo(u).name)} · ${effectGroup(e,u)}</p><strong>${link(effectSummary(e,u))}</strong>`+effectBody(e,u));
  }
  function forecast(u){
    const f=Engine.endStatusPreview(state,u.id);
    if(!f)return '';
    const flags=[f.immune&&'ダメージ無効',f.guts&&'根性発動',f.skippedBleed&&'出血は処理前に終了',f.stopped&&'KING決着で終了'].filter(Boolean);
    return `<section class="forecast105"><h3>${sideLabel(u.side)}のターン終了時予告</h3>
      <p>${link(`毒 ${f.poison} ＋ 出血 ${f.bleed}`)}　計 ${f.total}ダメージ</p>
      <strong class="${f.lethal?'status-danger105':''}">HP ${f.before} → ${f.after}　${f.lethal?'戦闘不能見込み':'生存見込み'}</strong>
      ${flags.length?`<p>${link(flags.join('・'))}</p>`:''}
      <p><small>今の状態のまま次の終了処理を迎えた場合。HPや状態が変わると予告も変わります。</small></p></section>`;
  }
  function showStatus(id){
    const u=statusUnit(id);
    if(!u)return;
    const list=statusEntries(u);
    const groups=['強化','弱体','特殊'].map(group=>{
      const rows=list.map((e,i)=>effectGroup(e,u)===group?
        `<button type="button" data-status="${esc(String(u.id))}" data-effect="${i}" class="status-row105">${Icon.effect(e,16)}<strong>${esc(effectName(e,u))}</strong><span>${esc(effectSummary(e,u))}</span></button>`:'').join('');
      return `<h3>${group}</h3>${rows||'<small>なし</small>'}`;
    }).join('');
    openGuide(characterInfo(u).name+'の状態',forecast(u)+groups+'<p><button type="button" data-glossary>用語一覧</button></p>');
  }
  document.addEventListener('change',event=>{
    const select=event.target.closest('[data-measure105]');
    if(select)select.nextElementSibling.textContent=select.value;
  });
  document.addEventListener('click',event=>{
    const b=event.target.closest('[data-term],[data-ability105],[data-status],[data-glossary],[data-back105],[data-close105]');
    if(!b){if(dialog||event.target.closest('[data-measure105]'))event.stopImmediatePropagation();return;}
    event.preventDefault();event.stopImmediatePropagation();
    if(b.hasAttribute('data-back105'))return back();
    if(b.hasAttribute('data-close105'))return close();
    if(b.hasAttribute('data-glossary'))return glossary();
    if(b.hasAttribute('data-status')){
      if(busy||state.phase!=='player')return;
      const {status,effect}=b.dataset;
      return effect==null?showStatus(status):showEffect(status,Number(effect));
    }
    explain(b);
  },true);
  document.addEventListener('keydown',event=>{
    if(!dialog)return;
    event.stopImmediatePropagation();
    if(event.key==='Escape'){event.preventDefault();back();}
  },true);
  return {detail,brief,role,link,status,statusTitle,glossaryButton};
})();
