/* Naya prototype: Worker App IND (Indonesia).
   Same app as Worker App PH, other settings. Screens reuse the PH worker app's components (style.css, ind-app.css).
   Content comes from the Naya Indonesia prototype. Built so far: Home. */
const IND_X={
  learn:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  bank:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>',
  bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
  video:'<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  buoy:'<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>'};
const iSvg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IND_X[k]||IND_ICON[k]}</svg>`;

/* ---------- demo data ---------- */
const IND_EMP={lim:['Lim Family','emp-lim-family.jpg'],wong:['Wong Household','emp-wong-household.jpg'],tan:['Tan Household','emp-tan-household.jpg'],saud:['Al Saud Family','emp-al-saud.jpg'],foxconn:['Foxconn Taiwan','emp-foxconn-logo.png',1],sats:['SATS Ltd','emp-sats-logo.png',1]};
const IND_WORKERS={
  siti:{name:'Siti Nurhaliza',note:'Verified · Ready to find jobs',hello:'Welcome back',score:190,mode:'jobs',my:[0,0,0,0],
    jobs:[['wong','Domestic Helper','SGD 750/mo','Singapore',96],['tan','Infant Care Helper','HKD 4,990/mo','Hong Kong',86],['lim','Elderly Caregiver','SGD 850/mo','Singapore',86]]},
  dewi:{name:'Dewi Lestari',note:'Interview today',hello:'Welcome back',score:190,mode:'jobs',my:[0,1,1,0],
    interview:{emp:'lim',job:'Elderly Caregiver',on:'2026-11-24',at:'3:17 pm WIB'},
    jobs:[['lim','Elderly Caregiver','SGD 850/mo','Singapore',98],['foxconn','Quality Control Inspector','TWD 29,000/mo','Taiwan',86],['sats','Food Preparation Assistant','SGD 1,600/mo','Singapore',86]]},
  bambang:{name:'Bambang Wijaya',note:'Onboarding · Step 5 of 9',hello:'Getting you ready',score:215,mode:'ready'},
  melati:{name:'Melati Sari',note:'Working in Singapore · Shield active',hello:'Working overseas',score:215,mode:'working'}};
const IND_COUNTRIES=[['Singapore',3,'sg'],['Taiwan',2,'tw'],['Saudi Arabia',2,'sa'],['Hong Kong',1,'hk']]; /* pictures: img/ind/city-*.svg, flag-*.svg */
const IND_EMPLOYERS=[['lim',565,1],['foxconn',450,2],['sats',450,1],['wong',445,1],['tan',325,1],['saud',325,2]];
const IND_CERTS=[['Certified Domestic Helper','Awarded for completing all foundational domestic work lessons and passing the Naya practical exam.'],['Workplace English (Singapore)','Awarded after completing Speaking, Reading and Listening lessons and passing the Naya English assessment.'],['Food Hygiene & Safety','Safe food handling, storage temperatures, cross-contamination and personal hygiene for kitchen and F&B roles.']];
/* Saved with the shared demo data, so Reset clears it too */
const indS=()=>S.ind||(S.ind={w:'siti',by:'countries'});

/* ---------- small helpers ---------- */
const iSoon=n=>`data-act="indSoon" data-k="${esc(n)}"`;
const iChev=`<span class="ichev">${iSvg('back')}</span>`;
const iPhoto=k=>`<img class="iph ${IND_EMP[k][2]?'logo':''}" src="img/ind/${IND_EMP[k][1]}" alt="">`;
const iBar=p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p}%"></span></div>`;
const iSec=(t,k,l)=>`<div class="sech"><h3>${t}</h3>${k?`<button class="link sm" ${iSoon(k)}>${l||'See all'}</button>`:''}</div>`;
const iJobs=n=>`${n} ${n===1?'job':'jobs'}`;

/* ---------- Home ---------- */
function indQuick(){return `<div class="qa q4">${[['brief','Jobs',''],['learn','Naya Learn','feat'],['send','Send Money','green'],['bank','Loan','']].map(([i,l,c])=>`<button ${iSoon(l)}><span class="aic ${c}">${iSvg(i)}${i==='learn'?'<span class="free">Free</span>':''}</span>${l}</button>`).join('')}</div>`}
function indLearn(){return `<div class="acard"><div class="ahd"><span class="aic feat">${iSvg('learn')}</span><div style="flex:1"><h3>Naya Learn</h3><span class="sm mut">0 certificates · 0/29 lessons</span></div><button class="igo" ${iSoon('Naya Learn')} aria-label="Open Naya Learn">${iChev}</button></div><div class="row sp sm"><span>Next: Porridge Chef (AI Video Exam)</span><span class="mut">0%</span></div>${iBar(0)}</div>`}
function indInterview(w){const v=w.interview;if(!v||S.date>v.on)return '';const now=S.date===v.on;
  return `<div class="acard"><div class="row sp" style="margin-bottom:12px"><h3>Upcoming interview</h3><span class="pill ${now?'red':'blue'}">${now?'Starts in 10 min':fmt(v.on)}</span></div>
  <div class="ahd">${iPhoto(v.emp)}<div style="flex:1"><h3>${IND_EMP[v.emp][0]}</h3><span class="sm mut">${v.job} · Video interview</span></div></div>
  <p class="note">${fmt(v.on)} · ${v.at}</p><button class="abtn go" ${iSoon('Interview')}>${iSvg('video')}Join now</button></div>`}
