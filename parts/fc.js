/* ===== v3: accounts, auth, roles, dashboard, icons ===== */
const PREFS={get lang(){return ST.prefs.lang},set lang(v){ST.prefs.lang=v},get theme(){return ST.prefs.theme},set theme(v){ST.prefs.theme=v},get child(){return F&&F.child},set child(v){if(F)F.child=v},get me(){const a=acct();return a?a.mid:null},set me(v){}};
Object.defineProperties(S,{
 members:{get(){return F?F.members:[]},set(v){F.members=v}},children:{get(){return F?F.children:[]},set(v){F.children=v}},invites:{get(){return F?F.invites:[]},set(v){F.invites=v}},
 catalog:{get(){return ST.catalog},set(v){ST.catalog=v}},recipes:{get(){return ST.recipes},set(v){ST.recipes=v}},session:{get(){return ST.session},set(v){ST.session=v}},prefs:{get(){return PREFS}}});
function acct(){return ST&&ST.session?ST.accounts.find(a=>a.email===ST.session.email)||null:null}
function attach(){const a=acct();F=a?ST.families[a.fid]||null:null;if(F&&!F.children.find(c=>c.id===F.child))F.child=F.children[0]&&F.children[0].id}
function me(){const a=acct();if(!a||!F)return {name:'',role:'caregiver'};return F.members.find(m=>m.id===a.mid)||{name:a.name,role:'caregiver'}}
async function hashPw(pw,salt){const enc=new TextEncoder();const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:150000,hash:'SHA-256'},k,256);return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('')}
ui.auth={mode:'login',step:1,data:{},err:''};
Object.assign(T,{
 authTag:['ჩვილის კვების მშვიდი თანაშემწე','A calm companion for your baby\'s first foods'],login:['შესვლა','Log in'],register:['რეგისტრაცია','Sign up'],password:['პაროლი','Password'],confirmPw:['გაიმეორეთ პაროლი','Repeat password'],
 badLogin:['ელფოსტა ან პაროლი არასწორია.','Wrong email or password.'],pwShort:['პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს.','Password must be at least 8 characters.'],pwMismatch:['პაროლები არ ემთხვევა.','Passwords don\'t match.'],emailTaken:['ეს ელფოსტა უკვე რეგისტრირებულია.','This email is already registered.'],badEmail:['შეიყვანეთ სწორი ელფოსტა.','Enter a valid email.'],
 inviteCode:['მოწვევის კოდი (არასავალდებულო)','Invite code (optional)'],inviteBad:['მოწვევის კოდი არასწორია, ვადაგასულია ან სხვა ელფოსტისთვისაა.','The invite code is wrong, expired, or meant for another email.'],inviteHint:['მოწვევის კოდით ეგუება არსებულ ოჯახს.','An invite code joins an existing family.'],
 account:['ჩემი ანგარიში','My account'],noAccount:['ანგარიში არ გაქვთ?','No account yet?'],haveAccount:['უკვე გაქვთ ანგარიში?','Already have an account?'],cryptoErr:['ამ ბრაუზერში უსაფრთხო შესვლა მიუწვდომელია.','Secure sign-in is not available in this browser.'],
 keyNutrients:['მთავარი მიკრონუტრიენტები','Key micronutrients'],assessFor:['შეფასება ასაკისთვის','Assessed for age'],monthsWord:['თვე','months'],
 st_meets:['მიღწეულია','Reached'],st_approach:['უახლოვდება','Getting there'],st_low:['დაბალია','Low so far'],st_over:['ზღვარს აღემატება','Above limit'],st_nodata:['მონაცემი არ არის','No data'],
 reached:['მიღწეულია დღეს','reached today'],driTable:['საცნობარო მაჩვენებლები','Reference intakes'],driNote:['ეს არის ასაკობრივი საცნობარო მაჩვენებლები (DRI) და არა ინდივიდუალური სამკურნალო დოზები. ზოგი RDA-ა, დანარჩენი AI.','These are age-based reference intakes (DRI), not individual treatment doses. Some are RDAs, the rest are AIs.'],
 notTracked:['კატალოგში მონაცემი არ არის','not in catalog data'],allNutrients:['ყველა ნუტრიენტი','All nutrients'],logFirst:['ჩაწერეთ კვება და აქ გამოჩნდება შეფასება.','Log a meal and the assessment appears here.'],
 iodine:['იოდი','Iodine'],selenium:['სელენი','Selenium'],choline:['ქოლინი','Choline'],amountCol:['რაოდენობა','Amount'],typeCol:['ტიპი','Type'],
 roleparent:['მშობელი','Parent'],feeding:['ვის ვკვებავთ?','Who are we feeding?'],emptyTrack:['აქ ჩანს მხოლოდ თქვენ მიერ ჩაწერილი რეალური მონაცემები.','Only the real data you log is shown here.'],
});
/* ---------- icons ---------- */
const EMO={potato:'🥔',beetroot:'🟣',radish:'🌱',turnip:'🥬',daikon:'🌱',zucchini:'🥒',cucumber:'🥒',pumpkin:'🎃',eggplant:'🍆',cauliflower:'🥦',whitecabbage:'🥬',redcabbage:'🥬',kale:'🥬',lettuce:'🥬',arugula:'🥬',chard:'🥬',onion:'🧅',redonion:'🧅',springonion:'🧅',leek:'🧅',garlic:'🧄',redpepper:'🫑',yellowpepper:'🫑',greenpepper:'🫑',tomato:'🍅',cherrytomato:'🍅',sweetcorn:'🌽',mushroom:'🍄',greenbeans:'🫛',sugarsnap:'🫛',peach:'🍑',nectarine:'🍑',apricot:'🍑',plum:'🍑',sourcherry:'🍒',sweetcherry:'🍒',pomegranate:'🍎',grapes:'🍇',kiwi:'🥝',mango:'🥭',pineapple:'🍍',coconut:'🥥',orange:'🍊',mandarin:'🍊',clementine:'🍊',lemon:'🍋',lime:'🍋',grapefruit:'🍊',raspberry:'🍓',blackberry:'🫐',bilberry:'🫐',watermelon:'🍉',melon:'🍈',cantaloupe:'🍈',honeydew:'🍈',raisins:'🍇',pasta:'🍝',pastadry:'🍝',wwpasta:'🍝',wwpastadry:'🍝',wheatbread:'🍞',wholegrainbread:'🍞',ryebread:'🍞',ricedry:'🍚',ricecooked:'🍚',whiterice:'🍚',whitericedry:'🍚',brownrice:'🍚',brownricedry:'🍚',chickenmeat:'🍗',chickenbreast:'🍗',chickenthigh:'🍗',chickenliver:'🍗',pork:'🥓',lamb:'🍖',mutton:'🍖',duck:'🦆',goose:'🦆',turkey:'🦃',turkeybreast:'🦃',turkeythigh:'🦃',egg:'🥚',quaileggs:'🥚',eggwhite:'🥚',trout:'🐟',sardine:'🐟',herring:'🐟',mackerel:'🐟',cod:'🐟',tuna:'🐟',shrimp:'🦐',mussel:'🦪',oyster:'🦪',squid:'🦑',octopus:'🐙',crab:'🦀',lobster:'🦞',wholemilk:'🥛',pasteurizedmilk:'🥛',kefir:'🥛',greekyogurt:'🥛',butter:'🧈',cheddar:'🧀',gouda:'🧀',parmesan:'🧀',mozzarella:'🧀',cottagecheese:'🧀',almonds:'🥜',peanuts:'🥜',peanutbutter:'🥜',oliveoil:'🫒',honey:'🍯',basil:'🌿',mint:'🌿',parsley:'🌿',dill:'🌿',coriander:'🌿',thyme:'🌿',rosemary:'🌿',oregano:'🌿',ginger:'🫚',cinnamon:'🪵',chickpeas:'🫘',soybeans:'🫘',blackbeans:'🫘',kidneybeans:'🫘'};
const SVGI={
 fruit:'<circle cx="24" cy="28" r="13" fill="var(--apricot)"/><path d="M24 16c0-5 3-8 8-8-1 5-3 8-8 8z" fill="var(--green)"/>',
 veg:'<path d="M10 38 32 16l4 4-22 22z" fill="var(--apricot)"/><path d="M32 16c0-5 2-8 7-8 0 5-2 8-7 8zm4 4c5 0 8-2 8-7-5 0-8 2-8 7z" fill="var(--green)"/>',
 grain:'<path d="M24 42V12" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/><ellipse cx="18" cy="20" rx="4" ry="7" fill="var(--butter)"/><ellipse cx="30" cy="20" rx="4" ry="7" fill="var(--butter)"/><ellipse cx="18" cy="31" rx="4" ry="7" fill="var(--butter)"/><ellipse cx="30" cy="31" rx="4" ry="7" fill="var(--butter)"/>',
 meat:'<circle cx="19" cy="20" r="11" fill="var(--apricot)"/><path d="m26 28 12 12" stroke="var(--fg)" stroke-width="5" stroke-linecap="round" opacity=".55"/>',
 fish:'<ellipse cx="22" cy="24" rx="14" ry="9" fill="var(--blue)"/><path d="m34 24 9-8v16z" fill="var(--blue)"/><circle cx="15" cy="22" r="1.8" fill="var(--bg)"/>',
 legume:'<ellipse cx="24" cy="24" rx="17" ry="8" transform="rotate(-25 24 24)" fill="var(--green)"/><circle cx="17" cy="28" r="3.5" fill="var(--butter)"/><circle cx="25" cy="24" r="3.5" fill="var(--butter)"/><circle cx="32" cy="19" r="3.5" fill="var(--butter)"/>',
 egg:'<path d="M24 8c8 0 13 11 13 19a13 13 0 0 1-26 0C11 19 16 8 24 8z" fill="var(--butter)"/>',
 dairy:'<path d="M8 32 40 22v14H8z" fill="var(--butter)"/><path d="M8 32 24 12l16 10z" fill="var(--butter)" opacity=".7"/><circle cx="18" cy="33" r="2" fill="var(--bg)"/><circle cx="28" cy="31" r="2.4" fill="var(--bg)"/>',
 nut:'<ellipse cx="24" cy="29" rx="11" ry="12" fill="var(--apricot)"/><path d="M12 22a12 8 0 0 1 24 0z" fill="var(--fg)" opacity=".5"/>',
 oil:'<path d="M24 7c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22z" fill="var(--butter)"/>',
 herb:'<path d="M24 42V20" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/><path d="M24 24c-9 0-12-6-12-12 8 0 12 5 12 12zm0 8c8 0 12-5 12-11-8 0-12 5-12 11z" fill="var(--green)"/>',
 milk:'<rect x="17" y="6" width="14" height="6" rx="3" fill="var(--lav)"/><rect x="14" y="12" width="20" height="30" rx="8" fill="var(--blue)"/><rect x="14" y="22" width="20" height="8" fill="var(--bg)" opacity=".7"/>',
 other:'<path d="M8 22h32a16 14 0 0 1-32 0z" fill="var(--lav)"/><path d="M16 14c0-3 3-3 3-6m6 6c0-3 3-3 3-6" stroke="var(--fg)" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round"/>'};
