/* Naya PH prototype — helpers and screens used by more than one portal. */
const val=id=>document.getElementById(id)?.value??'';
const PH_OK=n=>{const d=String(n||'').replace(/\D/g,'');return d.length>=7&&d.length<=12};

function phoneField(idc,idn,cur){const m=String(cur||'').match(/^(\+\d+)\s*(.*)$/)||[],cc=m[1]||'+63',num=m[2]||'';
  return `<label class="f">Contact number<span style="display:flex;gap:8px;margin-top:5px"><select id="${idc}" style="width:240px;flex:none;margin:0" aria-label="Country code">${CC_LIST.map(([c,n])=>`<option value="${c}" ${c===cc?'selected':''}>${c} ${n}</option>`).join('')}</select><input id="${idn}" inputmode="tel" value="${esc(num)}" placeholder="917 555 0123" style="margin:0"></span></label>`}

function drop(key,label,val){return `<label class="drop ${val?'ok':''}"><span class="ico">${val?'✓':'PDF'}</span><span><b class="sm">${esc(label)}</b><br><span class="sm mut">${val?esc(val):'Tap to upload (PDF or photo)'}</span></span><input type="file" data-file="${key}"></label>`}

const EMAIL_OK=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v||'').trim());

const normId=v=>String(v||'').replace(/[\s-]/g,'').toLowerCase();

const WORKER_ACCTS=[
 {psn:'7154-0063-4827-5591',email:'joel.mercado@gmail.com',name:'Joel Mercado'},
 {psn:'8265-1174-5938-6602',email:'princess.lopez@yahoo.com',name:'Princess Lopez'},
 {psn:'1029-3847-5610-2938',email:'angela.reyes@gmail.com',name:'Angela Reyes'}];

function acctCheck(list,idKey,id,email){if(!String(id||'').trim()||!EMAIL_OK(email))return {st:null};
  const byId=list.find(x=>x[idKey]&&normId(x[idKey])===normId(id)),byEm=list.find(x=>(x.email||'').toLowerCase()===String(email).trim().toLowerCase());
  if(byId&&byEm&&byId===byEm)return {st:'found',rec:byId};if(byId&&byEm)return {st:'both',rec:byId};if(byId)return {st:'idOther',rec:byId};if(byEm)return {st:'emailOther',rec:byEm};return {st:'new'}}

const acctOf=(kind,o)=>{if(kind!=='e')return acctCheck(WORKER_ACCTS,'psn',o.psn,o.email);
  const r=acctCheck(S.employers,'regId',o.regId,o.email);
  if(r.st==='emailOther'&&!r.rec.regId)return {st:'found',rec:r.rec,noId:1}; // signed up before any placement: no Registered ID yet
  return r};

function contractHtml(d,e,low){const m=(v,k,arr)=>`<mark class="${(arr||[]).includes(k)?'low':''}">${esc(v)}</mark>`,wl=low||[],el=(MS.empSrc&&MS.empSrc._low)||[];
  return `<div class="paper"><h4>EMPLOYMENT CONTRACT</h4>
  <p>This Contract is entered into by and between <b>${m(e.name,'name',el)}</b>, Registered ID ${m(e.regId,'regId',el)}, with business address at ${m(e.address,'address',el)}, represented by ${m(e.rep,'rep',el)} (the “Employer”),</p>
  <p>and <b>${m(d.name,'name',wl)}</b>, Filipino, born ${m(fmt(d.dob),'dob',wl)}, PhilSys No. ${m(d.psn,'psn',wl)}, Passport No. ${m(d.passport,'passport',wl)} (the “Worker”).</p>
  <p><b>1. Position.</b> The Worker is employed as ${m(d.position,'position',wl)}.</p>
  <p><b>2. Term.</b> This Contract is valid from ${m(fmt(d.start),'start',wl)} to ${m(fmt(d.end),'end',wl)}.</p>
  <p><b>3. Salary.</b> The Employer shall pay a monthly basic salary of ${m(d.cur+' '+Number(d.salary).toLocaleString('en-US'),'salary',wl)}, payable on day ${m(d.payday,'payday',wl)} of each month.</p>
  <p><b>4. Beneficiary.</b> ${m(d.benef,'benef',wl)}.</p>
  <p class="sm" style="margin-top:18px;color:#5d6879">Employer contact: ${esc(e.contact)}</p>
  <p style="margin-top:18px">Signed: ____________ (Employer) &nbsp; ____________ (Worker)</p></div>`}

function settleData(filter){
  const rows=[];
  for(const x of S.tx.filter(filter)){
    const ws=x.wids.map(id=>W_(id)?.name).join(', ');
    if(x.type==='premium')rows.push({d:x.d,ref:x.id,type:'Naya Shield purchase',det:`${x.wids.length} polic${x.wids.length>1?'ies':'y'} · ${I_(x.insurerId).name} · ${ws}`,amt:-x.amount,st:x.confirmed?'Receipt '+x.orNo:'Paid to insurer · receipt pending',via:x.method});
    if(x.type==='refund')rows.push({d:x.d,ref:x.id,type:'Cancellation refund',det:`${x.chgId} · ${ws} · from ${I_(x.insurerId).name}`,amt:x.amount,st:'Refunded · matched',via:x.method});
    if(x.type==='adjustment')rows.push({d:x.d,ref:x.id,type:x.amount>0?'Endorsement premium':'Endorsement refund',det:`${x.chgId} · ${ws} · ${I_(x.insurerId).name}`,amt:-x.amount,st:'Settled · matched',via:x.method});
    if(x.type==='compensation')rows.push({info:1,d:x.d,ref:x.id,type:'Worker compensation',det:`${x.claimId} · ${ws}${x.lc?' · '+x.lc:''} · paid by ${I_(x.insurerId).name}`,amt:x.amount,st:'Disbursed · matched',via:x.method});
    if(x.type==='recovery')rows.push({info:1,d:x.d,ref:x.id,type:x.from==='worker'?'Recovered from worker':'Recovered from employer',det:`${x.claimId} · ${ws}${x.lc?' · '+x.lc:''}`,amt:x.amount,st:'Recovered · matched',via:x.from==='worker'?'Worker repayment':'Naya collections'});
  }
  return rows.sort((a,b)=>b.d.localeCompare(a.d));
}

function claimPill(c){return {withdrawn:pill('Closed · paid late','green'),filed:pill('Filed','amber'),investigating:pill('Investigating','blue'),verified:pill('Verified · insurer to pay','blue'),compensated:pill('Compensated','green'),rejected:pill('Rejected','red')}[c.status]}

function lrowModal(){const r=LROWS[MS.i];return `<div class="mhd"><div><h2>${esc(r.ref)}</h2><p class="sm mut">${esc(r.type)} · ${fmt(r.d)}</p></div><button class="x" data-act="close">×</button></div>
  <p style="font-size:30px;font-weight:800">${r.amt<0?'−':''}${usd(Math.abs(r.amt))}</p><p class="mut" style="margin-bottom:14px">${php(Math.abs(r.amt))}</p>
  <dl class="dl"><dt>Details</dt><dd>${esc(r.det)}</dd><dt>Method</dt><dd>${esc(r.via||'—')}</dd><dt>Status</dt><dd>${pill(r.st,/pending|awaiting|Processing/.test(r.st)?'amber':'green')}</dd></dl><div class="mft"><button class="btn" data-act="close">Close</button></div>`}

const COMM={ins:0.10,rem:0.01};

