/* ===== v3 handlers ===== */
function collectAuth(){const a=ui.auth,d=a.data,g=i=>{const e=document.getElementById(i);return e?e.value:undefined};
 if(a.mode==='login'){d.lemail=g('a-email')||''}
 else if(a.step===1){d.pname=(g('r-name')||'').trim();d.email=(g('r-email')||'').trim();d.rel=g('r-rel');d.code=(g('r-code')||'').trim();d.pw=g('r-pw')||'';d.pw2=g('r-pw2')||''}
 else{d.cname=(g('r-cname')||'').trim();d.dob=g('r-dob')||'';d.kg=g('r-kg')||'';d.sex=g('r-sex')||''}}
const validEmail=e=>/^\S+@\S+\.\S+$/.test(e);
function findInvite(code,email){for(const fid of Object.keys(ST.families)){const f=ST.families[fid];const inv=(f.invites||[]).find(i=>i.token===code);if(inv&&inv.exp>=ymd(new Date())&&inv.email.toLowerCase()===email.toLowerCase())return {fid,inv}}return null}
async function doLogin(){
 collectAuth();const a=ui.auth,email=a.data.lemail.trim().toLowerCase(),pw=document.getElementById('a-pw').value;
 const ac=ST.accounts.find(x=>x.email===email);let ok=false;
 try{if(ac){ok=(await hashPw(pw,ac.salt))===ac.hash}}catch(e){a.err=t('cryptoErr');renderAuth();return}
 if(!ok){a.err=t('badLogin');renderAuth();return}
 a.err='';ST.session={email};attach();persist();ui.tab=validTab(location.hash.slice(1))?location.hash.slice(1):'tracker';ui.date=ymd(new Date());render();
}
function regStep1(){
 collectAuth();const a=ui.auth,d=a.data;
 if(!d.pname){a.err=t('required');return renderAuth()}
 if(!validEmail(d.email)){a.err=t('badEmail');return renderAuth()}
 if(d.pw.length<8){a.err=t('pwShort');return renderAuth()}
 if(d.pw!==d.pw2){a.err=t('pwMismatch');return renderAuth()}
 if(ST.accounts.some(x=>x.email===d.email.toLowerCase())){a.err=t('emailTaken');return renderAuth()}
 if(d.code){if(!findInvite(d.code,d.email)){a.err=t('inviteBad');return renderAuth()}return finishReg()}
 a.err='';a.step=2;renderAuth();
}
async function finishReg(){
 collectAuth();const a=ui.auth,d=a.data,email=d.email.toLowerCase();
 let joined=d.code?findInvite(d.code,d.email):null;
 if(!joined&&(!d.cname||!d.dob)){a.err=t('required');return renderAuth()}
 let salt,hash;try{salt=Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b=>b.toString(16).padStart(2,'0')).join('');hash=await hashPw(d.pw,salt)}catch(e){a.err=t('cryptoErr');return renderAuth()}
 const mid=uid();let fid;
 if(joined){fid=joined.fid;const f=ST.families[fid];f.members.push({id:mid,name:d.pname,role:joined.inv.role,rel:d.rel,email});f.invites=f.invites.filter(i=>i.id!==joined.inv.id)}
 else{fid=uid();const cid=uid();ST.families[fid]={members:[{id:mid,name:d.pname,role:'parent',rel:d.rel,email}],invites:[],child:cid,children:[{id:cid,name:d.cname,dob:d.dob,sex:d.sex||'',custom:{},weights:[{id:uid(),date:ymd(new Date()),time:'',kg:+d.kg||8,by:d.pname}],meals:[],tastes:[]}]}}
 ST.accounts.push({email,name:d.pname,salt,hash,fid,mid,admin:email===ADMIN_EMAIL});
 ST.session={email};attach();a.data={};a.mode='login';a.step=1;a.err='';persist();ui.tab='tracker';ui.date=ymd(new Date());render();toast(t('saved'));
}
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const k=f.dataset.form;if(k==='login')doLogin();else if(k==='reg1')regStep1();else if(k==='reg2')finishReg()});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 switch(a){
  case 'amode':collectAuth();ui.auth.mode=b.dataset.v;ui.auth.step=1;ui.auth.err='';renderAuth();break;
  case 'aback':collectAuth();ui.auth.step=1;ui.auth.err='';renderAuth();break;
  case 'signout':ST.session=null;F=null;ui.tab='tracker';persist();closeModal();render();break;
  case 'dri':openDri();break;
  case 'rmmember':{if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t('yes');break}
   const x=S.members.find(y=>y.id===id);if(!x)break;const self=x.id===me().id;
   F.members=F.members.filter(y=>y.id!==id);ST.accounts=ST.accounts.filter(y=>!(y.fid===acct().fid&&y.mid===id));
   persist();if(self){ST.session=null;F=null}render();break}
 }
});
