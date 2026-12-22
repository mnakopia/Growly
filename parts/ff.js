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