function commRows(kind,id){const by={};
  if(kind==='ins'){for(const x of S.tx.filter(x=>x.insurerId===id)){const k=ym(x.d);let v=0;if(x.type==='premium')v=x.amount;if(x.type==='adjustment')v=x.amount;if(x.type==='refund')v=-x.amount;if(!v)continue;(by[k]=by[k]||{base:0,n:0}).base+=v;by[k].n++}}
  else{for(const t of S.transfers.filter(t=>t.prov===id)){const k=ym(t.d);(by[k]=by[k]||{base:0,n:0}).base+=t.usd;by[k].n++}}
  return Object.keys(by).sort().reverse().map(m=>{const st=S.comm[kind+'|'+id+'|'+m];return {kind,id,m,base:r2(by[m].base),n:by[m].n,rate:COMM[kind],amt:r2(by[m].base*COMM[kind]),status:st?st.status:(m<ym(S.date)?'due':'accruing'),paidOn:st?.paidOn,recvOn:st?.recvOn}})}

function commAll(){return [...S.insurers.map(i=>commRows('ins',i.id)),...PROV.map(p=>commRows('rem',p.id))].flat()}

const commPill=r=>({accruing:pill('Accruing','') ,due:pill('Due','amber'),paid:pill('Paid · Naya to confirm','blue'),received:pill('Received by Naya','green')})[r.status];

function partnerComm(kind,id){const allR=commRows(kind,id),out=allR.filter(r=>r.status==='due'&&!inPer(r.m)),rows=allR.filter(r=>inPer(r.m)),due=rows.filter(r=>r.status==='due').reduce((a,r)=>a+r.amt,0),base=rows.reduce((a,r)=>a+r.base,0);
  return head('Naya commission',kind==='ins'?'Naya earns 10% of net premiums (after refunds) paid through Naya. Settled monthly from this statement.':'Naya earns 1% of salary volume you receive through Naya. Settled monthly from this statement.',perPicker())+
  `<div class="grid k4"><div class="kpi"><div class="sm mut b">${kind==='ins'?'Net premiums':'Transfer volume'}</div><div class="v">${usd(base)}</div><div class="s">${perLbl()}</div></div><div class="kpi"><div class="sm mut b">Commission</div><div class="v">${usd(rows.reduce((a,r)=>a+r.amt,0))}</div><div class="s">${rows.some(r=>r.status==='accruing')?'Current month still accruing':'Closed months'}</div></div><div class="kpi"><div class="sm mut b">Due to Naya · all months</div><div class="v">${usd(allR.filter(r=>r.status==='due').reduce((a,r)=>a+r.amt,0))}</div><div class="s">Closed months not yet paid</div></div></div>
  ${out.length?`<div class="sec"><h2 style="margin-bottom:10px">Needs action · other months</h2>${commTbl(kind,id,out)}</div>`:''}<h2 class="sec" style="margin-bottom:10px">${perLbl()}</h2>
  ${commTbl(kind,id,rows)}`}

function commTbl(kind,id,rows){return `<div>${tbl(['Month',kind==='ins'?'Net premiums':'Transfer volume','Rate','Commission','Status',''],rows.map(r=>`<tr class="${r.status==='due'?'r-soon':''}"><td class="b">${monName(r.m)}</td><td class="r">${usd(r.base)} <span class="sm mut">· ${r.n} txn</span></td><td>${r.rate*100}%</td><td class="r b">${usd(r.amt)}</td><td>${commPill(r)}</td><td>${r.status==='due'?`<button class="btn s p" data-act="commPay" data-g="${kind}" data-id="${id}" data-k="${r.m}" ${cf('Pay Naya’s commission?',`Settle ${usd(r.amt)} for ${monName(r.m)} (${r.rate*100}% of ${usd(r.base)}). Naya confirms once it lands.`,'Mark as paid')}>Pay Naya</button>`:''}</td></tr>`),'No transactions through Naya in this period.')}</div>`}

function empMethods(){const pm=S.pm.filter(p=>p.emp===S.employerId);
  return head('Payment methods','Methods are saved the first time you pay salaries, so you can pick them faster next time.')+
  tbl(['Method','Details','Last used',''],pm.map(p=>`<tr><td><b>${esc(p.label)}</b></td><td class="sm">${esc(p.detail)}</td><td class="nw">${fmt(p.last)}</td><td><button class="btn s d" data-act="pmRemove" data-id="${p.id}" ${cf('Remove this payment method?',p.label+' will be removed. You can add it again next time you pay.','Remove',1)}>Remove</button></td></tr>`),'No saved methods yet. Your method is saved the first time you pay salaries.');
}

const wSigned=w=>!w.signupEmail||acctOf('w',{psn:w.psn,email:w.signupEmail}).st==='found'||!!w.app;

const INV_DAYS=14,invAt=w=>w.inv?.at||(w.decidedAt||'').slice(0,10)||w.verifiedOn||w.addedOn||S.date,invExpired=d=>daysBetween(d,S.date)>INV_DAYS;

const jobsFor=em=>{em=String(em||'').toLowerCase();return S.workers.filter(w=>w.docStatus==='approved'&&!w.app&&(w.signupEmail||'').toLowerCase()===em&&w.disc!==em)};

function wState(w){if(wSigned(w))return 'done';if(w.idMis)return 'mis';const em=(w.signupEmail||'').toLowerCase();if(S.users[em]&&w.disc!==em)return 'kyc';return 'inv'}

function linkW(w,em){const u=S.users[em];w.app={email:em,remitPct:100,wallet:w.payout||'GCash •••• '+(1000+Math.floor(Math.random()*9000)),linked:S.date};if(u)u.wid=w.id;delete w.idMis;notify('pra:'+w.praId,`${w.name} joined the Naya app${w.shield==='active'?' — Naya Shield linked':''}`)}

function suLines(w){const e=E_(w.employerId),eO=!e.pendingSignup,ws=wState(w),demo=k=>`<button class="link sm" data-act="demoSignup" data-id="${w.id}" data-k="${k}">Demo: sign up</button>`;
  const btns=k=>`<span class="row" style="gap:10px;margin-top:6px"><button class="link sm" data-act="invResend" data-id="${w.id}" data-k="${k}">Resend invite</button><button class="link sm" data-act="invChange" data-id="${w.id}" data-k="${k}">Change email</button>${demo(k)}</span>`;
  const sent=d=>`<span class="sm ${invExpired(d)?'':'mut'}" ${invExpired(d)?'style="color:var(--red)"':''}>· sent ${fmt(d)}${invExpired(d)?' · invite expired':''}</span>`;
  const row=(who,v)=>`<div class="awrow" style="cursor:default"><span class="k">${who}</span><span class="v">${v}</span></div>`;
  const wv=ws==='done'?pill('Signed up ✓','green'):ws==='kyc'?`${pill('Signed up · waiting for ID check','amber')} <span class="sm mut">${esc(w.signupEmail)}</span>`:ws==='mis'?`${pill('ID doesn’t match · Naya is checking','red')} <span class="sm mut">${esc(w.signupEmail)}</span>`
    :`${pill('Invited · waiting for sign-up','amber')} <span class="sm mut">${esc(w.signupEmail||'')}</span> ${sent(invAt(w))}${w.disc&&w.disc===(w.signupEmail||'').toLowerCase()?'<br><span class="sm" style="color:var(--red)">Naya disconnected the account that signed up with this email. Check the email, then use Change email.</span>':''}<br>${btns('w')}`;
  const ev=eO?pill('Signed up ✓','green'):`${pill('Invited · waiting for sign-up','amber')} <span class="sm mut">${esc(e.email||'')}</span> ${sent(empInvAt(e))}<br>${btns('e')}`;
  return `<h3 style="margin:4px 0 8px">Sign-up</h3><div class="awrows" style="margin-bottom:14px">${row('Worker',wv)}${row('Employer',ev)}</div>`}

