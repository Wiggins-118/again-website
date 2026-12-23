const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const circles = [
  {id:'walk',title:'Tuesday Walk & Talk',activity:'Walking',city:'Innsbruck',time:'Weekday evenings',language:'English',level:'Easy pace',places:2,host:'Nora',score:92,desc:'A relaxed loop with no need to keep pace or keep the conversation going.'},
  {id:'language',title:'German Conversation Table',activity:'Language',city:'Innsbruck',time:'Saturday mornings',language:'German',level:'Beginner-friendly',places:3,host:'Felix',score:88,desc:'Ordinary conversation over coffee, with room for pauses and questions.'},
  {id:'chess',title:'Chess & Coffee',activity:'Chess',city:'Innsbruck',time:'Sunday afternoons',language:'English',level:'New players welcome',places:1,host:'Sam',score:84,desc:'Friendly games at a public café. One board, a drink and no rating pressure.'},
  {id:'maker',title:'Small Maker Hour',activity:'Making',city:'Vienna',time:'Weekday evenings',language:'English',level:'Hands-on',places:4,host:'Iris',score:79,desc:'Bring a small personal project or begin a simple four-week idea together.'},
  {id:'cowork',title:'Quiet Co-work',activity:'Coworking',city:'Vienna',time:'Saturday mornings',language:'German',level:'Low-pressure',places:2,host:'Leo',score:76,desc:'One quiet hour beside other people, followed by a short optional check-in.'},
  {id:'sketch',title:'Sketch & Notice',activity:'Making',city:'Graz',time:'Sunday afternoons',language:'German',level:'All levels',places:3,host:'Mia',score:73,desc:'Notice the street around you and make a simple drawing. No skill display.'}
];

const sampleProfile = () => ({name:'Mia',email:'mia@example.invalid',city:'Innsbruck',interest:'Walking',preferredLanguage:'English',availability:'Weekday evenings',adult:true,created:'local'});
function getProfile(){ try{return JSON.parse(localStorage.getItem('again-profile'))}catch{return null} }
function setProfile(p){localStorage.setItem('again-profile',JSON.stringify(p))}
function getRequests(){ try{return JSON.parse(localStorage.getItem('again-requests'))||[]}catch{return []} }
function saveRequests(v){localStorage.setItem('again-requests',JSON.stringify(v))}
function getLocalCircles(){ try{return JSON.parse(localStorage.getItem('again-circles'))||[]}catch{return []} }
function allCircles(){return [...circles,...getLocalCircles()]}
function getAttendance(){ try{return JSON.parse(localStorage.getItem('again-attendance'))||[]}catch{return []} }
function saveAttendance(v){localStorage.setItem('again-attendance',JSON.stringify(v))}

const dict={
 en:{navHow:'How it works',navFind:'Find a circle',navWhy:'Why AGAIN',navSafety:'Safety',signIn:'Start locally',demo:'LOCAL DEMO'},
 de:{navHow:'So funktionierts',navFind:'Kreis finden',navWhy:'Warum AGAIN',navSafety:'Sicherheit',signIn:'Lokal starten',demo:'LOKALE DEMO'}
};
let lang=localStorage.getItem('again-lang')||'en';

function shell(content, app=false){
  if(app) return content;
  return `<div class="topline"></div><header><div class="shell nav">
    <a class="brand" href="#/" aria-label="AGAIN home"><span class="brand-mark"></span>AGAIN</a>
    <nav class="nav-links" id="navLinks"><a href="#how" data-i18n="navHow">How it works</a><a href="#discover" data-i18n="navFind">Find a circle</a><a href="#difference" data-i18n="navWhy">Why AGAIN</a><a href="#safety" data-i18n="navSafety">Safety</a></nav>
    <div class="nav-actions"><button class="language" id="language" aria-label="Change language">${lang.toUpperCase()}</button><button class="btn" id="startBtn" data-i18n="signIn">Start locally</button><button class="menu-toggle" id="menuToggle" aria-label="Open menu">☰</button></div>
  </div></header>${content}`;
}

