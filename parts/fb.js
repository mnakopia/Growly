/* ===== features B: product display, admin, sign-in ===== */
function pimgHtml(p,extra){return p.photo?`<div class="pimg" style="padding:0;overflow:hidden" aria-hidden="true"><img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover"></div>`:`<div class="pimg" style="background:var(${p.bg})" aria-hidden="true">${p.emoji}</div>`}
function prodMeta(p){
 const out=[];const tip=lang()?p.te:p.tk;if(tip)out.push(`<div class="preview" style="margin:10px 0"><b>${t('prepTips')}</b><div>${esc(tip)}</div></div>`);
 const note=lang()?p.ne:p.nk;if(note)out.push(`<div class="preview" style="margin:10px 0;background:var(--butter-soft)">${esc(note)}</div>`);
 if(p.mercury){const k={low:'Low',mid:'Mid',high:'High'}[p.mercury];out.push(`<div class="preview" style="margin:10px 0;background:var(--blue-soft)"><b>${t('mercury')}: ${t('merc'+k)}</b><div>${t('mercAdvice'+k)}</div></div>`)}
 if(p.cat==='dairy'){out.push(`<div class="row" style="margin:10px 0"><span class="chip b">${t('fatPct')}: ${p.fatPct==null||p.fatPct===''?'–':fmt(+p.fatPct,1)}</span><span class="chip ${p.addedSugar?'a':'g'}">${p.addedSugar?t('hasAddedSugar'):t('noAddedSugar')}</span></div>`)}
 return out.join('');
}
function openPhotoPicker(cb){const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const sc=Math.min(1,480/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};img.src=r.result};r.readAsDataURL(f)};inp.click()}

/* ---- admin view ---- */
function viewAdmin(){
 if(!isAdmin())return `<div class="empty">${t('noPerm')}</div>`;
 const q=ui.aq.trim().toLowerCase();let list=Object.values(PROD);
 if(ui.acat!=='all')list=list.filter(p=>p.cat===ui.acat);
 if(q)list=list.filter(p=>p.ka.toLowerCase().includes(q)||p.en.toLowerCase().includes(q));
 list.sort((a,b)=>(lang()?a.en:a.ka).localeCompare(lang()?b.en:b.ka,lang()?'en':'ka'));
 const cg=S.catalog;
 return `<div class="pagehead"><div><h2 class="sec">${t('admin')}</h2><div class="muted small">${t('adminNote')}</div></div></div>
 <div class="row" style="margin-bottom:14px"><span class="chip g">${Object.keys(PROD).length} ${t('productCount')}</span><span class="chip b">${cg.added.length} ${t('addedCount')}</span><span class="chip l">${S.recipes.filter(r=>!r.owner).length} ${t('recipeCount')}</span></div>
 <div class="card"><div class="row"><h3>${t('productsMgmt')}</h3><span class="sp row"><button class="btn sm" data-act="padd">+ ${t('addProduct')}</button><button class="btn sm ghost" data-act="padd" data-cat="milk">+ ${t('addFormula')}</button></span></div>
 <div class="row" style="margin:12px 0"><input class="inp" style="max-width:260px" id="aq" type="search" placeholder="${t('search')}" value="${esc(ui.aq)}"><select class="sel" data-chg="acat"><option value="all">${t('all')}</option>${CATS.map(c=>`<option value="${c}" ${ui.acat===c?'selected':''}>${t('cat_'+c)}</option>`).join('')}</select><span class="muted small">${list.length}</span></div>
 <div class="scroll" style="max-height:540px;overflow-y:auto"><table class="tbl">${list.map(p=>`<tr><td style="width:36px">${p.photo?`<img src="${p.photo}" alt="" style="width:30px;height:30px;border-radius:8px;object-fit:cover">`:p.emoji}</td><td>${esc(pname(p.id))}${p.custom?` <span class="chip g">${t('customBadge')}</span>`:(S.catalog.over[p.id]?` <span class="chip y">${t('editedBadge')}</span>`:'')}<div class="muted small">${t('cat_'+p.cat)} · ${fmt(p.d[0],0)} ${nunit(NUT[0])}</div></td><td style="white-space:nowrap;text-align:right"><button class="btn sm ghost" data-act="pedit" data-id="${p.id}">${t('edit')}</button> <button class="btn sm danger" data-act="pdel" data-id="${p.id}">${t('del')}</button></td></tr>`).join('')}</table></div>
 <div style="margin-top:12px"><button class="btn sm ghost" data-act="catreset">${t('resetCatalog')}</button></div></div>
 <div class="card"><div class="row"><h3>${t('recipesMgmt')}</h3><button class="btn sm sp" data-act="radd">+ ${t('addRecipe')}</button></div>
 <div class="stack" style="margin-top:10px;gap:6px">${S.recipes.filter(r=>!r.owner).map(r=>`<div class="row"><span>🥣 ${esc(rname(r))} <span class="chip b">${r.minAge}+</span></span><span class="sp row"><button class="btn sm ghost" data-act="redit" data-id="${r.id}">${t('edit')}</button><button class="btn sm danger" data-act="rdel" data-id="${r.id}">${t('del')}</button></span></div>`).join('')||`<div class="muted small">${t('noRecipes')}</div>`}</div></div>`;
}