function svgIcon(cat,px){return `<svg viewBox="0 0 48 48" width="${px||56}" height="${px||56}" aria-hidden="true">${SVGI[cat]||SVGI.other}</svg>`}
function iconInner(p,px){if(p.photo)return `<img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover">`;if(p.emoji&&p.emoji!==CATEMOJI[p.cat])return `<span style="font-size:${Math.round((px||56)*.82)}px;line-height:1">${p.emoji}</span>`;return svgIcon(p.cat,px||56)}
function pimgHtml(p){return `<div class="pimg" style="background:var(${p.bg});${p.photo?'padding:0;overflow:hidden':''}" aria-hidden="true">${iconInner(p,66)}</div>`}
/* ---------- targets (age-aware DRI) ---------- */
const DRI06={protein:9.1,fat:31,carb:60,water:700,ca:200,fe:.27,mg:30,p:100,k:400,na:120,zn:2,vita:400,vitc:40,vitd:10,vite:4,vitk:2,b1:.2,b2:.3,b3:2,b6:.1,b12:.4,folate:65};
const UL06={ca:1000,fe:40,zn:4,vita:600,vitd:25};
/* 1-3 y: these have an RDA (NIH ODS / National Academies DRIs); 7-12 mo they are AI except iron, zinc, protein */
const RDA13=['protein','carb','fe','zn','ca','vita','vitc','vitd','vite','b1','b2','b3','b6','b12','folate','mg','p'];
function targets(c,date){
 const mo=ageMonths(c.dob,date),w=weightAt(c,date),tod=mo>=13?1:0,out=[];
 NUT.forEach(n=>{const k=n[0],d=DRI[k];let v=null,ul=null,ty=TYPE[k]||'AI';
  if(k==='kcal'){v=Math.round(eer(mo,w));ty='EER'}
  else if(mo<=6){v=DRI06[k]!==undefined?DRI06[k]:null;ul=UL06[k]!==undefined?UL06[k]:(d.length>2?d[2]:null);ty='AI'}
  else{let x=d[tod];if(x==='w1.2')x=1.2*w;v=x===undefined?null:x;if(d.length>2)ul=d[2+tod];if(tod&&RDA13.includes(k))ty='RDA'}
  let custom=false;const cv=c.custom&&c.custom[k];if(cv!=null&&cv!==''&&!isNaN(cv)){v=+cv;custom=true}
  out.push({v,ul,type:v==null?'Ref':ty,custom})});
 return out;
}
/* ---------- dashboard ---------- */
const PRIO=['fe','zn','ca','vitd','vita','vitc','folate','b12'];
function daySummary(c,date){
 const tt=dayTotals(c,date),tg=targets(c,date),mo=ageMonths(c.dob,date);
 const idx=k=>NUT.findIndex(n=>n[0]===k);let reached=0;
 const tiles=PRIO.map(k=>{const i=idx(k),n=NUT[i],T0=tg[i],v=tt.n[i],pct=T0.v?v/T0.v*100:0,ulHit=T0.ul!=null&&v>T0.ul;
  const st=!tt.count?['nodata','']:ulHit?['over','r']:pct>=100?['meets','g']:pct>=50?['approach','y']:['low','b'];if(st[0]==='meets')reached++;
  return `<button class="tile" data-act="ninfo" data-i="${i}"><span class="row" style="gap:6px"><b>${nname(n)}</b><span class="tag">${T0.type}</span></span><span class="big">${fmtN(i,v)}<small> / ${fmtN(i,T0.v)} ${nunit(n)}</small></span><span class="bar-track"><span class="bar-fill ${barCls(pct,ulHit)}" style="display:block;width:${Math.min(100,pct)}%"></span></span><span class="chip ${st[1]}">${t('st_'+st[0])}${tt.count?' · '+Math.round(pct)+'%':''}</span></button>`}).join('');
 const kcalPct=tg[0].v?tt.n[0]/tg[0].v*100:0;
 const milkG=c.custom.milk!=null&&c.custom.milk!==''?+c.custom.milk:600,solG=c.custom.solids!=null&&c.custom.solids!==''?+c.custom.solids:150;
 const mini=(l,v,g,u)=>`<div style="flex:1;min-width:120px"><div class="small muted">${l}</div><div style="font-weight:700">${fmt(v,0)} <span class="muted small">/ ${fmt(g,0)} ${u}</span></div><div class="bar-track" style="height:7px;margin-top:4px"><div class="bar-fill" style="width:${Math.min(100,v/g*100)}%"></div></div></div>`;
 const grp=g=>NUT.map((n,i)=>[n,i]).filter(x=>x[0][1]===g).map(([n,i])=>{const v=tt.n[i],T0=tg[i],pct=T0.v?v/T0.v*100:null,ulHit=T0.ul!=null&&v>T0.ul;
  return `<button class="nrow" data-act="ninfo" data-i="${i}"><span class="nm">${nname(n)}<span class="tag">${T0.type}${T0.custom?'*':''}</span></span><span class="bar-track">${pct!=null?`<span class="bar-fill ${barCls(pct,ulHit)}" style="display:block;width:${Math.min(100,pct)}%"></span>`:''}</span><span class="v">${fmtN(i,v)}${T0.v!=null?' / '+fmtN(i,T0.v):''} ${nunit(n)}${pct!=null?` · ${Math.round(pct)}%`:''}</span></button>`}).join('');
 const unk=tt.unknown.length?`<div class="grp">${t('unknownQty')}</div><div class="row">${[...new Set(tt.unknown.map(u=>u.pid))].map(id=>`<span class="chip y">${PROD[id].emoji} ${esc(pname(id))}</span>`).join('')}</div><div class="muted small">${t('unknownNote')}</div>`:'';
 return `<div class="card hero"><div class="row"><h3>${t('keyNutrients')}</h3><button class="btn sm ghost sp" data-act="dri">${t('driTable')}</button></div>
  <div class="muted small" style="margin:2px 0 10px">${t('assessFor')} ${mo} ${t('monthsWord')} · ${tt.count?`${reached}/8 ${t('reached')}`:t('logFirst')}</div><div class="tiles">${tiles}</div></div>
 <div class="card"><div class="row" style="align-items:flex-end"><div><div class="small muted">${t('eerMeaning')}</div><div class="kc">${fmt(tt.n[0],0)}<span class="small muted" style="font-family:var(--body);font-weight:600"> / ${fmt(tg[0].v,0)} ${nunit(NUT[0])}</span></div></div><span class="chip g sp">${Math.round(kcalPct)}% ${t('ofGoal')}</span></div>
  <div class="bar-track" style="margin:10px 0 14px"><div class="bar-fill ${barCls(kcalPct,false)}" style="width:${Math.min(100,kcalPct)}%"></div></div>
  <div class="row" style="gap:14px">${mini(t('milk'),tt.milk,milkG,lang()?'ml':'მლ')}${mini(t('solids'),tt.solids,solG,lang()?'g':'გ')}</div>${unk}</div>
 <div class="card"><details><summary style="cursor:pointer;font-weight:700;font-family:var(--display);font-size:17px">${t('allNutrients')}</summary>
  <div class="grp">${t('grp_macro')}</div>${grp('macro')}<div class="grp">${t('grp_mineral')}</div>${grp('mineral')}<div class="grp">${t('grp_vitamin')}</div>${grp('vitamin')}</details></div>`;
}
function driMethod(){
 const en=lang(),c=child(),mo=ageMonths(c.dob,ymd(new Date())),w=weightAt(c,ymd(new Date())),add=mo<=3?175:mo<=6?56:mo<=12?22:20,e=Math.round(eer(mo,w));
 const L=(a,b)=>en?b:a;
 return `<h3 style="font-size:17px;margin:16px 0 6px">${L('როგორ ითვლება','How it is calculated')}</h3>
 <div class="preview"><b>${L('დღიური ენერგია (EER)','Daily energy (EER)')}</b><br>EER = 89 × ${L('წონა','weight')}(kg) − 100 + ${add}<br>${c.name}: 89 × ${fmt(w,2)} − 100 + ${add} ≈ <b>${e} ${L('კკალ','kcal')}</b><br><span class="muted small">${L('შეფასებითი საჭიროებაა და არა სავალდებულო მინიმუმი. დანამატი: 0–3 თვე 175, 4–6 თვე 56, 7–12 თვე 22, 13–35 თვე 20.','An estimate of need, not a required minimum. Add-on: 0–3 mo 175, 4–6 mo 56, 7–12 mo 22, 13–35 mo 20.')}</span></div>
 <div class="preview" style="margin-top:8px"><b>${L('ნივთიერებები','Nutrients')}</b><br>N = Σ (m<sub>i</sub> × c<sub>i</sub>) / 100<br><span class="muted small">${L('m — შეჭმული გრამები, c — ნივთიერების რაოდენობა 100 გ პროდუქტში.','m = grams eaten, c = amount of the nutrient per 100 g of food.')}</span></div>
 <ul class="small" style="margin:8px 0 0;padding-left:18px"><li><b>RDA</b> — ${L('ჯანმრთელი ადამიანების 97–98%-ის საჭიროებას აკმაყოფილებს','meets the needs of 97–98% of healthy people')}</li><li><b>AI</b> — ${L('საკმარისი მტკიცებულების არარსებობისას შეფასებითი ადეკვატური დონე','estimated adequate level when evidence is insufficient for an RDA')}</li><li><b>UL</b> — ${L('ზედა დასაშვები დონე; მისი გადაჭარბება რისკის შემცველია','upper limit; regular intake above it may carry risk')}</li></ul>
 <p class="muted small" style="margin-top:8px">${L('RDA-ს 70%-ის მიღება ავტომატურად არ ნიშნავს დეფიციტს, ერთი დღის გადაჭარბებაც არ ნიშნავს პრობლემას — მნიშვნელოვანია ჩვეული მიღება დროთა განმავლობაში.','Getting 70% of the RDA does not automatically mean a deficiency, and one day above it is not a problem — what matters is usual intake over time.')}</p>
 <p class="muted small">${L('წყაროები: NIH ODS (DRI, რკინის ფაქტობრივი ფურცელი), National Academies (DRI), USDA FoodData Central.','Sources: NIH ODS (DRIs, Iron fact sheet), National Academies (DRIs), USDA FoodData Central.')}</p>`}
