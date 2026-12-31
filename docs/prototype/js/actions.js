/* Naya PH prototype — click/change handlers (A) and start-up. Loaded last on every page. */
function openM(fn,state={}){MS=Object.assign({},state);modal=fn;render()}
function closeM(){modal=null;MS={wf:MS.wf,pay:MS.pay,sm:MS.sm,am:MS.am,wv:MS.wv};render()}
/* Keep what she typed when the account form is drawn again */
function acKeep(){const v=S.appS.pv,f=v.f||(v.f={own:'me'});f.b=val('acb');f.no=val('acn');f.nm=val('acm');const r=document.getElementById('acr');if(r)f.r=r.value;f.ok=!!(document.getElementById('acc')||{}).checked}
const A={
  role:d=>{S.role=d.k;Object.keys(S.sub||{}).forEach(k=>{if(/^(vs|prl[QPZ])/.test(k))delete S.sub[k]});bellOpen=false;modal=null},
  tab:d=>{S.tab[S.role]=d.k;bellOpen=false},
  bell:()=>{bellOpen=!bellOpen;if(!bellOpen)S.notes.filter(n=>n.to===ctx()).forEach(n=>n.read=true)},
  guide:()=>{S.guide=!S.guide},
  go:d=>{const g=GUIDE[+d.i];S.role=g[2];
    if(g[2]==='pra'){if(g[4]==='signup'){S.praId=null;S.praAuth={stage:'welcome'}}else if(!S.praId||P_(S.praId).status!=='approved'){S.praId=S.lastPra&&P_(S.lastPra).status==='approved'?S.lastPra:'P1'}S.tab.pra=g[3]}
    if(g[2]==='worker'){if(g[3]==='salary'&&S.appS.stage==='home')S.appS.tab='salary';else if(S.appS.stage==='home')S.appS.tab='home'}
    if(g[2]==='employer'){if(g[4]==='signup'){S.employerId=null;S.empAuth={stage:'welcome'}}else if(!EMP_ACCTS().some(x=>x.id===S.employerId))S.employerId='E2'}
    if(g[2]!=='pra'&&g[2]!=='worker')S.tab[g[2]]=g[3]; if(g[5]){const[k,v]=g[5].split(':');S.sub=S.sub||{};S.sub[k]=v} modal=null},
  adv:d=>{S.date=d.k==='pay'?nextPayday():addDays(S.date,+d.k);engine();toast('Demo date: '+fmt(S.date))},
  reset:()=>{S=seed();S.role=PAGE_ROLE;MS={};modal=null;toast('Demo reset')},
  ovclose:(d,el,e)=>{if(e.target===el)closeM();return false},
  close:()=>{closeM();return false},
  fillOtp:d=>{const i=document.getElementById(d.k);if(i)i.value=OTP;return false},
  // PRA auth
  praStage:d=>{S.praAuth.stage=d.k;S.praAuth.err=0},
  empStage:d=>{S.empAuth=Object.assign(S.empAuth||{},{stage:d.k,err:0});if(d.k==='welcome')S.empAuth={stage:'welcome'}},
  empInvite:d=>{S.empAuth={stage:'signup',email:d.k,invited:1}},
  empInvExp:d=>{S.empAuth={stage:'invexp',email:d.k}},
  empInvExpGo:()=>{S.empAuth={stage:'signup',email:S.empAuth.email}},
  empSignup:()=>{const a=S.empAuth,e=val('ee').trim(),cc=val('ecc'),ph=val('eph').trim(),pw=val('ep');Object.assign(a,{email:e,phone:cc+' '+ph});
    if(!EMAIL_OK(e)){a.err='email';return}if(empByEmail(e)){a.err='taken';return}if(!PH_OK(ph)){a.err='ph';return}if(pw.length<8){a.err='short';return}
    if(a.invited){Object.assign(a,{pass:pw,cc,err:0,_skip:1});return A.empOtp()}Object.assign(a,{stage:'otp',pass:pw,cc,err:0});toast('Code sent to '+e)},
  empOtp:()=>{const a=S.empAuth;if(!a._skip&&val('eo')!==OTP){a.err=1;return}
    let e=S.employers.find(x=>x.pendingSignup&&x.email.toLowerCase()===a.email.toLowerCase());
    if(e)Object.assign(e,{pendingSignup:false,pass:a.pass,phone:a.phone});
    else{e={id:'E'+(S.employers.length+1),name:'',email:a.email,phone:a.phone,pass:a.pass,country:CTRY[a.cc]||'',at:nowTs()};S.employers.push(e)}
    notify('admin',`New employer account: ${eName(e)}`);S.employerId=e.id;S.empAuth={stage:'welcome'};S.tab.employer='workers';MS={};toast('Email verified. Your account is ready.')},
  empResend:()=>{S.empAuth.err=0;toast('New code sent to '+S.empAuth.email+'. The old code no longer works.')},
  empLogin:()=>{const e=val('le3').trim(),pw=val('lp3'),x=empByEmail(e);if(!x||(x.pass||'demo1234')!==pw){S.empAuth={stage:'login',email:e,err:1};return}S.employerId=x.id;S.empAuth={stage:'welcome'};S.tab.employer='workers';MS={};toast('Logged in as '+eName(x))},
  empFillLogin:d=>{const a=document.getElementById('le3'),b=document.getElementById('lp3');if(a)a.value=d.k;if(b)b.value='demo1234';return false},
  empForgot:()=>{const e=val('efe').trim();S.empAuth.email=e;if(!empByEmail(e)){S.empAuth.err=1;return}S.empAuth.err=0;S.empAuth.stage='esent'},
  empReset:()=>{const a=val('er1'),b=val('er2'),x=empByEmail(S.empAuth.email);if(a.length<8){S.empAuth.err='short';return}if(a!==b){S.empAuth.err='match';return}x.pass=a;S.empAuth={stage:'login',email:x.email,err:0};toast('Password updated. Please log in.')},
  empLogout:()=>{S.employerId=null;S.empAuth={stage:'welcome'};MS={}},
  praForgot:()=>{const e=val('pfe').trim().toLowerCase(),p=S.pras.find(x=>x.email.toLowerCase()===e);S.praAuth.email=e;if(!p){S.praAuth.err=1;return}S.praAuth.err=0;S.praAuth.stage='psent'},
  praReset:()=>{const a=val('pr1'),b=val('pr2'),p=S.pras.find(x=>x.email.toLowerCase()===S.praAuth.email);if(a.length<8){S.praAuth.err='short';return}if(a!==b){S.praAuth.err='match';return}p.pass=a;S.praAuth={stage:'login',email:p.email,err:0};toast('Password updated. Please log in.')},
  praResubmit:()=>{const p=P_(S.praId),f=MS.files||{};if(!PH_OK(val('rph'))){MS.err='ph';return}MS.err=0;if(!f.rdoc){toast('Upload the replacement document');return false}
    p.history=(p.history||[]).concat([{reason:p.reason,at:p.decidedAt,docs:p.docs,license:p.license,name:p.name,phone:p.phone}]);p.round=(p.round||1)+1;p.license=val('rl').trim()||p.license;p.name=val('rn').trim()||p.name;p.phone=val('rcc')+' '+val('rph').trim();p.waitAt=null;p.notes=[];p.docs=[f.rdoc];p.replaced=true;
    Object.assign(p,{status:'pending',at:nowTs(),submitted:S.date,reason:null,decidedAt:null,escAt:null});MS={};
    notify('admin',`${p.name} resubmitted after rejection (submission ${p.round}) — review the replacement document`);toast('Resubmitted · Pending Admin Approval')},
  praLogin:()=>{const e=val('le2').trim().toLowerCase(),pw=val('lp2'),p=S.pras.find(x=>x.email.toLowerCase()===e);if(!p||(p.pass||'demo1234')!==pw){S.praAuth={stage:'login',email:e,err:1};return}S.praId=p.id;S.praAuth={stage:'welcome'};S.tab.pra='dashboard';MS={};toast('Logged in as '+p.name)},
  praFillLogin:d=>{const a=document.getElementById('le2'),b=document.getElementById('lp2');if(a)a.value=d.k;if(b)b.value='demo1234';return false},
  praLogout:()=>{S.praId=null;S.praAuth={stage:'welcome'}},
  praSignup:()=>{const e=val('pe').trim();if(!/\S+@\S+\.\S+/.test(e)){toast('Enter a valid email');return false}S.praAuth={stage:'otp',email:e,pass:val('pp')||'demo1234'};toast('Code sent to '+e)},
  praResend:()=>{toast('New code sent to '+S.praAuth.email+'. The old code no longer works.')},
  praOtp:()=>{if(val('po')!==OTP){toast('Wrong code — use 123456');return false}S.praAuth.stage='company';S.praAuth.draft={};S.praAuth.docs={};toast('Email verified')},
  praSubmitCo:()=>{const a=S.praAuth,docs=a.docs||{};keepCo();if(!PH_OK(val('cph'))){a.err='ph';return}a.err=0;if(!docs.cdoc0){toast('Upload your DMW license');return false}const phone=val('ccc')+' '+val('cph').trim();
    if(a.fixId){const p=P_(a.fixId);Object.assign(p,{name:val('cn')||p.name,license:val('cl'),phone,status:'pending',at:nowTs(),submitted:S.date,docs:Object.values(docs),reason:null,escAt:null});notify('admin',`${p.name} resubmitted company verification`);S.praId=p.id;S.praAuth={stage:'welcome'};toast('Resubmitted. Naya reviews within 24 hours.');return}
    const id='P'+(S.pras.length+1+Math.floor(Math.random()*900));
    S.pras.push({pass:a.pass||'demo1234',at:nowTs(),id,name:val('cn')||'New agency',email:a.email,phone,license:val('cl'),logo:'',status:'pending',submitted:S.date,docs:Object.values(docs)});
    notify('admin',`${val('cn')} submitted company verification`);S.praId=id;S.lastPra=id;S.praAuth={stage:'welcome'};toast('Submitted. Naya reviews within 24 hours.')},
  // PRA workers
  wf:d=>{MS.wf=d.k},
  addWorker:()=>{openM(addWorkerModal,{step:1,up:[],wf:MS.wf});return false},
  sampleDocs:()=>{if(modal===resubModal){MS.files={contract:'Employment contract — signed.pdf',nid:'PhilSys ID front.jpg',pass:'Passport bio page.jpg'};render();return false}
    MS.up=[];upAdd([{name:'Contract — Joel Mercado.pdf',s:3},{name:'Contract — Princess Lopez.pdf',s:4},{name:'Contract photo — Angelica Dela Cruz p1.jpg',s:0,pages:['Contract photo — Angelica Dela Cruz p2.jpg','Contract photo — Angelica Dela Cruz p3.jpg']}]);return false},
  sampleFail:()=>{MS.up=[];upAdd([{name:'Contract — Joel Mercado.pdf',s:3},{name:'Contract — Princess Lopez.pdf',s:4,failOnce:true},{name:'Contract photo — Angelica Dela Cruz.jpg',s:0,unclear:true},{name:'Scan — contract.heic'}]);return false},
  sampleMixed:()=>{MS.up=[];upAdd([{name:'Contract — Joel Mercado.pdf',s:3},{name:'Contract — Ramon Castillo.pdf',s:1}]);return false},
  upRetry:d=>{const it=MS.up.find(x=>x.id==d.k);if(it)upStart(it);render();return false},
  upRemove:d=>{MS.up=MS.up.filter(x=>x.id!=d.k);render();return false},
  readContract:()=>{const ok=MS.up.filter(x=>x.st==='ok');let k=0;
    ok.forEach(x=>{if(x.s==null){const pool=SAMPLE_POOL.E1;x.s=pool[(S.workers.length+k++)%pool.length]}x.emp=SAMPLE_ALL()[x.s].emp});
    MS.step=2;render();
    setTimeout(()=>{if(modal!==addWorkerModal)return;
      if(upEmpCheck()){MS.step=1;render();return}
      const all=SAMPLE_ALL(),e=E_(ok[0].emp),cur=curOf(e)[0];
      MS.ws=ok.map((x,i)=>{const d=all[x.s],lw=W_LOW[i%3].concat(x.photo?['psn']:[]);return {_low:lw,_src:Object.assign({},d,{file:x.name,cur,_low:lw,photo:x.photo,np:1+x.pages.length}),src:x.name,email:'',name:d.name,psn:d.psn,passport:d.passport,position:d.position,salary:d.salary,cur,payday:d.payday,dob:d.dob,benef:d.benef,start:d.start,end:d.end,ppExp:d.ppExp,pt:'GCash',pa:'0917 555 01'+String(20+i).padStart(2,'0'),_t:{}}});
      MS.emp={name:e.name,type:e.type||'Corporate',regId:e.regId||'',email:'',rep:e.rep||'',address:e.address||'',contact:e.contact||'',_t:{},_low:['regId']};MS.empSrc=Object.assign({},MS.emp);
      MS.cur=0;MS.ed=false;MS.showDoc=false;MS.wide=1;MS.xw=1;MS.step=3;render();awCheck()},1400);return false},
  awGo:d=>{MS.cur=+d.k;MS.ed=false;MS.showDoc=false;render();const md=document.querySelector('.modal');if(md)md.scrollTop=0;return false},
  awEditT:()=>{MS.ed=!MS.ed;render();return false},
  awEdit:d=>{MS.ed=true;render();const f=document.querySelector(`[data-w="${d.k}"],[data-e="${d.k}"]`)||(d.k==='pt'?document.querySelector('[data-w="pa"]'):null);if(f)f.focus();return false},
  awDoc:()=>{MS.showDoc=!MS.showDoc;render();return false},
  awConfirm:()=>{const o=awCard(),er=awErrOf(MS.cur);
    if(Object.keys(er).length){o._all=true;if(!(Object.keys(er).length===1&&er.email))MS.ed=true;render();toast('Fix the highlighted fields first');const f=document.querySelector('.ferr:not(:empty)');if(f)f.closest('label')?.querySelector('input,select')?.focus();return false}
    o._ok=true;MS.ed=false;const n=MS.ws.length,order=[...Array(n+1).keys()],nx=order.find(j=>j>MS.cur&&!(j===0?MS.emp:MS.ws[j-1])._ok)??order.find(j=>!(j===0?MS.emp:MS.ws[j-1])._ok);
    MS.cur=nx==null?n+1:nx;render();const md=document.querySelector('.modal');if(md)md.scrollTop=0;return false},
  awFillEmp:d=>{MS.emp.email=d.k;render();awCheck();return false},
  awFillEm:d=>{const o=awCard();o.email=d.k;o._t=o._t||{};o._t.email=1;if(o._ok)o._ok=false;render();return false},
  submitWorker:()=>{const m=MS.emp;if(!awAllOk()){awCheck();return false}
    let e=awMatch(m);
    if(!e){const cty={AED:'UAE',SGD:'Singapore',SAR:'Saudi Arabia',HKD:'Hong Kong',QAR:'Qatar',KWD:'Kuwait',TWD:'Taiwan'}[MS.ws[0].cur]||'—';
      e={id:'E'+(S.employers.length+1),name:m.name.trim(),type:m.type,regId:m.regId.trim(),email:m.email.trim(),address:m.address,rep:m.rep,contact:m.contact,country:cty,pendingSignup:true};S.employers.push(e)}
    else if(!e.regId)e.pendingCo={name:m.name.trim(),type:m.type,regId:m.regId.trim(),address:m.address,rep:m.rep,contact:m.contact};
    srEnsure(e.country);
    const bid='B-'+Date.now().toString().slice(-6);
    for(const w of MS.ws){const id='W'+(S.seq.w++);
      S.workers.push({at:nowTs(),id,batch:bid,praId:S.praId,signupEmail:w.email.trim(),name:w.name,psn:w.psn,passport:w.passport,position:w.position,employerId:e.id,salary:+w.salary,cur:w.cur,payday:+w.payday,start:w.start,end:w.end,addedOn:S.date,docStatus:'pending',docs:[w.src||'Employment contract.pdf'],shield:'none',insurerId:null,plan:null,premium:null,policy:null,pStart:null,pEnd:null,app:null,reject:null,dob:w.dob,benef:w.benef,ppExp:w.ppExp,verifiedOn:null})}
    const n=MS.ws.length;
    notify('admin',`${P_(S.praId).name} sent ${n} placement${n>1?'s':''} for ${e.name} — Pending Admin Approval`);modal=null;MS={};toast(`${n} placement${n>1?'s':''} sent · Pending Admin Approval`)},
  worker:d=>{openM(workerModal,{id:d.id,wide:1,wf:MS.wf});return false},
  resubmit:d=>{const w=W_(d.id);if(w.docStatus==='rejected'){openM(wFixModal,{id:w.id,wide:1,files:{},f:{name:w.name,psn:w.psn,passport:w.passport,dob:w.dob,position:w.position,salary:w.salary,payday:w.payday,benef:w.benef||'',start:w.start,end:w.end,email:w.signupEmail||''},ef:(e=>({name:e.name,type:e.type,regId:e.regId,rep:e.rep,address:e.address,contact:e.contact,email:e.email}))(E_(w.employerId))});return false}w.shield='none';w.reject=null;modal=null;toast('Ready to apply for Naya Shield again')},
  resubSend:()=>{const w=W_(MS.id);w.docStatus='pending';w.at=nowTs();w.addedOn=S.date;w.reject=null;w.escAt=null;notify('admin',`${P_(w.praId).name} resubmitted ${w.name}'s documents`);modal=null;MS={};toast('Resubmitted to Naya')},
  // PRA insurance
  insProv:d=>{S.ins={provider:d.k,plan:S.ins.plan,sel:[]}},
  insPlan:d=>{S.ins.plan=+d.k;S.ins.sel=[]},
  selW:d=>{const s=S.ins.sel,i=s.indexOf(d.id);i<0?s.push(d.id):s.splice(i,1)},
  selAll:()=>{const elig=S.workers.filter(w=>w.praId===S.praId&&w.docStatus==='approved'&&['none','rejected','cancelled'].includes(w.shield)).map(w=>w.id);S.ins.sel=S.ins.sel.length===elig.length?[]:elig},
  insSend:()=>{const I=S.ins;for(const id of I.sel){const w=W_(id);Object.assign(w,{appliedAt:nowTs(),shield:'review',insurerId:I.provider,plan:I.plan,premium:null,reject:null})}
    notify('insurer:'+I.provider,`${I.sel.length} new Naya Shield application${I.sel.length>1?'s':''} from ${P_(S.praId).name}`);toast(`Sent ${I.sel.length} to ${I_(I.provider).name}`);S.sub=S.sub||{};S.sub.pins='apps';S.ins={provider:null,plan:null,sel:[]}},
  selPay:d=>{MS.pay=MS.pay||[];const i=MS.pay.indexOf(d.id);i<0?MS.pay.push(d.id):MS.pay.splice(i,1)},
  checkout:()=>{const ids=(MS.pay||[]).filter(id=>W_(id).shield==='approved');openM(checkoutModal,{ids,step:1,wf:MS.wf});return false},
  pmeth:d=>{MS.method=d.k;render();return false},
  pay:()=>{const tot=MS.ids.reduce((a,id)=>a+W_(id).premium,0);startAuth('pra',PTYPE[MS.method],tot);return false},
  sm:(d,el)=>{MS.sm=el.value},am:(d,el)=>{MS.am=el.value},
  copyCsv:d=>{try{navigator.clipboard.writeText(MS[d.k||'csv']).then(()=>toast('CSV copied'),()=>toast('Copy blocked by the browser'))}catch(e){toast('Copy blocked by the browser')}return false},
  policy:d=>{const keep={wf:MS.wf,pay:MS.pay};openM(policyModal,Object.assign(keep,{id:d.id,wide:1}));return false},
  polMode:d=>{MS.mode=d.k;MS.cgType=MS.cgType||'salary';render();return false},
  cgType:(d,el)=>{MS.cgType=el.value},
  cgSubmit:()=>{const w=W_(MS.id),t=MS.cgType,kind=t==='cancel'?'cancel':'endorse',reason=val('cg_reason').trim();
    let to=null,from=null;
    if(kind==='endorse'){to=val('cg_val').trim();if(!to){toast('Enter the new value');return false}from={salary:w.salary,plan:w.plan,name:w.name,benef:w.benef}[t];if(t==='salary'||t==='plan')to=+to;if(String(to)===String(from)){toast('That is the current value');return false}}
    if(!reason){toast('Add a reason');return false}
    const k=chgCalc(w,kind,t,to,S.date),id='CHG-'+String(S.seq.chg++).padStart(4,'0');
    S.changes.unshift({at:nowTs(),id,kind,field:kind==='cancel'?null:t,from,to,reason,wid:w.id,policy:w.policy,praId:w.praId,insurerId:w.insurerId,requested:S.date,eff:S.date,status:'pending',oldPrem:w.premium,newPrem:k.newPrem,rem:k.rem,amount:k.amount});
    const msg=`${kind==='cancel'?'Cancellation':'Endorsement'} request ${id}: ${w.name} (${w.policy})`;notify('insurer:'+w.insurerId,msg);notify('admin',msg);
    MS.mode='';toast('Request sent to '+I_(w.insurerId).name);render();return false},
  chgReview:d=>{openM(chgModal,{id:d.id,wide:1});return false},
  chgDecide:d=>{const c=S.changes.find(x=>x.id===MS.id),w=W_(c.wid),i=I_(c.insurerId);c.decided=S.date;
    if(d.k==='rejected'){c.status='rejected';c.note=val('cg_note')||'Not supported by documents';notify('pra:'+c.praId,`${i.name} rejected ${c.id} for ${w.name}: ${c.note}`);notify('admin',`${c.id} rejected by ${i.name}`)}
    else{c.status='approved';c.endNo=`${c.kind==='cancel'?'CAN':'END'}-${i.code}-2026-${String(S.seq.end++).padStart(4,'0')}`;
      if(c.kind==='cancel'){w.shield='cancelled';w.cancelledOn=c.eff;const tid='RF-'+String(S.seq.rf++).padStart(4,'0');S.tx.push({id:tid,d:S.date,type:'refund',praId:c.praId,insurerId:c.insurerId,amount:c.amount,wids:[w.id],chgId:c.id,method:'Back to original payment method',confirmed:true});c.refundRef=tid;notify('worker:'+w.id,`Your Naya Shield policy ${w.policy} was cancelled by your agency`)}
      else{if(c.field==='salary')w.salary=c.to;if(c.field==='plan')w.plan=c.to;if(c.field==='name')w.name=c.to;if(c.field==='benef')w.benef=c.to;w.premium=c.newPrem;
        if(c.amount){const tid='TX-'+(S.seq.tx++);S.tx.push({id:tid,d:S.date,type:'adjustment',praId:c.praId,insurerId:c.insurerId,amount:c.amount,wids:[w.id],chgId:c.id,method:c.amount>0?'Charged to payment method on file':'Back to original payment method',confirmed:true,orNo:c.amount>0?'OR-'+i.code+'-2026-'+(S.seq.or++):null});c.adjRef=tid}
        notify('worker:'+w.id,`Your Naya Shield policy was updated (${c.endNo})`)}
      notify('pra:'+c.praId,`${i.name} approved ${c.id} for ${w.name} — ${c.endNo}${c.amount?' · '+chgFmt(c):''}`);notify('admin',`${c.id} approved by ${i.name} (${c.endNo})`)}
    modal=null;MS={};toast(c.id+' '+c.status)},
  confirmPay:d=>{modal=null;MS={};const x=S.tx.find(t=>t.id===d.id),i=I_(x.insurerId);x.confirmed=true;x.confOn=S.date;x.orNo='OR-'+i.code+'-2026-'+(S.seq.or++);notify('pra:'+x.praId,`${i.name} confirmed payment ${x.id} · official receipt ${x.orNo}`);notify('admin',`${i.name} confirmed ${x.id} (${x.orNo})`);toast('Receipt '+x.orNo+' issued')},
  rmon:(d,el)=>{MS[el.dataset.k]=el.value;MS.rday=null},
  rday:d=>{MS.rday=MS.rday===d.k?null:d.k},
  seg:d=>{S.sub=S.sub||{};S.sub[d.g]=d.k;if(d.g==='vsF')S.sub.vsP=1;if(d.g==='prlF')S.sub.prlP=1},
  perSel:(d,el)=>{S.per=S.per||{};S.per[S.role]=el.value;MS.rday=null},
  goIns:d=>{modal=null;MS={};S.tab.pra='insurance';S.sub=S.sub||{};S.sub.pins=d.k},
  authNext:()=>{const a=MS.auth;a.err='';
    if(a.stage==='s1'){
      if(a.type==='dd'&&!a.mandate){if(!document.getElementById('aAgree')?.checked){a.err='Tick the box to authorise the mandate.';render();return false}a.max=+val('aMax')||0;if(a.max<a.amt){a.err=`The limit must be at least this payment (${usd(a.amt)}).`;render();return false}a.acct=document.querySelector('.authb input[readonly]')?.value||'Company account'}
      if(a.type==='dd'&&a.mandate&&a.amt>a.mandate.max){a.err=`This payment (${usd(a.amt)}) is above your mandate limit of ${usd(a.mandate.max)}. Choose another method.`;render();return false}
      if(a.type==='bank')a.bank=val('aBank');if(a.type==='card')a.card=val('aCard');
      if(a.type==='qr'||a.type==='bill'){authDone();return false}
      a.stage='s2';render();return false}
    if(val('aotp')!==OTP){a.err='Wrong code. Use 123456 in this demo.';render();return false}
    authDone();return false},
  authFail:()=>{const a=MS.auth;a.stage='failed';a.err=a.type==='qr'||a.type==='bill'?'The payment wasn’t received in time.':'Your bank declined this payment.';if(MS.ctx==='emp')MS.ids.forEach(id=>{const c=S.cycles.find(x=>x.id===id);c.lastFail={at:nowTs(),method:MS.method}});render();return false},
  authRetry:()=>{MS.auth.stage='s1';MS.auth.err='';render();return false},
  authChange:()=>{MS.auth=null;MS.step=MS.ctx==='pra'?1:'method';render();return false},
  commPay:d=>{S.comm[d.g+'|'+d.id+'|'+d.k]={status:'paid',paidOn:S.date};notify('admin',`${d.g==='ins'?I_(d.id).name:R_(d.id).name} paid Naya’s commission for ${monName(d.k)} — confirm received`);toast('Marked as paid')},
  commRecv:d=>{const k=d.g+'|'+d.id+'|'+d.k;S.comm[k]=Object.assign(S.comm[k]||{},{status:'received',recvOn:S.date});notify((d.g==='ins'?'insurer:':'remit:')+d.id,`Naya confirmed your commission payment for ${monName(d.k)}`);toast('Commission received')},
  commRemind:d=>{notify((d.g==='ins'?'insurer:':'remit:')+d.id,`Reminder: Naya’s commission for ${monName(d.k)} is due`);toast('Reminder sent')},
  pmRemove:d=>{S.pm=S.pm.filter(p=>p.id!==d.id);toast('Payment method removed')},
  mdCancel:d=>{const m=S.mandates.find(x=>x.id===d.id);m.status='cancelled';S.pm=S.pm.filter(p=>!(p.emp===m.emp&&p.type==='dd'));toast('Mandate cancelled')},
  agView:d=>{openM(agencyModal,{id:d.id,wide:1});return false},
  collView:d=>{openM(collModal,{id:d.id,wide:1});return false},
  compView:d=>{openM(compModal,{id:d.id,wide:1});return false},
  premView:d=>{openM(premModal,{id:d.id});return false},
  trView:d=>{openM(trModal,{id:d.id});return false},
  cycView:d=>{openM(cycModal,{id:d.id});return false},
  slipNew:()=>{const ws=empWs().filter(w=>slipMonths(w.id).length),cs=ws.map(w=>cycOf(w.id,slipMonths(w.id)[0])),c=cs.find(x=>!slipOf(x))||cs[0];if(!c)return false;openM(slipFormModal,{wide:1,slip:slipStart(c)});return false},
  slipAdd:d=>{MS.slip.lines.push({kind:d.k,item:SLIP_ITEMS[d.k][0],amount:''});MS.err='';render();return false},
  slipDel:d=>{MS.slip.lines.splice(+d.i,1);render();return false},
  slipBack:()=>{MS.step='build';render();return false},
  slipNext:()=>{const ls=MS.slip.lines,c=cycOf(MS.slip.wid,MS.slip.ym),base=baseOf(c);for(const l of ls){if(l.item==='__new'&&!(l.custom||'').trim()){MS.err='Type a name for each new item.';render();return false}if(!(+l.amount>0)){MS.err='Enter an amount more than 0 on each line, or remove the line.';render();return false}}
    if(slipCap(base,slipTot(base,ls))){MS.err='Deductions can’t be more than half of the salary.';render();return false}MS.err='';MS.step='review';render();return false},
  slipView:d=>{openM(slipModal,{id:d.id});return false},
  lrow:d=>{openM(lrowModal,{i:+d.i});return false},
  // admin
  praKeep:d=>{const p=P_(d.id),n=val('an').trim();if(!n){toast('Add a note, e.g. who you called');return false}p.waitAt=nowTs();p.notes=(p.notes||[]).concat([{at:nowTs(),text:n}]);modal=null;MS={};toast('Kept pending · Waiting for agency reply')},
  praDecide:d=>{const p=P_(d.id),r0=val('ar'),n=val('an').trim();if(d.k==='rejected'&&r0==='Other'&&!n){toast('Add a note for the agency');return false}p.reason=d.k==='rejected'?(r0==='Other'?n:(r0||'Documents unclear')):null;p.waitAt=null;p.status=d.k;p.decidedAt=nowTs();modal=null;MS={};notify('pra:'+p.id,d.k==='approved'?'Your agency is verified. Welcome to Naya!':'Your verification was rejected: '+p.reason+'. Fix it and resubmit.');toast(`${p.name} ${d.k}`)},
  wv:d=>{MS.wv=d.k},
  wview:d=>{openM(wModal,{id:d.id,wide:1});return false},
  ofwInvite:d=>{const w=W_(d.id),exp=d.k==='exp'||invExpired(invAt(w));S.appS={stage:exp?'invexp':'register',inv:exp?0:1,email:w.signupEmail.toLowerCase(),tab:'home',kyc:{psn:''}}},
  invResend:d=>{const w=W_(d.id);if(d.k==='e'){const e=E_(w.employerId);e.invAt=S.date;toast(`Invite sent again to ${e.email}.`)}else{w.inv={at:S.date,n:(w.inv?.n||1)+1};toast(`Invite sent again to ${w.signupEmail}.`)}},
  invChange:d=>{openM(invEmailModal,{id:d.id,k:d.k});return false},
  invBack:()=>{openM(workerModal,{id:MS.id,wide:1});return false},
  invSave:()=>{const w=W_(MS.id),E=MS.k==='e',e=E_(w.employerId),v=val('nie').trim();MS.v=v;
    if(!EMAIL_OK(v)){MS.err='Enter a valid email';return}
    if(E){if(S.employers.some(x=>x!==e&&(x.email||'').toLowerCase()===v.toLowerCase())){MS.err='This email is already used by another employer account. Use a different email, or contact Naya Admin.';return}e.email=v;e.contact=e.contact;e.invAt=S.date}
    else{const st=acctOf('w',{psn:w.psn,email:v}).st;
      if(st==='both'){MS.err='This PhilSys number and email belong to different accounts. Contact Naya Admin.';return}
      if(st==='idOther'){MS.err='This PhilSys number is already registered with a different email. Use the email on that account, or contact Naya Admin.';return}
      if(st==='emailOther'||S.workers.some(x=>x!==w&&(x.signupEmail||'').toLowerCase()===v.toLowerCase())){MS.err='This email is already used by another worker account. Use a different email, or contact Naya Admin.';return}
      w.signupEmail=v;w.inv={at:S.date,n:(w.inv?.n||1)+1}}
    toast(`Invite sent to ${v}.`);openM(workerModal,{id:w.id,wide:1});return false},
  idMisOpen:d=>{openM(idMisModal,{id:d.id,wide:1});return false},
  idMisChg:()=>{const w=W_(MS.id),m=w.idMis;delete w.idMis;const rs='Worker details don’t match the contract — PhilSys number · ID check shows '+m.psn;decideW(w,'rejected',rs);w.flags={psn:''};modal=null;MS={};toast(`${w.name} sent back · Needs Changes`)},
  idMisDisc:()=>{const w=W_(MS.id),m=w.idMis;delete w.idMis;w.disc=(m.email||'').toLowerCase();const u=S.users[w.disc];if(u&&u.wid===w.id)u.wid=null;notify('pra:'+w.praId,`Naya disconnected the account ${m.email} from ${w.name}’s placement. Check the worker’s email and send a new invite.`);modal=null;MS={};toast('Account disconnected')},
  demoSignup:d=>{const w=W_(d.id);if(d.k==='w'){const em=w.signupEmail.toLowerCase();S.users[em]={pass:'demo1234',wid:w.id,kyc:true,psn:w.psn,phones:[{n:'+63 917 555 0'+String(100+Math.floor(Math.random()*800)),v:false,main:true}]};w.app={email:em,remitPct:100,wallet:'GCash •••• '+(1000+Math.floor(Math.random()*9000)),linked:S.date}}else{E_(w.employerId).pendingSignup=false}toast('Demo: signed up')},
  wDecline:d=>{openM(wDeclModal,{id:d.id});return false},
  wDeclBack:d=>{openM(wModal,{id:d.id,wide:1});return false},
  wDeclSend:()=>{const w=W_(MS.id),r=val('dr')||DECL_REASONS[0],note=val('drn').trim();if(r==='Other'&&!note){toast('Add a note for the agency');return false}
    const rs=r==='Other'?note:(note?r+' — '+note:r);modal=null;MS={};decideW(w,'declined',rs);toast(`${w.name} rejected`)},
  wFixSend:()=>{const w=W_(MS.id),f=MS.f,er={};['name','psn','passport','dob','position','salary','payday','start','end','email'].forEach(k=>{f[k]=val('fx_'+k)});f.benef=val('fx_benef');
    ['name','psn','passport','dob','position','salary','payday','start','end','email'].forEach(k=>{if(!String(f[k]??'').trim())er[k]='Required'});
    if(!er.email&&!EMAIL_OK(f.email))er.email='Enter a valid email';if(!er.payday&&!(+f.payday>=1&&+f.payday<=31))er.payday='Payday must be 1–31';if(!er.salary&&!(+f.salary>0))er.salary='Enter an amount above 0';if(!er.end&&f.start&&f.end<=f.start)er.end='Contract end must be after contract start';
    const e=E_(w.employerId),ef=MS.ef,lock=empLocked(e);if(!lock){['name','type','regId','rep','address','contact','email'].forEach(k=>{ef[k]=val('fe_'+k)});['name','regId','rep','address','contact','email'].forEach(k=>{if(!String(ef[k]??'').trim())er['e_'+k]='Required'});if(!er.e_email&&!EMAIL_OK(ef.email))er.e_email='Enter a valid email'}
    if(Object.keys(er).length){MS.err=er;toast('Fix the highlighted fields first');return false}
    if(!lock)Object.assign(e,{name:ef.name,type:ef.type,regId:ef.regId,rep:ef.rep,address:ef.address,contact:ef.contact,email:ef.email.trim()});
    Object.assign(w,{name:f.name,psn:f.psn,passport:f.passport,dob:f.dob,position:f.position,salary:+f.salary,payday:+f.payday,benef:f.benef,start:f.start,end:f.end,signupEmail:f.email.trim()});if(MS.files?.contract)w.docs=[MS.files.contract];
    w.oldReason=w.reject;w.resub=true;w.flags=null;w.docStatus='pending';w.at=nowTs();w.reject=null;w.escAt=null;let more=0;
    if(!lock){const eFix=k=>k.startsWith('e_'),ERX=/Employer details don’t match the contract — [^·]*(· Contract says [A-Z]{2}-\d+)?/;
      S.workers.filter(x=>x.id!==w.id&&x.employerId===e.id&&x.docStatus==='rejected'&&Object.keys(x.flags||{}).some(eFix)).forEach(x=>{
        const wk=Object.keys(x.flags).filter(k=>!eFix(k));
        if(!wk.length){x.oldReason=x.reject;x.resub=true;x.flags=null;x.docStatus='pending';x.at=nowTs();x.reject=null;more++}
        else{x.flags=Object.fromEntries(wk.map(k=>[k,x.flags[k]]));x.reject=(x.reject||'').replace(ERX,'').replace(/\s*·\s*·\s*/g,' · ').replace(/^\s*·\s*|\s*·\s*$/g,'')}})}
    notify('admin',`${P_(w.praId).name} resubmitted ${w.name}'s placement`+(more?` and ${more} more with ${e.name}`:''));modal=null;MS={};toast('Sent to Naya again'+(more?` · ${more+1} placements updated`:''))},
  dTab:d=>{MS.dt=d.k},
  chip:d=>{const n=document.getElementById('wrn');if(n)MS.note=n.value;MS.ch=MS.ch||new Set();MS.ch.has(d.k)?MS.ch.delete(d.k):MS.ch.add(d.k)},
  sbOpen:()=>{MS.sb=1;MS.ch=MS.ch||new Set()},sbClose:()=>{MS.sb=0},
  wDecide:d=>{const w=W_(d.id),e=E_(w.employerId);let rs='';
    if(d.k==='rejected'){const ch=MS.ch||new Set(),note=val('wrn');if(!ch.size){toast('Choose what needs to change');return false}if(ch.has('Other')&&!note.trim()){toast('Add a note for the agency');return false}rs=chipReason(ch,note);w.flags=Object.fromEntries([...WF_W,...WF_E].filter(([k])=>ch.has(k)).map(([k])=>[k,'']))}
    if(d.k==='approved'&&!empConfOn(e))e.confirmedOn=S.date;
    modal=null;const ch=MS.ch||new Set(),note=val('wrn')||'';MS={};decideW(w,d.k,rs);let more=0;
    if(d.k==='rejected'&&WF_E.some(([k])=>ch.has(k))){const ek=new Set([...ch].filter(k=>k.startsWith('e_'))),ers=chipReason(ek,'');
      S.workers.filter(x=>x.id!==w.id&&x.employerId===e.id&&x.docStatus==='pending').forEach(x=>{x.docStatus='rejected';x.decidedAt=nowTs();x.resub=false;x.reject=ers;x.flags=Object.fromEntries([...ek].map(k=>[k,'']));more++});
      if(more)notify('pra:'+w.praId,`${more} more placement${more>1?'s':''} with ${e.name} need changes — ${ers}`)}
    toast(d.k==='approved'?`${w.name} approved`:`${w.name} sent back · Needs Changes`+(more?` · ${more} more with this employer`:''))},
  wvSel:(d,el)=>{el.checked?WVSEL.add(d.id):WVSEL.delete(d.id)},
  wvSelG:(d,el)=>{S.workers.filter(w=>w.docStatus==='pending'&&wvBatch(w)===d.k).forEach(w=>el.checked?WVSEL.add(w.id):WVSEL.delete(w.id))},
  wvAppSel:()=>{const ws=[...WVSEL].map(W_);ws.forEach(w=>decideW(w,'approved'));toast(`${ws.length} placement${ws.length>1?'s':''} approved`)},
  wvRejSel:()=>{openM(wvRejModal,{});return false},
  wvRejDo:()=>{const r=val('wr'),note=val('wrn').trim();if(r==='Other'&&!note){MS.err='Add a note for the agency.';MS.r=r;MS.note=note;render();return false}
    const rs=r==='Other'?note:(note?r+' — '+note:r),ws=[...WVSEL].map(W_);ws.forEach(w=>decideW(w,'rejected',rs));modal=null;MS={};toast(`${ws.length} sent back · Needs Changes`)},
  case:d=>{openM(caseModal,{id:d.id,wide:1});return false},
  ck:(d,el)=>{const c=S.claims.find(x=>x.id===MS.id);c.checks[d.k]=el.checked;render();return false},
  caseAct:d=>{const c=S.claims.find(x=>x.id===MS.id),w=W_(c.wid);
    if(d.k==='investigate'){c.status='investigating';c.invAt=nowTs();c.timeline.push([S.date,'Naya started investigation']);notify('worker:'+w.id,`Naya is checking your case ${c.id}`)}
    if(d.k==='verify'){c.status='verified';c.verifiedAt=nowTs();c.timeline.push([S.date,`Verified by Naya; ${I_(c.insurerId).name} told to pay ${mw(w,c.payout)}`]);notify('insurer:'+c.insurerId,`Case ${c.id} verified — pay ${mw(w,c.payout)} to ${w.name}`);notify('pra:'+c.praId,`Case ${c.id} verified for ${w.name}`);notify('worker:'+w.id,`Your case ${c.id} is verified. Payment is on the way.`)}
    if(d.k==='reject'){c.status='rejected';c.timeline.push([S.date,'Rejected by Naya after investigation']);notify('pra:'+c.praId,`Case ${c.id} rejected`)}
    render();return false},
  collUpd:d=>{const c=S.claims.find(x=>x.id===d.id),st=val('cs_'+d.id),amt=+val('cr_'+d.id)||0;modal=null;MS={};
    if(st!==c.collection){c.collection=st;c.timeline.push([S.date,'Collections: '+st])}
    if(amt>0){const w=W_(c.wid);c.recovered+=amt;S.tx.push({id:'TX-'+(S.seq.tx++),d:S.date,type:'recovery',praId:c.praId,insurerId:c.insurerId,amount:uw(w,amt),lc:mw(w,amt),wids:[c.wid],claimId:c.id});c.timeline.push([S.date,`Recovered ${mw(w,amt)} from employer`]);notify('insurer:'+c.insurerId,`${mw(w,amt)} recovered on ${c.id}`)}
    notify('pra:'+c.praId,`Recovery update on ${c.id}: ${st}`);toast('Recovery updated')},
  // insurer
  insPick:(d,el)=>{S.insurerId=el.value},
  review:d=>{openM(reviewModal,{id:d.id,wide:1});return false},
  insDecide:d=>{const w=W_(MS.id);w.insDecidedAt=nowTs();if(d.k==='approved'){w.shield='approved';w.approvedAt=nowTs();w.premium=premiumFor(w.plan,uw(w,w.salary));notify('pra:'+w.praId,`${I_(w.insurerId).name} approved ${w.name} at ${usd(w.premium)} — ready for payment`)}
    else{w.shield='rejected';w.reject=val('rr');notify('pra:'+w.praId,`${I_(w.insurerId).name} rejected ${w.name}: ${w.reject}`)}
    modal=null;MS={};toast(`${w.name} ${d.k}`)},
  disburse:d=>{openM(disburseModal,{id:d.id});return false},
  doDisburse:()=>{const c=S.claims.find(x=>x.id===MS.id),w=W_(c.wid),acct=claimDest(w).acct;c.status='compensated';c.compAt=nowTs();c.dest=acct;c.timeline.push([S.date,`${I_(c.insurerId).name} paid ${destAmt(w,c.payout)} to ${acct}`]);
    S.tx.push({id:'TX-'+(S.seq.tx++),d:S.date,type:'compensation',praId:c.praId,insurerId:c.insurerId,amount:uw(w,c.payout),lc:mw(w,c.payout),wids:[c.wid],claimId:c.id,method:acct});
    notify('worker:'+w.id,`You received ${destAmt(w,c.payout)} from Naya Shield in ${acct}`);notify('pra:'+c.praId,`${w.name} received ${mw(w,c.payout)} compensation (${c.id})`);notify('admin',`${c.id} compensated — collections can start recovery`);
    MS.step='done';render();return false},
  // remittance
  credit:d=>{modal=null;MS={};creditTransfer(S.transfers.find(x=>x.id===d.id));toast('Credited to PH account')},
  // employer
  empPick:(d,el)=>{S.employerId=el.value},
  remPick:(d,el)=>{S.remitId=el.value},
  payCycle:d=>{const c=S.cycles.find(x=>x.id===d.id);openM(remitModal,{ids:[c.id],amts:{[c.id]:remLeft(c)},single:1,step:'amount',wide:1,prl:MS.prl});return false},
  rprov:d=>{MS.prov=d.k;render();return false},
  rmeth:d=>{MS.method=d.k;MS.mtype=d.t;render();return false},
  rstep:d=>{MS.step=d.k;render();return false},
  rpay:()=>{const pr=R_(MS.prov),tot=MS.ids.reduce((a,id)=>a+MS.amts[id],0),Rt=RATE[curW(W_(S.cycles.find(c=>c.id===MS.ids[0]).wid))];startAuth('emp',ETYPE[MS.mtype]||'bank',r2(tot+pr.fee*Rt*MS.ids.length));return false},
  shortPay:d=>{const i=document.getElementById('ramt');if(i)i.value=d.v;return false},
  doPay:()=>{const id=MS.ids[0];MS.amts[id]=Math.max(0,+val('ramt')||0);MS.step='provider';render();return false},
  selPrl:d=>{MS.prl=MS.prl||[];const i=MS.prl.indexOf(d.id);i<0?MS.prl.push(d.id):MS.prl.splice(i,1)},
  selPrlAll:()=>{const ids=empWs().map(w=>w.id),due=S.cycles.filter(c=>ids.includes(c.wid)&&payable(c)).map(c=>c.id);MS.prl=(MS.prl||[]).length===due.length?[]:due},
  payBulk:()=>{const ids=(MS.prl||[]).filter(id=>{const c=S.cycles.find(x=>x.id===id);return c&&payable(c)});const amts={};ids.forEach(id=>amts[id]=remLeft(S.cycles.find(c=>c.id===id)));openM(remitModal,{ids,amts,step:'provider',wide:1});return false},
  sendSlip:()=>{const sl=MS.slip,w=W_(sl.wid),c=cycOf(sl.wid,sl.ym);
    if(nothingPaid(c)){const L=sl.lines.map(l=>({kind:l.kind,item:lblOf(l),amount:r2(+l.amount)}));const was=c.salary;if(c.base==null)c.base=c.salary;c.adj=L.length?{lines:L}:null;setSalary(c,slipTot(c.base,L).net);tellPay(c,was)}
    const upd=slipSave(c);modal=null;MS={};toast(upd?`Updated payslip sent to ${w.name}.`:`Payslip sent to ${w.name}.`)},
  // worker app
  lang:d=>{S.lang=d.k},
  appStage:d=>{S.appS.stage=d.k;S.appS.err=0;S.appS.unv=false;if(d.k==='home')S.appS.tab='home'},
  appReg:()=>{const e=val('ae').trim().toLowerCase();if(!/\S+@\S+\.\S+/.test(e))return false;{const er=!S.appS.inv&&S.users[e]?'reg_used':val('ap').length<8?'rs_short':0;if(er){Object.assign(S.appS,{email:e,pass:val('ap'),err:er});return}}if(S.appS.inv){S.appS={stage:'phone',inv:1,email:e,pass:val('ap'),ph:{step:'enter',cc:app().cc},tab:'home',kyc:S.appS.kyc||{}};return}S.appS={stage:'otp',email:e,pass:val('ap'),tab:'home',kyc:S.appS.kyc}},
  appResend:()=>{S.appS.err=0;toast(t('resent_a')+S.appS.email+t('resent_b'))},
  appOtp:()=>{if(val('ao')!==OTP){S.appS.err=1;return}S.appS={stage:'phone',email:S.appS.email,pass:S.appS.pass,ph:{step:'enter',cc:app().cc},tab:'home',kyc:S.appS.kyc||{}}},
  appLogin:()=>{const e=val('le').trim().toLowerCase(),u=S.users[e];if(!u||u.pass!==val('lp')){S.appS.err=1;S.appS.email=e;return}
    S.appS={stage:'home',email:e,wid:u.wid,tab:'home',kyc:{psn:S.appS.kyc?.psn||''}}},
  useId:d=>{const w=W_(d.id);if(S.appS.stage!=='kyc'){S.appS={stage:'register',email:(w.signupEmail||w.name.toLowerCase().replace(/\s+/g,'.')+'@gmail.com').toLowerCase(),tab:'home',kyc:{psn:w.psn}};toast('Create the account, then this ID fills in at KYC')}else{S.appS.kyc=Object.assign(S.appS.kyc||{},{psn:w.psn})}},
  appAs:d=>{const u=S.users[d.k];S.appS={stage:'home',email:d.k,wid:u.wid,tab:'home'}},
  appOut:()=>{S.appS={stage:'welcome',tab:'home'}},
  appGoogle:d=>{const e=(d.k||val('ge')).trim().toLowerCase();if(!/\S+@\S+\.\S+/.test(e))return false;let u=S.users[e];
    if(!u){S.appS={stage:'phone',g:1,email:e,ph:{step:'enter',cc:app().cc},tab:'home',kyc:{psn:S.appS.kyc?.psn||''}};return}
    u.google=true;S.appS={stage:'home',email:e,wid:u.wid,tab:'home',kyc:{psn:S.appS.kyc?.psn||''}}},
  appGRec:()=>{toast('Opens Google Account Recovery (accounts.google.com/signin/recovery)');return false},
  appForgot:()=>{const e=val('fe').trim().toLowerCase();S.appS.email=e;if(!S.users[e]){S.appS.err=1;return}S.appS.err=0;S.appS.stage='sent'},
  appReset:()=>{const a=val('rp1'),b=val('rp2');if(a.length<8){S.appS.err='rs_short';return}if(a!==b){S.appS.err='rs_match';return}
    S.users[S.appS.email].pass=a;S.appS={stage:'login',email:S.appS.email,tab:'home',err:0};toast(t('rs_ok'))},
  regPhone:()=>{const a=S.appS,cc=val('pcc'),num=val('pno');a.ph.cc=cc;a.ph.num=num;const e=phCheck(a.email,cc,num);if(e){a.ph.err=e;return}
    S.users[a.email]={pass:a.g?null:(a.pass||'demo1234'),google:!!a.g,wid:null,kyc:false,phones:[{n:cc+' '+num.trim(),v:false,main:true}]};S.appS={stage:'created',email:a.email,wid:null,tab:'home',kyc:a.kyc||{}}},
  phAdd:()=>{S.appS.pv={view:'add',cc:app().cc}},
  /* Profile page: open a row, go back one level */
  pfOpen:d=>{const a=S.appS;if(d.k==='job'&&!jpBegun(S.users[a.email])){a.stage='job';a.jp={n:1};return}a.pv={view:d.k}},
  /* Job profile (js/job-profile.js) */
  jpKind:d=>{const p=jpOf(S.users[S.appS.email]);if(p.kind!==d.k)Object.assign(p,{kind:d.k,jobs:[],field:'',titles:[],skills:[]});S.appS.jp.all=0;S.appS.jp.err=0},
  jpField:d=>{const p=jpOf(S.users[S.appS.email]);if(p.field!==d.v)Object.assign(p,{field:d.v,titles:[],skills:[]});S.appS.jp.err=0},
  jpTi:d=>{const l=jpOf(S.users[S.appS.email]).titles,i=l.indexOf(d.v);if(i>=0)l.splice(i,1);else if(l.length>2){toast(t('jp_t3'));return}else l.push(d.v);S.appS.jp.err=0},
  jpCn:d=>{jpOf(S.users[S.appS.email]).ct[d.k]='n';S.appS.jp.err=0},
  jpCf:d=>{const a=S.appS,p=jpOf(S.users[a.email]),pf=a.stage!=='job'||!!(a.jp&&a.jp.cf&&a.jp.cf.pf),k=d.k==='x'?'x'+Date.now():d.k,x=/^e\d/.test(k)?p.edu[+k.slice(1)]:k==='en'?null:p.ct[k]==='n'?null:p.ct[k],du=jpDuties(p).find(y=>y.k===k)||jpDu(k);if(pf){a.stage='job';a.jp={n:4}}a.jp.cf={k,pf,old:!!x,err:0,f:x?{...x}:{ty:du?du.ty:''}}},
  jpCfX:()=>{const a=S.appS,pf=a.jp.cf.pf;a.jp.cf=null;a.jp.err=0;if(pf){a.stage='home';a.tab='acc';a.pv={view:'certs'};a.jp=null}},
  jpCfD:()=>{const c=jpCfKeep();if(/^e(n|\d+)$/.test(c.k))c.f={...JP_SAMPLE_PRO.edu[0]};else c.f={...JP_SAMPLE_CT,ty:c.f.ty||'BNSP competency certificate'};c.err=0},
  jpCfS:()=>{const c=jpCfKeep(),f=c.f,p=jpOf(S.users[S.appS.email]),ed=/^e(n|\d+)$/.test(c.k);c.err=ed?(!f.sc?'ct_e_sc':!f.wh?'ct_e_wh':!/^(19|20)\d\d$/.test(f.yr)||f.yr>S.date.slice(0,4)?'ct_e_yr':''):!f.file?'ct_e_f':!f.ty?'ct_e_ty':!f.no?'ct_e_no':!f.iss||f.iss>S.date?'ct_e_iss':f.exp&&f.exp<=f.iss?'ct_e_exp':'';if(c.err)return;delete f.by;delete f.at;if(c.k==='en')p.edu.push(f);else if(ed)p.edu[+c.k.slice(1)]=f;else p.ct[c.k]=f;A.jpCfX();toast(t('saved'))},
  jpCfR:()=>{const c=S.appS.jp.cf,p=jpOf(S.users[S.appS.email]);if(/^e\d/.test(c.k))p.edu.splice(+c.k.slice(1),1);else if(/^x\d/.test(c.k))delete p.ct[c.k];else p.ct[c.k]='n';A.jpCfX()},
  /* past jobs: open, close, tap, demo fill */
  jpXo:d=>{const p=jpOf(S.users[S.appS.email]),pro=p.kind==='pro',o=d.k==='n'?null:p.exp[+d.k],x=o?JSON.parse(JSON.stringify(o)):{job:pro?p.titles[0]||'':p.jobs[0]||'dh',at:'idn'};if(pro)x.job=JP_JOB[x.job]?jpN(JP_JOB,x.job):x.job;else if(!JP_JOB[x.job])x.job=p.jobs[0]||'dh';S.appS.jp.xf={i:d.k,x,err:0}},
  jpXq:()=>{S.appS.jp.xf=null;S.appS.jp.err=0},
  jpXt:d=>{const f=jpXfKeep(),x=f.x;if(d.k==='do'||d.k==='care'){const l=x[d.k]||(x[d.k]=[]),i=l.indexOf(d.v);i<0?l.push(d.v):l.splice(i,1)}else if(d.k==='now'){x.now=x.now?0:1;if(x.now){x.to='';x.why=''}}else x[d.k]=x[d.k]===d.v?'':d.v;f.err=0},
  jpXf:()=>{const f=jpXfKeep(),p=jpOf(S.users[S.appS.email]),k=xpKind(p,f.x);f.x=k==='pro'?{...JP_SAMPLE_PRO.exp[0],job:f.x.job||'Software developer'}:k==='home'?{...JSON.parse(JSON.stringify(JP_SAMPLE.exp[0])),job:f.x.job}:{job:f.x.job,co:'PT Contoh Baja',at:'idn',from:'2022-01',now:1,do:JP_JS[f.x.job].slice(0,2)};f.err=0},
  jpMt:()=>{const a=S.appS;a.stage='home';a.tab='acc';a.pv={view:'match'}},
  jpCk:d=>{const c=S.users[S.appS.email].mt.ck;c[d.k]=c[d.k]?0:1},
  jpStart:()=>{const a=S.appS,u=S.users[a.email];a.unv=false;a.stage='job';a.jp={n:jpNext(u)||1}},
  jpOpen:d=>{S.appS.stage='job';S.appS.jp={n:+d.k,edit:1}},
  jpAll:()=>{S.appS.jp.all=1},
  jpTog:d=>{const p=jpOf(S.users[S.appS.email]),l=p[d.k],i=l.indexOf(d.v);i<0?l.push(d.v):l.splice(i,1);S.appS.jp.err=0},
  jpSet:d=>{jpOf(S.users[S.appS.email])[d.k]=d.v;S.appS.jp.err=0},
  jpLv:(d,el)=>{jpOf(S.users[S.appS.email]).langs[el.dataset.jpl]=+el.value;S.appS.jp.err=0},
  jpLx:d=>{const l=jpOf(S.users[S.appS.email]).langs;if(d.k==='en')l.en=0;else delete l[d.k];S.appS.jp.err=0},
  jpSheet:d=>{S.appS.jp.sh={k:d.k}},
  jpSheetX:()=>{S.appS.jp.sh=null},
  jpOwn:()=>{const v=val('jps').trim(),p=jpOf(S.users[S.appS.email]);if(!v)return false;if(!p.own.includes(v))p.own.push(v);S.appS.jp.sh=null;S.appS.jp.err=0},
  jpLg:d=>{jpOf(S.users[S.appS.email]).langs[d.k]=0;S.appS.jp.sh=null},
  jpX:(d,el)=>{const f=jpXfKeep();f.x[d.k]=el.value;if(d.k==='job')Object.assign(f.x,{do:[],care:[],n:'',why:''});f.err=0},
  jpXs:()=>{const j=S.appS.jp,f=jpXfKeep(),x=f.x,p=jpOf(S.users[S.appS.email]),k=xpKind(p,x),ok=m=>/^\d{4}-\d\d$/.test(m||'')&&m<=S.date.slice(0,7);f.err=!x.job?'xf_j':k!=='home'&&!x.co?'xf_c':!ok(x.from)?'xf_f':!x.now&&(!ok(x.to)||x.to<x.from)?'xf_t':k!=='pro'&&!(x.do||[]).length?'xf_d':k==='home'&&!x.n?'xf_n':'';if(f.err)return;
    delete x.yr;if(x.now)delete x.to;if(k==='home')delete x.co;else for(const z of ['n','care','why'])delete x[z];if(k==='pro')delete x.do;else delete x.tx;if(f.i==='n')p.exp.push(x);else p.exp[+f.i]=x;p.exp.sort((a,b)=>(b.now?'9':b.to||'').localeCompare(a.now?'9':a.to||''));j.xf=null;j.err=0},
  jpXd:()=>{const j=S.appS.jp;jpOf(S.users[S.appS.email]).exp.splice(+j.xf.i,1);j.xf=null},
  jpFile:(d,el)=>{const k=el.dataset.jpf,f=el.files[0],e=S.appS.email;if(!f)return;if(k==='cf'){const c=jpCfKeep();c.f.file=f.name;c.err=0;return}if(k!=='photo'){jpOf(S.users[e])[k]=1;return}const us=S.users;jpShrink(f,x=>{jpOf(us[e]).photo=x;const a=PAGE_ROLE==='workerInd'?S.ind.appS:S.appS;if(a.jp)a.jp.err=0;render()})},
  jpNext:()=>{const a=S.appS,u=S.users[a.email],j=a.jp,sb=j.s||0,p0=jpOf(u);if(j.n===1){const e1=jpErr1(p0,sb);if(e1){j.err=e1;return}if(sb<jpLast(p0)){j.s=sb+1;j.all=0;j.err=0;return}}const e=jpErr(p0,j.n);if(e){j.err=e;return}if(j.edit){a.stage='home';a.tab='acc';a.pv={view:'job'};a.jp=null;toast(t('saved'));return}const n=j.n<6?j.n+1:jpNext(u);a.jp={n:n||'done'}},
  jpBack:()=>{const a=S.appS,j=a.jp;if(j.n===1&&j.s){j.s--;j.err=0;j.all=0}else if(j.edit){a.stage='home';a.tab='acc';a.pv={view:'job'};a.jp=null}else if(j.n>1)a.jp=j.n===2?{n:1,s:jpLast(jpOf(S.users[a.email]))}:{n:j.n-1};else{a.stage='home';a.jp=null}},
  jpLater:()=>{const a=S.appS;a.stage='home';a.tab='home';a.pv=null;a.jp=null},
  jpFill:()=>{const p=jpOf(S.users[S.appS.email]),j=S.appS.jp,n=j.n,c=x=>JSON.parse(JSON.stringify(x)),pro=p.kind==='pro',x=c(pro?{...JP_SAMPLE,...JP_SAMPLE_PRO}:JP_SAMPLE);
    if(n===1){if(!p.kind)p.kind='home';if(pro){if(j.s!==2||!p.field)p.field=x.field;if(j.s===2)p.titles=[JP_F[p.field][4][0]]}else if(j.s)p.jobs=p.kind==='home'?x.jobs:['weld']}
    else if(n===4){if(pro){if(!jpXs(p).length)p.ct.x1={...JP_SAMPLE_CT,ty:'Cloud certificate'}}else jpDuties(p).forEach((d,i)=>{p.ct[d.k]=i?'n':{...JP_SAMPLE_CT,ty:d.ty||d.l}})}
    else Object.assign(p,n===2?{to:x.to,when:x.when}:n===3?{skills:pro?JP_JS[p.field].slice(0,3):p.kind==='home'?x.skills:p.jobs.flatMap(k=>JP_JS[k].slice(0,2)),langs:x.langs}:n===5?pro?{cv:1,exp:x.exp,edu:x.edu}:{worked:x.worked,exp:p.kind==='home'?x.exp:[{job:p.jobs[0],co:'PT Contoh Baja',at:'idn',from:'2022-01',now:1,do:JP_JS[p.jobs[0]].slice(0,2)}],school:x.school}:{photo:'demo',video:1});j.err=0},
  pfSoon:d=>{toast(t('soon',{x:d.k}))},
  pfHow:()=>{S.appS.how=1},
  chpwX:()=>{S.appS.stage='home';S.appS.tab='acc';S.appS.err=0;S.appS.pv={view:'login'}},
  acEdit:()=>{S.appS.pv={view:S.appS.pv.view,edit:1}},
  acOwn:d=>{const v=S.appS.pv;acKeep();v.f.own=d.k;v.f.nm=d.k==='me'?app().me().name:'';v.err=0},
  acSave:()=>{const v=S.appS.pv;acKeep();const f=v.f,n=f.no.replace(/\D/g,'');v.err=n.length<6||n.length>20?'e_no':!f.nm.trim()?'e_nm':!f.ok?'e_cons':0;if(v.err)return;
    app().work().save(v.view,f.b+' •••• '+n.slice(-4));S.appS.pv=null;toast(t('saved'))},
  phBack:()=>{const v=S.appS.pv;S.appS.pv=v&&['detail','verify','add','added'].includes(v.view)?{view:'phones'}:null},
  phOpen:(d,el,ev)=>{if(ev&&ev.target.closest('button'))return false;S.appS.pv={view:'detail',i:+d.k}},
  phSave:()=>{const v=S.appS.pv,cc=val('pcc'),num=val('pno');v.cc=cc;v.num=num;const e=phCheck(S.appS.email,cc,num);if(e){v.err=e;return}
    const ps=S.users[S.appS.email].phones;ps.push({n:cc+' '+num.trim(),v:false,main:false});S.appS.pv={view:'added',i:ps.length-1}},
  phStartV:d=>{S.appS.pv={view:'verify',i:+d.k,via:'wa'};toast(t('ph_sent_wa'))},
  phResend:()=>{const v=S.appS.pv;v.err=0;toast(t(v.via==='sms'?'ph_resent_sms':'ph_resent_wa'))},
  phSwitch:()=>{const v=S.appS.pv;v.via=v.via==='sms'?'wa':'sms';v.err=0;toast(t(v.via==='sms'?'ph_sms_s':'ph_sent_wa'))},
  phVerify:()=>{const v=S.appS.pv;if(val('pco')!==OTP){v.err=1;return}S.users[S.appS.email].phones[v.i].v=true;S.appS.pv={view:'phones'};toast(t('ph_ok'))},
  phMain:d=>{S.users[S.appS.email].phones.forEach((p,i)=>p.main=i===+d.k);S.appS.pv={view:'phones'};toast(t('ph_main_ok'))},
  phRemove:d=>{const ps=S.users[S.appS.email].phones;if(ps[+d.k].main)return;ps.splice(+d.k,1);S.appS.pv={view:'phones'};toast(t('ph_rm_ok'))},
  appTab:d=>{const u=S.users[S.appS.email]||{};S.appS.tab=d.k;S.appS.pct=null;S.appS.pctEdit=false;S.appS.notif=false;S.appS.pv=null;S.appS.mon=S.appS.no=S.appS.up=S.appS.chg=S.appS.foc=S.appS.proof=null},
  unvTap:()=>{S.appS.unv=true},
  noop:()=>false,
  unvClose:()=>{S.appS.unv=false},
  appChpw:()=>{const u=S.users[S.appS.email],a=val('rp1'),b=val('rp2');if(val('cp0')!==u.pass){S.appS.err='bad_cur';return}if(a.length<8){S.appS.err='rs_short';return}if(a!==b){S.appS.err='rs_match';return}u.pass=a;S.appS.err=0;S.appS.stage='home';S.appS.tab='acc';toast(t('pw_ok'))},
  appNotif:()=>{const a=S.appS;a.notif=!a.notif;if(!a.notif)S.notes.filter(n=>n.to==='worker:'+a.wid).forEach(n=>n.read=true)},
  selfie:()=>{S.appS.kyc=Object.assign(S.appS.kyc||{},{psn:val('kp')});S.appS.kyc.selfie='busy';const a=S.appS;render();setTimeout(()=>{a.kyc.selfie=true;render()},1500);return false},
  /* Prototype only: number, photo and selfie in one tap. Consent stays for the worker to tick. */
  kycFill:()=>{S.appS.kyc=Object.assign(S.appS.kyc||{},{psn:app().demoId(),id:'id.jpg',selfie:true,err:0})},
  kycOk:(d,el)=>{S.appS.kyc=Object.assign(S.appS.kyc||{},{ok:el.checked,psn:val('kp')})},
  kycHow:()=>{S.appS.kyc=Object.assign(S.appS.kyc||{},{psn:val('kp')});S.appS.how=1},
  kycHowX:()=>{S.appS.how=0},
  kycId:(d,el)=>{S.appS.kyc=Object.assign(S.appS.kyc||{},{id:el.files[0]?.name||'id.jpg',psn:val('kp')})},
  kycGo:()=>{if(app().check)return app().check();const psn=val('kp').replace(/\D/g,''),a=S.appS;a.stage='checking';render();
    setTimeout(()=>{const u=S.users[a.email],jobs=jobsFor(a.email);u.psn=val('kp')||psn;u.kyc=true;u.consent={v:1,at:nowTs()};let linked=null,mis=false;
      jobs.forEach(w=>{if(normId(w.psn)===normId(psn)){linkW(w,a.email);linked=linked||w}else{w.idMis={email:a.email,psn:u.psn,at:nowTs()};mis=true;notify('admin',`ID doesn’t match: ${w.name}’s placement (${P_(w.praId).name})`)}});
      a.wid=linked?linked.id:null;u.wid=a.wid;a.mis=!linked&&mis;a.stage='result';render()},1600);return false},
  pct:(d,el)=>{const v=+el.value,w=W_(S.appS.wid);S.appS.pct=v;$('#sp1').textContent=mw(w,w.salary*v/100);$('#sp2').textContent=mw(w,w.salary*(100-v)/100);$('#sp3').textContent=phw(w,w.salary*v/100);$('#dpct').textContent=v+'%';$('#donut').style.setProperty('--p',v);return false},
  savePct:()=>{const w=W_(S.appS.wid);if(wsOn(w)){const m=monName(splitFrom(w));if(S.appS.pct!=null&&S.appS.pct!==splitPct(w)){w.homePct=Math.min(50,Math.max(5,S.appS.pct));notify('employer:'+w.employerId,`${w.name} now sends ${w.homePct}% of the salary home, starting with the ${m} salary.`)}S.appS.pct=null;S.appS.pctEdit=false;toast(t('saved'));return}if(S.appS.pct!=null)w.app.remitPct=S.appS.pct;S.appS.pct=null;notify('employer:'+w.employerId,`${w.name} changed salary split: ${w.app.remitPct}% to PH`);toast(t('saved'))},
  cashPart:d=>{S.appS.partial=d.id},
  cashConf:d=>{const c=S.cycles.find(x=>x.id===d.id),w=W_(c.wid);c.cashConfirmed=d.k==='full'?c.cashDue:d.k==='none'?0:Math.max(0,+val('pa')||0);S.appS.partial=null;
    if(verified(c)>=c.salary)c.status='paid';notify('employer:'+w.employerId,`${w.name} confirmed cash received: ${mw(w,c.cashConfirmed)} of ${mw(w,c.cashDue)}`);toast(t('saved'))},
  lateOpen:d=>{S.appS.late=S.appS.late===d.id?null:d.id},
  lateCash:d=>{const c=S.cycles.find(x=>x.id===d.id),w=W_(c.wid),a=Math.max(0,+val('lc')||0),room=r2(c.cashDue-(c.cashConfirmed||0));if(!(a>0)||a>room){toast((S.lang==='tl'?'Hanggang ':'Enter up to ')+mw(w,room));return false}
    c.cashConfirmed=r2((c.cashConfirmed||0)+a);S.appS.late=null;notify('employer:'+w.employerId,`${w.name} confirmed late cash received: ${mw(w,a)} for ${monShort(c.ym)}`);lateCheck(c);toast(t('saved'))},
  claimTo:d=>{const w=W_(S.appS.wid);w.app.claimTo=d.k;if(d.k==='local'&&!w.app.local)w.app.local=localOf(w);notify('pra:'+w.praId,`${w.name} set Naya Shield payouts to ${claimDest(w).acct}`);toast(t('saved'))},
  overAct:d=>{const c=S.claims.find(x=>x.id===d.id),w=W_(c.wid),o=c.over;modal=null;MS={};c.overSt=d.k;
    if(d.k==='repaid'){S.tx.push({id:'TX-'+(S.seq.tx++),d:S.date,type:'recovery',from:'worker',praId:c.praId,insurerId:c.insurerId,amount:uw(w,o),lc:mw(w,o),wids:[c.wid],claimId:c.id});c.timeline.push([S.date,`${w.name} repaid ${mw(w,o)} to the insurer`]);notify('insurer:'+c.insurerId,`${c.id}: worker repaid ${mw(w,o)}`)}
    else{c.offLeft=r2((c.offLeft||0)+o);c.timeline.push([S.date,`${mw(w,o)} will be deducted from ${w.name}’s next Shield payout`]);notify('insurer:'+c.insurerId,`${c.id}: ${mw(w,o)} will be offset against the next payout`)}
    notify('worker:'+w.id,d.k==='repaid'?`Your repayment of ${mw(w,o)} is recorded. Thank you.`:`${mw(w,o)} will be deducted from your next Naya Shield payout. Nothing to pay now.`);notify('pra:'+c.praId,`${c.id}: over-payment ${d.k==='repaid'?'repaid by worker':'set to offset'}`);toast('Recovery from worker recorded')},
};
let pend=null;
function askConfirm(el){
  pend={act:el.dataset.act,d:Object.assign({},el.dataset),el};
  const wk=S.role==='worker';
  $('#cf').innerHTML=`<div class="ov cfo" data-cf="no"><div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="cft"><h2 id="cft">${esc(el.dataset.ct||'Please confirm')}</h2><p class="mut" style="margin-top:8px">${esc(el.dataset.confirm)}</p><div class="mft"><button class="btn" data-cf="no">${wk?t('cfno'):'Cancel'}</button><button class="btn ${el.dataset.cd?'d':'p'}" data-cf="yes" id="cfyes">${esc(el.dataset.cl||'Confirm')}</button></div></div></div>`;
  $('#cfyes').focus();
}
function closeConfirm(){$('#cf').innerHTML='';pend=null}
document.addEventListener('click',e=>{
  const cfb=e.target.closest('[data-cf]');
  if(cfb){if(cfb.dataset.cf==='no'&&cfb.classList.contains('cfo')&&e.target!==cfb)return;
    if(cfb.dataset.cf==='yes'&&pend){const p=pend;closeConfirm();const r=A[p.act](p.d,p.el,e);if(r!==false)render()}else closeConfirm();return}
  const el=e.target.closest('[data-act]');
  if(bellOpen&&!e.target.closest('.bell')){bellOpen=false;S.notes.filter(n=>n.to===ctx()).forEach(n=>n.read=true);if(!el){render();return}}
  if(!el||el.tagName==='SELECT'||el.type==='range')return;
  if(el.type==='checkbox'&&!['selW','selAll','selPay','ck','selPrl','selPrlAll','wvSel','wvSelG','prlTick','prlAll'].includes(el.dataset.act))return;
  const fn=A[el.dataset.act]; if(!fn)return;
  if(el.tagName==='BUTTON')e.preventDefault();
  if(el.dataset.confirm&&!el.disabled){askConfirm(el);return}
  const r=fn(el.dataset,el,e); if(r!==false)render();
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset&&el.dataset.sl!==undefined){slipField(el,el.tagName==='SELECT'||el.dataset.f==='ym');return}
  if(el.tagName==='SELECT'&&el.dataset.act){A[el.dataset.act](el.dataset,el,e);render();return}
  if(el.dataset.replace){const it=(MS.up||[]).find(x=>x.id==el.dataset.replace);if(it&&el.files[0]){it.name=el.files[0].name;it.unclear=false;it.retake=0;it.photo=true;upStart(it);render()}return}
  if(el.dataset.addpage){const it=(MS.up||[]).find(x=>x.id==el.dataset.addpage);if(it)it.pages.push(...[...el.files].map(f=>f.name));render();return}
  if(el.dataset.pfiles){upAdd([...el.files].map(f=>({name:f.name})));el.value='';return}
  if(el.dataset.file){const n=el.files[0]?.name||'document';if(S.role==='pra'&&!S.praId){S.praAuth.docs=S.praAuth.docs||{};S.praAuth.docs[el.dataset.file]=n;keepCo();render()}else{MS.files=MS.files||{};MS.files[el.dataset.file]=n;render()}}
  if(el.dataset.jpl)jpSet3(el);
  if(el.dataset.jpf){A.jpFile(null,el);render()}
  if(el.dataset.kycid){A.kycId(null,el);render()}
  if(el.dataset.kycok){A.kycOk(null,el);render()}
  if(el.dataset.plogo&&el.files[0]){const rd=new FileReader();rd.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),s2=Math.min(img.width,img.height);x.drawImage(img,(img.width-s2)/2,(img.height-s2)/2,s2,s2,0,0,96,96);P_(S.praId).logo=c.toDataURL('image/png');render();toast('Logo updated')};img.src=rd.result};rd.readAsDataURL(el.files[0]);return}
  if(el.dataset.logo&&el.files[0]){const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,96,96);keepCo();S.praAuth.draft.logo=c.toDataURL('image/png');render()};img.src=r.result};r.readAsDataURL(el.files[0])}
});
function keepCo(){const d=S.praAuth.draft=S.praAuth.draft||{};if($('#cn')){d.name=val('cn');d.license=val('cl');d.phone=val('ccc')+' '+val('cph')}}
/* Save the month's payslip from the salary. One payslip per worker per month; sending again replaces it. Returns true if it was an update. */
function slipSave(c){const w=W_(c.wid),old=slipOf(c),v={base:baseOf(c),lines:salLines(c),sent:S.date};
  if(old){delete old.ot;delete old.allow;delete old.ded;Object.assign(old,v)}else S.payslips.push({id:'PS-'+Date.now(),wid:w.id,employerId:w.employerId,ym:c.ym,...v});
  notify('worker:'+w.id,old?`Your ${monName(c.ym)} payslip was updated. Net pay ${mw(w,c.salary)}.`:'New payslip from '+E_(w.employerId).name+' for '+monName(c.ym));return !!old}