function publicHome(){
  return shell(`<main>
  <section class="hero"><div class="shell hero-grid"><div>
    <div class="kicker"><i></i> Less scrolling. More seeing each other.</div>
    <h1>Don't just meet people.<br><span class="serif">See them again.</span></h1>
    <p class="hero-copy">AGAIN turns a first hello into a familiar face. Four weeks, four to six people, one simple thing to do together. No swiping. No endless feed. Just a little plan that becomes part of your week.</p>
    <div class="hero-actions"><a class="btn" href="#discover">Find your first circle →</a><a class="text-link" href="#how">See how it works →</a></div>
    <div class="hero-footnote">For adults 18+ · A local product prototype · No real events or accounts</div>
  </div><div class="hero-art" aria-label="Illustration of a recurring small group"><div class="orbit"></div><div class="sun"></div><span class="person a">M</span><span class="person b">J</span><span class="person c">A</span><span class="person d">L</span><div class="plan-card"><div class="plan-head"><span class="plan-label">Your next four weeks</span><span class="live-pill">A small circle</span></div><h3>Tuesday, made regular.</h3><p>Walk & talk · 18:30 · Same people, every week</p><div class="avatars"><span class="avatar">M</span><span class="avatar">J</span><span class="avatar">A</span><span class="avatar">L</span><span class="avatar-count">4 of 5 places</span></div><div class="week"><span class="week-num">Week 01</span><div><strong>The first hello</strong><small>Meet, walk, find your pace.</small></div><span class="week-check">✓</span></div><div class="week"><span class="week-num">Week 02</span><div><strong>A little less awkward</strong><small>Same place. More to talk about.</small></div><span class="week-check">✓</span></div><div class="week next"><span class="week-num">Week 03</span><div><strong>Becoming a regular</strong><small>Your usual people, your usual time.</small></div><span class="week-check">→</span></div><div class="week"><span class="week-num">Week 04</span><div><strong>Keep it going?</strong><small>Decide together. No pressure.</small></div><span class="week-check">·</span></div></div><div class="sticker"><strong>See you next week.</strong><span>That's the whole idea.</span></div></div></div></section>
  <div class="ticker"><div class="shell ticker-grid"><div class="metric"><strong>4 weeks</strong><span>Long enough to become familiar</span></div><div class="metric"><strong>4–6 people</strong><span>Small enough to feel human</span></div><div class="metric"><strong>1 ritual</strong><span>Simple enough to actually happen</span></div></div></div>
  <section class="section problem"><div class="shell"><div class="section-head"><div><div class="eyebrow" style="color:var(--lime)">The gap we're building for</div><h2>Meeting someone is a moment. Knowing them takes a little more.</h2></div><p>Discovery is easy. Turning a first encounter into a repeated, familiar experience is the difficult part.</p></div><div class="problem-grid"><div class="stat-card"><span class="eyebrow">Verified signal</span><div class="big">1 in 6</div><p>people worldwide report loneliness, according to the WHO Commission's 2025 report.</p></div><div class="problem-copy"><h3>The second meeting builds the connection.</h3><p>AGAIN gives a small group one shared reason to show up at the same place and time again. The experience does not claim to solve loneliness or guarantee friendship.</p><p class="source-note">Source: <a href="https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death" target="_blank" rel="noreferrer">WHO, 30 June 2025 ↗</a></p></div></div></div></section>
  <section class="section" id="how"><div class="shell"><div class="section-head"><div><div class="eyebrow" style="color:var(--blue)">The AGAIN loop</div><h2>One small plan.<br>Four chances to make it stick.</h2></div><p>No personality score. Practical fit comes first: time, activity, language and access needs.</p></div><div class="steps"><article class="step"><span class="eyebrow" style="color:var(--blue)">01 / Pick</span><div class="step-icon">✳</div><h3>Choose a ritual</h3><p>A walk, a language table or a quiet hour. Something easy to repeat.</p></article><article class="step"><span class="eyebrow" style="color:var(--blue)">02 / Meet</span><div class="step-icon">◉</div><h3>Join a small circle</h3><p>Four to six people share the same weekly schedule and activity.</p></article><article class="step"><span class="eyebrow" style="color:var(--blue)">03 / Repeat</span><div class="step-icon">↻</div><h3>Make it regular</h3><p>At week four, everyone chooses voluntarily whether to continue.</p></article></div></div></section>
  <section class="section formats" id="discover"><div class="shell"><div class="section-head"><div><div class="eyebrow" style="color:var(--blue)">Find your kind of together</div><h2>It doesn't need to be a big event.</h2></div><a class="btn" href="#/discover">Open circle discovery →</a></div><div class="format-grid">${circles.slice(0,6).map(c=>`<article class="format-card"><span class="match-score">${c.places} places left</span><h3>${c.title}</h3><p>${c.desc}</p><div class="format-bottom"><span>${c.city} · ${c.time}</span><span>↗</span></div></article>`).join('')}</div></div></section>
  <section class="section" id="difference"><div class="shell difference-grid"><div><div class="eyebrow" style="color:var(--blue)">Not another social feed</div><h2>The point isn't to meet more people. It's to make meeting matter.</h2><p>AGAIN is intentionally narrower than a social network. It creates a repeatable routine, then gets out of the way.</p></div><div><div class="principle"><span class="principle-num">01</span><div><h3>Schedule-first</h3><p>Time and activity compatibility come before novelty or an opaque score.</p></div></div><div class="principle"><span class="principle-num">02</span><div><h3>Same people</h3><p>Four-week cohorts create continuity without collecting contacts or feed engagement.</p></div></div><div class="principle"><span class="principle-num">03</span><div><h3>Public and clear</h3><p>Public meeting spaces, transparent hosts and straightforward reporting.</p></div></div><div class="principle"><span class="principle-num">04</span><div><h3>Rules, not AI theatre</h3><p>The matching explanation stays simple and visible.</p></div></div></div></div></section>
  <section class="section" id="safety" style="background:var(--ink);color:white"><div class="shell"><div class="section-head"><div><div class="eyebrow" style="color:var(--lime)">Trust and safety</div><h2>Built for real people in real places.</h2></div><p style="color:rgba(255,255,255,.6)">Public venues, transparent host responsibilities, reporting, blocking and data controls belong in the product from the beginning.</p></div></div></section>
  <section class="final-cta"><div class="shell"><div class="eyebrow" style="color:var(--blue)">Begin with a local sample</div><h2>Make this Tuesday<br><span class="serif">a familiar one.</span></h2><p>No registration, real payment or live booking is connected in this prototype.</p><button class="btn" id="bottomStart">Create a local profile →</button></div></section>
  </main><footer><div class="shell footer-row"><a class="brand" href="#/"><span class="brand-mark"></span>AGAIN</a><span class="footer-copy">© 2026 · Working name · Local MVP</span><div class="footer-links"><a href="STRATEGY.md">Strategy</a><a href="AUDIT.md">Audit</a><a href="#safety">Safety</a></div></div></footer>`);
}