function checkLinks(){(S.workers||[]).filter(w=>w.docStatus==='approved').forEach(w=>{const e=E_(w.employerId),wO=wSigned(w),eO=!e.pendingSignup,prev=w._lk;w._lk=(wO?'w':'')+(eO?'e':'');if(prev===undefined||prev===w._lk)return;
  const en=eName(e);if(wO&&eO)notify('pra:'+w.praId,`${w.name} and ${en} have signed up. The placement is now Active.`);
  else if(eO&&!prev.includes('e'))notify('pra:'+w.praId,`${en} has signed up. Waiting for ${w.name} to sign up.`);
  else if(wO&&!prev.includes('w'))notify('pra:'+w.praId,`${w.name} has signed up. Waiting for ${en} to sign up.`)})}

function linkInfo(w){const e=E_(w.employerId),wOk=wSigned(w),eOk=!e.pendingSignup;
  return {wOk,eOk,active:wOk&&eOk,miss:[!eOk?'employer':'',!wOk?'worker':''].filter(Boolean).join(' & ')}}

/* End a placement early (NAYA-222). Only the PRA ends it. w.ended={on:last working day, why, at, by, st}
   st: ask = the worker can still answer (7 days) · yes = agreed · auto = no answer · no = "I still work here", Naya Admin checks · final = Naya Admin confirmed.
   While st is "no" the placement counts as Active, so salary records continue. */
const END_DAYS=7, END_WHY=['Worker resigned','Employer ended the job','Both agreed to end the job','Other'];
const endOn=w=>!!w.ended&&w.ended.st!=='no';
const lastDay=w=>endOn(w)?w.ended.on:w.end;
const isEnded=w=>endOn(w)&&w.ended.on<S.date;
const endAskBy=w=>addDays(w.ended.at,END_DAYS);
const endExtra=(w,on)=>S.cycles.filter(c=>c.wid===w.id&&c.ym>ym(on));
/* Placement ended: a salary already made for a later month is never deleted (NAYA-223).
   Nothing paid = its status becomes "Cancelled · job ended". Paid, or partly paid = nothing changes.
   It is worked out from w.ended, so Undo or "I still work here" brings the salary back. */
const offable=c=>['open','shortfall'].includes(c.status)&&!c.cashRec&&c.paidVia!=='naya'&&!((c.remitSent||0)>0);
const isOff=c=>{const w=W_(c.wid);return endOn(w)&&c.ym>ym(w.ended.on)&&offable(c)};
/* Salary changed before it is paid: the OFW is told straight away, with the reason (NAYA-218) */
function tellPay(c,was){if(r2(was)===r2(c.salary))return;const w=W_(c.wid);
  notify('worker:'+w.id,`Your employer changed your ${monName(c.ym)} salary from ${mw(w,was)} to ${mw(w,c.salary)}${c.adj?': '+c.adj.lines.map(l=>`${l.kind==='earn'?'+':'−'} ${l.item} ${mw(w,l.amount)}`).join(', '):''}.`)}
const endOff=(w,on)=>endExtra(w,on).filter(offable).sort((a,b)=>a.ym.localeCompare(b.ym));
const endLast=(w,on)=>endExtra(w,on).filter(c=>!offable(c)).map(c=>c.ym).concat(ym(on)).sort().pop();
function endPill(w){return !w.ended?'':w.ended.st==='no'?pill('Worker says: I still work here','red'):isEnded(w)?pill('Ended · '+fmt(w.ended.on)):pill('Active · last day '+fmt(w.ended.on),'amber')}

function placePill(w){if(w.docStatus==='pending')return pill(w.resub?'Resubmitted · Pending Admin Approval':'Pending Admin Approval','amber');return decidedPill(w)}

function decidedPill(w){if(w.docStatus==='declined')return pill('Rejected','red');if(w.docStatus==='rejected')return pill('Needs Changes','red');const l=linkInfo(w);return l.active?(endPill(w)||pill('Active','green')):pill('Approved – Waiting for Sign-up ('+l.miss+')','amber')}

function escalate(){
  for(const t of S.transfers){if(t.status==='processing'&&t.eta&&!t.lateAt&&tsD(nowTs())>tsD(t.eta)){t.lateAt=nowTs();const w=W_(t.wid);notify('admin',`Transfer ${t.id} (${R_(t.prov).name}) for ${w.name} is past its delivery time — provider issue, not a Shield case`);notify('remit:'+t.prov,`Transfer ${t.id} is past its promised delivery time`)}}
  for(const w of S.workers){if(w.docStatus==='pending'&&!w.escAt&&ageH(w.at)>SLA.worker){w.escAt=nowTs();
    notify('admin',`Overdue: ${w.name}'s placement review is overdue (over 24h)`);notify('pra:'+w.praId,`Review of ${w.name}'s placement is taking longer than 24h. Naya's team is on it.`)}}
  for(const p of S.pras){const at=p.at||p.submitted+'T09:00';if(p.status==='pending'&&!p.escAt&&!p.waitAt&&ageH(at)>SLA.agency){p.escAt=nowTs();notify('admin',`Overdue: ${p.name}'s agency approval is overdue (over 24h)`)}}
}

const eName=e=>e.name||e.email||'—';

const EMP_ACCTS=()=>S.employers.filter(x=>!x.pendingSignup&&x.email);

const empByEmail=m=>EMP_ACCTS().find(x=>x.email.toLowerCase()===String(m||'').trim().toLowerCase());

const CTRY={'+63':'Philippines','+971':'UAE','+65':'Singapore','+966':'Saudi Arabia','+974':'Qatar','+852':'Hong Kong'};

const payable=c=>['open','claim','shortfall'].includes(c.status)&&remLeft(c)>0;

function nextPayFor(w){let k=ym(S.date);for(let i=0;i<3;i++){const d=payIn(k,w.payday);if(d>=S.date&&d>=w.start&&salYm(k,w.payday)>=ym(w.start))return endOn(w)&&salYm(k,w.payday)>ym(w.ended.on)?null:d;k=nextYm(k)}return null}

const BANKS={UAE:['Emirates NBD','First Abu Dhabi Bank','ADCB'],Singapore:['DBS','OCBC','UOB'],'Saudi Arabia':['Al Rajhi Bank','SNB','Riyad Bank'],PH:['BPI','BDO','UnionBank','Metrobank']};

function qrSvg(seed){let x=seed||7,r='';const n=25,inF=(i,j)=>(i<8&&j<8)||(i<8&&j>n-9)||(i>n-9&&j<8);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){x=(x*16807)%2147483647;if(!inF(i,j)&&x%2)r+=`<rect x="${j}" y="${i}" width="1" height="1"/>`}
  const fd=(a,b)=>`<rect x="${a}" y="${b}" width="7" height="7"/><rect x="${a+1}" y="${b+1}" width="5" height="5" fill="#fff"/><rect x="${a+2}" y="${b+2}" width="3" height="3"/>`;
  return `<svg class="qr" viewBox="-1 -1 27 27" fill="#0e1a33" role="img" aria-label="Payment QR code (demo)"><rect x="-1" y="-1" width="27" height="27" fill="#fff"/>${r}${fd(0,0)}${fd(18,0)}${fd(0,18)}</svg>`}

function startAuth(ctx,type,amt){let mandate=null;if(type==='dd'){const e=E_(W_(S.cycles.find(c=>c.id===MS.ids[0]).wid).employerId);mandate=S.mandates.find(m=>m.emp===e.id&&m.status==='active')||null}
  MS.ctx=ctx;MS.step='auth';MS.auth={type,stage:'s1',amt,mandate,ref:'NAYA-'+Math.random().toString().slice(2,8),bill:'7'+Math.random().toString().slice(2,11),err:''};render()}

