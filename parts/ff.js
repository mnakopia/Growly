/* ===== data-source status per product (checked 2026-12-22) =====
   v = values checked against USDA-derived sources, p = partly checked, e = approximate / not yet checked,
   c = calculated from the dry product, l = typical label value, u = entered or edited by admin */
const FDC='https://fdc.nal.usda.gov/fdc-app.html#/food-details/';
const PSRC={
 carrot:{s:'v',t:'USDA SR Legacy: Carrots, raw',n:['კალორიები, მაკრონუტრიენტები, Ca, Fe, K, Na, C და A ვიტამინი დაემთხვა.','Calories, macros, Ca, Fe, K, Na, vitamins C and A matched.']},
 potato:{s:'v',t:'USDA SR Legacy: Potatoes, flesh and skin, raw',n:['პორციული USDA-ზე დაფუძნებული მონაცემებიდან გადათვლილი; სხვაობა დამრგვალების ფარგლებშია.','Recomputed from USDA-based per-portion data; differences are rounding.']},
 broccoli:{s:'v',id:170379,t:'USDA SR Legacy: Broccoli, raw',n:['ნაჯერი ცხიმი გასწორდა (0.114 გ); დანარჩენი დაემთხვა.','Saturated fat corrected (0.114 g); the rest matched.']},
 spinach:{s:'v',t:'USDA SR Legacy: Spinach, raw',n:['კალორიები, მაკრონუტრიენტები, Ca, Fe, Mg, K, Na, A, C, K ვიტამინი და ფოლატი დაემთხვა.','Calories, macros, Ca, Fe, Mg, K, Na, vitamins A, C, K and folate matched.']},
 banana:{s:'v',id:173944,t:'USDA SR Legacy: Bananas, raw',n:['პორციული მონაცემებიდან გადათვლით დაემთხვა.','Matched when recomputed from per-portion data.']},
 avocado:{s:'v',t:'USDA SR Legacy: Avocados, raw, all commercial varieties',n:['მაკრონუტრიენტები და მინერალები დაემთხვა.','Macros and minerals matched.']},
 apple:{s:'v',t:'USDA SR Legacy: Apples, raw, with skin',n:['მაკრონუტრიენტები, მინერალები, C ვიტამინი, ფოლატი დაემთხვა.','Macros, minerals, vitamin C and folate matched.']},
 chickenbreast:{s:'v',t:'USDA SR Legacy: Chicken, broilers or fryers, breast, meat only, cooked, roasted',n:['მოხარშული/შემწვარი, კანის გარეშე. მაკრონუტრიენტები და მინერალები დაემთხვა.','Cooked (roasted), skinless. Macros and minerals matched.']},
 lentils:{s:'v',t:'USDA SR Legacy: Lentils, mature seeds, cooked, boiled, without salt',n:['USDA-ს მონაცემი ზოგადად ოსპზეა, არა კონკრეტულად წითელზე.','The USDA record is for lentils in general, not red lentils specifically.']},
 eggyolk:{s:'p',id:172184,t:'USDA SR Legacy: Egg, yolk, raw, fresh',n:['მაკრონუტრიენტები და მინერალები დაემთხვა; A და D ვიტამინი არ გადამოწმებულა.','Macros and minerals matched; vitamins A and D not checked.']},
 chickenliver:{s:'p',id:171061,t:'USDA: Chicken, liver, all classes, cooked, simmered',n:['კალორიები და მაკრონუტრიენტები დაემთხვა. A ვიტამინი, B12 და ფოლატი USDA-ს სხვადასხვა ჩანაწერში ძალიან განსხვავდება, ამიტომ მიახლოებითია.','Calories and macros matched. Vitamin A, B12 and folate differ widely between USDA records, so treat them as approximate.']},
 salmon:{s:'p',id:171998,t:'USDA: Fish, salmon, Atlantic, wild, cooked, dry heat',n:['მაკრონუტრიენტები, მინერალები და B ვიტამინები დაემთხვა. D ვიტამინი USDA-ს ამ ჩანაწერში არ არის, 11 მკგ სხვა წყაროდანაა (ბრიტანული ცხრილები ~10 მკგ).','Macros, minerals and B vitamins matched. Vitamin D is missing in this USDA record; 11 µg comes from another source (UK tables ~10 µg).']},
 cod:{s:'v',id:171956,t:'USDA: Fish, cod, Atlantic, cooked, dry heat',n:['კალორიები, მაკრონუტრიენტები, Ca, Na, D, B12 და ფოლატი დაემთხვა.','Calories, macros, Ca, Na, D, B12 and folate matched.']},
 sweetpotato:{s:'v',t:'USDA SR Legacy 11507: Sweet potato, raw, unprepared',n:['ძველი მნიშვნელობები არ ემთხვეოდა და მთლიანად შეიცვალა USDA-ს მონაცემით. წყლის შემცველობა (77.3) USDA-დან არ მინახავს.','The old values did not match and were replaced with the USDA record. Water content (77.3) was not seen in my sources.']},
 pumpkin:{s:'v',id:168448,t:'USDA SR Legacy: Pumpkin, raw',n:['E ვიტამინი გასწორდა (1.06 მგ); დანარჩენი დაემთხვა.','Vitamin E corrected (1.06 mg); the rest matched.']},
 peas:{s:'v',id:170419,t:'USDA SR Legacy: Peas, green, raw',n:['კალორიები, მაკრონუტრიენტები, ბოჭკო, შაქარი, რკინა და C ვიტამინი დაემთხვა.','Calories, macros, fibre, sugars, iron and vitamin C matched.']},
 squash:{s:'v',id:169295,t:'USDA SR Legacy: Squash, winter, butternut, raw',n:['მაკრონუტრიენტები, მინერალები, A და C ვიტამინი დაემთხვა.','Macros, minerals, vitamins A and C matched.']},
 beetroot:{s:'v',t:'USDA SR Legacy: Beets, raw',n:['მაკრონუტრიენტები, მინერალები და B ვიტამინები დაემთხვა. USDA-ს ახალ ჩანაწერში ფოლატი 103, რკინა 0.4, ამიტომ მცირე სხვაობა შესაძლებელია.','Macros, minerals and B vitamins matched. A newer USDA record gives folate 103 and iron 0.4, so small differences are possible.']},
 zucchini:{s:'v',t:'USDA SR Legacy: Squash, summer, zucchini, includes skin, raw',n:['მინერალები და C ვიტამინი დაემთხვა. USDA-ს ახალი ჩანაწერი ოდნავ ნაკლებ კალორიას (16) და ცხიმს (0.18) აჩვენებს.','Minerals and vitamin C matched. A newer USDA record gives slightly lower calories (16) and fat (0.18).']},
 cauliflower:{s:'v',t:'USDA SR Legacy: Cauliflower, raw',n:['კალორიები, მაკრონუტრიენტები, Ca, C, K ვიტამინი, ფოლატი და კალიუმი დაემთხვა.','Calories, macros, Ca, vitamin C, vitamin K, folate and potassium matched.']},
 greenbeans:{s:'v',t:'USDA SR Legacy: Beans, snap, green, raw',n:['მაკრონუტრიენტები და მინერალები დაემთხვა. C ვიტამინი USDA-ს სხვადასხვა ვერსიაში 12–16 მგ-ია.','Macros and minerals matched. Vitamin C is 12–16 mg across USDA versions.']},
 pear:{s:'v',t:'USDA SR Legacy: Pears, raw',n:['კალორიები, მაკრონუტრიენტები, ბოჭკო და შაქარი დაემთხვა.','Calories, macros, fibre and sugars matched.']},
 peach:{s:'v',t:'USDA SR Legacy: Peaches, yellow, raw',n:['მაკრონუტრიენტები, მინერალები, A, C, E, K ვიტამინი და B ვიტამინები დაემთხვა.','Macros, minerals, vitamins A, C, E, K and B vitamins matched.']},
 blueberry:{s:'v',id:171711,t:'USDA SR Legacy: Blueberries, raw',n:['კალორიები, მაკრონუტრიენტები, მინერალები, C, E, K ვიტამინი და ფოლატი დაემთხვა.','Calories, macros, minerals, vitamins C, E, K and folate matched.']},
 strawberry:{s:'v',t:'USDA SR Legacy: Strawberries, raw',n:['კალორიები, მაკრონუტრიენტები, C, E, K ვიტამინი, ფოლატი და კალიუმი დაემთხვა.','Calories, macros, vitamins C, E, K, folate and potassium matched.']},
 tomato:{s:'v',id:170457,t:'USDA SR Legacy: Tomatoes, red, ripe, raw, year round average',n:['კალორიები, მაკრონუტრიენტები, C, E ვიტამინი, ფოლატი და კალიუმი დაემთხვა.','Calories, macros, vitamins C and E, folate and potassium matched.']},
 cucumber:{s:'v',t:'USDA SR Legacy: Cucumber, with peel, raw',n:['კალორიები, მაკრონუტრიენტები, შაქარი და ბოჭკო დაემთხვა (ქერქიანი).','Calories, macros, sugars and fibre matched (with peel).']},
 onion:{s:'v',id:170000,t:'USDA SR Legacy: Onions, raw',n:['კალორიები, ცილა, ბოჭკო და შაქარი დაემთხვა. USDA-ს თეთრი ხახვის ახალი ჩანაწერი 35 კკალ-ია.','Calories, protein, fibre and sugars matched. USDA record for white onion gives 35 kcal.']},
 kale:{s:'p',id:168421,t:'USDA SR Legacy: Kale, raw',n:['მაკრონუტრიენტები, მინერალები, C ვიტამინი, ბოჭკო და ფოლატი დაემთხვა. B2 შევასწორე 0.13 → 0.347. B6-ის დადასტურება ვერ მოვახერხე. USDA-ს ძველი ჩანაწერი (49 კკალ, Ca 150) განსხვავდება.','Macros, minerals, vitamin C, fibre and folate matched. Corrected B2 from 0.13 to 0.347. B6 could not be confirmed. An older USDA record (49 kcal, Ca 150) differs.']},
 apricot:{s:'v',t:'USDA SR Legacy: Apricots, raw',n:['კალორიები, მაკრონუტრიენტები, მინერალები, A, C და E ვიტამინი დაემთხვა.','Calories, macros, minerals, vitamins A, C and E matched.']},
 plum:{s:'v',t:'USDA SR Legacy: Plums, raw',n:['კალორიები, მაკრონუტრიენტები, ბოჭკო, შაქარი და E ვიტამინი დაემთხვა.','Calories, macros, fibre, sugars and vitamin E matched.']},
 mango:{s:'v',id:169910,t:'USDA SR Legacy: Mangos, raw',n:['კალორიები, მაკრონუტრიენტები, ბოჭკო, C, A, K ვიტამინი დაემთხვა. ფოლატი USDA-ს ძველ გამოშვებაში 14-ია, ახალში 43.','Calories, macros, fibre, vitamins C, A and K matched. Folate is 14 in an older USDA release and 43 in the newer one.']},
 kiwi:{s:'v',id:168153,t:'USDA SR Legacy: Kiwifruit, green, raw',n:['კალორიები, მაკრონუტრიენტები, ბოჭკო, Ca, K, C, E და K ვიტამინი დაემთხვა. USDA-ს Foundation ჩანაწერში 58 კკალ და C 74.7.','Calories, macros, fibre, Ca, K, vitamins C, E and K matched. USDA Foundation record gives 58 kcal and vitamin C 74.7.']},
 orange:{s:'v',id:169097,t:'USDA SR Legacy: Oranges, raw, all commercial varieties',n:['კალორიები, მაკრონუტრიენტები, Ca, ფოლატი დაემთხვა.','Calories, macros, Ca and folate matched.']},
 raspberry:{s:'v',id:167755,t:'USDA SR Legacy: Raspberries, raw',n:['კალორიები, მაკრონუტრიენტები, ბოჭკო და შაქარი დაემთხვა.','Calories, macros, fibre and sugars matched.']},
 beef:{s:'e',t:'',n:['"ძროხის ხორცი" ერთი კონკრეტული USDA ჩანაწერი არ არის. რკინა და თუთია ტიპური ფარგლებშია, მაგრამ ზუსტად არ გადამოწმებულა.','"Beef" is not one specific USDA item. Iron and zinc are within the usual range but were not checked exactly.']}
};
const SRCTXT={
 v:['გადამოწმებულია USDA-ზე დაფუძნებულ წყაროებთან','Checked against USDA-based sources'],
 p:['ნაწილობრივ გადამოწმებული','Partly checked'],
 e:['მიახლოებითი, ჯერ არ გადამოწმებულა','Approximate, not yet checked'],
 c:['გამოთვლილია მშრალი პროდუქტიდან','Calculated from the dry product'],
 l:['ტიპური მნიშვნელობა, გამოიყენეთ შეფუთვაზე მითითებული','Typical value; use the package label'],
 u:['შეყვანილია ან შეცვლილია ადმინისტრატორის მიერ','Entered or edited by the admin']
};
function srcStatus(p){
 const ov=S.catalog&&S.catalog.over&&S.catalog.over[p.id];
 if(p.custom||ov)return {s:'u',t:'',n:null};
 if(PSRC[p.id])return PSRC[p.id];
 if(p.cat==='milk'||(typeof BABYCER!=='undefined'&&BABYCER.includes(p.id)))return {s:'l',t:'',n:null};
 if(p.calc)return {s:'c',t:'',n:null};
 return {s:'e',t:'',n:null};
}
function srcBlock(p){
 const x=srcStatus(p),en=lang()?1:0;
 const link=x.id?` <a href="${FDC}${x.id}/nutrients" target="_blank" rel="noopener">USDA FDC ${x.id}</a>`:'';
 const user=p.srcNote?`<div class="sn">${esc(p.srcNote)}</div>`:'';
 return `<div class="srcbox ${x.s==='v'?'v':x.s==='p'?'p':x.s==='u'?'':'e'}"><b><span class="sd"></span>${SRCTXT[x.s][en]}</b>${x.t?`<div class="sn">${esc(x.t)}${link}</div>`:''}${x.n?`<div class="sn">${x.n[en]}</div>`:''}${user}</div>`;
}
(function(){const _pm=window.prodMeta;window.prodMeta=function(p){return _pm(p)+srcBlock(p)}})();