function appShell(active, content){
  return `<div class="app-shell"><div class="app-layout"><aside class="app-sidebar"><div class="app-side-brand brand">AGAIN</div><nav class="app-nav"><button data-route="dashboard" class="${active==='dashboard'?'active':''}">Dashboard</button><button data-route="discover" class="${active==='discover'?'active':''}">Discover</button><button data-route="host" class="${active==='host'?'active':''}">Host</button><button data-route="admin" class="${active==='admin'?'active':''}">Admin</button></nav></aside><main class="app-main">${content}</main></div></div>`;
}

function discoverView(){
  return appShell('discover',`<div class="app-header"><div><div class="eyebrow" style="color:var(--blue)">Local discovery</div><h1>Find a recurring circle</h1><p>Explore sample circles. Joining changes local demo state only.</p></div><a class="btn btn-light" href="#/">← Public site</a></div>
  <div class="discovery-tools"><label class="sr-only" for="filterCity">Filter by city</label><select id="filterCity"><option value="">All cities</option><option>Innsbruck</option><option>Vienna</option><option>Graz</option></select><label class="sr-only" for="filterActivity">Filter by activity</label><select id="filterActivity"><option value="">All activities</option><option>Walking</option><option>Language</option><option>Chess</option><option>Making</option><option>Coworking</option></select><label class="sr-only" for="filterTime">Filter by schedule</label><select id="filterTime"><option value="">Any time</option><option>Weekday evenings</option><option>Saturday mornings</option><option>Sunday afternoons</option></select><label class="sr-only" for="filterLanguage">Filter by language</label><select id="filterLanguage"><option value="">Any language</option><option>English</option><option>German</option></select><button class="btn btn-light btn-small" id="clearFilters">Clear filters</button></div><div class="notice" style="margin-bottom:16px">Match score shows practical overlap only: city 30, schedule 25, activity 25, language 20. A circle with no remaining places cannot be requested. It is not a prediction of friendship.</div><div class="circle-grid" id="circleGrid" aria-live="polite"></div>`);
}