function authView(o){
  const a=MS.auth, two=!['qr','bill'].includes(a.type), err=a.err&&a.stage!=='failed'?`<div class="note r" style="margin-bottom:12px">${esc(a.err)}</div>`:'';
  const fr=(body,noCancel)=>`<div class="authf"><div class="authh">${svg('lock')}<span>Secure authorisation · ${esc(o.method)}</span><b>${two&&['s1','s2'].includes(a.stage)?'Step '+(a.stage==='s1'?1:2)+' of 2':''}</b></div><div class="authb"><p class="sm mut">You’re paying <b style="color:var(--ink)">${esc(o.merchant)}</b> through Naya checkout</p><p class="amt">${o.amount}</p>${body}</div><p class="sm mut adem">Demo screen: no real bank or wallet is contacted. Codes are 123456.</p></div>${noCancel?'':'<p style="margin-top:10px"><button class="link" data-act="authChange">Cancel and choose another method</button></p>'}`;
  const otp=msg=>`${err}<p class="sm" style="margin-bottom:10px">${msg}</p><label class="f">One-time code<input id="aotp" class="otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label><button class="link" data-act="fillOtp" data-k="aotp">Fill demo code</button><div class="mft"><button class="btn d" data-act="authFail">Simulate decline</button><button class="btn p" data-act="authNext">Authorise payment</button></div>`;
  const wait=label=>`<div class="row" style="gap:10px;margin:12px 0"><div class="spin" style="width:22px;height:22px;border-width:3px;margin:0"></div><span class="sm b">Waiting for your payment…</span></div><div class="mft"><button class="btn d" data-act="authFail">Simulate failure</button><button class="btn p" data-act="authNext">${label}</button></div>`;
  if(a.stage==='processing')return fr(`<div class="spin"></div><p class="mut" style="text-align:center">Confirming with ${esc(o.method)}…</p>`,1);
  if(a.stage==='failed')return fr(`<div class="note r" style="margin-bottom:10px">${esc(a.err)}</div><p class="sm mut">Nothing was taken from your account.</p><div class="mft"><button class="btn" data-act="authChange">Choose another method</button><button class="btn p" data-act="authRetry">Try again</button></div>`,1);
  const t2=a.stage==='s2';
  if(a.type==='wallet')return fr(t2?`<h3 style="margin-bottom:6px">Authorise in ${esc(o.method)}</h3>`+otp(`${esc(o.method)} sent a code by SMS to ${o.mobile}.`):`${err}<h3 style="margin-bottom:10px">Log in to ${esc(o.method)}</h3><label class="f">Mobile number<input value="${o.mobile}" readonly></label><label class="f">MPIN<input id="apin" type="password" inputmode="numeric" maxlength="6" value="1234"></label><div class="mft"><button class="btn p" data-act="authNext">Log in</button></div>`);
  if(a.type==='bank')return fr(t2?`<h3 style="margin-bottom:10px">Review and approve</h3><dl class="dl" style="margin-bottom:14px"><dt>Bank</dt><dd>${esc(a.bank)}</dd><dt>From</dt><dd>${esc(o.acct)}</dd><dt>Pay to</dt><dd>${esc(o.merchant)}</dd><dt>Reference</dt><dd>${a.ref}</dd></dl>`+otp('Enter the code from your bank’s app or SMS.'):`${err}<h3 style="margin-bottom:10px">Log in to your bank</h3><label class="f">Bank<select id="aBank">${o.banks.map(b=>`<option>${esc(b)}</option>`).join('')}</select></label><label class="f">User ID<input value="${esc(o.user)}"></label><label class="f">Password<input type="password" value="demo1234"></label><div class="mft"><button class="btn p" data-act="authNext">Log in</button></div>`);
  if(a.type==='card')return fr(t2?`<h3 style="margin-bottom:4px">3-D Secure · verify it’s you</h3><p class="sm mut" style="margin-bottom:8px">Card ending ${(a.card||'1111').replace(/\D/g,'').slice(-4)}</p>`+otp('Your card issuer sent a code to your registered mobile number.'):`${err}<h3 style="margin-bottom:10px">Card details</h3><label class="f">Card number<input id="aCard" inputmode="numeric" value="4111 1111 1111 1111"></label><div class="fg"><label class="f">Expiry<input value="12/28"></label><label class="f">CVV<input type="password" maxlength="4" value="123"></label></div><label class="f">Name on card<input value="${esc(o.holder)}"></label><div class="mft"><button class="btn p" data-act="authNext">Continue</button></div>`);
  if(a.type==='dd'){const m=a.mandate;
    if(m)return fr(t2?`<h3 style="margin-bottom:6px">Confirm the debit</h3>`+otp('Your bank sent a code to confirm this debit.'):`${err}<h3 style="margin-bottom:10px">Pay with your direct debit mandate</h3><dl class="dl"><dt>Mandate</dt><dd>${m.id}</dd><dt>Account</dt><dd>${esc(m.acct)}</dd><dt>Limit per debit</dt><dd>${usd(m.max)}</dd><dt>Signed</dt><dd>${fmt(m.signed)}</dd></dl><div class="mft"><button class="btn p" data-act="authNext">Confirm debit</button></div>`);
    return fr(t2?`<h3 style="margin-bottom:6px">Sign the mandate</h3>`+otp('Your bank sent a code to sign the mandate. Once signed, this payment is debited.'):`${err}<h3 style="margin-bottom:6px">Set up a direct debit mandate</h3><p class="sm mut" style="margin-bottom:10px">One-time setup. Later salary payments are debited from this account with a single code.</p><label class="f">Company account<input value="${esc(o.acct)}" readonly></label><div class="fg"><label class="f">Maximum per debit (USD)<input id="aMax" type="number" value="${Math.ceil(a.amt*1.5/100)*100}"></label><label class="f">Frequency<input value="Monthly, on payroll" readonly></label></div><label class="chk"><input type="checkbox" id="aAgree"> I authorise ${esc(o.merchant)} to debit this account through Naya, up to the limit above.</label><div class="mft"><button class="btn p" data-act="authNext">Sign mandate</button></div>`)}
  if(a.type==='qr')return fr(`${err}<h3 style="margin-bottom:6px">Scan to pay with PayNow</h3>${qrSvg(+a.ref.slice(-4))}<dl class="dl"><dt>UEN</dt><dd>${o.uen}</dd><dt>Reference</dt><dd>${a.ref}</dd></dl><p class="sm mut" style="margin-top:10px">Open your bank app, scan the code and approve the payment there.</p>`+wait('I’ve paid in my bank app (demo)'));
  return fr(`${err}<h3 style="margin-bottom:10px">Pay with SADAD</h3><dl class="dl"><dt>Biller</dt><dd>${esc(o.merchant)} via Naya · code 197</dd><dt>SADAD bill number</dt><dd>${a.bill}</dd><dt>Valid for</dt><dd>24 hours</dd></dl><p class="sm mut" style="margin-top:10px">In your bank app, open SADAD payments and pay this bill number.</p>`+wait('I’ve paid in my bank app (demo)'));
}

const slipLines=p=>p.lines||[...(p.ot?[{kind:'earn',label:'Overtime',amount:p.ot}]:[]),...(p.allow?[{kind:'earn',label:'Allowances',amount:p.allow}]:[]),...(p.ded?[{kind:'ded',label:'Deductions',amount:p.ded}]:[])];