function indMyJobs(w){return `${iSec('My Jobs','My Jobs','View all')}<div class="qa q4">${[['bookmark','Saved',''],['file','Applied','green'],['cal','Invited','amber'],['award','Offered','']].map(([i,l,c],k)=>`<button ${iSoon(l+' jobs')}><span class="aic ${c}">${iSvg(i)}${k===2&&w.my[k]?'<i class="dot"></i>':''}</span><span class="cap"><b>${w.my[k]}</b>${l}</span></button>`).join('')}</div>`}
/* Match label: solid green from 90%, light green below */
const iMatch=m=>`<span class="pill green ${m>=90?'top':''}">${m}% match</span>`;
function indJobs(w){return `${iSec('Career Opportunities','Jobs')}<div class="acard boxes">${w.jobs.map(([e,t,p,c,m])=>`<button class="ibox" ${iSoon('Job details')}>${iPhoto(e)}<span class="m"><span class="row">${iMatch(m)}<span class="up">${p}</span></span><b>${t}</b><span class="tx">${IND_EMP[e][0]} · ${c}</span></span>${iChev}</button>`).join('')}</div>`}
function indExplore(){const by=indS().by;
  return `${iSec('Explore by',by==='countries'?'All countries':'All employers')}<div class="lang" role="group" aria-label="Explore by" style="align-self:flex-start;width:max-content">${[['countries','Countries'],['employers','Employers']].map(([k,l])=>`<button class="${by===k?'on':''}" aria-pressed="${by===k}" data-act="indBy" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="pcs">${by==='countries'?IND_COUNTRIES.map(([c,n,k])=>`<button class="pc" ${iSoon('Jobs in '+c)}><img class="pic" src="img/ind/city-${k}.svg" alt=""><img class="flag" src="img/ind/flag-${k}.svg" alt=""><span class="in"><b>${c}</b><span class="tx"><span class="up">${iJobs(n)}</span></span></span></button>`).join(''):IND_EMPLOYERS.slice(0,4).map(([e,s,n])=>`<button class="pc" ${iSoon('Employer profile')}><img class="pic ${IND_EMP[e][2]?'logo':''}" src="img/ind/${IND_EMP[e][1]}" alt=""><span class="in"><b>${IND_EMP[e][0]}</b><span class="tx"><span class="up">${iJobs(n)}</span> · Score ${s}</span></span></button>`).join('')}</div>`}
function indCareer(){return `${iSec('Career Development','Naya Learn')}<div class="acard boxes">${IND_CERTS.map(([t,s])=>`<button class="ibox" ${iSoon('Certificate')}><span class="aic">${iSvg('award')}</span><span class="m"><b>${t}</b><span class="tx cut">${s}</span><span class="up">+30 Job Score</span></span>${iChev}</button>`).join('')}</div>`}
function indReady(){const part=(i,t,s,d,n,x)=>`<div class="acard pad"><div class="ahd"><span class="aic">${iSvg(i)}</span><div style="flex:1"><h3>${t}</h3><span class="sm mut">${s}</span></div></div>${iBar(Math.round(d/n*100))}<div class="row sp sm mut" style="margin-top:8px"><span>${x}</span><b style="color:var(--blue)">${d}/${n} steps done</b></div></div>`;
  return `${iSec('Your Journey to Singapore')}<div class="acard pad"><div class="row sp" style="margin-bottom:12px"><h3>You’re hired!</h3><span class="pill green">Deposit paid</span></div>
  <div class="ahd">${iPhoto('lim')}<div style="flex:1"><h3>Lim Family</h3><span class="sm mut">Driver (Family)<br>Bandung, Indonesia → Singapore</span></div></div>
  <div class="chips"><div class="chip"><span class="k">Steps left</span><b>5</b></div><div class="chip"><span class="k">Steps confirmed</span><b>4/9</b></div></div>${iBar(44)}<p class="sm" style="margin-top:8px">Step 5: <b>Work permit application (IPA)</b></p></div>
  ${iSec('Tracking Process','Deployment tracker','View all')}${part('bldg','Origin · Indonesia','P3MI · BP2MI / KP2MI',4,6,'Starting soon')}${part('globe','Destination · Singapore','EA · Ministry of Manpower',0,3,'Now: <b style="color:var(--ink)">Work permit application (IPA)</b>')}
  <button class="abtn" ${iSoon('Deployment tracker')}>See what’s needed at each step</button>`}
function indWorking(){const row=(i,c,t,s,p)=>`<div class="wrw"><span class="aic ${c}">${iSvg(i)}</span><div class="m"><b>${t}</b><span class="s">${s}</span></div>${p}</div>`;
  return `<div class="whero"><div class="wtop"><small>Earnings</small><p class="big">S$2,400</p><p class="pd">≈ Rp 28.8M</p></div>
  ${row('coins','amber',D(S.date).toLocaleDateString('en-GB',{month:'short',timeZone:'UTC'})+' payout','S$800 · Received S$0','<span class="wchip a">Pending S$800</span>')}${row('bank','','Credit','Rp 0M of 30M','')}${row('shieldok','feat','Naya Shield','Protected','<span class="wchip g">Active</span>')}</div>`}
/* Job Score badge in the header: the ring fills with the score out of 1000 */
const indScore=n=>`<button class="iscore" ${iSoon('Job Score')} aria-label="Job Score ${n} of 1000"><span class="rg"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15" stroke-dasharray="${(n/1000*94.25).toFixed(1)} 94.25"/></svg><i>${iSvg('brief')}</i></span><span class="tx"><small>Job Score</small><b>${n}<em>/1000</em></b></span></button>`;
function indHome(){const w=IND_WORKERS[indS().w],f=w.name.split(' ');
  return `<div class="apphd"><div class="who2"><span class="av">${f[0][0]+f[1][0]}</span><div><small>${w.hello}</small><b>Hi, ${f[0]}</b></div></div><div style="display:flex;gap:8px;align-items:center">${indScore(w.score)}<button class="ibtn" ${iSoon('Notifications')} aria-label="Notifications">${iSvg('bell')}<i class="d"></i></button></div></div>
  ${w.mode==='working'?indWorking()+indLearn():w.mode==='ready'?indQuick()+indReady()+indCareer():indQuick()+indLearn()+indInterview(w)+indMyJobs(w)+indJobs(w)+indExplore()+indCareer()}
  <p class="sm mut idisc">Naya operates as a technology aggregator. All financial and employment services are provided by licensed third-party partners.</p>`}

/* ---------- page: phone and sample workers ---------- */
function workerIndView(){const cur=indS().w;
  return `<div class="wa"><div class="phone"><div class="notch"><span>9:41</span><span>${fmt(S.date)}</span></div><div class="scr ind wind">${indHome()}</div>
  <button class="ichat" ${iSoon('Naya chat')} aria-label="Chat with Naya"><img src="${MARK}" alt=""><i></i></button>
  <nav class="tabs ind">${[['home','Home'],['wallet','Money'],['brief','Jobs'],['buoy','Safety'],['acc','Profile']].map(([i,l],k)=>`<button class="${k?'':'on'}" ${k?iSoon(l):'data-act="indTop"'}><i>${iSvg(i)}</i>${l}</button>`).join('')}</nav></div>
  <div class="helper"><div class="card"><h2>Worker App IND</h2><p class="sm mut" style="margin-top:4px">What an Indonesian worker sees. Home changes with the worker’s stage.</p></div>
  <div class="card"><h3>Sample workers</h3>${Object.entries(IND_WORKERS).map(([k,w])=>`<div class="idrow"><span><b class="sm">${w.name}</b><br><span class="sm mut">${w.note}</span></span>${k===cur?pill('Open now','blue'):`<button class="btn s" data-act="indAs" data-k="${k}">Open</button>`}</div>`).join('')}</div></div></div>`}

/* ---------- guide (same Guide button, IND steps) ---------- */
const IND_GUIDE=[['Worker looks for a job','Siti · Home with matched jobs','siti'],['Worker has an interview','Dewi · Upcoming interview on Home','dewi'],['Worker gets ready to leave','Bambang · Step 5 of 9','bambang'],['Worker is working overseas','Melati · Earnings, credit and Naya Shield','melati']];
function indGuide(){return `<div class="guide" role="complementary"><div class="gh"><div><h2>Demo guide · IND</h2><p class="sm mut">See Home at each stage. More steps come as the screens are moved.</p></div><button class="x" data-act="guide" aria-label="Close guide">×</button></div>
<ol>${IND_GUIDE.map(g=>`<li><div><b>${g[0]}</b><span>${g[1]}</span></div><button class="btn s" data-act="indAs" data-k="${g[2]}">Go</button></li>`).join('')}</ol></div>`}
const indUp=()=>setTimeout(()=>{const x=document.querySelector('.scr');if(x)x.scrollTop=0});