function matchBreakdown(c, p){
  if(!p)return {score:0, explanation:'Create a local profile for a match explanation.'};
  const points=[
    [c.city===p.city,30,'city'],
    [c.time===p.availability||p.availability==='Flexible',25,'schedule'],
    [c.activity.toLowerCase()===p.interest.toLowerCase(),25,'activity'],
    [c.language===p.preferredLanguage,20,'language']
  ];
  const matched=points.filter(([fits])=>fits);
  return {
    score:matched.reduce((total,[,value])=>total+value,0),
    explanation:matched.length?`Overlaps: ${matched.map(([, ,name])=>name).join(', ')}.`:'No city, schedule, activity or language overlap yet.'
  };
}

function dashboardView(){
  const p=getProfile();
  if(!p) setProfile(sampleProfile());
  const profile=getProfile();
  const request=getRequests().find(r=>r.status==='pending'||r.status==='accepted');
  const circle=request?.status==='accepted'?allCircles().find(c=>c.id===request.circleId):null;
  const pendingCircle=request?.status==='pending'?allCircles().find(c=>c.id===request.circleId):null;
  const attending=Boolean(circle&&getAttendance().includes(`${circle.id}-2`));
  const activityCard=circle
    ? `<section class="card"><div class="eyebrow" style="color:var(--blue)">Confirmed circle</div><h3 style="font-size:22px;margin-top:10px">${escapeHtml(circle.title)}</h3><p>${escapeHtml(circle.desc)}</p><div class="progress"><span style="width:50%"></span></div><small class="muted">2 of 4 meetings completed · sample progress</small><div class="members"><span class="member">M</span><span class="member">J</span><span class="member">A</span><span class="member">L</span><span class="member">N</span></div></section><section class="card"><h3>Next meeting</h3><div class="meeting"><div class="date-box">TUE<br>18:30</div><div><strong>Week 2 · ${escapeHtml(circle.activity)}</strong><small>Public meeting point · general location only</small></div><button class="btn btn-small" id="attendBtn" ${attending?'disabled':''}>${attending?'Attendance confirmed':'Confirm attending'}</button></div><div id="attendNotice">${attending?'<div class="notice" style="margin-top:10px">Attendance saved in this browser only.</div>':''}</div></section>`
    : `<section class="card"><div class="eyebrow" style="color:var(--blue)">${pendingCircle?'Request pending':'No confirmed circle'}</div><h3 style="font-size:22px;margin-top:10px">${pendingCircle?escapeHtml(pendingCircle.title):'Choose a circle when you are ready.'}</h3><p>${pendingCircle?'Your local demo request is waiting for host review. It is not a confirmed place.':'Browse the illustrative circle list and submit a local demo request.'}</p><a class="btn btn-small" href="#/discover">Explore circles →</a></section><section class="card"><h3>What happens next?</h3><p>In a real service, a host would review the request and a confirmed circle would show four scheduled meetings. This prototype does not send notifications or reserve a real place.</p></section>`;
  return appShell('dashboard',`<div class="app-header"><div><div class="eyebrow" style="color:var(--blue)">Personal dashboard</div><h1>Good to see you, ${escapeHtml(profile.name)}.</h1><p>Your next regular experience, kept simple.</p></div><span class="status-pill">LOCAL DEMO</span></div>
  <div class="grid-2">${activityCard}</div>
  <div class="grid-2" style="margin-top:16px"><section class="card"><h3>Announcements</h3><p>“Bring a light layer for the walk. We will meet at the main entrance.”</p><small class="muted">Sample host message · 8:40</small></section><section class="card"><h3>Your data controls</h3><p>Export or remove the demo profile and circle requests saved in this browser.</p><button class="btn btn-light btn-small" id="exportBtn">Export local data</button> <button class="btn btn-danger btn-small" id="deleteBtn">Delete local data</button></section></div>
  <div class="notice" style="margin-top:16px">All people, hosts, locations and schedules are fictional sample data. This dashboard cannot replace real authorization, notifications or secure in-person operations.</div>`);
}

