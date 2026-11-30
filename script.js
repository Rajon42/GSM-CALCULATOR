(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W={g:1,kg:1000,mg:.001},L={mm:.1,cm:1,m:100,in:2.54};
const DEF=[['1250×1000',104.14],['1125×900',92.74],['1150×900',94.77],['1000×800',81.6]];
const T={en:{app:'GSM Calculator',home:'Home',calc:'GSM Calculator',calcN:'GSM',rev:'Reverse Calculator',revN:'Reverse',hist:'History',set:'Settings',
welcome:'Welcome',welcomeSub:'Fast, accurate GSM calculation for paper, fabric, nonwoven and geo sheets. Works offline.',
calcD:'Weight + size → GSM',revD:'GSM + size → required weight',histD:'View saved calculations',weight:'Weight',length:'Length',width:'Width',qty:'Quantity',opt:'(optional)',
calcBtn:'Calculate',reset:'Reset',result:'Result',totalW:'Total weight',totalA:'Total area',formula:'Formula',copy:'Copy',share:'Share',copied:'Copied!',
err:'Enter a valid number greater than 0: ',errQ:'Quantity must be a whole number ≥ 1',none:'No saved calculations yet.',clearAll:'Clear All History',confirm:'Delete all history?',
lang:'Language',theme:'Theme',light:'Light',dark:'Dark',about:'About',aboutTxt:'GSM (grams per square meter) calculator for paper, fabric, textile, nonwoven and other materials. Fully offline; data stays on your device.',
version:'Version',reqW:'Required total weight',perPiece:'Weight per piece',gsmOut:'GSM',view:'Details',del:'Delete',deleted:'Deleted',
sqmN:'SQM',sqmT:'SQM → Weight',sqmD:'Total SQM + GSM → required weight',rollN:'Rolls',rollT:'Roll Weights',rollD:'Add roll weights → total, average, GSM',
totalSqm:'Total SQM',bag:'Bag size',custom:'Custom',sizeName:'Size name',sqmRoll:'SQM per roll',saveSize:'Save size',delSize:'Delete size',
confirmSize:'Delete this size?',sizeSaved:'Size saved',errName:'Enter a size name',errSqm:'Enter SQM per roll (greater than 0)',
rollW:'Roll weight (kg)',add:'Add',rolls:'Rolls',avgW:'Average weight',saveH:'Save to History',saved:'Saved',noRolls:'No rolls added yet.',errW:'Enter a valid weight greater than 0',pickCustom:'Select Custom to save a new size',
lenN:'Length',lenT:'Bag Length',lenD:'Bag count → roll length',lenMm:'Length (mm)',widMm:'Width (mm)',bagQty:'Number of bags',lenRes:'Length',errLW:'Enter length and width (mm) greater than 0',errBag:'Enter number of bags (whole number ≥ 1)'},
bn:{app:'জিএসএম ক্যালকুলেটর',home:'হোম',calc:'জিএসএম ক্যালকুলেটর',calcN:'জিএসএম',rev:'রিভার্স ক্যালকুলেটর',revN:'রিভার্স',hist:'ইতিহাস',set:'সেটিংস',
welcome:'স্বাগতম',welcomeSub:'কাগজ, কাপড়, নন-ওভেন ও জিও শিটের জন্য দ্রুত ও নির্ভুল জিএসএম হিসাব। অফলাইনে কাজ করে।',
calcD:'ওজন + মাপ → জিএসএম',revD:'জিএসএম + মাপ → প্রয়োজনীয় ওজন',histD:'সংরক্ষিত হিসাব দেখুন',weight:'ওজন',length:'দৈর্ঘ্য',width:'প্রস্থ',qty:'পরিমাণ',opt:'(ঐচ্ছিক)',
calcBtn:'হিসাব করুন',reset:'রিসেট',result:'ফলাফল',totalW:'মোট ওজন',totalA:'মোট ক্ষেত্রফল',formula:'সূত্র',copy:'কপি',share:'শেয়ার',copied:'কপি হয়েছে!',
err:'০-এর চেয়ে বড় সঠিক সংখ্যা দিন: ',errQ:'পরিমাণ অবশ্যই ১ বা তার বেশি পূর্ণ সংখ্যা হতে হবে',none:'এখনো কোনো হিসাব সংরক্ষিত নেই।',clearAll:'সব ইতিহাস মুছুন',confirm:'সব ইতিহাস মুছে ফেলবেন?',
lang:'ভাষা',theme:'থিম',light:'লাইট',dark:'ডার্ক',about:'অ্যাপ সম্পর্কে',aboutTxt:'কাগজ, কাপড়, টেক্সটাইল, নন-ওভেন ও অন্যান্য সামগ্রীর জিএসএম (গ্রাম প্রতি বর্গমিটার) ক্যালকুলেটর। সম্পূর্ণ অফলাইন; ডেটা আপনার ডিভাইসেই থাকে।',
version:'ভার্সন',reqW:'প্রয়োজনীয় মোট ওজন',perPiece:'প্রতি পিসের ওজন',gsmOut:'জিএসএম',view:'বিস্তারিত',del:'মুছুন',deleted:'মুছে ফেলা হয়েছে',
sqmN:'SQM',sqmT:'SQM → ওজন',sqmD:'মোট SQM + জিএসএম → প্রয়োজনীয় ওজন',rollN:'রোল',rollT:'রোলের ওজন',rollD:'রোলের ওজন যোগ করে মোট, গড় ও জিএসএম',
totalSqm:'মোট SQM',bag:'বস্তার সাইজ',custom:'কাস্টম',sizeName:'সাইজের নাম',sqmRoll:'প্রতি রোলের SQM',saveSize:'সাইজ সেভ',delSize:'সাইজ মুছুন',
confirmSize:'এই সাইজ মুছে ফেলবেন?',sizeSaved:'সাইজ সেভ হয়েছে',errName:'সাইজের নাম লিখুন',errSqm:'প্রতি রোলের SQM দিন (০-এর বেশি)',
rollW:'রোলের ওজন (kg)',add:'যোগ',rolls:'রোল',avgW:'গড় ওজন',saveH:'ইতিহাসে সেভ',saved:'সেভ হয়েছে',noRolls:'এখনো কোনো রোল যোগ করা হয়নি।',errW:'০-এর চেয়ে বড় সঠিক ওজন দিন',pickCustom:'নতুন সাইজ সেভ করতে কাস্টম বাছুন',
lenN:'লেংথ',lenT:'ব্যাগের লেংথ',lenD:'ব্যাগ সংখ্যা → রোলের দৈর্ঘ্য',lenMm:'দৈর্ঘ্য (মিমি)',widMm:'প্রস্থ (মিমি)',bagQty:'ব্যাগের সংখ্যা',lenRes:'দৈর্ঘ্য',errLW:'দৈর্ঘ্য ও প্রস্থ (মিমি) ০-এর বেশি দিন',errBag:'ব্যাগের সংখ্যা দিন (১ বা বেশি পূর্ণ সংখ্যা)'}};
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let set=Object.assign({lang:'en',theme:'light'},store.get('gsm_settings',{})),hist=store.get('gsm_history',[]),sizes=store.get('gsm_sizes',[]),rolls=[],out={c:'',r:'',s:''};
const t=k=>T[set.lang][k]||T.en[k]||k;
const fmt=n=>(+n.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:4});
const fmtK=n=>(+n.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:6});
const val=id=>{const v=$(id).value.trim(),n=Number(v);return v!==''&&isFinite(n)&&n>0?n:NaN};
const qty=id=>{const v=$(id).value.trim();if(v==='')return 1;const n=Number(v);return Number.isInteger(n)&&n>0?n:NaN};
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1600)};

