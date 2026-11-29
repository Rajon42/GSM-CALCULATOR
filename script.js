(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W={g:1,kg:1000,mg:.001},L={mm:.1,cm:1,m:100,in:2.54};
const T={en:{app:'GSM Calculator',home:'Home',calc:'GSM Calculator',calcN:'GSM',rev:'Reverse Calculator',revN:'Reverse',hist:'History',set:'Settings',
welcome:'Welcome',welcomeSub:'Fast, accurate GSM calculation for paper, fabric, nonwoven and geo sheets. Works offline.',
calcD:'Weight + size → GSM',revD:'GSM + size → required weight',histD:'View saved calculations',weight:'Weight',length:'Length',width:'Width',qty:'Quantity',opt:'(optional)',
calcBtn:'Calculate',reset:'Reset',result:'Result',totalW:'Total weight',totalA:'Total area',formula:'Formula',copy:'Copy',share:'Share',copied:'Copied!',
err:'Enter a valid number greater than 0: ',errQ:'Quantity must be a whole number ≥ 1',none:'No saved calculations yet.',clearAll:'Clear All History',confirm:'Delete all history?',
lang:'Language',theme:'Theme',light:'Light',dark:'Dark',about:'About',aboutTxt:'GSM (grams per square meter) calculator for paper, fabric, textile, nonwoven and other materials. Fully offline; data stays on your device.',
version:'Version',reqW:'Required total weight',perPiece:'Weight per piece',gsmOut:'GSM',view:'Details',del:'Delete',deleted:'Deleted'},
bn:{app:'জিএসএম ক্যালকুলেটর',home:'হোম',calc:'জিএসএম ক্যালকুলেটর',calcN:'জিএসএম',rev:'রিভার্স ক্যালকুলেটর',revN:'রিভার্স',hist:'ইতিহাস',set:'সেটিংস',
welcome:'স্বাগতম',welcomeSub:'কাগজ, কাপড়, নন-ওভেন ও জিও শিটের জন্য দ্রুত ও নির্ভুল জিএসএম হিসাব। অফলাইনে কাজ করে।',
calcD:'ওজন + মাপ → জিএসএম',revD:'জিএসএম + মাপ → প্রয়োজনীয় ওজন',histD:'সংরক্ষিত হিসাব দেখুন',weight:'ওজন',length:'দৈর্ঘ্য',width:'প্রস্থ',qty:'পরিমাণ',opt:'(ঐচ্ছিক)',
calcBtn:'হিসাব করুন',reset:'রিসেট',result:'ফলাফল',totalW:'মোট ওজন',totalA:'মোট ক্ষেত্রফল',formula:'সূত্র',copy:'কপি',share:'শেয়ার',copied:'কপি হয়েছে!',
err:'০-এর চেয়ে বড় সঠিক সংখ্যা দিন: ',errQ:'পরিমাণ অবশ্যই ১ বা তার বেশি পূর্ণ সংখ্যা হতে হবে',none:'এখনো কোনো হিসাব সংরক্ষিত নেই।',clearAll:'সব ইতিহাস মুছুন',confirm:'সব ইতিহাস মুছে ফেলবেন?',
lang:'ভাষা',theme:'থিম',light:'লাইট',dark:'ডার্ক',about:'অ্যাপ সম্পর্কে',aboutTxt:'কাগজ, কাপড়, টেক্সটাইল, নন-ওভেন ও অন্যান্য সামগ্রীর জিএসএম (গ্রাম প্রতি বর্গমিটার) ক্যালকুলেটর। সম্পূর্ণ অফলাইন; ডেটা আপনার ডিভাইসেই থাকে।',
version:'ভার্সন',reqW:'প্রয়োজনীয় মোট ওজন',perPiece:'প্রতি পিসের ওজন',gsmOut:'জিএসএম',view:'বিস্তারিত',del:'মুছুন',deleted:'মুছে ফেলা হয়েছে'}};
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let set=Object.assign({lang:'en',theme:'light'},store.get('gsm_settings',{})),hist=store.get('gsm_history',[]),out={c:'',r:''};
const t=k=>T[set.lang][k]||T.en[k]||k;
const fmt=n=>(+n.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:4});
const fmtK=n=>(+n.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:6});
const val=id=>{const v=$(id).value.trim(),n=Number(v);return v!==''&&isFinite(n)&&n>0?n:NaN};
const qty=id=>{const v=$(id).value.trim();if(v==='')return 1;const n=Number(v);return Number.isInteger(n)&&n>0?n:NaN};
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1600)};

$$('select.uw').forEach(s=>{s.innerHTML=Object.keys(W).map(k=>`<option>${k}</option>`).join('');s.value='kg'});
$$('select.ul').forEach(s=>{s.innerHTML=Object.keys(L).map(k=>`<option>${k}</option>`).join('');s.value='m'});

function applyAll(){
 document.documentElement.lang=set.lang;document.documentElement.dataset.theme=set.theme;
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('#s-lang').value=set.lang;$('#s-theme').value=set.theme;
 document.title=t('app');$('meta[name=theme-color]').content=set.theme==='dark'?'#0b1220':'#085041';
 ['c','r'].forEach(p=>{$('#'+p+'-res').hidden=true;$('#'+p+'-err').textContent=''});renderHist();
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
 const ul=$('#h-list');
 if(!hist.length){ul.innerHTML=`<li class="empty">${t('none')}</li>`;return}
 ul.innerHTML=hist.map(h=>`<li data-id="${h.id}"><div class="h"><div><b>${h.title}</b><small>${h.mode==='c'?t('calcN'):t('revN')} · ${new Date(h.ts).toLocaleString(set.lang==='bn'?'bn-BD':'en-GB')}</small></div>
 <div><button data-act="view" aria-label="${t('view')}">👁</button><button data-act="del" aria-label="${t('del')}">🗑</button></div></div><div class="d">${h.lines.join('\n')}</div></li>`).join('');
}
async function copy(txt){try{await navigator.clipboard.writeText(txt)}catch{const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch{}a.remove()}toast(t('copied'))}
document.addEventListener('click',async e=>{
 const g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='calc')calc();else if(a==='rev')rev();
 else if(a==='reset'){const p=b.dataset.f==='calc'?'c':'r';$$('#'+b.dataset.f+' input').forEach(i=>i.value='');$$('#'+b.dataset.f+' select.uw').forEach(s=>s.value='kg');$$('#'+b.dataset.f+' select.ul').forEach(s=>s.value='m');$('#'+p+'-res').hidden=true;$('#'+p+'-err').textContent=''}
 else if(a==='copy')copy(out[b.dataset.p]);
 else if(a==='share'){if(navigator.share){try{await navigator.share({title:t('app'),text:out[b.dataset.p]})}catch{}}else copy(out[b.dataset.p])}
 else if(a==='view')b.closest('li').classList.toggle('open');
 else if(a==='del'){const id=+b.closest('li').dataset.id;hist=hist.filter(h=>h.id!==id);store.set('gsm_history',hist);renderHist();toast(t('deleted'))}
 else if(a==='clearAll'){if(hist.length&&confirm(t('confirm'))){hist=[];store.set('gsm_history',hist);renderHist()}}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const p=e.target.closest('.page');if(p&&p.id==='calc')calc();if(p&&p.id==='rev')rev()}});
$('#s-lang').onchange=e=>{set.lang=e.target.value;store.set('gsm_settings',set);applyAll()};
$('#s-theme').onchange=e=>{set.theme=e.target.value;store.set('gsm_settings',set);applyAll()};
applyAll();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
})();