/* ---- customizable meal slots (settings) ---- */
Object.assign(T,{
 slotsTitle:['კვებები','Meals'],
 slotsHelp:['შეცვალე კვებების სახელები და რაოდენობა. რიგს ისრებით ცვლი, მაგალითად რძის კვება შეგიძლია დააყენო პირველად და ბოლოდ.','Rename meals and change how many there are. Use the arrows to reorder, e.g. put milk feeds first and last.'],
 slotAdd:['ახალი კვება','Add meal'],slotReset:['ნაგულისხმევი','Reset to default'],
 slotKa:['სახელი (ქართ.)','Name (Georgian)'],slotEn:['სახელი (ინგ.)','Name (English)'],
 slotMilk:['რძით კვება','Milk feed'],
 slotPos:['პოზიცია','Position'],slotFirst:['ყოველთვის პირველი','Always first'],slotMid:['შუაში','In order'],slotLast:['ყოველთვის ბოლო','Always last'],
 slotDelNote:['წაშლილი კვების ჩანაწერები გვერდზე "სხვა" ჩანს.','Entries of a deleted meal appear under "Other".'],
 slotNew:['ახალი კვება','New meal'],slotDefProd:['ნაგულისხმევი რძის პროდუქტი','Default milk product'],slotDefAmt:['რაოდენობა (მლ)','Amount (ml)'],slotClearConfirm:['წაშალო ამ დღის ყველა ჩანაწერი ამ კვებაში?','Delete all entries in this meal for this day?']
});
function milkOpts(sel){const arr=Object.values(PROD).filter(p=>p.cat==='milk');return arr.map(p=>`<option value="${p.id}" ${(sel||'breastmilk')===p.id?'selected':''}>${esc(lang()?p.en:p.ka)}</option>`).join('')}
function slotsStore(){if(!F.slots||!F.slots.length)F.slots=defaultSlots();return F.slots}
function slotsCard(){
 const ed=canEdit(),dis=ed?'':'disabled';
 const list=slotDefs();const rank=x=>x.pin==='first'?0:x.pin==='last'?2:1;
 const rows=list.map((x,i)=>{
  const up=i>0,dn=i<list.length-1;
  const nm=(k)=>esc(x[k]||(k==='ka'&&T['slot_'+x.id]?T['slot_'+x.id][0]:k==='en'&&T['slot_'+x.id]?T['slot_'+x.id][1]:''));
  return `<div class="meal" style="padding:10px"><div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap">
  <input class="inp" data-sl="${x.id}" data-f="icon" value="${esc(x.icon||'')}" maxlength="4" aria-label="Icon" style="width:56px;text-align:center" ${dis}>
  <label class="f" style="flex:1;min-width:130px">${t('slotKa')}<input class="inp" data-sl="${x.id}" data-f="ka" value="${nm('ka')}" ${dis}></label>
  <label class="f" style="flex:1;min-width:130px">${t('slotEn')}<input class="inp" data-sl="${x.id}" data-f="en" value="${nm('en')}" ${dis}></label></div>
  <div class="row" style="gap:10px;margin-top:8px;flex-wrap:wrap">
  <label class="mpill"><input type="checkbox" data-sl="${x.id}" data-f="milk" ${x.milk?'checked':''} ${dis}><span class="ic">🍼</span>${t('slotMilk')}<span class="sw"></span></label>
  
  ${x.milk?`<div class="row mdef" style="gap:8px;flex-wrap:wrap"><label class="f" style="flex:1;min-width:150px">${t('slotDefProd')}<select class="inp" data-sl="${x.id}" data-f="defPid" ${dis}>${milkOpts(x.defPid)}</select></label><label class="f" style="width:110px">${t('slotDefAmt')}<input class="inp" type="number" min="0" step="any" inputmode="decimal" data-sl="${x.id}" data-f="defG" value="${x.defG??''}" placeholder="120" ${dis}></label></div>`:''}
  <span class="sp row" style="gap:4px"><button class="iconbtn" data-act="slup" data-id="${x.id}" aria-label="↑" ${up&&ed?'':'disabled'}>↑</button><button class="iconbtn" data-act="sldn" data-id="${x.id}" aria-label="↓" ${dn&&ed?'':'disabled'}>↓</button><button class="btn sm danger" data-act="sldel" data-id="${x.id}" ${ed&&list.length>1?'':'disabled'}>${t('del')}</button></span></div></div>`}).join('');
 return `<div class="card" id="slots-card"><div class="row"><h3>${t('slotsTitle')}</h3><span class="sp row" style="gap:6px"><button class="btn sm ghost" data-act="slreset" ${dis}>${t('slotReset')}</button><button class="btn sm" data-act="sladd" ${dis}>+ ${t('slotAdd')}</button></span></div>
 <div class="muted small" style="margin:6px 0 10px">${t('slotsHelp')}</div><div class="stack" style="gap:8px">${rows}</div><div class="muted small" style="margin-top:8px">${t('slotDelNote')}</div></div>`}