/* ---- product form ---- */
function openProduct(id,preset){
 if(!isAdmin())return;const ex=id?PROD[id]:null;
 const m=ex?JSON.parse(JSON.stringify({id:ex.id,cat:ex.cat,ka:ex.ka,en:ex.en,emoji:ex.emoji,unit:ex.unit,d:ex.d,tk:ex.tk,te:ex.te,nk:ex.nk,ne:ex.ne,photo:ex.photo,srcNote:ex.srcNote||'',mercury:ex.mercury,fatPct:ex.fatPct,addedSugar:ex.addedSugar,custom:ex.custom})):
  {id:null,cat:preset||'fruit',ka:'',en:'',emoji:'',unit:(preset==='milk'?'ml':'g'),d:new Array(26).fill(''),tk:'',te:'',nk:'',ne:'',photo:'',srcNote:'',mercury:'',fatPct:'',addedSugar:false,custom:true};
 modalCtx={type:'product',m,isNew:!ex};drawProduct();
}
function syncProduct(){
 const m=modalCtx.m,g=i=>document.getElementById(i);if(!g('pf-ka'))return;
 m.cat=g('pf-cat').value;m.ka=g('pf-ka').value;m.en=g('pf-en').value;m.emoji=g('pf-emoji').value;m.unit=g('pf-unit').value;m.tk=g('pf-tk').value;m.te=g('pf-te').value;m.nk=g('pf-nk').value;m.ne=g('pf-ne').value;if(g('pf-src'))m.srcNote=g('pf-src').value;
 if(g('pf-merc'))m.mercury=g('pf-merc').value;if(g('pf-fat'))m.fatPct=g('pf-fat').value;if(g('pf-sugar'))m.addedSugar=g('pf-sugar').checked;
 document.querySelectorAll('[data-pn]').forEach(el=>{m.d[+el.dataset.pn]=el.value});
}
function drawProduct(prevCat){
 syncProduct();const {m,isNew}=modalCtx;
 const grp=gk=>`<div class="grp" style="grid-column:1/-1">${t('grp_'+gk)}</div>`+NUT.map((n,i)=>[n,i]).filter(x=>x[0][1]===gk).map(([n,i])=>`<label class="f">${nname(n)} (${nunit(n)})<input class="inp" type="number" step="any" min="0" data-pn="${i}" value="${m.d[i]}"></label>`).join('');
 openModalKeep(`<h2>${isNew?(m.cat==='milk'?t('addFormula'):t('addProduct')):t('editProduct')}</h2><div class="stack">
 <div class="grid2"><label class="f">${t('category')}<select id="pf-cat" data-pcat="1">${CATS.map(c=>`<option value="${c}" ${m.cat===c?'selected':''}>${t('cat_'+c)}</option>`).join('')}</select></label><label class="f">${t('unit')}<select id="pf-unit"><option value="g" ${m.unit==='g'?'selected':''}>${lang()?'g':'გ'}</option><option value="ml" ${m.unit==='ml'?'selected':''}>${lang()?'ml':'მლ'}</option></select></label></div>
 <div class="grid2"><label class="f">${t('nameKa')}<input class="inp" id="pf-ka" value="${esc(m.ka)}"></label><label class="f">${t('nameEn')}<input class="inp" id="pf-en" value="${esc(m.en)}"></label></div>
 <div class="row"><div id="pf-ph" style="width:84px;height:84px;border-radius:18px;background:var(--surface2);display:grid;place-items:center;overflow:hidden;font-size:34px">${m.photo?`<img src="${m.photo}" alt="" style="width:100%;height:100%;object-fit:cover">`:(m.emoji||CATEMOJI[m.cat]||'')}</div>
  <div class="stack" style="gap:6px"><div class="row"><button class="btn sm ghost" data-act="pphoto">${t('uploadPhoto')}</button>${m.photo?`<button class="btn sm danger" data-act="pphotodel">${t('removePhoto')}</button>`:''}</div><label class="f" style="max-width:220px">${t('emoji')}<input class="inp" id="pf-emoji" maxlength="4" value="${esc(m.emoji)}"></label></div></div>
 ${m.cat==='milk'?`<div class="muted small">${t('formulaPhotoHint')}</div>`:''}
 <div class="small muted" style="font-weight:700">${t('nutrientsPer100')}</div>
 <div class="grid2">${grp('macro')}${grp('mineral')}${grp('vitamin')}</div>
 ${m.cat==='fish'?`<label class="f">${t('mercury')}<select id="pf-merc"><option value="">${t('mercNone')}</option><option value="low" ${m.mercury==='low'?'selected':''}>${t('mercLow')}</option><option value="mid" ${m.mercury==='mid'?'selected':''}>${t('mercMid')}</option><option value="high" ${m.mercury==='high'?'selected':''}>${t('mercHigh')}</option></select></label>`:''}
 ${m.cat==='dairy'?`<div class="grid2"><label class="f">${t('fatPct')}<input class="inp" type="number" step="any" min="0" max="100" id="pf-fat" value="${m.fatPct??''}"></label><label class="row small" style="gap:8px;align-self:end"><input type="checkbox" id="pf-sugar" ${m.addedSugar?'checked':''}> ${t('addedSugar')}</label></div>`:''}
 <div class="grid2"><label class="f">${t('tipKa')}<textarea id="pf-tk" rows="2">${esc(m.tk)}</textarea></label><label class="f">${t('tipEn')}<textarea id="pf-te" rows="2">${esc(m.te)}</textarea></label></div>
 <div class="grid2"><label class="f">${t('noteKa')}<textarea id="pf-nk" rows="2">${esc(m.nk)}</textarea></label><label class="f">${t('noteEn')}<textarea id="pf-ne" rows="2">${esc(m.ne)}</textarea></label></div>
 <label class="f">${lang()?'Source of the values (e.g. USDA FDC ID, package label)':'მნიშვნელობების წყარო (მაგ. USDA FDC ID, შეფუთვის ეტიკეტი)'}<input class="inp" id="pf-src" value="${esc(m.srcNote||'')}"></label>
 <div id="m-err" class="small" style="color:var(--danger)"></div>
 <div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn" data-act="psave">${t('save')}</button></div></div>`);
}
function saveProduct(){
 syncProduct();const {m,isNew}=modalCtx;const err=document.getElementById('m-err');
 if(!m.ka.trim()&&!m.en.trim()){err.textContent=t('required');return}
 if(!m.ka.trim())m.ka=m.en;if(!m.en.trim())m.en=m.ka;
 const d=m.d.map(v=>{const x=parseFloat(v);return isNaN(x)?0:x});
 const out={id:m.id,cat:m.cat,ka:m.ka.trim(),en:m.en.trim(),emoji:m.emoji.trim()||CATEMOJI[m.cat]||'🍽️',unit:m.unit,d,tk:m.tk,te:m.te,nk:m.nk,ne:m.ne,photo:m.photo,srcNote:(m.srcNote||'').trim(),bg:CATBG[m.cat]||'--surface2',mercury:m.cat==='fish'?(m.mercury||''):'',fatPct:m.cat==='dairy'&&m.fatPct!==''&&m.fatPct!=null?+m.fatPct:null,addedSugar:m.cat==='dairy'?!!m.addedSugar:false};
 const cg=S.catalog;
 if(isNew){out.id='c_'+uid();cg.added.push(out)}
 else if(m.custom){const i=cg.added.findIndex(x=>x.id===m.id);if(i>=0)cg.added[i]=out}
 else cg.over[m.id]=out;
 rebuildProd();persist();closeModal();render();toast(t('saved'));
}

