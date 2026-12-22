/* ===== features A: labels, recipes ===== */
Object.assign(T,{
 recipes:['რეცეპტები','Recipes'],settings:['პარამეტრები','Settings'],admin:['ადმინ პანელი','Admin panel'],
 invites:['გაზიარება','Share'],
 signin:['შესვლა','Sign in'],signout:['გასვლა','Sign out'],signinHelp:['შეიყვანეთ ადმინისტრატორის ელფოსტა.','Enter the administrator email.'],
 signinOther:['ამ პროტოტიპში მხოლოდ ადმინისტრატორის შესვლაა ხელმისაწვდომი. დანარჩენი მომხმარებლები „ვუყურებ როგორც“ არჩევანით ან რეგისტრაციით მუშაობენ.','Only the administrator can sign in in this prototype. Other users work through “Viewing as” or registration.'],
 signedAdmin:['შესული ხართ ადმინისტრატორად','Signed in as administrator'],
 adminNote:['ადმინისტრატორის შემოწმება ხდება მხოლოდ ამ ბრაუზერში. რეალური დაცვისთვის სერვერია საჭირო.','The administrator check runs in this browser only. Real protection needs a server.'],
 productsMgmt:['პროდუქტები და ფორმულები','Products & formulas'],recipesMgmt:['რეცეპტები','Recipes'],
 addProduct:['პროდუქტის დამატება','Add product'],addFormula:['ფორმულის დამატება','Add formula'],editProduct:['პროდუქტის რედაქტირება','Edit product'],
 category:['კატეგორია','Category'],nameKa:['სახელი ქართულად','Name (Georgian)'],nameEn:['სახელი ინგლისურად','Name (English)'],emoji:['სიმბოლო (არასავალდებულო)','Icon (optional)'],unit:['საზომი ერთეული','Unit'],
 photo:['ფოტო','Photo'],uploadPhoto:['ფოტოს ატვირთვა','Upload photo'],removePhoto:['ფოტოს წაშლა','Remove photo'],
 nutrientsPer100:['ნუტრიენტები 100 გ / მლ-ზე','Nutrients per 100 g / ml'],tipKa:['მომზადების რჩევა (ქართულად)','Preparation tip (Georgian)'],tipEn:['მომზადების რჩევა (ინგლისურად)','Preparation tip (English)'],
 noteKa:['შენიშვნა (ქართულად)','Note (Georgian)'],noteEn:['შენიშვნა (ინგლისურად)','Note (English)'],
 mercury:['ვერცხლისწყლის შემცველობა','Mercury level'],mercNone:['არ არის მითითებული','Not set'],mercLow:['დაბალი','Low'],mercMid:['საშუალო','Moderate'],mercHigh:['მაღალი','High'],
 mercAdviceLow:['ბავშვებისთვის შედარებით უსაფრთხო არჩევანია: კვირაში 2–3 პორცია.','A better choice for children: 2–3 servings per week.'],
 mercAdviceMid:['კვირაში მაქსიმუმ 1 პორცია.','At most 1 serving per week.'],
 mercAdviceHigh:['ბავშვებისთვის შეზღუდული ან ასარიდებელია.','Restricted or best avoided for children.'],
 fatPct:['ცხიმიანობა (%)','Fat content (%)'],addedSugar:['შეიცავს დამატებულ შაქარს','Contains added sugar'],hasAddedSugar:['დამატებული შაქარი','Added sugar'],noAddedSugar:['დამატებული შაქრის გარეშე','No added sugar'],
 customBadge:['დამატებული','Added'],editedBadge:['შეცვლილი','Edited'],
 formulaPhotoHint:['ფორმულის რეალური ფოტო ატვირთეთ ადმინ პანელიდან.','Upload the real formula photo from the admin panel.'],
 useRecipe:['ტრეკერში დამატება','Add to tracker'],ingredients:['ინგრედიენტები','Ingredients'],steps:['მომზადება','Method'],minAge:['მინ. ასაკი (თვე)','Min. age (months)'],
 totalWeight:['ჯამური წონა','Total weight'],perBatch:['მთლიან პორციაზე','Per whole batch'],per100recipe:['100 გ-ზე','Per 100 g'],addRecipe:['რეცეპტის დამატება','Add recipe'],editRecipe:['რეცეპტის რედაქტირება','Edit recipe'],
 recipeTitleKa:['დასახელება ქართულად','Title (Georgian)'],recipeTitleEn:['დასახელება ინგლისურად','Title (English)'],stepsKa:['მომზადება (ქართულად, ყოველი ნაბიჯი ახალ ხაზზე)','Method (Georgian, one step per line)'],stepsEn:['მომზადება (ინგლისურად, ყოველი ნაბიჯი ახალ ხაზზე)','Method (English, one step per line)'],
 noRecipes:['რეცეპტები ჯერ არ არის.','No recipes yet.'],resetCatalog:['კატალოგის ცვლილებების გაუქმება','Undo all catalog changes'],
 productCount:['პროდუქტი კატალოგში','products in catalog'],addedCount:['დამატებული','added by you'],recipeCount:['რეცეპტი','recipes'],
 cat_fruit:['ხილი და კენკრა','Fruit & berries'],cat_veg:['ბოსტნეული','Vegetables'],cat_grain:['მარცვლეული და ბურღულეული','Grains & cereals'],cat_meat:['ხორცი და ფრინველი','Meat & poultry'],cat_fish:['თევზი და ზღვის პროდუქტები','Fish & seafood'],cat_legume:['პარკოსნები','Legumes'],cat_egg:['კვერცხი','Eggs'],cat_dairy:['რძის პროდუქტები','Dairy'],cat_nut:['თხილეული და თესლები','Nuts & seeds'],cat_oil:['ზეთები და ცხიმები','Oils & fats'],cat_herb:['მწვანილები და სანელებლები','Herbs & spices'],cat_milk:['ფორმულა და რძე','Formula & milk'],cat_other:['სხვა','Other'],
 sourceNote:['წყარო','Source'],valuesFor:['მნიშვნელობები','Values'],
});
function seedRecipes(){const R=(id,ka,en,minAge,items,sk,se,nk,ne)=>({id,ka,en,minAge,items:items.map(([pid,g])=>({pid,g})),stepsKa:sk,stepsEn:se,noteKa:nk,noteEn:ne});return [
R('r_carrot','სტაფილოს და ბრიოკოლის პიურე','Carrot & broccoli puree',6,[['carrot',80],['broccoli',40],['sweetpotato',40]],'სტაფილო და ბატატი გარეცხეთ, გაწმინდეთ და დაჭერით.\nდაადულეთ ან აორთქლეთ 12–15 წუთი.\nბროკოლი დაამატეთ ბოლო 5 წუთით.\nგახეხეთ ბლენდერით, საჭიროებისას დაამატეთ ცოტა მდუღარე წყალი.','Wash, peel and chop the carrot and sweet potato.\nSteam or boil 12–15 minutes.\nAdd broccoli for the last 5 minutes.\nBlend smooth, adding a little cooking water if needed.','ახალი ინგრედიენტები შემოიტანეთ სათითაოდ.','Introduce new ingredients one at a time.'),
R('r_applepear','ვაშლ-მსხლის პიურე','Apple & pear puree',6,[['apple',100],['pear',100]],'ვაშლი და მსხალი გაწმინდეთ და დაჭერით.\nდაადულეთ 8–10 წუთი მცირე წყალზე.\nგახეხეთ ბლენდერით ან ჩანგლით.','Peel and chop the apple and pear.\nSimmer 8–10 minutes in a little water.\nBlend or mash.','','' ),
R('r_avobanana','ავოკადო-ბანანის კრემი','Avocado & banana mash',6,[['avocado',60],['banana',60]],'ავოკადო და ბანანი დაჭყლიტეთ ჩანგლით.\nთუ სქელია, დაამატეთ დედის რძე ან ფორმულა.','Mash avocado and banana with a fork.\nThin with breast milk or formula if too thick.','მომზადებისთანავე მიაწოდეთ.','Serve right after preparing.'),
R('r_lentil','ოსპის და გოგრის წვნიანი','Lentil & squash soup',7,[['lentils',30],['squash',80],['carrot',40],['oliveoil',3]],'ოსპი კარგად გარეცხეთ.\nდაადულეთ ოსპი 15 წუთი, დაამატეთ გოგრა და სტაფილო, კიდევ 15 წუთი.\nგახეხეთ და დაამატეთ ზეითუნის ზეთი.','Rinse the lentils well.\nBoil lentils 15 minutes, add squash and carrot, cook 15 more.\nBlend and stir in olive oil.','რკინის კარგი წყარო; C ვიტამინიან პროდუქტთან ერთად უკეთ შეიწოვება.','Good iron source; pair with vitamin C foods for better absorption.'),
R('r_chicken','ქათმის და ბოსტნეულის პიურე','Chicken & vegetable puree',7,[['chicken',40],['carrot',50],['peas',30],['oliveoil',3]],'ქათმის ხორცი კარგად მოხარშეთ (15–20 წუთი).\nბოსტნეული ცალკე დაადულეთ რბილამდე.\nგახეხეთ ყველაფერი ერთად, საჭიროებისას დაამატეთ ბულიონი.','Cook the chicken thoroughly (15–20 minutes).\nBoil the vegetables until soft.\nBlend everything together, loosening with broth if needed.','ხორცი სრულად უნდა იყოს მოხარშული.','Meat must be fully cooked.'),
R('r_salmon','ორაგულის და ბატატის პიურე','Salmon & sweet potato puree',8,[['salmon',40],['sweetpotato',70],['spinach',20]],'ორაგული გამოაცხვეთ ან აორთქლეთ, ამოაცალეთ ძვლები.\nბატატი დაადულეთ რბილამდე.\nსპანახი ცოტა ხნით აორთქლეთ.\nგახეხეთ ან დაჭყლიტეთ ერთად.','Bake or steam the salmon and remove all bones.\nBoil the sweet potato until soft.\nWilt the spinach briefly.\nBlend or mash together.','თევზი მოიცავს ომეგა-3-ს; დაიცავით ვერცხლისწყლის სიხშირის რეკომენდაცია.','Provides omega-3; follow the fish mercury frequency guidance.'),
R('r_oats','შვრიის ფაფა ბლუბერით','Oatmeal with blueberries',6,[['oats',25],['blueberry',40],['banana',30]],'შვრია მოხარშეთ წყალზე ან დედის რძეზე 5–7 წუთი.\nბლუბერი დაჭყლიტეთ და დაამატეთ.\nზემოდან ბანანი დაჭყლიტეთ.','Cook oats in water or breast milk 5–7 minutes.\nMash the blueberries and stir in.\nTop with mashed banana.','შაქარი და თაფლი არ დაამატოთ.','Do not add sugar or honey.'),
R('r_eggyolk','კვერცხის გული ავოკადოთი','Egg yolk & avocado',7,[['eggyolk',17],['avocado',50]],'კვერცხი მოხარშეთ მაგრად (10 წუთი).\nგულს დაუმატეთ ავოკადო და დაჭყლიტეთ.','Hard-boil the egg (10 minutes).\nMash the yolk with the avocado.','კვერცხი ალერგენია — პირველად მცირე რაოდენობით.','Egg is an allergen — offer a small amount the first time.'),
R('r_yogurt','იოგურტი მსხლით','Yogurt with pear',8,[['yogurt',80],['pear',50]],'მსხალი აორთქლეთ და გახეხეთ.\nშეურიეთ უშაქრო იოგურტს.','Steam and puree the pear.\nStir into plain unsweetened yogurt.','აირჩიეთ უშაქრო, სრულცხიმოვანი იოგურტი.','Choose plain, full-fat, unsweetened yogurt.')]}