function slipField(el,rerender){const sl=MS.slip;if(!sl)return;const f=el.dataset.f;
  if(el.dataset.sl==='w'){const id=f==='wid'?el.value:sl.wid,ms=slipMonths(id),k=f==='ym'?el.value:ms.includes(sl.ym)?sl.ym:ms[0];MS.slip=slipStart(cycOf(id,k));MS.step='build';MS.err='';if(rerender)render();return}
  const l=sl.lines[+el.dataset.sl];l[f]=el.value;
  if(rerender){render();return}
  const t=slipTot(baseOf(cycOf(sl.wid,sl.ym)),sl.lines),g=$('#sg'),d=$('#sd'),n=$('#sn');if(g){const w=W_(sl.wid);g.textContent=mw(w,t.gross);d.textContent=(t.ded?'−':'')+mw(w,t.ded);n.textContent=mw(w,t.net)}}
document.addEventListener('input',e=>{
  const tg=e.target;if(tg.dataset&&(tg.dataset.w||tg.dataset.e)&&typeof addWorkerModal!=='undefined'&&modal===addWorkerModal&&MS.step===3){const o=awCard(),k=tg.dataset.w||tg.dataset.e;o[k]=tg.value;o._t=o._t||{};o._t[k]=1;if(o._ok){o._ok=false;const pl=document.querySelector('.awrev h3 .pill');if(pl)pl.remove()}
    awCheck();return}
  if(e.target.dataset&&e.target.dataset.sl!==undefined&&e.target.tagName==='INPUT'){slipField(e.target,false);return}
  if(e.target.id==='wq'){const q=e.target.value.toLowerCase();document.querySelectorAll('tr[data-s]').forEach(r=>r.style.display=r.dataset.s.includes(q)?'':'none')}
  if(e.target.type==='range'&&e.target.dataset.act)A[e.target.dataset.act](e.target.dataset,e.target,e);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(pend)closeConfirm();else if(modal)closeM()}});
{const _r=render;render=function(){_r();if(typeof awCheck==='function')awCheck()}}
/* keep pages in step: another open portal page changed the demo */
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue||modal)return;try{S=JSON.parse(e.newValue);S.role=PAGE_ROLE;noSave=true;render()}catch(_){}});
/* Salary rules (NAYA-159) */
const srKeep=()=>{const f=MS.f;if(MS.i==null)f.c=val('src');f.status=val('srs')||f.status};
function srDone(){const f=MS.f;let r;if(MS.i==null){r={c:f.c,flow:'split',status:'pending'};salRules().push(r)}else r=salRules()[MS.i];srSet(r,f.status);closeM();toast('Salary rule saved for '+r.c+'.')}
/* Paid on: not before the 1st of the salary month */
const PAY_MIN=c=>c.ym+'-01', PAY_MSG=c=>`The date can’t be before ${fmt(PAY_MIN(c))}.`;
/* Worker message after Mark as paid. The worker confirms each part by itself. */
const mkNext=c=>`${c.cashRec.file?'Check the proof':'Check the amount'} and confirm in the app.`;
/* The employer recorded or corrected the salary part: ask the worker again */
const askSal=c=>{c.ans=null;c.unv=null;c.snz=null;c.remW=false};
Object.assign(A,{
  srEdit:d=>{const rs=salRules(),i=d.i===undefined?null:+d.i;openM(srModal,{i,f:i==null?{c:'',flow:'split',status:'pending'}:{c:rs[i].c,flow:'split',status:srGoal(rs[i])}});return false},
  srSave:()=>{srKeep();const f=MS.f,e={};if(MS.i==null&&!f.c)e.c='Choose a country.';
    MS.err=e;if(Object.keys(e).length)return;
    if(MS.i!=null&&f.status==='pending'&&srGoal(salRules()[MS.i])==='active'){MS.step='ask';return}
    srDone();return false},
  srYes:()=>{MS.step='code';MS.code='';MS.err={}},
  srBack:()=>{MS.step='ask';MS.err={}},
  srCode:()=>{MS.code=val('srcode').trim();if(!/^\d{6}$/.test(MS.code)){MS.err={code:'Enter the 6-digit code.'};return}
    if(MS.code!==OTP){MS.err={code:'The code is wrong or expired. Try again.'};MS.code='';return}srDone();return false}
});

