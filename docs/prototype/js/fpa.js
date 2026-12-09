/* Naya PH prototype — FPA portal. */
function fpaView(){
  const ws=S.workers.filter(w=>FPA_EMP.includes(w.employerId)&&w.docStatus==='approved');
  let v;
  if(tab()==='workers')v=head('Workers','View only. Workers you placed with partner employers.')+tbl(['Worker','Employer','PH agency','Base salary','Naya Shield'],ws.map(w=>`<tr><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(E_(w.employerId).name)}</td><td>${esc(P_(w.praId).name)}</td><td class="r">${mw(w,w.salary)}</td><td>${shieldPill(w)}</td></tr>`));
  else{const cs=S.cycles.filter(c=>ws.find(w=>w.id===c.wid)).sort((a,b)=>b.due.localeCompare(a.due));
    v=head('Salary status','View only. Each payday and whether the base salary was confirmed.')+tbl(['Worker','Employer','Payday','Base','Confirmed','Status'],cs.map(c=>{const w=W_(c.wid);return `<tr><td>${esc(w.name)}</td><td>${esc(E_(w.employerId).name)}</td><td class="nw">${fmt(c.due)}</td><td class="r">${mw(w,c.salary)}</td><td class="r">${mw(w,verified(c))}</td><td>${cyclePill(c)}</td></tr>`}),'No paydays yet.')}
  return portal('fpa','Gulf Talent Partners FZ-LLC','Foreign placement agency',v,'<p class="mut">View-only access</p>');
}