const rname=r=>lang()?(r.en||r.ka):(r.ka||r.en);
function recipeTotals(r){const n=new Array(26).fill(0);let g=0;(r.items||[]).forEach(it=>{const p=PROD[it.pid];if(!p||!(+it.g>0))return;g+=+it.g;for(let i=0;i<26;i++)n[i]+=p.d[i]*it.g/100});return {n,g}}
function viewRecipes(){
 const list=S.recipes;
 return `<div class="pagehead"><div><h2 class="sec">${t('recipes')}</h2><div class="muted small">${list.length} ${t('recipeCount')}</div></div>${isAdmin()?`<button class="btn" data-act="radd">+ ${t('addRecipe')}</button>`:''}</div>
 ${list.length?`<div class="pgrid">${list.map(r=>{const tt=recipeTotals(r);return `<button class="pcard" data-act="rdetail" data-id="${r.id}"><div class="pimg" style="background:var(--green-soft)" aria-hidden="true">🥣</div><div class="pbody"><b>${esc(rname(r))}</b><span class="row"><span class="chip b">${r.minAge}+ ${t('ageMonths')}</span><span class="chip g">${fmt(tt.g?tt.n[0]*100/tt.g:0,0)} ${nunit(NUT[0])} / 100 ${lang()?'g':'გ'}</span></span><span class="muted small">${r.items.length} ${t('ingredients').toLowerCase()}</span></div></button>`}).join('')}</div>`:`<div class="empty">${t('noRecipes')}</div>`}`;
}
function recipeDetail(id){
 const r=S.recipes.find(x=>x.id===id);if(!r)return;modalCtx={type:'rdetail'};
 const tt=recipeTotals(r);const per=i=>tt.g?tt.n[i]*100/tt.g:0;
 const u=lang()?'g':'გ';
 const steps=(lang()?(r.stepsEn||r.stepsKa):(r.stepsKa||r.stepsEn)).split('\n').filter(x=>x.trim());
 const rows=NUT.map((n,i)=>`<tr><td>${nname(n)}</td><td>${fmtN(i,per(i))} ${nunit(n)}</td><td>${fmtN(i,tt.n[i])} ${nunit(n)}</td></tr>`).join('');
 openModal(`<div class="row"><div class="pimg" style="background:var(--green-soft);width:72px;height:72px;border-radius:18px;font-size:38px" aria-hidden="true">🥣</div><div style="min-width:0"><h2 style="margin:0">${esc(rname(r))}</h2><span class="chip b">${r.minAge}+ ${t('ageMonths')}</span></div></div>
 <h3 style="font-size:17px;margin:14px 0 6px">${t('ingredients')}</h3>
 <div class="stack" style="gap:4px">${r.items.map(it=>{const p=PROD[it.pid];return p?`<div class="item"><span>${p.emoji} ${esc(pname(it.pid))}</span><span class="muted">${fmt(+it.g,0)} ${unitLbl(p)}</span></div>`:''}).join('')}<div class="item" style="border-top:1px solid var(--line);padding-top:4px"><b>${t('totalWeight')}</b><b>${fmt(tt.g,0)} ${u}</b></div></div>
 <h3 style="font-size:17px;margin:14px 0 6px">${t('steps')}</h3><ol style="margin:0;padding-left:20px">${steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 ${(lang()?r.noteEn:r.noteKa)?`<div class="preview" style="margin-top:12px">${esc(lang()?r.noteEn:r.noteKa)}</div>`:''}
 <div class="scroll" style="margin-top:14px"><table class="tbl"><tr><th></th><th>${t('per100recipe')}</th><th>${t('perBatch')}</th></tr>${rows}</table></div>
 <div class="row" style="justify-content:flex-end;margin-top:14px">${canEditRecipe(r.id)?`<button class="btn sm danger" data-act="rdel" data-id="${r.id}">${t('del')}</button><button class="btn sm ghost" data-act="redit" data-id="${r.id}">${t('edit')}</button>`:''}<button class="btn ghost" data-act="mclose">${t('close')}</button><button class="btn" data-act="ruse" data-id="${r.id}" ${canEdit()?'':'disabled'}>${t('useRecipe')}</button></div>`);
}
function useRecipe(id){
 if(!guard())return;const r=S.recipes.find(x=>x.id===id);if(!r)return;const tt=recipeTotals(r);
 closeModal();ui.tab='tracker';ui.view='day';render();
 modalCtx={type:'meal',isNew:true,m:{id:uid(),date:ui.date,slot:'lunch',mode:'puree',batch:Math.round(tt.g),eaten:'',items:r.items.filter(i=>PROD[i.pid]).map(i=>({pid:i.pid,g:+i.g}))}};drawMeal();
}
function openRecipe(id){
 if(!isAdmin())return;const ex=id?S.recipes.find(x=>x.id===id):null;
 const m=ex?JSON.parse(JSON.stringify(ex)):{id:uid(),ka:'',en:'',minAge:6,items:[{pid:'apple',g:50}],stepsKa:'',stepsEn:'',noteKa:'',noteEn:''};
 modalCtx={type:'recipe',m,isNew:!ex};drawRecipe();
}
function syncRecipe(){const m=modalCtx.m,g=i=>document.getElementById(i);if(!g('rc-ka'))return;m.ka=g('rc-ka').value;m.en=g('rc-en').value;m.minAge=+g('rc-age').value||6;m.stepsKa=g('rc-sk').value;m.stepsEn=g('rc-se').value;m.noteKa=g('rc-nk').value;m.noteEn=g('rc-ne').value;
 document.querySelectorAll('[data-ri]').forEach(el=>{const it=m.items[+el.dataset.ri];if(el.dataset.f==='pid')it.pid=el.value;else it.g=el.value===''?'':+el.value})}