/* Salary (Sprint 3): Pay salary. Split (Hong Kong) has 2 parts: salary to the worker + send home. */
Object.assign(A,{
  paySal:d=>{const c=S.cycles.find(x=>x.id===d.id),w=W_(c.wid),sp=isSplit(w);openM(paySalModal,{id:c.id,step:d.step||(sp?'parts':'choose'),f:{amt:sp?c.cashDue:c.salary,on:S.date,method:isSaudi(w)?sauM(w):'Bank transfer'},files:{},pm:'bank'});return false},
  /* Fix a wrong "Mark as paid" (amount, date, method, proof) until the worker confirms */
  salFix:d=>{const c=S.cycles.find(x=>x.id===d.id),r=c.cashRec;if(!canFix(c))return false;openM(paySalModal,{id:c.id,fix:1,step:'mark',f:{amt:r.amt,on:r.on,method:r.method},files:{rcpt:r.file},pm:'bank'});return false},
  salView:d=>{openM(salViewModal,{id:d.id});return false},
  salSlip:d=>{const c=S.cycles.find(x=>x.id===d.id);openM(slipFormModal,{wide:1,slip:slipStart(c)});return false},
  /* Salary page, view only (agency, Naya Admin, FPA) */
  vsMon:(d,el)=>{(S.sub=S.sub||{}).vsMon=el.value;S.sub.vsP=S.sub.vsEP=1},
  vsEmp:d=>{Object.assign(S.sub=S.sub||{},{vsV:'w',vsEm:d.id,vsF:'all',vsQ:'',vsP:1})},
  vsSel:(d,el)=>{(S.sub=S.sub||{})[d.g]=el.value;S.sub[d.p+'P']=1},
  pgGo:d=>{(S.sub=S.sub||{})[d.g+'P']=+d.k},
  pgSize:(d,el)=>{(S.sub=S.sub||{})[d.g+'Z']=+el.value;S.sub[d.g+'P']=1},
  vsSee:d=>{openM(vsModal,{id:d.id,back:d.b||''});return false},
  vsBack:()=>{openM(workerModal,{id:S.cycles.find(x=>x.id===MS.id).wid});return false},
  vsProof:()=>{MS.proof=!MS.proof},
  prlMon:(d,el)=>{(S.sub=S.sub||{}).prlMon=el.value;delete S.sub.prlF;S.sub.prlSel=[];S.sub.prlP=1},
  /* Pay all (companies) */
  prlTick:d=>{const s=prlSel(),i=s.indexOf(d.id);i<0?s.push(d.id):s.splice(i,1)},
  prlClear:()=>{S.sub.prlSel=[]},
  prlAll:()=>{const s=prlSel(),all=PRL_HIT.every(id=>s.includes(id));S.sub.prlSel=all?s.filter(id=>!PRL_HIT.includes(id)):[...new Set([...s,...PRL_HIT])]},
  payAll:()=>{const ids=prlSel().filter(id=>PRL_OK.includes(id));if(!ids.length)return false;const w0=W_(S.cycles.find(c=>c.id===ids[0]).wid);
    openM(payAllModal,{all:1,ids,step:'choose',f:{on:S.date,method:isSaudi(w0)?sauM(w0):'Bank transfer'},files:{},pm:'bank'});return false},
  paChoose:()=>{MS.step='choose';MS.err={}},
  paMark:()=>{MS.step='mark';MS.err={}},
  paNaya:()=>{MS.step='naya';MS.err={};MS.pay={stage:'form',for:'sal'};MS.card={};MS.otp=''},
  paHome:()=>{MS.step='home';MS.err={}},
  paMarkSave:()=>{const f=MS.f,e={};f.on=val('paDate');
    if(!f.on)e.on='Choose the date you paid.';else if(f.on>S.date)e.on='The date can’t be in the future.';else if(f.on<PAY_MIN(S.cycles.find(x=>x.id===MS.ids[0])))e.on=PAY_MSG(S.cycles.find(x=>x.id===MS.ids[0]));
    MS.err=e;if(Object.keys(e).length)return;const bid='PB-'+String(Date.now()).slice(-6);
    MS.ids.forEach(id=>{const c=S.cycles.find(x=>x.id===id),w=W_(c.wid),sp=isSplit(w);if(c.cashConfirmed!=null)return;c.paidVia='mark';if(!sp){c.remitDue=0;c.remitSent=0;c.cashDue=c.salary}
      askSal(c);c.cashRec={amt:r2(c.cashDue),on:f.on,method:f.method,file:(MS.files||{})[id]||null,at:nowTs(),batch:bid};
      notify('worker:'+w.id,`Your employer marked ${mw(w,c.cashDue)} as paid on ${fmt(f.on)} (${mShort(f.method)}). ${mkNext(c)}`)});
    MS.how='mark';S.sub.prlSel=[];MS.step=isSplit(W_(S.cycles.find(x=>x.id===MS.ids[0]).wid))?'home':'done'},
  paNayaPay:()=>{const ref='PO-'+String(Date.now()).slice(-6);
    MS.ids.forEach((id,i)=>{const c=S.cycles.find(x=>x.id===id),w=W_(c.wid),sp=isSplit(w),amt=sp?c.cashDue:c.salary;c.paidVia='naya';if(!sp){c.remitDue=0;c.cashDue=c.salary}
      askSal(c);c.cashRec={amt:r2(amt),on:S.date,method:'Paid online',file:null,ref:ref+'-'+(i+1),at:nowTs(),batch:ref};
      notify('worker:'+w.id,`Your ${monName(c.ym)} salary of ${mw(w,amt)} is paid to your bank. Please check the amount and confirm.`)});
    MS.how='naya';S.sub.prlSel=[];MS.step=isSplit(W_(S.cycles.find(x=>x.id===MS.ids[0]).wid))?'home':'done'},
  paHomeSend:()=>{const p=R_(MS.with||PROV[0].id),ref='TR-'+String(Date.now()).slice(-6);
    MS.ids.forEach((id,i)=>{const c=S.cycles.find(x=>x.id===id),w=W_(c.wid),h=homeAmt(c),k=sendCalc(w,h,p);
      c.remitSent=h;c.remitCredited=h;c.homeAt=S.date;c.homeVia={prov:p.id,fee:k.fl,php:k.php,ref:ref+'-'+(i+1)};
      notify('worker:'+w.id,`${peso(k.php)} from your ${monName(c.ym)} salary was sent home with ${p.name} (fee ${mw(w,k.fl)}). Tell us when your family gets it.`)});
    MS.step='done'},
  psSal:()=>{MS.step='choose';MS.err={}},
  psAdj:()=>{const c=S.cycles.find(x=>x.id===MS.id);MS.adj=c.adj?c.adj.lines.map(l=>({...l})):[{kind:'earn',item:'Overtime',amount:''}];MS.step='adj';MS.err={}},
  adjAdd:d=>{MS.adj.push({kind:d.k,item:SLIP_ITEMS[d.k][0],amount:''})},
  adjDel:d=>{MS.adj.splice(+d.i,1);MS.err={}},
  adjSave:()=>{const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),L=MS.adj.filter(l=>String(l.amount).trim()!=='');
    if(L.some(l=>!(+l.amount>0))){MS.err={adj:'Enter an amount more than 0 on each line, or remove the line.'};return}
    const base=baseOf(c),t=slipTot(base,L.map(l=>({...l,amount:+l.amount})));
    if(slipCap(base,t)){MS.err={adj:'Deductions can’t be more than half of the salary.'};return}
    const was=c.salary;if(c.base==null)c.base=c.salary;c.adj=L.length?{lines:L.map(l=>({kind:l.kind,item:l.item,amount:r2(+l.amount)}))}:null;setSalary(c,t.net);if(slipOf(c))slipSave(c);tellPay(c,was);
    MS.f.amt=isSplit(w)?c.cashDue:c.salary;MS.err={};MS.step=isSplit(w)?'parts':'choose';toast(`${monName(c.ym)} salary for ${w.name} is now ${mw(w,c.salary)}.`)},
  psHome:()=>{MS.step='home';MS.err={}},
  hWith:d=>{MS.with=d.k},
  hPay:()=>{if(!MS.with)return;MS.step='hpay';MS.err={};MS.pay={stage:'form',for:'home'};MS.card={};MS.otp=''},
  psChoose:()=>{MS.step='choose';MS.err={}},
  psBack:()=>{const c=S.cycles.find(x=>x.id===MS.id);MS.step=isSplit(W_(c.wid))?'parts':'choose';MS.err={}},
  psNaya:()=>{MS.step='naya';MS.err={};MS.pay={stage:'form',for:'sal'};MS.card={};MS.otp=''},
  psMark:()=>{MS.step='mark';MS.err={}},
  psPm:d=>{MS.pm=d.k;MS.pay={stage:'form',for:(MS.pay||{}).for||'sal'};MS.err={}},
  demoCard:()=>{MS.card={num:'4242 4242 4242 4242',exp:'12/28',cvv:'123'};MS.err={}},
  payCard:()=>{const K=MS.card||{},n=String(K.num||'').replace(/\s/g,'');if(!/^\d{13,19}$/.test(n)||!/^\d{2}\/\d{2}$/.test(K.exp||'')||!/^\d{3,4}$/.test(K.cvv||'')){MS.err={card:'Check the card number, expiry (MM/YY) and CVV.'};return}MS.err={};MS.otp='';MS.pay.stage='otp'},
  otpOk:()=>{if(!/^\d{6}$/.test(MS.otp||'')){MS.err={otp:'Enter the 6-digit code from your bank.'};return}A.payOk()},
  payOk:()=>{const f=(MS.pay||{}).for;MS.pay={stage:'form',for:f};MS.card={};MS.otp='';MS.err={};if(MS.all){if(f==='home')A.paHomeSend();else A.paNayaPay();return}if(f==='home')A.psHomeSend();else A.psNayaPay()},
  payFail:()=>{MS.pay.stage='fail';MS.err={}},
  payRetry:()=>{MS.pay.stage='form';MS.err={}},
  psMethod:d=>{MS.f.method=d.k;MS.files={};MS.err={}},
  psNayaPay:()=>{const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),sp=isSplit(w),amt=sp?c.cashDue:c.salary;
    askSal(c);c.paidVia='naya';c.cashRec={amt:r2(amt),on:S.date,method:'Paid online',file:null,ref:'PO-'+String(Date.now()).slice(-6),at:nowTs()};
    if(!sp){c.remitDue=0;c.cashDue=c.salary}
    notify('worker:'+w.id,`Your ${monName(c.ym)} salary of ${mw(w,amt)} is paid to your bank. Please check the amount and confirm.`);
    MS.step='done'},
  psHomeSend:()=>{const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),h=homeAmt(c),p=R_(MS.with||PROV[0].id),k=sendCalc(w,h,p);
    c.remitSent=h;c.remitCredited=h;c.homeAt=S.date;c.homeVia={prov:p.id,fee:k.fl,php:k.php,ref:'TR-'+String(Date.now()).slice(-6)};
    notify('worker:'+w.id,`${peso(k.php)} from your ${monName(c.ym)} salary was sent home with ${p.name} (fee ${mw(w,k.fl)}). Tell us when your family gets it.`);
    MS.step='hdone'},
  psMarkSave:()=>{const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),sp=isSplit(w),max=sp?c.cashDue:c.salary,f=MS.f;f.amt=val('cra');f.on=val('crd');const e={},a=+f.amt;
    if(!(a>0)||a>max)e.amt=`Enter an amount from 0.01 to ${mw(w,max)}.`;
    if(!f.on)e.on='Choose the date you paid.';else if(f.on>S.date)e.on='The date can’t be in the future.';else if(f.on<PAY_MIN(c))e.on=PAY_MSG(c);
    MS.err=e;if(Object.keys(e).length)return;
    if(MS.fix){const o=c.cashRec;if(!canFix(c)){openM(salViewModal,{id:c.id});toast(`${w.name} already confirmed, so it can’t be changed.`);return false}
      const file=(MS.files||{}).rcpt||null;
      if(r2(a)===r2(o.amt)&&f.on===o.on&&f.method===o.method&&file!==o.file){o.file=file;/* only the proof: the 7 days don't start again */
        notify('worker:'+w.id,`Your employer added a proof for your ${monName(c.ym)} salary.`);toast(`Proof added. ${w.name} was told.`)}
      else if(r2(a)!==r2(o.amt)||f.on!==o.on||f.method!==o.method){
        c.cashRec={...o,amt:r2(a),on:f.on,method:f.method,file,at:nowTs(),fixed:S.date};askSal(c);
        notify('worker:'+w.id,`Your employer corrected your ${monName(c.ym)} payment: ${mw(w,a)} on ${fmt(f.on)} (${mShort(f.method)}). Check it and confirm in the app.`);toast(`Payment corrected. ${w.name} was told.`)}
      openM(salViewModal,{id:c.id});return false}
    if(c.cashConfirmed!=null){openM(salViewModal,{id:c.id});toast(`${w.name} already confirmed, so it can’t be changed.`);return false}
    c.paidVia='mark';if(!sp){c.remitDue=0;c.remitSent=0;c.cashDue=c.salary}
    askSal(c);c.cashRec={amt:r2(a),on:f.on,method:f.method,file:(MS.files||{}).rcpt||null,at:nowTs()};
    notify('worker:'+w.id,`Your employer marked ${mw(w,a)} as paid on ${fmt(f.on)} (${mShort(f.method)}). ${mkNext(c)}`);
    if(sp){MS.step='parts';toast(homeDone(c)?`Marked as paid. Waiting for ${w.name} to confirm.`:`Marked as paid. Next: send ${mw(w,homeAmt(c))} home.`);return}
    closeM();toast(`Marked as paid. Waiting for ${w.name} to confirm.`);return false}
});
/* keep what the user typed in the Record salary popup when it redraws (e.g. after a file upload) */
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const k={cra:'amt',crd:'on',crm:'method',paDate:'on'}[e.target.id];if(k&&MS.f)MS.f[k]=e.target.value}));

