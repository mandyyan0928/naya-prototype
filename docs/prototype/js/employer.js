/* Naya PH prototype — Employer portal. */
function empView(){
  S.empAuth=S.empAuth||{stage:'welcome'};
  const e=S.employers.find(x=>x.id===S.employerId&&!x.pendingSignup);
  if(!e)return empAuth();
  const v=empSwitch(e)+{workers:empWorkers,payroll:empPayroll,methods:empMethods,payslips:empPayslips,company:empCompany}[tab()]();
  return portal('employer',eName(e),'Employer'+(e.country?' · '+e.country:''),v,`<p class="mut">${esc(e.email)}</p><button class="link" data-act="empLogout" ${cf('Log out?','You will return to the employer sign-in screen.','Log out')}>Log out</button>`);
}
const empInvites=()=>[...S.employers.filter(x=>x.pendingSignup&&x.email&&S.workers.some(w=>w.employerId===x.id&&w.docStatus==='approved')).map(x=>[x.email,'Placement approved for '+x.name])];
function empAuth(){
  const a=S.empAuth;
  const wrap=c=>`<div class="auth"><div class="card"><img class="lg" src="${LOGO}" alt="Naya">${c}</div></div>`;
  const back=(k,l)=>`<p class="sm mut" style="margin-top:12px;text-align:center"><button class="link" data-act="empStage" data-k="${k}">${l}</button></p>`;
  const errs={email:'Enter a valid email.',taken:'An account already uses this email. Log in instead.',ph:'Enter a valid contact number.',short:'Use at least 8 characters.'};
  if(a.stage==='invexp')return wrap(`<h1 style="font-size:22px">This invite has expired</h1><p class="mut" style="margin:6px 0 18px">This invite has expired. Sign up with the same email, or ask your agency for a new invite.</p><button class="btn p" style="width:100%" data-act="empInvExpGo">Sign up</button>${back('welcome','Back')}`);
  if(a.stage==='signup')return wrap(`<h1 style="font-size:22px">Create your employer account</h1><p class="mut" style="margin:6px 0 18px">${a.invited?'You were invited to Naya. Create your account to continue.':'Use your work email. We’ll send a code to confirm it.'}</p>
    <label class="f">Email<input id="ee" type="email" value="${esc(a.email||'')}" placeholder="name@company.com" autocomplete="email" ${a.invited?'readonly':''}>${a.invited?'<span class="fhint">Your invite was sent to this email. To use a different email, contact Naya Admin.</span>':''}</label>
    ${phoneField('ecc','eph',a.phone||'+65 ')}
    <label class="f">Password<input id="ep" type="password" autocomplete="new-password"><span class="fhint">At least 8 characters.</span></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">${errs[a.err]}${a.err==='taken'?` <button class="link" data-act="empStage" data-k="login">Log in</button>`:''}</div>`:''}
    <button class="btn p" style="width:100%" data-act="empSignup">Create account</button>${back('welcome','Back')}`);
  if(a.stage==='otp')return wrap(`<h1 style="font-size:22px">Check your email</h1><p class="mut" style="margin:6px 0 18px">Enter the 6-digit code we sent to <b>${esc(a.email)}</b>.</p>
    <label class="f">Verification code<input id="eo" class="otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">Wrong code. Check your email and try again.</div>`:''}
    <div class="note" style="margin-bottom:14px">Demo: the code is <b>123456</b>. <button class="link" data-act="fillOtp" data-k="eo">Fill it in</button></div>
    <button class="btn p" style="width:100%" data-act="empOtp">Verify email</button>
    <p class="sm mut" style="text-align:center;margin-top:12px">Didn’t get the code? <button class="link" data-act="empResend">Resend code</button></p>${back('signup','Back')}`);
  if(a.stage==='login')return wrap(`<h1 style="font-size:22px">Log in</h1><p class="mut" style="margin:6px 0 18px">Use the email and password you registered with.</p>
    <label class="f">Email<input id="le3" type="email" value="${esc(a.email||'')}" autocomplete="email"></label>
    <label class="f">Password<input id="lp3" type="password" autocomplete="current-password"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">Email or password is incorrect.</div>`:''}
    <button class="btn p" style="width:100%" data-act="empLogin">Log in</button>
    <p style="text-align:center;margin-top:12px"><button class="link" data-act="empStage" data-k="forgot">Forgot password?</button></p>
    <div class="note" style="margin-top:16px">Demo accounts, password <b>demo1234</b>:<br>${EMP_ACCTS().map(x=>`<button class="link" data-act="empFillLogin" data-k="${esc(x.email)}">${esc(x.email)}</button>`).join('<br>')}</div>${back('welcome','Back')}`);
  if(a.stage==='forgot')return wrap(`<h1 style="font-size:22px">Forgot password</h1><p class="mut" style="margin:6px 0 18px">Enter the email you registered with. We will send you a reset link.</p>
    <label class="f">Email<input id="efe" type="email" value="${esc(a.email||'')}" autocomplete="email"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">No NAYA account uses this email.</div>`:''}
    <button class="btn p" style="width:100%" data-act="empForgot">Send reset link</button>${back('login','Back to log in')}`);
  if(a.stage==='esent')return wrap(`<h1 style="font-size:22px">Check your email</h1><p class="mut" style="margin:6px 0 18px">We sent a reset link to <b>${esc(a.email)}</b>. The link works once and expires in 30 minutes.</p>
    <button class="btn" style="width:100%" data-act="empStage" data-k="ereset">Open reset link (demo)</button>${back('login','Back to log in')}`);
  if(a.stage==='ereset')return wrap(`<h1 style="font-size:22px">Set a new password</h1><p class="mut" style="margin:6px 0 18px">${esc(a.email)}</p>
    <label class="f">New password<input id="er1" type="password"></label><label class="f">Confirm new password<input id="er2" type="password"></label>
    ${a.err?`<div class="note r" style="margin-bottom:12px">${a.err==='short'?'Use at least 8 characters.':'Passwords don’t match.'}</div>`:''}
    <button class="btn p" style="width:100%" data-act="empReset">Save password</button>`);
  const inv=empInvites();
  return wrap(`<h1 style="font-size:24px;text-align:center">Employer portal</h1><p class="mut" style="text-align:center;margin:6px 0 22px">Pay your Filipino workers’ salaries through Naya.</p>
    <button class="btn p" style="width:100%" data-act="empStage" data-k="login">Log in</button>
    <button class="btn" style="width:100%;margin-top:10px" data-act="empStage" data-k="signup">Create employer account</button>
    <div class="note" style="margin-top:16px">Demo: invite emails open this same sign-up page.<br>${inv.length?inv.map(([m,why])=>`<button class="link" data-act="empInvite" data-k="${esc(m)}">Open invite for ${esc(m)}</button> <span class="sm mut">· ${esc(why)}</span>`).join('<br>')+`<br><button class="link" data-act="empInvExp" data-k="${esc(inv[0][0])}">Open an expired invite</button>`:'<span class="sm mut">No invites yet. An invite is sent when Admin approves a placement for a new employer.</span>'}</div>`);
}
const remLeft=c=>r2(Math.max(0,c.remitDue-(c.remitSent||0)));
function dueCell(c){const d=daysBetween(c.due,S.date);return d<=0?`<div class="when soon"><b>${fmt(c.due)}</b><span><i>Due today</i></span></div>`:`<div class="when late"><b>${fmt(c.due)}</b><span><i>Overdue ${d} day${d>1?'s':''}</i></span></div>`}
const empWs=()=>S.workers.filter(w=>w.employerId===S.employerId&&w.docStatus==='approved');
function empWorkers(){
  return head('Workers','Added automatically when an agency’s contract with you is verified.')+
  tbl(['Worker','Agency','Base salary','Pay by','Salary flow'],empWs().map(w=>`<tr><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(P_(w.praId).name)}</td><td class="r">${mw(w,w.salary)}</td><td class="nw">${fmt(nextPayFor(w))}</td><td class="sm">${(r=>{const p=w.homePct??10;return r&&r.status==='active'?(r.flow==='split'?`Split · ${100-p}% to worker, ${p}% sent home`:'Full salary to worker'):'Not available yet'})(salRuleOf(E_(w.employerId).country))}</td></tr>`),'No workers linked yet. Your agency links your workers to this account when it adds your contract.');
}
/* ---------- Salary (Sprint 3). One row per worker per month. "Pay" offers: Mark as paid · Pay online (licensed partner, pending legal check) · Connect payroll (coming soon).
   Full salary (Singapore, Saudi Arabia): all to the worker. Split salary (Hong Kong): Naya sends the worker's own % home (starts at 10%); the worker pays the sending fee.
   Saudi Arabia: salary must go through Musaned, so there is no Pay online. ---------- */
/* Send home: the employer picks "Send with" (a licensed remittance company) each time. Fee comes out of the worker's part. Demo companies: PROV in core.js. */
const stepBar=(steps,cur)=>`<div class="steps">${steps.map((l,i)=>`<span class="${i<cur?'done':i===cur?'on':''}"><i>${i<cur?'✓':i+1}</i>${l}</span>`).join('')}</div>`;
const sendCalc=(w,h,p)=>{const Rt=RATE[curOf(E_(w.employerId))[0]]||1,fl=r2(p.fee*Rt);return {fl,php:Math.round((h-fl)/Rt*p.rate),rate:(p.rate/Rt).toFixed(2)}};
const peso=n=>'₱'+Number(n).toLocaleString('en-US');
const secureBox=(t,body)=>`<div class="authf"><div class="authh">${svg('lock')}<span>Secure payment · ${t}</span></div><div class="authb" style="padding:16px">${body}</div></div>`;
const homeTxt=c=>{const x=c.homeVia;return x?`Sent with ${esc(R_(x.prov).name)} · ${peso(x.php)} arrives ${esc(R_(x.prov).eta.toLowerCase())}`:'Sent'};
/* Hong Kong split: 2 parts. Part 1 = salary to the worker (e.g. HKD 4,500). Part 2 = the worker's % sent home (e.g. HKD 500) through a licensed partner. */
const salDone=c=>c.paidVia==='naya'||!!c.cashRec||c.status==='paid'&&!c.cashRec;
const homeDone=c=>!isSplit(W_(c.wid))||!(c.remitDue>0)||(c.remitSent||0)>=c.remitDue||c.status==='paid'&&!c.cashRec&&c.paidVia!=='naya';
const salDue=c=>!(salDone(c)&&homeDone(c));
const salWait=c=>salState(c)[0]==='wait';
const PARTNER='Nium';
const sRule=w=>salRuleOf(E_(w.employerId).country)||{flow:'full'};
const isSplit=w=>sRule(w).flow==='split';
const isSaudi=w=>E_(w.employerId).country==='Saudi Arabia';
const homeAmt=c=>isSplit(W_(c.wid))?r2(c.remitDue||0):0;
const fName=w=>esc(w.name.split(' ')[0]);
/* One plain status per salary. Red only when something is wrong. */
/* Every way of paying (Mark as paid, Pay online, Send home) waits for the worker to confirm.
   No reply in 7 days → Done by itself (set in engine(), core.js). The worker can still report a problem later through Naya Shield. */
function salState(c){const w=W_(c.wid),fn=fName(w),got=c.cashConfirmed,exp=c.cashRec?c.cashRec.amt:c.cashDue,a=salDone(c),h=homeDone(c);
  if(got!=null&&got<exp)return [got>0?'less':'none',got>0?`${fn} reports getting less`:`${fn} reports getting nothing`,'red'];
  if(a&&h){if(got==null&&c.cashRec&&!c.autoDone)return ['wait',`Waiting for ${fn} to confirm`,'amber'];return ['paid',c.autoDone?`Done · no reply from ${fn}`:'Done','green']}
  if(isSplit(w)&&(a||h))return ['topay',a?'Salary paid · send home left':'Sent home · salary left',c.due<S.date?'red':'amber'];
  return c.due<S.date?['topay','Overdue','red']:['topay','To pay','blue'];
}
/* This month's salary can change (overtime, allowances, unpaid leave…). Base stays the contract salary. Only before anything is paid. */
const baseOf=c=>c.base??c.salary;
const nothingPaid=c=>!c.cashRec&&c.paidVia!=='naya'&&!((c.remitSent||0)>0)&&!(c.status==='paid');
function setSalary(c,amt){c.salary=r2(amt);if(isSplit(W_(c.wid))){c.remitDue=r2(c.salary*(c.remitPct||0)/100);c.cashDue=r2(c.salary-c.remitDue)}else{c.remitDue=0;c.cashDue=c.salary}}
const adjSum=(w,b,t)=>`Base ${mw(w,b)}${t.earn?` + ${mw(w,t.earn)}`:''}${t.ded?` − ${mw(w,t.ded)}`:''}`;
const adjNote=c=>{if(!c.adj)return '';const d=r2(c.salary-baseOf(c)),w=W_(c.wid);return d?`${d>0?'+':'−'}${mw(w,Math.abs(d))} this month`:'Changed this month'};
const salStatus=c=>{const v=salState(c);return pill(v[1],v[2])};
/* Pay all (companies): tick workers whose salary is not paid at all yet, then pay them together.
   One proof (e.g. bank payroll file) or one online payment for all. Each worker still confirms their own amount. */
const canBatch=c=>salState(c)[0]==='topay'&&nothingPaid(c);
const prlSel=()=>(S.sub=S.sub||{}).prlSel||(S.sub.prlSel=[]);
let PRL_OK=[];
/* Money left to pay / already paid this month. A worker who reports less counts with the amount they got. */
function salLeft(c){if(salState(c)[0]!=='topay')return 0;const sp=isSplit(W_(c.wid));return r2((salDone(c)?0:sp?c.cashDue:c.salary)+(homeDone(c)?0:homeAmt(c)))}
function salPaidAmt(c){const v=salState(c)[0],due=isSplit(W_(c.wid))?c.cashDue:c.salary;if(v==='less'||v==='none')return r2(homeAmt(c)+Math.min(c.cashConfirmed,due));
  return r2((salDone(c)?(c.cashRec?c.cashRec.amt:due):0)+(homeDone(c)?homeAmt(c):0))}
const lateTxt=c=>{const d=daysBetween(c.due,S.date);return d>0?`${d} day${d===1?'':'s'} late`:''};
const payByTxt=c=>`Pay by ${fmt(c.due)}${lateTxt(c)?` · <span class="st-r">${lateTxt(c)}</span>`:''}`;
const autoBy=c=>salState(c)[0]==='wait'&&c.status==='open'&&!(c.cashRec&&r2(c.cashRec.amt)<r2(c.cashDue))?fmt(confirmBy(c)):'';
const homeOnly=c=>salDone(c)&&!homeDone(c);
const payBtn=(c,cls)=>`<button class="btn ${cls}" data-act="paySal" data-id="${c.id}"${homeOnly(c)?' data-step="home"':''}>${homeOnly(c)?'Send home':'Pay'}</button>`;
function empPayroll(){
  const e=E_(S.employerId), sr=salRuleOf(e.country);
  if(!sr||sr.status!=='active')return head('Salary','')+`<div class="tw"><div class="empty">Salary tracking for ${esc(e.country)} is not available yet.</div></div>`;
  const ws=empWs(), ids=ws.map(w=>w.id), all=S.cycles.filter(c=>ids.includes(c.wid));
  if(ws.length===1&&all.length)return empPayOne(ws[0],all);
  const mons=[...new Set(all.map(c=>c.ym))].sort().reverse();
  const cur=S.date.slice(0,7), mon=sub('prlMon',mons.includes(cur)?cur:mons[0]||cur);
  const st=c=>salState(c)[0], is=(c,k)=>k==='all'||(k==='problem'?['less','none'].includes(st(c)):st(c)===k);
  const cs=all.filter(c=>c.ym===mon).sort((a,b)=>W_(a.wid).name.localeCompare(W_(b.wid).name)), n=k=>cs.filter(c=>is(c,k)).length;
  const C=curOf(e)[0], M=x=>money(C,x), split=sr.flow==='split', batch=cs.length>1;
  const H=head('Salary','',`<select data-act="prlMon" aria-label="Month" class="monsel">${(mons.length?mons:[cur]).map(m=>`<option value="${m}" ${m===mon?'selected':''}>${monName(m)}</option>`).join('')}</select>`);
  if(!cs.length)return H+`<div class="tw"><div class="empty">No salary for ${monName(mon)} yet.</div></div>`;
  /* summary */
  const total=r2(cs.reduce((x,c)=>x+c.salary,0)), left=r2(cs.reduce((x,c)=>x+salLeft(c),0)), paid=r2(cs.reduce((x,c)=>x+salPaidAmt(c),0)), first=cs.filter(c=>st(c)==='topay').sort((a,b)=>a.due.localeCompare(b.due))[0];
  const pct=total?Math.min(100,Math.round(paid/total*100)):0, nw=n('wait'), np=n('problem');
  const side=first?payByTxt(first):np?`<span class="st-r">${np} worker${np===1?' reports':'s report'} a problem</span>`:nw?`Waiting for ${nw} worker${nw===1?'':'s'} to confirm`:'All done';
  const sum=`<section class="salsum" aria-label="${monName(mon)} summary"><div class="salsum-t"><div><span class="mut">${left?'Left to pay':'Nothing left to pay'}</span><div class="salbig">${M(left)}</div></div><b>${side}</b></div>
    <div class="salbar" role="img" aria-label="${M(paid)} of ${M(total)} paid"><i style="width:${pct}%"></i></div><span class="mut">${M(paid)} of ${M(total)} paid · ${cs.length} worker${cs.length===1?'':'s'}</span></section>`;
  /* list: opens on To pay while something is left */
  const d=n('topay')?'topay':'all', f=sub('prlF',d), shown=cs.filter(c=>is(c,f));
  const tabs=seg('prlF',[['topay','To pay',n('topay')],['wait','Waiting',nw],['paid','Done',n('paid')]].concat(np?[['problem','Problems',np]]:[],[['all','All',cs.length]]),d);
  const ok=shown.filter(canBatch);PRL_OK=ok.map(c=>c.id);
  const sel=prlSel().filter(id=>PRL_OK.includes(id)), selAmt=cs.filter(c=>sel.includes(c.id)).reduce((x,c)=>x+c.salary,0), tick=batch&&ok.length>0;
  const selAll=tick?`<label class="chk" style="padding:0;margin:0 0 10px"><input type="checkbox" data-act="prlAll" ${sel.length===ok.length?'checked':''}>Select all not paid yet (${ok.length})</label>`:'';
  const stp=(done,l,x)=>`<span class="salstp ${done?'ok':''}"><i aria-hidden="true">${done?'✓':''}</i><span>${l} <b>${x}</b>${done?'<span class="vh"> done</span>':''}</span></span>`;
  const row=c=>{const w=W_(c.wid),h=homeAmt(c),v=salState(c),ab=autoBy(c),note=v[0]==='topay'?(lateTxt(c)||`Pay by ${fmt(c.due)}`):ab?`Done by ${ab} if no reply`:'';return `<tr class="click" data-act="salView" data-id="${c.id}">
    ${tick?`<td style="width:1%">${canBatch(c)?`<input type="checkbox" data-act="prlTick" data-id="${c.id}" aria-label="Select ${esc(w.name)}" ${sel.includes(c.id)?'checked':''}>`:''}</td>`:''}<td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position||'')}</span></td>
    <td class="r nw"><b>${mw(w,c.salary)}</b>${c.adj?`<br><span class="sm mut">${adjNote(c)}</span>`:''}</td>
    ${split?`<td>${stp(salDone(c)||c.cashConfirmed!=null,'To worker',mw(w,c.cashDue))}${h?stp(homeDone(c),'Send home',mw(w,h)):''}</td>`:''}
    <td>${pill(v[1],v[2])}${note?`<br><span class="sm mut">${note}</span>`:''}</td>
    <td class="r nw" style="width:1%">${v[0]==='topay'?payBtn(c,'s'):'<span class="mut" aria-hidden="true">›</span>'}</td></tr>`};
  const bulk=sel.length?`<div class="salpay"><span><b>${sel.length} worker${sel.length===1?'':'s'} selected</b><br><span class="sm">${sel.map(id=>fName(W_(cs.find(c=>c.id===id).wid))).join(', ')}</span></span><span class="row"><button class="btn" data-act="prlClear">Clear</button><button class="btn p" data-act="payAll">Pay ${sel.length} · ${M(selAmt)}</button></span></div>`:'';
  return H+sum+tabs+selAll+tbl((tick?['']:[]).concat(['Worker','Salary'],split?['Steps']:[],['Status','']),shown.map(row),'Nothing here for this month.')+bulk;
}
/* Employer with one worker (e.g. a household): one card for the latest month, older months below */
function empPayOne(w,all){
  const cs=all.slice().sort((a,b)=>b.ym.localeCompare(a.ym)),c=cs[0],x=salSteps(c),v=x.v,sl=slipOf(c),fn=fName(w),topay=v[0]==='topay';
  const big=homeOnly(c)?`Send ${mw(w,homeAmt(c))} home`:`Pay ${fn} ${mw(w,isSplit(w)?c.cashDue:c.salary)}`;
  return head('Salary','')+`<div class="salone"><section class="salcard"><div class="row sp" style="align-items:flex-start"><div><h2>${esc(w.name)}</h2><p class="sm mut">${esc(w.position||'')}</p></div><b>${monName(c.ym)}</b></div>
    <div><div class="salbig">${mw(w,c.salary)}</div>${c.adj?`<p class="sm mut">${adjNote(c)}</p>`:''}${topay?`<b>${payByTxt(c)}</b>`:''}</div>
    ${topay?'':x.note}${x.list}
    ${topay?`<button class="btn p salgo" data-act="paySal" data-id="${c.id}"${homeOnly(c)?' data-step="home"':''}>${big}</button>${nothingPaid(c)?`<button class="btn" data-act="salChange" data-id="${c.id}">Change this month’s salary</button>`:''}`:''}
    <div class="slrow" style="margin:0"><div><b>Payslip</b><p class="sm mut">${sl?`Sent ${fmt(sl.sent)}`:'Not sent yet'}</p></div><button class="btn" data-act="salSlip" data-id="${c.id}">${sl?(nothingPaid(c)?'Edit payslip':'View payslip'):'Create payslip'}</button></div></section>
    ${cs.length>1?`<h2 style="margin:10px 0 0">Earlier months</h2>${cs.slice(1).map(o=>{const s=salState(o);return `<button class="salold" data-act="salView" data-id="${o.id}"><span><b>${monName(o.ym)}</b><br><span class="sm mut">${mw(w,o.salary)}</span></span><span class="row">${pill(s[1],s[2])}<span class="mut" aria-hidden="true">›</span></span></button>`}).join('')}`:''}</div>`;
}
/* Salary details (tap a row): what happened, what is next. */
const canFix=c=>c.paidVia==='mark'&&!!c.cashRec&&c.cashConfirmed==null&&!c.autoDone;
function tlStep(k,n,t,d,extra){return `<li class="${k}"><span class="stl-n" aria-hidden="true">${k==='ok'?'✓':k==='bad'?'!':n}</span><div><b>${t}</b>${d?`<p class="sm mut">${d}</p>`:''}${extra||''}</div></li>`}
/* What happened and what is next: used by the details popup and the one-worker card */
function salSteps(c){const w=W_(c.wid),h=homeAmt(c),v=salState(c),r=c.cashRec,x=c.homeVia,fn=fName(w),got=c.cashConfirmed;
  const bad=v[0]==='less'||v[0]==='none',paid=salDone(c)||got!=null,sent=homeDone(c),amt=isSplit(w)?c.cashDue:c.salary,all=paid&&sent,done=v[0]==='paid';
  const short=r&&r2(r.amt)<r2(c.cashDue),by=payByTxt(c),auto=autoBy(c);
  const note=bad?['r',v[1]+'.',`${r?`You recorded ${mw(w,r.amt)}. `:''}${fn} got ${mw(w,got)}.`]:done?['g','This salary is done.',c.autoDone?`${fn} didn’t reply in 7 days.`:'']:
    v[0]==='wait'?['','You’re done. Now '+fn+' checks it.',short?`You paid ${mw(w,r2(c.cashDue-r.amt))} less than the salary.`:auto?`No reply by ${auto}? It becomes Done by itself.`:'']:
    paid?['',`Next: send ${mw(w,h)} home.`,by]:['',`Next: pay ${fn} ${mw(w,amt)}.`,by];
  const st=[];
  st.push([paid?'ok':'now',paid?`You paid ${fn}${r?' '+mw(w,r.amt):''}`:`Pay ${fn} ${mw(w,amt)}`,paid?(r?`${fmt(r.on)} · ${esc(r.method)}${r.file?` · Proof: ${esc(r.file)}`:''}${r.fixed?` · Corrected ${fmt(r.fixed)}`:''}`:''):'',
    canFix(c)?`<button class="link sm" style="min-height:36px;padding:0" data-act="salFix" data-id="${c.id}">Fix a mistake</button>`:'']);
  if(h)st.push([sent?'ok':paid?'now':'',sent?`You sent ${mw(w,h)} home`:`Send ${mw(w,h)} home`,sent?(x?`${fmt(c.homeAt)} · ${esc(R_(x.prov).name)} · family gets ${peso(x.php)} · ${x.fee?`fee ${mw(w,x.fee)} paid by ${fn}`:'no fee'}`:''):`${fn} pays the fee`]);
  if(bad)st.push(['bad',v[1],`${fn} got ${mw(w,got)}`]);
  else if(!(done&&got==null&&!c.autoDone))st.push([done?'ok':all?'now':'',got!=null?`${fn} confirmed ${mw(w,got)}`:c.autoDone?`No reply from ${fn}`:all?`Waiting for ${fn} to confirm`:`${fn} confirms`,got!=null?'':c.autoDone?'7 days passed':`${fn} checks the amount in the Naya app`]);
  st.push([done?'ok':'','Done',c.autoDone?fmt(c.autoDone):auto?`By ${auto}`:'']);
  return {v,note:`<div class="note ${note[0]}"><b>${note[1]}</b>${note[2]?`<br><span class="sm">${note[2]}</span>`:''}</div>`,list:`<ol class="stl">${st.map((s,i)=>tlStep(s[0],i+1,s[1],s[2],s[3])).join('')}</ol>`};
}
function salViewModal(){const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),x=salSteps(c),v=x.v,sl=slipOf(c);
  return `<div class="mhd"><div><h2>${esc(w.name)}</h2><p class="sm mut">${monName(c.ym)} salary · ${mw(w,c.salary)}</p></div><button class="x" data-act="close" aria-label="Close">×</button></div>
  ${c.adj?`<p class="sm mut" style="margin:0 0 12px">Base ${mw(w,baseOf(c))}${c.adj.lines.map(l=>` ${l.kind==='earn'?'+':'−'} ${esc(l.item)} ${mw(w,l.amount)}`).join('')}</p>`:''}
  <div style="margin-bottom:18px">${x.note}</div>
  ${x.list}
  <div class="slrow"><div><b>Payslip</b><p class="sm mut">${sl?`Sent ${fmt(sl.sent)}`:'Not sent yet'}</p></div><button class="btn ${v[0]==='topay'||sl?'':'p'}" data-act="salSlip" data-id="${c.id}">${sl?(nothingPaid(c)?'Edit payslip':'View payslip'):'Create payslip'}</button></div>
  <div class="mft"><button class="btn" data-act="close">Close</button>${v[0]==='topay'?payBtn(c,'p'):''}</div>`;
}
/* Two or three simple choices shown as buttons (same look as tabs) */
const choice=(act,opts,v)=>`<div class="segc" role="radiogroup" style="margin-bottom:14px">${opts.map(([k,l])=>`<button role="radio" aria-checked="${v===k}" class="${v===k?'on':''}" data-act="${act}" data-k="${k}">${l}</button>`).join('')}</div>`;
/* Demo online payment inside the popup (prototype only, no real money).
   QR (FPS in Hong Kong / PayNow in Singapore): scan with the bank app; the popup updates when the partner confirms.
   Card: the partner's secure card fields inside the popup, then the bank's one-time code, also inside the popup. */
function payBox(w,e,amt,who){who=who||PARTNER;const P=MS.pay||(MS.pay={stage:'form'}),pm=MS.pm||'bank',qn=e.country==='Hong Kong'?'FPS':'PayNow',err=MS.err||{},K=MS.card||{};
  const ist='width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:8px;font:inherit;font-size:16px;min-height:44px;background:var(--card);color:var(--ink)';
  const box=b=>`<div style="padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--card)">${b}</div>`;
  const demo=`<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)"><span class="sm mut" style="flex:1 1 100%">Prototype only · no real payment</span><button class="btn s" data-act="payOk">Pretend it worked</button><button class="btn s" data-act="payFail">Pretend it failed</button></div>`;
  const sec=`<p class="sm mut" style="margin:10px 0 0">Secured by ${esc(who)}, a licensed ${who===PARTNER?'payment partner':'money transfer company'}. Naya never sees your card or bank details. Pending legal check.</p>`;
  let body;
  if(P.stage==='fail')body=box(`<b class="st-r">Payment didn't go through</b><p class="sm" style="margin:6px 0 12px">${pm==='card'?`Your bank declined the card. Try again, use another card, or pay by ${qn}.`:`We didn't get the payment. Try again or pay by card.`} No money was taken.</p><button class="btn p" data-act="payRetry">Try again</button>`);
  else if(pm==='bank')body=box(`<div style="text-align:center"><b>Scan with your bank app</b><p class="sm mut" style="margin:4px 0 12px">${qn} · ${mw(w,amt)} · valid for 15 minutes</p><div style="width:170px;margin:0 auto">${qrSvg(Math.round(amt))}</div><p class="sm b" style="margin:12px 0 2px">Waiting for payment…</p><p class="sm mut" style="margin:0">This screen changes by itself when your bank confirms.</p></div>`+demo);
  else if(P.stage==='otp')body=box(`<p class="sm mut" style="margin:0">Your bank</p><b>Confirm this payment</b><p class="sm" style="margin:6px 0 12px">Enter the 6-digit code we sent to your phone to pay <b>${mw(w,amt)}</b>.</p><label class="f">Code<input id="cdOtp" inputmode="numeric" maxlength="6" autocomplete="one-time-code" value="${esc(MS.otp||'')}" style="${ist};letter-spacing:.3em">${err.otp?`<span class="ferr">${err.otp}</span>`:''}</label><button class="btn p" data-act="otpOk">Confirm</button>`+demo);
  else body=box(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b>Card details</b><button class="link sm" data-act="demoCard">Use demo card</button></div>
    <label class="f">Card number<input id="cdNum" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" value="${esc(K.num||'')}" style="${ist}"></label>
    <div class="fg"><label class="f">Expiry<input id="cdExp" placeholder="MM/YY" autocomplete="cc-exp" value="${esc(K.exp||'')}" style="${ist}"></label><label class="f">CVV<input id="cdCvv" inputmode="numeric" maxlength="4" autocomplete="cc-csc" value="${esc(K.cvv||'')}" style="${ist}"></label></div>
    ${err.card?`<p class="ferr" style="margin:0 0 10px">${err.card}</p>`:''}<button class="btn p" data-act="payCard" style="width:100%">Pay ${mw(w,amt)}</button>`);
  return `<p class="sm b" style="margin:4px 0 8px">Pay with</p>${choice('psPm',[['bank',qn],['card','Card']],pm)}${body}${sec}`;
}
/* Pay salary popup.
   Full salary: choose → online | mark → done.
   Split salary (Hong Kong): parts → (salary: choose → online | mark) and (home: send) → back to parts.
   Pay online and Send home go through a licensed payment partner (prototype: Nium). Pending legal check. */
function paySalModal(){const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),e=E_(w.employerId),C=curOf(e)[0],fn=fName(w),h=homeAmt(c),err=MS.err||{};
  const split=isSplit(w), saudi=isSaudi(w), amt=split?c.cashDue:c.salary, st=MS.step||(split?'parts':'choose');
  const top=`<div class="mhd"><div><h2>Pay ${esc(w.name)}</h2><p class="sm mut">${monName(c.ym)} salary · pay by ${fmt(c.due)} · ${mw(w,c.salary)}</p></div><button class="x" data-act="close">×</button></div>`;
  const card=(act,t,d,dis)=>`<button ${dis?'disabled':`data-act="${act}"`} style="display:block;width:100%;text-align:left;padding:14px 16px;margin-bottom:10px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;${dis?'opacity:.6;cursor:not-allowed':'cursor:pointer'}"><b>${t}</b>${dis?' <span class="pill">Coming soon</span>':''}<br><span class="sm mut">${d}</span></button>`;
  const part=(n,t,a,done,doneTxt,btn)=>`<div style="display:flex;gap:12px;align-items:center;padding:14px 16px;border:1px solid var(--line);border-radius:12px;margin-bottom:10px"><div style="flex:1"><span class="sm mut">Part ${n}</span><br><b>${t} · ${a}</b><br><span class="sm ${done?'st-g':'mut'}">${done?'✓ '+doneTxt:'Not done yet'}</span></div>${done?'':btn}</div>`;
  const bar=`<div class="note" style="display:flex;gap:10px;justify-content:space-between;align-items:center;margin-bottom:12px"><span>Salary this month <b>${mw(w,c.salary)}</b>${c.adj?` <span class="sm mut">· base ${mw(w,baseOf(c))}</span>`:''}</span>${nothingPaid(c)?`<button class="link" data-act="psAdj">Change</button>`:''}</div>`;
  if(st==='adj'){const L=MS.adj,t=slipTot(baseOf(c),L.map(l=>({...l,amount:+l.amount||0}))),ist='padding:9px 10px;border:1px solid var(--line);border-radius:8px;font:inherit;font-size:15px;min-height:42px;background:var(--card);color:var(--ink)';
    const opt=(k,v)=>(SLIP_ITEMS[k].includes(v)?SLIP_ITEMS[k]:[...SLIP_ITEMS[k],v]).map(x=>`<option ${v===x?'selected':''}>${esc(x)}</option>`).join('');
    return top+`<p class="sm b" style="margin:0 0 8px">Change this month's salary</p>${slipOf(c)?`<p class="sm mut" style="margin:0 0 10px">The ${monName(c.ym)} payslip changes too.</p>`:''}<dl class="dl"><dt>Base salary (contract)</dt><dd>${mw(w,baseOf(c))}</dd></dl>
    ${L.length?'':`<p class="sm mut">No changes. Add an amount or a deduction.</p>`}
    ${L.map((l,i)=>`<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><b style="width:14px;text-align:center">${l.kind==='earn'?'+':'−'}</b><select data-adjitem="${i}" aria-label="Reason" style="flex:1;${ist}">${opt(l.kind,l.item)}</select><input data-adjamt="${i}" type="number" min="0" step="0.01" value="${esc(l.amount)}" placeholder="Amount (${C})" aria-label="Amount" style="width:150px;${ist}"><button class="x" data-act="adjDel" data-i="${i}" aria-label="Remove line">×</button></div>`).join('')}
    <div style="display:flex;gap:8px;margin:6px 0 14px"><button class="btn s" data-act="adjAdd" data-k="earn">+ Add</button><button class="btn s" data-act="adjAdd" data-k="ded">− Deduct</button></div>
    ${err.adj?`<p class="ferr" style="margin:0 0 10px">${err.adj}</p>`:''}
    <div class="keybox"><div class="kl">Salary this month</div><div class="kv" id="adjNet">${mw(w,t.net)}</div><div class="ks" id="adjSum">${adjSum(w,baseOf(c),t)}</div></div>
    <p class="sm mut">${fn} sees each reason in the Naya app. Only deductions allowed by law, and not more than half of the salary.</p>
    <div class="mft"><button class="btn" data-act="psBack">Back</button><button class="btn p" data-act="adjSave">Save</button></div>`}
  if(st==='parts'){const sd=salDone(c),hd=homeDone(c);
    return top+bar+`<p class="sm" style="margin:0 0 12px">${fn}'s salary is paid in 2 parts.</p>`+
    part(1,`Salary to ${fn}`,mw(w,c.cashDue),sd,c.paidVia==='naya'?'Paid online':c.cashRec?`Marked as paid · ${esc(c.cashRec.method)}`:'',`<button class="btn s p" data-act="psSal">Pay</button>`)+
    part(2,'Send home',mw(w,h),hd,homeTxt(c),`<button class="btn s p" data-act="psHome">Send</button>`)+
    `<div class="mft"><button class="btn ${sd&&hd?'p':''}" data-act="close">${sd&&hd?'Done':'Close'}</button></div>`}
  const back=`<button class="btn" data-act="psBack">Back</button>`;
  if(st==='home'){const sel=MS.with?R_(MS.with):null,cl=sel?sendCalc(w,h,sel):null;
    return top+stepBar(['Send with','Pay','Done'],0)+`<p class="sm b" style="margin:0 0 2px">Choose how to send ${fn}'s ${mw(w,h)} home</p><p class="sm mut" style="margin:0 0 12px">Compare the fee, rate and how fast it arrives. ${fn} pays the fee.</p>
    <div style="display:grid;gap:10px">${PROV.map(p=>{const k=sendCalc(w,h,p);return `<button class="choice ${MS.with===p.id?'on':''}" data-act="hWith" data-k="${p.id}" style="padding:14px"><div style="display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;gap:12px;align-items:center">${provLogo(p,40)}<div><b>Send with ${esc(p.name)}</b><br><span class="sm mut">${esc(p.blurb)}</span></div></div>${pill(p.tag,'blue')}</div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px;font-size:13px"><div><span class="mut">Fee</span><br><b>${k.fl?mw(w,k.fl):'Free'}</b></div><div><span class="mut">Rate</span><br><b>1 ${C} = ₱${k.rate}</b></div><div><span class="mut">Arrives</span><br><b>${esc(p.eta)}</b></div><div><span class="mut">Family gets</span><br><b>${peso(k.php)}</b></div></div></button>`}).join('')}</div>
    ${cl?`<div class="calc" style="margin-top:14px"><span>${fn}'s money sent home</span><span class="r">${mw(w,h)}</span><span>Fee (paid by ${fn})</span><span class="r">− ${mw(w,cl.fl)}</span><span class="t">Family gets</span><span class="r t">${peso(cl.php)}</span></div>`:''}
    <p class="sm mut" style="margin-top:10px">Each one is a licensed money transfer company. Prototype: pending legal check.</p>
    <div class="mft">${back}<button class="btn p" data-act="hPay" ${sel?'':'disabled'}>Continue to pay</button></div>`}
  if(st==='hpay'){const p=R_(MS.with);return top+stepBar(['Send with','Pay','Done'],1)+`<p class="sm" style="margin:0 0 10px">You pay <b>${esc(p.name)}</b> ${mw(w,h)}. ${esc(p.name)} sends it to ${fn}'s family.</p>`+secureBox(esc(p.name),payBox(w,e,h,p.name))+`<div class="mft"><button class="btn" data-act="psHome">Back</button></div>`}
  if(st==='hdone'){const x=c.homeVia,p=R_(x.prov);return top+stepBar(['Send with','Pay','Done'],3)+`<div class="keybox green" style="margin-bottom:12px"><div class="kl">Sent home</div><div class="kv">${peso(x.php)}</div><div class="ks">to ${esc((w.app&&w.app.wallet)||fn+"'s family")} · arrives ${esc(p.eta.toLowerCase())}</div></div>
    <dl class="dl"><dt>Sent with</dt><dd>${provTag(p,22)}</dd><dt>Reference</dt><dd>${esc(x.ref)}</dd><dt>You paid</dt><dd>${mw(w,h)}</dd><dt>Fee (paid by ${fn})</dt><dd>${mw(w,x.fee)}</dd></dl><p class="sm mut">Next: ${fn} checks it in the Naya app. No reply in 7 days counts as Done.</p>
    <div class="mft"><button class="btn p" data-act="psBack">Back to ${fn}'s salary</button></div>`}
  if(st==='choose')return top+(split?'':bar)+(split?`<p class="sm b" style="margin:0 0 8px">Part 1 · Salary to ${fn} · ${mw(w,amt)}</p>`:'')+`<p class="sm" style="margin:0 0 12px">How do you want to pay?</p>`+
    card('psMark','Mark as paid',saudi?'You already paid through Musaned. Upload the Musaned receipt.':`You already paid ${fn} by bank transfer or cash. Upload the proof.`)+
    (saudi?`<div class="note" style="margin-bottom:10px">In Saudi Arabia, salary must be paid through Musaned, so you can't pay online here.</div>`:card('psNaya','Pay online',`Pay ${mw(w,amt)} by ${e.country==='Hong Kong'?'FPS':'PayNow'} or card. It goes to ${fn}'s bank. No upload.`))+
    card('','Connect payroll','Your payroll system tells Naya by itself. Nothing to upload.',1)+`<div class="mft">${split?back:'<button class="btn" data-act="close">Cancel</button>'}</div>`;
  if(st==='naya')return top+stepBar(['Pay','Done'],0)+`<p class="sm" style="margin:0 0 10px">Pay <b>${mw(w,amt)}</b> to ${fn}'s bank.</p>`+secureBox(e.country==='Hong Kong'?'FPS or card':'PayNow or card',payBox(w,e,amt))+`<div class="mft"><button class="btn" data-act="psChoose">Back</button></div>`;
  if(st==='done'){const r=c.cashRec||{};return top+stepBar(['Pay','Done'],2)+`<div class="keybox green" style="margin-bottom:12px"><div class="kl">Paid</div><div class="kv">${mw(w,amt)}</div><div class="ks">to ${fn}'s bank · usually within minutes</div></div>
    <dl class="dl"><dt>Reference</dt><dd>${esc(r.ref||'—')}</dd><dt>Paid on</dt><dd>${fmt(r.on||S.date)}</dd></dl><p class="sm mut">Next: ${fn} checks the amount in the Naya app. No reply in 7 days counts as Done.</p>
    <div class="mft">${split?`<button class="btn p" data-act="psBack">Back to ${fn}'s salary</button>`:'<button class="btn p" data-act="close">Done</button>'}</div>`}
  /* mark as paid */
  const f=MS.f, m=f.method;
  const proofLbl=m==='Cash'?`Receipt signed by you and ${fn}`:m==='Musaned'?'Musaned receipt':'Bank transfer screenshot';
  return (MS.fix?`<div class="mhd"><div><h2>Fix payment to ${esc(w.name)}</h2><p class="sm mut">${monName(c.ym)} salary · you can fix it until ${fn} confirms</p></div><button class="x" data-act="close" aria-label="Close">×</button></div>`:top)+(split&&!MS.fix?`<p class="sm b" style="margin:0 0 8px">Part 1 · Salary to ${fn}</p>`:'')+`<div class="fg"><label class="f">Amount paid (${C})<input id="cra" type="number" min="0" step="0.01" value="${esc(f.amt)}">${err.amt?`<span class="ferr">${err.amt}</span>`:''}</label>
  <label class="f">Paid on<input id="crd" type="date" value="${esc(f.on)}" max="${S.date}">${err.on?`<span class="ferr">${err.on}</span>`:''}</label></div>
  <p class="sm b" style="margin:4px 0 8px">How you paid</p>${saudi?`<p class="sm" style="margin:0 0 12px">Through Musaned</p>`:choice('psMethod',[['Bank transfer','Bank transfer'],['Cash','Cash']],m)}
  ${drop('rcpt',proofLbl,(MS.files||{}).rcpt)}${err.file?`<span class="ferr">${err.file}</span>`:''}
  <p class="sm mut" style="margin-top:10px">${MS.fix?`${fn} is told about the change and gets 7 days again to check it.`:`${fn} sees this amount and the proof in the Naya app and confirms the amount received.`}</p>
  <div class="mft"><button class="btn" ${MS.fix?`data-act="salView" data-id="${c.id}"`:'data-act="psChoose"'}>Back</button><button class="btn p" data-act="psMarkSave">${MS.fix?'Save':'Mark as paid'}</button></div>`;
}
/* Pay all popup: choose → (mark | naya) → [split: home → hpay] → done */
function payAllModal(){const cs=MS.ids.map(id=>S.cycles.find(c=>c.id===id)),w0=W_(cs[0].wid),e=E_(w0.employerId),C=curOf(e)[0],M=n=>money(C,n),err=MS.err||{},st=MS.step||'choose';
  const split=isSplit(w0),saudi=isSaudi(w0),n=cs.length,sal=c=>split?c.cashDue:c.salary,tSal=r2(cs.reduce((a,c)=>a+sal(c),0)),tHome=r2(cs.reduce((a,c)=>a+homeAmt(c),0));
  const steps=split?['Salary','Send home','Done']:['Salary','Done'],sb=i=>stepBar(steps,i);
  const top=`<div class="mhd"><div><h2>Pay ${n} workers</h2><p class="sm mut">${monName(cs[0].ym)} salary · ${M(r2(tSal+tHome))} in total</p></div><button class="x" data-act="close">×</button></div>`;
  const card=(act,t,d,dis)=>`<button ${dis?'disabled':`data-act="${act}"`} style="display:block;width:100%;text-align:left;padding:14px 16px;margin-bottom:10px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;${dis?'opacity:.6;cursor:not-allowed':'cursor:pointer'}"><b>${t}</b>${dis?' <span class="pill">Coming soon</span>':''}<br><span class="sm mut">${d}</span></button>`;
  const list=`<div class="calc" style="margin-bottom:12px">${cs.map(c=>`<span>${esc(W_(c.wid).name)}</span><span class="r">${M(sal(c))}${split?` <span class="sm mut">+ ${M(homeAmt(c))} home</span>`:''}</span>`).join('')}<span class="t">${split?'Salary to workers':'Total'}</span><span class="r t">${M(tSal)}</span>${split?`<span class="t">Send home</span><span class="r t">${M(tHome)}</span>`:''}</div>`;
  const qn=e.country==='Hong Kong'?'FPS':'PayNow';
  if(st==='choose')return top+sb(0)+list+`<p class="sm" style="margin:0 0 12px">How do you want to pay the ${split?'salaries (part 1)':'salaries'}?</p>`+
    card('paMark','Mark as paid',saudi?'You already paid all of them through Musaned. Upload the Musaned receipt for all.':'You already paid all of them by bank transfer or cash. Upload one proof for all, e.g. the bank payroll file.')+
    (saudi?`<div class="note" style="margin-bottom:10px">In Saudi Arabia, salary must be paid through Musaned, so you can't pay online here.</div>`:card('paNaya','Pay online',`Pay ${M(tSal)} once by ${qn} or card. The payment partner pays each worker's bank. No upload.`))+
    card('','Connect payroll','Your payroll system tells Naya by itself. Nothing to upload.',1)+`<div class="mft"><button class="btn" data-act="close">Cancel</button></div>`;
  if(st==='mark'){const f=MS.f,m=f.method,lbl=m==='Cash'?'Receipts signed by you and each worker (one file)':m==='Musaned'?'Musaned receipt':'Bank payroll file or statement showing each payment';
    return top+sb(0)+list+`<label class="f">Paid on<input id="paDate" type="date" value="${esc(f.on)}" max="${S.date}">${err.on?`<span class="ferr">${err.on}</span>`:''}</label>
    <p class="sm b" style="margin:4px 0 8px">How you paid</p>${saudi?`<p class="sm" style="margin:0 0 12px">Through Musaned</p>`:choice('psMethod',[['Bank transfer','Bank transfer'],['Cash','Cash']],m)}
    ${drop('rcpt',lbl,(MS.files||{}).rcpt)}${err.file?`<span class="ferr">${err.file}</span>`:''}
    <p class="sm mut" style="margin-top:10px">Each worker sees their own amount and this proof in the Naya app, and confirms what they got.</p>
    <div class="mft"><button class="btn" data-act="paChoose">Back</button><button class="btn p" data-act="paMarkSave">Mark ${n} as paid</button></div>`}
  if(st==='naya')return top+sb(0)+`<p class="sm" style="margin:0 0 10px">Pay <b>${M(tSal)}</b> once. It goes to ${n} workers' banks.</p>`+secureBox(qn+' or card',payBox(w0,e,tSal))+`<div class="mft"><button class="btn" data-act="paChoose">Back</button></div>`;
  if(st==='home'){const sel=MS.with?R_(MS.with):null,k=p=>{let fee=0;const fam=cs.map(c=>{const x=sendCalc(W_(c.wid),homeAmt(c),p);fee+=x.fl;return x.php});return {fee:r2(fee),fam,rate:sendCalc(w0,tHome,p).rate}};
    return top+sb(1)+`<div class="note" style="margin-bottom:12px">✓ Salaries ${MS.how==='naya'?'paid online':'marked as paid'} · ${M(tSal)}</div><p class="sm b" style="margin:0 0 2px">Choose how to send ${M(tHome)} home for ${n} workers</p><p class="sm mut" style="margin:0 0 12px">Each worker's fee comes out of their own part.</p>
    <div style="display:grid;gap:10px">${PROV.map(p=>{const x=k(p);return `<button class="choice ${MS.with===p.id?'on':''}" data-act="hWith" data-k="${p.id}" style="padding:14px"><div style="display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;gap:12px;align-items:center">${provLogo(p,40)}<div><b>Send with ${esc(p.name)}</b><br><span class="sm mut">${esc(p.blurb)}</span></div></div>${pill(p.tag,'blue')}</div>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px;font-size:13px"><div><span class="mut">Fees (all workers)</span><br><b>${x.fee?M(x.fee):'Free'}</b></div><div><span class="mut">Rate</span><br><b>1 ${C} = ₱${x.rate}</b></div><div><span class="mut">Arrives</span><br><b>${esc(p.eta)}</b></div></div></button>`}).join('')}</div>
    ${sel?`<div class="calc" style="margin-top:14px">${cs.map((c,i)=>`<span>${esc(W_(c.wid).name)}'s family gets</span><span class="r">${peso(k(sel).fam[i])}</span>`).join('')}</div>`:''}
    <p class="sm mut" style="margin-top:10px">Each one is a licensed money transfer company. Prototype: pending legal check.</p>
    <div class="mft"><button class="btn" data-act="close">Later</button><button class="btn p" data-act="hPay" ${sel?'':'disabled'}>Continue to pay</button></div>`}
  if(st==='hpay'){const p=R_(MS.with);return top+sb(1)+`<p class="sm" style="margin:0 0 10px">You pay <b>${esc(p.name)}</b> ${M(tHome)} once. ${esc(p.name)} sends each worker's part to their family.</p>`+secureBox(esc(p.name),payBox(w0,e,tHome,p.name))+`<div class="mft"><button class="btn" data-act="paHome">Back</button></div>`}
  /* done */
  return top+sb(steps.length)+`<div class="keybox green" style="margin-bottom:12px"><div class="kl">${MS.how==='naya'?'Paid':'Marked as paid'}</div><div class="kv">${M(r2(tSal+(split?tHome:0)))}</div><div class="ks">${n} workers${split&&MS.with?` · sent home with ${esc(R_(MS.with).name)}`:''}</div></div>
  <div class="calc" style="margin-bottom:12px">${cs.map(c=>{const v=salState(c);return `<span>${esc(W_(c.wid).name)} · ${M(c.salary)}</span><span class="r">${pill(v[1],v[2])}</span>`}).join('')}</div>
  <p class="sm mut">Next: each worker checks their amount in the Naya app. No reply in 7 days counts as Done.</p><div class="mft"><button class="btn p" data-act="close">Done</button></div>`;
}
const PTYPE={GCash:'wallet',Maya:'wallet','Online banking':'bank','Credit / debit card':'card'};
const ETYPE={bank:'bank',card:'card',dd:'dd',paynow:'qr',sadad:'bill'};
function remitModal(){
  const ids=MS.ids, cs=ids.map(id=>S.cycles.find(c=>c.id===id)), e=E_(W_(cs[0].wid).employerId), amt=id=>MS.amts[id];
  const C=curOf(e)[0], Rt=RATE[C], M=n=>money(C,n), peso=(n,r)=>'₱'+Math.round(n/Rt*r).toLocaleString('en-US');
  const tot=r2(ids.reduce((a,id)=>a+amt(id),0)), pr=MS.prov?R_(MS.prov):null, fees=pr?r2(pr.fee*Rt*ids.length):0, grand=r2(tot+fees);
  const steps=(MS.single?['Amount']:[]).concat(['Provider','Payment','Done']), cur={amount:0,provider:1,method:2,auth:2,done:3}[MS.step]-(MS.single?0:1);
  const bar=`<div class="steps">${steps.map((l,i)=>`<span class="${i<cur?'done':i===cur?'on':''}"><i>${i<cur?'✓':i+1}</i>${l}</span>`).join('')}</div>`;
  const hd=(t,sub)=>`<div class="mhd"><div><h2>${t}</h2><p class="sm mut">${sub}</p></div>${MS.step==='paying'?'':'<button class="x" data-act="close">×</button>'}</div>${bar}`;
  const sum=`<div class="calc" style="margin-top:14px"><span>Salary to send (${ids.length} worker${ids.length>1?'s':''})</span><span class="r">${M(tot)}</span><span>${pr?esc(pr.name)+' fee':'Transfer fee'}${pr&&ids.length>1?' · '+M(pr.fee*Rt)+' × '+ids.length:''}</span><span class="r">${pr?M(fees):'—'}</span><span class="t">You pay</span><span class="t r">${M(grand)}</span>${pr?`<span class="mut sm">Workers receive</span><span class="r b st-g">${peso(tot,pr.rate)}</span>`:''}</div>`;
  if(MS.step==='amount'){const c=cs[0],w=W_(c.wid);return hd('Pay '+esc(w.name),`Payday ${fmt(c.due)} · base salary ${M(c.salary)}`)+
   `<div class="split" style="margin-bottom:14px"><div><span class="sm mut">Part 1 · Sent home through Naya · ${c.remitPct}%</span><b>${M(c.remitDue)}</b><span class="sm mut">${esc(payoutOf(w))}</span></div><div><span class="sm mut">Part 2 · Paid to worker · ${100-c.remitPct}%</span><b>${M(c.cashDue)}</b><span class="sm mut">Pay locally, then record it with a receipt</span></div></div>
   <label class="f">Amount to send to the Philippines (${C})<input id="ramt" type="number" value="${amt(c.id)}"></label>
   <div class="mft"><button class="btn" data-act="close">Cancel</button><button class="btn p" data-act="doPay">Choose remittance provider</button></div>`}
  if(MS.step==='provider')return hd('Choose a remittance provider','Compare fees, exchange rates and how fast the money arrives.')+
   `<div style="display:grid;gap:10px">${PROV.map(p=>`<button class="choice ${MS.prov===p.id?'on':''}" data-act="rprov" data-k="${p.id}" style="padding:14px"><div class="row sp"><div class="row" style="gap:12px">${provLogo(p,44)}<h3>${esc(p.name)}</h3>${pill(p.tag,p.id==='R1'?'blue':p.id==='R2'?'green':'amber')}</div>${MS.prov===p.id?pill('Selected','blue'):''}</div>
    <p class="sm mut" style="margin-top:2px">${esc(p.blurb)}</p>
    <div class="grid" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px;font-size:13px"><div><span class="mut">Fee</span><br><b>${p.fee?M(p.fee*Rt)+' / transfer':'Free'}</b></div><div><span class="mut">Rate</span><br><b>1 ${C} = ₱${(p.rate/Rt).toFixed(2)}</b></div><div><span class="mut">Arrives</span><br><b>${esc(p.eta)}</b></div><div><span class="mut">Workers get</span><br><b>${peso(tot,p.rate)}</b></div></div></button>`).join('')}</div>
   ${sum}<div class="mft">${MS.single?'<button class="btn" data-act="rstep" data-k="amount">Back</button>':'<button class="btn" data-act="close">Cancel</button>'}<button class="btn p" data-act="rstep" data-k="method" ${MS.prov?'':'disabled'}>Continue to payment</button></div>`;
  if(MS.step==='method'){const ms=methodsOf(e);return hd('How do you want to pay?',`Pay from ${esc(e.country)} in ${curOf(e)[0]}. ${esc(pr.name)} sends it on to the Philippines.`)+
   `<div class="grid k2">${ms.map(([k,l,d])=>{const sv=S.pm.find(p=>p.emp===e.id&&p.type===k);return `<button class="choice ${MS.method===l?'on':''}" data-act="rmeth" data-k="${esc(l)}" data-t="${k}" style="padding:14px"><div class="row sp"><b>${esc(l)}</b>${sv?pill('Saved','green'):''}</div><p class="sm mut">${esc(sv?sv.detail:d)}</p></button>`}).join('')}</div>
   ${cs.some(c=>c.lastFail)?`<div class="note r" style="margin-top:12px">Last payment attempt failed (${esc(cs.find(c=>c.lastFail).lastFail.method)}). Nothing was taken. Try again or pick another method.</div>`:''}
   ${sum}<p class="sm mut" style="margin-top:10px">Arrives: <b>${esc(pr.eta)}</b> after your payment clears.</p>
   <div class="mft"><button class="btn" data-act="rstep" data-k="provider">Back</button><button class="btn g" data-act="rpay" ${MS.method?'':'disabled'} ${cf('Confirm salary payment',`Pay ${M(grand)} to ${pr.name} by ${MS.method||''}. You’ll authorise it with your bank on the next screen. ${pr.name} will send ${M(tot)} to ${ids.length} worker${ids.length>1?'s':''} in the Philippines, arriving ${pr.eta.toLowerCase()}.`,'Pay '+M(grand))}>Pay ${M(grand)}</button></div>`}
  if(MS.step==='auth')return hd('Authorise payment',`You’re paying ${esc(pr.name)} directly. ${esc(pr.name)} sends the salary to the Philippines.`)+authView({merchant:pr.name,amount:M(grand),method:MS.method,banks:BANKS[e.country]||['Your bank'],mobile:'+'+(e.country==='UAE'?'971':e.country==='Singapore'?'65':'966')+' ••• 0192',user:e.name.split(' ')[0].toLowerCase()+'.finance',acct:(e.country==='UAE'?'AE07':e.country==='Saudi Arabia'?'SA44':'SG')+' •••• 0123',holder:e.name,uen:'201912345N'});
  return hd('Salary sent',`${M(tot)} via ${esc(pr.name)} · paid by ${esc(MS.method)}`)+
   `<div class="note g" style="margin-bottom:14px">Payment authorised and sent to ${esc(pr.name)}. The salary counts as paid for Naya Shield from now. ${esc(pr.name)} is sending the money now. Expected arrival: ${esc(pr.eta.toLowerCase())}. Your workers are notified in the Naya app.</div>
   ${tbl(['Worker','Transfer','Amount','Workers receive'],(MS.done||[]).map(tid=>{const x=S.transfers.find(t=>t.id===tid);return `<tr><td>${esc(W_(x.wid).name)}</td><td class="b">${x.id}</td><td class="r">${M(x.amt)}</td><td class="r">${peso(x.amt,x.rate)}</td></tr>`}),'','')}
   ${sum}<div class="mft"><button class="btn p" data-act="close">Done</button></div>`;
}
function cycModal(){const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),x=[...S.transfers].reverse().find(t=>t.cid===c.id);
  const v=verified(c),ok=v>=c.salary;
  return `<div class="mhd"><div><h2>${esc(w.name)} · ${monName(c.ym)}</h2><p class="sm mut">Payday ${fmt(c.due)}</p></div><button class="x" data-act="close">×</button></div>
  <div class="keybox ${ok?'green':c.status==='claim'||c.status==='shortfall'?'red':'amber'}"><div class="kl">${ok?'Paid in full':'Paid so far'}</div><div class="kv">${mw(w,v)} <span style="font-size:16px;font-weight:600">of ${mw(w,c.salary)}</span></div><div class="ks">${cyclePill(c)}</div></div>
  <dl class="dl"><dt>Base salary</dt><dd>${mw(w,c.salary)}</dd>${isSplit(w)?`<dt>Sent home</dt><dd>${c.remitPct}% · ${mw(w,homeAmt(c))}${c.paidVia==='mark'?' (worker sends it herself)':''}</dd>`:''}<dt>How paid</dt><dd>${c.paidVia==='naya'?'Pay in Naya':c.cashRec?`Marked as paid · ${esc(c.cashRec.method)} · ${mw(w,c.cashRec.amt)} on ${fmt(c.cashRec.on)}`:'Not paid yet'}</dd>${c.cashRec&&c.cashRec.file?`<dt>Proof</dt><dd>${esc(c.cashRec.file)}</dd>`:''}<dt>Worker confirmed</dt><dd>${c.paidVia==='naya'?'Not needed (paid in Naya)':c.cashConfirmed==null?'Not yet':mw(w,c.cashConfirmed)}</dd><dt>Status</dt><dd>${salStatus(c)}</dd>${c.lateDays?`<dt>Paid late</dt><dd>${c.lateDays} days after payday</dd>`:''}${x?`<dt>Transfer</dt><dd>${x.id}</dd><dt>Provider</dt><dd>${provTag(R_(x.prov),22)} <span class="sm mut">fee ${usd(x.fee||0)}</span></dd><dt>Paid by</dt><dd>${esc(x.method)}</dd>`:''}</dl><div class="mft"><button class="btn" data-act="close">Close</button></div>`}
const SLIP_ITEMS={earn:['Overtime','Housing allowance','Food allowance','Transport allowance','Night differential','Holiday pay','Bonus','Commission','Leave encashment'],ded:['Unpaid leave','Late / undertime','Salary advance repayment','Loan repayment','Accommodation','Uniform','Social insurance contribution','Income tax']};
const lblOf=l=>l.item==='__new'?(l.custom||'').trim():l.item;
/* Payslip (NAYA-163). One set of numbers: the payslip and the month's salary always have the same lines.
   Before anything is paid: editing the payslip also changes the salary. After paying: locked, no corrections for now. */
const cycOf=(wid,k)=>S.cycles.find(c=>c.wid===wid&&c.ym===k);
const slipOf=c=>S.payslips.find(p=>p.wid===c.wid&&p.ym===c.ym);
const slipMonths=wid=>S.cycles.filter(c=>c.wid===wid).map(c=>c.ym).sort().reverse();
const slipStart=c=>({wid:c.wid,ym:c.ym,lines:c.adj?c.adj.lines.map(l=>SLIP_ITEMS[l.kind].includes(l.item)?{...l}:{...l,item:'__new',custom:l.item}):[]});
const salLines=c=>(c.adj?c.adj.lines:[]).map(l=>({kind:l.kind,label:l.item,amount:l.amount}));
const slipCap=(base,t)=>t.ded>(base+t.earn)/2;
/* How the month was paid, shown on the payslip. Hidden when the payslip is older than the salary record (demo seed). */
function slipPaid(c,w,net){if(!c||r2(c.salary)!==r2(net))return '';const r=c.cashRec,fn=fName(w),h=homeAmt(c),x=c.homeVia,row=(l,v)=>`<tr><td>${l}</td><td class="r">${v}</td></tr>`;
  const sal=salDone(c)?(r?`${mw(w,r.amt)} · ${esc(r.method)} · ${fmt(r.on)}`:`${mw(w,c.salary-h)} · Paid`):`${mw(w,isSplit(w)?c.cashDue:c.salary)} · Not paid yet`;
  return `<p class="subh" style="margin-top:16px">How it is paid</p><table><tbody>${row(`Salary to ${fn}`,sal)}${h?row('Send home',x?`${mw(w,h)} · ${esc(R_(x.prov).name)} · ${fmt(c.homeAt)}`:`${mw(w,h)} · ${homeDone(c)?'Sent':'Not sent yet'}`)+(x?row(`Fee <span class="sm mut">(paid by ${fn} from the money sent home)</span>`,x.fee?mw(w,x.fee):'Free'):''):''}</tbody></table>`}
function slipDoc(e,w,ym,base,lines){const t=slipTot(base,lines),c=cycOf(w.id,ym),row=(l,sg)=>`<tr><td>${esc(l.label)}</td><td class="r ${sg==='-'?'st-r':''}">${sg==='-'?'−':''}${mw(w,l.amount)}</td></tr>`;
  return `<div class="slipdoc"><div class="row sp" style="align-items:flex-start"><div><b style="font-size:16px">${esc(e.name)}</b><p class="sm mut">${esc(e.address)}</p></div><div style="text-align:right"><b>PAYSLIP</b><p class="sm mut">${monName(ym)}</p></div></div>
  <div class="facts" style="margin:14px 0">${fact('Employee',esc(w.name))}${fact('Position',esc(w.position))}${fact('Pay by',fmt(c?c.due:payIn(ym,w.payday)))}</div>
  <div class="grid k2" style="gap:16px"><div><p class="subh" style="margin-top:0">Earnings</p><table><tbody><tr><td>Base salary <span class="sm mut">(contract)</span></td><td class="r">${mw(w,base)}</td></tr>${lines.filter(l=>l.kind==='earn').map(l=>row(l,'+')).join('')}<tr class="tot"><td>Gross pay</td><td class="r">${mw(w,t.gross)}</td></tr></tbody></table></div>
  <div><p class="subh" style="margin-top:0">Deductions</p><table><tbody>${lines.filter(l=>l.kind==='ded').map(l=>row(l,'-')).join('')||'<tr><td class="mut">No deductions</td><td></td></tr>'}<tr class="tot"><td>Total deductions</td><td class="r">${t.ded?'−':''}${mw(w,t.ded)}</td></tr></tbody></table></div></div>
  <div class="keybox green" style="margin:16px 0 0;display:flex;justify-content:space-between;align-items:center"><div><div class="kl">Net pay</div><div class="ks">${mw(w,t.gross)} − ${mw(w,t.ded)}</div></div><div class="kv">${mw(w,t.net)}</div></div>${slipPaid(c,w,t.net)}</div>`}
/* Create / edit payslip: build → review. Already paid: straight to a locked preview. */
function slipFormModal(){
  const ws=empWs().filter(x=>slipMonths(x.id).length), sl=MS.slip, w=W_(sl.wid), e=E_(S.employerId), c=cycOf(sl.wid,sl.ym), base=baseOf(c), old=slipOf(c), open=nothingPaid(c), fn=fName(w);
  const pick=`<div class="fg"><label class="f">Worker<select data-sl="w" data-f="wid">${ws.map(x=>`<option value="${x.id}" ${x.id===w.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label><label class="f">Month<select data-sl="w" data-f="ym">${slipMonths(w.id).map(m=>`<option value="${m}" ${m===sl.ym?'selected':''}>${monName(m)}</option>`).join('')}</select></label></div>`;
  const hd=(t,s)=>`<div class="mhd"><div><h2>${t}</h2><p class="sm mut">${s}</p></div><button class="x" data-act="close">×</button></div>`;
  if(!open){const b=old?old.base:base,ls=old?slipLines(old):salLines(c);
    return hd(old?'Payslip':'Create payslip',`${esc(w.name)} · ${monName(c.ym)}`)+pick+`<div class="note" style="margin-bottom:12px">${old?`Sent to ${fn} on ${fmt(old.sent)}. `:''}This salary is already paid, so the amounts can’t be changed.</div>${slipDoc(e,w,c.ym,b,ls)}
    <div class="mft"><button class="btn" data-act="close">${old?'Close':'Cancel'}</button>${old?'':`<button class="btn p" data-act="sendSlip">Send payslip to ${fn}</button>`}</div>`}
  if(MS.step==='review'){const lines=sl.lines.map(l=>({kind:l.kind,label:lblOf(l),amount:+l.amount})),net=slipTot(base,lines).net;
    return hd('Review payslip',`This is what ${esc(w.name)} will see in the Naya app.`)+stepBar(['Amounts','Review and send'],1)+
    (r2(net)!==r2(c.salary)?`<div class="note a" style="margin-bottom:12px">${fn}’s ${monName(c.ym)} salary changes from ${mw(w,c.salary)} to <b>${mw(w,net)}</b>.</div>`:'')+slipDoc(e,w,c.ym,base,lines)+
    `<p class="sm mut" style="margin-top:10px">You can still change it until you pay. After you pay, the payslip is locked.</p>
    <div class="mft"><button class="btn" data-act="slipBack">Back</button><button class="btn p" data-act="sendSlip">${old?'Send updated payslip':`Send payslip to ${fn}`}</button></div>`}
  const t=slipTot(base,sl.lines);
  const line=(l,i)=>{const opts=SLIP_ITEMS[l.kind];return `<div class="sline ${l.kind}"><span class="pill ${l.kind==='earn'?'green':'red'}">${l.kind==='earn'?'Add':'Deduct'}</span>
    <select class="inp" data-sl="${i}" data-f="item" aria-label="Item">${opts.map(o=>`<option ${l.item===o?'selected':''}>${o}</option>`).join('')}<option value="__new" ${l.item==='__new'?'selected':''}>+ New item (type your own)</option></select>
    ${l.item==='__new'?`<input class="inp" data-sl="${i}" data-f="custom" placeholder="Item name, e.g. Safety bonus" value="${esc(l.custom||'')}" aria-label="Item name">`:''}
    <input class="inp amt" type="number" min="0" step="0.01" data-sl="${i}" data-f="amount" placeholder="0.00" value="${l.amount??''}" aria-label="Amount (${curW(w)})">
    <button class="x" data-act="slipDel" data-i="${i}" aria-label="Remove line">×</button></div>`};
  return hd(old?'Edit payslip':'Create payslip','Starts with this month’s salary. Changes here also change the salary you pay.')+stepBar(['Amounts','Review and send'],0)+pick+`
  <div class="sline base"><span class="pill blue">Base</span><span class="b" style="flex:1">Base salary <span class="sm mut">· from contract</span></span><b class="nw">${mw(w,base)}</b></div>
  ${sl.lines.map(line).join('')}
  <div class="row" style="margin:10px 0 4px"><button class="btn s" data-act="slipAdd" data-k="earn">+ Add</button><button class="btn s" data-act="slipAdd" data-k="ded">− Deduct</button></div>
  ${MS.err?`<div class="note r" style="margin-top:10px">${esc(MS.err)}</div>`:''}
  <div class="calc" style="margin-top:14px"><span>Gross pay</span><span class="r" id="sg">${mw(w,t.gross)}</span><span>Deductions</span><span class="r st-r" id="sd">${t.ded?'−':''}${mw(w,t.ded)}</span><span class="t">Net pay</span><span class="t r" id="sn">${mw(w,t.net)}</span></div>
  <div class="mft"><button class="btn" data-act="close">Cancel</button><button class="btn p" data-act="slipNext">Continue</button></div>`;
}
function slipModal(){const p=S.payslips.find(x=>x.id===MS.id),w=W_(p.wid),c=cycOf(p.wid,p.ym),open=c&&nothingPaid(c);return `<div class="mhd"><div><h2>Payslip · ${esc(w.name)}</h2><p class="sm mut">Sent ${fmt(p.sent)} · ${open?'You can change it until you pay':'Locked because the salary is paid'}</p></div><button class="x" data-act="close">×</button></div>${slipDoc(E_(p.employerId),w,p.ym,p.base,slipLines(p))}<div class="mft"><button class="btn ${open?'':'p'}" data-act="close">Close</button>${open?`<button class="btn p" data-act="salSlip" data-id="${c.id}">Edit payslip</button>`:''}</div>`}
function empPayslips(){
  const ps=S.payslips.filter(p=>p.employerId===S.employerId).sort((a,b)=>b.sent.localeCompare(a.sent)||b.ym.localeCompare(a.ym));
  return head('Payslips','Each payslip has the same amounts as the month’s salary. You can change it until you pay.',`<button class="btn p" data-act="slipNew" ${empWs().some(w=>slipMonths(w.id).length)?'':'disabled'}>Create payslip</button>`)+
  tbl(['Worker','Month','Net pay','Sent','Status'],ps.map(p=>{const c=cycOf(p.wid,p.ym),open=c&&nothingPaid(c);return `<tr class="click" data-act="slipView" data-id="${p.id}"><td>${esc(W_(p.wid).name)}</td><td class="nw">${monShort(p.ym)}</td><td class="r b">${mw(W_(p.wid),slipNet(p))}</td><td class="nw">${fmt(p.sent)}</td><td>${open?pill('Can still change','blue'):pill('Locked','')}</td></tr>`}),'No payslips sent yet.');
}
function empCompany(){const e=E_(S.employerId),d=x=>x?esc(x):'<span class="mut">Added when an agency links your contract</span>';return head('Company','Login details from sign-up. Company details are taken from employment contracts verified on Naya.')+`<div class="card"><dl class="dl"><dt>Login email</dt><dd>${esc(e.email||'—')}</dd><dt>Contact number</dt><dd>${esc(e.phone||'—')}</dd><dt>Registered legal name</dt><dd>${d(e.name)}</dd><dt>Business address</dt><dd>${d(e.address)}</dd><dt>Authorized representative</dt><dd>${d(e.rep)}</dd><dt>Contact</dt><dd>${d(e.contact)}</dd><dt>Workers on Naya</dt><dd>${empWs().length}</dd></dl></div>${e.type==='Corporate'?`<div class="card" style="margin-top:14px"><div class="row sp"><div><b>Payroll system</b><p class="sm mut">Your payroll system tells Naya by itself when salaries are paid.</p></div><button class="btn" disabled>Connect payroll · Coming soon</button></div></div>`:''}`}


/* Prototype only: switch the demo between the 3 target countries (Full vs Split salary). Not a real feature. */
const DEMO_CTRY=[['Singapore','E2'],['Hong Kong','E12'],['Saudi Arabia','E3']];
/* Hong Kong has both kinds of employer: a household with 1 helper, and a company with many staff (Pay all). */
const DEMO_HK=[['Household','E12'],['Company','E13']];
function empSwitch(e){return `<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:20px"><span class="sm mut b">Demo country</span><div class="segc" role="tablist">${DEMO_CTRY.map(([c,id])=>`<button role="tab" class="${e.country===c?'on':''}" data-act="empPick" data-k="${id}">${c}</button>`).join('')}</div>${e.country==='Hong Kong'?`<div class="segc" role="tablist" aria-label="Employer type">${DEMO_HK.map(([l,id])=>`<button role="tab" class="${e.id===id?'on':''}" data-act="empPick" data-k="${id}">${l}</button>`).join('')}</div>`:''}<span class="sm mut">Prototype only</span></div>`}
