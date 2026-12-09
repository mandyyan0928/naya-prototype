/* Naya PH prototype — Policies, changes, premiums, reports, compliance (Insurer, Naya Admin, PRA). */
function chgCalc(w,kind,field,to,from){
  const rem=remDays(w,from);
  if(kind==='cancel')return {amount:r2(w.premium*rem/365),newPrem:0,rem};
  let np=w.premium; if(field==='salary')np=premiumFor(w.plan,uw(w,+to)); if(field==='plan')np=premiumFor(+to,uw(w,w.salary));
  return {amount:r2((np-w.premium)*rem/365),newPrem:np,rem};
}
const chgType=c=>c.kind==='cancel'?'Cancellation':'Endorsement · '+FIELD[c.field].toLowerCase();
const chgVal=(c,v)=>c.field==='salary'?mw(W_(c.wid),v):c.field==='plan'?v+'% coverage':esc(v);
function chgFmt(c){if(c.kind==='cancel')return 'Refund '+usd(c.amount);if(!c.amount)return 'No premium change';return c.amount>0?'Extra premium '+usd(c.amount):'Refund '+usd(-c.amount)}
const chgPill=c=>({pending:pill('Waiting for insurer','amber'),approved:pill('Approved','green'),rejected:pill('Rejected','red')})[c.status];
function chgMath(c){
  if(c.kind==='cancel')return `${usd(c.oldPrem)} premium × ${c.rem} unused days ÷ 365 = <b>${usd(c.amount)}</b> refund (pro-rata)`;
  if(c.newPrem===c.oldPrem)return 'Premium unchanged';
  return `(${usd(c.newPrem)} new − ${usd(c.oldPrem)} old annual premium) × ${c.rem} remaining days ÷ 365 = <b>${c.amount>0?'+':'−'}${usd(Math.abs(c.amount))}</b>`;
}
function policyTable(ws,showAgency){
  return tbl(['Policy no.','Insured',showAgency?'Agency':'Insurer','Plan','Valid until','Status'],ws.map(w=>{const ia=w.issuedAt||w.issued+'T10:00';return `<tr class="click ${isNew(ia)?'r-new':''}" data-act="policy" data-id="${w.id}"><td class="b nw">${esc(w.policy)}${newTag(ia)}</td><td>${esc(w.name)}</td><td>${esc(showAgency?P_(w.praId).name:I_(w.insurerId).name)}</td><td class="nw">${plan(w.plan)}</td><td class="nw">${fmt(w.pEnd)}</td><td>${shieldPill(w)}</td></tr>`}),'No policies yet.');
}
function changeTable(cs,review){
  return tbl(['Request','Insured','Type','Requested','Status'],cs.map(c=>{const w=W_(c.wid),at=c.at||c.requested+'T09:00',pe=c.status==='pending';return `<tr class="click ${rowCls(at,SLA.change,pe)}" data-act="chgReview" data-id="${c.id}"><td class="b nw">${c.id}${newTag(at)}</td><td>${esc(w.name)}</td><td>${c.kind==='cancel'?'Cancellation':'Endorsement'}</td><td>${whenCell(at,SLA.change,pe)}</td><td>${review&&pe?pill('Needs your review','amber'):chgPill(c)}</td></tr>`}),'No cancellations or endorsements yet.');
}
function policyModal(){
  const w=W_(MS.id), i=I_(w.insurerId), x=S.tx.find(t=>t.id===w.payTx), chs=S.changes.filter(c=>c.wid===w.id), pend=chs.find(c=>c.status==='pending');
  if(MS.mode==='change')return changeForm(w);
  return `<div class="mhd"><div><h2>${esc(w.policy)}</h2><p class="sm mut">${esc(w.name)} · ${esc(i.name)}</p></div><button class="x" data-act="close">×</button></div>
  <p style="margin-bottom:14px">${shieldPill(w)} ${pend?pill('Change pending: '+pend.id,'amber'):''}</p>
  <div class="facts">${fact('Benefit per unpaid month',mw(w,w.salary*w.plan/100),1)}${fact('Plan',plan(w.plan))}${fact('Annual premium',usd(w.premium))}${fact(w.shield==='cancelled'?'Cancelled':'Valid until',w.shield==='cancelled'?fmt(w.cancelledOn):fmt(w.pEnd))}</div>
  <div class="grid k2"><div><h3 style="margin-bottom:8px">Policy issuance</h3><dl class="dl"><dt>Product</dt><dd>Unpaid Salary Protection</dd><dt>Plan</dt><dd>${plan(w.plan)}</dd><dt>Insured</dt><dd>${esc(w.name)}</dd><dt>Policyholder</dt><dd>${esc(P_(w.praId).name)}</dd><dt>Beneficiary</dt><dd>${esc(w.benef||'—')}</dd><dt>Benefit</dt><dd>Up to ${mw(w,w.salary*w.plan/100)} per unpaid month (${w.plan}% of ${mw(w,w.salary)})</dd><dt>Annual premium</dt><dd>${usd(w.premium)} · ${php(w.premium)}</dd><dt>Issued</dt><dd>${fmt(w.issued)}</dd><dt>Period</dt><dd>${fmt(w.pStart)} – ${fmt(w.pEnd)}</dd>${w.cancelledOn?`<dt>Cancelled</dt><dd>${fmt(w.cancelledOn)}</dd>`:''}</dl></div>
  <div><h3 style="margin-bottom:8px">Premium payment</h3><dl class="dl"><dt>Payment ref.</dt><dd>${x?x.id:'—'}</dd><dt>Paid on</dt><dd>${x?fmt(x.d):'—'}</dd><dt>Method</dt><dd>${x?esc(x.method):'—'}</dd><dt>Amount (batch)</dt><dd>${x?usd(x.amount):'—'}</dd><dt>Insurer confirmation</dt><dd>${x?(x.confirmed?pill('Confirmed '+fmt(x.confOn),'green'):pill('Awaiting insurer','amber')):'—'}</dd><dt>Official receipt</dt><dd>${x?.orNo||'—'}</dd></dl>
  <h3 style="margin:16px 0 8px">Underwriting</h3><dl class="dl"><dt>Employer</dt><dd>${esc(E_(w.employerId).name)}</dd><dt>Country</dt><dd>${esc(E_(w.employerId).country)}</dd><dt>Contract</dt><dd>${fmt(w.start)} – ${fmt(w.end)}</dd><dt>Docs verified</dt><dd>${w.verifiedOn?'By Naya, '+fmt(w.verifiedOn):'—'}</dd></dl></div></div>
  <div class="sec"><h3 style="margin-bottom:8px">Cancellations and endorsements</h3>${chs.length?chs.map(c=>`<div class="idrow"><span><b class="sm">${c.id} · ${chgType(c)}</b><br><span class="sm mut">${c.kind==='cancel'?'':chgVal(c,c.from)+' → '+chgVal(c,c.to)+' · '}${chgFmt(c)}${c.endNo?' · '+c.endNo:''}</span></span>${chgPill(c)}</div>`).join(''):'<p class="sm mut">None.</p>'}</div>
  ${w.history?.length?`<div class="sec"><h3 style="margin-bottom:8px">Earlier policies</h3>${w.history.map(h=>`<p class="sm">${esc(h.policy)} · from ${fmt(h.pStart)}${h.cancelledOn?' · cancelled '+fmt(h.cancelledOn):''}</p>`).join('')}</div>`:''}
  <div class="mft">${S.role==='pra'&&w.shield==='active'&&!pend?`<button class="btn" data-act="polMode" data-k="change">Request endorsement or cancellation</button>`:''}${S.role==='insurer'&&pend?`<button class="btn p" data-act="chgReview" data-id="${pend.id}">Review ${pend.id}</button>`:''}<button class="btn" data-act="close">Close</button></div>`;
}
function changeForm(w){
  const t=MS.cgType||'salary', k=t==='cancel'?chgCalc(w,'cancel',null,null,S.date):null;
  const input=t==='cancel'?`<div class="note a">Cancelling today ends cover for ${esc(w.name)}. Estimated refund: ${usd(w.premium)} × ${k.rem} unused days ÷ 365 = <b>${usd(k.amount)}</b>, returned to the original payment method once the insurer approves.</div>`
   :t==='plan'?`<label class="f">New coverage<select id="cg_val">${[20,50].filter(p=>p!==w.plan).map(p=>`<option value="${p}">${plan(p)}</option>`).join('')}</select></label>`
   :t==='salary'?`<label class="f">New monthly base salary (${curW(w)})<input id="cg_val" type="number" value="${w.salary+1000}"></label><p class="sm mut" style="margin:-6px 0 12px">Upload the contract amendment with this request. Premium changes pro-rata if the salary moves to another price band.</p>`
   :`<label class="f">New ${t==='name'?'worker name (as on passport)':'beneficiary (name and relationship)'}<input id="cg_val" value="${esc(t==='name'?w.name:w.benef)}"></label>`;
  return `<div class="mhd"><div><h2>Change policy ${esc(w.policy)}</h2><p class="sm mut">${esc(w.name)} · goes to ${esc(I_(w.insurerId).name)} for approval</p></div><button class="x" data-act="close">×</button></div>
  <label class="f">What do you need?<select data-act="cgType" id="cg_type"><option value="salary" ${t==='salary'?'selected':''}>Endorsement: update base salary</option><option value="plan" ${t==='plan'?'selected':''}>Endorsement: change coverage plan</option><option value="name" ${t==='name'?'selected':''}>Endorsement: correct worker name</option><option value="benef" ${t==='benef'?'selected':''}>Endorsement: change beneficiary</option><option value="cancel" ${t==='cancel'?'selected':''}>Cancel policy (with refund)</option></select></label>
  ${input}<label class="f">Reason<textarea id="cg_reason" placeholder="${t==='cancel'?'e.g. worker did not deploy, contract terminated':'e.g. contract amendment signed'}"></textarea></label>
  <div class="mft"><button class="btn" data-act="polMode" data-k="">Back</button><button class="btn p" data-act="cgSubmit" ${cf('Send request to the insurer?',(t==='cancel'?'Cancellation of ':'Endorsement on ')+w.policy+' goes to '+I_(w.insurerId).name+' for approval. Any refund or extra premium is settled once approved.','Send request')}>Send request</button></div>`;
}
function chgModal(){
  const c=S.changes.find(x=>x.id===MS.id), w=W_(c.wid), can=c.kind==='cancel', pe=c.status==='pending', ins=S.role==='insurer'&&pe;
  const label=can?'Cancel policy':FIELD[c.field], doc=can?'Cancellation letter.pdf':c.field==='salary'?'Contract amendment.pdf':c.field==='name'?'Passport bio page.jpg':'Request form.pdf';
  const impact=can?`<span class="hl red">Refund ${usd(c.amount)}</span>`:!c.amount?`<span class="hl">No premium change</span>`:c.amount>0?`<span class="hl green">+${usd(c.amount)} extra premium</span>`:`<span class="hl red">Refund ${usd(-c.amount)}</span>`;
  const checks=can?[[`Cancellation letter from <b>${esc(P_(c.praId).name)}</b> is attached`],[`Refund of <span class="hl red">${usd(c.amount)}</span> goes back to the agency’s original payment method`],[`No open Shield case for ${esc(w.name)}`,S.claims.some(x=>x.wid===w.id&&['filed','investigating','verified'].includes(x.status))?'warn':'ok']]
   :c.field==='salary'?[[`Contract amendment is signed by the employer and ${esc(w.name)}`],[`New base salary on the amendment is <span class="hl">${mw(w,c.to)}</span>`],[c.newPrem!==c.oldPrem?`Salary moves to a new price band: premium ${usd(c.oldPrem)} → <b>${usd(c.newPrem)}</b> a year`:'Salary stays in the same price band',c.newPrem!==c.oldPrem?'warn':'ok'],[`Benefit rises to <b>${mw(w,c.to*w.plan/100)}</b> per unpaid month`]]
   :c.field==='plan'?[[`Agency agreed to the new annual premium of <b>${usd(c.newPrem)}</b>`],[`Benefit changes to <b>${mw(w,w.salary*c.to/100)}</b> per unpaid month`]]
   :c.field==='name'?[[`New name <span class="hl">${esc(c.to)}</span> matches the passport bio page`],['Same PhilSys number and passport number as before','ok']]
   :[[`Beneficiary <span class="hl">${esc(c.to)}</span> includes name and relationship`]];
  return `<div class="mhd"><div><p style="margin-bottom:6px"><span class="hl ${can?'red':'blue'}" style="font-size:16px">${label}</span></p><h2>${esc(w.name)} · ${esc(c.policy)}</h2><p class="sm mut">${c.id} · ${esc(P_(c.praId).name)} · requested ${fmtTs(c.at||c.requested+'T09:00')}</p></div><button class="x" data-act="close">×</button></div>
  <div class="keybox ${can?'red':'amber'}"><div class="kl">${can?'What happens':'What’s changing'}</div>
   ${can?`<div class="kv">Cover ends ${fmt(c.eff)}</div><div class="ks">${c.rem} unused days are refunded to the agency</div>`:`<div class="diff"><span class="old">${chgVal(c,c.from)}</span><span class="arr">→</span><span class="new">${chgVal(c,c.to)}</span></div><div class="ks">${esc(FIELD[c.field])}, effective ${fmt(c.eff)}</div>`}</div>
  <div class="facts">${fact('Premium impact',impact,1)}${can?fact('Annual premium',usd(c.oldPrem)):fact('Annual premium',c.newPrem!==c.oldPrem?`<span style="text-decoration:line-through;color:var(--mut);font-weight:600">${usd(c.oldPrem)}</span> ${usd(c.newPrem)}`:usd(c.oldPrem))}${fact('Days left on policy',c.rem)}${fact('Supporting document',esc(doc))}</div>
  <h3 style="margin-bottom:6px">Reason from the agency</h3><div class="quote">“${esc(c.reason)}”</div>
  <h3 style="margin-bottom:8px">${ins?'Check before you approve':'What the insurer checks'}</h3>${chk(checks)}
  <p class="subh">How the premium change is worked out</p><p class="sm">${chgMath(c)}</p>
  <p class="subh">Policy</p><dl class="dl"><dt>Plan</dt><dd>${plan(w.plan)}</dd><dt>Period</dt><dd>${fmt(w.pStart)} – ${fmt(w.pEnd)}</dd><dt>Employer</dt><dd>${esc(E_(w.employerId).name)}</dd></dl>
  ${ins?`<label class="f" style="margin-top:16px">Note if rejecting<input id="cg_note" placeholder="e.g. amendment not signed by employer"></label>
  <div class="mft"><button class="btn d" data-act="chgDecide" data-k="rejected" ${cf('Reject this request?','The agency is told, with your note.','Reject',1)}>Reject</button><button class="btn p" data-act="chgDecide" data-k="approved" ${cf('Approve and issue?',can?'The policy is cancelled and '+usd(c.amount)+' is refunded to the agency.':'The endorsement is issued'+(c.amount?' · '+chgFmt(c).toLowerCase():'')+'.','Approve',can)}>Approve and issue ${can?'cancellation':'endorsement'}</button></div>`
  :`<div class="keybox ${c.status==='approved'?'green':c.status==='rejected'?'red':''}" style="margin:16px 0 0"><div class="kl">Status</div><div class="ks" style="margin-top:2px">${chgPill(c)}${c.endNo?' <span class="hl green">'+c.endNo+'</span>':''}${c.note?' · '+esc(c.note):''}</div></div><div class="mft"><button class="btn" data-act="policy" data-id="${c.wid}">Open policy</button><button class="btn" data-act="close">Close</button></div>`}`;
}
function insPremiums(){
  const xs=S.tx.filter(x=>x.insurerId===S.insurerId&&(x.type==='premium'||(x.type==='adjustment'&&x.amount>0))).sort((a,b)=>(a.confirmed?1:0)-(b.confirmed?1:0)||(a.confirmed?txAt(b).localeCompare(txAt(a)):txAt(a).localeCompare(txAt(b)))), m=ym(S.date);
  const mx=xs.filter(x=>inPer(x.d)), col=mx.reduce((a,x)=>a+x.amount,0), conf=mx.filter(x=>x.confirmed).reduce((a,x)=>a+x.amount,0);
  return head('Premium collections','Agencies pay you directly through Naya checkout. Confirm each payment reached your account to issue the official receipt.',perPicker())+
  `<div class="grid k4"><div class="kpi"><div class="sm mut b">Collected · ${perShort()}</div><div class="v">${usd(col)}</div><div class="s">${php(col)}</div></div><div class="kpi"><div class="sm mut b">Confirmed</div><div class="v">${usd(conf)}</div><div class="s">${mx.filter(x=>x.confirmed).length} of ${mx.length} payments</div></div><div class="kpi"><div class="sm mut b">Awaiting your confirmation</div><div class="v">${usd(col-conf)}</div><div class="s">${xs.filter(x=>!x.confirmed).length} payment(s)</div></div></div>
  <div class="sec">${qtabs('iprem',[['wait','To confirm',xs.filter(x=>!x.confirmed).length],['done','Confirmed',xs.filter(x=>x.confirmed).length]],'wait',lateN(xs.filter(x=>!x.confirmed),txAt,SLA.prem))}${sub('iprem','wait')==='wait'?qhint(SLA.prem):''}${tbl(['Payment ref.','Agency','Covers','Amount (USD)','Received','Status'],xs.filter(x=>sub('iprem','wait')==='wait'?!x.confirmed:x.confirmed).map(x=>`<tr class="click ${rowCls(txAt(x),SLA.prem,!x.confirmed)}" data-act="premView" data-id="${x.id}"><td class="b nw">${x.id}${newTag(txAt(x))}</td><td>${esc(P_(x.praId).name)}</td><td class="sm">${x.type==='premium'?`${x.wids.length} polic${x.wids.length>1?'ies':'y'}`:'Endorsement'}</td><td class="r b nw">${usd(x.amount)}</td><td>${whenCell(txAt(x),SLA.prem,!x.confirmed)}</td><td>${x.confirmed?pill('Confirmed','green'):pill('To confirm','amber')}</td></tr>`),sub('iprem','wait')==='wait'?'No payments waiting for your confirmation.':'No confirmed payments yet.')}</div>`;
}
function premModal(){
  const x=S.tx.find(t=>t.id===MS.id), ch=x.chgId?S.changes.find(c=>c.id===x.chgId):null;
  const items=x.type==='premium'?(x.items||x.wids.map(id=>{const w=W_(id);return {wid:id,policy:w.policy,plan:w.plan,salary:w.salary,premium:w.premium}})):[];
  const sum=r2(items.reduce((a,i)=>a+i.premium,0)), match=x.type!=='premium'||Math.abs(sum-x.amount)<0.01;
  return `<div class="mhd"><div><h2>Premium payment ${x.id}</h2><p class="sm mut">${esc(P_(x.praId).name)}</p></div><button class="x" data-act="close">×</button></div>
  ${x.confirmed?`<div class="keybox green"><div class="kl">Confirmed received</div><div class="kv">${usd(x.amount)} <span style="font-size:16px;font-weight:600">· ${php(x.amount)}</span></div><div class="ks">Official receipt <span class="hl green">${x.orNo}</span> issued ${fmt(x.confOn||x.d)}</div></div>`
  :`<div class="keybox"><div class="kl">Check your account for this payment</div><div class="kv">${usd(x.amount)} <span style="font-size:16px;font-weight:600">· ${php(x.amount)}</span></div><div class="ks">From <b>${esc(P_(x.praId).name)}</b> · reference <span class="hl blue">${x.id}</span> · ${esc(x.method)} · ${fmtTs(txAt(x))}</div></div>`}
  ${x.type==='premium'?`<h3 style="margin-bottom:8px">What this payment covers · ${items.length} polic${items.length>1?'ies':'y'}</h3>
  ${tbl(['Worker','Policy no.','Plan','Base salary','Premium'],items.map(i=>`<tr><td><b>${esc(W_(i.wid).name)}</b></td><td class="nw sm">${esc(i.policy||'—')}</td><td class="nw">${plan(i.plan)}</td><td class="r">${mw(W_(i.wid),i.salary)}</td><td class="r b">${usd(i.premium)}</td></tr>`).concat([`<tr class="tot"><td colspan="4">Total of ${items.length} premium${items.length>1?'s':''}</td><td class="r">${usd(sum)}</td></tr>`]),'','')}
  <p style="margin-top:10px">${match?`<span class="hl green">✓ Breakdown total matches the amount paid</span>`:`<span class="hl red">! Breakdown ${usd(sum)} doesn’t match payment ${usd(x.amount)}</span>`}</p>`
  :`<h3 style="margin-bottom:8px">What this payment covers</h3><div class="facts">${fact('Endorsement',x.chgId)}${fact('Insured',esc(W_(x.wids[0]).name))}${ch?fact('Change',chgVal(ch,ch.from)+' → '+chgVal(ch,ch.to),1):''}${fact('Extra premium (pro-rata)',usd(x.amount),1)}</div>`}
  <div class="mft">${x.confirmed?`<button class="btn" data-act="close">Close</button>`:`<button class="btn" data-act="close">Later</button><button class="btn p" data-act="confirmPay" data-id="${x.id}" ${cf('Confirm payment received?',`Confirm ${usd(x.amount)} from ${P_(x.praId).name} (ref ${x.id}) is in your account. An official receipt will be issued.`,'Confirm and issue receipt')}>I received ${usd(x.amount)} · issue receipt</button>`}</div>`;
}
function insChanges(){
  const ca=c=>c.at||c.requested+'T09:00';const cs=S.changes.filter(c=>c.insurerId===S.insurerId).sort((a,b)=>(a.status==='pending'?0:1)-(b.status==='pending'?0:1)||(a.status==='pending'?ca(a).localeCompare(ca(b)):ca(b).localeCompare(ca(a))));
  const ref=S.tx.filter(x=>x.insurerId===S.insurerId&&(x.type==='refund'||(x.type==='adjustment'&&x.amount<0))), v=sub('ichg','req'), pn=cs.filter(c=>c.status==='pending').length;
  return head('Cancellations and endorsements','Click a request to review it. Approving issues the endorsement or cancellation and settles any refund.')+qtabs('ichg',[['req','Waiting',pn],['done','Decided',cs.length-pn],['ref','Refunds',ref.length]],'req',lateN(cs.filter(c=>c.status==='pending'),ca,SLA.change))+
  (v==='req'?qhint(SLA.change)+changeTable(cs.filter(c=>c.status==='pending'),true):v==='done'?changeTable(cs.filter(c=>c.status!=='pending'),true):tbl(['Reference','Request','Insured','Amount (USD)','Date'],ref.map(x=>`<tr><td class="b">${x.id}</td><td>${x.chgId}</td><td>${esc(W_(x.wids[0]).name)}</td><td class="r b">${usd(Math.abs(x.amount))}</td><td class="nw">${fmt(x.d)}</td></tr>`),'No refunds yet.'));
}
function dailyReport(f,key){
  const xs=S.tx.filter(f), days={};
  for(const x of xs){const r=days[x.d]||(days[x.d]={d:x.d,pol:0,prem:0,conf:0,ref:0,adj:0,claims:0,rec:0,n:0});r.n++;
    if(x.type==='premium'){r.pol+=x.wids.length;r.prem+=x.amount;if(x.confirmed)r.conf+=x.amount}
    if(x.type==='adjustment'){r.adj+=x.amount;if(x.amount>0){r.prem+=x.amount;r.conf+=x.amount;r.adj-=x.amount}}
    if(x.type==='refund')r.ref+=x.amount; if(x.type==='compensation')r.claims+=x.amount; if(x.type==='recovery')r.rec+=x.amount}
  const rows=Object.values(days).filter(r=>inPer(r.d)).sort((a,b)=>b.d.localeCompare(a.d));
  const net=r=>r.prem+r.adj-r.ref-r.claims+r.rec, T={pol:0,prem:0,conf:0,ref:0,adj:0,claims:0,rec:0,n:0}; rows.forEach(r=>{for(const k in T)T[k]+=r[k]});
  const rec=r=>r.prem-r.conf>0.001?pill(usd(r.prem-r.conf)+' unconfirmed','amber'):pill('Matched','green');
  MS[key+'csv']=['Date,New policies,Premiums USD,Confirmed USD,Refunds USD,Endorsement refunds USD,Claims paid USD,Recovered USD,Net USD,Status',...rows.map(r=>[r.d,r.pol,r.prem,r.conf,r.ref,r.adj,r.claims,r.rec,r2(net(r)),r.prem-r.conf>0.001?'Unconfirmed':'Matched'].join(','))].join('\n');
  const day=MS.rday&&rows.find(r=>r.d===MS.rday)?MS.rday:null, items=day?settleData(x=>f(x)&&x.d===day):[];
  return `<div class="qrow"><button class="btn s" data-act="copyCsv" data-k="${key}csv">Copy CSV</button><span class="sm mut">Tap a day to see its transactions.</span></div>
  ${tbl(['Date','New policies','Premiums','Confirmed','Refunds','Claims paid','Recovered','Net (USD)','Reconciliation'],rows.map(r=>`<tr class="click" data-act="rday" data-k="${r.d}" style="${r.d===day?'background:var(--sb)':''}"><td class="nw b">${fmt(r.d)}</td><td>${r.pol}</td><td class="r">${usd(r.prem)}</td><td class="r">${usd(r.conf)}</td><td class="r">${usd(r.ref-r.adj)}</td><td class="r">${usd(r.claims)}</td><td class="r">${usd(r.rec)}</td><td class="r b nw">${net(r)<0?'−':''}${usd(Math.abs(net(r)))}</td><td>${rec(r)}</td></tr>`).concat(rows.length?[`<tr><td class="b">${isYear()?'Year':'Month'} total</td><td class="b">${T.pol}</td><td class="r b">${usd(T.prem)}</td><td class="r b">${usd(T.conf)}</td><td class="r b">${usd(T.ref-T.adj)}</td><td class="r b">${usd(T.claims)}</td><td class="r b">${usd(T.rec)}</td><td class="r b nw">${net(T)<0?'−':''}${usd(Math.abs(net(T)))}</td><td>${rec(T)}</td></tr>`]:[]),'No insurance transactions in this period.')}
  ${day?`<div class="card" style="margin-top:12px"><h3 style="margin-bottom:8px">${fmt(day)} · ${items.length} transaction${items.length>1?'s':''}</h3>${items.map(r=>`<div class="idrow"><span><b class="sm">${r.ref} · ${r.type}</b><br><span class="sm mut">${esc(r.det)}</span></span><span class="b nw">${usd(Math.abs(r.amt))}</span></div>`).join('')}</div>`:''}`;
}
function insReports(){return head('Daily reports','Daily transactions and reconciliation between Naya’s ledger and your confirmations.',perPicker())+dailyReport(x=>x.insurerId===S.insurerId,'rm_i')}
function complianceDl(w){
  return `<dl class="dl"><dt>Date of birth</dt><dd>${fmt(w.dob)}</dd><dt>Nationality</dt><dd>Filipino</dd><dt>PhilSys</dt><dd>${esc(w.psn)}</dd><dt>Passport</dt><dd>${esc(w.passport)} · expires ${fmt(w.ppExp)}</dd><dt>Documents</dt><dd>${w.verifiedOn?'Contract, ID, passport verified by Naya '+fmt(w.verifiedOn):'Waiting for Naya'}</dd><dt>Worker KYC</dt><dd>${w.app?'ID + selfie matched '+fmt(w.app.linked):'Pending — worker not on the app yet'}</dd><dt>Sanctions & PEP check</dt><dd>${w.verifiedOn?'Clear · '+fmt(w.verifiedOn):'Pending'}</dd><dt>Privacy consent</dt><dd>Given ${fmt(w.addedOn)} (Data Privacy Act)</dd></dl>`;
}
function complianceTable(ws,key){
  MS[key]=['Name,Date of birth,PhilSys,Passport,Passport expiry,Position,Employer,Country,Currency,Base salary,Contract start,Contract end,Docs verified,KYC,Screening,Consent,Policy,Policy status',...ws.map(w=>[w.name,w.dob,w.psn,w.passport,w.ppExp,w.position,`"${E_(w.employerId).name}"`,E_(w.employerId).country,curW(w),w.salary,w.start,w.end,w.verifiedOn||'',w.app?w.app.linked:'Pending',w.verifiedOn?'Clear':'Pending',w.addedOn,w.policy||'',w.shield].join(','))].join('\n');
  return `<div class="qrow"><button class="btn s" data-act="copyCsv" data-k="${key}">Copy CSV</button><span class="sm mut">${ws.length} records · personal data shown to authorised users only</span></div>`+
  tbl(['Insured','Documents','KYC','Screening','Policy'],ws.map(w=>`<tr class="click" data-act="compView" data-id="${w.id}"><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position)}</span></td><td>${w.verifiedOn?pill('Verified','green'):pill('Pending','amber')}</td><td>${w.app?pill('Done','green'):pill('Pending')}</td><td>${w.verifiedOn?pill('Clear','green'):pill('Pending')}</td><td>${shieldPill(w)}</td></tr>`),'No records.');
}
function compModal(){const w=W_(MS.id),e=E_(w.employerId);return `<div class="mhd"><div><h2>${esc(w.name)}</h2><p class="sm mut">${esc(w.position)} · ${esc(e.name)}, ${esc(e.country)}</p></div><button class="x" data-act="close">×</button></div>
  <h3 style="margin-bottom:8px">Compliance status</h3>${chk([[`Documents verified by Naya${w.verifiedOn?' · '+fmt(w.verifiedOn):''}`,w.verifiedOn?'ok':'warn'],[`Worker KYC (ID + selfie)${w.app?' · '+fmt(w.app.linked):' · <span class="hl">pending, worker not on the app yet</span>'}`,w.app?'ok':'warn'],[`Sanctions & PEP screening${w.verifiedOn?' · clear':' · pending'}`,w.verifiedOn?'ok':'warn'],[`Privacy consent · ${fmt(w.addedOn)}`,'ok'],[`Passport valid until ${fmt(w.ppExp)}`,w.ppExp>=w.end?'ok':'warn']])}
  <div class="grid k2 sec"><div><h3 style="margin-bottom:8px">Identity</h3>${complianceDl(w)}</div><div><h3 style="margin-bottom:8px">Employment</h3><dl class="dl"><dt>Employer</dt><dd>${esc(e.name)}</dd><dt>Base salary</dt><dd>${mw(w,w.salary)} / month</dd><dt>Contract</dt><dd>${fmt(w.start)} – ${fmt(w.end)}</dd><dt>Agency</dt><dd>${esc(P_(w.praId).name)}</dd><dt>Policy</dt><dd>${w.policy?esc(w.policy):'—'}</dd></dl></div></div>
  <div class="mft">${w.policy?`<button class="btn" data-act="policy" data-id="${w.id}">Open policy</button>`:''}<button class="btn" data-act="close">Close</button></div>`}
