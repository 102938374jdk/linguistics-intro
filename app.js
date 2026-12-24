{
const q=(s,r=document)=>r.querySelector(s),root=document.documentElement,view=q('#view'),drawer=q('#drawer'),pull=q('#pull');
const T=Object.fromEntries(TERMS.map(t=>[t.t,t])),C=Object.fromEntries(CH.map(c=>[c.id,c]));
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const INL=window.INL=s=>esc(s).replace(/`([^`]+)`/g,'<i class="ipa">$1</i>').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,a,b)=>`<button type="button" class="tm" aria-expanded="false" data-t="${a}">${b||a}</button>`).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
let done={};try{done=JSON.parse(localStorage.getItem('ling-done'))||{}}catch{}
const save=()=>{try{localStorage.setItem('ling-done',JSON.stringify(done))}catch{}};

/* 課文標記 → HTML */
const parse=src=>{const L=src.trim().split('\n'),out=[],wid=[];let h=0;
 for(let i=0;i<L.length;i++){const l=L[i],take=p=>{const a=[];while(L[i]?.startsWith(p))a.push(L[i++].slice(p.length));i--;return a};
  if(!l)continue;
  if(l.startsWith('## '))out.push(`<h2 id="s${++h}">${INL(l.slice(3))}</h2>`);
  else if(l.startsWith('> '))out.push(`<div class="eg" data-b>${take('> ').map(x=>`<p>${INL(x)}</p>`).join('')}</div>`);
  else if(l.startsWith('- '))out.push(`<ul data-b>${take('- ').map(x=>`<li>${INL(x)}</li>`).join('')}</ul>`);
  else if(l.startsWith('| ')){const r=take('| ').map(x=>x.replace(/ \|$/,'').split(' | '));out.push(`<div class="scroll" data-b><table><thead><tr>${r[0].map(x=>`<th>${INL(x)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(a=>`<tr>${a.map(x=>`<td>${INL(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
  else if(l.startsWith('+ ')){const[a,b]=l.slice(2).split(' :: ');out.push(`<details><summary>${INL(a)}</summary><p data-b>${INL(b)}</p></details>`)}
  else if(l[0]==='@'){const[n,...t]=l.slice(1).split(' ');i++;const d=take('= ');out.push(`<div class="w" data-b data-w="${wid.length}"></div>`);wid.push([n,d,t.join(' ')])}
  else out.push(`<p data-b>${INL(l)}</p>`)}
 return{html:out.join(''),wid}};

/* 左側拉面 */
const wide=matchMedia('(min-width:1100px)');
const setOpen=(o,focus)=>{root.classList.toggle('open',o);drawer.inert=!o;pull.setAttribute('aria-expanded',o);q('span',pull).textContent=o?'收起':'目錄';if(o&&focus)q('a',drawer).focus({preventScroll:true})};
let sx=null,moved=false;
pull.onclick=()=>{if(moved){moved=false;return}setOpen(!root.classList.contains('open'),true)};
pull.onpointerdown=e=>{sx=e.clientX;moved=false;pull.setPointerCapture(e.pointerId)};
pull.onpointerup=e=>{const d=e.clientX-sx;if(Math.abs(d)>24){moved=true;setOpen(d>0);setTimeout(()=>moved=false,50)}};
q('#shade').onclick=()=>setOpen(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('open')){setOpen(false);pull.focus()}});
const GROUP=[['基礎',0,1],['語言的內部',1,7],['語言與人、社會、機器',7,12]];
const drawMenu=id=>{const link=c=>`<a href="#${c.id}" ${c.id===id?'aria-current="page"':''}>${c.name}${done[c.id]?'<small>已完成</small>':''}</a>`+(c.id===id?`<div class="sub">${[...view.querySelectorAll('h2[id]')].map(h=>`<button type="button" data-s="${h.id}">${h.textContent}</button>`).join('')}</div>`:'');
 drawer.innerHTML=`<a class="top" href="#home" ${id==='home'?'aria-current="page"':''}>語言學入門</a>`+GROUP.map(([n,a,b])=>`<h2>${n}</h2>`+CH.slice(a,b).map(link).join('')).join('')+`<h2>工具</h2>`+[['glossary','名詞解釋'],['reading','參考書目']].map(([a,b])=>`<a href="#${a}" ${a===id?'aria-current="page"':''}>${b}</a>`).join('')};
drawer.onclick=e=>{const s=e.target.closest('[data-s]');if(s)q('#'+s.dataset.s).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});if((s||e.target.closest('a'))&&!(wide.matches&&root.classList.contains('reading')))setOpen(false)};

/* 主畫面 */
const wave=`<svg viewBox="0 0 400 38" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="${Array.from({length:100},(_,i)=>{const e=[8,28,48,68,88].reduce((m,c,k)=>Math.max(m,[.7,.9,1,.45,.6][k]*Math.exp(-(((i-c)/6)**2))),.04),h=e*17*(.55+.45*Math.abs(Math.sin(i*2.3)));return`M${i*4} ${19-h}h2.4v${h*2}h-2.4z`}).join('')}"/></svg>`;
const BANDS=[['phonetics','語音',wave,'聲波：空氣怎麼振動'],['phonology','音韻','<i class="ipa">ni˨˩ ʈʂʰɻ̩˥ pɑʊ˨˩ lə ma</i>','哪些聲音能分辨意思'],['morphology','構詞','你・吃・飽・了・嗎','五個最小的意義單位'],['syntax','句法','[ 你 [ 吃飽 了 ] ] 嗎','字和字怎麼分組'],['semantics','語意','你已經到了「飽」的狀態？','字面上問的事'],['pragmatics','語用','「嗨，最近好嗎？」','其實是在打招呼']];
const COL=['light-dark(#35123f,#ffb5a9)','light-dark(#5b1b62,#ff9f9a)','light-dark(#852366,#f98791)','light-dark(#ac2459,#e2344f)','light-dark(#cb2744,#a92450)','#ffe06b'],FG=['light-dark(#fff,#2b1032)','light-dark(#fff,#2b1032)','light-dark(#fff,#2b1032)','#fff','#fff','#2b1032'];
const fan=()=>{const f=q('#fan');if(!f||!f.clientWidth)return;const o=f.getBoundingClientRect(),h=q('.home .head').getBoundingClientRect(),k=h.width/380,mx=h.right-(92-66)*k-o.left+4,my=h.top+236*(h.height/470)-o.top;
 f.innerHTML=[...document.querySelectorAll('.bands a')].map((a,i)=>{const r=a.getBoundingClientRect(),x=r.left-o.left+1,t=r.top-o.top,b=r.bottom-o.top,m=(mx+x)/2,y=my+(i-3)*2.4;return`<path style="fill:${COL[i]}" d="M${mx} ${y}C${m} ${y} ${m} ${t} ${x} ${t}V${b}C${m} ${b} ${m} ${y+2.4} ${mx} ${y+2.4}Z"/>`}).join('')};
const fanRO=new ResizeObserver(fan);
const home=()=>{const n=CH.find(c=>!done[c.id])||CH[0],some=Object.keys(done).length;
 view.innerHTML=`<section class="home"><div class="intro"><h1>語言學入門</h1><p>每天都在說話，現在來看看語言是怎麼運作的。</p><a class="main-btn" href="#${n.id}">${some?'繼續：'+n.name:'從第一課開始'}</a></div>${FACE('head','正在說話的側臉剖面圖')}<svg id="fan" aria-hidden="true"></svg><div class="bands"><h2>一句「你吃飽了嗎」，有六層</h2>${BANDS.map((b,i)=>`<a href="#${b[0]}" style="--c:${COL[i]};--f:${FG[i]}"><b>${b[1]}</b><span>${b[2]}</span><small>${b[3]}</small></a>`).join('')}</div></section>`;
 POSE(q('.head'),'a');fanRO.disconnect();fanRO.observe(q('.home'));document.fonts?.ready.then(fan)};

/* 課程頁 */
const chapter=c=>{const i=CH.indexOf(c),p=parse(c.body),nx=CH[i+1],ts=TERMS.filter(t=>t.ch===c.id).length;
 view.innerHTML=`<header class="cap"><p>第 ${i+1} 章　<span lang="en">${esc(c.en)}</span></p><h1>${c.name}</h1><p class="q">${c.ask}</p></header><article class="page">${i?'':'<p data-b>底下有虛線的詞可以點開，例如 '+INL('[[語素]]')+'。</p>'}${p.html}<h2 id="quiz">想一想</h2><div class="quiz">${c.q.map((x,k)=>`<fieldset data-k="${k}"><legend>${x[0]}</legend><div class="btns">${x[1].map((o,j)=>`<button type="button" data-j="${j}">${o}</button>`).join('')}</div><p hidden aria-live="polite"></p></fieldset>`).join('')}</div><div class="next">${nx?`<a class="main-btn" href="#${nx.id}">下一章：${nx.name}</a>`:'<a class="main-btn" href="#reading">看參考書目</a>'}<a href="#glossary" data-ch="${c.id}">複習本章 ${ts} 個名詞</a></div></article>`;
 view.querySelectorAll('[data-w]').forEach(el=>{const[n,d,t]=p.wid[el.dataset.w];W[n](el,d,t)});
 let left=c.q.length;
 view.querySelectorAll('.quiz fieldset').forEach(f=>f.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const x=c.q[f.dataset.k],ok=+b.dataset.j===x[2];if(!ok)b.dataset.r='n';f.querySelectorAll('button')[x[2]].dataset.r='y';f.querySelectorAll('button').forEach(z=>z.disabled=true);const m=q('p',f);m.hidden=false;m.textContent=(ok?'答對了。':'再想想看。')+x[3];if(!--left){done[c.id]=1;save();drawMenu(c.id)}})};

/* 名詞表 */
let G={q:'',ch:''};
const glossary=()=>{view.innerHTML=`<header class="cap"><h1>名詞解釋</h1><p class="q">${TERMS.length} 個專有名詞，用白話說明。</p></header><div class="page"><div class="find"><input id="term-search" type="search" placeholder="輸入中文或英文" aria-label="搜尋名詞" autocomplete="off"><select id="term-chapter" aria-label="選擇章節"><option value="">全部章節</option>${CH.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select></div><p id="count" aria-live="polite"></p><dl></dl></div>`;
 const s=q('#term-search'),c=q('#term-chapter');s.value=G.q;c.value=G.ch;
 const draw=()=>{G={q:s.value,ch:c.value};const k=G.q.trim().toLowerCase(),r=TERMS.filter(t=>(!G.ch||t.ch===G.ch)&&(!k||(t.t+t.en+t.d).toLowerCase().includes(k))).sort((a,b)=>k?(b.t+b.en).toLowerCase().includes(k)-(a.t+a.en).toLowerCase().includes(k):0);q('#count').textContent=r.length?`共 ${r.length} 個`:'找不到，換個關鍵字或改選「全部章節」。';q('dl',view).innerHTML=r.map(t=>`<div><dt>${esc(t.t)}<small lang="en">${esc(t.en)}</small></dt><dd><p>${esc(t.d)}</p>${t.eg?`<p>例：${esc(t.eg)}</p>`:''}<a href="#${t.ch}">${C[t.ch].name}</a></dd></div>`).join('')};
 s.oninput=c.onchange=draw;draw()};

const REFS=[['入門教科書',['Fromkin, Rodman & Hyams，<i>An Introduction to Language</i>：各國大學常用的導論。','謝國平，《語言學概論》：臺灣常用的中文教科書。','<i>Language Files</i>（Ohio State University）：短章節，練習題多。']],['延伸閱讀',['史迪芬・平克《語言本能》：從天生論出發的科普書。讀的時候可以對照使用本位的觀點。','Ladefoged & Johnson，<i>A Course in Phonetics</i>：語音學經典課本。','Tomasello，<i>Constructing a Language</i>：使用本位的語言習得理論。']],['免費工具與資料',['<a href="https://www.internationalphoneticassociation.org/">國際語音學會</a>：國際音標表。','<a href="https://www.fon.hum.uva.nl/praat/">Praat</a>：語音分析軟體。','<a href="https://wals.info/">WALS</a>：世界語言結構地圖，本站語序比例的來源。','<a href="https://glottolog.org/">Glottolog</a>：世界語言與語系目錄。']]];
const reading=()=>{view.innerHTML=`<header class="cap"><h1>參考書目</h1><p class="q">想讀得更深，從這裡開始。</p></header><div class="page refs">${REFS.map(([h,l])=>`<h2>${h}</h2><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}<h2>使用說明</h2><p>本站是初學者的學習輔助，內容經過簡化。寫作業或論文時，請引用原始文獻。課文中標為「示意」的數字只用來說明概念。</p></div>`;view.querySelectorAll('.refs a').forEach(a=>a.style.color='var(--red)')};

/* 點名詞 → 在該段下方展開解釋，不遮住文字 */
view.addEventListener('click',e=>{const go=e.target.closest('[data-ch]');if(go)G={q:'',ch:go.dataset.ch};
 const x=e.target.closest('.def button');if(x){const d=x.closest('.def');d._b?.setAttribute('aria-expanded',false);d._b?.focus();d.remove();return}
 const b=e.target.closest('.tm');if(!b)return;const was=b.getAttribute('aria-expanded')==='true';view.querySelectorAll('.def').forEach(d=>{d._b?.setAttribute('aria-expanded',false);d.remove()});if(was)return;
 const t=T[b.dataset.t],d=document.createElement('div');d.className='def';d.setAttribute('role','status');d.innerHTML=`<button type="button" aria-label="關閉">×</button><b>${esc(t.t)}</b><em lang="en">${esc(t.en)}</em><p>${esc(t.d)}${t.eg?'<br>例：'+esc(t.eg):''}</p>`;d._b=b;b.setAttribute('aria-expanded',true);(b.closest('li')||b.closest('[data-b]')).insertAdjacentElement(b.closest('li')?'beforeend':'afterend',d)});

const route=()=>{const id=location.hash.slice(1)||'home',c=C[id];root.classList.toggle('reading',!!c||id==='glossary'||id==='reading');
 c?chapter(c):id==='glossary'?glossary():id==='reading'?reading():home();drawMenu(c||id==='glossary'||id==='reading'?id:'home');if(!root.classList.contains('reading'))setOpen(false);scrollTo(0,0)};
addEventListener('hashchange',()=>{route();view.focus({preventScroll:true})});
const hot=window.claude?.hot,start=d=>{if(d?.G)G=d.G;route()};
hot?.snapshot?.(()=>({G}));hot?.ready?hot.ready(start):start(hot?.data);
}
