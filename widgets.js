/* 互動圖：W.名稱(容器, 資料) */
{
const $=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ac;const audio=()=>{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
/* 按鈕列：選一個就呼叫 fn */
const picker=(box,items,label,fn,first=0)=>{items.forEach((it,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=label(it);b.onclick=()=>{[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));fn(it,true)};b.setAttribute('aria-pressed',i===first);box.append(b)});fn(items[first],false)};

/* ---- 側臉與口腔 ---- */
const N=[[152,246],[174,228],[205,216],[236,212],[264,222],[287,255],[290,310]];
const S={
 rest:{t:N,l:0,v:1},
 p:{ch:'ㄅ',s:'p',t:N,l:2,v:1,d:'雙唇完全閉住再放開。清音，不送氣。'},
 m:{ch:'ㄇ',s:'m',t:N,l:2,v:0,d:'雙唇閉住，軟顎下降，氣流改走鼻腔。濁音。'},
 f:{ch:'ㄈ',s:'f',t:N,l:3,v:1,d:'下唇靠近上齒，氣流從縫隙摩擦出來。清唇齒擦音。'},
 t:{ch:'ㄉ',s:'t',t:[[152,208],[172,203],[204,206],[236,210],[264,222],[287,255],[290,310]],l:0,v:1,d:'舌尖頂住上齒後方的齒齦，堵住氣流再放開。'},
 n:{ch:'ㄋ',s:'n',t:[[152,208],[172,203],[204,206],[236,210],[264,222],[287,255],[290,310]],l:0,v:0,d:'舌頭位置和 t 相近，但軟顎下降，氣流走鼻腔。'},
 s:{ch:'ㄙ',s:'s',t:[[151,215],[172,210],[204,210],[236,212],[264,222],[287,255],[290,310]],l:0,v:1,d:'舌尖靠近齒齦，留一條窄縫，產生高頻摩擦。'},
 sh:{ch:'ㄕ',s:'ʂ',t:[[177,193],[188,206],[208,217],[236,214],[264,220],[287,255],[290,310]],l:0,v:1,d:'舌尖抬向齒齦後方，留窄縫。傳統稱「捲舌音」，實際上舌尖多半只是上抬。'},
 x:{ch:'ㄒ',s:'ɕ',t:[[148,236],[166,204],[192,184],[230,180],[262,204],[284,250],[286,310]],l:0,v:1,d:'舌面前部靠近齒齦與硬顎之間，舌尖放低。'},
 k:{ch:'ㄍ',s:'k',t:[[162,250],[182,232],[208,205],[240,176],[272,176],[293,225],[292,310]],l:0,v:1,d:'舌根前方的舌面後部頂住軟顎，堵住再放開。'},
 i:{ch:'ㄧ',s:'i',t:[[150,242],[170,210],[200,186],[232,183],[262,206],[280,250],[284,310]],l:0,v:1,d:'高、前、不圓唇元音。舌頭在前方抬高。'},
 a:{ch:'ㄚ',s:'a',t:[[152,264],[175,256],[205,250],[236,246],[268,248],[297,272],[300,315]],l:4,v:1,d:'低元音。舌頭放低，嘴巴張大。'},
 u:{ch:'ㄨ',s:'u',t:[[166,254],[186,240],[211,216],[240,190],[270,190],[292,230],[290,310]],l:1,v:1,d:'高、後、圓唇元音。舌頭後部抬高，雙唇前伸收圓。'}};
/* 下唇、上唇位移 [上x,上y,下x,下y] */
const LIP=[[0,0,0,0],[-9,3,-9,-7],[0,5,0,-13],[0,0,9,-13],[0,-2,3,11]];
const face=(cls='',lab='')=>`<svg class="${cls}" viewBox="66 0 380 470" role="img" aria-label="${lab}">
<path fill="var(--flesh)" d="M300 8C190 0 130 44 122 108C120 130 110 146 96 166C86 180 74 190 80 199C86 207 100 203 108 207L104 222L112 240L108 262C116 272 108 282 112 294C116 314 138 324 164 328C200 334 220 346 222 380L214 472L402 472C396 410 442 330 442 200C442 80 390 14 300 8Z"/>
<path fill="none" stroke="var(--cav)" stroke-width="6" stroke-linecap="round" d="M134 98Q146 110 164 101M128 72Q146 58 168 68"/>
<path fill="var(--cav)" d="M98 194C112 160 140 124 190 120C250 114 324 122 332 172L334 350L322 472L292 472L286 356C240 336 170 316 146 292L128 262L96 246L92 222L112 208Z"/>
<path fill="var(--flesh)" d="M104 200C126 188 140 168 176 156C210 146 240 142 264 146L266 170C240 162 210 164 186 176C166 186 158 202 146 207L104 214Z"/>
<path class="vel" fill="var(--flesh)"/>
<path fill="#fff" d="M126 206L145 206L139 229Q134 233 131 228Z"/>
<g class="jaw"><path fill="#fff" d="M133 270L150 270L143 245Q138 241 135 247Z"/></g>
<path class="ton" fill="var(--tongue)"/>
<path class="lu" fill="var(--tongue)" d="M106 206C92 210 90 226 102 229C114 231 122 222 121 208Z"/>
<path class="ll" fill="var(--tongue)" d="M106 264C92 262 90 246 102 243C115 241 124 250 121 264Z"/>
<path class="cord" fill="none" stroke="var(--tongue)" stroke-width="7" stroke-linecap="round" d="M294 398L320 398"/></svg>`;
const curve=p=>{let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c}`}return d};
const flat=o=>[...o.t.flat(),...LIP[o.l],o.v];
const pose=(svg,f)=>{const p=[];for(let i=0;i<7;i++)p.push([f[i*2],f[i*2+1]]);const[ux,uy,lx,ly,v]=f.slice(14),q=s=>svg.querySelector(s);
 const jaw=Math.max(0,ly);
 q('.ton').setAttribute('d',curve(p)+`L288 358C240 338 185 318 158 ${290+jaw}Q140 ${264+jaw} ${p[0][0]} ${p[0][1]}Z`);
 q('.lu').setAttribute('transform',`translate(${ux} ${uy})`);q('.ll').setAttribute('transform',`translate(${lx} ${ly})`);q('.jaw').setAttribute('transform',`translate(0 ${jaw})`);
 const L=(a,b)=>a+(b-a)*v,tx=L(292,322),ty=L(222,196);
 q('.vel').setAttribute('d',`M260 146C${L(284,294)} ${L(150,146)} ${L(300,330)} ${L(180,152)} ${tx+6} ${ty}Q${tx} ${ty+9} ${tx-7} ${ty}C${L(284,310)} ${L(194,178)} ${L(276,290)} ${L(178,170)} 262 171Z`)};
const move=(svg,key)=>{const to=flat(S[key]),from=svg._f||to,t0=performance.now();svg._id=(svg._id||0)+1;const id=svg._id;if(still||!svg._f){pose(svg,svg._f=to);return}
 const step=n=>{if(svg._id!==id)return;const k=Math.min(1,(n-t0)/320),e=1-(1-k)**3;pose(svg,svg._f=from.map((a,i)=>a+(to[i]-a)*e));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};

/* ---- 句法樹 ---- */
const TREES=[
 {n:'狗咬了獵人',d:'「咬死了獵人」修飾「狗」。整組是名詞短語：那隻咬死獵人的狗。',t:['NP',['關係子句',['V','咬死了'],['NP','獵人']],['的','的'],['N','狗']]},
 {n:'狗被咬死',d:'「獵人的狗」是賓語。整組是動詞短語：把獵人養的狗咬死了。',t:['VP',['V','咬死了'],['NP',['NP','獵人'],['的','的'],['N','狗']]]}];
const drawTree=(svg,t)=>{let x=0,s='';const W=420/4,go=(n,d)=>{const y=34+d*66;if(typeof n[1]==='string'){const X=W*(x+++.5);s+=`<path d="M${X} ${y+8}V206" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 5"/><text x="${X}" y="${y}" text-anchor="middle" font-size="16">${n[0]}</text><text x="${X}" y="232" text-anchor="middle" font-size="24" font-weight="700" style="fill:var(--red)">${n[1]}</text>`;return X}
 const k=n.slice(1).map(c=>go(c,d+1)),X=k.reduce((a,b)=>a+b)/k.length;s+=k.map(a=>`<path d="M${X} ${y+8}L${a} ${y+48}" stroke="var(--ink)" stroke-width="2"/>`).join('')+`<text x="${X}" y="${y}" text-anchor="middle" font-size="18" font-weight="700">${n[0]}</text>`;return X};go(t,0);svg.innerHTML=s};