function drawRecipe(){
 syncRecipe();const {m,isNew}=modalCtx;
 openModalKeep(`<h2>${isNew?t('addRecipe'):t('editRecipe')}</h2><div class="stack">
 <div class="grid2"><label class="f">${t('recipeTitleKa')}<input class="inp" id="rc-ka" value="${esc(m.ka)}"></label><label class="f">${t('recipeTitleEn')}<input class="inp" id="rc-en" value="${esc(m.en)}"></label></div>
 <label class="f" style="max-width:200px">${t('minAge')}<input class="inp" type="number" min="0" max="36" id="rc-age" value="${m.minAge}"></label>
 <div class="small muted" style="font-weight:700">${t('ingredients')}</div>
 ${m.items.map((it,i)=>`<div class="irow"><select class="inp" data-ri="${i}" data-f="pid">${productOptions(it.pid)}</select><input class="inp" type="number" min="0" step="any" data-ri="${i}" data-f="g" value="${it.g}" placeholder="${lang()?'g':'გ'}"><button class="xbtn" data-act="rrm" data-i="${i}" ${m.items.length<2?'disabled':''} aria-label="${t('del')}">×</button></div>`).join('')}
 <div><button class="btn sm ghost" data-act="radding">+ ${t('addIngredient')}</button></div>
 <label class="f">${t('stepsKa')}<textarea id="rc-sk" rows="4">${esc(m.stepsKa)}</textarea></label><label class="f">${t('stepsEn')}<textarea id="rc-se" rows="4">${esc(m.stepsEn)}</textarea></label>
 <div class="grid2"><label class="f">${t('noteKa')}<input class="inp" id="rc-nk" value="${esc(m.noteKa||'')}"></label><label class="f">${t('noteEn')}<input class="inp" id="rc-ne" value="${esc(m.noteEn||'')}"></label></div>
 <div id="m-err" class="small" style="color:var(--danger)"></div>
 <div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn" data-act="rsave">${t('save')}</button></div></div>`);
}
function saveRecipe(){
 syncRecipe();const {m,isNew}=modalCtx;const err=document.getElementById('m-err');
 if(!m.ka.trim()&&!m.en.trim()){err.textContent=t('required');return}
 if(!m.ka.trim())m.ka=m.en;if(!m.en.trim())m.en=m.ka;
 m.items=m.items.filter(i=>+i.g>0).map(i=>({pid:i.pid,g:+i.g}));
 if(!m.items.length){err.textContent=t('validItems');return}
 if(isNew)S.recipes.push(m);else{const i=S.recipes.findIndex(x=>x.id===m.id);S.recipes[i]=m}
 persist();closeModal();render();toast(t('saved'));
}