$$('select.uw').forEach(s=>{s.innerHTML=Object.keys(W).map(k=>`<option>${k}</option>`).join('');s.value='kg'});
$$('select.ul').forEach(s=>{s.innerHTML=Object.keys(L).map(k=>`<option>${k}</option>`).join('');s.value='m'});

function fillSizes(sel){
 const cur=sel||$('#k-size').value||'d0';
 $('#k-size').innerHTML=DEF.map((d,i)=>`<option value="d${i}">${d[0]} (${d[1]})</option>`).join('')+sizes.map((d,i)=>`<option value="u${i}">${d.name} (${d.sqm})</option>`).join('')+`<option value="x">${t('custom')}</option>`;
 $('#k-size').value=[...$('#k-size').options].some(o=>o.value===cur)?cur:'d0';
 sizeChange(false);
}
function sizeChange(setSqm=true){
 const v=$('#k-size').value,k=v[0],i=+v.slice(1);
 if(setSqm){if(k==='d')$('#k-sqm').value=DEF[i][1];else if(k==='u')$('#k-sqm').value=sizes[i].sqm;else $('#k-sqm').value=''}
 else if(!$('#k-sqm').value){if(k==='d')$('#k-sqm').value=DEF[i][1];else if(k==='u')$('#k-sqm').value=sizes[i].sqm}
 $('#k-nl').hidden=k!=='x';$('#k-save').hidden=k!=='x';$('#k-del').hidden=k!=='u';$('#k-serr').textContent='';
 renderRolls();
}
function saveSize(){
 const n=$('#k-name').value.trim(),s=val('#k-sqm'),e=$('#k-serr');
 if(!n){e.textContent=t('errName');return}
 if(isNaN(s)){e.textContent=t('errSqm');return}
 sizes.push({name:n,sqm:s});store.set('gsm_sizes',sizes);$('#k-name').value='';
 fillSizes('u'+(sizes.length-1));$('#k-sqm').value=s;renderRolls();toast(t('sizeSaved'));
}
function delSize(){
 const v=$('#k-size').value;if(v[0]!=='u'||!confirm(t('confirmSize')))return;
 sizes.splice(+v.slice(1),1);store.set('gsm_sizes',sizes);$('#k-sqm').value='';fillSizes('d0');$('#k-sqm').value=DEF[0][1];renderRolls();toast(t('deleted'));
}
function sizeLabel(){const o=$('#k-size').selectedOptions[0];return $('#k-size').value==='x'?($('#k-name').value.trim()||t('custom')):o.textContent.replace(/ \([^)]*\)$/,'')}
function addRoll(){
 const w=val('#k-w'),e=$('#k-err');
 if(isNaN(w)){e.textContent=t('errW');return}
 e.textContent='';rolls.push(w);$('#k-w').value='';$('#k-w').focus();renderRolls();
}
function rollStats(){
 const n=rolls.length,tw=rolls.reduce((a,b)=>a+b,0),sq=Number($('#k-sqm').value),ok=isFinite(sq)&&sq>0;
 return{n,tw,avg:n?tw/n:0,sq,ok,ts:ok?sq*n:0,gsm:ok&&n?tw*1000/(sq*n):NaN};
}
function renderRolls(){
 const ul=$('#k-list'),res=$('#k-res'),s=rollStats();
 if(!s.n){ul.innerHTML=`<li class="empty">${t('noRolls')}</li>`;res.hidden=true;return}
 ul.innerHTML=rolls.map((w,i)=>`<li data-i="${i}"><div class="h"><div><b>#${i+1} · ${fmtK(w)} kg</b>${s.ok?`<small>GSM ${fmt(w*1000/s.sq)}</small>`:''}</div><div><button data-act="delRoll" aria-label="${t('del')}">🗑</button></div></div></li>`).join('');
 res.innerHTML=`<h2>${t('result')}</h2><div class="big">${isNaN(s.gsm)?'–':fmt(s.gsm)} <small>GSM</small></div>`+
 [[t('rolls'),s.n],[t('totalW'),fmtK(s.tw)+' kg'],[t('avgW'),fmtK(s.avg)+' kg'],[t('totalSqm'),s.ok?fmt(s.ts):'–']].map(r=>`<div class="r"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')+
 `<div class="btns" style="margin-top:10px"><button class="btn" data-act="saveRoll">${t('saveH')}</button></div>`;
 res.hidden=false;
}
function saveRoll(){
 const s=rollStats();if(!s.n||!s.ok){$('#k-serr').textContent=t('errSqm');return}
 const lines=[`${t('bag')}: ${sizeLabel()}`,`${t('sqmRoll')}: ${fmt(s.sq)}`,`${t('rolls')}: ${s.n} (${rolls.map(fmtK).join(', ')} kg)`,`${t('totalW')}: ${fmtK(s.tw)} kg`,`${t('avgW')}: ${fmtK(s.avg)} kg`,`${t('totalSqm')}: ${fmt(s.ts)}`,`GSM: ${fmt(s.gsm)}`];
 save('k',`${fmt(s.gsm)} GSM · ${s.n} ${t('rolls')}`,lines);toast(t('saved'));
}
function sqm(){
 const s=val('#s-s'),g=val('#s-g'),bad=[],e=$('#s-err');
 if(isNaN(s))bad.push(t('totalSqm'));if(isNaN(g))bad.push('GSM');
 if(bad.length){e.textContent=t('err')+bad.join(', ');$('#s-res').hidden=true;return}
 e.textContent='';
 const w=s*g/1000,f=`${fmt(s)} SQM × ${fmt(g)} GSM ÷ 1000 = ${fmtK(w)} kg`;
 const lines=[`${t('totalSqm')}: ${fmt(s)}`,`GSM: ${fmt(g)}`,`${t('reqW')}: ${fmtK(w)} kg`,f];
 card('s',fmtK(w),'kg',[[t('totalSqm'),fmt(s)],['GSM',fmt(g)]],f,`${t('sqmT')}\n`+lines.join('\n'));
 save('s',`${t('reqW')}: ${fmtK(w)} kg`,lines);
}
function applyAll(){
 document.documentElement.lang=set.lang;document.documentElement.dataset.theme=set.theme;
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('#s-lang').value=set.lang;$('#s-theme').value=set.theme;
 document.title=t('app');$('meta[name=theme-color]').content=set.theme==='dark'?'#0b1220':'#085041';
 ['c','r','s'].forEach(p=>{$('#'+p+'-res').hidden=true;$('#'+p+'-err').textContent=''});
 fillSizes();lFill();renderHist();
}
function go(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));$$('.bar button').forEach(b=>b.classList.toggle('on',b.dataset.go===id));window.scrollTo(0,0)}
function card(p,big,unit,rows,formula,text){
 out[p]=text;const el=$('#'+p+'-res');
 el.innerHTML=`<h2>${t('result')}</h2><div class="big">${big} <small>${unit}</small></div>`+rows.map(r=>`<div class="r"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')+
 `<div class="fm"><b>${t('formula')}:</b> ${formula}</div><div class="btns"><button class="btn" data-act="copy" data-p="${p}">${t('copy')}</button><button class="btn" data-act="share" data-p="${p}">${t('share')}</button></div>`;
 el.hidden=false;el.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function save(mode,title,lines){hist.unshift({id:Date.now(),mode,title,lines,ts:new Date().toISOString()});hist=hist.slice(0,200);store.set('gsm_history',hist);renderHist()}
function calc(){
 const bad=[],w=val('#c-w')*W[$('#c-wu').value],l=val('#c-l')*L[$('#c-lu').value],d=val('#c-d')*L[$('#c-du').value],q=qty('#c-q');
 if(isNaN(w))bad.push(t('weight'));if(isNaN(l))bad.push(t('length'));if(isNaN(d))bad.push(t('width'));
 const e=$('#c-err');
 if(bad.length){e.textContent=t('err')+bad.join(', ');$('#c-res').hidden=true;return}
 if(isNaN(q)){e.textContent=t('errQ');$('#c-res').hidden=true;return}
 e.textContent='';
 const area=l*d,gsm=w*10000/area,tw=w*q,ta=area*q/10000;
 const f=`(${fmtK(w/1000)} kg × 1000 × 10000) ÷ (${fmt(l)} cm × ${fmt(d)} cm) = ${fmt(gsm)} GSM`;
 const rows=[[t('totalW'),fmtK(tw/1000)+' kg'],[t('totalA'),fmt(ta)+' m²'],[t('qty'),fmt(q)]];
 const lines=[`${t('weight')}: ${fmtK(w/1000)} kg`,`${t('length')}: ${fmt(l)} cm`,`${t('width')}: ${fmt(d)} cm`,`${t('qty')}: ${fmt(q)}`,`${t('totalW')}: ${fmtK(tw/1000)} kg`,`${t('totalA')}: ${fmt(ta)} m²`,f];
 card('c',fmt(gsm),'GSM',rows,f,`${t('calc')}\n`+lines.join('\n'));
 save('c',`${fmt(gsm)} GSM`,lines);
}
function rev(){
 const g=val('#r-g'),l=val('#r-l')*L[$('#r-lu').value],d=val('#r-d')*L[$('#r-du').value],q=qty('#r-q'),bad=[],e=$('#r-err');
 if(isNaN(g))bad.push('GSM');if(isNaN(l))bad.push(t('length'));if(isNaN(d))bad.push(t('width'));
 if(bad.length){e.textContent=t('err')+bad.join(', ');$('#r-res').hidden=true;return}
 if(isNaN(q)){e.textContent=t('errQ');$('#r-res').hidden=true;return}
 e.textContent='';
 const area=l*d,per=g*area/10000,tw=per*q,ta=area*q/10000;
 const f=`${fmt(g)} GSM × (${fmt(l)} cm × ${fmt(d)} cm) ÷ 10000 ÷ 1000 × ${fmt(q)} = ${fmtK(tw/1000)} kg`;
 const rows=[[t('perPiece'),fmtK(per/1000)+' kg'],[t('totalA'),fmt(ta)+' m²'],[t('qty'),fmt(q)]];
 const lines=[`GSM: ${fmt(g)}`,`${t('length')}: ${fmt(l)} cm`,`${t('width')}: ${fmt(d)} cm`,`${t('qty')}: ${fmt(q)}`,`${t('perPiece')}: ${fmtK(per/1000)} kg`,`${t('reqW')}: ${fmtK(tw/1000)} kg`,f];
 card('r',fmtK(tw/1000),'kg',rows,f,`${t('rev')}\n`+lines.join('\n'));
 save('r',`${t('reqW')}: ${fmtK(tw/1000)} kg`,lines);
}
function renderHist(){
 const ul=$('#h-list'),M={c:'calcN',r:'revN',s:'sqmN',k:'rollN'};
 if(!hist.length){ul.innerHTML=`<li class="empty">${t('none')}</li>`;return}
 ul.innerHTML=hist.map(h=>`<li data-id="${h.id}"><div class="h"><div><b>${h.title}</b><small>${t(M[h.mode]||'calcN')} · ${new Date(h.ts).toLocaleString(set.lang==='bn'?'bn-BD':'en-GB')}</small></div>
 <div><button data-act="view" aria-label="${t('view')}">👁</button><button data-act="del" aria-label="${t('del')}">🗑</button></div></div><div class="d">${h.lines.join('\n')}</div></li>`).join('');
}
async function copy(txt){try{await navigator.clipboard.writeText(txt)}catch{const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch{}a.remove()}toast(t('copied'))}

/* ---- Bag Length tab ---- */
const LD=[[1250,1000],[1150,900],[1125,900],[1000,800]],ALW=20;
let lsizes=store.get('gsm_lsizes',[]);
const bagSqm=(l,w)=>(l+ALW)/1000*w/1000*2;
const lOpt=(l,w)=>`${l}×${w} (${fmt(bagSqm(l,w))} sqm)`;
function lFill(sel){
 const cur=sel||$('#l-size').value||'d0';
 $('#l-size').innerHTML=LD.map((d,i)=>`<option value="d${i}">${lOpt(d[0],d[1])}</option>`).join('')+lsizes.map((d,i)=>`<option value="u${i}">${lOpt(d.l,d.w)}</option>`).join('')+`<option value="x">${t('custom')}</option>`;
 $('#l-size').value=[...$('#l-size').options].some(o=>o.value===cur)?cur:'d0';
 lChange();
}
function lGet(){
 const v=$('#l-size').value,k=v[0],i=+v.slice(1);
 if(k==='d')return LD[i];
 if(k==='u')return[lsizes[i].l,lsizes[i].w];
 return[val('#l-cl'),val('#l-cw')];
}
function lChange(){
 const k=$('#l-size').value[0];
 $('#l-cu').hidden=k!=='x';$('#l-save').hidden=k!=='x';$('#l-del').hidden=k!=='u';$('#l-serr').textContent='';
 lCalc();
}
function lCalc(){
 const res=$('#l-res'),e=$('#l-err'),qs=$('#l-q').value.trim();
 e.textContent='';
 if(qs===''){res.hidden=true;return}
 const q=Number(qs);
 if(!Number.isInteger(q)||q<1){e.textContent=t('errBag');res.hidden=true;return}
 const l=lGet()[0];
 if(isNaN(l)){res.hidden=true;return}
 const len=q*2*(l+ALW)/1000;
 res.innerHTML=`<h2>${t('lenRes')}</h2><div class="big">${fmt(len)} <small>m</small></div>`;
 res.hidden=false;
}
function lSave(){
 const l=val('#l-cl'),w=val('#l-cw'),e=$('#l-serr');
 if(isNaN(l)||isNaN(w)){e.textContent=t('errLW');return}
 lsizes.push({l,w});store.set('gsm_lsizes',lsizes);$('#l-cl').value='';$('#l-cw').value='';
 lFill('u'+(lsizes.length-1));toast(t('sizeSaved'));
}
function lDel(){
 const v=$('#l-size').value;if(v[0]!=='u'||!confirm(t('confirmSize')))return;
 lsizes.splice(+v.slice(1),1);store.set('gsm_lsizes',lsizes);lFill('d0');toast(t('deleted'));
}
$('#l-size').onchange=lChange;$('#l-q').oninput=lCalc;$('#l-cl').oninput=lCalc;

document.addEventListener('click',async e=>{
 const g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='calc')calc();else if(a==='rev')rev();else if(a==='sqm')sqm();
 else if(a==='lSave')lSave();else if(a==='lDel')lDel();else if(a==='addRoll')addRoll();else if(a==='saveSize')saveSize();else if(a==='delSize')delSize();else if(a==='saveRoll')saveRoll();
 else if(a==='delRoll'){rolls.splice(+b.closest('li').dataset.i,1);renderRolls()}
 else if(a==='resetRoll'){rolls=[];$('#k-w').value='';$('#k-err').textContent='';renderRolls()}
 else if(a==='reset'){const p={calc:'c',rev:'r',sqm:'s'}[b.dataset.f];$$('#'+b.dataset.f+' input').forEach(i=>i.value='');$$('#'+b.dataset.f+' select.uw').forEach(s=>s.value='kg');$$('#'+b.dataset.f+' select.ul').forEach(s=>s.value='m');$('#'+p+'-res').hidden=true;$('#'+p+'-err').textContent=''}
 else if(a==='copy')copy(out[b.dataset.p]);
 else if(a==='share'){if(navigator.share){try{await navigator.share({title:t('app'),text:out[b.dataset.p]})}catch{}}else copy(out[b.dataset.p])}
 else if(a==='view')b.closest('li').classList.toggle('open');
 else if(a==='del'){const id=+b.closest('li').dataset.id;hist=hist.filter(h=>h.id!==id);store.set('gsm_history',hist);renderHist();toast(t('deleted'))}
 else if(a==='clearAll'){if(hist.length&&confirm(t('confirm'))){hist=[];store.set('gsm_history',hist);renderHist()}}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const p=e.target.closest('.page');if(p&&p.id==='calc')calc();if(p&&p.id==='rev')rev();if(p&&p.id==='sqm')sqm();if(e.target.id==='k-w')addRoll()}});
$('#k-size').onchange=()=>sizeChange(true);
$('#k-sqm').oninput=renderRolls;
$('#s-lang').onchange=e=>{set.lang=e.target.value;store.set('gsm_settings',set);applyAll()};
$('#s-theme').onchange=e=>{set.theme=e.target.value;store.set('gsm_settings',set);applyAll()};
applyAll();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
})();
                                                                                                      