/* Prototype only: demo employer switch */
A.empPick=d=>{S.employerId=d.k;if(S.sub){['prlF','prlMon','prlSel','prlQ','prlP'].forEach(k=>delete S.sub[k])}};

/* Change this month's salary: keep typed lines; refresh the total when a field is left */
const adjLive=()=>{const c=S.cycles.find(x=>x.id===MS.id),n=document.getElementById('adjNet');if(!c||!n)return;const w=W_(c.wid),t=slipTot(baseOf(c),MS.adj.map(l=>({...l,amount:+l.amount||0})));n.textContent=mw(w,t.net);document.getElementById('adjSum').textContent=adjSum(w,baseOf(c),t)};
document.addEventListener('input',e=>{const t=e.target;if(!MS.adj)return;if(t.dataset.adjamt!=null){MS.adj[+t.dataset.adjamt].amount=t.value;adjLive()}});
document.addEventListener('change',e=>{const t=e.target;if(!MS.adj)return;if(t.dataset.adjitem!=null)MS.adj[+t.dataset.adjitem].item=t.value});

/* Demo payment: keep what was typed in the card / bank code boxes */
document.addEventListener('input',e=>{const id=e.target.id;if(!MS.pay)return;const k={cdNum:'num',cdExp:'exp',cdCvv:'cvv'}[id];if(k)(MS.card=MS.card||{})[k]=e.target.value;else if(id==='cdOtp')MS.otp=e.target.value});