(function(){const _vf=window.viewFamily;window.viewFamily=function(){const h=_vf();const mk=`<div class="card"><h3>${t('members')}</h3>`;const i=h.indexOf(mk);return i<0?h+slotsCard():h.slice(0,i)+slotsCard()+h.slice(i)}})();
function slKeep(fn){const y=window.scrollY;fn();persist();render();window.scrollTo(0,y)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(!['sladd','slreset','slup','sldn','sldel'].includes(a))return;if(!guard())return;
 if(a==='sladd')slKeep(()=>{slotsStore().push({id:'x'+uid(),icon:'🍽️',ka:t('slotNew'),en:'',milk:false,pin:''});F.slots[F.slots.length-1].ka=T.slotNew[0];F.slots[F.slots.length-1].en=T.slotNew[1]});
 else if(a==='slreset')slKeep(()=>{delete F.slots});
 else if(a==='sldel')slKeep(()=>{const st=slotsStore();if(st.length>1)F.slots=st.filter(x=>x.id!==id)});
 else slKeep(()=>{const st=slotsStore(),vis=slotDefs(),i=vis.findIndex(x=>x.id===id),j=a==='slup'?i-1:i+1;if(j<0||j>=vis.length)return;const A=st.indexOf(vis[i]),B=st.indexOf(vis[j]);[st[A],st[B]]=[st[B],st[A]]})});
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||!el.dataset.sl)return;if(!guard())return;
 const st=slotsStore(),x=st.find(y=>y.id===el.dataset.sl);if(!x)return;const f=el.dataset.f;
 if(f==='milk'){x.milk=el.checked;slKeep(()=>{})}
  else if(f==='defPid'){x.defPid=el.value;persist()}
 else if(f==='defG'){x.defG=el.value===''?'':Math.max(0,+el.value);persist()}
 else{x[f]=el.value.trim();if(f==='icon'&&!x.icon)x.icon='🍽️';persist()}});

