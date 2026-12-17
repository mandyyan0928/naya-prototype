/* Naya PH prototype — FPA portal. */
function fpaView(){
  const ws=S.workers.filter(w=>FPA_EMP.includes(w.employerId)&&w.docStatus==='approved');
  let v;
  if(tab()==='workers')v=head('Workers','View only. Workers you placed with partner employers.')+tbl(['Worker','Employer','PH agency','Base salary','Naya Shield'],ws.map(w=>`<tr><td><b>${esc(w.name)}</b><br><span class="sm mut">${esc(w.position)}</span></td><td>${esc(E_(w.employerId).name)}</td><td>${esc(P_(w.praId).name)}</td><td class="r">${mw(w,w.salary)}</td><td>${shieldPill(w)}</td></tr>`));
  else v=vsView();
  return portal('fpa','Gulf Talent Partners FZ-LLC','Foreign placement agency',v,'<p class="mut">View-only access</p>');
}

