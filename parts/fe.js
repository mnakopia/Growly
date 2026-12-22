/* ===== features E: visual layer (icons, mascot, welcome) ===== */
(function(){
const TABI={tracker:'🍽️',tastes:'👅',recipes:'🥣',products:'🥕',settings:'⚙️',admin:'🛡️'};
const SLOTI={breakfast:'🥞',snackam:'🍎',lunch:'🍲',snackpm:'🍌',dinner:'🥦',milk:'🍼'};
const NUTI={fe:'🥩',zn:'🌰',ca:'🥛',vitd:'☀️',vita:'🥕',vitc:'🍊',folate:'🥬',b12:'🐟'};
const mascot=(cls)=>`<img class="mascot ${cls||''}" src="${GIRAFFE_HEAD}" alt="">`;
const L=(a,b)=>lang()?b:a;
window.toast=function(msg){const el=document.getElementById('toast');el.innerHTML=(msg===t('saved')?mascot():'')+'<span></span>';el.lastChild.textContent=msg;el.style.display='flex';clearTimeout(toast.t);toast.t=setTimeout(()=>el.style.display='none',2200)};
function decorate(){
 document.querySelectorAll('nav.tabs button').forEach(b=>{if(!b.querySelector('.ti')){const i=document.createElement('span');i.className='ti';i.setAttribute('aria-hidden','true');i.textContent=TABI[b.dataset.v]||'•';b.prepend(i)}});
 const slots=document.querySelectorAll('section.slot');
 slots.forEach((el,i)=>{const s=SLOTS[i];if(!s||el.querySelector('.si'))return;el.classList.add('s-'+s);const h=el.querySelector('h3');const sp=document.createElement('span');sp.className='si';sp.setAttribute('aria-hidden','true');sp.textContent=(slotDef(s)||{}).icon||SLOTI[s]||'🍽️';h.prepend(sp);if(!SLOTI[s]||!(SLOTS0.includes(s))){el.style.setProperty('--sb','var(--s-'+['breakfast','snackam','lunch','snackpm','dinner','milk'][i%6]+')')}});
 document.querySelectorAll('.tiles .tile').forEach((el,i)=>{if(el.querySelector('.ni'))return;const sp=document.createElement('span');sp.className='ni';sp.setAttribute('aria-hidden','true');sp.textContent=NUTI[PRIO[i]]||'';el.prepend(sp)});
 document.querySelectorAll('.tag').forEach(el=>{const x=el.textContent.replace('*','').trim().toLowerCase();if(['rda','ai','eer'].includes(x))el.classList.add(x)});
 document.querySelectorAll('.empty').forEach(el=>{if(!el.querySelector('.gir'))el.insertAdjacentHTML('afterbegin',`<img class="gir" src="${GIRAFFE}" alt="">`)});
 const tg=document.querySelector('.tgrid');
 if(tg&&!document.querySelector('.welcome')&&ui.tab==='tracker'){const c=child(),a=acct();
  const n=(a&&a.name?a.name:'').split(' ')[0];
  tg.insertAdjacentHTML('beforebegin',`<div class="welcome">${mascot()}<div><b>${L('გამარჯობა','Hello')}${n?', '+esc(n):''}! 👋</b><span>${c?L(`დღეს <strong class="kidname">${esc(c.name)}</strong>-ს კვებას ვადევნებთ თვალს.`,`Let's track <strong class="kidname">${esc(c.name)}</strong>'s meals today.`):''}</span></div></div>`)}
}
const _r=window.render;
window.render=function(){_r.apply(this,arguments);try{decorate()}catch(e){}};
})();
/* ===== recipe art, reactions view, searchable taste picker ===== */
(function(){
const L=(a,b)=>lang()?b:a;
const COL={carrot:'#F59A3C',broccoli:'#7DB255',sweetpotato:'#F0A04B',apple:'#E9DB93',pear:'#DCE4A4',avocado:'#A9C95A',banana:'#F4DE8C',lentils:'#C98F5B',squash:'#F2A93B',chicken:'#EBCDAA',peas:'#8CC152',salmon:'#F4A58F',spinach:'#5E9B4A',oats:'#E8D6B0',blueberry:'#6F62B0',strawberry:'#E8607A',eggyolk:'#F6C94E',yogurt:'#FFF6E4',beef:'#C98B78',veal:'#D9A98F',potato:'#EFDDA8',pumpkin:'#F2A93B',zucchini:'#A9CF7A',cauliflower:'#F3EBD2'};
const CCOL={fruit:'#F2C46B',veg:'#8DB85A',grain:'#E8D6B0',meat:'#D9A98A',fish:'#F29B83',legume:'#C98F5B',egg:'#F6C94E',dairy:'#FFF3DC',nut:'#C9A074',oil:'#E3D27A',herb:'#6FA85B',milk:'#FFF3DC',other:'#E8D6B0'};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,k)=>toHex(hex(a).map((v,i)=>v*(1-k)+hex(b)[i]*k));
const colOf=pid=>{const p=PROD[pid];return COL[pid]||(p&&CCOL[p.cat])||'#E8D6B0'};
function hashN(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h}
window.recipeArt=function(r){
 if(r.photo)return `<img src="${r.photo}" alt="" style="width:100%;height:100%;object-fit:cover">`;
 const its=(r.items||[]).filter(i=>PROD[i.pid]&&+i.g>0).sort((a,b)=>b.g-a.g);
 const tot=its.reduce((s,i)=>s+ +i.g,0)||1;
 const main=its.filter(i=>PROD[i.pid].cat!=='oil'&&(i.g/tot>=.22||its.indexOf(i)<2));
 const garn=its.filter(i=>!main.includes(i)&&PROD[i.pid].cat!=='oil').slice(0,3);
 let acc=[0,0,0],w=0;main.forEach(i=>{const c=hex(colOf(i.pid));acc=acc.map((v,k)=>v+c[k]*i.g);w+=+i.g});
 const base=w?toHex(acc.map(v=>v/w)):'#E8D6B0';
 const light=mix(base,'#ffffff',.38),dark=mix(base,'#6b4a2f',.18);
 const bg=mix(base,'#FFF9EF',.82),id='g'+(hashN(r.id||'x')%99999);
 const dots=garn.map((g,gi)=>Array.from({length:6},(_,k)=>{const h=hashN(g.pid+k+gi);const a=(h%360)*Math.PI/180,rad=6+(h>>3)%20;return `<circle cx="${(100+Math.cos(a)*rad).toFixed(1)}" cy="${(70+Math.sin(a)*rad*.9).toFixed(1)}" r="${4+(h>>5)%3}" fill="${colOf(g.pid)}" stroke="${mix(colOf(g.pid),'#000000',.18)}" stroke-width=".6"/>`}).join('')).join('');
 const emo=its.slice(0,3).map((i,k)=>`<text x="${[22,178,170][k]}" y="${[30,34,128][k]}" font-size="20" text-anchor="middle" opacity=".95">${PROD[i.pid].emoji||''}</text>`).join('');
 return `<svg viewBox="0 0 200 140" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${id}" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>
 <rect width="200" height="140" fill="${bg}"/>${Array.from({length:14},(_,k)=>`<circle cx="${(k*37)%200}" cy="${(k*53)%140}" r="3" fill="#fff" opacity=".45"/>`).join('')}
 <ellipse cx="100" cy="76" rx="62" ry="56" fill="#000" opacity=".07"/><circle cx="100" cy="70" r="58" fill="#fff"/><circle cx="100" cy="70" r="50" fill="#F6EEE0"/><circle cx="100" cy="70" r="44" fill="${mix(base,'#ffffff',.7)}"/>
 <circle cx="100" cy="70" r="39" fill="url(#${id})"/><path d="M72 66c8-12 22-12 30-3s20 9 26-1" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M78 80c10 8 24 8 34 2" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 ${dots}<g transform="rotate(35 160 100)"><rect x="157" y="100" width="6" height="34" rx="3" fill="#E9B94E"/><ellipse cx="160" cy="96" rx="9" ry="12" fill="#F4CD70"/></g>${emo}</svg>`};
function artize(el,r){if(!el||!r)return;el.style.padding='0';el.style.overflow='hidden';el.innerHTML=recipeArt(r)}
const _rd=window.recipeDetail;
window.recipeDetail=function(id){_rd.apply(this,arguments);const r=S.recipes.find(x=>x.id===id);artize(document.querySelector('#modal .pimg'),r);const tb=document.querySelector('#modal .scroll');if(tb&&!tb.closest('details')){const d=document.createElement('details');d.className='nutdet';d.innerHTML=`<summary>${L('ნუტრიენტების ჩვენება','Show nutrients')}</summary>`;tb.replaceWith(d);d.appendChild(tb)}
const p=document.querySelector('#modal .pimg');if(p){p.style.width='96px';p.style.height='72px';p.style.fontSize=''}};
const _dr=window.drawRecipe;
window.drawRecipe=function(){_dr.apply(this,arguments);const m=modalCtx&&modalCtx.m;if(!m)return;const lab=document.querySelector('#modal [id=rc-age]');if(lab&&!document.getElementById('rc-photo')){const box=document.createElement('div');box.id='rc-photo';box.className='row';box.innerHTML=`<div style="width:96px;height:72px;border-radius:14px;overflow:hidden">${recipeArt(m)}</div><button class="btn sm ghost" type="button" data-act="rphoto">${L('ფოტოს ატვირთვა','Upload photo')}</button>${m.photo?`<button class="btn sm danger" type="button" data-act="rphotodel">${L('ფოტოს წაშლა','Remove photo')}</button>`:''}`;lab.closest('label').after(box)}};
/* reactions */
const REAI={liked:'😍',curious:'🤔',neutral:'😐',refused:'🙅'};
const REAC={liked:'--green-soft',curious:'--butter-soft',neutral:'--blue-soft',refused:'--apricot-soft'};
window.viewTastes=function(){
 const c=child();let list=[...c.tastes].sort((a,b)=>b.date.localeCompare(a.date));
 const cnt=k=>c.tastes.filter(x=>x.reaction===k).length,nAll=c.tastes.length,nAl=c.tastes.filter(x=>x.allergy==='yes').length;
 const rf=ui.tasteRea||'all';
 if(ui.tasteFilter==='allergic')list=list.filter(x=>x.allergy==='yes');
 if(ui.tasteFilter==='ok')list=list.filter(x=>x.allergy!=='yes');
 if(rf!=='all')list=list.filter(x=>x.reaction===rf);
 const tiles=['liked','curious','neutral','refused'].map(k=>`<button class="rtile" data-act="trea" data-v="${k}" aria-pressed="${rf===k}" style="--rc:var(${REAC[k]})"><span class="rface">${REAI[k]}</span><b>${cnt(k)}</b><span>${t('rea_'+k)}</span></button>`).join('');
 const card=x=>{const p=PROD[x.pid];return `<div class="card tcard r-${x.reaction}"><div class="row" style="align-items:flex-start;gap:12px"><div class="timg" aria-hidden="true">${p?iconInner(p,44):''}</div><div style="min-width:0;flex:1"><b style="font-size:17px">${esc(pname(x.pid))}</b><div class="muted small">${dateLabel(x.date,{day:'numeric',month:'long',year:'numeric'})}</div></div><div class="rbadge" style="--rc:var(${REAC[x.reaction]||'--surface2'})" title="${t('rea_'+x.reaction)}">${REAI[x.reaction]||''}</div></div>
  <div class="row" style="margin-top:10px"><span class="chip b">${t('tex_'+x.texture)}</span><span class="chip l">${t('rea_'+x.reaction)}</span><span class="chip ${x.allergy==='yes'?'r':x.allergy==='none'?'g':''}">${t('al_'+(x.allergy==='yes'?'yes':x.allergy==='none'?'none':'unk'))}</span></div>
  ${x.symptoms.length?`<div class="row" style="margin-top:8px">${x.symptoms.map(s=>`<span class="chip a">${t('sy_'+s)}</span>`).join('')}</div>`:''}
  ${x.notes?`<div class="small" style="margin-top:8px">${esc(x.notes)}</div>`:''}
  <div class="row" style="margin-top:8px"><span class="audit">${t('createdBy')}: ${esc(x.by||'–')}${x.upd&&x.upd!==x.by?` · ${t('updatedBy')}: ${esc(x.upd)}`:''}</span>${canEdit()?`<span class="sp row"><button class="btn sm ghost" data-act="edittaste" data-id="${x.id}">${t('edit')}</button><button class="btn sm danger" data-act="deltaste" data-id="${x.id}">${t('del')}</button></span>`:''}</div></div>`};
 return `<div class="pagehead"><div><h2 class="sec">${t('tastes')}</h2><div class="row small"><span class="chip g">${nAll} ${t('introducedCount')}</span><span class="chip ${nAl?'r':''}">${nAl} ${t('reactionsCount')}</span></div></div><button class="btn" data-act="addtaste" ${canEdit()?'':'disabled'}>+ ${t('addTaste')}</button></div>
 <div class="ro" style="background:var(--danger-soft)">${t('emergency')}</div>
 <div class="rtiles">${tiles}</div>
 <div class="row" style="margin:12px 0 14px">${['all','allergic','ok'].map(f=>`<button class="chipbtn" data-act="tfilter" data-v="${f}" aria-pressed="${ui.tasteFilter===f}">${t('tasteFilter_'+f)}</button>`).join('')}${rf!=='all'?`<button class="chipbtn" data-act="trea" data-v="all">${REAI[rf]} ${t('rea_'+rf)} ✕</button>`:''}</div>
 ${list.length?`<div class="tgrid2">${list.map(card).join('')}</div>`:`<div class="empty">${t('noTastes')}</div>`}`;
};
/* searchable picker */
const _ot=window.openTaste;
window.openTaste=function(){_ot.apply(this,arguments);const sel=document.getElementById('t-pid');if(!sel||sel.tagName!=='SELECT')return;const isNew=!!(modalCtx&&modalCtx.isNew);if(isNew&&modalCtx.x)modalCtx.x.pid='';const cur=isNew?'':sel.value,lab=sel.closest('label');
 const box=document.createElement('div');box.className='f pick';box.innerHTML=`${t('product')}<input type="hidden" id="t-pid" value="${cur}"><div class="pickcur" id="t-cur"></div><input class="inp" id="t-q" type="search" autocomplete="off" placeholder="${L('ჩაწერე და მოძებნე...','Type to search...')}"><div class="picklist" id="t-list" role="listbox"></div>`;lab.replaceWith(box);
 const norm=s=>(s||'').toLowerCase();
 const curShow=()=>{const p=PROD[document.getElementById('t-pid').value];document.getElementById('t-cur').innerHTML=p?`${iconInner(p,22)} <b>${esc(pname(p.id))}</b>`:''};
 const fill=q=>{q=norm(q.trim());const arr=Object.values(PROD).filter(p=>!q||norm(p.ka).includes(q)||norm(p.en).includes(q)).sort((a,b)=>pname(a.id).localeCompare(pname(b.id),lang()?'en':'ka')).slice(0,60);
  document.getElementById('t-list').innerHTML=arr.length?arr.map(p=>`<button type="button" class="pickitem" data-tp="${p.id}" role="option">${p.emoji&&p.emoji!==CATEMOJI[p.cat]?p.emoji:''} ${esc(pname(p.id))} <span class="muted small">${t('cat_'+p.cat)}</span></button>`).join(''):`<div class="muted small" style="padding:8px">${L('ვერ მოიძებნა','Nothing found')}</div>`};
 curShow();fill('');
 document.getElementById('t-q').addEventListener('input',e=>fill(e.target.value));
 document.getElementById('t-q').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const f=document.querySelector('#t-list .pickitem');if(f)f.click()}});
 document.getElementById('t-list').addEventListener('click',e=>{const b=e.target.closest('[data-tp]');if(!b)return;document.getElementById('t-pid').value=b.dataset.tp;if(modalCtx&&modalCtx.x)modalCtx.x.pid=b.dataset.tp;curShow();document.querySelectorAll('#t-list .pickitem').forEach(x=>x.classList.toggle('on',x===b))});
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='trea'){ui.tasteRea=ui.tasteRea===b.dataset.v?'all':b.dataset.v;render()}
 else if(a==='rphoto'){syncRecipe();openPhotoPicker(url=>{modalCtx.m.photo=url;drawRecipe()})}
 else if(a==='rphotodel'){syncRecipe();modalCtx.m.photo='';drawRecipe()}});
/* decorate recipe cards after every render */
const _r2=window.render;
window.render=function(){_r2.apply(this,arguments);try{document.querySelectorAll('.pcard[data-act="rdetail"]').forEach(b=>{artize(b.querySelector('.pimg'),S.recipes.find(x=>x.id===b.dataset.id));const k=b.querySelector('.chip.g');if(k)k.remove()})}catch(e){}};
})();