document.addEventListener('click',e=>{const b=e.target.closest('[data-act=clrslot]');if(!b)return;if(!guard())return;
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent='✓?';b.title=t('slotClearConfirm');setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='🗑'}},3000);return}
 const c=child(),sl=b.dataset.slot;c.meals=c.meals.filter(m=>!(m.date===ui.date&&m.slot===sl));persist();render();toast(t('deleted'))});

/* ---- child's reaction to recipes (per child, same scale as first tastes) ---- */
Object.assign(T,{
 pickProduct:['აირჩიე პროდუქტი სიიდან','Pick a product from the list'],
 myRecipes:['ჩემი დამატებული რეცეპტები','My added recipes'],mineTag:['ჩემი','Mine'],
 mineEmpty:['აქ ჩნდება შენი რეცეპტები და ის რეცეპტები, რომლებიც საერთო სიიდან თავისთან გადაიტანე.','Your own recipes and recipes you moved here from the general list appear here.'],
 toMine:['ჩემთან დამატება','Add to my recipes'],inMine:['ჩემს რეცეპტებშია · ამოღება','In my recipes · remove'],ownRecipe:['ეს შენი დამატებული რეცეპტია','This is a recipe you added'],
 rcpRea:['მოეწონა ბავშვს?','Did your child like it?'],
 rcpReaNote:['შენიშვნა (არასავალდებულო)','Note (optional)']
});
const RR_I={liked:'😍',curious:'🤔',neutral:'😐',refused:'🙅'},RR_C={liked:'--green-soft',curious:'--butter-soft',neutral:'--blue-soft',refused:'--apricot-soft'};
function rrGet(id){const c=child();return c&&c.rrea&&c.rrea[id]||null}
function rrSet(id,v){const c=child();c.rrea=c.rrea||{};if(v)c.rrea[id]=v;else delete c.rrea[id];persist()}
(function(){const st=document.createElement('style');st.textContent=`.pcard{position:relative}.rrb{position:absolute;top:8px;right:8px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:20px;background:var(--rc);box-shadow:0 2px 6px rgba(0,0,0,.12)}
.rrbox{background:var(--surface2);border-radius:18px;padding:12px;margin:14px 0}.rrbox h3{font-size:17px;margin:0 0 8px}
.rrbtns{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.rrbtn{border:2px solid transparent;background:var(--rc);border-radius:16px;padding:8px 2px;display:grid;gap:2px;justify-items:center;font:inherit;font-size:12px;font-weight:700;cursor:pointer;color:inherit}
.rrbtn span:first-child{font-size:26px}.rrbtn[aria-pressed=true]{border-color:var(--green);box-shadow:0 0 0 2px var(--green) inset}`;document.head.appendChild(st)})();
(function(){

 window.viewRecipes=function(){
  const a=acct(),fid=a&&a.fid,c=child(),tab=ui.rtab==='mine'?'mine':'all';
  const gen=S.recipes.filter(r=>!r.owner),own=S.recipes.filter(r=>r.owner===fid);
  const savedIds=(F&&F.savedRecipes)||[],saved=savedIds.map(id=>gen.find(r=>r.id===id)).filter(Boolean);
  let list=tab==='mine'?[...own,...saved]:gen;
  const rf=ui.rrf||'all';
  if(tab==='mine'&&rf!=='all')list=list.filter(r=>{const x=c&&c.rrea&&c.rrea[r.id];return x&&x.reaction===rf});
  const card=r=>{const tt=recipeTotals(r),x=c&&c.rrea&&c.rrea[r.id];
   const badge=x&&RR_I[x.reaction]?`<span class="rrb" style="--rc:var(${RR_C[x.reaction]})" title="${esc(t('rea_'+x.reaction))}">${RR_I[x.reaction]}</span>`:'';
   const tag=r.owner?`<span class="chip y">${t('mineTag')}</span>`:(savedIds.includes(r.id)&&tab==='all'?`<span class="chip y">★ ${t('mineTag')}</span>`:'');
   return `<button class="pcard" data-act="rdetail" data-id="${r.id}">${badge}<div class="pimg" style="background:var(--green-soft)" aria-hidden="true">🥣</div><div class="pbody"><b>${esc(rname(r))}</b><span class="row"><span class="chip b">${r.minAge}+ ${t('ageMonths')}</span><span class="chip g">${fmt(tt.g?tt.n[0]*100/tt.g:0,0)} ${nunit(NUT[0])} / 100 ${lang()?'g':'გ'}</span>${tag}</span><span class="muted small">${r.items.length} ${t('ingredients').toLowerCase()}</span></div></button>`};
  const seg=`<div class="seg" role="group" style="margin-bottom:12px"><button data-act="rtab" data-v="all" aria-pressed="${tab==='all'}">${t('recipes')}</button><button data-act="rtab" data-v="mine" aria-pressed="${tab==='mine'}">${t('myRecipes')}</button></div>`;
  const addBtn=tab==='all'?(isAdmin()?`<button class="btn" data-act="radd">+ ${t('addRecipe')}</button>`:''):`<button class="btn" data-act="raddmine" ${canEdit()?'':'disabled'}>+ ${t('addRecipe')}</button>`;
  const chips=tab==='mine'?`<div class="row" style="margin:0 0 12px">${['all','liked','curious','neutral','refused'].map(k=>`<button class="chipbtn" data-act="rrf" data-v="${k}" aria-pressed="${rf===k}">${k==='all'?t('tasteFilter_all'):RR_I[k]+' '+t('rea_'+k)}</button>`).join('')}</div>`:'';
  return `<div class="pagehead"><div><h2 class="sec">${tab==='mine'?t('myRecipes'):t('recipes')}</h2><div class="muted small">${list.length} ${t('recipeCount')}</div></div>${addBtn}</div>${seg}${chips}
  ${list.length?`<div class="pgrid">${list.map(card).join('')}</div>`:`<div class="empty">${tab==='mine'?t('mineEmpty'):t('noRecipes')}</div>`}`};

 const _rd=window.recipeDetail;window.recipeDetail=function(id){_rd.apply(this,arguments);const c=child();if(!c)return;const sc=document.querySelector('#modal .scroll');if(!sc)return;const anchor=sc.closest('details')||sc;
  const cur=rrGet(id),ed=canEdit();
  anchor.insertAdjacentHTML('beforebegin',`<div class="rrbox" data-rr="${id}"><h3>${lang()?'Did '+esc(c.name)+' like it?':'მოეწონა '+esc(c.name)+(/[\u10A0-\u10FF]$/.test(c.name)?'':'-')+'ს?'}</h3><div class="rrbtns">${['liked','curious','neutral','refused'].map(k=>`<button type="button" class="rrbtn" data-act="rrset" data-id="${id}" data-v="${k}" style="--rc:var(${RR_C[k]})" aria-pressed="${cur&&cur.reaction===k}" ${ed?'':'disabled'}><span>${RR_I[k]}</span><span>${t('rea_'+k)}</span></button>`).join('')}</div>
   <label class="f" style="margin-top:8px">${t('rcpReaNote')}<input class="inp" id="rr-note" value="${esc(cur&&cur.notes||'')}" ${ed?'':'disabled'}></label></div>`)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-act=rrset]');if(!b)return;if(!guard())return;const id=b.dataset.id,k=b.dataset.v,cur=rrGet(id);
  const note=(document.getElementById('rr-note')||{}).value||'';
  if(cur&&cur.reaction===k)rrSet(id,null);else rrSet(id,{reaction:k,date:ymd(new Date()),notes:note.trim(),by:me().name});
  document.querySelectorAll('.rrbtn').forEach(x=>x.setAttribute('aria-pressed',String(!!rrGet(id)&&rrGet(id).reaction===x.dataset.v)));toast(t('saved'));if(ui.tab==='recipes'){const y=window.scrollY;const m=document.getElementById('modal');const keep=m&&m.innerHTML;render();window.scrollTo(0,y)}});
 document.addEventListener('change',e=>{if(e.target.id!=='rr-note')return;if(!guard())return;const box=e.target.closest('[data-rr]');if(!box)return;const id=box.dataset.rr,cur=rrGet(id);if(cur){cur.notes=e.target.value.trim();rrSet(id,cur)}});
})();

