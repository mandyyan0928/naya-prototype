/* Naya PH prototype — Insurer portal. */
function insView(){
  const i=I_(S.insurerId);
  const v={dashboard:insDash,applications:insApps,policies:insPols,premiums:insPremiums,changes:insChanges,claims:insClaims,reports:insReports,nsettle:()=>partnerComm('ins',S.insurerId),compliance:insCompliance,products:insProducts}[tab()]();
  return portal('insurer',i.name,'Insurance partner',v,`<label class="sm mut">Demo: view as<select class="inp" data-act="insPick" style="margin-top:4px">${S.insurers.map(x=>`<option value="${x.id}" ${x.id===S.insurerId?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>`);
}
function insDash(){
  const T=S.tx.filter(x=>x.insurerId===S.insurerId&&inPer(x.d)), sm=t=>T.filter(x=>x.type===t).reduce((a,x)=>a+x.amount,0);
  const gwp=sm('premium')+sm('adjustment'), refd=sm('refund'), comp=sm('compensation'), npol=T.filter(x=>x.type==='premium').reduce((a,x)=>a+x.wids.length,0), commAmt=commRows('ins',S.insurerId).filter(r=>inPer(r.m)).reduce((a,r)=>a+r.amt,0);
  return head('Dashboard',esc(I_(S.insurerId).name)+' · '+perLbl(),perPicker())+`<h2 style="margin-bottom:10px">${perLbl()}</h2><div class="grid k4">
  <div class="kpi"><div class="sm mut b">Premiums collected</div><div class="v">${usd(gwp)}</div><div class="s">${npol} new polic${npol===1?'y':'ies'} · ${php(gwp)}</div></div>
  <div class="kpi"><div class="sm mut b">Refunds</div><div class="v">${usd(refd)}</div><div class="s">From cancellations</div></div>
  <div class="kpi"><div class="sm mut b">Claims paid</div><div class="v">${usd(comp)}</div><div class="s">${gwp-refd>0?'Claims ratio '+Math.round(comp/(gwp-refd)*100)+'%':'No premiums in this period'}</div></div>
  <div class="kpi"><div class="sm mut b">Naya commission</div><div class="v">${usd(commAmt)}</div><div class="s">10% of net premiums · <button class="link" data-act="tab" data-k="nsettle">Statement</button></div></div></div>
  <h2 class="sec" style="margin-bottom:10px">Right now</h2><div class="grid k4">
  <div class="kpi"><div class="sm mut b">Active policies</div><div class="v">${S.workers.filter(w=>w.insurerId===S.insurerId&&w.shield==='active').length}</div><div class="s">Naya Shield</div></div>
  <div class="kpi"><div class="sm mut b">Applications to review</div><div class="v">${badge('insurer','applications')}</div><div class="s"><button class="link" data-act="tab" data-k="applications">Review now</button></div></div>
  <div class="kpi"><div class="sm mut b">Payments to confirm</div><div class="v">${badge('insurer','premiums')}</div><div class="s"><button class="link" data-act="tab" data-k="premiums">Premium collections</button></div></div>
  <div class="kpi"><div class="sm mut b">Changes to review</div><div class="v">${badge('insurer','changes')}</div><div class="s"><button class="link" data-act="tab" data-k="changes">Cancellations & endorsements</button></div></div>
  <div class="kpi"><div class="sm mut b">Claims to pay</div><div class="v">${badge('insurer','claims')}</div><div class="s"><button class="link" data-act="tab" data-k="claims">Open claims</button></div></div></div>`;
}
function insApps(){
  const at=w=>w.appliedAt||w.addedOn+'T09:00';
  const ws=S.workers.filter(w=>w.insurerId===S.insurerId&&w.shield==='review').sort((a,b)=>at(a).localeCompare(at(b))), v=sub('iapp','wait');
  const da=w=>w.insDecidedAt||w.approvedAt||w.issuedAt||(w.issued?w.issued+'T10:00':null), done=S.workers.filter(w=>w.insurerId===S.insurerId&&['approved','active','rejected','cancelled'].includes(w.shield)&&da(w)).sort((a,b)=>da(b).localeCompare(da(a)));
  const H=head('Applications','Click an application to check documents and approve or reject.')+qtabs('iapp',[['wait','Waiting',ws.length],['done','Decided',done.length]],'wait',lateN(ws,at,SLA.app));
  if(v==='done')return H+tbl(['Worker','Agency','Plan','Decided','Result'],done.map(w=>`<tr><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(P_(w.praId).name)}</td><td class="nw">${plan(w.plan)}</td><td class="nw sm">${fmtTs(da(w))}</td><td>${w.shield==='rejected'?pill('Rejected','red')+(w.reject?`<br><span class="sm mut">${esc(w.reject)}</span>`:''):pill('Approved','green')}</td></tr>`),'Nothing decided yet.');
  return H+qhint(SLA.app)+
  tbl(['Worker','Agency','Plan','Received'],ws.map(w=>`<tr class="click ${rowCls(at(w),SLA.app,true)}" data-act="review" data-id="${w.id}"><td><b>${esc(w.name)}</b>${newTag(at(w))}<br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(P_(w.praId).name)}</td><td class="nw">${plan(w.plan)}</td><td>${whenCell(at(w),SLA.app,true)}</td></tr>`),'No applications waiting.');
}
function reviewModal(){
  const w=W_(MS.id), e=E_(w.employerId), pr=premiumFor(w.plan,uw(w,w.salary)), ppOk=w.ppExp>=w.end;
  return `<div class="mhd"><div><p style="margin-bottom:6px"><span class="hl blue" style="font-size:16px">New policy · ${plan(w.plan)}</span></p><h2>${esc(w.name)}</h2><p class="sm mut">${esc(w.position)} · from ${esc(P_(w.praId).name)}</p></div><button class="x" data-act="close">×</button></div>
  <div class="facts">${fact('Base salary',mw(w,w.salary)+' / mo')}${fact('Coverage',w.plan+'% of base')}${fact('Benefit per unpaid month',mw(w,w.salary*w.plan/100),1)}${fact('Annual premium',usd(pr),1)}</div>
  <h3 style="margin-bottom:8px">Check against the documents</h3>
  ${chk([[`Name on passport and PhilSys ID: <span class="hl">${esc(w.name)}</span>`],[`PhilSys <b>${esc(w.psn)}</b> · passport <b>${esc(w.passport)}</b>`],[`Base salary in the contract: <span class="hl">${mw(w,w.salary)} a month <span class="sm mut">(≈ ${usd(uw(w,w.salary))}, used for the premium band)</span></span>, paid on day ${w.payday}`],[`Employer: <b>${esc(e.name)}</b>, ${esc(e.country)}`],[`Contract ${fmt(w.start)} – ${fmt(w.end)}; passport valid until ${fmt(w.ppExp)}`,ppOk?'ok':'warn'],[`Documents already verified by Naya ${w.verifiedOn?'on '+fmt(w.verifiedOn):''}`,'ok']])}
  <p class="subh">Documents</p>${docsHtml(w.docs||['Employment contract.pdf','PhilSys ID.jpg','Passport.jpg'])}
  <label class="f" style="margin-top:16px">If rejecting, reason<select id="rr"><option>Documents unclear</option><option>Contract incomplete or unsigned</option><option>Salary doesn’t match contract</option><option>Identity mismatch</option></select></label>
  <div class="mft"><button class="btn d" data-act="insDecide" data-k="rejected" ${cf('Reject this application?','The agency will see the reason you picked and can resubmit.','Reject',1)}>Reject</button><button class="btn p" data-act="insDecide" data-k="approved" ${cf('Approve this application?','Annual premium '+usd(pr)+' for '+w.name+'. The policy is issued once the agency pays.','Approve')}>Approve at ${usd(pr)} a year</button></div>`;
}
function insPols(){return head('Policies','Naya Shield policies you issued. Tap one for full issuance details.')+policyTable(S.workers.filter(w=>w.insurerId===S.insurerId&&w.policy),true)}
function insClaims(){
  const at=c=>c.status==='verified'?(c.verifiedAt||c.filed+'T09:00'):(c.at||c.filed+'T00:00');
  const all=S.claims.filter(c=>c.insurerId===S.insurerId), pay=all.filter(c=>c.status==='verified').sort((a,b)=>at(a).localeCompare(at(b))), v=sub('iclm','pay');
  const cs=v==='pay'?pay:all.filter(c=>c.status!=='verified').sort((a,b)=>at(b).localeCompare(at(a)));
  return head('Claims','Naya investigates each case. Once verified, you pay the worker directly.')+qtabs('iclm',[['pay','To pay',pay.length],['all','Other claims',all.length-pay.length]],'pay',lateN(pay,at,SLA.claimPay))+(v==='pay'?qhint(SLA.claimPay):'')+
  tbl(['Case','Worker','Payout','Updated','Status'],cs.map(c=>{const w=W_(c.wid),v=c.status==='verified';return `<tr class="click ${rowCls(at(c),SLA.claimPay,v)}" data-act="case" data-id="${c.id}"><td class="b nw">${c.id}${newTag(at(c))}</td><td>${esc(w.name)}<br><span class="sm mut">${monShort(c.ym)}</span></td><td class="r b">${c.status==='withdrawn'?'—':mw(w,c.payout)}</td><td>${whenCell(at(c),SLA.claimPay,v,v?'Verified':'Filed')}</td><td>${v?pill('Ready to pay','amber'):['filed','investigating'].includes(c.status)?pill('Naya investigating','blue'):claimPill(c)}</td></tr>`}),'No claims.');
}
function disburseModal(){
  const c=S.claims.find(x=>x.id===MS.id), w=W_(c.wid), dst=claimDest(w), acct=dst.acct;
  if(MS.step==='done')return `<div class="mhd"><h2>Compensation sent</h2><button class="x" data-act="close">×</button></div><div class="keybox green"><div class="kl">Paid</div><div class="kv">${destAmt(w,c.payout)}</div><div class="ks">to ${esc(w.name)} · ${esc(acct)}. The worker, agency and Naya were notified.</div></div><div class="mft"><button class="btn p" data-act="close">Done</button></div>`;
  return `<div class="mhd"><div><h2>Pay compensation</h2><p class="sm mut">${c.id} · verified by Naya</p></div><button class="x" data-act="close">×</button></div>
  <div class="keybox green"><div class="kl">You’re sending</div><div class="kv">${dst.local?mw(w,c.payout):phw(w,c.payout)} <span style="font-size:16px;font-weight:600">${dst.local?'':'· '+mw(w,c.payout)}</span></div><div class="ks">to <span class="hl">${esc(acct)}</span> · ${dst.local?'worker’s account in '+esc(E_(w.employerId).country):'worker’s Philippine account'} · ${w.app?'chosen by the worker in the Naya app':'default · worker isn’t on the app yet'}</div></div>
  ${chk([[`Account holder name matches the insured: <b>${esc(w.name)}</b>`],[`Amount = unpaid ${mw(w,c.unpaid)}, capped at ${c.pct}% of ${mw(w,c.salary)} (${mw(w,c.salary*c.pct/100)})`,'ok'],[`Policy <b>${esc(w.policy)}</b> was active on payday`,'ok']])}
  <div class="mft"><button class="btn" data-act="close">Cancel</button><button class="btn g" data-act="doDisburse" ${cf('Send compensation?',`${destAmt(w,c.payout)} will be paid to ${w.name} · ${acct}. This can’t be undone.`,'Send '+(dst.local?mw(w,c.payout):phw(w,c.payout)))}>Send ${dst.local?mw(w,c.payout):phw(w,c.payout)}</button></div>`;
}
function insProducts(){
  return head('Products','Unpaid Salary Protection, offered on Naya.')+`<div class="grid k2">${[20,50].map(p=>`<div class="card"><div class="row sp"><h2>${p==50?'Shield Plus':'Shield Basic'}</h2>${pill('Live','green')}</div><p class="big" style="font-size:28px;font-weight:800;margin:8px 0">${p}% <span class="sm mut" style="font-weight:600">of base salary</span></p>
  <p class="sm mut" style="margin-bottom:10px">Annual premium by monthly base salary</p>${tbl(['Monthly base salary','Premium'],[['Up to $1,000 (USD equivalent)',1],['$1,001 – $2,000',1.5],['Above $2,000',2]].map(r=>`<tr><td>${r[0]}</td><td class="r b">${usd((p==20?10:20)*r[1])}</td></tr>`),'','')}
  <p class="sm mut" style="margin-top:10px">Triggers 7 days after a contract payday if the full base salary isn’t confirmed. Pays up to the coverage, never more than the unpaid amount.</p><p class="sm" style="margin-top:8px"><b>Late-salary rule.</b> If the employer pays after a case is filed but before payout, the case closes or the payout is reduced. If the employer pays after payout, the over-payment is recovered from the worker by repayment or offset against a future payout.</p></div>`).join('')}</div>`;
}

/* =========================================================
   REMITTANCE
   ========================================================= */
