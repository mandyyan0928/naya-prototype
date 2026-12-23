/* Naya PH prototype — PRA (agency) portal. */
function praView(){
  const p=S.pras.find(x=>x.id===S.praId);
  if(!p)return praAuth();
  if(p.status!=='approved')return praPending(p);
  const v={dashboard:praDash,workers:praWorkers,salary:vsView,insurance:praIns,settlement:praSettle,settings:praSettings}[tab()]();
  return portal('pra',p.name,'Philippine recruitment agency',v,`<p class="mut">${esc(p.email)}</p><button class="link" data-act="praLogout" ${cf('Log out?','You will return to the agency sign-in screen.','Log out')}>Log out</button>`);
}
function praAuth(){
  const a=S.praAuth;
  const wrap=c=>`<div class="auth"><div class="card"><img class="lg" src="${LOGO}" alt="Naya">${c}</div></div>`;
  if(a.stage==='signup')return wrap(`<h1 style="font-size:22px">Create your agency account</h1><p class="mut" style="margin:6px 0 18px">Use your company email. We’ll send a code to confirm it.</p>
    <label class="f">Company email<input id="pe" type="email" value="${esc(a.email||'hr@luntiantalent.ph')}" autocomplete="email"></label>
    <label class="f">Password<input id="pp" type="password" value="demo1234"></label>
    <button class="btn p" style="width:100%" data-act="praSignup">Send code</button><p class="sm mut" style="margin-top:12px;text-align:center"><button class="link" data-act="praStage" data-k="welcome">Back</button></p>`);
  if(a.stage==='login')return wrap(`<h1 style="font-size:22px">Log in</h1><p class="mut" style="margin:6px 0 18px">Use the company email and password you registered with.</p>
    <label class="f">Company email<input id="le2" type="email" value="${esc(a.email||'')}" autocomplete="email"></label>
    <label class="f">Password<input id="lp2" type="password" autocomplete="current-password"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">Email or password is incorrect.</div>`:''}
    <button class="btn p" style="width:100%" data-act="praLogin">Log in</button>
    <p style="text-align:center;margin-top:12px"><button class="link" data-act="praStage" data-k="forgot">Forgot password?</button></p>
    <div class="note" style="margin-top:16px">Demo accounts, password <b>demo1234</b>:<br>${S.pras.map(p=>`<button class="link" data-act="praFillLogin" data-k="${esc(p.email)}">${esc(p.email)}</button> <span class="sm mut">· ${p.status==='approved'?'approved':p.status==='rejected'?'rejected':'pending'}</span>`).join('<br>')}</div>
    <p class="sm mut" style="margin-top:12px;text-align:center"><button class="link" data-act="praStage" data-k="welcome">Back</button></p>`);
  if(a.stage==='forgot')return wrap(`<h1 style="font-size:22px">Forgot password</h1><p class="mut" style="margin:6px 0 18px">Enter your company email. We will send you a reset link.</p>
    <label class="f">Company email<input id="pfe" type="email" value="${esc(a.email||'')}" autocomplete="email"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">No NAYA account uses this email.</div>`:''}
    <button class="btn p" style="width:100%" data-act="praForgot">Send reset link</button><p class="sm mut" style="margin-top:12px;text-align:center"><button class="link" data-act="praStage" data-k="login">Back to log in</button></p>`);
  if(a.stage==='psent')return wrap(`<h1 style="font-size:22px">Check your email</h1><p class="mut" style="margin:6px 0 18px">We sent a reset link to <b>${esc(a.email)}</b>. The link works once and expires in 30 minutes.</p>
    <button class="btn" style="width:100%" data-act="praStage" data-k="preset">Open reset link (demo)</button><p class="sm mut" style="margin-top:12px;text-align:center"><button class="link" data-act="praStage" data-k="login">Back to log in</button></p>`);
  if(a.stage==='preset')return wrap(`<h1 style="font-size:22px">Set a new password</h1><p class="mut" style="margin:6px 0 18px">${esc(a.email)}</p>
    <label class="f">New password<input id="pr1" type="password"></label><label class="f">Confirm new password<input id="pr2" type="password"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">${a.err==='short'?'Use at least 8 characters.':'Passwords don’t match.'}</div>`:''}
    <button class="btn p" style="width:100%" data-act="praReset">Save password</button>`);
  if(a.stage==='otp')return wrap(`<h1 style="font-size:22px">Check your email</h1><p class="mut" style="margin:6px 0 18px">Enter the 6-digit code we sent to <b>${esc(a.email)}</b>.</p>
    <label class="f">Verification code<input id="po" class="otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label>
    <div class="note" style="margin-bottom:14px">Demo: the code is <b>123456</b>. <button class="link" data-act="fillOtp" data-k="po">Fill it in</button></div>
    <button class="btn p" style="width:100%" data-act="praOtp">Verify email</button>
    <p class="sm mut" style="text-align:center;margin-top:12px">Didn’t get the code? <button class="link" data-act="praResend">Resend code</button></p>`);
  if(a.stage==='company'){const d=a.draft||{};return wrap(`<div class="steps"><span class="done"><i>✓</i>Email</span><span class="on"><i>2</i>Company</span><span><i>3</i>Review</span></div>
    <h1 style="font-size:22px">Verify your company</h1><p class="mut" style="margin:6px 0 18px">Naya reviews this within 24 hours.</p>
    <label class="f">Registered company name<input id="cn" value="${esc(d.name||'Luntian Talent Solutions Inc.')}"></label>
    <label class="f">DMW license number<input id="cl" value="${esc(d.license||'DMW-LB-789-LB-110326-R')}"></label>
    ${phoneField('ccc','cph',d.phone||'+63 917 555 0123')}${a.err==='ph'?`<p class="sm" style="color:var(--red);margin:-6px 0 12px">Enter a valid contact number.</p>`:''}
    <p class="b sm" style="margin-bottom:8px">Business documents</p>
    ${drop('cdoc0','DMW license (PDF or photo)',(a.docs||{}).cdoc0)}
    <button class="btn p" style="width:100%;margin-top:8px" data-act="praSubmitCo" ${cf('Submit for review?','Naya will check your company details and documents within 24 hours. You can’t edit them while they’re being reviewed.','Submit')}>Submit for review</button>`)}
  return wrap(`<h1 style="font-size:24px;text-align:center">Agency portal</h1><p class="mut" style="text-align:center;margin:6px 0 22px">Protect your workers’ salaries with Naya Shield.</p>
    <button class="btn p" style="width:100%" data-act="praStage" data-k="login">Log in</button>
    <button class="btn" style="width:100%;margin-top:10px" data-act="praStage" data-k="signup">Create agency account</button>`);
}
const CC_LIST=[['+63','Philippines'],['+971','UAE'],['+65','Singapore'],['+966','Saudi Arabia'],['+974','Qatar'],['+852','Hong Kong']];
function praPending(p){
  const due=addDays(p.submitted,1);
  if(p.status==='rejected'){const f=MS.files||{};return `<div class="auth"><div class="card" style="width:min(520px,100%)"><div class="row" style="gap:12px;flex-wrap:nowrap;margin-bottom:14px"><div class="logo-box">${p.logo?`<img src="${p.logo}" alt="">`:esc(p.name[0])}</div><div><h1 style="font-size:20px">${esc(p.name)}</h1><p class="sm mut">${esc(p.email)}</p></div></div>
  <p style="margin-bottom:12px">${pill('Rejected','red')}</p>
  <div class="keybox red"><div class="kl">Reason from Naya</div><div class="kv" style="font-size:18px">${esc(p.reason||'Documents unclear')}</div><div class="ks">Rejected ${p.decidedAt?fmtTs(p.decidedAt):''}</div></div>
  <h3 style="margin-bottom:4px">Fix and resubmit</h3><p class="sm mut" style="margin-bottom:12px">Fix the issue above. You can change any detail and upload a new document. Naya reviews it within 24 hours.</p>
  <label class="f">Registered company name<input id="rn" value="${esc(p.name)}"></label>
  <label class="f">DMW license number<input id="rl" value="${esc(p.license)}"></label>
  ${phoneField('rcc','rph',p.phone)}${MS.err==='ph'?`<p class="sm" style="color:var(--red);margin:-6px 0 12px">Enter a valid contact number.</p>`:''}
  ${drop('rdoc','DMW license (replacement)',f.rdoc)}
  <p class="sm mut" style="margin-bottom:12px">Previously submitted: ${p.docs.map(esc).join(', ')}</p>
  <button class="btn p" style="width:100%" data-act="praResubmit" ${f.rdoc?'':'disabled'} ${cf('Resubmit for review?','Your replacement document goes back to Naya. Your status returns to Pending Admin Approval and Naya reviews it within 24 hours.','Resubmit')}>Resubmit for review</button>
  <p style="text-align:center;margin-top:12px"><button class="link" data-act="praLogout" ${cf('Log out?','You will return to the agency sign-in screen.','Log out')}>Log out</button></p></div></div>`}
  return `<div class="auth"><div class="card" style="text-align:center"><div class="logo-box" style="margin:0 auto 14px">${p.logo?`<img src="${p.logo}" alt="">`:esc(p.name[0])}</div>
  <h1 style="font-size:22px">${esc(p.name)}</h1><p style="margin:12px 0">${pill('Pending Admin Approval','amber')}</p>${p.round>1?`<p class="sm" style="margin-bottom:10px">Resubmitted ${fmtTs(p.at)} with a replacement document.</p>`:''}
  <p class="mut">We’re checking your documents. Expect a decision by <b>${fmt(due)}</b>. We’ll email ${esc(p.email)}.</p>
  <div class="note" style="margin-top:16px;text-align:left">Demo: open <b>Naya Admin → Agency approvals</b> to approve it.</div>
  <div class="row" style="justify-content:center;margin-top:16px"><button class="btn s" data-act="go" data-i="1">Go to Naya Admin</button><button class="btn s" data-act="praLogout" ${cf('Log out?','You will return to the agency sign-in screen.','Log out')}>Log out</button></div></div></div>`;
}
function praDash(){
  const ws=S.workers.filter(w=>w.praId===S.praId), m=ym(S.date);
  const onb=ws.filter(w=>w.docStatus==='approved'&&ym(w.addedOn)===m).length;
  const prem=S.tx.filter(x=>x.praId===S.praId&&x.type==='premium'&&ym(x.d)===m);
  const premAmt=prem.reduce((a,x)=>a+x.amount,0), pols=prem.reduce((a,x)=>a+x.wids.length,0);
  const active=ws.filter(w=>w.shield==='active').length, appr=ws.filter(w=>w.docStatus==='approved').length;
  const cl=S.claims.filter(c=>c.praId===S.praId), open=cl.filter(c=>!['compensated','rejected'].includes(c.status)).length;
  const comp=S.tx.filter(x=>x.praId===S.praId&&x.type==='compensation').reduce((a,x)=>a+x.amount,0);
  const groups=[['Naya Shield active',active,'#1fa863'],['Awaiting payment',ws.filter(w=>w.shield==='approved').length,'#e0a100'],['Insurer reviewing',ws.filter(w=>w.shield==='review').length,'#0b63e5'],['No Naya Shield',ws.filter(w=>w.docStatus==='approved'&&['none','rejected'].includes(w.shield)).length,'#aab3c2'],['Docs with Naya',ws.filter(w=>w.docStatus!=='approved').length,'#d7dce4']];
  const tot=ws.length||1;
  const att=[];
  const ap=ws.filter(w=>w.shield==='approved'); if(ap.length)att.push([`${ap.length} worker${ap.length>1?'s':''} approved by the insurer — pay to activate Naya Shield`,'insurance','Pay now']);
  const nn=ws.filter(w=>w.docStatus==='approved'&&['none','cancelled'].includes(w.shield)); if(nn.length)att.push([`${nn.length} worker${nn.length>1?'s have':' has'} no Naya Shield yet`,'insurance','Get Shield']);
  const rj=ws.filter(w=>w.docStatus==='rejected'||w.shield==='rejected'); if(rj.length)att.push([`${rj.length} need changes — fix and send again`,'workers','Review']);
  cl.filter(c=>c.status==='filed'||c.status==='investigating').forEach(c=>att.push([`Shield case ${c.id} open for ${W_(c.wid).name}`,'workers','View']));
  const notes=S.notes.filter(n=>n.to==='pra:'+S.praId).slice(0,6);
  return head('Dashboard',`${monName(m)} at a glance`,`<button class="btn p" data-act="addWorker">Add placement</button>`)+
  `<div class="grid k4">
   <div class="kpi"><div class="sm mut b">Workers onboarded this month</div><div class="v">${onb}</div><div class="s">${appr} verified workers in total</div></div>
   <div class="kpi"><div class="sm mut b">Naya Shield bought this month</div><div class="v">${usd(premAmt)}</div><div class="s">${php(premAmt)} · ${pols} polic${pols===1?'y':'ies'}</div></div>
   <div class="kpi"><div class="sm mut b">Workers protected</div><div class="v">${active}<span class="mut" style="font-size:16px"> / ${appr}</span></div><div class="s">${appr?Math.round(active/appr*100):0}% of verified workers</div></div>
   <div class="kpi"><div class="sm mut b">Shield cases</div><div class="v">${open} open</div><div class="s">${usd(comp)} paid to your workers so far</div></div></div>
  <div class="grid k2 sec">
   <div class="card"><h2>Protection across your workers</h2><p class="sm mut" style="margin:4px 0 14px">${ws.length} workers</p>
     <div class="bar" style="height:16px">${groups.map(g=>`<span style="width:${g[1]/tot*100}%;background:${g[2]}" title="${g[0]}"></span>`).join('')}</div>
     <div class="legend">${groups.map(g=>`<span><b style="background:${g[2]}"></b>${g[0]} · ${g[1]}</span>`).join('')}</div></div>
   <div class="card"><h2>Needs your attention</h2><div class="list" style="margin-top:6px">${att.length?att.map(a=>`<div><span class="dot" style="background:var(--amber)"></span><p style="flex:1">${esc(a[0])}</p><button class="btn s" data-act="tab" data-k="${a[1]}">${a[2]}</button></div>`).join(''):'<div class="empty" style="justify-content:center">All clear</div>'}</div></div></div>
  <div class="card sec"><h2>Recent activity</h2><div class="list" style="margin-top:6px">${notes.length?notes.map(n=>`<div><span class="dot"></span><div><p>${esc(n.text)}</p><p class="sm mut">${fmt(n.d)}</p></div></div>`).join(''):'<div class="empty">No activity yet</div>'}</div></div>`;
}
function praWorkers(){
  const ws=S.workers.filter(w=>w.praId===S.praId);
  const f=sub('wf','all');
  const flt={all:()=>true,wait:w=>w.docStatus==='pending',changes:w=>w.docStatus==='rejected',signup:w=>w.docStatus==='approved'&&!linkInfo(w).active,active:w=>w.docStatus==='approved'&&linkInfo(w).active&&!isEnded(w),ended:isEnded,declined:w=>w.docStatus==='declined'};
  const rows=ws.filter(flt[f]).sort((a,b)=>(b.at||'').localeCompare(a.at||'')).map(w=>`<tr class="click ${isNew(w.at)?'r-new':''}" data-act="worker" data-id="${w.id}" data-s="${esc((w.name+' '+w.position+' '+E_(w.employerId).name).toLowerCase())}"><td><b>${esc(w.name)}</b>${newTag(w.at)}<br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(E_(w.employerId).name)}<br><span class="sm mut">${esc(E_(w.employerId).country)}</span></td><td class="r nw">${mw(w,w.salary)}</td><td class="nw">${w.payday>=31?'Last day':'Day '+w.payday}</td><td class="nw sm">${fmtTs(w.at)}</td><td>${placePill(w)}${w.docStatus==='rejected'?`<br><span class="sm" style="color:var(--red)">${esc(w.reject||'')}</span>`:''}</td></tr>`);
  return head('Placements','Add a placement with each worker’s signed contract. Naya links workers and employers after Admin approval.',`<button class="btn p" data-act="addWorker">Add placement</button>`)+
  `<div class="qrow" style="justify-content:space-between">${seg('wf',[['all','All',ws.length],['wait','Waiting for Naya',ws.filter(flt.wait).length],['changes','Needs changes',ws.filter(flt.changes).length],['signup','Waiting for sign-up',ws.filter(flt.signup).length],['active','Active',ws.filter(flt.active).length],['ended','Ended',ws.filter(flt.ended).length],['declined','Rejected',ws.filter(flt.declined).length]],'all')}
  <input class="inp" id="wq" placeholder="Search name, job or employer" style="max-width:280px" aria-label="Search workers"></div>`+
  tbl(['Worker','Employer','Base salary','Payday','Added','Status'],rows,'No placements here yet. Click Add placement to upload your first contracts.');
}
const SAMPLES=[
 {dob:'1995-08-19',ppExp:'2033-06-14',benef:'Lourdes Dela Cruz (mother)',name:'Angelica Dela Cruz',psn:'4821-7730-1594-2268',passport:'P8842153B',position:'Guest Relations Officer',emp:'E1',salary:3300,payday:28,start:'2026-12-01',end:'2028-11-30'},
 {dob:'1987-05-02',ppExp:'2031-11-09',benef:'Ana Castillo (spouse)',name:'Ramon Castillo',psn:'5932-8841-2605-3379',passport:'P9953264C',position:'Pipefitter',emp:'E3',salary:3750,payday:15,start:'2026-12-01',end:'2028-11-30'},
 {dob:'1993-10-27',ppExp:'2032-09-21',benef:'Mario Navarro (father)',name:'Kristine Navarro',psn:'6043-9952-3716-4480',passport:'P1064375D',position:'Caregiver',emp:'E2',salary:1500,payday:10,start:'2026-12-01',end:'2028-11-30'}];
const SAMPLE_POOL={E1:[0,3,4],E2:[2],E3:[1]};
const EXTRA_SAMPLES=[
 {dob:'1998-02-11',ppExp:'2034-01-30',benef:'Rosa Mercado (mother)',name:'Joel Mercado',psn:'7154-0063-4827-5591',passport:'P2175486E',position:'Kitchen Steward',emp:'E1',salary:2400,payday:28,start:'2026-12-01',end:'2028-11-30'},
 {dob:'1996-12-03',ppExp:'2033-03-18',benef:'Edgar Lopez (father)',name:'Princess Lopez',psn:'8265-1174-5938-6602',passport:'P3286597F',position:'Housekeeping Attendant',emp:'E1',salary:2300,payday:28,start:'2026-12-01',end:'2028-11-30'}];
const SAMPLE_ALL=()=>SAMPLES.concat(EXTRA_SAMPLES);
const UP_OK=/\.(pdf|jpe?g|png)$/i;
let upSeq=1;
const IS_IMG=n=>/\.(jpe?g|png)$/i.test(n);
function upStart(it){it.st='up';it.pct=0;it.err='';
  const t=setInterval(()=>{if(!MS.up||!MS.up.includes(it)){clearInterval(t);return}
    it.pct=Math.min(100,it.pct+25);
    if(it.pct>=100){clearInterval(t);
      if(it.failOnce){it.failOnce=false;it.st='fail';it.err='Upload failed. Check your connection and try again.'}
      else if(it.photo){it.st='chk';setTimeout(()=>{if(!MS.up||!MS.up.includes(it))return;
        if(it.unclear){it.st='fail';it.retake=1;it.err='Photo is unclear. Retake it in good light with all four edges of the page visible.'}else it.st='ok';
        if(modal===addWorkerModal&&MS.step===1)render()},700)}
      else it.st='ok'}
    if(modal===addWorkerModal&&MS.step===1)render()},260)}
function upAdd(list){MS.up=MS.up||[];MS.mixed=false;
  for(const x of list){const it={id:upSeq++,name:x.name,s:x.s,failOnce:x.failOnce,unclear:x.unclear,photo:IS_IMG(x.name),pages:x.pages||[],emp:null};
    MS.up.push(it);
    if(!UP_OK.test(x.name)){it.st='fail';it.pct=0;it.bad=1;it.err='Use a PDF, JPG or PNG file.';continue}
    upStart(it)}
  render()}
function upEmpCheck(){const ok=(MS.up||[]).filter(x=>x.st==='ok'&&x.emp);return new Set(ok.map(x=>x.emp)).size>1}
const AW_W=[['email','Signup email'],['name','Full name'],['psn','PhilSys number'],['passport','Passport number'],['position','Position'],['salary','Monthly base salary'],['cur','Currency'],['payday','Payday'],['dob','Date of birth'],['benef','Beneficiary'],['start','Contract start'],['end','Contract end']];
const AW_E=[['name','Registered legal name'],['type','Employer type'],['regId','Registered ID'],['email','Signup email'],['rep','Authorized representative'],['address','Business address'],['contact','Contact']];
function awErrs(w){const e={};
  for(const [k] of AW_W)if(String(w[k]??'').trim()==='')e[k]='Required';
  if(!e.email&&!EMAIL_OK(w.email))e.email='Enter a valid email';
  if(!e.payday&&!(Number.isInteger(+w.payday)&&+w.payday>=1&&+w.payday<=31))e.payday='Payday must be 1–31';
  if(!e.salary&&!(+w.salary>0))e.salary='Enter an amount above 0';
  if(!e.start&&!e.end&&w.end<=w.start)e.end='Contract end must be after contract start';
  if(!e.psn){const id=normId(w.psn);
    if(S.workers.some(x=>normId(x.psn)===id&&x.docStatus!=='rejected')||(MS.ws||[]).filter(x=>normId(x.psn)===id).length>1)e.psn='This worker already has a placement. Contact Naya Admin.'}
  if(!e.email&&!e.psn&&['idOther','emailOther','both'].includes(acctOf('w',w).st))e.email=ACCT_ERR[acctOf('w',w).st];
  return e}
const ACCT_ERR={idOther:'This ID is registered with a different email. Use the email on that account, or contact Naya Admin.',emailOther:'This email is used by another account. Use a different email, or contact Naya Admin.',both:'This ID and email belong to different accounts. Contact Naya Admin.'};
function awEmpErrs(m){const e={};for(const [k] of AW_E)if(String(m[k]??'').trim()==='')e[k]='Required';if(!e.email&&!EMAIL_OK(m.email))e.email='Enter a valid email';const st=acctOf('e',m).st;if(!e.email&&ACCT_ERR[st])e.email=ACCT_ERR[st];return e}
function awMatch(m){const r=acctOf('e',m);return r.st==='found'?r.rec:false}
function acctHtml(kind,o){const r=acctOf(kind,o),W=kind==='w',who=W?'worker':'employer',idl=W?'PhilSys number':'Registered ID';
  const demo=(()=>{const l=W?WORKER_ACCTS:S.employers,own=l.find(x=>x[W?'psn':'regId']&&normId(x[W?'psn':'regId'])===normId(W?o.psn:o.regId)),other=l.find(x=>x!==own&&x.email);
    const b=(em,t)=>`<button class="link" data-act="awFillEm" data-k="${esc(em)}">${t}</button>`;
    return `<p class="sm mut" style="margin-top:6px">Demo: ${[own?b(own.email,'matching email'):'',own?b('new.'+who+'@gmail.com','different email'):'',other?b(other.email,'email of another account'):'',!own?b('new.'+who+'@gmail.com','new email'):''].filter(Boolean).join(' · ')}</p>`})();
  let h;
  if(r.st==='found')h=`<div class="note g"><b>${W?'Worker':'Employer'} account found</b> · ${esc(W?r.rec.name:eName(r.rec))}. Naya links ${W?'this placement':'these placements'} to this account after Admin approval.${r.noId?' The Registered ID and company details from the contract are saved to the account then.':''}</div>`;
  else if(r.st==='both')h=`<div class="note r"><b>⛔ This ${idl} and email belong to different accounts.</b> This placement can’t be sent. Contact Naya Admin.</div>`;
  else if(r.st==='idOther')h=`<div class="note r"><b>⛔ This ${idl} is already registered with a different email.</b> Use the email on that account, or contact Naya Admin.</div>`;
  else if(r.st==='emailOther')h=`<div class="note r"><b>⛔ This email is already used by another ${who} account.</b> Use a different email, or contact Naya Admin.</div>`;
  else if(r.st==='new')h=`<div class="note">New ${who}. No account uses this ${idl} or email. The ${who} signs up with this email, and Naya links them after Admin approval.</div>`;
  else h=`<div class="note">Enter the signup email. Naya checks the ${idl} and email for an existing ${who} account.</div>`;
  return h+demo}
const acctShort=(kind,o)=>({found:'Account found',idOther:'⚠ ID registered with a different email',emailOther:'⚠ Email used by another account',both:'⚠ ID and email belong to different accounts',new:'New account'})[acctOf(kind,o).st]||'';
const regHint=t=>t==='Household'?'Household employer: national ID number':'Corporate employer: Business Registration Number';
function awMatchHtml(m){return acctHtml('e',m)}
const W_LOW=[['salary'],['payday'],['dob']];
const AW_ROWS_W=[['name','Full name'],['psn','PhilSys number'],['passport','Passport number'],['position','Position'],['salary','Monthly base salary'],['payday','Payday'],['dob','Date of birth'],['benef','Beneficiary'],['start','Contract start'],['end','Contract end']];
const AW_ROWS_E=[['name','Registered legal name'],['type','Employer type'],['regId','Registered ID'],['rep','Authorized representative'],['address','Business address'],['contact','Contact']];
function awCard(){const i=MS.cur;return i===0?MS.emp:MS.ws[i-1]}
function awErrOf(i){return i===0?awEmpErrs(MS.emp):awErrs(MS.ws[i-1])}
function awStepsHtml(){const n=MS.ws.length,items=[['Employer',MS.emp._ok]].concat(MS.ws.map((w,i)=>[w.name||'Worker '+(i+1),w._ok])).concat([['Send',false]]);
  return items.map(([l,ok],i)=>`<button class="${ok?'ok':''} ${i===MS.cur?'on':''}" data-act="awGo" data-k="${i}" ${i===MS.cur?'aria-current="step"':''}><i>${ok?'✓':i===n+1?'→':i+1}</i>${esc(l)}</button>`).join('')}
function awAllOk(){return MS.emp._ok&&MS.ws.every(w=>w._ok)&&!Object.keys(awEmpErrs(MS.emp)).length&&MS.ws.every(w=>!Object.keys(awErrs(w)).length)}
function awCheck(){if(modal!==addWorkerModal||MS.step!==3)return;
  const n=MS.ws.length;
  if(MS.cur<=n){const o=awCard(),er=awErrOf(MS.cur);
    document.querySelectorAll('[data-er]').forEach(x=>{const k=x.dataset.er.split(':')[1],t=o._all||(o._t||{})[k];x.textContent=(er[k]&&(er[k]!=='Required'||t)&&!Object.values(ACCT_ERR).includes(er[k]))?er[k]:''});
    const rh=document.getElementById('awRegHint');if(rh)rh.textContent=regHint(MS.emp.type);
    const mh=document.getElementById('awMatch');if(mh)mh.innerHTML=awMatchHtml(MS.emp);const ah=document.getElementById('awAcct');if(ah&&MS.cur>0)ah.innerHTML=acctHtml('w',awCard())}
  const sb=document.getElementById('awSteps');if(sb)sb.innerHTML=awStepsHtml();
  const nb=document.getElementById('awNext');if(nb&&MS.cur<=n)nb.textContent=awCard()._ok?'Next →':'Confirm & next →';
  const btn=document.getElementById('awSend');if(btn)btn.disabled=!awAllOk();
  const st=document.getElementById('awStatus');if(st){const left=[MS.emp._ok?0:1,...MS.ws.map(w=>w._ok?0:1)].reduce((a,b)=>a+b,0);
    st.style.color=left?'var(--amber)':'var(--green)';st.textContent=left?`${left} of ${n+1} still to confirm`:`✓ All ${n+1} confirmed`}}
function awVal(o,k){if(k==='salary')return (o.cur||'')+' '+Number(o.salary||0).toLocaleString('en-US');if(k==='payday')return o.payday?'Day '+o.payday+' of each month':'';if(['dob','start','end'].includes(k))return o[k]?fmt(o[k]):'';if(k==='pt')return o.pt+' · '+(o.pa||'');return o[k]||''}
function awRows(o,rows,er){return `<div class="awrows">${rows.map(([k,l])=>{const low=(o._low||[]).includes(k),e=er[k]||(k==='salary'&&er.cur)||(k==='pt'&&er.pa),v=awVal(o,k);
  return `<button class="awrow ${e?'bad':low?'low':''}" data-act="awEdit" data-k="${k}" aria-label="Edit ${esc(l)}"><span class="k">${esc(l)}</span><span class="v">${v?esc(v):'<span class="mut">Missing</span>'}${e?`<span class="badtag">${esc(e)}</span>`:low?'<span class="lowtag">⚠ Check this · AI wasn’t sure</span>':''}</span></button>`}).join('')}</div>`}
function addWorkerModal(){
  const up=MS.up||[];
  if(MS.step===2)return `<div class="mhd"><h2>Reading the contracts…</h2><button class="x" data-act="close">×</button></div><div class="spin"></div><p class="mut" style="text-align:center">Finding each worker, the employer, salary and payday.</p>`;
  if(MS.step===3){const n=MS.ws.length,i=MS.cur,m=MS.emp;
    const sendView=i===n+1;
    const head=`<div class="mhd"><div><h2>Check the details</h2><p class="sm mut">Compare each card with the contract, then confirm. <span class="ai">AI-extracted · editable</span></p></div><button class="x" data-act="close">×</button></div><div class="awsteps" id="awSteps">${awStepsHtml()}</div>`;
    if(sendView){const match=awMatch(m);
      return head+`<h3 style="margin-bottom:10px">Ready to send</h3>
      <div class="awrows" style="margin-bottom:14px"><button class="awrow" data-act="awGo" data-k="0"><span class="k">Employer ${m._ok?'✓':''}</span><span class="v">${esc(m.name)}<span class="fhint">${esc(m.email||'No signup email')} · ${esc(acctShort('e',m))}</span></span></button>
      ${MS.ws.map((w,j)=>`<button class="awrow" data-act="awGo" data-k="${j+1}"><span class="k">Worker ${j+1} ${w._ok?'✓':''}</span><span class="v">${esc(w.name)}<span class="fhint">${esc(w.email||'No signup email')} · ${esc(acctShort('w',w))} · ${esc(awVal(w,'salary'))} · ${esc(awVal(w,'payday'))}</span>${w._ok?'':'<span class="lowtag">Not confirmed yet</span>'}</span></button>`).join('')}</div>
      <p class="sm mut">Naya creates ${n} placement${n>1?'s':''} with the status <b>Pending Admin Approval</b>.</p>
      <div class="awfoot"><p class="sm" id="awStatus" style="font-weight:600"></p><div class="mft"><button class="btn" data-act="awGo" data-k="${n}">Back</button><button class="btn p" id="awSend" data-act="submitWorker" disabled ${cf('Send for verification?',`${n} placement${n>1?'s':''} go${n>1?'':'es'} to Naya Admin. Each one is Pending Admin Approval until Naya checks it.`,'Send for verification')}>Send for verification</button></div></div>`}
    const o=awCard(),isE=i===0,er=awErrOf(i),src=isE?MS.ws[0]._src:o._src,g=isE?'e':'w';
    const low=k=>(o._low||[]).includes(k)?' <span class="lowtag" style="display:inline">⚠ AI wasn’t sure</span>':'';
    const fi=(k,l,attrs='',type='text',hint='')=>`<label class="f">${l}${low(k)}<input data-${g}="${k}" type="${type}" ${attrs} value="${esc(o[k]??'')}">${hint}<span class="ferr" data-er="${g}:${k}"></span></label>`;
    const sel=(k,l,opts)=>`<label class="f">${l}${low(k)}<select data-${g}="${k}">${opts.map(x=>`<option ${x===o[k]?'selected':''}>${x}</option>`).join('')}</select><span class="ferr" data-er="${g}:${k}"></span></label>`;
    const key=isE?`<div class="awkey">${fi('email','Employer signup email','placeholder="employer@company.com" autocomplete="off"','email')}<div id="awMatch" style="margin:-4px 0 12px">${awMatchHtml(m)}</div></div>`
      :`<div class="awkey">${fi('email','Worker signup email','placeholder="worker@email.com" autocomplete="off"','email')}<p class="sm mut" style="margin:-6px 0 10px">The worker registers on Naya with this same email.</p><div id="awAcct" style="margin-bottom:12px">${acctHtml('w',o)}</div></div>`;
    const edit=isE?`<div class="fg">${fi('name','Registered legal name')}${sel('type','Employer type',['Corporate','Household'])}${fi('regId','Registered ID','','text',`<span class="fhint" id="awRegHint">${regHint(m.type)}</span>`)}${fi('rep','Authorized representative')}${fi('address','Business address')}${fi('contact','Contact')}</div>`
      :`<div class="fg">${fi('name','Full name')}${fi('psn','PhilSys number')}${fi('passport','Passport number')}${fi('position','Position')}${fi('salary','Monthly base salary','min="0" step="0.01"','number')}${sel('cur','Currency',['AED','SGD','SAR','QAR','HKD','USD','TWD','KWD'])}${fi('payday','Payday (day of month)','min="1" max="31"','number')}${fi('dob','Date of birth','','date')}${fi('benef','Beneficiary')}${fi('start','Contract start','','date')}${fi('end','Contract end','','date')}</div>`;
    const title=isE?`Employer${n>1?` <span class="sm mut" style="font-weight:600">· shared by all ${n} workers</span>`:''}`:`${esc(o.name||'Worker')} <span class="sm mut" style="font-weight:600">· worker ${i} of ${n}</span>`;
    const lowN=(o._low||[]).length;
    return head+`<div class="awrev">
      <div class="docpane ${MS.showDoc?'show':''}"><div class="docbar"><span class="sm mut"><b>${esc(src.file)}</b> · ${src.photo?'photo · ':''}page 1 of ${src.np||1}</span><span class="sm mut"><mark style="background:#ffe3a8;border-radius:3px;padding:0 4px;color:#1d2430">amber</mark> = AI wasn’t sure</span></div>${contractHtml(src,MS.empSrc,src._low)}</div>
      <div><div class="row sp" style="margin-bottom:10px"><h3>${title}${o._ok?' <span class="pill green">Confirmed</span>':''}</h3><span class="row" style="gap:6px"><button class="btn s mobonly" data-act="awDoc">${MS.showDoc?'Hide contract':'View contract'}</button><button class="btn s" data-act="awEditT">${MS.ed?'Done editing':'✎ Edit'}</button></span></div>
      ${!isE&&er.psn&&er.psn.startsWith('This worker already')?`<div class="note r" style="margin-bottom:12px"><b>⛔ ${esc(er.psn)}</b> This placement can’t be sent.</div>`:''}${key}
      ${lowN&&!MS.ed?`<p class="sm" style="color:var(--amber);font-weight:600;margin-bottom:8px">⚠ ${lowN} field${lowN>1?'s':''} to double-check against the contract.</p>`:''}
      ${MS.ed?edit:awRows(o,isE?AW_ROWS_E:AW_ROWS_W,Object.fromEntries(Object.entries(er).filter(([k,v])=>o._all||(o._t||{})[k]||v!=='Required')))}</div></div>
      <div class="awfoot"><p class="sm" id="awStatus" style="font-weight:600"></p><div class="mft">${i>0?`<button class="btn" data-act="awGo" data-k="${i-1}">Back</button>`:''}<button class="btn p" id="awNext" data-act="awConfirm">${o._ok?'Next →':'Confirm & next →'}</button></div></div>`}
  const uploading=up.some(x=>x.st==='up'||x.st==='chk'),failed=up.some(x=>x.st==='fail'),okN=up.filter(x=>x.st==='ok').length,mixed=upEmpCheck();
  const ready=okN>0&&!uploading&&!failed&&!mixed;
  const rows=up.map(x=>{const np=1+x.pages.length;return `<div class="uprow ${x.st==='fail'?'fail':''}"><span class="ico">${x.st==='ok'?'✓':x.st==='fail'?'!':x.photo?'IMG':'PDF'}</span><div class="nm"><b class="sm">${esc(x.name)}</b>${x.pages.length?`<span class="sm mut"> + ${x.pages.length} more page${x.pages.length>1?'s':''}</span>`:''}
     ${x.st==='up'?`<div class="upbar" role="progressbar" aria-valuenow="${x.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${x.pct}%"></i></div><span class="sm mut">Uploading… ${x.pct}%</span>`
      :x.st==='chk'?`<br><span class="sm mut">Checking photo quality…</span>`
      :x.st==='fail'?`<br><span class="sm" style="color:var(--red)">${esc(x.err)}</span>`
      :`<br><span class="sm mut">${x.photo?`Photo · ${np} page${np>1?'s':''} · clear`:'E-document'}${x.emp?' · Employer: '+esc(E_(x.emp).name):''}</span>`}</div>
     <span class="row" style="gap:6px;flex-wrap:nowrap">${x.st==='fail'&&x.retake?`<label class="btn s" style="position:relative">Replace photo<input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" data-replace="${x.id}" style="position:absolute;inset:0;opacity:0"></label>`:x.st==='fail'&&!x.bad?`<button class="btn s" data-act="upRetry" data-k="${x.id}">Retry</button>`:''}
     ${x.st==='ok'&&x.photo?`<label class="btn s" style="position:relative">+ Add page<input type="file" multiple accept=".jpg,.jpeg,.png,image/jpeg,image/png" data-addpage="${x.id}" style="position:absolute;inset:0;opacity:0" aria-label="Add a page to ${esc(x.name)}"></label>`:''}
     <button class="btn s" data-act="upRemove" data-k="${x.id}" aria-label="Remove ${esc(x.name)}">Remove</button></span></div>`}).join('');
  return `<div class="mhd"><div><h2>New placement</h2><p class="sm mut">Upload signed English contracts, as e-documents or photos. One contract per worker, all for the same employer.</p></div><button class="x" data-act="close">×</button></div>
  ${mixed?`<div class="note r" style="margin-bottom:12px"><b>Upload a separate batch for each employer.</b> These contracts are for different employers. Remove the ones that don’t belong in this batch.</div>`:''}
  <label class="drop"><span class="ico">PDF</span><span><b class="sm">Signed employment contracts</b><br><span class="sm mut">Tap to upload · PDF, JPG or PNG · you can pick several<br>Photos: good light, all edges visible. Add extra pages after upload.</span></span><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" data-pfiles="1"></label>
  ${rows}
  ${failed&&!uploading?`<p class="sm" style="color:var(--red);margin:4px 0 0">Retry or remove the files that failed.</p>`:''}
  <div class="mft"><span class="row" style="gap:8px"><button class="btn" data-act="sampleDocs">Sample: same employer</button><button class="btn" data-act="sampleMixed">Sample: mixed employers</button><button class="btn" data-act="sampleFail">Sample: failed upload</button></span><button class="btn p" data-act="readContract" ${ready?'':'disabled'}>Read ${okN>1?okN+' contracts':'contract'}</button></div>`;
}
/* End placement: 1 form, 2 check */
function endBox(w){const x=w.ended,fn=esc(w.name.split(' ')[0]),why=esc(x.why),lm=monName(endLast(w,x.on));
  if(x.st==='no')return ['red','Worker says: I still work here',`Naya Admin is checking. Salary records continue until then. You entered: last working day ${fmt(x.on)} · ${why}.`];
  const a={ask:`${fn} can answer until ${fmt(endAskBy(w))}.`,yes:`${fn} agreed.`,auto:`${fn} didn’t answer in ${END_DAYS} days.`,final:'Checked by Naya Admin.'}[x.st];
  return [isEnded(w)?'':'amber',isEnded(w)?'Ended':'Active · ending soon',`Last working day ${fmt(x.on)} · ${why}. Last salary: ${lm}. ${a}`,x.st==='ask'?'undo':'']}
function endModal(){const w=W_(MS.id),f=MS.f,e=MS.err||{},fn=esc(w.name.split(' ')[0]),H=(t,s)=>`<div class="mhd"><div><h2>${t}</h2><p class="sm mut">${s}</p></div><button class="x" data-act="close">×</button></div>`;
  const er=k=>e[k]?`<span class="ferr">${e[k]}</span>`:'',who=`${esc(w.name)} · ${esc(E_(w.employerId).name)}`;
  if(MS.step===2){const lm=monName(endLast(w,f.on)),off=endOff(w,f.on),open=S.cycles.filter(c=>c.wid===w.id&&salState(c)[0]==='topay'&&!off.includes(c));
    const L=(a,b)=>`<div class="awrow" style="cursor:default"><span class="k">${a}</span><span class="v">${b}</span></div>`,sl=c=>`${monName(c.ym)} · ${mw(w,c.salary)}`;
    return H('Check before you end it',who)+`<div class="awrows" style="margin-bottom:12px">${L('Last working day',`<b>${fmt(f.on)}</b>`)}${L('Reason',esc(f.why==='Other'?f.note.trim():f.why))}${salOn(w)?L('Last salary',`<b>${lm}</b>`)+(open.length?L('Still to pay',open.map(sl).join('<br>')+'<br><span class="sm mut">The employer still has to pay.</span>'):'')+(off.length?L('Cancelled',off.map(sl).join('<br>')+'<br><span class="sm mut">After the last working day. Nobody has to pay.</span>'):''):''}</div>
    <div class="note" style="margin-bottom:12px">${fn} and the employer are told. ${fn} has ${END_DAYS} days to say “I still work here”. If that happens, Naya Admin checks it.</div>
    <div class="mft"><button class="btn" data-act="endBack">Back</button><button class="btn d" data-act="endSave">End placement</button></div>`}
  return H('End placement',who)+`<label class="f">Last working day<input id="end-on" type="date" value="${esc(f.on)}" min="${w.start}" max="${w.end}">${er('on')}</label>
  <label class="f">Reason<select id="end-why"><option value="">Choose a reason</option>${END_WHY.map(x=>`<option ${f.why===x?'selected':''}>${x}</option>`).join('')}</select>${er('why')}</label>
  ${f.why==='Other'?`<label class="f">Write the reason<input id="end-note" value="${esc(f.note)}" maxlength="120">${er('note')}</label>`:''}
  <div class="mft"><button class="btn" data-act="endCancel">Cancel</button><button class="btn p" data-act="endNext">Next</button></div>`}
function workerModal(){
  const w=W_(MS.id), e=E_(w.employerId), cs=S.cycles.filter(c=>c.wid===w.id).sort((a,b)=>b.due.localeCompare(a.due)), cl=S.claims.filter(c=>c.wid===w.id);
  return `<div class="mhd"><div><h2>${esc(w.name)}</h2><p class="sm mut">${esc(w.position)} · added ${fmt(w.addedOn)}</p></div><button class="x" data-act="close">×</button></div>
  <p style="margin-bottom:14px">${placePill(w)}</p>
  ${(()=>{const nx=w.docStatus==='pending'?['amber','Pending Admin Approval','Naya Admin is checking this placement. Target: 24 hours from '+fmtTs(w.at)+'.']:w.docStatus==='rejected'?['red','Needs Changes','Naya’s reason: '+esc(w.reject||''),'fix','Fix and send again']:w.docStatus==='declined'?['red','Rejected','Naya’s reason: '+esc(w.reject||'')+'. This placement can’t be sent again. If it was a mistake, add a new placement.']:linkInfo(w).active&&w.ended?endBox(w):linkInfo(w).active?['green','Active','The worker and employer accounts are linked.','end']:['amber','Approved – Waiting for Sign-up','Invite sent. Waiting for '+linkInfo(w).miss+' sign-up.'];return `<div class="keybox ${nx[0]}"><div class="row sp"><div><div class="kl">${nx[1]}</div><div class="ks" style="margin-top:4px">${nx[2]}</div></div>${nx[3]==='fix'?`<button class="btn p s" data-act="resubmit" data-id="${w.id}">${nx[4]}</button>`:nx[3]==='end'?`<button class="btn s" data-act="endOpen" data-id="${w.id}">End placement</button>`:nx[3]==='undo'?`<button class="btn s" data-act="endUndo" data-id="${w.id}" ${cf('Undo the end?',esc(w.name)+' is told that the job continues. Salary records continue too.','Undo')}>Undo</button>`:nx[3]?`<button class="btn p s" data-act="goIns" data-k="${nx[3]}">${nx[4]}</button>`:''}</div></div>`})()}
  ${w.docStatus==='approved'?suLines(w):''}
  <div class="grid k2"><div><h3 style="margin-bottom:8px">Worker</h3><dl class="dl"><dt>PhilSys</dt><dd>${esc(w.psn)}</dd><dt>Passport</dt><dd>${esc(w.passport)}</dd><dt>Base salary</dt><dd>${mw(w,w.salary)} / month</dd><dt>Payday</dt><dd>${payDayTxt(w.payday)}</dd><dt>Payout account</dt><dd>${esc(w.app?payoutOf(w):'Added by the worker in the Naya app')}</dd><dt>Contract</dt><dd>${fmt(w.start)} – ${fmt(w.end)}</dd>${endOn(w)?`<dt>Last working day</dt><dd>${fmt(w.ended.on)}</dd>`:''}</dl></div>
  <div><h3 style="margin-bottom:8px">Employer</h3><dl class="dl"><dt>Legal name</dt><dd>${esc(e.name)}</dd><dt>Address</dt><dd>${esc(e.address)}</dd><dt>Representative</dt><dd>${esc(e.rep)}</dd><dt>Contact</dt><dd>${esc(e.contact)}</dd></dl></div></div>
  ${w.policy&&false?`<div class="sec"><h3 style="margin-bottom:8px">Naya Shield</h3><dl class="dl"><dt>Policy</dt><dd>${esc(w.policy)}</dd><dt>Insurer</dt><dd>${esc(I_(w.insurerId).name)}</dd><dt>Plan</dt><dd>${plan(w.plan)}</dd><dt>Valid</dt><dd>${fmt(w.pStart)} – ${fmt(w.pEnd)}</dd></dl></div>`:''}
  <div class="sec"><h3 style="margin-bottom:8px">Salary tracking</h3>${cs.length&&salOn(w)?tbl(['Month','Salary','Status',''],cs.map(c=>`<tr><td class="nw">${monName(c.ym)}</td><td class="r nw">${mw(w,c.salary)}</td><td>${vsPill(c)}</td><td class="r nw" style="width:1%">${seeBtn(c,'w',monName(c.ym))}</td></tr>`)):cs.length?tbl(['Payday','Base','Confirmed','Status'],cs.map(c=>`<tr><td class="nw">${fmt(c.due)}</td><td class="r">${mw(w,c.salary)}</td><td class="r">${mw(w,verified(c))}</td><td>${cyclePill(c)}</td></tr>`)):'<p class="mut sm">No paydays yet.</p>'}</div>
  <div class="sec"><h3 style="margin-bottom:8px">Compliance information</h3>${complianceDl(w)}</div>
  ${false&&cl.length?`<div class="sec"><h3 style="margin-bottom:8px">Shield cases</h3>${cl.map(c=>`<p>${esc(c.id)} · ${monShort(c.ym)} · ${mw(w,c.payout)} · ${claimPill(c)}</p>`).join('')}</div>`:''}`;
}
function praIns(){
  const ws=S.workers.filter(w=>w.praId===S.praId), I=S.ins;
  const elig=ws.filter(w=>w.docStatus==='approved'&&['none','rejected','cancelled'].includes(w.shield));
  const apps=ws.filter(w=>['review','approved','rejected'].includes(w.shield));
  const pays=ws.filter(w=>w.shield==='approved'), psel=(MS.pay||[]).filter(id=>pays.find(w=>w.id===id));
  const pTot=psel.reduce((a,id)=>a+W_(id).premium,0);
  const st=!I.provider?1:!I.plan?2:3, v=sub('pins','buy'), mine=S.changes.filter(c=>c.praId===S.praId);
  const tabs=seg('pins',[['buy','Buy Naya Shield'],['apps','Applications & payment',pays.length],['pol','Policies'],['chg','Changes',mine.filter(c=>c.status==='pending').length]],'buy');
  const H=head('Insurance','Buy and manage Naya Shield for your workers.')+tabs;
  if(v==='pol')return H+`<p class="sm mut" style="margin:-4px 0 10px">Click a policy for issuance details, payment confirmation, or to request an endorsement or cancellation.</p>`+policyTable(ws.filter(w=>w.policy));
  if(v==='chg')return H+changeTable(mine);
  if(v==='apps')return H+`<div class="row sp" style="margin-bottom:10px"><p class="sm mut">Tick approved workers to pay for them together.</p><button class="btn g" data-act="checkout" ${psel.length?'':'disabled'}>Pay for ${psel.length} · ${usd(pTot)}</button></div>
   ${tbl(['','Worker','Insurer · plan','Premium','Status'],apps.sort((a,b)=>({approved:0,review:1,rejected:2}[a.shield]-{approved:0,review:1,rejected:2}[b.shield])).map(w=>{const at=w.shield==='approved'?(w.approvedAt||w.appliedAt):w.appliedAt;return `<tr class="${at&&isNew(at)?'r-new':''}"><td>${w.shield==='approved'?`<input type="checkbox" data-act="selPay" data-id="${w.id}" ${psel.includes(w.id)?'checked':''} aria-label="Pay for ${esc(w.name)}">`:''}</td><td><b>${esc(w.name)}</b>${at?newTag(at):''}${at?`<br><span class="sm mut">${w.shield==='approved'?'Approved':'Sent'} ${agoTxt(at)}</span>`:''}</td><td>${esc(I_(w.insurerId).name)}<br><span class="sm mut">${plan(w.plan)}</span></td><td class="r">${w.premium?usd(w.premium):'<span class="mut">Pending</span>'}</td><td>${shieldPill(w)}${w.shield==='rejected'&&w.reject?`<br><span class="sm mut">${esc(w.reject)}</span>`:''}</td></tr>`}),'No applications yet.','')}`;
  return H+`<div class="card"><div class="steps">${['Choose insurer','Choose plan','Choose workers'].map((l,i)=>`<span class="${st>i+1?'done':st===i+1?'on':''}"><i>${st>i+1?'✓':i+1}</i>${l}</span>`).join('')}</div>
   <div class="grid k2">${S.insurers.map(i=>`<button class="choice ${I.provider===i.id?'on':''}" data-act="insProv" data-k="${i.id}"><div class="row sp"><h3>${esc(i.name)}</h3>${I.provider===i.id?pill('Selected','blue'):''}</div><p class="sm mut" style="margin-top:4px">${esc(i.blurb)}</p><p class="sm" style="margin-top:8px">Unpaid Salary Protection</p></button>`).join('')}</div>
   ${I.provider?`<h3 style="margin:20px 0 10px">Unpaid Salary Protection — pick coverage</h3><div class="grid k2">${[20,50].map(p=>`<button class="choice ${I.plan===p?'on':''}" data-act="insPlan" data-k="${p}"><div class="row sp"><h3>${p==50?'Shield Plus':'Shield Basic'}</h3>${I.plan===p?pill('Selected','blue'):''}</div><div class="big">${p}% <span class="sm mut" style="font-weight:600">of monthly base salary</span></div><p style="margin-top:6px"><b>${usd(p==20?10:20)}</b> <span class="mut">/ worker / year · ${php(p==20?10:20)}</span></p><p class="sm mut" style="margin-top:6px">Paid out if salary isn’t confirmed 7 days after payday.</p></button>`).join('')}</div><p class="sm mut" style="margin-top:8px">The insurer confirms the final price after checking each worker’s contract. Higher salaries cost more.</p>`:''}
   ${I.plan?`<h3 style="margin:20px 0 10px">Workers without Naya Shield</h3>${tbl([`<input type="checkbox" data-act="selAll" ${elig.length&&I.sel.length===elig.length?'checked':''} aria-label="Select all">`,'Worker','Employer','Base salary','Est. premium'],elig.map(w=>`<tr><td><input type="checkbox" data-act="selW" data-id="${w.id}" ${I.sel.includes(w.id)?'checked':''} aria-label="Select ${esc(w.name)}"></td><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(E_(w.employerId).name)}</td><td class="r">${mw(w,w.salary)}</td><td class="r">${usd(premiumFor(I.plan,uw(w,w.salary)))}</td></tr>`),'Every verified worker already has Naya Shield or is in review.','')}
   <div class="mft"><button class="btn p" data-act="insSend" ${I.sel.length?'':'disabled'} ${cf('Send for insurer review?',I.sel.length+' worker(s) and their contract, ID and passport will be sent to '+I_(I.provider).name+' for '+plan(I.plan)+'.','Send')}>Send ${I.sel.length||''} worker${I.sel.length===1?'':'s'} to ${esc(I_(I.provider).name)}</button></div>`:''}</div>`;
}
function checkoutModal(){
  const ids=MS.ids, tot=ids.reduce((a,id)=>a+W_(id).premium,0);
  const ins=[...new Set(ids.map(id=>I_(W_(id).insurerId).name))].join(' & ');
  if(MS.step==='auth')return `<div class="mhd"><div><h2>Authorise payment</h2><p class="sm mut">${ids.length} Naya Shield polic${ids.length>1?'ies':'y'} · paid directly to ${esc(ins)}</p></div></div>`+authView({merchant:ins,amount:php(tot)+' · '+usd(tot),method:MS.method,banks:BANKS.PH,mobile:'0917 *** 4821',user:'bayanihan.ops',acct:'Current •••• 4410',holder:P_(S.praId).name});
  if(MS.step==='done')return `<div class="mhd"><div><h2>Payment authorised</h2><p class="sm mut">${usd(tot)} · ${php(tot)} paid to ${esc(ins)} via ${esc(MS.method)}</p></div><button class="x" data-act="close">×</button></div>
   <div class="note g" style="margin-bottom:14px">Naya Shield is now active. ${esc(ins)} will confirm receipt and issue your official receipt. Each worker sees the policy in the Naya app after verifying their ID.</div>
   ${tbl(['Worker','Policy no.','Valid until'],ids.map(id=>{const w=W_(id);return `<tr><td>${esc(w.name)}</td><td class="b">${esc(w.policy)}</td><td>${fmt(w.pEnd)}</td></tr>`}))}<div class="mft"><button class="btn p" data-act="close">Done</button></div>`;
  const methods=[['GCash','E-wallet'],['Maya','E-wallet'],['Online banking','BPI, BDO, UnionBank, Metrobank'],['Credit / debit card','Visa, Mastercard, JCB']];
  return `<div class="mhd"><div><h2>Pay for Naya Shield</h2><p class="sm mut">${ids.length} worker${ids.length>1?'s':''} · 1-year policies</p></div><button class="x" data-act="close">×</button></div>
  ${tbl(['Worker','Plan','Premium'],ids.map(id=>{const w=W_(id);return `<tr><td>${esc(w.name)}</td><td>${plan(w.plan)}</td><td class="r">${usd(w.premium)}</td></tr>`}),'','')}
  <p class="sm mut" style="margin-top:12px">You pay ${esc(ins)} directly. Naya only runs the checkout.</p><div class="calc" style="margin:14px 0"><span class="t">Total</span><span class="t r">${usd(tot)}</span><span class="mut sm">In pesos (demo rate ₱58 = $1)</span><span class="r b">${php(tot)}</span></div>
  <h3 style="margin-bottom:8px">Payment method</h3><div class="grid k2">${methods.map(([m,s])=>`<button class="choice ${MS.method===m?'on':''}" data-act="pmeth" data-k="${m}" style="padding:12px"><b>${m}</b><p class="sm mut">${s}</p></button>`).join('')}</div>
  <div class="mft"><button class="btn" data-act="close">Cancel</button><button class="btn g" data-act="pay" ${MS.method?'':'disabled'} ${cf('Confirm payment',`Pay ${php(tot)} (${usd(tot)}) to ${ins} with ${MS.method||''}? You’ll authorise it on the next screen. Policies are issued once it’s approved.`,'Pay '+php(tot))}>Pay ${php(tot)}</button></div>`;
}
function authDone(){MS.auth.stage='processing';render();setTimeout(()=>{(MS.ctx==='pra'?finishPraPay:finishRemPay)()},1100)}
function finishPraPay(){const tot=MS.ids.reduce((a,id)=>a+W_(id).premium,0);
    for(const id of MS.ids){const w=W_(id),i=I_(w.insurerId);if(w.policy)w.history=(w.history||[]).concat([{policy:w.policy,pStart:w.pStart,cancelledOn:w.cancelledOn}]);Object.assign(w,{shield:'active',issued:S.date,issuedAt:nowTs(),cancelledOn:null,policy:`NS-${i.code}-2026-${String(S.seq.pol++).padStart(6,'0')}`,pStart:S.date,pEnd:addDays(addDays(S.date,0).replace(/^(\d{4})/,y=>+y+1),-1)});notify('worker:'+id,`Naya Shield is active — policy ${w.policy}`)}
    const byI={};MS.ids.forEach(id=>{const k=W_(id).insurerId;(byI[k]=byI[k]||[]).push(id)});
    for(const [k,ids] of Object.entries(byI)){const tid='TX-'+(S.seq.tx++);S.tx.push({at:nowTs(),id:tid,d:S.date,type:'premium',praId:S.praId,insurerId:k,amount:ids.reduce((a,id)=>a+W_(id).premium,0),wids:ids,items:ids.map(id=>{const w=W_(id);return {wid:id,policy:w.policy,plan:w.plan,salary:w.salary,premium:w.premium}}),method:MS.method,confirmed:false});ids.forEach(id=>W_(id).payTx=tid);notify('insurer:'+k,`Payment ${tid} received for ${ids.length} polic${ids.length>1?'ies':'y'} from ${P_(S.praId).name} — confirm receipt`);notify('admin',`${P_(S.praId).name} paid ${tid} to ${I_(k).name} — awaiting insurer confirmation`)}
    notify('pra:'+S.praId,`Paid ${usd(tot)} — ${MS.ids.length} Naya Shield polic${MS.ids.length>1?'ies':'y'} issued`);MS.step='done';MS.pay=[];render()}
function monthsOf(rows){const s=new Set(rows.map(r=>ym(r.d)));s.add(ym(S.date));return [...s].sort().reverse()}
function praSettle(){
  const all=settleData(x=>x.praId===S.praId), rows=all.filter(r=>inPer(r.d));
  const prem=rows.filter(r=>/^(Naya|Endorsement|Cancellation)/.test(r.type)).reduce((a,r)=>a-r.amt,0), comp=rows.filter(r=>r.type==='Worker compensation').reduce((a,r)=>a+r.amt,0), rec=rows.filter(r=>r.type.startsWith('Recovered')).reduce((a,r)=>a+r.amt,0);
  MS.csv=['Date,Reference,Type,Details,Amount USD,Amount PHP,Method,Status',...rows.map(r=>[r.d,r.ref,r.type,`"${r.det}"`,r.amt,Math.round(r.amt*FX),r.via,r.st].join(','))].join('\n');
  return head('Settlement','Every transaction in the period, matched and ready to reconcile.',perPicker())+`<div class="qrow"><button class="btn s" data-act="copyCsv">Copy CSV</button></div>`+
  `<div class="grid k4"><div class="kpi"><div class="sm mut b">${prem<0?'Net refunded to you':'Net paid for Naya Shield'}</div><div class="v">${usd(Math.abs(prem))}</div><div class="s">${php(Math.abs(prem))} · after endorsements and refunds</div></div>
  <div class="kpi"><div class="sm mut b">Paid to your workers · info</div><div class="v">${usd(comp)}</div><div class="s">Insurers paid workers directly</div></div>
  <div class="kpi"><div class="sm mut b">Recovered from employers · info</div><div class="v">${usd(rec)}</div><div class="s">Goes to the insurer</div></div>
  <div class="kpi"><div class="sm mut b">Transactions</div><div class="v">${rows.length}</div><div class="s">${rows.filter(r=>!r.info).length} affect your totals</div></div></div>
  <div class="sec">${(LROWS=rows,'')}${tbl(['Date','Reference','Type','Amount (USD)','Status'],rows.map((r,i)=>`<tr class="click" data-act="lrow" data-i="${i}"><td class="nw">${fmt(r.d)}</td><td class="nw b">${r.ref}</td><td>${r.type}</td><td class="r nw">${r.info?`<span class="mut">${usd(Math.abs(r.amt))}</span><br><span class="sm mut">Info only</span>`:`<b style="color:${r.amt<0?'var(--ink)':'var(--green)'}">${r.amt<0?'−':'+'}${usd(Math.abs(r.amt))}</b>`}</td><td>${pill(r.st,/pending|awaiting/.test(r.st)?'amber':'green')}</td></tr>`),'No transactions in this period.')}<p class="sm mut" style="margin-top:8px">Compensation and recoveries are shown for your information. Insurers pay workers directly, and recovered money goes to the insurer, so they don’t count in your totals.</p></div>`;
}
function praSettings(){
  const p=P_(S.praId);
  return head('Settings','Your company profile and verification.')+
  `<div class="card"><div class="row" style="gap:16px"><div class="logo-box">${p.logo?`<img src="${p.logo}" alt="">`:esc(p.name[0])}</div><div style="flex:1"><h2>${esc(p.name)}</h2><p class="mut sm">${esc(p.license)}</p></div>${pill('Verified by Naya','green')}</div>
  <div class="row" style="margin-top:14px;gap:10px"><label class="btn s" style="position:relative">${p.logo?'Change logo':'Upload logo'}<input type="file" accept="image/*" data-plogo="1" style="position:absolute;inset:0;opacity:0" aria-label="Upload company logo"></label><span class="sm mut">Optional. Shows on your portal and to Naya.</span></div>
  <dl class="dl" style="margin-top:14px"><dt>Company email</dt><dd>${esc(p.email)}</dd><dt>Contact number</dt><dd>${esc(p.phone||'—')}</dd></dl></div>
  <div class="grid k2 sec"><div class="card"><h2 style="margin-bottom:10px">Business documents</h2>${p.docs.map(d=>`<div class="idrow"><span>${esc(d)}</span>${pill('Approved','green')}</div>`).join('')}</div>
  <div class="card"><h2 style="margin-bottom:10px">Team</h2><div class="idrow"><span><b>Operations</b><br><span class="sm mut">${esc(p.email)}</span></span>${pill('Owner','blue')}</div><div class="idrow"><span><b>Finance</b><br><span class="sm mut">finance@${esc(p.email.split('@')[1])}</span></span>${pill('Settlement only')}</div></div></div>`;
}

/* =========================================================
   NAYA ADMIN
   ========================================================= */