function hostView(){
  const requests=getRequests();
  const hostedCircles=getLocalCircles();
  const requestRows=requests.length
    ? requests.map(r=>`<tr data-request-id="${escapeHtml(r.id)}"><td>${escapeHtml(r.name)}</td><td>${new Date(r.requestedAt).toLocaleDateString()}</td><td>${escapeHtml(r.status)}</td><td>${r.status==='pending'?`<button class="btn btn-small host-action" data-action="accepted">Accept</button> <button class="btn btn-light btn-small host-action" data-action="declined">Decline</button>`:'—'}</td></tr>`).join('')
    : '<tr><td colspan="4">No local join requests yet. Submit one from Discover to try this flow.</td></tr>';
  return appShell('host',`<div class="app-header"><div><div class="eyebrow" style="color:var(--blue)">Host workspace</div><h1>Manage a circle</h1><p>Local prototype tools; no real users or authorization.</p></div><button class="btn" id="createCircleBtn">Create circle</button></div>
  <form class="card" id="createCircleForm" style="display:none;margin-bottom:16px"><h3>New circle draft</h3><div class="grid-2"><div class="field"><label for="circleTitle">Circle name</label><input id="circleTitle" maxlength="60" required></div><div class="field"><label for="circleActivity">Activity</label><select id="circleActivity"><option>Walking</option><option>Language</option><option>Chess</option><option>Making</option><option>Coworking</option></select></div><div class="field"><label for="circleCity">City</label><select id="circleCity"><option>Innsbruck</option><option>Vienna</option><option>Graz</option></select></div><div class="field"><label for="circleTime">Weekly time</label><select id="circleTime"><option>Weekday evenings</option><option>Saturday mornings</option><option>Sunday afternoons</option></select></div><div class="field"><label for="circleLanguage">Language</label><select id="circleLanguage"><option>English</option><option>German</option></select></div><div class="field"><label for="circlePlaces">Places available</label><select id="circlePlaces"><option>4</option><option>5</option><option>6</option></select></div></div><button class="btn" type="submit">Save local draft</button></form>
  <div class="grid-3"><div class="card"><span class="eyebrow muted">Local drafts</span><h3 style="font-size:34px;margin:8px 0">${hostedCircles.length}</h3></div><div class="card"><span class="eyebrow muted">Pending requests · local</span><h3 style="font-size:34px;margin:8px 0">${requests.filter(r=>r.status==='pending').length}</h3></div><div class="card"><span class="eyebrow muted">Attendance · sample</span><h3 style="font-size:34px;margin:8px 0">86%</h3></div></div>
  ${hostedCircles.length?`<div class="card" style="margin-top:16px"><h3>Your local drafts</h3>${hostedCircles.map(c=>`<p><strong>${escapeHtml(c.title)}</strong> · ${escapeHtml(c.city)} · ${escapeHtml(c.time)} · ${c.places} places</p>`).join('')}</div>`:''}
  <div class="card" style="margin-top:16px"><h3>Circle join requests · local demo</h3><table class="table"><thead><tr><th>Participant</th><th>Requested</th><th>Status</th><th>Action</th></tr></thead><tbody>${requestRows}</tbody></table></div>
  <div class="notice" style="margin-top:16px">Host tools require server-side role checks in production. Do not expose private participant details until the host is authorized and the data minimization review is complete.</div>`);
}

