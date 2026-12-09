/* Naya PH prototype — Remittance partner portal. */
function remitView(){
  const v={dashboard:remDash,transfers:remTransfers,nsettle:()=>partnerComm('rem',S.remitId)}[tab()]();
  const r=R_(S.remitId);
  return portal('remit',r.name,'Remittance partner',v,`<label class="sm mut">Demo: view as<select class="inp" data-act="remPick" style="margin-top:4px">${PROV.map(x=>`<option value="${x.id}" ${x.id===S.remitId?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>`);
}
function remDash(){
  const r=R_(S.remitId), ts=S.transfers.filter(x=>x.prov===r.id&&inPer(x.d)), vol=ts.reduce((a,x)=>a+x.usd,0), fee=ts.reduce((a,x)=>a+(x.fee||0),0), late=ts.filter(x=>x.lateAt).length, emps=new Set(ts.map(x=>x.employerId)).size;
  return head('Dashboard',`Employer salary payments to the Philippines · ${perLbl()}`,perPicker())+`<h2 style="margin-bottom:10px">${perLbl()}</h2><div class="grid k4">
  <div class="kpi"><div class="sm mut b">Volume</div><div class="v">${usd(vol)}</div><div class="s">${php(vol)}</div></div>
  <div class="kpi"><div class="sm mut b">Transfers</div><div class="v">${ts.length}</div><div class="s">from ${emps} employer${emps===1?'':'s'}${late?` · <span class="st-r">${late} late</span>`:''}</div></div>
  <div class="kpi"><div class="sm mut b">Fees earned</div><div class="v">${usd(fee)}</div><div class="s">${usd(r.fee)} per transfer</div></div>
  <div class="kpi"><div class="sm mut b">Naya commission</div><div class="v">${usd(commRows('rem',r.id).filter(x=>inPer(x.m)).reduce((a,x)=>a+x.amt,0))}</div><div class="s">1% of volume · <button class="link" data-act="tab" data-k="nsettle">Statement</button></div></div></div>
  <h2 class="sec" style="margin-bottom:10px">Right now</h2><div class="grid k4"><div class="kpi"><div class="sm mut b">In transit</div><div class="v">${badge('remit','transfers')}</div><div class="s"><button class="link" data-act="tab" data-k="transfers">Open transfers</button></div></div></div>
  <div class="card sec"><h2>Your listing on Naya</h2><p class="sm mut" style="margin:4px 0 10px">What employers see when they choose a provider.</p><dl class="dl"><dt>Fee</dt><dd>${r.fee?usd(r.fee)+' per transfer':'Free'}</dd><dt>Exchange rate</dt><dd>$1 = ₱${r.rate.toFixed(2)}</dd><dt>Processing time</dt><dd>${esc(r.eta)}</dd><dt>Label</dt><dd>${esc(r.tag)}</dd></dl></div>`;
}
function remTransfers(){
  const ta=x=>x.at||x.d+'T10:00', p=x=>x.status==='processing';
  const ts=S.transfers.filter(x=>x.prov===S.remitId).sort((a,b)=>(p(a)?0:1)-(p(b)?0:1)||(p(a)?ta(a).localeCompare(ta(b)):ta(b).localeCompare(ta(a))));
  const sl=x=>x.eta?Math.max(1,(tsD(x.eta)-tsD(ta(x)))/36e5):SLA.credit, v=sub('rtr','transit'), tr=ts.filter(p), all=ts;
  const H=head('Transfers','Click a transfer to see details. Mark it credited when it lands in the worker’s PH account.')+qtabs('rtr',[['transit','In transit',tr.length],['done','Credited',all.length-tr.length]],'transit',tr.filter(x=>x.lateAt).length,'late');
  return H+(v==='transit'?qhint('your promised delivery time'):'')+
  tbl(['Reference','Worker','Amount','Sent','Status'],(v==='transit'?tr:all.filter(x=>!p(x))).map(x=>{const w=W_(x.wid);return `<tr class="click ${rowCls(ta(x),sl(x),p(x))}" data-act="trView" data-id="${x.id}"><td class="b nw">${x.id}${newTag(ta(x))}</td><td>${esc(w.name)}<br><span class="sm mut">${esc(E_(x.employerId).name)}</span></td><td class="r nw b">${mw(w,x.amt)}<br><span class="sm mut">≈ ${usd(x.usd)}</span></td><td>${whenCell(ta(x),sl(x),p(x))}</td><td>${x.status==='credited'?pill('Credited','green'):x.lateAt?pill('Late','red'):pill('In transit','amber')}</td></tr>`}),v==='transit'?'Nothing in transit right now.':'No credited transfers yet.');
}
function trModal(){
  const x=S.transfers.find(t=>t.id===MS.id), w=W_(x.wid), rate=x.rate||R_(x.prov).rate, pesos=pesoAt(w,x.amt,rate), pr=x.status==='processing';
  return `<div class="mhd"><div><p style="margin-bottom:6px">${x.status==='credited'?pill('Credited','green'):x.lateAt?pill('Late','red'):pill('In transit','amber')}</p><h2>Transfer ${x.id}</h2><p class="sm mut">${esc(E_(x.employerId).name)} → ${esc(w.name)}</p></div><button class="x" data-act="close">×</button></div>
  <div class="keybox ${x.lateAt&&pr?'red':pr?'':'green'}"><div class="kl">${pr?'Credit this amount':'Credited'}</div><div class="kv">${pesos}</div><div class="ks">to <span class="hl">${esc(payoutOf(w))}</span> · ${esc(w.name)}</div></div>
  <div class="facts">${fact('Amount sent',mw(w,x.amt))}${fact('Rate',fxLine(w,rate))}${fact(pr?'Promised by':'Credited on',pr?(x.eta?fmtTs(x.eta):'—'):fmt(x.credited),pr)}${fact('Your fee',usd(x.fee||0))}</div>
  ${x.lateAt&&pr?`<div class="note r" style="margin-bottom:12px">Past your promised delivery time. Naya has been notified.</div>`:''}
  <p class="subh">Details</p><dl class="dl"><dt>Provider</dt><dd>${provTag(R_(x.prov))}</dd><dt>Employer paid by</dt><dd>${esc(x.method||'—')}</dd><dt>Sent</dt><dd>${fmtTs(x.at||x.d+'T10:00')}</dd><dt>For payday</dt><dd>${fmt((S.cycles.find(c=>c.id===x.cid)||{}).due)}</dd></dl>
  <div class="mft">${S.role==='remit'&&pr?`<button class="btn" data-act="close">Later</button><button class="btn p" data-act="credit" data-id="${x.id}" ${cf('Mark as credited?',`Confirm ${pesos} has arrived in ${w.name}’s ${payoutOf(w)}.`,'Mark credited')}>Mark ${pesos} credited</button>`:`<button class="btn" data-act="close">Close</button>`}</div>`;
}
/* =========================================================
   EMPLOYER
   ========================================================= */