const slipTot=(base,lines)=>{const e=lines.filter(l=>l.kind==='earn').reduce((a,l)=>a+(+l.amount||0),0),d=lines.filter(l=>l.kind==='ded').reduce((a,l)=>a+(+l.amount||0),0);return {gross:r2(base+e),earn:r2(e),ded:r2(d),net:r2(base+e-d)}};
const slipNet=p=>slipTot(p.base,slipLines(p)).net;

/* =========================================================
   FPA
   ========================================================= */
const FPA_EMP=['E1','E3'];

/* =========================================================
   WORKER APP
   ========================================================= */
const ICON={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',salary:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',shieldok:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',pay:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M14 3v4h5"/>',acc:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',back:'<path d="M15 5l-7 7 7 7"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',half:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',split:'<path d="M12 3v7M12 10l-6 6M12 10l6 6"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/>',bldg:'<path d="M4 21V5l8-2v18M12 8h8v13M8 8h0M8 12h0M8 16h0M16 12h0M16 16h0"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M16 13h2M3 10h18"/>',id:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-1.5 1.7-2.2 3-2.2s2.5.7 3 2.2M14.5 10h4M14.5 13h3"/>',cam:'<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',face:'<circle cx="12" cy="10" r="4.5"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',coins:'<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 15v2c0 1.7 2.7 3 6 3s6-1.3 6-3v-5c0-1.7-2.7-3-6-3"/>'};

const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[k]}</svg>`;

const WAVE='<svg class="deco" viewBox="0 0 220 120" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"><path d="M10 100 C50 20 80 20 110 70 S170 120 210 20"/></svg>';

function cycView(c){
  if(c.status==='paid'&&c.lateDays)return ['check','amber',t('st_late',{d:c.lateDays}),'st-a'];
  if(c.status==='paid')return inTransit(c)?['send','',t('st_transit'),'st-b']:['check','green',t('st_full'),'st-g'];
  if(c.status==='claim')return ['shield','',t('st_claim'),'st-b'];
  if(c.status==='shortfall')return ['x','red',t('st_short'),'st-r'];
  const v=verified(c); if(!c.remitSent&&!c.cashConfirmed)return ['clock','amber',t('st_wait'),'st-a'];
  return ['half','',t('st_part',{p:Math.round(v/c.salary*100)}),'st-b'];
}

/* =========================================================
   POLICIES · CHANGES · REPORTS · COMPLIANCE (shared by insurer, Naya Admin, PRA)
   ========================================================= */
const FIELD={salary:'Update base salary',plan:'Change coverage plan',name:'Correct worker name',benef:'Change beneficiary'};

const r2=n=>Math.round(n*100)/100;

const remDays=(w,from)=>Math.max(0,daysBetween(from,w.pEnd)+1);


/* ---------- Salary rules by work country (NAYA-159). Naya Admin sets them; every portal reads them. ---------- */
/* Revamp (21 Dec meeting): split salary in every country. Naya Shield protects the money sent home, so an employer who uses Naya must split the salary.
   The flow field stays on each rule so the data keeps its shape, but it is always 'split'. Naya Admin only sets Active or Pending.
   A change starts on the 1st of the next month: rule.next={status,from:'YYYY-MM'}. rule.h keeps earlier statuses, so old salaries stay payable. */
const SAL_RULES=[{c:'Singapore',flow:'split',status:'active'},{c:'Saudi Arabia',flow:'split',status:'active'},{c:'Hong Kong',flow:'split',status:'active'},{c:'UAE',flow:'split',status:'pending'},{c:'Qatar',flow:'split',status:'pending'}];
const SR_COUNTRIES=['Singapore','Saudi Arabia','UAE','Qatar','Hong Kong','Kuwait','Taiwan'];
const salRules=()=>S.salRules=S.salRules||SAL_RULES.map(r=>({...r}));
const salRuleOf=c=>salRules().find(r=>r.c===c);
/* status of a rule in one month: h = [[from month, status], ...], oldest first */
const srH=r=>r.h||(r.h=[['0000-00',r.status]]);
const srAt=(r,m)=>srH(r).filter(x=>x[0]<=m).pop()[1];
const srNow=r=>srAt(r,ym(S.date));
const srNext=r=>srH(r).find(x=>x[0]>ym(S.date));
const srGoal=r=>srH(r)[srH(r).length-1][1];
const srFrom=()=>nextYm(ym(S.date));
/* change from next month; going back to today's status before it starts just removes the change */
function srSet(r,st){r.h=srH(r).filter(x=>x[0]<=ym(S.date));if(srNow(r)!==st)r.h.push([srFrom(),st]);r.status=srNow(r)}
/* a placement in a country that is not in Salary rules: add it as Pending and tell Naya Admin */
function srEnsure(c){if(!c||c==='—'||salRuleOf(c))return;salRules().push({c,flow:'split',status:'pending'});notify('admin',`${c} was added to Salary rules as Pending. Set it to Active to start salary tracking.`)}
const flowName=r=>r.flow==='split'?'Split salary':'Full salary';
const flowDesc=r=>r.flow==='split'?'Most of the salary goes to the worker. A part goes home to the Philippines. Each worker picks their own %.':'The employer pays all of the salary to the worker.';

/* ---------- salary status: used by the employer, the agency, Naya Admin and the FPA ---------- */
const peso=n=>'₱'+Number(n).toLocaleString('en-US');
const salDone=c=>c.paidVia==='naya'||!!c.cashRec||c.status==='paid'&&!c.cashRec;
const homeDone=c=>!isSplit(W_(c.wid))||!(c.remitDue>0)||(c.remitSent||0)>=c.remitDue||c.status==='paid'&&!c.cashRec&&c.paidVia!=='naya';
const sRule=w=>salRuleOf(E_(w.employerId).country)||{flow:'full'};
const isSplit=w=>sRule(w).flow==='split';
const isSaudi=w=>E_(w.employerId).country==='Saudi Arabia';
/* Saudi Arabia: households pay domestic workers through Musaned; companies pay staff through Mudad (wage protection). Chosen by employer type. */
const sauM=w=>E_(w.employerId).type==='Household'?'Musaned':'Mudad';
const SAU={Musaned:{how:'Through Musaned',sys:'Musaned',proof:'Musaned receipt',all:'The Musaned receipt for that worker.'},Mudad:{how:'Bank transfer (Mudad)',sys:'Mudad',proof:'Mudad or bank payment record',all:'The Mudad or bank payment record for that worker.'}};
const mTxt=m=>SAU[m]?SAU[m].how:m;
const mShort=m=>m==='Mudad'?'Bank transfer through Mudad':m==='Musaned'?'through Musaned':m;
const homeAmt=c=>isSplit(W_(c.wid))?r2(c.remitDue||0):0;
const fName=w=>esc(w.name.split(' ')[0]);
/* One plain status per salary. Red only when something is wrong. */
/* Every way of paying (Mark as paid, Pay online, Send home) waits for the worker to confirm.
   No reply in 7 days → Done by itself (set in engine(), core.js). The worker can still report a problem later through Naya Shield. */
function salState(c){const w=W_(c.wid),fn=fName(w),got=c.cashConfirmed,exp=c.cashDue,a=salDone(c),h=homeDone(c);
  if(isOff(c))return ['off','Cancelled · job ended',''];
  if(got!=null&&got<exp)return [got>0?'less':'none',got>0?`${fn} reports getting less`:`${fn} reports getting nothing`,'red'];
  if(a&&h){if(got==null&&c.cashRec&&!c.autoDone)return ['wait',c.ans&&c.ans.k==='notyet'?`${fn} hasn’t received it yet`:`Waiting for ${fn} to confirm`,'amber'];return ['paid',c.autoDone?`Done · no reply from ${fn}`:'Done','green']}
  if(isSplit(w)&&(a||h))return ['topay',a?'Salary paid · send home left':'Sent home · salary left',c.due<S.date?'red':'amber'];
  return c.due<S.date?['topay','Overdue','red']:['topay','To pay','blue'];
}
const salStatus=c=>{const v=salState(c);return pill(v[1],v[2])};
/* Paid late (revamp, decided 18 Dec): a label only. Shown when the salary was paid after the pay-by date.
   Everyone sees the same label: Employer, OFW, PRA, FPA and Naya Admin. It is not in Needs action, and nobody has to do anything.
   Paid date = the date the employer paid (Mark as paid date or Pay online date). Split salary: the later of the 2 parts. */
const paidOn=c=>{if(!c.cashRec||!salDone(c)||!homeDone(c))return '';return [c.cashRec.on,homeAmt(c)?c.homeAt:''].filter(Boolean).sort().pop()};
const paidLateDays=c=>{const on=paidOn(c);return on&&on>c.due?daysBetween(c.due,on):0};
const paidLateTxt=c=>{const d=paidLateDays(c);return d?`Paid ${d} day${d===1?'':'s'} late`:''};
const lateTag=c=>{const x=paidLateTxt(c);return x?` <span class="pill late">${x}</span>`:''};
const lateTxt=c=>{const d=daysBetween(c.due,S.date);return d>0?`${d} day${d===1?'':'s'} late`:''};
const payByTxt=c=>`Pay by ${fmt(c.due)}${lateTxt(c)?` · <span class="st-r">${lateTxt(c)}</span>`:''}`;
const notYet=c=>!!(c.ans&&c.ans.k==='notyet');
/* 7 days from the first "Not yet" */
const NY_DAYS=7, nyStop=c=>addDays(c.ny0||c.ans.on,NY_DAYS), nyLateC=c=>notYet(c)&&S.date>=nyStop(c);
const nyTxt=(c,fn)=>nyLateC(c)?`Not received after ${NY_DAYS} days. The agency was told.`:S.date<c.ans.askOn?`Naya asks ${fn} again on ${fmt(c.ans.askOn)}.`:`Naya asks ${fn} every day until ${fmt(nyStop(c))}.`;
const autoBy=c=>salState(c)[0]==='wait'&&!notYet(c)&&c.status==='open'&&!(c.cashRec&&r2(c.cashRec.amt)<r2(c.cashDue))?fmt(confirmBy(c)):'';
const canFix=c=>c.paidVia==='mark'&&!!c.cashRec&&c.cashConfirmed==null&&!c.autoDone;
function tlStep(k,n,t,d,extra){return `<li class="${k}"><span class="stl-n" aria-hidden="true">${k==='ok'?'✓':k==='bad'?'!':n}</span><div><b>${t}</b>${d?`<p class="sm mut">${d}</p>`:''}${extra||''}</div></li>`}
/* What happened and what is next: shown in the details popup */
function salSteps(c,view){const w=W_(c.wid),h=homeAmt(c),v=salState(c),r=c.cashRec,x=c.homeVia,fn=fName(w),got=c.cashConfirmed;
  if(v[0]==='off')return {v,note:`<div class="note"><b>Cancelled. The job ended.</b><br><span class="sm">Last working day: ${fmt(w.ended.on)}. Nobody has to pay this salary.</span></div>`,list:''};
  const bad=v[0]==='less'||v[0]==='none',paid=salDone(c)||got!=null,sent=homeDone(c),amt=isSplit(w)?c.cashDue:c.salary,all=paid&&sent,done=v[0]==='paid';
  const short=r&&r2(r.amt)<r2(c.cashDue),by=payByTxt(c),auto=autoBy(c);
  const note=bad?['r',v[1]+'.',r&&r.by==='worker'?`The salary to ${fn} is ${mw(w,c.cashDue)}. ${fn} added proof of getting ${mw(w,vsGot(c)[0])}. Your agency will contact you.`:`${r?`You recorded ${mw(w,r.amt)}. `:''}${fn} got ${mw(w,vsGot(c)[0])}.`]:done?['g','This salary is done.',c.autoDone?`${fn} didn’t reply in 7 days.`:'']:
    v[0]==='wait'&&notYet(c)?['a',fn+' hasn’t received it yet.',`${nyLateC(c)?'':'Money can take a day or two to arrive. '}${nyTxt(c,fn)}`]:v[0]==='wait'?['','You’re done. Now '+fn+' checks it.',short?`You paid ${mw(w,r2(c.cashDue-r.amt))} less than the salary.`:auto?`No reply by ${auto}? It becomes Done by itself.`:'']:
    paid?['',`Next: send ${mw(w,h)} home.`,by]:['',`Next: pay ${fn} ${mw(w,amt)}.`,by];
  const st=[];
  if(view){const mark=c.paidVia==='mark',[vg,vd]=vsGot(c),miss=bad?r2(vd-vg):0,open=MS.proof;
    const vn=bad?['r',vg>0?`${mw(w,miss)} is missing`:`${fn} got nothing`,`${r&&r.by==='worker'?`The salary to ${fn} is ${mw(w,vd)}. ${fn} added proof of getting ${mw(w,vg)}.`:`${r?`The employer recorded ${mw(w,r.amt)}. `:`The salary is ${mw(w,vd)}. `}${fn} got ${mw(w,vg)}.`}`]:
      done?(c.autoDone?['a',`${fn} didn’t reply in 7 days.`,'So Naya doesn’t know if the full salary arrived.']:['g',got!=null?`${fn} got the full salary.`:'This salary is done.','']):
      v[0]==='wait'?(notYet(c)?['a',fn+' hasn’t received it yet.',nyTxt(c,fn)]:['',`Waiting for ${fn} to check it.`,short?`The employer paid ${mw(w,r2(c.cashDue-r.amt))} less than the salary.`:auto?`If ${fn} doesn’t reply by ${auto}, it shows as No reply.`:'']):
      [lateTxt(c)?'r':'',paid?`${mw(w,h)} is not sent home yet.`:sent&&h?`${fn} is not paid yet.`:'Not paid yet.',by];
    st.push([paid?'ok':'now',paid?(r&&r.by==='worker'?`${fn} added proof of getting ${mw(w,r.amt)}`:`Employer paid ${fn}${r?' '+mw(w,r.amt):''}`):`Employer pays ${fn} ${mw(w,amt)}`,paid&&r?`${fmt(r.on)} · ${esc(mTxt(r.method))}${mark?(r.file?' · Proof added':' · No proof added'):r.ref?' · Ref '+esc(r.ref):''}${r.fixed?` · Corrected ${fmt(r.fixed)}`:''}`:'',
      mark&&r&&r.file?`<button class="btn s" style="margin-top:8px" data-act="vsProof" aria-expanded="${!!open}">${open?'Close proof':'View proof'}</button>${open?`<div class="wsproof" style="margin:10px 0 0"><b>${esc(r.file)}</b><span class="sm mut">Prototype: the employer’s photo opens here.</span></div>`:''}`:'']);
    if(h)st.push([sent?'ok':paid?'now':'',sent?`Employer sent ${mw(w,h)} home`:`Employer sends ${mw(w,h)} home`,sent&&x?`${fmt(c.homeAt)} · ${esc(R_(x.prov).name)} · family gets ${peso(x.php)}`:'']);
    if(bad)st.push(['bad',v[1],`${c.ans?fmt(c.ans.on)+' · ':''}Got ${mw(w,vg)}`]);
    else if(c.autoDone)st.push(['',`No reply from ${fn}`,fmt(c.autoDone)]);
    else if(!(done&&got==null))st.push([done?'ok':all?'now':'',got!=null?`${fn} confirmed ${mw(w,got)}`:`${fn} confirms`,got!=null&&c.ans?fmt(c.ans.on):'']);
    return {v,note:`<div class="note ${vn[0]}"><b>${vn[1]}</b>${vn[2]?`<br><span class="sm">${vn[2]}</span>`:''}</div>`,list:`<ol class="stl">${st.map((s,i)=>tlStep(s[0],i+1,s[1],s[2],s[3])).join('')}</ol>`}}
  st.push([paid?'ok':'now',paid?(r&&r.by==='worker'?`${fn} added proof of getting ${mw(w,r.amt)}`:`You paid ${fn}${r?' '+mw(w,r.amt):''}`):`Pay ${fn} ${mw(w,amt)}`,paid?(r?`${fmt(r.on)} · ${esc(mTxt(r.method))}${r.file?` · Proof: ${esc(r.file)}`:c.paidVia==='mark'?' · No proof added':''}${r.fixed?` · Corrected ${fmt(r.fixed)}`:''}`:''):'',
    canFix(c)?`<button class="link sm" style="min-height:36px;padding:0" data-act="salFix" data-id="${c.id}">${r.file?'Fix a mistake':'Add proof or fix a mistake'}</button>`:'']);
  if(h)st.push([sent?'ok':paid?'now':'',sent?`You sent ${mw(w,h)} home`:`Send ${mw(w,h)} home`,sent?(x?`${fmt(c.homeAt)} · ${esc(R_(x.prov).name)} · family gets ${peso(x.php)} · ${x.fee?`fee ${mw(w,x.fee)} paid by ${fn}`:'no fee'}`:''):`${fn} pays the fee`]);
  if(bad)st.push(['bad',v[1],`${fn} got ${mw(w,vsGot(c)[0])}`]);
  else if(!(done&&got==null&&!c.autoDone))st.push([done?'ok':all?'now':'',got!=null?`${fn} confirmed ${mw(w,got)}`:c.autoDone?`No reply from ${fn}`:all?`Waiting for ${fn} to confirm`:`${fn} confirms`,got!=null?'':c.autoDone?'7 days passed':`${fn} checks the amount in the Naya app`]);
  st.push([done?'ok':'','Done',c.autoDone?fmt(c.autoDone):auto?`By ${auto}`:'']);
  return {v,note:`<div class="note ${note[0]}"><b>${note[1]}</b>${note[2]?`<br><span class="sm">${note[2]}</span>`:''}</div>`,list:`<ol class="stl">${st.map((s,i)=>tlStep(s[0],i+1,s[1],s[2],s[3])).join('')}</ol>`};
}
/* ---------- Salary page, view only: agency (PRA), Naya Admin, FPA ---------- */
const PRF_WHO='Your agencies and Naya can also see it. Hide your balance and account number.';
/* true if the country is or was Active: old salaries stay visible and payable after it becomes Pending */
const salOn=w=>{const r=salRuleOf(E_(w.employerId).country);return !!r&&srH(r).some(x=>x[1]==='active'&&x[0]<=ym(S.date))};
const vsWs=()=>S.workers.filter(w=>w.docStatus==='approved'&&salOn(w)&&linkInfo(w).active&&(S.role==='pra'?w.praId===S.praId:S.role==='fpa'?FPA_EMP.includes(w.employerId):true));
/* One group per salary. "No reply" is never counted as confirmed. */
const vsGrp=c=>{const v=salState(c)[0];return v==='off'?'off':v==='less'||v==='none'||v==='wait'&&nyLateC(c)?'problem':v==='topay'?(c.due<S.date?'late':'topay'):v==='wait'?'wait':c.autoDone?'noreply':'ok'};
const VS={off:'Cancelled · job ended',late:'Late',topay:'To pay',wait:'Waiting',noreply:'No reply',ok:'Confirmed'};
const VP={off:'',problem:'red',late:'red',topay:'blue',wait:'amber',noreply:'amber',ok:'green'};
const vsPill=c=>{const g=vsGrp(c);return pill(g==='problem'?salState(c)[1]:VS[g],VP[g])};
const vsAll=()=>{const ids=new Set(vsWs().map(w=>w.id));return S.cycles.filter(c=>ids.has(c.wid))};
/* Needs action = problem or late, from every month, until it is solved (money recovered, or the case closed). */
const vsSolved=c=>S.claims.some(x=>(x.cid===c.id||x.wid===c.wid&&x.ym===c.ym)&&(x.status==='withdrawn'||['Recovered','Written off'].includes(x.collection)));
const vsAtt=cs=>cs.filter(c=>['problem','late'].includes(vsGrp(c))&&!vsSolved(c)).sort((a,b)=>vsGrp(b).localeCompare(vsGrp(a))||a.due.localeCompare(b.due));
/* [got, should get]: the worker's part in Hong Kong, the whole salary everywhere else */
const vsGot=c=>c.cashRec&&isSplit(W_(c.wid))?[c.cashConfirmed,c.cashDue]:[r2(verified(c)),c.salary];
function vsWhat(c){const w=W_(c.wid);if(nyLateC(c)&&c.cashConfirmed==null)return [salState(c)[1],`Not received after ${NY_DAYS} days`];if(vsGrp(c)==='problem')return [salState(c)[1],`Got ${mw(w,vsGot(c)[0])} of ${mw(w,vsGot(c)[1])}${c.ans?` · ${fmt(c.ans.on)}`:''}`];
  return [salDone(c)?'Not sent home':isSplit(w)&&homeDone(c)?'Sent home, but worker not paid':'Not paid',`${lateTxt(c)} · pay by ${fmt(c.due)}`]}
const seeBtn=(c,back,name)=>`<button class="btn s" data-act="vsSee" data-id="${c.id}" data-b="${back||''}" aria-label="See details, ${esc(name)}">See details</button>`;
/* Long lists: search box + pages (20 per page; 10 or 50 if the user wants). k = name of the list. */
const findBox=(k,ph)=>`<input type="search" class="inp fnd" id="${k}Q" data-find="${k}" value="${esc(sub(k+'Q',''))}" placeholder="${ph}" aria-label="${ph}" autocomplete="off">`;
const findOk=(k,...t)=>{const q=String(sub(k+'Q','')).trim().toLowerCase();return !q||t.some(x=>String(x||'').toLowerCase().includes(q))};
function paged(k,list,what){const n=list.length,z=+sub(k+'Z',20),last=Math.max(1,Math.ceil(n/z)),p=Math.min(last,Math.max(1,+sub(k+'P',1))),from=(p-1)*z,rows=list.slice(from,from+z);
  if(!n)return {rows,foot:''};
  const nums=[...new Set([1,p-1,p,p+1,last])].filter(x=>x>=1&&x<=last).sort((x,y)=>x-y),btn=(x,l,dis,on)=>`<button class="btn s ${on?'p':''}" data-act="pgGo" data-g="${k}" data-k="${x}" ${dis?'disabled':''} ${on?'aria-current="page"':''}>${l}</button>`;
  return {rows,foot:`<div class="pgf"><span class="sm mut">Showing ${from+1}–${from+rows.length} of ${n} ${what}${n===1?'':'s'}</span><span class="row">${last>1?btn(p-1,'Previous',p===1)+nums.map((x,i)=>(i&&x-nums[i-1]>1?'<span class="mut">…</span>':'')+btn(x,x,0,x===p)).join('')+btn(p+1,'Next',p===last):''}<select class="monsel" data-act="pgSize" data-g="${k}" aria-label="Rows per page">${[10,20,50].map(x=>`<option value="${x}" ${x===z?'selected':''}>${x} per page</option>`).join('')}</select></span></div>`}}
function vsView(){
  const all=vsAll(),ms=[...new Set(all.map(c=>c.ym))].sort().reverse(),cur=salYm(ym(S.date),+S.date.slice(8)),mon=sub('vsMon',ms.includes(cur)?cur:ms[0]||cur),cs=all.filter(c=>c.ym===mon),act=vsAtt(all),ag=S.role!=='pra';
  const emp=c=>E_(W_(c.wid).employerId),pl=(k,t)=>`${k} ${t}${k===1?'':'s'}`,ids=new Set([...cs,...act].map(c=>emp(c).id)),es=[...ids].map(E_).sort((a,b)=>a.name.localeCompare(b.name));
  const H=head('Salary',`${pl(cs.length,'worker')} · ${pl(new Set(cs.map(c=>emp(c).id)).size,'employer')} · View only`,`<select data-act="vsMon" aria-label="Month" class="monsel">${(ms.length?ms:[cur]).map(m=>`<option value="${m}" ${m===mon?'selected':''}>${monName(m)}</option>`).join('')}</select>`)+
    seg('vsV',[['w','Workers'],['e','Employers']],'w');
  if(sub('vsV','w')==='e'){
    const ctry=[...new Set(es.map(e=>e.country))].sort(),cv=sub('vsC',''),n=(x,g)=>x.filter(c=>vsGrp(c)===g).length;
    const L=es.filter(e=>(!cv||e.country===cv)&&findOk('vsE',e.name,e.country)).map(e=>{const x=cs.filter(c=>emp(c).id===e.id);return {e,x,a:act.filter(c=>emp(c).id===e.id).length,r:n(x,'noreply'),w:n(x,'topay')+n(x,'wait'),k:n(x,'ok')}}).sort((p,q)=>q.a-p.a||q.r-p.r||p.e.name.localeCompare(q.e.name));
    const P=paged('vsE',L,'employer'),num=(v,k)=>`<td class="vsn ${v?k:'mut'}">${v||'–'}</td>`;
    return H+`<div class="fndr">${findBox('vsE','Find an employer')}<select class="monsel" data-act="vsSel" data-g="vsC" data-p="vsE" aria-label="Country"><option value="">All countries</option>${ctry.map(x=>`<option ${x===cv?'selected':''}>${esc(x)}</option>`).join('')}</select></div><div class="vsemp">`+
      tbl(['Employer','Workers','Needs action','To pay or waiting','No reply','Confirmed',''],P.rows.map(({e,x,a,r,w,k})=>`<tr><td><b>${esc(e.name)}</b><br><span class="sm mut">${esc(e.country)}${ag?` · ${[...new Set(all.filter(c=>emp(c).id===e.id).map(c=>P_(W_(c.wid).praId).name))].map(esc).join(', ')}`:''}</span></td>${num(x.length,'')}${num(a,'st-r')}${num(w,'')}${num(r,'st-a')}${num(k,'st-g')}<td class="r nw" style="width:1%"><button class="btn s" data-act="vsEmp" data-id="${e.id}" aria-label="See workers, ${esc(e.name)}">See workers</button></td></tr>`),'No employer found.')+`</div>`+P.foot}
  const ev=ids.has(sub('vsEm',''))?sub('vsEm',''):'',hit=c=>{const w=W_(c.wid),e=emp(c);return (!ev||e.id===ev)&&findOk('vs',w.name,e.name,ag?P_(w.praId).name:'')};
  const A0=act.filter(hit),M0=cs.filter(hit).sort((a,b)=>W_(a.wid).name.localeCompare(W_(b.wid).name)),g=k=>k==='act'?A0:k==='all'?M0:M0.filter(c=>vsGrp(c)===k),d=act.length?'act':'all',f=sub('vsF',d),list=g(f),isA=f==='act';
  const T=[['act','Needs action'],['topay','To pay'],['wait','Waiting'],['noreply','No reply'],['ok','Confirmed'],['all','All']];
  const hint={act:'Got less, got nothing, or not paid on time. Every month is shown here until it is solved.',topay:'Not paid yet, and not late.',wait:'The employer paid. The worker still has to confirm.',noreply:'The worker didn’t answer in 7 days, so nobody knows if the full salary arrived.',ok:'The salary was paid in full.',all:`Every worker in ${monName(mon)}.`}[f];
  const P=paged('vs',list,'worker'),rows=P.rows.map(c=>{const w=W_(c.wid),e=emp(c),x=isA?vsWhat(c):0;return `<tr><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(e.name)} · ${esc(e.country)}${ag?`<br>${esc(P_(w.praId).name)}`:''}</span></td>${isA?`<td class="nw">${monName(c.ym)}</td>`:''}<td class="r nw"><b>${mw(w,c.salary)}</b></td><td>${isA?`<b class="st-r">${x[0]}</b><br><span class="sm mut">${x[1]}</span>`:vsPill(c)+lateTag(c)}</td><td class="r nw" style="width:1%">${seeBtn(c,'',w.name)}</td></tr>`});
  const other=!list.length&&f!=='all'&&M0.length&&(ev||sub('vsQ',''));
  return H+`<div class="fndr">${findBox('vs',ag?'Find a worker, employer or agency':'Find a worker or employer')}<select class="monsel" data-act="vsSel" data-g="vsEm" data-p="vs" aria-label="Employer"><option value="">All employers</option>${es.map(x=>`<option value="${x.id}" ${x.id===ev?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>`+
    seg('vsF',T.map(([k,l])=>[k,l,g(k).length]),d)+`<p class="sm mut" style="margin:-4px 0 10px">${hint}</p>`+
    tbl(isA?['Worker','Month','Salary','What happened','']:['Worker','Salary','Status',''],rows,isA&&!act.length?'Nothing needs action.':`No worker here.${other?` <button class="link" data-act="seg" data-g="vsF" data-k="all">See ${M0.length} in All</button>`:''}`)+P.foot;
}
/* One salary: what happened, the proof, who to call */
function endCt(w){const e=E_(w.employerId),u=Object.values(S.users||{}).find(u=>u.wid===w.id),ph=u&&(u.phones||[]).find(p=>p.main);
  return [['Employer',String(e.rep||e.name).split(',')[0],String(e.contact||'').split(' · ').pop()],['Worker',w.name,ph?ph.n:''],...(S.role==='pra'?[]:[['Agency',P_(w.praId).name,P_(w.praId).phone||'']])]}
function vsModal(){const c=S.cycles.find(x=>x.id===MS.id),w=W_(c.wid),e=E_(w.employerId),x=salSteps(c,1),ct=endCt(w);
  return `<div class="mhd"><div><h2>${esc(w.name)}</h2><p class="sm mut">${monName(c.ym)} salary · ${mw(w,c.salary)} · ${esc(e.name)}</p>${paidLateTxt(c)?`<p style="margin:6px 0 0">${lateTag(c).trim()}</p>`:''}</div><button class="x" data-act="close" aria-label="Close">×</button></div>
  ${c.adj?`<p class="sm mut" style="margin:0 0 12px">Base ${mw(w,c.base??c.salary)}${c.adj.lines.map(l=>` ${l.kind==='earn'?'+':'−'} ${esc(l.item)} ${mw(w,l.amount)}`).join('')}</p>`:''}
  <div style="margin-bottom:18px">${x.note}</div>${x.list}
  <div class="vsct"><b>Contact</b>${ct.map(([r,n,t])=>`<div><span class="mut">${r} · ${esc(n)}</span><span>${t?esc(t):'<span class="mut">No number yet</span>'}</span></div>`).join('')}</div>
  <div class="mft">${MS.back?'<button class="btn" data-act="vsBack">Back</button>':''}<button class="btn" data-act="close">Close</button></div>`}