/* Search boxes: filter while typing, keep the cursor */
let findT;
const findGo=el=>{const k=el.dataset.find,pos=el.selectionStart;(S.sub=S.sub||{})[k+'Q']=el.value;S.sub[k+'P']=1;clearTimeout(findT);findT=setTimeout(()=>{render();const n=document.getElementById(k+'Q');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}},120)};
document.addEventListener('input',e=>{if(e.target.dataset.find&&!e.isComposing)findGo(e.target)});
document.addEventListener('compositionend',e=>{if(e.target.dataset&&e.target.dataset.find)findGo(e.target)});

engine();render();

/* Worker app: 2 questions, one for each part. Yes / No (NAYA-86, 230) */
const wsCyc=d=>S.cycles.find(x=>x.id===d.id);
/* Revamp: the OFW adds the salary proof. Confirmed straight away (no Employer step, no 7 days). */
const wuKeep=()=>{const U=S.appS.u=S.appS.u||{};if($('#wuAmt'))U.a=$('#wuAmt').value;if($('#wuOn'))U.on=$('#wuOn').value;return U};
Object.assign(A,{
  wuOpen:d=>{S.appS.up=d.id;S.appS.no=null;S.appS.u={};MS.files={};S.appS.mon=null;S.appS.tab='home'},
  wuBack:()=>{S.appS.up=null;S.appS.u=null},
  wsPctEdit:()=>{S.appS.pctEdit=!S.appS.pctEdit;S.appS.pct=null},
  wuM:d=>{wuKeep().m=d.k},
  wuSend:d=>{const c=wsCyc(d),w=W_(c.wid),U=wuKeep(),s=String(U.a??'').replace(/,/g,'').trim(),n=+s,on=U.on||S.date,f=(MS.files||{}).wsup,e={};
    if(s===''||!(n>=0))e.a=t('ws_e1');else if(n>c.cashDue)e.a=t('wu_e_max',{a:mw(w,c.cashDue)});
    if(!on)e.on=t('wu_e_on');else if(on>S.date)e.on=t('wu_e_fut');
    if(!f)e.f=t('wu_e_f');
    U.e=e;if(Object.keys(e).length)return;
    const m=U.m||wsUpMethods(w)[0][0],nm=w.name,mo=monName(c.ym);
    if(n<c.cashDue)wsSalNo(c,{why:n>0?'less':'nothing',amt:r2(n),note:'',file:f});
    else{c.paidVia='mark';c.cashRec={amt:r2(n),on,method:m,file:f,at:nowTs(),by:'worker'};c.ans={k:'yes',on:S.date,by:'upload'};c.unv=null;c.cashConfirmed=r2(n);settle(c);
      notify('employer:'+w.employerId,`${nm} added proof of getting the ${mo} salary: ${mw(w,n)} on ${fmt(on)}. It is confirmed.${homeAmt(c)&&!homeDone(c)?` ${mw(w,homeAmt(c))} to send home is still yours to pay.`:''}`)}
    S.appS.chg=null;
    S.appS.up=null;S.appS.u=null;MS.files={};toast(t('saved'))}
});
/* Salary part: No. Unverified, no investigation. If the worker had added the proof herself, that record is removed. */
function wsSalNo(c,rep){const w=W_(c.wid);if(c.cashRec&&c.cashRec.by==='worker'){delete c.cashRec;delete c.paidVia}
  c.cashConfirmed=null;c.unv=null;c.ans={k:'no',on:S.date,rep:rep||null};settle(c);
  notify('employer:'+w.employerId,`${w.name} answered No for the ${monName(c.ym)} salary${rep?`: ${repTxt(w,c.ans)}`:''}. It shows as unverified.`)}