function adminView(){
  return appShell('admin',`<div class="app-header"><div><div class="eyebrow" style="color:var(--blue)">Administration demo</div><h1>Operations</h1><p>Frontend-only sample. No real users or moderation permissions.</p></div><span class="status-pill">SAMPLE DATA</span></div>
  <div class="grid-3"><div class="card"><span class="eyebrow muted">Active circles</span><h3 style="font-size:34px;margin:8px 0">6</h3></div><div class="card"><span class="eyebrow muted">Reports open</span><h3 style="font-size:34px;margin:8px 0">2</h3></div><div class="card"><span class="eyebrow muted">Week 2 attendance</span><h3 style="font-size:34px;margin:8px 0">78%</h3></div></div>
  <div class="grid-2" style="margin-top:16px"><section class="card"><h3>Open reports · sample only</h3><p>Moderation workflow is not connected in this static prototype. No report can be submitted or reviewed here.</p></section><section class="card"><h3>System status</h3><p>Authentication: not connected</p><p>Database: not connected</p><p>Payments: not enabled</p><p>Email: not enabled</p><div class="notice">Administration must be enforced by the server and database, never by a hidden page or front-end password.</div></section></div>`);
}

function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}

function render(){
  const route=(location.hash.replace(/^#\/?/,'').toLowerCase()||'home');
  let html;
  if(route==='discover')html=discoverView();
  else if(route==='dashboard')html=dashboardView();
  else if(route==='host')html=hostView();
  else if(route==='admin')html=adminView();
  else html=publicHome();
  $('#app').innerHTML=html;
  bindGlobal();
  if(route==='discover')bindDiscovery();
  if(route==='dashboard')bindDashboard();
  if(route==='host')bindHost();
  applyLanguage();
  if(['how','difference','safety'].includes(route)&&!location.hash.startsWith('#/')) {
    setTimeout(()=>document.getElementById(route)?.scrollIntoView({block:'start'}),0);
  } else {
    window.scrollTo({top:0,behavior:'instant'});
  }
}

function bindGlobal(){
  const menu=$('#menuToggle'),nav=$('#navLinks');
  if(menu&&nav)menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'))});
  $('#language')?.addEventListener('click',()=>{lang=lang==='en'?'de':'en';localStorage.setItem('again-lang',lang);applyLanguage();$('#language').textContent=lang.toUpperCase();});
  $$('[data-route]').forEach(b=>b.addEventListener('click',()=>location.hash='/'+b.dataset.route));
  $('#startBtn')?.addEventListener('click',openAuth);
  $('#bottomStart')?.addEventListener('click',openAuth);
}

function applyLanguage(){
  $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(dict[lang]?.[key])el.textContent=dict[lang][key]});
  const langBtn=$('#language');if(langBtn)langBtn.textContent=lang.toUpperCase();
}

function openAuth(){
  $('#authModal').classList.add('open');document.body.classList.add('modal-open');$('#name').focus();
}
function closeAuth(){ $('#authModal').classList.remove('open');document.body.classList.remove('modal-open'); }
$('#closeAuth').addEventListener('click',closeAuth);
$('#authModal').addEventListener('click',e=>{if(e.target.id==='authModal')closeAuth()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAuth()});
$('#authForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!$('#adult').checked)return;
  setProfile({name:$('#name').value.trim(),email:$('#email').value.trim(),city:$('#city').value,interest:$('#interest').value,preferredLanguage:$('#preferredLanguage').value,availability:$('#availability').value,adult:true,created:new Date().toISOString()});
  closeAuth();location.hash='/dashboard';
});