/* ---- sign in ---- */
function openSignin(){modalCtx={type:'signin'};openModal(`<h2>${t('signin')}</h2><div class="stack"><p class="muted small" style="margin:0">${t('signinHelp')}</p><label class="f">${t('email')}<input class="inp" type="email" id="si-email" autocomplete="email" placeholder="name@example.com"></label><div id="m-err" class="small" style="color:var(--danger)"></div><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn" data-act="sisubmit">${t('signin')}</button></div></div>`)}

/* ---- handlers for new actions ---- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 switch(a){
  case 'signin':openSignin();break;
  case 'sisubmit':{const em=document.getElementById('si-email').value.trim().toLowerCase();if(em===ADMIN_EMAIL){S.session={email:em,admin:true};persist();closeModal();render();toast(t('signedAdmin'))}else document.getElementById('m-err').textContent=t('signinOther');break}
  case 'signout':S.session=null;if(ui.tab==='admin')ui.tab='tracker';persist();render();break;
  case 'rdetail':recipeDetail(id);break;
  case 'ruse':useRecipe(id);break;
  case 'radd':openRecipe();break;
  case 'redit':openRecipe(id);break;
  case 'radding':syncRecipe();modalCtx.m.items.push({pid:'apple',g:''});drawRecipe();break;
  case 'rrm':syncRecipe();modalCtx.m.items.splice(+b.dataset.i,1);drawRecipe();break;
  case 'rsave':saveRecipe();break;
  case 'rdel':if(!canEditRecipe(id))break;if(b.dataset.sure){S.recipes=S.recipes.filter(x=>x.id!==id);persist();closeModal();render();toast(t('deleted'))}else{b.dataset.sure=1;b.textContent=t('yes')}break;
  case 'padd':openProduct(null,b.dataset.cat);break;
  case 'pedit':openProduct(id);break;
  case 'pdetailedit':closeModal();openProduct(id);break;
  case 'pdel':if(!isAdmin())break;if(b.dataset.sure){const cg=S.catalog;const i=cg.added.findIndex(x=>x.id===id);if(i>=0)cg.added.splice(i,1);else{delete cg.over[id];cg.deleted.push(id)}rebuildProd();persist();closeModal();render();toast(t('deleted'))}else{b.dataset.sure=1;b.textContent=t('yes')}break;
  case 'pphoto':syncProduct();openPhotoPicker(url=>{modalCtx.m.photo=url;drawProduct()});break;
  case 'pphotodel':syncProduct();modalCtx.m.photo='';drawProduct();break;
  case 'psave':saveProduct();break;
  case 'catreset':if(!isAdmin())break;if(b.dataset.sure){S.catalog={added:[],over:{},deleted:[]};rebuildProd();persist();render();toast(t('saved'))}else{b.dataset.sure=1;b.textContent=t('yes')}break;
 }
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.dataset.chg==='acat'){ui.acat=el.value;render()}
 if(el.dataset.pcat&&modalCtx&&modalCtx.type==='product'){const prev=modalCtx.m.cat;syncProduct();if(modalCtx.m.cat==='milk')modalCtx.m.unit='ml';else if(prev==='milk')modalCtx.m.unit='g';drawProduct()}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='aq'){ui.aq=el.value;const pos=el.selectionStart;render();const n=document.getElementById('aq');n.focus();n.setSelectionRange(pos,pos)}
});