function openDri(){
 modalCtx={type:'dri'};const R=[['fe','11','mg','RDA'],['zn','3','mg','RDA'],['ca','260','mg','AI'],['vitd','10 (400 IU)','µg','AI'],['vita','500 RAE','µg','AI'],['vitc','50','mg','AI'],['folate','80 DFE','µg','AI'],['b12','0.5','µg','AI'],['iodine','130','µg','AI',1],['mg','75','mg','AI'],['p','275','mg','AI'],['k','860','mg','AI'],['selenium','20','µg','AI',1],['choline','150','mg','AI',1]];
 openModal(`<h2>${t('driTable')} · 7–12 ${t('monthsWord')}</h2><p class="muted small">${t('driNote')}</p><div class="scroll"><table class="tbl"><tr><th></th><th>${t('typeCol')}</th><th>${t('amountCol')}</th></tr>${R.map(r=>{const nm=r[4]?t(r[0]):nname(NUT.find(n=>n[0]===r[0]));return `<tr><td>${nm}${r[4]?` <span class="chip">${t('notTracked')}</span>`:''}</td><td>${r[3]}</td><td>${r[1]} ${r[2]}</td></tr>`}).join('')}</table></div>${driMethod()}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-act="mclose">${t('close')}</button></div>`);
}
/* ---------- shell ---------- */
const LOGO2='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="22" r="15" fill="var(--butter)"/><path d="M20 8c0-4 3-7 8-7 0 5-3 7-8 7z" fill="var(--green)"/><path d="M20 8c0-3-2-5-6-5 0 4 2 5 6 5z" fill="var(--green)" opacity=".75"/><circle cx="14.5" cy="22" r="1.9" fill="#343D37"/><circle cx="25.5" cy="22" r="1.9" fill="#343D37"/><path d="M15 27.5c2.5 3 7.5 3 10 0" stroke="#343D37" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="11" cy="26" r="2.2" fill="var(--apricot)" opacity=".6"/><circle cx="29" cy="26" r="2.2" fill="var(--apricot)" opacity=".6"/></svg>';
const KIDCOL=['--green','--blue','--lav','--apricot','--butter'];
function renderAuth(){
 applyTheme();const a=ui.auth;
 document.getElementById('app').innerHTML=`<div class="auth"><div class="authcard"><img class="logofull" src="${LOGO_FULL}" alt="Growly"><div style="height:14px"></div>
 <div class="seg" style="display:flex;margin-bottom:14px"><button style="flex:1" data-act="amode" data-v="login" aria-pressed="${a.mode==='login'}">${t('login')}</button><button style="flex:1" data-act="amode" data-v="reg" aria-pressed="${a.mode==='reg'}">${t('register')}</button></div>
 ${a.mode==='login'?`<form class="stack" data-form="login"><label class="f">${t('email')}<input class="inp" type="email" id="a-email" autocomplete="username" value="${esc(a.data.lemail||'')}"></label><label class="f">${t('password')}<input class="inp" type="password" id="a-pw" autocomplete="current-password"></label><div class="small" style="color:var(--danger)">${a.err}</div><button class="btn" type="submit">${t('login')}</button></form>`:regForm()}
 <div class="row" style="justify-content:center;margin-top:16px"><button class="iconbtn" data-act="lang">${lang()?'ქართ':'EN'}</button><button class="iconbtn" data-act="theme">${t('theme_'+S.prefs.theme)}</button></div>
 <p class="disc" style="margin-top:16px">${t('regNote2')}</p></div></div>`;
}
Object.assign(T,{regNote2:['ანგარიშები ინახება მხოლოდ ამ ბრაუზერში, პაროლი დაშიფრულია (PBKDF2). სერვერზე არაფერი იგზავნება.','Accounts are stored in this browser only; passwords are hashed (PBKDF2). Nothing is sent to a server.']});
function regForm(){
 const a=ui.auth,d=a.data;
 if(a.step===1)return `<form class="stack" data-form="reg1"><label class="f">${t('name')}<input class="inp" id="r-name" autocomplete="name" value="${esc(d.pname||'')}"></label><label class="f">${t('email')}<input class="inp" type="email" id="r-email" autocomplete="username" value="${esc(d.email||'')}"></label>
  <div class="grid2"><label class="f">${t('password')}<input class="inp" type="password" id="r-pw" autocomplete="new-password"></label><label class="f">${t('confirmPw')}<input class="inp" type="password" id="r-pw2" autocomplete="new-password"></label></div>
  <label class="f">${t('relation')}<select id="r-rel">${['mother','father','guardian','other'].map(v=>`<option value="${v}" ${d.rel===v?'selected':''}>${t('rel_'+v)}</option>`).join('')}</select></label>
  <label class="f">${t('inviteCode')}<input class="inp" id="r-code" value="${esc(d.code||'')}"></label><div class="muted small">${t('inviteHint')}</div><div class="small" style="color:var(--danger)">${a.err}</div><button class="btn" type="submit">${t('next')}</button></form>`;
 return `<form class="stack" data-form="reg2"><div class="muted small">${t('reg2')}</div><label class="f">${t('name')}<input class="inp" id="r-cname" value="${esc(d.cname||'')}"></label><div class="grid2"><label class="f">${t('dob')}<input type="date" id="r-dob" value="${d.dob||''}" max="${ymd(new Date())}"></label><label class="f">${t('curWeight')}<input class="inp" type="number" step="0.01" id="r-kg" value="${d.kg||''}"></label></div>
  <label class="f">${t('sex')}<select id="r-sex"><option value="">–</option><option value="female">${t('female')}</option><option value="male">${t('male')}</option></select></label><div class="small" style="color:var(--danger)">${a.err}</div><div class="row"><button class="btn ghost" type="button" data-act="aback">${t('back')}</button><button class="btn sp" type="submit">${t('finish')}</button></div></form>`;
}
function render(){
 if(!acct()||!F)return renderAuth();
 applyTheme();const c=child(),m=me();
 const tabs=[['tracker','tracker'],['tastes','tastes'],['recipes','recipes'],['products','products'],['settings','settings']];if(isAdmin())tabs.push(['admin','admin']);
 document.getElementById('app').innerHTML=`<header class="top"><div class="wrap"><div class="bar"><div class="brand"><img class="logoimg" src="${LOGO_HEAD}" alt="Growly"></div>
  <div class="ctl"><button class="iconbtn" data-act="lang" aria-label="Language">${lang()?'ქართ':'EN'}</button><button class="iconbtn" data-act="theme" aria-label="Theme">${t('theme_'+S.prefs.theme)}</button>
  <span class="chip g" title="${esc(acct().email)}">${isAdmin()?'Admin · ':''}${esc(m.name||acct().name)}</span><button class="iconbtn" data-act="signout">${t('signout')}</button></div></div>
  <nav class="tabs" aria-label="Sections">${tabs.map(x=>`<button data-act="tab" data-v="${x[0]}" ${ui.tab===x[0]?'aria-current="page"':''}>${t(x[1])}</button>`).join('')}</nav></div></header>
 <main class="wrap"><div class="kids" role="group" aria-label="${t('feeding')}"><span class="muted small" style="font-weight:700">${t('feeding')}</span>${S.children.map((x,i)=>`<button class="kid" data-act="schild" data-id="${x.id}" aria-pressed="${x.id===c.id}"><span class="av" style="background:var(${KIDCOL[i%5]})">${esc((x.name||'?').trim().charAt(0).toUpperCase())}</span>${esc(x.name)}</button>`).join('')}${canEdit()?`<button class="kid add" data-act="addchild" aria-label="${t('addChild')}"><span class="av" style="background:var(--surface2);color:var(--fg)">+</span>${t('addChild')}</button>`:''}</div>
  ${!canEdit()?`<div class="ro">${t('readOnly')}</div>`:''}<div id="view">${viewTab()}</div><p class="disc">${t('disclaimer')} ${t('sources')}</p></main>`;
 if(location.hash.slice(1)!==ui.tab){try{history.replaceState(null,'','#'+ui.tab)}catch(e){}}
}
function viewFamily(){
 const m=me(),c=child(),a=acct();
 const roleChip=r=>`<span class="chip ${r==='parent'?'g':'l'}">${t('role'+r)}</span>`;
 const canRemove=x=>x.id!==m.id&&m.role==='parent'||isAdmin()&&x.id!==m.id;
 const head=`<div class="pagehead"><div><h2 class="sec">${t('settings')}</h2></div></div><div class="card"><h3>${t('account')}</h3><div class="stack" style="margin-top:8px;gap:4px"><div><b>${esc(m.name||a.name)}</b> ${roleChip(m.role)}${isAdmin()?' <span class="chip y">Admin</span>':''}</div><div class="muted small">${esc(a.email)}</div></div></div>`;
 const kids=`<div class="card"><div class="row"><h3>${t('children')}</h3><button class="btn sm sp" data-act="addchild" ${canEdit()?'':'disabled'}>+ ${t('addChild')}</button></div><div class="stack" style="margin-top:10px">${S.children.map(x=>{const mo=ageMonths(x.dob,ymd(new Date()));return `<div class="row"><div><b>${esc(x.name)}</b> ${x.id===c.id?`<span class="chip g">${t('active')}</span>`:''}<div class="muted small">${mo} ${t('ageMonths')} · ${fmt(weightAt(x,ymd(new Date())),2)} ${t('kg')}</div></div><span class="sp row">${canEdit()?`<button class="btn sm ghost" data-act="editchild" data-id="${x.id}">${t('edit')}</button>${S.children.length>1?`<button class="btn sm danger" data-act="delchild" data-id="${x.id}">${t('del')}</button>`:''}`:''}</span></div>`}).join('')}</div></div>`;
 return head+kids+rest(m,c,roleChip,canRemove);
}
function rest(m,c,roleChip,canRemove){
 return `<div class="card"><h3>${t('members')}</h3><div class="stack" style="margin-top:10px">${S.members.map(x=>`<div class="row"><div><b>${esc(x.name)}</b> ${x.id===m.id?`<span class="chip">${t('you')}</span>`:''}<div>${roleChip(x.role)}</div></div><span class="sp">${canRemove(x)?`<button class="btn sm danger" data-act="rmmember" data-id="${x.id}">${t('remove')}</button>`:(x.id===m.id&&x.role==='caregiver'?`<button class="btn sm danger" data-act="rmmember" data-id="${x.id}">${t('leave')}</button>`:'')}</span></div>`).join('')}</div></div>
 <div class="card"><h3>${t('invites')}</h3>${canEdit()?`<div class="grid2" style="margin-top:10px"><label class="f">${t('email')}<input class="inp" type="email" id="inv-email" placeholder="name@example.com"></label><label class="f">${t('mgr')}<select id="inv-role"><option value="parent">${t('inviteParent')} · ${t('fullEdit')}</option><option value="caregiver">${t('inviteCaregiver')} · ${t('viewOnly')}</option></select></label></div><div style="margin-top:10px"><button class="btn" data-act="mkinvite">${t('create')}</button></div>`:`<div class="muted small" style="margin-top:6px">${t('noPerm')}</div>`}
 <div class="stack" style="margin-top:14px">${S.invites.map(i=>`<div class="meal"><div class="row"><b>${esc(i.email)}</b><span class="chip ${i.role==='parent'?'g':'l'}">${t('role'+i.role)}</span><span class="chip y">${t('pending')}</span></div><div class="muted small">${t('expires')}: ${dateLabel(i.exp,{day:'numeric',month:'long',year:'numeric'})}</div><div class="small muted">${t('inviteCode')}:</div><code style="word-break:break-all;user-select:all">${esc(i.token)}</code>${canEdit()?`<div class="row" style="margin-top:6px"><button class="btn sm ghost" data-act="cpinvite" data-id="${i.id}">${t('copyLink')}</button><button class="btn sm danger" data-act="rvinvite" data-id="${i.id}">${t('revoke')}</button></div>`:''}</div>`).join('')}</div></div>`;
}