const MORPH=[
 ['葡萄',['葡萄|一個語素'],'兩個字，一個語素。拆開就沒有意思，這叫聯綿詞。'],
 ['火車站',['火|燃燒','車|車輛','站|停靠處'],'三個語素。先組成「火車」，再和「站」複合。'],
 ['老師們',['老|詞綴','師|老師','們|複數'],'三個語素。「老」在這裡沒有年紀大的意思，「們」表示一群人。'],
 ['unhappiness',['un-|否定','happy|快樂','-ness|變成名詞'],'三個語素。先有 unhappy，再加 -ness，順序不能亂。'],
 ['evlerimizde',['ev|房子','-ler|複數','-imiz|我們的','-de|在'],'土耳其語，意思是「在我們的房子裡」。四個語素像積木一樣接起來。']];

/* 平均共振峰：成年男性美式英語，Peterson & Barney 1952 */
const VOW=[['i',270,2290],['ɛ',530,1840],['æ',660,1720],['ɑ',730,1090],['ɔ',570,840],['u',300,870]];
const vowel=(f1,f2)=>{const a=audio(),t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(135,t);o.frequency.linearRampToValueAtTime(112,t+.6);
 [[f1,1,8],[f2,.55,12],[2700,.2,14]].forEach(([f,v,q])=>{const b=a.createBiquadFilter(),h=a.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;h.gain.value=v;o.connect(b).connect(h).connect(g)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.8,t+.04);g.gain.setValueAtTime(.8,t+.45);g.gain.linearRampToValueAtTime(0,t+.62);g.connect(a.destination);o.start(t);o.stop(t+.65)};
const TONES=[['媽','mā',[5,5],'第一聲 55，高而平'],['麻','má',[3,5],'第二聲 35，往上升'],['馬','mǎ',[2,1,4],'第三聲 214，先降後升'],['罵','mà',[5,1],'第四聲 51，快速下降']];
const tone=p=>{const a=audio(),t=a.currentTime,o=a.createOscillator(),b=a.createBiquadFilter(),g=a.createGain(),D=p.length>2?.6:.42;o.type='sawtooth';b.type='lowpass';b.frequency.value=900;p.forEach((v,i)=>{const f=95*2**((v-1)/4),T=t+D*i/(p.length-1);i?o.frequency.linearRampToValueAtTime(f,T):o.frequency.setValueAtTime(f,T)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.03);g.gain.setValueAtTime(.3,t+D-.05);g.gain.linearRampToValueAtTime(0,t+D+.04);o.connect(b).connect(g).connect(a.destination);o.start(t);o.stop(t+D+.06)};

const AREAS=[
 ['布洛卡區','左額葉下方後部（BA 44、45）。參與說話的規劃、句法處理與工作記憶。傷到這一帶，說話常變得費力。'],
 ['韋尼克區','左顳葉上方後部。參與語音和詞義的理解。範圍在不同書中畫得不一樣。'],
 ['弓狀束','連接顳葉、頂葉與額葉的神經纖維，像一座橋。傳統上認為它受損會造成複述困難。'],
 ['初級聽覺皮質','位在顳葉上方。接收來自耳朵的聲音訊號，兩側大腦都有。'],
 ['運動皮質','位在額葉後緣。控制嘴唇、舌頭和喉部的動作。']];

window.FACE=face;window.POSE=move;
window.W={
 tract(el){el.innerHTML=`<div class="tract">${face('','口腔側面圖，臉朝左')}<div><div class="btns"></div><p class="say" aria-live="polite"></p></div></div>`;const svg=el.querySelector('svg'),say=el.querySelector('.say');
  picker(el.querySelector('.btns'),Object.keys(S).filter(k=>k!=='rest'),k=>`${S[k].ch} <i class="ipa">${S[k].s}</i>`,k=>{move(svg,k);say.innerHTML=`<i class="ipa big">[${S[k].s}]</i>${S[k].d}`},1);
  el.append($('<p style="margin-bottom:0;font-size:15px">紅色是舌頭和嘴唇，白色是牙齒。圖為教學示意，實際舌位因人而異。</p>'))},
 vowels(el){const X=f=>50+(2500-f)/1900*390,Y=f=>40+(f-200)/650*230;
  el.innerHTML=`<h3>元音圖：左邊是舌位前，上面是舌位高</h3><svg class="plot" viewBox="0 0 460 310" role="img" aria-label="F1 與 F2 元音圖"><rect x="50" y="40" width="390" height="230" fill="var(--bg)"/><path d="M${VOW.map(v=>X(v[2])+' '+Y(v[1])).join('L')}Z" fill="var(--pink)"/>${VOW.map(v=>`<circle cx="${X(v[2])}" cy="${Y(v[1])}" r="5" fill="var(--plum)"/><text x="${X(v[2])+(v[2]>1500?-14:14)}" y="${Y(v[1])+7}" text-anchor="middle" font-size="24" style="font-family:Gentium Plus,serif">${v[0]}</text>`).join('')}<circle class="dot" r="10" fill="var(--tongue)" cx="-50" cy="0"/><text x="245" y="26" text-anchor="middle" font-size="15">← F2 高（前）　　　F2 低（後）→</text><text x="24" y="155" text-anchor="middle" font-size="15" transform="rotate(-90 24 155)">← F1 高（低舌位）</text><text x="50" y="296" font-size="14">點一下聽聲音</text></svg><div class="btns" style="margin-top:10px"></div><p class="say" style="min-height:0" aria-live="polite">選一個元音，或直接點圖。</p>`;
  const svg=el.querySelector('svg'),go=(f1,f2)=>{const d=svg.querySelector('.dot');d.setAttribute('cx',X(f2));d.setAttribute('cy',Y(f1));el.querySelector('.say').textContent=`F1 約 ${Math.round(f1)} Hz，F2 約 ${Math.round(f2)} Hz`;vowel(f1,f2)};
  svg.onclick=e=>{const r=svg.getBoundingClientRect(),k=460/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k;if(x<50||x>440||y<40||y>270)return;const f2=2500-(x-50)/390*1900,f1=200+(y-40)/230*650;go(f1,Math.max(f2,f1+150))};
  VOW.forEach(v=>{const b=$(`<button type="button"><i class="ipa">${v[0]}</i></button>`);b.onclick=()=>go(v[1],v[2]);el.querySelector('.btns').append(b)});
  el.append($('<p style="margin-bottom:0;font-size:15px">標示點為美式英語成年男性平均值（Peterson & Barney, 1952）。</p>'))},
 tones(el){el.innerHTML='<h3>四個聲調，按了會播放音高</h3><svg class="plot" viewBox="0 0 420 210" role="img" aria-label="聲調音高曲線"></svg><div class="btns"></div><p class="say" style="min-height:0" aria-live="polite"></p>';const svg=el.querySelector('svg'),y=v=>190-(v-1)*42;
  picker(el.querySelector('.btns'),TONES,t=>`${t[0]} ${t[1]}`,(t,play)=>{const p=t[2],xs=p.length>2?[80,190,390]:[80,390];svg.innerHTML=[1,2,3,4,5].map(v=>`<path d="M50 ${y(v)}H410" stroke="var(--line)" stroke-width="1.5"/><text x="28" y="${y(v)+6}" text-anchor="middle" font-size="16">${v}</text>`).join('')+`<path d="M${p.map((v,i)=>xs[i]+' '+y(v)).join('L')}" fill="none" stroke="var(--red)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;el.querySelector('.say').textContent=t[3];if(play)tone(p)})},
 morph(el){el.innerHTML='<div class="btns"></div><div class="pieces"></div><p class="say"></p>';picker(el.querySelector('.btns'),MORPH,m=>m[0],m=>{el.querySelector('.pieces').innerHTML=m[1].map(p=>{const[a,b]=p.split('|');return`<span>${a}<small>${b}</small></span>`}).join('');el.querySelector('.say').textContent=m[2]})},
 tree(el){el.innerHTML='<div class="btns"></div><svg class="plot" viewBox="0 0 420 245" style="max-width:560px;margin:16px auto 0" role="img" aria-label="句法樹"></svg><p class="say"></p>';picker(el.querySelector('.btns'),TREES,t=>t.n,t=>{drawTree(el.querySelector('svg'),t.t);el.querySelector('.say').textContent=t.d})},
 brain(el){el.innerHTML=`<svg class="plot" viewBox="0 0 460 330" style="max-width:520px;margin:auto" role="img" aria-label="左腦側面示意圖"><path fill="var(--pink)" d="M52 176C36 120 78 58 150 42C220 20 320 26 374 72C426 104 436 168 408 206C396 226 372 232 346 230C318 262 250 270 190 262C150 262 120 244 118 218C86 218 60 204 52 176Z"/><path fill="var(--plum)" opacity=".85" d="M334 238C370 232 410 226 404 256C396 286 340 288 326 262Z"/><path fill="var(--plum)" opacity=".5" d="M286 266L322 262L318 322L296 322Z"/><path d="M118 216C170 206 220 184 292 160M236 34C228 74 246 100 226 178" fill="none" stroke="var(--bg)" stroke-width="5" stroke-linecap="round"/>
  <g class="a"><path d="M118 166C130 144 164 146 172 164C174 184 140 196 122 190Z"/><path d="M268 186C290 166 330 166 338 186C334 210 290 218 270 208Z"/><path d="M160 150C200 92 300 92 316 168" style="fill:none;stroke-width:12;stroke-linecap:round"/><path d="M214 202C226 190 252 184 260 190C260 204 232 216 218 214Z"/><path d="M200 48L224 40C218 78 232 104 212 160L190 156C206 110 190 80 200 48Z"/></g></svg><div class="btns" style="margin-top:12px"></div><p class="say" aria-live="polite"></p>`;
  const g=[...el.querySelectorAll('.a path')],bt=el.querySelector('.btns');picker(bt,AREAS,a=>a[0],a=>{const i=AREAS.indexOf(a);g.forEach((p,j)=>{const c=i===j?'var(--tongue)':'light-dark(#d98f92,#7d4a7c)';j===2?p.style.stroke=c:p.style.fill=c});el.querySelector('.say').textContent=a[1]});
  g.forEach((p,i)=>{p.style.cursor='pointer';p.onclick=()=>bt.children[i].click()})},
 tabs(el,d,title){el.innerHTML=`<h3>${title}</h3><div class="btns"></div><p class="say" aria-live="polite"></p>`;picker(el.querySelector('.btns'),d,x=>x.slice(0,x.indexOf('|')),x=>{el.querySelector('.say').innerHTML=window.INL(x.slice(x.indexOf('|')+1));el.querySelector('.say').nextElementSibling?.remove()})},
 bars(el,d,title){el.innerHTML=`<h3>${title}</h3>`+d.map(x=>{const[a,p,t,n]=x.split('|');return`<div class="bar"><div><span>${a}</span><b>${t}</b></div><u class="${n||''}" style="width:${p}%"></u></div>`}).join('')},
 steps(el,d){el.innerHTML='<ul class="steps">'+d.map(x=>{const[a,...b]=x.split('|');return`<li><b>${a}</b><span>${window.INL(b.join('|'))}</span></li>`}).join('')+'</ul>'}
};
}