/* ---- my recipes ---- */
function canEditRecipe(id){const r=S.recipes.find(x=>x.id===id);if(!r)return false;const a=acct();if(r.owner)return !!a&&r.owner===a.fid&&canEdit();return isAdmin()}
window.openRecipe=function(id,mine){
 if(!guard())return;const a=acct(),ex=id?S.recipes.find(x=>x.id===id):null;
 if(ex&&!canEditRecipe(id))return;if(!ex&&!mine&&!isAdmin())return;
 const m=ex?JSON.parse(JSON.stringify(ex)):{id:uid(),ka:'',en:'',minAge:6,items:[{pid:'apple',g:50}],stepsKa:'',stepsEn:'',noteKa:'',noteEn:''};
 if(!ex&&mine)m.owner=a.fid;
 modalCtx={type:'recipe',m,isNew:!ex};drawRecipe()};
(function(){
 const _rd2=window.recipeDetail;window.recipeDetail=function(id){_rd2.apply(this,arguments);const r=S.recipes.find(x=>x.id===id),box=document.querySelector('#modal .rrbox');if(!r||!box)return;
  const saved=((F&&F.savedRecipes)||[]).includes(id);
  box.insertAdjacentHTML('beforeend',r.owner?`<div class="muted small" style="margin-top:8px">⭐ ${t('ownRecipe')}</div>`:`<button type="button" class="btn sm ${saved?'':'ghost'}" style="margin-top:10px" data-act="rmine" data-id="${id}" ${canEdit()?'':'disabled'}>${saved?'★ '+t('inMine'):'☆ '+t('toMine')}</button>`)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='rtab'){ui.rtab=b.dataset.v;render()}
  else if(a==='rrf'){ui.rrf=b.dataset.v;render()}
  else if(a==='raddmine'){openRecipe(null,true)}
  else if(a==='rmine'){if(!guard())return;const id=b.dataset.id;F.savedRecipes=F.savedRecipes||[];const i=F.savedRecipes.indexOf(id);if(i<0)F.savedRecipes.push(id);else F.savedRecipes.splice(i,1);persist();const on=i<0;b.className='btn sm '+(on?'':'ghost');b.textContent=on?'★ '+t('inMine'):'☆ '+t('toMine');render();toast(t('saved'))}});
})();