const noKeep=()=>{const N=S.appS.no||{};if($('#noAmt'))N.amt=$('#noAmt').value;if($('#noNote'))N.note=$('#noNote').value;return N};
const noEnd=()=>{S.appS.no=null;S.appS.chg=null;MS.files={};toast(t('saved'))};
Object.assign(A,{
  /* p = sal (To you) or home (To your family) */
  wsYes:d=>{const c=wsCyc(d),w=W_(c.wid),m=monName(c.ym);
    if(d.p==='home'){const inv=homeA(c)==='inv';c.hAns={k:'yes',on:S.date};settle(c);S.appS.chg=null;
      notify('employer:'+w.employerId,`${w.name} confirmed that the family got the money sent home for ${m}.`);
      if(inv){const x=`${w.name} now says the family got the ${m} money. The investigation can be closed.`;notify('admin',x);notify('pra:'+w.praId,x)}toast(t('saved'));return}
    if(!c.cashRec){A.wuOpen(d);return}
    c.ans={k:'yes',on:S.date};c.unv=null;c.cashConfirmed=c.cashDue;settle(c);S.appS.chg=null;
    notify('employer:'+w.employerId,`${w.name} confirmed the ${m} salary: ${mw(w,c.cashDue)}.`);toast(t('saved'))},
  wsNo:d=>{const c=wsCyc(d);
    if(d.p==='sal'&&!c.cashRec&&S.date<c.due){c.snz=c.due;S.appS.chg=null;toast(t('wq_later',{d:dm(c.due)}));return}
    const r=c.cashRec;S.appS.no={id:c.id,p:d.p,why:'',amt:d.p==='sal'&&r&&r2(r.amt)<r2(c.cashDue)?String(r.amt):'',note:''};S.appS.mon=null;S.appS.tab='home';MS.files={}},
  noWhy:d=>{const N=noKeep();N.why=d.k;N.e=''},
  noSkip:()=>{const N=S.appS.no,c=wsCyc(N);if(N.p==='home')homeCase(c);else wsSalNo(c);noEnd()},
  noSend:()=>{const N=noKeep(),c=wsCyc(N),w=W_(c.wid),h=N.p==='home',full=h?wsPhp(c):c.cashDue,s=String(N.amt??'').replace(/,/g,'').trim(),n=+s;N.e='';
    if(!N.why){N.e=t('wq_e_why');return}
    if(N.why==='less'){if(s===''||!(n>=0)){N.e=t('ws_e1');return}if(n>=full){N.e=t('wq_e_full',{a:h?peso(full):mw(w,full)});return}}
    const rep={why:N.why==='less'&&n===0?'nothing':N.why,amt:N.why==='less'?r2(n):0,note:String(N.note||'').trim(),file:(MS.files||{}).norep||null};
    if(h)homeCase(c,rep);else wsSalNo(c,rep);noEnd()},
  /* Change my answer: ask that part again. No to Yes any time, Yes to No within 7 days. The old answer stays until she answers. */
  wsChange:d=>{const c=wsCyc(d);if(!wsCanChange(c,d.p))return;S.appS.chg=c.id+'|'+d.p;S.appS.mon=null;S.appS.tab='home'},
  wsFocus:d=>{A.appTab({k:'home'});S.appS.foc=d.id},
  wsMonth:d=>{S.appS.back=S.appS.tab==='home'?'home':'salary';S.appS.tab='salary';S.appS.mon=d.id;S.appS.proof=null},
  wsMonthBack:()=>{S.appS.mon=null;S.appS.tab=S.appS.back||'salary'},
  wsProof:d=>{S.appS.proof=S.appS.proof===d.id?null:d.id}
});
document.addEventListener('input',e=>{const N=S.appS&&S.appS.no;if(!N)return;if(e.target.id==='noAmt'){N.e='';document.querySelector('.scr>.ferr')?.remove();N.amt=e.target.value;const c=wsCyc(N),m=document.getElementById('noMiss'),n=+e.target.value.replace(/,/g,''),f=N.p==='home'?wsPhp(c):c.cashDue;if(m)m.textContent=e.target.value.trim()!==''&&n>=0&&n<f?(N.p==='home'?peso(r2(f-n)):mw(W_(c.wid),r2(f-n))):'—'}if(e.target.id==='noNote')N.note=e.target.value});