function insCompliance(){return head('Compliance register','Customer and policy information for regulatory and underwriting compliance.')+complianceTable(S.workers.filter(w=>w.insurerId===S.insurerId&&w.policy),'ccsv_i')}
function admCompliance(){return head('Compliance register','Every worker on Naya with identity, verification, screening and consent records.')+complianceTable(S.workers,'ccsv_a')}
function admPolicies(){
  const ws=S.workers.filter(w=>w.policy), v=sub('apol','pol'), pc=S.changes.filter(c=>c.status==='pending').length;
  return head('Policies and changes','All Naya Shield policies, cancellations and endorsements.')+
  `<div class="grid k4"><div class="kpi"><div class="sm mut b">Active policies</div><div class="v">${ws.filter(w=>w.shield==='active').length}</div></div><div class="kpi"><div class="sm mut b">Payments awaiting insurer</div><div class="v">${S.tx.filter(x=>x.type==='premium'&&!x.confirmed).length}</div></div><div class="kpi"><div class="sm mut b">Changes waiting</div><div class="v">${pc}</div></div><div class="kpi"><div class="sm mut b">Cancelled</div><div class="v">${ws.filter(w=>w.shield==='cancelled').length}</div></div></div>
  <div class="sec">${seg('apol',[['pol','Policies'],['chg','Cancellations & endorsements',pc]],'pol')}${v==='pol'?policyTable(ws,true):changeTable(S.changes)}</div>`;
}
/* =========================================================
   ACTIONS
   ========================================================= */
const val=id=>document.getElementById(id)?.value??'';