function bindDiscovery(){
  const draw=()=>{
    const city=$('#filterCity').value,activity=$('#filterActivity').value,time=$('#filterTime').value;
    const language=$('#filterLanguage').value;
    const p=getProfile();
    const requests=getRequests();
    const activeRequest=requests.find(r=>r.status==='pending'||r.status==='accepted');
    const list=allCircles().filter(c=>(!city||c.city===city)&&(!activity||c.activity===activity)&&(!time||c.time===time)&&(!language||c.language===language));
    $('#circleGrid').innerHTML=list.length?list.map(c=>{
      const match=matchBreakdown(c,p);
      const request=requests.find(r=>r.circleId===c.id&&r.status!=='declined');
      const reserved=requests.filter(r=>r.circleId===c.id&&r.status!=='declined').length;
      const placesLeft=Math.max(0,c.places-reserved);
      const full=placesLeft<1;
      const activeElsewhere=activeRequest&&activeRequest.circleId!==c.id;
      const label=full?'Full':request?.status==='accepted'?'Accepted':request?'Requested':activeElsewhere?'One active request':'Request to join';
      return `<article class="circle-card"><span class="match-score">${match.score}% practical fit</span><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.desc)}</p><p>${escapeHtml(match.explanation)}</p><p><strong>${escapeHtml(c.language)}</strong> · ${escapeHtml(c.level)}</p><div class="circle-meta"><span>${escapeHtml(c.city)} · ${escapeHtml(c.time)}<br>${full?'No places left':`${placesLeft} places left`}</span><button class="btn btn-small join-btn" data-id="${escapeHtml(c.id)}" ${full||request||activeElsewhere?'disabled':''}>${label}</button></div></article>`;
    }).join(''):`<div class="empty-state">No sample circles match these filters. Try another city or time.</div>`;
    $$('.join-btn').forEach(b=>b.addEventListener('click',()=>{
      const selected=allCircles().find(c=>c.id===b.dataset.id);
      if(!selected||selected.places<1)return;
      const current=getRequests();
      if(current.some(r=>r.status==='pending'||r.status==='accepted'))return;
      if(current.filter(r=>r.circleId===selected.id&&r.status!=='declined').length>=selected.places)return;
      current.push({id:`req-${Date.now()}`,circleId:selected.id,name:getProfile()?.name||'Local demo profile',status:'pending',requestedAt:new Date().toISOString()});
      saveRequests(current);draw();
    }));
  };
  ['filterCity','filterActivity','filterTime','filterLanguage'].forEach(id=>$('#'+id).addEventListener('change',draw));
  $('#clearFilters').addEventListener('click',()=>{$('#filterCity').value='';$('#filterActivity').value='';$('#filterTime').value='';$('#filterLanguage').value='';draw()});
  draw();
}

function bindDashboard(){
  $('#attendBtn')?.addEventListener('click',()=>{
    const current=getRequests().find(r=>r.status==='accepted');
    if(!current)return;
    const attendance=getAttendance(),key=`${current.circleId}-2`;
    if(!attendance.includes(key))attendance.push(key);
    saveAttendance(attendance);render();
  });
  $('#exportBtn')?.addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify({profile:getProfile(),requests:getRequests(),attendance:getAttendance()},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='again-local-data.json';a.click();URL.revokeObjectURL(url);
  });
  $('#deleteBtn')?.addEventListener('click',()=>{
    if(confirm('Delete profile and demo data from this browser?')){['again-profile','again-requests','again-attendance','again-circles'].forEach(key=>localStorage.removeItem(key));location.reload();}
  });
}

function bindHost(){
  $('#createCircleBtn')?.addEventListener('click',()=>{$('#createCircleForm').style.display='block';$('#circleTitle').focus()});
  $('#createCircleForm')?.addEventListener('submit',e=>{
    e.preventDefault();
    const drafts=getLocalCircles();
    drafts.push({id:`local-${Date.now()}`,title:$('#circleTitle').value.trim(),activity:$('#circleActivity').value,city:$('#circleCity').value,time:$('#circleTime').value,language:$('#circleLanguage').value,level:'Host-set',places:Number($('#circlePlaces').value),host:getProfile()?.name||'Local host',desc:'A locally created circle draft. Add accurate venue, accessibility and host details before any real-world use.'});
    localStorage.setItem('again-circles',JSON.stringify(drafts));render();
  });
  $$('.host-action').forEach(b=>b.addEventListener('click',()=>{
    const row=b.closest('tr'),requests=getRequests();
    const request=requests.find(r=>r.id===row.dataset.requestId);
    if(!request||request.status!=='pending')return;
    request.status=b.dataset.action;
    saveRequests(requests);render();
  }));
}

window.addEventListener('hashchange',render);
render();