/* End placement (NAYA-222): PRA ends it, the worker answers, Naya Admin decides if they disagree */
const endF=()=>{if($('#end-on'))MS.f={on:$('#end-on').value,why:$('#end-why').value,note:$('#end-note')?$('#end-note').value:(MS.f.note||'')}};
document.addEventListener('change',e=>{if(e.target.id==='end-why'){endF();MS.err={};render()}});
const endTell=(w,a,b,c)=>{if(a)notify('worker:'+w.id,a);if(b)notify('employer:'+w.employerId,b);if(c)notify('pra:'+w.praId,c)};
Object.assign(A,{
  endOpen:d=>{openM(endModal,{id:d.id,step:1,f:{on:'',why:'',note:''}});return false},
  endCancel:()=>{openM(workerModal,{id:MS.id,wide:1});return false},
  endBack:()=>{MS.step=1;MS.err={}},
  endNext:()=>{endF();const w=W_(MS.id),f=MS.f,e={};
    if(!f.on)e.on='Choose the last working day.';else if(f.on<w.start||f.on>w.end)e.on=`Choose a date in the contract: ${fmt(w.start)} – ${fmt(w.end)}.`;
    if(!f.why)e.why='Choose a reason.';if(f.why==='Other'&&!f.note.trim())e.note='Write the reason.';
    MS.err=e;if(!Object.keys(e).length)MS.step=2},
  endSave:()=>{const w=W_(MS.id),f=MS.f;w.ended={on:f.on,why:f.why==='Other'?f.note.trim():f.why,note:f.note.trim(),at:S.date,st:'ask'};
    endTell(w,`Your agency ended your job at ${E_(w.employerId).name}. Last working day: ${fmt(f.on)}. Open Home to check.`,`${P_(w.praId).name} ended ${w.name}’s placement. Last working day: ${fmt(f.on)}.${salOn(w)?` Last salary: ${monName(endLast(w,f.on))}.${endOff(w,f.on).length?` Cancelled: ${endOff(w,f.on).map(c=>monName(c.ym)).join(', ')}.`:''}`:''}`);
    openM(workerModal,{id:w.id,wide:1});toast(`Placement ended. ${w.name} and the employer were told.`);return false},
  endUndo:d=>{const w=W_(d.id);delete w.ended;engine();endTell(w,`Your job at ${E_(w.employerId).name} continues. Your agency corrected a mistake.`,`${w.name}’s placement is active again.`);toast(`${w.name}’s placement is active again.`)},
  endYes:()=>{const w=W_(S.appS.wid);w.ended.st='yes';endTell(w,'','',`${w.name} agreed that the job ended.`);toast(t('en_yes_ok'))},
  endNo:()=>{const w=W_(S.appS.wid);w.ended.st='no';w.ended.noAt=nowTs();engine();endTell(w,'',`${w.name} says the job has not ended. Naya is checking.`,`${w.name} says: “I still work here”. Naya Admin is checking.`);notify('admin',`${w.name} says the job has not ended (${P_(w.praId).name})`);toast(t('en_no_ok'))},
  endChk:d=>{openM(endChkModal,{id:d.id});return false},
  endFinal:()=>{const w=W_(MS.id),x=w.ended;x.st='final';const m=`Last working day: ${fmt(x.on)}.`;endTell(w,`Naya checked: your job at ${E_(w.employerId).name} ended. ${m}`,`Naya checked: ${w.name}’s placement ended. ${m}`,`Naya checked: ${w.name}’s placement ended. ${m}`);closeM();toast(`${w.name}’s placement ended.`);return false},
  endKeep:()=>{const w=W_(MS.id);delete w.ended;engine();endTell(w,`Naya checked: your job at ${E_(w.employerId).name} continues.`,`Naya checked: ${w.name}’s placement stays active.`,`Naya checked: ${w.name}’s placement stays active.`);closeM();toast(`${w.name}’s placement stays active.`);return false}
});
/* Revamp: keep what the OFW typed on the proof screen when the page redraws (for example after choosing a file) */
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.id==='wuAmt'||e.target.id==='wuOn')wuKeep()}));

/* Worker App IND */
Object.assign(A,{
  indAs:d=>{indOpen(d.k);indUp()},
  indNew:d=>{indNew(d.k);indUp()},
  indKtp:d=>{indKtp(d.k);indUp()},
  indApprove:()=>{indApprove();indUp()},
  indFirst:d=>{const s=indS(),w=indU().w;(s.first||(s.first={}))[w]=d.k==='yes'?'yes':S.date;toast(d.k==='yes'?'Thank you. Your first day is confirmed.':'OK. We will ask you again tomorrow.')},
  indApply:()=>{indApply()},
  indMatch:d=>{indMatch(d.k);indUp()},
  indCheckP:()=>{indCheckP();indUp()},
  kycNext:()=>{A.jpStart()},
  indBy:d=>{indS().by=d.k},
  indTop:()=>{indUp();return false},
  indSoon:d=>{toast(d.k+': coming next');return false}
});
/* Worker App IND runs the same sign up and ID check functions on its own demo state (S.ind) */
['lang','appStage','appReg','appResend','appOtp','appLogin','appOut','appGoogle','appForgot','appReset','regPhone','unvTap','unvClose','selfie','kycId','kycFill','kycOk','kycHow','kycHowX','kycGo','kycNext','appTab','appChpw','chpwX','pfOpen','pfSoon','pfHow','acEdit','acOwn','acSave','jpStart','jpOpen','jpAll','jpTog','jpSet','jpLv','jpLx','jpSheet','jpSheetX','jpOwn','jpLg','jpX','jpXs','jpXd','jpFile','jpNext','jpBack','jpLater','jpFill','jpKind','jpField','jpTi','jpCn','jpCf','jpCfX','jpCfD','jpCfS','jpCfR','jpMt','jpCk','jpXo','jpXq','jpXt','jpXf','phOpen','phAdd','phSave','phBack','phStartV','phVerify','phMain','phRemove','phResend','phSwitch'].forEach(k=>{const f=A[k];A[k]=(...x)=>PAGE_ROLE==='workerInd'?inInd(()=>f(...x)):f(...x)});
/* Job profile language bar: words follow the finger, saved on release. The click is for the first stop, where the value does not change. */
function jpSet3(el){const k=el.dataset.jpl;A.jpLv(null,el);render();document.querySelector(`[data-jpl="${k}"]`)?.focus({preventScroll:true})}
document.addEventListener('input',e=>{if(e.target.dataset.jpl)jpSlide(e.target);if(e.target.id==='jpq'){const v=e.target.value,l=document.getElementById('jpql');if(l)l.innerHTML=inInd(()=>jpSug(jpOf(S.users[S.appS.email]),v))}});
document.addEventListener('click',e=>{const el=e.target;if(el.dataset&&el.dataset.jpl&&el.closest('.jbr.no'))jpSet3(el)});
document.addEventListener('keydown',e=>{const el=e.target;if((e.key==='Enter'||e.key===' ')&&el.dataset&&el.dataset.jpl&&el.closest('.jbr.no')){e.preventDefault();jpSet3(el)}});
