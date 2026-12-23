/* ---------- data ---------- */
var TESTS=[
 {t:"FAA Full Mock Test 1",exam:"FAA",type:"Full mock",lang:"English & Urdu",qs:120,marks:120,min:120,neg:"−0.25",price:0,attempts:1240},
 {t:"FAA Full Mock Test 2",exam:"FAA",type:"Full mock",lang:"English & Urdu",qs:120,marks:120,min:120,neg:"−0.25",price:9,attempts:860},
 {t:"Accountancy Sectional · Journal & Ledger",exam:"FAA",type:"Sectional",lang:"English & Urdu",qs:40,marks:40,min:40,neg:"−0.25",price:0,attempts:2105},
 {t:"J&K GK Sectional · History & Polity",exam:"FAA",type:"Sectional",lang:"English & Urdu",qs:50,marks:50,min:45,neg:"−0.25",price:0,attempts:3318},
 {t:"SI (Telecommunication) Mock Test 1",exam:"SI Telecom",type:"Full mock",lang:"English & Urdu",qs:100,marks:200,min:120,neg:"−0.5",price:0,attempts:1490},
 {t:"SI (Telecommunication) Mock Test 2",exam:"SI Telecom",type:"Full mock",lang:"English & Urdu",qs:100,marks:200,min:120,neg:"−0.5",price:9,attempts:640},
 {t:"FAA Previous Year Paper 2024",exam:"FAA",type:"PYQ",lang:"English & Urdu",qs:120,marks:120,min:120,neg:"−0.25",price:0,attempts:4022},
 {t:"JE Civil · Strength of Materials",exam:"JE Civil",type:"Sectional",lang:"English",qs:60,marks:60,min:60,neg:"−0.25",price:9,attempts:415},
 {t:"Jr Assistant · English & Reasoning",exam:"Jr Assistant",type:"Sectional",lang:"English",qs:80,marks:80,min:80,neg:"−0.25",price:0,attempts:977},
 {t:"Computer Fundamentals · Full Sectional",exam:"FAA",type:"Sectional",lang:"English",qs:50,marks:50,min:40,neg:"−0.25",price:9,attempts:733}
];
var SERIES=[
 {id:"faa",board:"JKSSB",exam:"FAA",t:"Finance Accounts Assistant",title:"FAA Complete Mock Series",glyph:"",grad:"#3730A3",contents:"14 full mocks · 16 sectionals · solutions included",lang:"English & Urdu",free:"3 free",price:99,total:30,badge:"Bestseller",
  sub:"30 tests, 14 full mocks + 16 sectionals · detailed solutions · rank & percentile after every test · English & Urdu",
  patternHead:["Subject","Questions","Marks"],
  pattern:[["General Knowledge (J&K focus)",30,30],["Accountancy & Finance",40,40],["General English",20,20],["Computer Fundamentals",15,15],["Reasoning & Maths",15,15],["<b>Total · 120 min · −0.25 per wrong</b>",120,120]],
  inside:[
   {t:"FAA Full Mock Test 1",meta:"Full mock · 120 questions · 120 min",free:true},
   {t:"Accountancy Sectional · Journal & Ledger",meta:"Sectional · 40 questions · 40 min",free:true},
   {t:"J&K GK Sectional · History & Polity",meta:"Sectional · 50 questions · 45 min",free:true},
   {t:"Full Mocks 2-14",meta:"13 full mocks · 120 questions each · rank & percentile",free:false},
   {t:"Sectionals, remaining subjects",meta:"14 sectionals · Accountancy, English, Computer, Reasoning & Maths",free:false}],
  includes:["14 full mocks + 16 sectionals (30 tests)","Detailed solutions for every question","Rank & percentile after every test","English & Urdu"],
  sample:{q:"Who wrote <i>Rajatarangini</i>, the chronicle of Kashmir’s kings?",opts:["Bilhana","Kalhana","Jonaraja","Abhinavagupta"],a:1,why:"Kalhana wrote Rajatarangini in the 12th century, a JKSSB favourite."}},
 {id:"si-telecom",board:"JKSSB",exam:"SI Telecom",t:"SI Telecommunication",title:"SI Telecommunication Mock Series",glyph:"",grad:"#155E75",contents:"15 tests · full mocks + PYQs · OMR pattern",lang:"English & Urdu",free:"3 free",price:99,total:15,badge:"OMR pattern",
  sub:"15 tests, full mocks + PYQs on the OMR pattern · detailed solutions · English & Urdu",
  patternHead:["Paper format","Questions","Marks"],
  pattern:[["Full mock · OMR pattern",100,200],["Duration","120 min","-"],["Negative marking","−0.5 / wrong","-"]],
  inside:[
   {t:"SI (Telecommunication) Mock Test 1",meta:"Full mock · 100 questions · 200 marks · 120 min",free:true},
   {t:"SI Telecommunication · J&K GK Sectional",meta:"Sectional · OMR pattern · solutions included",free:true},
   {t:"SI Telecommunication · PYQ Practice Set",meta:"Previous-year questions · solutions explained",free:true},
   {t:"SI (Telecommunication) Mock Test 2",meta:"Full mock · 100 questions · 200 marks · 120 min",free:false},
   {t:"Full mocks & PYQs, remaining tests",meta:"11 more tests · OMR pattern · rank & percentile",free:false}],
  includes:["15 tests, full mocks + PYQs","OMR pattern with −0.5 negative marking","Detailed solutions for every question","English & Urdu"],
  sample:{q:"Which is the largest freshwater lake in J&K?",opts:["Dal Lake","Wular Lake","Manasbal Lake","Nigeen Lake"],a:1,why:"Wular Lake in Bandipora district is among Asia’s largest freshwater lakes."}},
 {id:"je-civil",board:"JKSSB",exam:"JE Civil",t:"JE Civil",title:"JE Civil Mock Series",glyph:"",grad:"#9A3412",contents:"Full mocks · subject sectionals · PYQs with solutions",lang:"English & Urdu",free:"3 free",price:99,total:0,badge:"",
  sub:"Full mocks, subject sectionals and PYQs with solutions · English & Urdu",
  patternHead:["Test format","Questions","Marks"],
  pattern:[["Subject sectional",60,60],["Duration (sectional)","60 min","-"],["Negative marking","−0.25 / wrong","-"]],
  inside:[
   {t:"JE Civil · Full Mock Test 1",meta:"Full mock · solutions included",free:true},
   {t:"JE Civil · Building Materials Sectional",meta:"Sectional · subject-wise solutions",free:true},
   {t:"JE Civil · Surveying Sectional",meta:"Sectional · subject-wise solutions",free:true},
   {t:"Subject sectionals",meta:"Strength of Materials, Structures, Concrete, Soil, Highway & more",free:false},
   {t:"Full mocks & PYQs",meta:"Full papers + previous-year papers with solutions",free:false}],
  includes:["Full mocks + subject sectionals","PYQs with subject-wise solutions","Rank & percentile after every test","English & Urdu"],
  sample:{q:"For a cantilever beam with a point load at the free end, the bending moment at the free end is…",opts:["Maximum","Zero","Equal to the load × span ÷ 2","Equal to the fixed-end moment"],a:1,why:"Moment is zero at a free end and maximum at the fixed support, a JE Civil staple."}},
 {id:"supervisor",board:"JKSSB",exam:"Supervisor",t:"Supervisor",title:"Supervisor Mock Series",glyph:"",grad:"#065F46",contents:"Full mocks · sectionals · PYQs with solutions",lang:"English & Urdu",free:"3 free",price:99,total:0,badge:"",
  sub:"Full mocks, sectionals and PYQs with solutions · English & Urdu",
  patternHead:[],pattern:[],
  inside:[
   {t:"Supervisor · Full Mock Test 1",meta:"Full mock · solutions included",free:true},
   {t:"Supervisor · J&K GK Sectional",meta:"Sectional · history, geography & polity",free:true},
   {t:"Supervisor · Reasoning Sectional",meta:"Sectional · solutions explained",free:true},
   {t:"Full mocks & sectionals",meta:"Remaining papers · rank & percentile after every test",free:false},
   {t:"PYQ papers with solutions",meta:"Previous-year papers · every answer explained",free:false}],
  includes:["Full mocks + sectionals","PYQs with detailed solutions","Rank & percentile after every test","English & Urdu"],
  sample:{q:"When did Jammu & Kashmir become a Union Territory?",opts:["5 August 2019","31 October 2019","26 January 2020","15 August 2019"],a:1,why:"The J&K Reorganisation Act took effect on 31 October 2019."}}
];
var QUIZ=[
 {tag:"J&K GK · History",q:"Who wrote Rajatarangini, the chronicle of Kashmir’s kings?",opts:["Bilhana","Kalhana","Jonaraja","Abhinavagupta"],a:1,why:"Kalhana wrote Rajatarangini in the 12th century, a JKSSB favourite."},
 {tag:"J&K GK · Polity",q:"When did Jammu & Kashmir become a Union Territory?",opts:["5 August 2019","31 October 2019","26 January 2020","15 August 2019"],a:1,why:"The J&K Reorganisation Act took effect on 31 October 2019."},
 {tag:"J&K GK · History",q:"The Instrument of Accession of J&K to India was signed on…",opts:["15 August 1947","26 October 1947","1 January 1948","26 January 1950"],a:1,why:"Maharaja Hari Singh signed it on 26 October 1947."},
 {tag:"J&K GK · Polity",q:"Who was the first Lieutenant Governor of J&K UT?",opts:["Manoj Sinha","Satya Pal Malik","Girish Chandra Murmu","N. N. Vohra"],a:2,why:"Girish Chandra Murmu took charge on 31 October 2019."},
 {tag:"J&K GK · Geography",q:"Which is the largest freshwater lake in J&K?",opts:["Dal Lake","Wular Lake","Manasbal Lake","Nigeen Lake"],a:1,why:"Wular Lake in Bandipora district is among Asia’s largest freshwater lakes."}
];

/* ---------- helpers ---------- */
function $(id){return document.getElementById(id)}
var toastTimer;
/* One toast for the whole site: small card, status icon, short title and
   an optional quiet sub-line. toast("Saved") still works everywhere;
   toast("JE Civil selected",{sub:"PYQs updated for this exam"}) is the
   exam-selection form. Errors / coming-soon notes get their own icon so
   a check never claims something succeeded when it did not. */
function toast(msg,opts){
  opts=opts||{};
  var text=String(msg==null?"":msg).replace(/^[✓✗]\s*/,"");
  var kind=opts.kind||(/^(Not quite|Enter |That email|Time up)/.test(text)?"error"
    :/(coming soon|Coming soon|Opens with|opens here|downloads here|in production)/.test(text)?"info":"success");
  var icon=kind==="error"
    ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v9"/><circle cx="12" cy="18" r=".5" fill="currentColor"/></svg>'
    :kind==="info"
    ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="6" r=".5" fill="currentColor"/><path d="M12 11v8"/></svg>'
    :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg>';
  var t=$("toast");if(!t)return;
  t.className="toast is-"+kind;
  t.innerHTML='<span class="toast-ic" aria-hidden="true">'+icon+'</span><span class="toast-text"><b>'+esc(text)+'</b>'
    +(opts.sub?'<small>'+esc(opts.sub)+'</small>':"")+'</span>';
  /* restart the slide/fade even when a toast replaces one still showing */
  void t.offsetWidth;
  t.classList.add("show");
  clearTimeout(toastTimer);
  var ms=opts.duration||Math.min(4200,2500+Math.max(0,text.length-42)*28);
  toastTimer=setTimeout(function(){t.classList.remove("show")},ms);
}
/* Exam selection, wherever it happens (hero chips, Exam Selector,
   popular-exam rows): short exam name + what just updated, ~2.5s. */
function examToast(name){
  var hasPyq=typeof PYQ_EXAM!=="undefined"&&!!PYQ_EXAM[name];
  var hasSeries=typeof SERIES!=="undefined"&&typeof SERIES_EXAM!=="undefined"
    &&SERIES.some(function(x){return x.exam===SERIES_EXAM[name]});
  toast(examShort(name)+" selected",{kind:"success",duration:2500,
    sub:hasSeries?(hasPyq?"Series and PYQs updated":"Series updated")
                 :"No test series yet"});
}
function fmt(n){return n.toLocaleString("en-IN")}


/* ===== src/app.js § Theme · Light / Dark / System (only selector: inside the user-icon menu) ===== */
var themePref="system";try{themePref=localStorage.getItem("jkexam-theme-pref")||"system"}catch(e){}
function applyTheme(){
  var dark=themePref==="dark"||(themePref!=="light"&&!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));
  document.documentElement.setAttribute("data-theme-pref",themePref);
  document.documentElement.setAttribute("data-theme",dark?"dark":"light");
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute("content",dark?"#0B1830":"#0B2856");
}
if(window.matchMedia){
  var themeMQ=matchMedia("(prefers-color-scheme: dark)");
  if(themeMQ.addEventListener)themeMQ.addEventListener("change",applyTheme);
  else if(themeMQ.addListener)themeMQ.addListener(applyTheme);
}
applyTheme();

/* ===== src/app.js § Board map · ZIP structure (claude/*.dc.html) =====
   Shells: Main = #webView, Mobile = #mobileView; Nav = .w-nav (web) + .bottomnav (phone).
   Home/HomeExam/HomeMember/HomeMemberExam share HomeView; the MobileHome* boards share
   MobileHomeView. Exam-chosen is a state of those views; Email/Google/Apple login gates member pages; Home/Tests/Study/Courses stay open. */
var BOARD_MAP={
  Main:{shell:"#webView",nav:".w-nav",boards:["HomeView","Guest","ExamSelector","JoinQuiz","Courses","CoursePlayer","Tests","Player","Result","Subject","Topic","Revise","Pass","Profile","Updates"]},
  Mobile:{shell:"#mobileView",nav:".bottomnav",boards:["MobileHomeView","Guest","ExamSelectorPhone","JoinQuizPhone","Courses","CoursePlayer","Tests","Player","Result","Subject","TopicPhone","TopicPhoneDark","Revise","Pass","Profile","Updates"]},
  homeStates:{web:["Home","HomeExam","HomeMember","HomeMemberExam"],mobile:["MobileHome","MobileHomeExam","MobileHomeMember","MobileHomeMemberExam"]}
};

/* ---------- Mobile shell (Mobile.dc.html) + Nav (Nav.dc.html): phone navigation ---------- */
var NAVMAP={home:"home",tests:"tests",series:"tests",testseries:"tests",quiz:"home",pro:"pro",study:"study",syllabus:"study",updates:"updates",account:"account",dashboard:"home",mytests:"tests",result:"tests",player:"tests",subject:"study",topic:"study",reader:"study",flashcards:"study",revise:"study",courses:"study","course-player":"study",profile:"account",examselect:"home",joinquiz:"home",join:"home",about:"home",contact:"home",privacy:"home",terms:"home",refund:"home",developers:"home"};
var currentRoute="home";
var ROUTES=["home","tests","series","testseries","syllabus","series-faa","series-si-telecom","series-je-civil","series-supervisor","quiz","pro","study","updates","dashboard","mytests","result","player","subject","topic","reader","flashcards","revise","courses","course-player","profile","examselect","joinquiz","join","about","contact","privacy","terms","refund","developers"];
function showMobile(screen){
  var el=$("scr-"+screen);if(!el)screen="home";
  Array.prototype.forEach.call(document.querySelectorAll(".screen"),function(x){x.classList.remove("on")});
  $("scr-"+screen).classList.add("on");
  Array.prototype.forEach.call(document.querySelectorAll(".bn"),function(b){
    b.classList.toggle("active",b.getAttribute("data-nav")===NAVMAP[screen]);
  });
}
var GUARDED=["dashboard","mytests","profile"];
function routeTo(screen,replace){
  if(screen==="series")screen="testseries"; /* #/series = the series list */
  if(screen==="account")screen="profile";
  if(screen==="exams"||screen==="all-exams")screen="examselect"; /* #/exams = All Exams */
  if(screen==="quiz")screen="player"; /* every Start/Attempt opens the full test player */
  if(ROUTES.indexOf(screen)===-1)screen="home";
  if(GUARDED.indexOf(screen)>-1&&typeof memberOn!=="undefined"&&!memberOn&&typeof openLogin==="function"){
    currentRoute="home";document.body.classList.add("route-home");document.body.classList.remove("route-player");document.body.classList.remove("route-reader");showMobile("home");if(typeof showWeb==="function")showWeb("home");
    openLogin(screen);return;
  }
  currentRoute=screen;document.body.classList.toggle("route-home",screen==="home");document.body.classList.toggle("route-player",screen==="player");document.body.classList.toggle("route-reader",screen==="reader");document.body.classList.toggle("route-course-player",screen==="course-player");
  if(screen!=="course-player"&&typeof cpPause==="function")cpPause();
  if(screen==="course-player"&&typeof renderCoursePlayer==="function")renderCoursePlayer();
  if(screen!=="player"&&typeof playerCloseSubmit==="function"){playerCloseSubmit("mP",true);playerCloseSubmit("wP",true)}
  if(screen.indexOf("series-")!==0)document.title=screen==="syllabus"?"Syllabus · JKEXAM":screen==="testseries"?"Test Series · JKEXAM":screen==="course-player"?"JKSSB FAA Foundation Course · JKEXAM":screen==="courses"?"Courses · JKEXAM":screen==="examselect"?"All Exams · JKEXAM":"JKEXAM · Free Mocks & PYQs for J&K Exams";
  if(screen==="player"&&typeof ensurePlayerStarted==="function")ensurePlayerStarted();
  var display=screen==="join"?"joinquiz":screen; /* #/join = Join Class (JoinQuiz board) */
  if(screen.indexOf("series-")===0){display="series";if(typeof renderSeriesDetail==="function")renderSeriesDetail(screen.slice(7))}
  if(screen==="testseries"&&typeof renderSeriesList==="function")renderSeriesList();
  if(screen==="syllabus"&&typeof renderSyllabus==="function")renderSyllabus();
  if(screen==="examselect"&&typeof renderExamSelect==="function")renderExamSelect();
  showMobile(display);
  if(typeof showWeb==="function")showWeb(display);
  window.scrollTo(0,0);
  var h="#/"+screen;
  if(location.hash!==h){try{history[replace?"replaceState":"pushState"](null,"",h)}catch(e){location.hash=h}}
}
function go(screen){routeTo(screen)}
window.addEventListener("hashchange",function(){
  var r=location.hash.replace(/^#\/?/,"")||"home";
  if(r!==currentRoute)routeTo(r);
});

/* ---------- test cards ---------- */
function testCard(t,home){
  var price=t.price===0?'<span class="price" style="color:var(--mint-d)">FREE</span>'
    :'<span class="price">₹'+t.price+' <s>₹99</s></span>';
  var btn=t.price===0
    ?'<button class="btn-sm mint" onclick="event.stopPropagation();startPlayer(\''+t.t.replace(/'/g,"")+'\')">Start free</button>'
    :'<button class="btn-sm ghostb" onclick="event.stopPropagation();openCheckout(\''+t.t.replace(/'/g,"")+'\','+t.price+')">Buy ₹'+t.price+'</button><button class="btn-sm purple" onclick="event.stopPropagation();openSeriesForExam(\''+t.exam+'\',\'go\')">View &amp; try free</button>';
  return '<article class="test-card" onclick="'+(t.price===0?"startPlayer('"+t.t.replace(/'/g,"")+"')":"openSeriesForExam('"+t.exam+"','go')")+'"><div class="tc-top"><span class="badge b-exam">'+t.exam+'</span>'
    +(t.price===0?'<span class="badge b-free">Free</span>':"")
    +'<span class="badge b-type">'+t.type+'</span><span class="badge b-neg">'+t.neg+' / wrong</span></div>'
    +'<h4>'+t.t+'</h4><p class="meta">'+t.qs+' questions · '+t.marks+' marks · '+t.min+' min · '+t.lang+(home===true?'':' · '+fmt(t.attempts)+' attempts')+'</p>'
    +'<div class="tc-foot">'+price+'<span class="sp"></span>'+btn+'</div></article>';
}
$("homeFree").innerHTML=TESTS.filter(function(t){return t.price===0}).slice(0,2).map(function(t){return testCard(t,true)}).join("");
$("homeSeries").innerHTML=SERIES.map(function(x){return seriesCard(x,"go")}).join("");

/* ---------- tests filtering, one shared state for the desktop sticky panel,
   the mobile toolbar + filter drawer, so resizing never loses your filters ---------- */
var testFilter={q:"",free:false,exam:"all",type:"all",lang:"all",sort:"pop"};
function testDimMatch(t,group,val){
  if(val==="all")return true;
  if(group==="exam")return t.exam===val;
  if(group==="type")return t.type===val;
  if(group==="lang")return t.lang.indexOf(val)>-1;
  return true;
}
function filteredTests(){
  var q=testFilter.q.trim().toLowerCase();
  var list=TESTS.filter(function(t){
    if(testFilter.free&&t.price!==0)return false;
    if(!testDimMatch(t,"exam",testFilter.exam))return false;
    if(!testDimMatch(t,"type",testFilter.type))return false;
    if(!testDimMatch(t,"lang",testFilter.lang))return false;
    if(q&&(t.t+" "+t.exam+" "+t.type+" "+t.lang).toLowerCase().indexOf(q)===-1)return false;
    return true;
  });
  list.sort(function(a,b){
    if(testFilter.sort==="price")return a.price-b.price||b.attempts-a.attempts;
    if(testFilter.sort==="price-desc")return b.price-a.price||b.attempts-a.attempts;
    if(testFilter.sort==="qs")return b.qs-a.qs||b.attempts-a.attempts;
    if(testFilter.sort==="short")return a.min-b.min||b.attempts-a.attempts;
    return b.attempts-a.attempts;
  });
  return list;
}
function activeFilterParts(){
  var parts=[];
  if(testFilter.q.trim())parts.push("“"+testFilter.q.trim()+"”");
  if(testFilter.free)parts.push("Free only");
  if(testFilter.exam!=="all")parts.push(testFilter.exam);
  if(testFilter.type!=="all")parts.push(testFilter.type==="PYQ"?"PYQs":testFilter.type+"s");
  if(testFilter.lang!=="all")parts.push(testFilter.lang);
  return parts;
}
function syncTestControls(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-test-search]"),function(inp){
    if(inp.value!==testFilter.q)inp.value=testFilter.q;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-free-toggle]"),function(b){
    b.classList.toggle("on",testFilter.free);
    b.setAttribute("aria-pressed",testFilter.free?"true":"false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-test-sort]"),function(sel){
    if(sel.value!==testFilter.sort)sel.value=testFilter.sort;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-fgroup]"),function(chip){
    var on=testFilter[chip.getAttribute("data-fgroup")]===chip.getAttribute("data-fval");
    chip.classList.toggle("sel",on);
    chip.setAttribute("aria-pressed",on?"true":"false");
  });
  var active=activeFilterParts().length;
  Array.prototype.forEach.call(document.querySelectorAll("[data-clear-filters]"),function(b){
    b.disabled=active===0&&testFilter.sort==="pop";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter-badge]"),function(b){
    b.hidden=active===0;b.textContent=active;
  });
}
/* Tests header band, same style as My Tests. Numbers follow the exam
   filter: catalogue totals with no exam picked, the exam's own series
   and PYQ position once one is. */
function testsBandHTML(){
  var exam=testFilter.exam,stats,sub;
  if(exam==="all"){
    sub="Full mocks, sectionals and previous-year papers for JKSSB and JKPSC. Every attempt ends with solutions, rank and weak topics.";
    stats=[["112","tests in all"],["64","free tests"],["33","PYQ papers"],["7 AM","daily quiz"]];
  }else{
    var series=null;
    if(typeof SERIES!=="undefined")SERIES.forEach(function(x){if(x.exam===exam)series=x});
    var hasPyq=["FAA","SI Telecom","JE Civil"].indexOf(exam)>-1;
    sub=series
      ?"Full mocks, sectionals and PYQs for "+exam+", filtered below. Every attempt ends with solutions, rank and weak topics."
      :"Tests for "+exam+", filtered below. No test series yet, free tests and the daily quiz are open to everyone.";
    stats=[series&&series.total?[String(series.total),"series tests"]:series?["3 free","in the series"]:["No","test series yet"],
      ["64","free in all"],
      hasPyq?["33","PYQ papers"]:["No","PYQ papers yet"],
      ["7 AM","daily quiz"]];
  }
  return '<section class="pg-band tests-band"><div class="band-row"><div><h3>Tests</h3><p>'+esc(sub)+'</p></div>'
    +'<div class="band-stats">'+stats.map(function(st){
      return '<span><b>'+esc(st[0])+'</b>'+esc(st[1])+'</span>';
    }).join("")+'</div></div></section>';
}
function renderTestsBand(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-tests-band]"),function(el){
    el.innerHTML=testsBandHTML();
  });
}
function renderAllTests(){
  renderTestsBand();
  var list=filteredTests(),parts=activeFilterParts();
  var countText="Showing "+list.length+" of "+TESTS.length+" tests"+(parts.length?" · "+parts.join(" · "):"");
  if($("resultCount"))$("resultCount").textContent=countText;
  if($("wResultCount"))$("wResultCount").textContent=countText;
  if($("wFilterCount"))$("wFilterCount").textContent=list.length+" of "+TESTS.length+" tests";
  if($("dFilterCount"))$("dFilterCount").textContent=list.length+" of "+TESTS.length+" tests match";
  if($("wFilterSummary"))$("wFilterSummary").textContent=parts.length?parts.join(" · "):"No filters on, full catalogue.";
  if($("dFilterShow"))$("dFilterShow").textContent="Show "+list.length+" test"+(list.length===1?"":"s");
  var empty=function(web){
    var examOnly=testFilter.exam!=="all"&&!testFilter.q.trim()&&testFilter.type==="all"&&!testFilter.free;
    if(examOnly){
      var series=null;
      if(typeof SERIES!=="undefined")SERIES.forEach(function(x){if(x.exam===testFilter.exam)series=x});
      return '<div class="empty"><p style="margin-bottom:12px"><b style="color:var(--navy-text)">No '
        +esc(testFilter.exam)+' tests in the catalogue yet.</b></p>'
        +(series?'<button class="btn-sm purple" onclick="openSeries(\''+series.id+'\',\''+(web?"wGo":"go")+'\')">3 free tests in the '+esc(testFilter.exam)+' series</button> ':"")
        +'<button class="btn-sm ghostb" onclick="clearFilters('+web+')">Show all tests</button></div>';
    }
    return '<div class="empty">No tests match these filters.<br><b>Try a different exam, type or language, or clear everything.</b><br><button class="btn-sm purple" style="margin-top:14px" onclick="clearFilters('+web+')">Clear all filters</button></div>';
  };
  if($("testList"))$("testList").innerHTML=list.length?list.map(testCard).join(""):empty(false);
  if($("wTestList")&&typeof wTestCard==="function")$("wTestList").innerHTML=list.length?list.map(wTestCard).join(""):empty(true);
  syncTestControls();
}
function renderTests(){renderAllTests()}
function wRenderTests(){renderAllTests()}
function setTestFilter(patch){
  for(var k in patch)testFilter[k]=patch[k];
  renderAllTests();
}
function clearFilters(web){
  testFilter={q:"",free:false,exam:"all",type:"all",lang:"all",sort:"pop"};
  renderAllTests();
}
/* chip counts, straight from the catalogue data */
Array.prototype.forEach.call(document.querySelectorAll("[data-fgroup]"),function(chip){
  var group=chip.getAttribute("data-fgroup"),val=chip.getAttribute("data-fval");
  var n=TESTS.filter(function(t){return testDimMatch(t,group,val)}).length;
  var badge=chip.querySelector("[data-fcount]");
  if(badge)badge.textContent=n;
  chip.addEventListener("click",function(){
    var patch={};patch[group]=val;setTestFilter(patch);
  });
});
Array.prototype.forEach.call(document.querySelectorAll("[data-free-toggle]"),function(b){
  b.addEventListener("click",function(){setTestFilter({free:!testFilter.free})});
});
Array.prototype.forEach.call(document.querySelectorAll("[data-test-search]"),function(inp){
  inp.addEventListener("input",function(){setTestFilter({q:inp.value})});
});
Array.prototype.forEach.call(document.querySelectorAll("[data-test-sort]"),function(sel){
  sel.addEventListener("change",function(){setTestFilter({sort:sel.value})});
});
/* mobile filter drawer */
function openFilterDrawer(){
  $("filterOverlay").classList.add("on");
  document.body.style.overflow="hidden";
  var x=$("filterOverlay").querySelector(".filter-sheet-x");
  if(x)setTimeout(function(){x.focus()},60);
}
function closeFilterDrawer(){
  $("filterOverlay").classList.remove("on");
  document.body.style.overflow="";
}
$("filterOverlay").addEventListener("click",function(e){if(e.target===this)closeFilterDrawer()});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&$("filterOverlay").classList.contains("on"))closeFilterDrawer();
});
renderAllTests();

/* ---------- guest taster quiz ---------- */
var qi=0,score=0,answered=false;
function renderQ(){
  answered=false;
  var item=QUIZ[qi];
  $("qCount").textContent="Question "+(qi+1)+" of "+QUIZ.length;
  $("qBar").style.width=(qi/QUIZ.length*100)+"%";
  $("qTag").textContent=item.tag;
  $("qText").textContent=item.q;
  $("qWhy").className="q-why";$("qWhy").textContent="";
  $("qNext").className="btn-sm purple q-next";
  $("qNext").textContent=qi===QUIZ.length-1?"See my result":"Next question";
  $("qOpts").innerHTML=item.opts.map(function(o,i){
    return '<button class="q-opt" data-i="'+i+'">'+String.fromCharCode(65+i)+". "+o+"</button>";
  }).join("");
  Array.prototype.forEach.call($("qOpts").children,function(btn){
    btn.addEventListener("click",function(){answer(parseInt(btn.getAttribute("data-i"),10))});
  });
}
function answer(i){
  if(answered)return;answered=true;
  var item=QUIZ[qi],correct=i===item.a;
  if(correct)score++;
  Array.prototype.forEach.call($("qOpts").children,function(btn,idx){
    btn.disabled=true;
    if(idx===item.a)btn.classList.add("correct");
    else if(idx===i)btn.classList.add("wrong");
  });
  var why=$("qWhy");
  why.className="q-why show "+(correct?"good":"bad");
  why.textContent=(correct?"✓ Correct. ":"✗ Not quite. ")+item.why;
  $("qBar").style.width=((qi+1)/QUIZ.length*100)+"%";
  $("qNext").classList.add("show");
  setTimeout(function(){window.scrollBy({top:180,behavior:"smooth"})},60);
}
$("qNext").addEventListener("click",function(){
  if(qi<QUIZ.length-1){qi++;renderQ()}
  else{
    $("quizPlay").style.display="none";
    $("quizResult").style.display="block";
    window.scrollTo(0,0);
    $("scoreNum").textContent=score+"/"+QUIZ.length;
    $("scoreRing").style.setProperty("--p",score/QUIZ.length*100);
    $("scoreLine").textContent=score>=4?"Strong start, you’re ahead of most first-timers."
      :score>=2?"Good start. Your weak topics below are very fixable."
      :"Every topper started somewhere. Your personalised plan is ready.";
  }
});
function restartQuiz(){
  qi=0;score=0;
  $("quizResult").style.display="none";
  $("quizPlay").style.display="block";
  renderQ();
}
renderQ();

/* ---------- merged home: category tiles ---------- */
function catIcon(paths){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>'}
var CATS=[
 ["Test series","4 series","var(--lilac2)","var(--purple-text)",'<path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/>',"testseries"],
 ["Live tests","Join live","var(--tint-red2)","var(--red)",'<circle cx="12" cy="12" r="2.4"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9"/>',"player"],
 ["Past papers","33 PYQs","var(--tint-blue)","#0284C7",'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>',"tests"],
 ["Video courses","1 course","var(--tint-mint2)","var(--mint-d)",'<rect x="3" y="5" width="18" height="13" rx="3"/><path d="M10.5 9.5 15 12l-4.5 2.5z"/>',"courses"],
 ["Notes & PDFs","458 notes","var(--tint-saffron2)","var(--saffron-d)",'<path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 1 2-2h13"/>',"study"],
 ["Flashcards","96 decks","var(--tint-pink)","#EC4899",'<rect x="4" y="7" width="14" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',"flashcards"],
 ["Daily quiz","10 Qs · 7 AM","var(--tint-saffron2)","var(--saffron-d)",'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>',"player"],
 ["Syllabus","Topic-wise","var(--tint-slate)","var(--muted)",'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',"syllabus"]
];
/* mobile-only short counts so each fits one line in a quarter-width tile;
   web keeps the full CATS counts */
var CAT_SHORT={"Daily quiz":"10 Qs · 7AM","Syllabus":"Topic-wise"};
$("catGrid").innerHTML=CATS.map(function(c){
  return '<button class="cat" data-go-cat="'+c[5]+'" data-cat="'+c[0]+'"><span class="ic" style="background:'+c[2]+';color:'+c[3]+'">'+catIcon(c[4])+'</span><b>'+c[0]+'</b><span>'+(CAT_SHORT[c[0]]||c[1])+'</span></button>';
}).join("");
Array.prototype.forEach.call(document.querySelectorAll("[data-go-cat]"),function(b){
  b.addEventListener("click",function(){
    if(b.getAttribute("data-cat")==="Past papers")setTestFilter({type:"PYQ",q:"",free:false,exam:(typeof chosenExam!=="undefined"&&chosenExam&&typeof PYQ_EXAM!=="undefined"&&PYQ_EXAM[chosenExam])?EXAM_FILTER[chosenExam]:"all"})
    go(b.getAttribute("data-go-cat"));
  });
});
/* hero exam search -> tests catalogue */
$("heroSearch").addEventListener("submit",function(e){
  e.preventDefault();
  var q=$("heroSearchIn").value.trim();
  if(/constable|cce|jkpsc|police/i.test(q)){go("examselect");toast("That exam is Coming soon, no series yet. Tap Notify me and we will WhatsApp you when it opens");return}
  var matchedExam=typeof examFromQuery==="function"?examFromQuery(q):null;
  if(matchedExam&&typeof setChosenExam==="function")setChosenExam(matchedExam);
  setTestFilter({q:matchedExam?"":q.replace(/jkssb|jkpsc|jkp/ig,"").trim()});
  go("tests");
  if(matchedExam)examToast(matchedExam);
  else toast(q?("Showing tests matching “"+q+"”"):"Browse all tests, try the Free only toggle");
});
/* remind-me bells */
Array.prototype.forEach.call(document.querySelectorAll(".bell"),function(b){
  b.addEventListener("click",function(){
    var on=b.classList.toggle("on");
    b.setAttribute("aria-pressed",on?"true":"false");
    b.textContent=on?"✓":"Notify";
    if(on&&typeof memberOn!=="undefined"&&memberOn&&typeof pushUserNotification==="function"){
      var what=(b.getAttribute("aria-label")||"").replace(/^Remind me about /,"")||"your test";
      pushUserNotification({id:"reminder-"+what.toLowerCase().replace(/[^a-z0-9]+/g,"-"),type:"alert",title:"Reminder set: "+what,
        text:"We will ping you here and on WhatsApp before it starts.",route:"updates"});
    }
    toast(on?"Reminder set, we’ll ping you on WhatsApp before it starts":"Reminder removed");
  });
});
/* popular exams */
var EXAM_GO_NAME={"FAA":"JKSSB Finance Accounts Assistant (FAA)","Jr Assistant":"JKSSB Junior Assistant","SI Telecom":"JKSSB SI Telecommunication","JE Civil":"JKSSB JE Civil","Stock Assistant":"JKSSB Stock Assistant","Supervisor":"JKSSB Supervisor"};
Array.prototype.forEach.call(document.querySelectorAll("[data-exam-go]"),function(b){
  b.addEventListener("click",function(){
    if(EXAM_GO_NAME[b.getAttribute("data-exam-go")]&&typeof setChosenExam==="function")setChosenExam(EXAM_GO_NAME[b.getAttribute("data-exam-go")]);
    setTestFilter({exam:b.getAttribute("data-exam-go")});
    go("tests");
    if(EXAM_GO_NAME[b.getAttribute("data-exam-go")])examToast(EXAM_GO_NAME[b.getAttribute("data-exam-go")]);
  });
});
Array.prototype.forEach.call(document.querySelectorAll("[data-soon]"),function(b){
  b.addEventListener("click",function(){
    toast(b.getAttribute("data-soon")+" is coming soon, tap Notify me and we will WhatsApp you when it opens");
  });
});

/* ---------- PRO plan toggle ---------- */
function setPlan(yearly){
  $("planYearly").classList.toggle("sel",yearly);
  $("planMonthly").classList.toggle("sel",!yearly);
  $("proCta").textContent=yearly?"Get PRO: ₹599/year":"Get PRO: ₹99/month";
  $("proNote").textContent=yearly?"That’s ₹50/month, less than one ₹9 test a week."
    :"Monthly is for the final-stretch month; yearly halves the price.";
}
$("planYearly").addEventListener("click",function(){setPlan(true)});
$("planMonthly").addEventListener("click",function(){setPlan(false)});

/* Shell switch is automatic: CSS media queries pick Mobile (<768px) or Main (>=768px); both shells share currentRoute, so resizing keeps the page. */

/* ---------- Main board (web shell) ---------- */
var WNAV={home:"home",tests:"tests",series:"tests",testseries:"tests",study:"study",syllabus:"syllabus",updates:"updates",pro:"pro",account:"account",dashboard:"dashboard",mytests:"mytests",result:"mytests",player:"tests",subject:"study",topic:"study",reader:"study",flashcards:"study",revise:"study",courses:"courses","course-player":"courses",profile:"account",examselect:"home",joinquiz:"dashboard",join:"home",developers:"home"};
/* pages/Main.dc.html (web shell) + Nav.dc.html: web navigation */
function showWeb(screen){
  if($("webQuizModal"))$("webQuizModal").classList.remove("on");
  var el=$("w-"+screen);
  if(!el){ /* quiz has no web board: free taster opens as modal over home */
    Array.prototype.forEach.call(document.querySelectorAll(".w-screen"),function(x){x.classList.remove("on")});
    $("w-home").classList.add("on");
    if(screen==="quiz")showWeb("player");
    return;
  }
  Array.prototype.forEach.call(document.querySelectorAll(".w-screen"),function(x){x.classList.remove("on")});
  el.classList.add("on");
  Array.prototype.forEach.call(document.querySelectorAll("[data-wnav]"),function(b){
    b.classList.toggle("active",b.getAttribute("data-wnav")===WNAV[screen]);
  });
}
function wGo(screen){routeTo(screen)}
function wTestCard(t,home){
  var price=t.price===0?'<span class="price" style="color:var(--mint-d)">FREE</span>'
    :'<span class="price">₹'+t.price+' <s>₹99</s></span>';
  var btn=t.price===0
    ?'<button class="btn-sm mint" onclick="event.stopPropagation();startPlayer(\''+t.t.replace(/'/g,"")+'\')">Start free</button>'
    :'<button class="btn-sm ghostb" onclick="event.stopPropagation();openCheckout(\''+t.t.replace(/'/g,"")+'\','+t.price+')">Buy ₹'+t.price+'</button><button class="btn-sm purple" onclick="event.stopPropagation();openSeriesForExam(\''+t.exam+'\',\'wGo\')">View &amp; try free</button>';
  return '<article class="test-card" onclick="'+(t.price===0?"startPlayer('"+t.t.replace(/'/g,"")+"')":"openSeriesForExam('"+t.exam+"','wGo')")+'"><div class="tc-top"><span class="badge b-exam">'+t.exam+'</span>'
    +(t.price===0?'<span class="badge b-free">Free</span>':"")
    +'<span class="badge b-type">'+t.type+'</span><span class="badge b-neg">'+t.neg+' / wrong</span></div>'
    +'<h4>'+t.t+'</h4><p class="meta">'+t.qs+' questions · '+t.marks+' marks · '+t.min+' min · '+t.lang+(home===true?'':' · '+fmt(t.attempts)+' attempts')+'</p>'
    +'<div class="tc-foot">'+price+'<span class="sp"></span>'+btn+'</div></article>';
}
$("wFree").innerHTML=TESTS.filter(function(t){return t.price===0}).slice(0,4).map(function(t){return wTestCard(t,true)}).join("");
$("wSeries").innerHTML=SERIES.map(function(x){return seriesCard(x,"wGo")}).join("");
var WCATMAP={tests:"tests",quiz:"quiz",study:"study",updates:"updates"};
$("wCatGrid").innerHTML=CATS.map(function(c){
  return '<button class="cat" data-wcat="'+c[5]+'" data-wcatname="'+c[0]+'"><span class="ic" style="background:'+c[2]+';color:'+c[3]+'">'+catIcon(c[4])+'</span><b>'+c[0]+'</b><span>'+c[1]+'</span></button>';
}).join("");
Array.prototype.forEach.call(document.querySelectorAll("[data-wcat]"),function(b){
  b.addEventListener("click",function(){
    var dest=b.getAttribute("data-wcat");
    if(b.getAttribute("data-wcatname")==="Past papers")setTestFilter({type:"PYQ",q:"",free:false,exam:(typeof chosenExam!=="undefined"&&chosenExam&&typeof PYQ_EXAM!=="undefined"&&PYQ_EXAM[chosenExam])?EXAM_FILTER[chosenExam]:"all"})
    wGo(dest);
  });
});
Array.prototype.forEach.call(document.querySelectorAll(".echip[data-exam-name]"),function(c){
  c.addEventListener("click",function(){
    var name=c.getAttribute("data-exam-name");
    if(typeof setChosenExam==="function")setChosenExam(name);
    examToast(name);
  });
});
$("wHeroSearch").addEventListener("submit",function(e){
  e.preventDefault();
  var q=$("wHeroSearchIn").value.trim();
  if(/constable|cce|jkpsc|police/i.test(q)){wGo("examselect");toast("That exam is Coming soon, no series yet. Tap Notify me and we will WhatsApp you when it opens");return}
  var wMatchedExam=typeof examFromQuery==="function"?examFromQuery(q):null;
  if(wMatchedExam&&typeof setChosenExam==="function")setChosenExam(wMatchedExam);
  setTestFilter({q:wMatchedExam?"":q.replace(/jkssb|jkpsc|jkp/ig,"").trim()});
  wGo("tests");
  if(wMatchedExam)examToast(wMatchedExam);
  else toast(q?("Showing tests matching “"+q+"”"):"Browse all tests, try the Free only toggle");
});
Array.prototype.forEach.call(document.querySelectorAll("[data-wexam]"),function(b){
  b.addEventListener("click",function(){
    if(typeof EXAM_GO_NAME!=="undefined"&&EXAM_GO_NAME[b.getAttribute("data-wexam")]&&typeof setChosenExam==="function")setChosenExam(EXAM_GO_NAME[b.getAttribute("data-wexam")]);
    setTestFilter({exam:b.getAttribute("data-wexam")});
    wGo("tests");
    if(typeof EXAM_GO_NAME!=="undefined"&&EXAM_GO_NAME[b.getAttribute("data-wexam")])examToast(EXAM_GO_NAME[b.getAttribute("data-wexam")]);
  });
});
Array.prototype.forEach.call(document.querySelectorAll("[data-wsoon]"),function(b){
  b.addEventListener("click",function(){
    toast(b.getAttribute("data-wsoon")+" is coming soon, tap Notify me and we will WhatsApp you when it opens");
  });
});
/* web tests list renders from the shared filter state above */
renderAllTests();
/* web PRO toggle */
function wSetPlan(yearly){
  $("wPlanYearly").classList.toggle("sel",yearly);
  $("wPlanMonthly").classList.toggle("sel",!yearly);
  $("wProCta").textContent=yearly?"Get PRO: ₹599/year":"Get PRO: ₹99/month";
  $("wProNote").textContent=yearly?"That’s ₹50/month, less than one ₹9 test a week."
    :"Monthly is for the final-stretch month; yearly halves the price.";
}
$("wPlanYearly").addEventListener("click",function(){wSetPlan(true)});
$("wPlanMonthly").addEventListener("click",function(){wSetPlan(false)});

/* ---------- web guest taster modal ---------- */
var wqi=0,wscore=0,wanswered=false;
function openWebQuiz(){startPlayer()} /* legacy name: Start/Attempt now opens the full player */
function closeWebQuiz(){$("webQuizModal").classList.remove("on")}
$("webQuizModal").addEventListener("click",function(e){if(e.target===this)closeWebQuiz()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeWebQuiz()});
function wRenderQ(){
  wanswered=false;
  var item=QUIZ[wqi];
  $("wqCount").textContent="Question "+(wqi+1)+" of "+QUIZ.length;
  $("wqBar").style.width=(wqi/QUIZ.length*100)+"%";
  $("wqTag").textContent=item.tag;
  $("wqText").textContent=item.q;
  $("wqWhy").className="q-why";$("wqWhy").textContent="";
  $("wqNext").className="btn-sm purple q-next";
  $("wqNext").textContent=wqi===QUIZ.length-1?"See my result":"Next question";
  $("wqOpts").innerHTML=item.opts.map(function(o,i){
    return '<button class="q-opt" data-i="'+i+'">'+String.fromCharCode(65+i)+". "+o+"</button>";
  }).join("");
  Array.prototype.forEach.call($("wqOpts").children,function(btn){
    btn.addEventListener("click",function(){wAnswer(parseInt(btn.getAttribute("data-i"),10))});
  });
}
function wAnswer(i){
  if(wanswered)return;wanswered=true;
  var item=QUIZ[wqi],correct=i===item.a;
  if(correct)wscore++;
  Array.prototype.forEach.call($("wqOpts").children,function(btn,idx){
    btn.disabled=true;
    if(idx===item.a)btn.classList.add("correct");
    else if(idx===i)btn.classList.add("wrong");
  });
  var why=$("wqWhy");
  why.className="q-why show "+(correct?"good":"bad");
  why.textContent=(correct?"✓ Correct. ":"✗ Not quite. ")+item.why;
  $("wqBar").style.width=((wqi+1)/QUIZ.length*100)+"%";
  $("wqNext").classList.add("show");
}
$("wqNext").addEventListener("click",function(){
  if(wqi<QUIZ.length-1){wqi++;wRenderQ()}
  else{
    $("wQuizPlay").style.display="none";
    $("wQuizResult").style.display="block";
    $("wScoreNum").textContent=wscore+"/"+QUIZ.length;
    $("wScoreRing").style.setProperty("--p",wscore/QUIZ.length*100);
    $("wScoreLine").textContent=wscore>=4?"Strong start, you’re ahead of most first-timers."
      :wscore>=2?"Good start. Your weak topics are very fixable."
      :"Every topper started somewhere. Your personalised plan is ready.";
  }
});
function restartWebQuiz(){
  wqi=0;wscore=0;
  $("wQuizResult").style.display="none";
  $("wQuizPlay").style.display="block";
  wRenderQ();
}


/* ===== member (after-login) experience, sample learner data, labelled ===== */
var memberOn=false;try{memberOn=localStorage.getItem("jkexam-member")==="1"}catch(e){}
document.body.classList.toggle("member-on",memberOn);
var PROFILE={name:"Aspirant",phone:"+91 98XXX XX210",email:"aspirant@jkexam.in",lang:"English",quizReminder:true,examAlerts:true,liveReminders:false,alerts:{examDates:true,admitCards:true,results:false,jobs:false}};
try{var savedAlerts=JSON.parse(localStorage.getItem("jkexam-alerts")||"null");if(savedAlerts)for(var ak in PROFILE.alerts)if(typeof savedAlerts[ak]==="boolean")PROFILE.alerts[ak]=savedAlerts[ak]}catch(e){}
var chosenExam=null; /* null = plain Guest / Member home; set = Guest+Exam / Member+Exam home */
try{chosenExam=localStorage.getItem("jkexam-chosen-exam")||null}catch(e){}
if(chosenExam&&["JKSSB Finance Accounts Assistant (FAA)","JKSSB Junior Assistant","JKSSB SI Telecommunication","JKSSB JE Civil","JKSSB Stock Assistant","JKSSB Supervisor"].indexOf(chosenExam)===-1)chosenExam=null;
/* PYQ Vault has no filter of its own: with no exam chosen it shows recent
   papers; selecting an exam anywhere loads that exam's papers here.
   These exams have papers in the vault; any other chosen exam shows the
   honest empty state. */
var PYQ_EXAM={"JKSSB Finance Accounts Assistant (FAA)":"FAA","JKSSB SI Telecommunication":"SI Telecom","JKSSB JE Civil":"JE Civil"};
var PYQ_LABEL={"FAA":"FAA","SI Telecom":"SI Telecommunication","JE Civil":"JE Civil"};
function pyqActiveKey(){if(!chosenExam)return "recent";return PYQ_EXAM[chosenExam]||"none"}
function examFromQuery(q){
  q=" "+String(q||"").toLowerCase()+" ";
  if(/\bfaa\b|finance accounts/.test(q))return "JKSSB Finance Accounts Assistant (FAA)";
  if(/telecommunication|\bsi telecom\b/.test(q))return "JKSSB SI Telecommunication";
  if(/\bje civil\b|junior engineer.*civil|civil.*junior engineer/.test(q))return "JKSSB JE Civil";
  if(/junior assistant|\bjr\.? assistant\b/.test(q))return "JKSSB Junior Assistant";
  if(/stock assistant/.test(q))return "JKSSB Stock Assistant";
  if(/\bsupervisor\b/.test(q))return "JKSSB Supervisor";
  return null;
}
var EXAM_FILTER={"JKSSB Finance Accounts Assistant (FAA)":"FAA","JKSSB Junior Assistant":"Jr Assistant","JKSSB SI Telecommunication":"SI Telecom","JKSSB JE Civil":"JE Civil","JKSSB Stock Assistant":"Stock Assistant","JKSSB Supervisor":"Supervisor"};
/* Test series follow the selected exam, same as PYQs. SERIES.exam values
   for the 4 known series, plus the two selectable exams that have no
   series yet (Junior Assistant, Stock Assistant) so they show an honest
   empty state instead of every other exam's series. EXAM_FILTER maps
   Supervisor/Stock Assistant to themselves too: the Tests catalogue has
   no rows for them yet, so Tests/Start free show a clear empty state
   instead of falling back to all exams (FAA first). */
var SERIES_EXAM={"JKSSB Finance Accounts Assistant (FAA)":"FAA","JKSSB Junior Assistant":"Jr Assistant","JKSSB SI Telecommunication":"SI Telecom","JKSSB JE Civil":"JE Civil","JKSSB Stock Assistant":"Stock Assistant","JKSSB Supervisor":"Supervisor"};
function seriesExamKey(){return chosenExam?(SERIES_EXAM[chosenExam]||null):null}
var tsSyncedExam="__resync__"; /* exam the series list filter last followed */
function chipExam(label){
  var map={"JKSSB FAA":"FAA","JKSSB Junior Assistant":"Jr Assistant","JKSSB SI Telecommunication":"SI Telecom","JKSSB JE Civil":"JE Civil","JKSSB Stock Assistant":"Stock Assistant","JKSSB Supervisor":"Supervisor"};
  return map[label.trim()]||"all";
}
function examShort(name){return name?name.replace("JKSSB ","").replace("Finance Accounts Assistant (FAA)","FAA"):""}
function profileInitials(){var p=PROFILE.name.trim().split(/\s+/);return ((p[0]||"S")[0]+(p[1]?p[1][0]:"")).toUpperCase()}
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function setChosenExam(name){
  chosenExam=name||null; /* PYQ Vault loads this exam's papers (syncPyqVaults below) */
  tsSyncedExam="__resync__"; /* series list re-follows this exam, even if All exams was tapped before */
  try{if(chosenExam)localStorage.setItem("jkexam-chosen-exam",chosenExam);else localStorage.removeItem("jkexam-chosen-exam")}catch(e){}
  Array.prototype.forEach.call(document.querySelectorAll(".echip[data-exam-name]"),function(c){
    c.classList.toggle("sel",c.getAttribute("data-exam-name")===chosenExam);
  });
  var key=chosenExam?(EXAM_FILTER[chosenExam]||"all"):"all";
  if(typeof setTestFilter==="function")setTestFilter({exam:key,q:"",type:"all",free:false});
  renderExamBanners();
  if(typeof renderNotifications==="function")renderNotifications();
  if(typeof renderCoursePlayer==="function")renderCoursePlayer();
  if(typeof refreshMember==="function")refreshMember();
  if(typeof syncPyqVaults==="function")syncPyqVaults();
}
/* Top banner has two states. No exam: Find exam (search + popular chips).
   Exam selected: the same hero becomes the selected-exam banner,
   "Preparing for <exam>", tests/PYQs/notes counts and Start free mock
   filling the hero, with NO Change exam / Clear pills in it. The nav
   exam pill (desktop header / mobile top bar) is the way to change, and
   Clear selection inside that sheet clears it, bringing Find exam back.
   Guest/member wording differs. */
function clearChosenExam(){
  setChosenExam(null);
  toast("Exam cleared",{sub:"Showing all J&K exams",kind:"info",duration:2500});
}
function renderExamBanners(){
  var selected=!!chosenExam;
  Array.prototype.forEach.call(document.querySelectorAll("[data-hero-find],[data-hero-proof]"),function(el){
    el.hidden=selected;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-hero-selected]"),function(box){
    if(!selected){box.hidden=true;box.innerHTML="";return}
    var web=!!box.closest("#w-home"),N=web?"wGo":"go";
    var key=EXAM_FILTER[chosenExam]||"all";
    var series=null;
    if(typeof SERIES!=="undefined")SERIES.forEach(function(x){if(x.exam===seriesExamKey())series=x});
    var testsTile=series&&series.total>0
      ?{b:String(series.total),span:"tests in series \u00b7 3 free"}
      :series
      ?{b:"3 free",span:"tests in series"}
      :{b:"No",span:"test series yet"};
    var pyqQuery=key==="FAA"?"FAA":key==="SI Telecom"?"SI":key==="JE Civil"?"JE":"";
    var freeTitle="";
    if(typeof TESTS!=="undefined")TESTS.forEach(function(t){if(!freeTitle&&t.exam===key&&t.price===0)freeTitle=t.t});
    if(!freeTitle&&series)series.inside.forEach(function(t){if(!freeTitle&&t.free)freeTitle=t.t});
    var mockNote=freeTitle?esc(freeTitle)+(memberOn?" \u00b7 saved to your dashboard":" \u00b7 no signup")
      :"No test series for "+esc(examShort(chosenExam))+" yet";
    box.hidden=false;
    box.innerHTML='<div class="sel-hero-top">'
      +'<p class="hi sel-eyebrow">\u{1F3AF} Your exam</p>'
      +'<h3>Preparing for <em>'+esc(examShort(chosenExam))+'</em></h3>'
      +'<p class="sub sel-sub">'+esc(chosenExam)
      +(memberOn?" · dashboard and PYQs set to it":" · log in to save progress")
      +'</p></div>'
      +'<div class="sel-stats">'
      +'<button class="sel-stat" onclick="'+N+'(\'tests\')" aria-label="View '+esc(examShort(chosenExam))+' tests"><b>'+testsTile.b+'</b><span>'+testsTile.span+'</span></button>'
      +(PYQ_EXAM[chosenExam]
        ?'<button class="sel-stat" onclick="openPyq(\''+N+'\',\''+pyqQuery+'\')" aria-label="View previous-year papers"><b>33</b><span>PYQs \u00b7 yours loaded below</span></button>'
        :'<button class="sel-stat" onclick="toast(\'No PYQ papers for '+esc(examShort(chosenExam))+' yet\')" aria-label="No previous-year papers yet"><b>No</b><span>PYQ papers yet</span></button>')
      +'<button class="sel-stat" onclick="'+N+'(\'study\')" aria-label="Browse study notes"><b>458</b><span>study notes</span></button>'
      +'</div>'
      +(!freeTitle
        ?(web?'<div class="cta-row"><button class="w-cta" onclick="openFreeTests(true)">Browse free tests</button><span class="w-cta-note">'+mockNote+'</span></div>'
             :'<button class="cta-big" onclick="openFreeTests(false)">Browse free tests</button><p class="cta-sub">'+mockNote+'</p>')
        :web
        ?'<div class="cta-row"><button class="w-cta" onclick="startPlayer(\''+esc(freeTitle.replace(/'/g,""))+'\')">Start free mock</button><span class="w-cta-note">'+mockNote+'</span></div>'
        :'<button class="cta-big" onclick="startPlayer(\''+esc(freeTitle.replace(/'/g,""))+'\')">Start free mock</button><p class="cta-sub">'+mockNote+'</p>')
      +'<p class="sel-alt">'+(memberOn
        ?'<button onclick="'+N+'(\'dashboard\')">Open my dashboard</button>'
        :'<button onclick="openLogin(\'dashboard\')">Log in to save progress</button>')
      +'</p>';
  });
}
/* 4 user states: guest/member x exam/no-exam. Exam persists on this device
   across login/logout; login keeps the chosen exam, logout keeps it as guest. */
function renderHomePersonal(){
  var key=chosenExam?(EXAM_FILTER[chosenExam]||"all"):"all";
  if(typeof SERIES!=="undefined"){
    /* Exam selected: home shows that exam's series only, under its own
       heading. No exam: all 4 popular series. An exam with no series
       yet gets an honest empty state, never another exam's series. */
    var sKey=seriesExamKey();
    var mine=chosenExam?SERIES.filter(function(x){return x.exam===sKey}):SERIES;
    Array.prototype.forEach.call(document.querySelectorAll("[data-home-series-title]"),function(el){
      el.textContent=chosenExam?examShort(chosenExam)+" test series":"Popular test series";
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-home-series-sub]"),function(el){
      el.textContent=!chosenExam?"Full mocks, sectionals and PYQs, 3 free tests inside every series."
        :mine.length?"The series for your selected exam. 3 free tests inside, start without signup."
        :"";
    });
    var homeSeriesHTML=function(N){
      if(mine.length)return mine.map(function(x){return seriesCard(x,N)}).join("");
      return '<div class="empty"><p style="margin-bottom:12px"><b style="color:var(--navy-text)">No test series for '
        +esc(examShort(chosenExam))+' yet.</b></p>'
        +'<button class="btn-sm purple" onclick="seriesExamFilter(\'all\');'+N+'(\'testseries\')">Browse all 4 series</button></div>';
    };
    if($("homeSeries"))$("homeSeries").innerHTML=homeSeriesHTML("go");
    if($("wSeries")){
      $("wSeries").innerHTML=homeSeriesHTML("wGo");
      $("wSeries").classList.toggle("one",!!chosenExam&&mine.length===1);
    }
  }
  if(typeof TESTS!=="undefined"&&typeof testCard==="function"){
    /* Start free follows the selected exam exactly: never fill the row
       with another exam's free tests. No free test in the catalogue for
       the selected exam means one clear line plus the way to its series
       free tests (or, with no series, to all free tests). */
    var free=TESTS.filter(function(t){return t.price===0&&(!chosenExam||t.exam===key)});
    Array.prototype.forEach.call(document.querySelectorAll("[data-home-free-title]"),function(el){
      el.textContent=chosenExam?"Start free \u00b7 "+examShort(chosenExam):"Start free";
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-home-free-sub]"),function(el){
      el.textContent=chosenExam?"Only "+examShort(chosenExam)+" free tests here.":"Start instantly, timer, palette, result and analysis.";
    });
    var freeEmpty=function(N){
      var series=null;
      if(typeof SERIES!=="undefined")SERIES.forEach(function(x){if(x.exam===seriesExamKey())series=x});
      return '<div class="empty"><p style="margin-bottom:12px"><b style="color:var(--navy-text)">No free '
        +esc(examShort(chosenExam))+' tests in the catalogue yet.</b></p>'
        +(series
          ?'<button class="btn-sm purple" onclick="openSeries(\''+series.id+'\',\''+N+'\')">3 free tests in the '+esc(examShort(chosenExam))+' series</button>'
          :'<button class="btn-sm purple" onclick="openFreeTests('+(N==="wGo")+')">Browse all free tests</button>')
        +'</div>';
    };
    if($("homeFree"))$("homeFree").innerHTML=free.length?free.slice(0,2).map(function(t){return testCard(t,true)}).join(""):freeEmpty("go");
    if(typeof wTestCard==="function"&&$("wFree"))$("wFree").innerHTML=free.length?free.slice(0,4).map(function(t){return wTestCard(t,true)}).join(""):freeEmpty("wGo");
  }
  /* Series list follows the selected exam whenever the exam changes.
     A manual All exams / chip tap after that is respected until the
     exam changes again (setChosenExam forces a re-sync). */
  if(typeof tsFilter!=="undefined"&&typeof renderSeriesList==="function"&&tsSyncedExam!==chosenExam){
    tsFilter.exam=chosenExam?(seriesExamKey()||"all"):"all";
    tsFilter.q="";
    tsSyncedExam=chosenExam;
    renderSeriesList();
  }
}
function renderHomeMastery(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-home-mastery]"),function(card){
    var N=card.closest("#w-home")?"wGo":"go";
    if(!memberOn&&!chosenExam){
      card.innerHTML='<span class="mastery-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg></span><h4>See how much syllabus you have covered</h4><p>Log in to see subject-wise mastery, weak topics and your streak, updated after every test you attempt.</p><button class="btn-sm purple" onclick="openLogin(\'dashboard\')">Log in</button>';
    }else if(!memberOn&&chosenExam){
      card.innerHTML='<span class="mastery-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg></span><h4>Save your '+esc(examShort(chosenExam))+' progress</h4><p>You are preparing for '+esc(chosenExam)+' as a guest. Log in to save your progress, weak topics and streak, your exam carries over.</p><button class="btn-sm purple" onclick="openLogin(\'dashboard\')">Log in to save progress</button>';
    }else if(memberOn&&!chosenExam){
      card.innerHTML='<span class="mastery-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg></span><h4>Select your exam first</h4><p>Choose your exam and your mastery, countdown and study plan will personalise around it. No mastery is shown until you select one.</p><button class="btn-sm purple" onclick="openExamSheet()">Select your exam</button>';
    }else{
      card.innerHTML='<span class="mastery-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg></span><h4>Your syllabus mastery · '+esc(examShort(chosenExam))+'</h4>'
      +'<button class="m-row-btn" onclick="openSubject(\''+N+'\',0)"><span class="m-lab"><span>General Knowledge · J&amp;K</span><span>72% <span class="go-arr">›</span></span></span><span class="m-bar" style="display:block"><span class="m-fill" style="display:block;width:72%"></span></span></button>'
      +(examShort(chosenExam)==="FAA"
        ?'<button class="m-row-btn" onclick="openSubject(\''+N+'\',1)"><span class="m-lab"><span>Accountancy</span><span>45% <span class="go-arr">›</span></span></span><span class="m-bar" style="display:block"><span class="m-fill" style="display:block;width:45%"></span></span></button>'
         +'<button class="m-row-btn" onclick="openSubject(\''+N+'\',3)"><span class="m-lab"><span>Computer Fundamentals</span><span>28% <span class="go-arr">›</span></span></span><span class="m-bar" style="display:block"><span class="m-fill" style="display:block;width:28%"></span></span></button>'
        :'<button class="m-row-btn" onclick="openSubject(\''+N+'\',2)"><span class="m-lab"><span>General English</span><span>63% <span class="go-arr">›</span></span></span><span class="m-bar" style="display:block"><span class="m-fill" style="display:block;width:63%"></span></span></button>'
         +'<button class="m-row-btn" onclick="openSubject(\''+N+'\',4)"><span class="m-lab"><span>Reasoning &amp; Maths</span><span>57% <span class="go-arr">›</span></span></span><span class="m-bar" style="display:block"><span class="m-fill" style="display:block;width:57%"></span></span></button>')
      +'<p style="margin-top:10px">Mastery for '+esc(examShort(chosenExam))+'. Tap a subject to open its topics.</p>';
    }
  });
}
function syncUserState(){
  document.body.setAttribute("data-user-state",(memberOn?"member":"guest")+"-"+(chosenExam?"exam":"no-exam"));
  Array.prototype.forEach.call(document.querySelectorAll("[data-exam-pill]"),function(b){
    /* no emoji on the exam pill (mobile or desktop), keeps the top
       bars short: logo + exam + Join class + theme fit a 390px bar */
    b.textContent=chosenExam?examShort(chosenExam)+" \u25BE":"Select exam \u25BE";
    b.title=chosenExam?chosenExam:"Select your exam";
    b.setAttribute("aria-label",chosenExam?"Current exam "+chosenExam+". Change exam":"Select your exam");
  });
  renderHomeMastery();renderHomePersonal();
}
function refreshMember(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-profile-name]"),function(el){el.textContent=PROFILE.name});
  Array.prototype.forEach.call(document.querySelectorAll("[data-avatar-initials]"),function(el){el.textContent=profileInitials()});
  if($("mDash"))$("mDash").innerHTML=dashHTML("go",false);
  if($("wDash"))$("wDash").innerHTML=dashHTML("wGo",true);
  if($("mProfile"))$("mProfile").innerHTML=profileHTML("go",false);
  if($("wProfile"))$("wProfile").innerHTML=profileHTML("wGo",true);
  if(typeof renderMyTests==="function")renderMyTests();
  if(typeof renderUpdates==="function")renderUpdates();
  renderExamBanners();
  if(typeof renderSyllabus==="function")renderSyllabus();
  if(typeof studyApply==="function")Array.prototype.forEach.call(document.querySelectorAll(".study-page[data-study-filter]"),function(pg){studyApply(pg)});
  syncUserState();
  if(typeof injectNiche==="function")injectNiche();
}
var MEMBER_SCREENS=["dashboard","mytests","result","player","profile","joinquiz"]; /* study pages (subject/topic/reader/flashcards/revise/courses) + examselect are shared guest+member */ /* examselect is shared: guests reach it from the hero, members from Change exam */
/* pages/HomeView states, Guest | Member (Home/HomeExam/HomeMember/HomeMemberExam) */
function setMember(on){
  memberOn=!!on;document.body.classList.toggle("member-on",memberOn);
  var lab=$("bnAccountLabel");if(lab)lab.textContent="Profile";
  var bn=$("bnAccountBtn");if(bn){bn.setAttribute("aria-label",memberOn?"Profile":"Log in");bn.title=memberOn?"Profile":"Log in";bn.setAttribute("aria-haspopup",memberOn?"menu":"dialog")}
  if(typeof renderUserMenu==="function")renderUserMenu();
  if(typeof renderNotifications==="function"){
    if(memberOn){bindNotificationOwner();renderNotifications();loadUserNotifications(true)}
    else{closeNotifications();clearNotificationState();renderNotifications()}
  }
  try{if(memberOn)localStorage.setItem("jkexam-member","1");else localStorage.removeItem("jkexam-member")}catch(e){}
}
/* ---------- Change-exam sheet: 1-tap switch, content updates in place ---------- */
var EXAM_CARDS=[
 {name:"JKSSB Finance Accounts Assistant (FAA)",icon:"₹",grad:"#3730A3",meta:"30 series tests · PYQs · 458-note library",free:"3 free tests"},
 {name:"JKSSB Junior Assistant",icon:"✎",grad:"linear-gradient(135deg,#0E7490,#0891B2)",meta:"Full mocks · sectionals · PYQs · notes",free:"Free tests"},
 {name:"JKSSB SI Telecommunication",icon:"◉",grad:"#155E75",meta:"15 series tests · OMR PYQs · notes",free:"3 free tests"},
 {name:"JKSSB JE Civil",icon:"△",grad:"#9A3412",meta:"Subject sectionals · PYQs · notes",free:"3 free tests"},
 {name:"JKSSB Stock Assistant",icon:"▦",grad:"linear-gradient(135deg,#065F46,#059669)",meta:"Full mocks · PYQs · 458-note library",free:"Free tests"},
 {name:"JKSSB Supervisor",icon:"◎",grad:"linear-gradient(135deg,#831843,#DB2777)",meta:"Full mocks · sectionals · PYQs · notes",free:"3 free tests"}
];
function renderExamSheet(){
  $("examSheetSub").textContent=chosenExam
    ?"Currently preparing for "+chosenExam+". Tap another exam to switch instantly, or clear the selection below."
    :(memberOn?"Select your exam, your dashboard, PYQs and mastery will personalise around it."
              :"Select your exam · Home, PYQs and series personalise instantly. Log in later to save progress.");
  $("examClearBtn").style.display=""; /* Clear selection always shows in the sheet */
  $("examSheetGrid").innerHTML=EXAM_CARDS.map(function(c){
    var sel=c.name===chosenExam;
    return '<button class="exam-card'+(sel?" sel":"")+'" data-exam-card="'+esc(c.name.toLowerCase())+'" aria-pressed="'+sel+'" onclick="pickExamSheet(\''+c.name+'\')">'
      +'<span class="check" aria-hidden="true">✓</span>'
      +'<span class="ic" style="background:'+c.grad+'" aria-hidden="true">'+c.icon+'</span>'
      +'<span class="board">JKSSB</span><b>'+esc(examShort(c.name))+'</b>'
      +'<span class="meta">'+c.meta+'</span>'
      +'<span class="free">'+c.free+'</span></button>';
  }).join("");
  filterExamSheet($("examSheetSearch").value);
}
function filterExamSheet(q){
  q=String(q||"").trim().toLowerCase();var shown=0;
  Array.prototype.forEach.call(document.querySelectorAll("#examSheetGrid [data-exam-card]"),function(card){
    var on=!q||card.getAttribute("data-exam-card").indexOf(q)>-1;
    card.style.display=on?"":"none";if(on)shown++;
  });
  $("examSheetEmpty").style.display=shown?"none":"block";
}
function openExamSheet(){
  renderExamSheet();
  $("examOverlay").classList.add("on");
  setTimeout(function(){$("examSheetSearch").focus()},60);
}
function closeExamSheet(){$("examOverlay").classList.remove("on")}
function pickExamSheet(name){
  setChosenExam(name);
  closeExamSheet();
  examToast(name);
}
function clearExamSheet(){
  setChosenExam(null);
  closeExamSheet();
  toast("Exam cleared",{sub:"Showing all J&K exams",kind:"info",duration:2500});
}
(function(){
  var ov=$("examOverlay");if(!ov)return;
  ov.addEventListener("click",function(e){if(e.target===ov)closeExamSheet()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("on"))closeExamSheet()});
})();


/* ---------- Referral + JKEXAM Coins (prototype) ----------
   CONFIGURE (confirm amounts before launch): referee + referrer each earn
   REF_CFG.bonus coins on a referred signup; REF_CFG.perRupee coins = ₹1 at
   checkout on anything paid (series ₹99 / test ₹9 / course ₹400 / PRO).
   Production: backend must verify the code exists, credit both wallets once,
   block self-referral + duplicate accounts, and cap redemption server-side. */
var REF_CFG={bonus:50,perRupee:10};
var WALLET=null;
function walletSeed(){return{balance:250,ownCode:"JKLEARN50",referredBy:"JKFRIEND50",history:[
 {label:"Friend joined with your code",when:"Dec 2026",coins:50},
 {label:"Friend joined with your code",when:"Dec 2026",coins:50},
 {label:"Friend joined with your code",when:"Dec 2026",coins:50},
 {label:"Friend joined with your code",when:"Dec 2026",coins:50},
 {label:"Welcome bonus, you joined with JKFRIEND50",when:"Dec 2026",coins:50}]}}
try{WALLET=JSON.parse(localStorage.getItem("jkexam-wallet")||"null")}catch(e){}
if(!WALLET||typeof WALLET.balance!=="number"||!WALLET.ownCode||!Array.isArray(WALLET.history))WALLET=walletSeed();
function saveWallet(){try{localStorage.setItem("jkexam-wallet",JSON.stringify(WALLET))}catch(e){}}
function coinValue(coins){var v=coins/REF_CFG.perRupee;return "₹"+(Math.round(v*100)/100).toString().replace(/\.0+$/,"")}
function referralLink(){return "https://jkexam.in/?ref="+WALLET.ownCode}
function makeOwnCode(seed){
  var letters=String(seed||"JKEXAM").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4)||"JKEX";
  var h=0,str=String(seed||"");for(var i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))%90;
  return "JK"+letters+(10+h);
}
var appliedReferral=null;
function referralMsg(t,err){var m=$("referralMsg");if(m){m.textContent=t||"";m.classList.toggle("err",!!err)}}
function validateReferral(raw){
  var code=String(raw||"").trim().toUpperCase().replace(/[\s-]/g,"");
  if(!code)return{ok:false,code:"",msg:""};
  if(code===WALLET.ownCode)return{ok:false,code:code,msg:"That is your own code, a friend's code earns you both coins."};
  if(!/^JK[A-Z0-9]{4,8}$/.test(code))return{ok:false,code:code,msg:"That code does not look right. Codes start with JK, check it and try again, or sign up without one."};
  return{ok:true,code:code,msg:"✓ "+code+" applied, you and your friend each earn "+REF_CFG.bonus+" coins ("+coinValue(REF_CFG.bonus)+") when you sign up."};
}
function applyReferral(){
  var v=validateReferral($("referralCode").value);
  if(!v.code){appliedReferral=null;referralMsg("Enter a friend's code first, or sign up without one, it is optional.",true);return false}
  if(!v.ok){appliedReferral=null;$("referralApply").textContent="Apply";$("referralApply").classList.remove("applied");referralMsg(v.msg,true);return false}
  appliedReferral=v.code;$("referralCode").value=v.code;
  $("referralApply").textContent="✓ Applied";$("referralApply").classList.add("applied");
  referralMsg(v.msg);return true;
}
function referralInput(){
  appliedReferral=null;
  $("referralApply").textContent="Apply";$("referralApply").classList.remove("applied");
  referralMsg("");
}
/* returns code to credit, "" for none, or null if an entered code is invalid (block signup) */
function referralForSignup(){
  var raw=$("referralCode").value.trim();
  if(!raw)return "";
  if(appliedReferral)return appliedReferral;
  return applyReferral()?appliedReferral:null;
}
function awardSignup(code,seed){
  WALLET={balance:code?REF_CFG.bonus:0,ownCode:makeOwnCode(seed),referredBy:code||null,
    history:code?[{label:"Welcome bonus, you joined with "+code,when:"Just now",coins:REF_CFG.bonus}]:[]};
  saveWallet();
  return code?(" +"+REF_CFG.bonus+" coins added, your friend earns "+REF_CFG.bonus+" too."):"";
}
function copyText(text,msg){
  function done(){toast(msg)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){toast(text)});
  else toast(text);
}
function copyReferralCode(){copyText(WALLET.ownCode,"Referral code copied · "+WALLET.ownCode)}
function copyReferralLink(){copyText(referralLink(),"Invite link copied, friends who join earn you both "+REF_CFG.bonus+" coins")}
function shareReferral(){
  var text="Join JKEXAM with my code "+WALLET.ownCode+" and we both earn "+REF_CFG.bonus+" coins ("+coinValue(REF_CFG.bonus)+") for test series, courses and PRO: "+referralLink();
  if(navigator.share)navigator.share({title:"JKEXAM, earn coins together",text:text,url:referralLink()}).catch(function(){});
  else copyText(text,"Invite message copied, paste it anywhere to share");
}
function coinHistoryHTML(){
  if(!WALLET.history.length)return '<p class="sub" style="margin-top:10px">No coin activity yet. Share your code, every friend who signs up earns you both '+REF_CFG.bonus+' coins.</p>';
  return '<div class="coin-history">'+WALLET.history.map(function(h){
    return '<div class="setting-row"><div class="grow"><h4>'+esc(h.label)+'</h4><p>'+esc(h.when)+'</p></div>'
      +'<span class="coin-amt '+(h.coins>=0?"plus":"minus")+'">'+(h.coins>=0?"+":"−")+Math.abs(h.coins)+' coins</span></div>';
  }).join("")+'</div>';
}
function walletCardHTML(){
  return '<div class="card"><h4>Refer a friend, earn coins</h4>'
  +'<p class="sub">Invite friends: when they sign up with your code, <b>you both earn '+REF_CFG.bonus+' coins</b>. Coins pay for anything paid, test series, single tests, courses and PRO. '+REF_CFG.perRupee+' coins = ₹1.</p>'
  +'<div class="wallet-top" style="margin-top:14px"><span class="coin-ic" aria-hidden="true">₹</span>'
  +'<div><div class="wallet-bal">'+WALLET.balance+' coins <small>= '+coinValue(WALLET.balance)+' off</small></div>'
  +'<p class="sub">Your coin balance'+(WALLET.referredBy?" · joined with "+esc(WALLET.referredBy):"")+'</p></div></div>'
  +'<div class="ref-code-row"><span class="ref-code"><span>'+esc(WALLET.ownCode)+'</span><button class="btn-sm purple" onclick="copyReferralCode()">Copy code</button></span></div>'
  +'<div class="ref-code-row"><span class="ref-link">'+esc(referralLink())+'</span>'
  +'<button class="btn-sm ghostb" onclick="copyReferralLink()">Copy invite</button>'
  +'<button class="btn-sm mint" onclick="shareReferral()">Share invite</button></div>'
  +'<h4 style="margin-top:18px">Coin history</h4>'+coinHistoryHTML()+'</div>';
}
function walletDashHTML(N){
  return '<section class="dash-wallet" aria-label="JKEXAM Coins and referral">'
  +'<span class="coin-ic" aria-hidden="true">₹</span>'
  +'<div><h4>'+WALLET.balance+' coins · '+coinValue(WALLET.balance)+' off anything paid</h4>'
  +'<p>Your code <b>'+esc(WALLET.ownCode)+'</b>, friends who sign up with it earn you both '+REF_CFG.bonus+' coins.</p></div>'
  +'<div class="acts"><button class="btn-sm purple" onclick="shareReferral()">Invite friends</button>'
  +'<button class="btn-sm ghostb" onclick="'+N+'(\'profile\')">Coin history</button></div></section>';
}
/* ---------- Checkout with coins (series / test / course / PRO) ---------- */
var checkoutState=null,pendingCheckout=null;
function openCheckout(title,price){
  if(!memberOn){pendingCheckout={title:title,price:price};
    openLogin("dashboard");
    toast("Log in to buy, your coins apply at checkout",{sub:"New here? Create an account and add a referral code to earn coins.",duration:3600});
    return}
  checkoutState={title:title,price:price,useCoins:WALLET.balance>0};
  $("checkoutItem").textContent=title;
  renderCheckout();
  $("checkoutOverlay").classList.add("on");
}
function openProCheckout(shell){
  var yearly=$(shell==="w"?"wPlanYearly":"planYearly").classList.contains("sel");
  openCheckout(yearly?"JKEXAM PRO Pass · Yearly":"JKEXAM PRO Pass · Monthly",yearly?599:99);
}
function closeCheckout(){$("checkoutOverlay").classList.remove("on");checkoutState=null}
function checkoutMath(){
  var maxCoins=Math.min(WALLET.balance,checkoutState.price*REF_CFG.perRupee); /* coins never exceed the price */
  var used=checkoutState.useCoins?maxCoins:0;
  var discount=used/REF_CFG.perRupee;
  return{maxCoins:maxCoins,used:used,discount:discount,payable:Math.round((checkoutState.price-discount)*100)/100};
}
function money(v){return "₹"+(Math.round(v*100)/100).toString().replace(/\.0+$/,"")}
function renderCheckout(){
  var m=checkoutMath(),on=checkoutState.useCoins&&WALLET.balance>0;
  $("checkoutBody").innerHTML=
    '<div class="co-row"><span>Price</span><span>'+money(checkoutState.price)+'</span></div>'
  +'<div class="co-coins"><span class="coin-ic" aria-hidden="true">₹</span><div>'
  +'<h5>Use my coins</h5><p>'+(WALLET.balance>0
      ?"Balance "+WALLET.balance+" coins · use "+m.maxCoins+" coins for "+money(m.maxCoins/REF_CFG.perRupee)+" off"+(m.maxCoins<WALLET.balance?" (capped at this price)":"")
      :"No coins yet, invite friends from your Profile to earn "+REF_CFG.bonus+" coins per signup.")
  +'</p></div>'
  +'<button class="toggle'+(on?" on":"")+'" aria-pressed="'+on+'" aria-label="Use coins at checkout" '+(WALLET.balance>0?'onclick="toggleUseCoins()"':"disabled")+'>'
  +'<span class="track"></span>'+(on?"On":"Off")+'</button></div>'
  +(m.used?'<div class="co-row"><span>Coins discount ('+m.used+' coins)</span><span class="disc">− '+money(m.discount)+'</span></div>':"")
  +'<div class="co-row total"><span>Payable</span><span>'+money(m.payable)+'</span></div>'
  +'<button class="cta-big" style="margin-top:16px" onclick="payCheckout()">'
  +(m.payable>0?"Pay "+money(m.payable)+" with UPI":"Pay fully with coins")+'</button>'
  +'<p class="co-note">'+REF_CFG.perRupee+' coins = ₹1 · coins can never exceed the price · 7-day refund.</p>';
}
function toggleUseCoins(){checkoutState.useCoins=!checkoutState.useCoins;renderCheckout()}
function payCheckout(){
  var m=checkoutMath(),title=checkoutState.title;
  if(m.used>0){WALLET.balance-=m.used;
    WALLET.history.unshift({label:"Coins used · "+title,when:"Just now",coins:-m.used});
    saveWallet();}
  closeCheckout();refreshMember();
  if(typeof pushUserNotification==="function")
    pushUserNotification({id:"purchase-"+Date.now(),type:"activity",title:title+" is yours now",
      text:(m.used?m.used+" coins used · ":"")+(m.payable>0?money(m.payable)+" paid via UPI · ":"")+"Coin balance "+WALLET.balance+".",
      route:title.indexOf("Foundation Course")>-1?"course-player":"mytests"});
  toast("✓ "+title+" is yours now",{sub:(m.used?m.used+" coins used · ":"")+(m.payable>0?money(m.payable)+" via UPI · ":"")+"balance "+WALLET.balance+" coins",duration:4200});
  if(title.indexOf("Foundation Course")>-1)routeTo("course-player");
}
(function(){
  var ov=$("checkoutOverlay");if(!ov)return;
  ov.addEventListener("click",function(e){if(e.target===this)closeCheckout()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("on"))closeCheckout()});
})();

/* ---------- Email + Google + Apple login (demo, any valid email + password logs in; OTP considered later) ---------- */
var loginReturnTo="dashboard",loginMode="login";
function loginMsg(t,err){var m=$("loginMsg");m.textContent=t||"";m.classList.toggle("err",!!err)}
function setLoginMode(mode){
  loginMode=mode;loginMsg("");
  var signup=mode==="signup",forgot=mode==="forgot";
  $("loginTitle").textContent=forgot?"Reset your password":signup?"Create your account":"Log in to JKEXAM";
  $("loginSub").textContent=forgot?"Enter your account email and we\u2019ll send a password reset link."
    :signup?"Create an account with Google, Apple, or email. Referral code? Add it as the last field below before you continue, you both earn coins."
    :"Continue with Google or Apple, or log in with your email and password.";
  $("referralWrap").style.display=signup?"block":"none";
  document.querySelector(".login-card").classList.toggle("signup",signup);
  $("loginSocial").style.display=forgot?"none":"block";
  $("loginNameWrap").style.display=signup?"block":"none";
  $("loginPwWrap").style.display=forgot?"none":"block";
  $("loginPwHint").style.display=signup?"block":"none";
  $("loginForgotRow").style.display=mode==="login"?"flex":"none";
  $("loginPassword").setAttribute("autocomplete",signup?"new-password":"current-password");
  $("loginSubmit").textContent=forgot?"Send reset link":signup?"Create account":"Log in";
  $("loginToggleText").textContent=forgot?"Remembered it?":signup?"Already have an account?":"New to JKEXAM?";
  $("loginToggleBtn").textContent=forgot||signup?"Log in":"Create account";
}
function toggleLoginMode(){setLoginMode(loginMode==="login"?"signup":"login")}
function togglePw(){
  var pw=$("loginPassword"),show=pw.type==="password";
  pw.type=show?"text":"password";
  $("pwToggle").textContent=show?"Hide":"Show";
  $("pwToggle").setAttribute("aria-pressed",show?"true":"false");
  pw.focus();
}
function openLogin(returnTo,mode){
  loginReturnTo=returnTo||"dashboard";
  $("referralCode").value="";referralInput(); /* never carry a previous signup's code over */
  $("loginOverlay").classList.add("on");
  setLoginMode(mode||"login");
  $("loginPassword").value="";$("loginPassword").type="password";
  $("pwToggle").textContent="Show";$("pwToggle").setAttribute("aria-pressed","false");
  setTimeout(function(){$("loginEmail").focus()},60);
}
function closeLogin(){
  $("loginOverlay").classList.remove("on");
  if(!memberOn&&GUARDED.indexOf(location.hash.replace(/^#\/?/,""))>-1)routeTo("home",true);
}
function finishLogin(welcome){
  setMember(true);refreshMember();
  if(typeof pushUserNotification==="function"&&!notifPushed.some(function(x){return x.id==="welcome"}))
    pushUserNotification({id:"welcome",type:"admin",title:"Welcome to JKEXAM",
      text:chosenExam?"Your dashboard, PYQs and exam alerts are set to "+examShort(chosenExam)+".":"Select your exam and your dashboard, PYQs and exam alerts will follow it.",
      route:"dashboard"});
  $("loginOverlay").classList.remove("on");
  toast(chosenExam?welcome+" \u00b7 "+examShort(chosenExam)+" selected":welcome);
  routeTo(loginReturnTo||"dashboard");
  if(pendingCheckout){var pc=pendingCheckout;pendingCheckout=null;
    setTimeout(function(){openCheckout(pc.title,pc.price)},350)}
}
function socialLogin(provider){
  if(loginMode==="signup"){
    var code=referralForSignup();
    if(code===null){loginMsg("Fix or clear the referral code, then continue with "+provider+".",true);$("referralCode").focus();return}
    var bonus=awardSignup(code,PROFILE.email);
    finishLogin("Account created with "+provider+", welcome to JKEXAM"+bonus);
    return;
  }
  finishLogin("Logged in with "+provider+", welcome to JKEXAM");
}
function googleLogin(){socialLogin("Google")}
function appleLogin(){socialLogin("Apple")}
function submitLogin(e){
  if(e)e.preventDefault();
  var email=$("loginEmail").value.trim(),pw=$("loginPassword").value;
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){loginMsg("Enter a valid email address.",true);$("loginEmail").focus();return}
  if(loginMode==="forgot"){
    loginMsg("Password reset link sent to "+email+". Check your inbox, or log in with Google or Apple.");
    return;
  }
  if(loginMode==="signup"){
    var name=$("loginName").value.trim();
    if(!name){loginMsg("Enter your name.",true);$("loginName").focus();return}
    if(pw.length<8){loginMsg("Password must be at least 8 characters.",true);$("loginPassword").focus();return}
    var code=referralForSignup();
    if(code===null){loginMsg("Fix or clear the referral code, then create your account.",true);$("referralCode").focus();return}
    PROFILE.name=name;PROFILE.email=email;
    var bonus=awardSignup(code,name+" "+email);
    finishLogin("Account created, welcome to JKEXAM, "+name.split(" ")[0]+bonus);
    return;
  }
  if(!pw){loginMsg("Enter your password.",true);$("loginPassword").focus();return}
  PROFILE.email=email;
  finishLogin("Logged in, welcome to JKEXAM");
}
function logout(){
  setMember(false);refreshMember();
  toast(chosenExam?"Logged out · "+examShort(chosenExam)+" stays selected; log in to save progress":"Logged out, sign in again to save progress");
  routeTo("home");
}
(function(){
  $("loginOverlay").addEventListener("click",function(e){if(e.target===this)closeLogin()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("loginOverlay").classList.contains("on"))closeLogin()});
})();

/* Referral invite link (?ref=CODE, also #/route?ref=CODE): pre-fill + apply
   the code and open Create account, so Google, Apple and email signup all credit it. */
(function(){
  var ref=null;
  try{ref=new URLSearchParams(location.search).get("ref")}catch(e){}
  if(!ref){var m=location.hash.match(/[?&]ref=([^&]+)/);if(m)ref=decodeURIComponent(m[1])}
  if(!ref||memberOn)return;
  openLogin("dashboard","signup");
  $("referralCode").value=ref.trim().toUpperCase();
  applyReferral();
})();

/* shared member templates (N = go | wGo) */
function mBar(pct){return '<div class="m-bar"><div class="m-fill" style="width:'+pct+'%"></div></div>'}
/* pages/HomeView / MobileHomeView, member dashboard (HomeMemberExam / MobileHomeMemberExam), premium bento redesign */
function dashHTML(N,web){
  var examName=chosenExam?esc(chosenExam):"No exam selected yet";
  var firstName=esc(PROFILE.name);
  var bell='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>';
  var play='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var short=chosenExam?examShort(chosenExam):"";
  var isFAA=short==="FAA";
  var dashSeries=null;
  if(chosenExam&&typeof SERIES!=="undefined")SERIES.forEach(function(x){if(x.exam===seriesExamKey())dashSeries=x});
  var dashFree="";
  if(dashSeries)dashSeries.inside.forEach(function(t){if(!dashFree&&t.free)dashFree=t.t});
  var dashMock=dashFree||(short?short+" \u00b7 Full Mock Test 1":"FAA Full Mock Test 2");
  /* hero: avatar/profile, greeting, chosen exam + countdown ring, streak/accuracy chips */
  var hero='<section class="dash-hero"><div class="dash-hero-in"><div>'
  +'<div class="dash-profile-row"><button class="dash-avatar" onclick="'+N+'(\'profile\')" aria-label="Open profile">'+profileInitials()+'</button>'
  +'<div class="who"><b>'+esc(PROFILE.name)+'</b><span>Free plan · '+esc(PROFILE.lang)+'</span></div>'
  +'</div>'
  +'<h4 class="dash-greet">Assalamu alaikum, '+firstName+' · <em>here is today.</em></h4>'
  +'<p class="dash-sub">'+(chosenExam?"Your plan, countdown, weak topics and updates, personalised to your exam.":"Select your exam, countdown, plan, PYQs and mastery personalise around it.")+'</p>'
  +'<div class="dash-exam-row"><span class="dash-exam-chip"><i></i>'+examName+'</span>'
  +'<button class="dash-change" onclick="openExamSheet()">'+(chosenExam?"Change exam":"Select exam")+'</button></div>'
  +'<div class="dash-hero-acts">'+(chosenExam
    ?'<button class="primary" onclick="'+N+'(\'player\')">Resume today\u2019s mock</button>'
    :'<button class="primary" onclick="openExamSheet()">Select your exam</button>')
  +'<button class="ghost" onclick="startPlayer(\'Daily Quiz · J&K GK + Current Affairs\')">Daily quiz · 10 Q</button></div>'
  +'</div>'
  +'<aside class="dash-count"><div class="dash-count-top">'
  +(chosenExam
    ?'<span class="dash-count-ring" style="--p:72" role="img" aria-label="42 days to exam"><span class="in"><span><b>42</b><span>DAYS LEFT</span></span></span></span>'
     +'<div><h5>'+esc(examShort(chosenExam))+' countdown</h5><p>Based on the official notice. Keep the plan steady.</p></div>'
    :'<span class="dash-count-ring" style="--p:0" role="img" aria-label="No exam selected"><span class="in"><span><b>-</b><span>NO EXAM</span></span></span></span>'
     +'<div><h5>Select your exam</h5><p>Your countdown starts once you choose an exam.</p></div>')
  +'</div>'
  +'<div class="dash-count-stats">'
  +'<button onclick="'+N+'(\'joinquiz\')"><b>6</b><span>DAY STREAK</span></button>'
  +'<button onclick="'+N+'(\'result\')"><b>68%</b><span>ACCURACY</span></button>'
  +'<button onclick="'+N+'(\'mytests\')"><b>14</b><span>TESTS DONE</span></button></div>'
  +(chosenExam
    ?'<button class="dash-count-link" onclick="'+N+'(\'updates\')">Exam dates &amp; updates</button>'
    :'<button class="dash-count-link" onclick="openExamSheet()">Choose your exam</button>')
  +'</aside></div></section>';
  /* quick actions */
  var quick='<nav class="dash-quick" aria-label="Quick actions">'
  +'<button class="quick-tile" onclick="'+N+'(\'player\')"><span class="ic" style="background:var(--lilac2);color:var(--purple-text)">'+sIcon("pen")+'</span><b>Take a mock</b><span>112 tests · 64 free</span><span class="go">Start</span></button>'
  +'<button class="quick-tile" onclick="startPlayer(\'Daily Quiz · J&K GK + Current Affairs\')"><span class="ic" style="background:var(--tint-saffron2);color:var(--saffron-d)">'+sIcon("bolt")+'</span><b>Daily quiz</b><span>10 Q · new at 7 AM</span><span class="go">Join</span></button>'
  +'<button class="quick-tile" onclick="openFlashcards(\''+N+'\',0)"><span class="ic" style="background:var(--tint-pink);color:#EC4899">'+sIcon("cards")+'</span><b>Flashcards</b><span>96 decks · 24 due</span><span class="go">Revise</span></button>'
  +'<button class="quick-tile" onclick="'+N+'(\'revise\')"><span class="ic" style="background:var(--tint-mint2);color:var(--mint-d)">'+sIcon("revise")+'</span><b>Revise queue</b><span>Weak topics first</span><span class="go">Open</span></button>'
  +'</nav>';
  /* today's plan, interactive ticks + progress */
  var planItems=[
   [true,"Daily quiz · J&amp;K GK","10 questions · done","joinquiz","Review"],
   [false,isFAA||!chosenExam?"Accountancy sectional: Journal entries":short+" sectional: weak topic","40 questions · 40 min · weak topic","player","Start"],
   [false,"Revise 24 due flashcards","Computer + Polity decks · 10 min","flashcards","Revise"],
   [false,"Read notes: Dogra period timeline","458 notes in the library · 15 min","reader","Read"]
  ];
  var plan='<section class="dash-card dash-plan-card"><div class="dash-card-head"><div class="grow"><h4>Today’s study plan</h4><p>Four small blocks. Tick them off as you go.</p></div></div>'
  +'<div class="dash-plan-progress"><div class="lab"><span class="plan-count">1 of 4 done</span><span class="dash-plan-pct">25%</span></div>'
  +'<div class="dash-plan-track"><div class="dash-plan-fill" style="width:25%"></div></div></div>'
  +'<div class="dash-plan-list">'
  +planItems.map(function(it){
     var go=it[3]==="flashcards"?'openFlashcards(\''+N+'\',0)':it[3]==="reader"?'openReader(\''+N+'\',0,0)':N+'(\''+it[3]+'\')';
     return '<div class="dash-plan-item plan-item'+(it[0]?" done":"")+'">'
     +'<button class="dash-tick" aria-pressed="'+it[0]+'" aria-label="Mark “'+it[1].replace(/&amp;/g,"and")+'” as '+(it[0]?"not done":"done")+'" onclick="togglePlan(this)"><span class="box">'+(it[0]?"✓":"")+'</span></button>'
     +'<span class="grow"><span class="pt">'+it[1]+'</span><span class="pm">'+it[2]+'</span></span>'
     +'<button class="dash-plan-go" onclick="'+go+'">'+it[4]+'</button></div>';
   }).join("")
  +'</div></section>';
  /* streak + weekly goal */
  var week=[["M","✓","on"],["T","✓","on"],["W","✓","on"],["T","·","today"],["F","",""],["S","",""],["S","",""]];
  var streak='<section class="dash-card dash-streak-card"><div class="dash-card-head"><div class="grow"><h4>Streak &amp; weekly goal</h4><p>Consistency beats marathon sessions.</p></div></div>'
  +'<div class="dash-streak-top"><span class="dash-streak-ic">'+sIcon("bolt")+'</span><div><b>6-day streak</b><span>Goal: study 5 days this week</span></div></div>'
  +'<div class="dash-week">'+week.map(function(d){return '<span class="d '+d[2]+'">'+d[0]+'<i>'+(d[1]||"&nbsp;")+'</i></span>'}).join("")+'</div>'
  +'<div class="dash-plan-progress"><div class="lab"><span>Weekly goal</span><span>3 of 5 days</span></div>'
  +'<div class="dash-plan-track"><div class="dash-plan-fill" style="width:60%"></div></div></div>'
  +'<div class="dash-perf-stats" style="grid-template-columns:1fr 1fr"><button onclick="'+N+'(\'mytests\')"><b>12 days</b><span>BEST STREAK</span></button><button onclick="'+N+'(\'mytests\')"><b>3h 20m</b><span>STUDIED THIS WEEK*</span></button></div>'
  +'<div class="dash-meta-chips"><span>Next milestone: 7-day streak, tomorrow</span></div>'
  +'<div class="foot"><button class="btn-sm purple" style="padding:13px 20px" onclick="startPlayer(\'Daily Quiz · J&K GK + Current Affairs\')">Keep it alive, daily quiz</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 18px" onclick="'+N+'(\'mytests\')">My activity</button></div></section>';
  /* continue learning, large card (generic start card until an exam is chosen) */
  var cont=!chosenExam
  ? '<section class="dash-card"><div class="dash-card-head"><div class="grow"><h4>Start with your exam</h4><p>Select your exam to set up your study plan, countdown, PYQs and subject mastery, or try a free mock right away.</p></div></div>'
    +'<div class="foot"><button class="btn-sm purple" style="padding:14px 24px" onclick="openExamSheet()">Select your exam</button>'
    +'<button class="btn-sm ghostb" style="padding:14px 20px" onclick="startPlayer()">Attempt a free mock</button></div></section>'
  :'<section class="dash-continue"><div class="dash-continue-cover" >'
  +'<svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of Dal Lake with a shikara and snow-capped Pir Panjal mountains"><rect width="640" height="420" fill="#153A73"/><circle cx="520" cy="82" r="38" fill="#FF9F1C"/><path d="M0 262 L120 128 L205 218 L310 92 L425 224 L505 142 L640 252 L640 420 L0 420 Z" fill="#2C5282"/><path d="M282 122 L310 92 L342 124 L322 134 L308 114 L294 134 Z" fill="#EAF2FF"/><path d="M0 318 Q80 302 160 318 T320 318 T480 318 T640 318 L640 420 L0 420 Z" fill="#0E4D64"/><g><path d="M330 348 L472 348 L440 374 L362 374 Z" fill="#FF9F1C"/><path d="M368 348 L390 312 L438 312 L456 348 Z" fill="#FFF3D6"/></g></svg>'
  +'<span class="badges"><span class="badge live">Paused mock</span><span class="badge">'+esc(short)+' · Full mock</span></span>'
  +'<span class="cover-foot"><button class="play" onclick="startPlayer(\''+esc(dashMock.replace(/'/g,""))+'\')" aria-label="Resume '+esc(dashMock)+'">'+play+'</button><span>Question 74 of 120</span></span></div>'
  +'<div class="dash-continue-body"><div><span class="badge b-exam">Continue learning</span></div>'
  +'<h4>'+esc(dashMock)+'</h4><p>You paused mid-paper. Pick up exactly where you left off, timer, marked questions and answers are saved.</p>'
  +'<div class="dash-paper-progress"><div class="dash-paper-lab"><span>Paper progress</span><b>62%</b></div>'
  +'<div class="dash-plan-track"><div class="dash-plan-fill" style="width:62%"></div></div></div>'
  +'<div class="dash-continue-mini">'
  +'<button class="dash-mini" onclick="openReader(\''+N+'\',0,0)"><span class="ic" style="background:var(--tint-saffron2);color:var(--saffron-d)">'+sIcon("book")+'</span><span><b>J&amp;K History · Dogra period</b><span>Note 12 of 18 · 458 notes total</span></span><span class="arr">›</span></button>'
  +'<button class="dash-mini" onclick="openFlashcards(\''+N+'\',0)"><span class="ic" style="background:var(--tint-pink);color:#EC4899">'+sIcon("cards")+'</span><span><b>Indian Polity · Articles</b><span>24 cards due today · 96 decks</span></span><span class="arr">›</span></button>'
  +'</div>'
  +'<div class="foot"><button class="btn-sm purple" style="padding:14px 24px" onclick="'+N+'(\'player\')">Resume test</button>'
  +'<button class="btn-sm ghostb" style="padding:14px 20px" onclick="'+N+'(\'mytests\')">My Tests</button>'
  +'<button class="btn-sm ghostb" style="padding:14px 20px" onclick="'+N+'(\'course-player\')">My course</button></div>'
  +'</div></section>';
  /* performance snapshot, clean trend chart + accuracy */
  var perf='<section class="dash-card dash-perf-card"><div class="dash-card-head"><div class="grow"><h4>Performance snapshot</h4><p>Last five attempts, trending up.</p></div></div>'
  +'<div class="dash-chart" role="img" aria-label="Score trend: 62, 66, 68, 65 and 72 percent over the last five attempts">'
  +'<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
  +'<line x1="2" y1="25" x2="98" y2="25" style="stroke:var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/><line x1="2" y1="50" x2="98" y2="50" style="stroke:var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/><line x1="2" y1="75" x2="98" y2="75" style="stroke:var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>'
  +'<path d="M10 52 L30 40 L50 34 L70 44 L90 22 L90 86 L10 86 Z" style="fill:var(--purple)" opacity=".13"/>'
  +'<polyline points="10,52 30,40 50,34 70,44 90,22" fill="none" style="stroke:var(--purple-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'
  +'</svg>'
  +[[10,52,"62%"],[30,40,"66%"],[50,34,"68%"],[70,44,"65%"],[90,22,"72%"]].map(function(pt){
     return '<span class="dash-pt" style="left:'+pt[0]+'%;top:'+pt[1]+'%"><b>'+pt[2]+'</b></span>';
   }).join("")
  +'<div class="dash-chart-x"><span>Mock 1</span><span>Mock 2</span><span>Mock 3</span><span>Mock 4</span><span>Mock 5</span></div></div>'
  +'<div class="dash-perf-stats">'
  +'<button onclick="'+N+'(\'result\')"><b>68%</b><span>ACCURACY</span></button>'
  +'<button onclick="'+N+'(\'mytests\')"><b>14</b><span>TESTS</span></button>'
  +'<button onclick="'+N+'(\'result\')"><b>72%</b><span>BEST SCORE*</span></button></div>'
  +(chosenExam
    ?'<div class="dash-weak"><p><b>Weak topics</b>, tap to revise:</p><div>'
     +(isFAA
       ?'<button class="weak-chip" onclick="openSubject(\''+N+'\',3)">Computer Fundamentals \u00b7 28%</button>'
        +'<button class="weak-chip" onclick="openSubject(\''+N+'\',1)">Journal entries \u00b7 34%</button>'
       :'<button class="weak-chip" onclick="openSubject(\''+N+'\',4)">Reasoning &amp; Maths \u00b7 57%</button>'
        +'<button class="weak-chip" onclick="openSubject(\''+N+'\',2)">General English \u00b7 63%</button>')
     +'</div></div>'
    :'<div class="dash-weak"><p>Weak topics appear here once you select an exam and attempt tests.</p></div>')
  +'<div class="foot"><button class="btn-sm purple" style="padding:13px 20px" onclick="'+N+'(\'result\')">Latest result</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 18px" onclick="'+N+'(\'revise\')">Fix weak topics</button></div></section>';
  /* live & upcoming */
  var live='<section class="dash-card dash-live-card"><div class="dash-card-head"><div class="grow"><h4>Live &amp; upcoming tests</h4><p>Scheduled tests and today’s quiz, in one place.</p></div><button class="dash-link end" onclick="'+N+'(\'tests\')">All tests</button></div>'
  +'<div class="dash-live"><div class="dash-live-row"><span class="live-tag"><i></i>LIVE</span>'
  +'<div class="grow"><h5>All J&amp;K Mock · Sunday edition</h5><p>Free · closes 8:00 PM</p></div>'
  +'<button class="join-btn" onclick="'+N+'(\'player\')">Join</button></div></div>'
  +'<div class="dash-up-list">'
  +'<div class="dash-up"><span class="date-box"><span>DEC</span><b>22</b></span><div class="grow"><h5>J&amp;K GK marathon</h5><p>6:00 PM · 50 Q · free</p></div><button class="dash-bell" aria-label="Remind me about J and K GK marathon" aria-pressed="false" onclick="bellTap(this)">'+bell+'</button></div>'
  +'<div class="dash-up"><span class="date-box"><span>DEC</span><b>23</b></span><div class="grow"><h5>'+esc(short||"FAA")+' sectional'+(isFAA||!chosenExam?" · Accountancy":"")+'</h5><p>10:00 AM · 40 Q</p></div><button class="dash-bell" aria-label="Remind me about the sectional" aria-pressed="false" onclick="bellTap(this)">'+bell+'</button></div>'
  +'<div class="dash-up"><span class="date-box"><span>DAILY</span><b>7</b></span><div class="grow"><h5>Daily quiz · J&amp;K GK + current affairs</h5><p>Every morning 7:00 AM · 10 Q · free</p></div><button class="dash-bell" aria-label="Remind me about the daily quiz" aria-pressed="false" onclick="bellTap(this)">'+bell+'</button></div>'
  +'</div>'
  +'<div class="foot"><button class="btn-sm ghostb" style="padding:13px 18px" onclick="'+N+'(\'join\')">Join class · code / QR scan</button></div></section>';
  /* subject mastery rings (sample mastery, real subject list) */
  var shortNames=["J&amp;K GK","Accountancy","English","Computer","Reasoning","Polity"];
  var ringCols=["#6D28D9","#D97706","#0369A1","#DB2777","#059669","#7C3AED"];
  var mastery=!chosenExam
  ? '<section class="dash-card"><div class="dash-card-head"><div class="grow"><h4>Subject mastery</h4><p>Select your exam first, mastery is tracked per exam, so nothing is shown until you choose one.</p></div></div>'
    +'<div class="foot"><button class="btn-sm purple" style="padding:13px 20px" onclick="openExamSheet()">Select your exam</button></div></section>'
  : '<section class="dash-card"><div class="dash-card-head"><div class="grow"><h4>Subject mastery · '+esc(examShort(chosenExam))+'</h4><p>From your attempts, tap a subject to study it. 458 notes · 96 decks in the library.</p></div><button class="dash-link end" onclick="'+N+'(\'study\')">Study home</button></div>'
  +'<div class="dash-mastery-grid">'
  +SUBJECTS.map(function(s,si){
     var st=sStatus(s[2]);
     return '<button class="dash-mastery" onclick="openSubject(\''+N+'\','+si+')" aria-label="Open '+s[0]+', mastery '+s[2]+' percent">'
     +'<span class="ring dash-ring" style="--p:'+s[2]+';--rc:'+ringCols[si]+'"><span class="in">'+s[2]+'%</span></span>'
     +'<b>'+shortNames[si]+'</b><span class="st '+st[0]+'">'+st[1]+'</span></button>';
   }).join("")
  +'</div></section>';
  /* recommended next test */
  var rec=!chosenExam
  ? '<section class="dash-card dash-rec"><div><span class="badge b-free">Recommended first step</span></div>'
    +'<h4>Select your exam</h4><p>Your recommended tests, PYQs and weak topics are picked per exam.</p>'
    +'<div class="foot"><button class="btn-sm mint" style="padding:14px 22px" onclick="openExamSheet()">Select your exam</button>'
    +'<button class="btn-sm ghostb" style="padding:14px 18px" onclick="'+N+'(\'tests\')">Browse free tests</button></div></section>'
  : '<section class="dash-card dash-rec"><div><span class="badge b-free">Recommended next</span></div>'
  +'<h4>'+(isFAA?"Computer Fundamentals · Full Sectional":esc(dashMock))+'</h4>'
  +'<p>'+(isFAA?"50 questions · 40 min · ₹9 in the catalogue, free preview first.":dashSeries?"Free inside the "+esc(short)+" series, start without signup.":"No test series for "+esc(short)+" yet, free tests first.")+'</p>'
  +'<div class="why">Why this: '+(isFAA?"your weakest subject at <b>28%</b>, one sectional can move it fastest.":"picked for "+esc(short)+", not another exam.")+'</div>'
  +'<div class="dash-meta-chips"><span>⏱ 40 min</span><span>Weakest subject</span><span>✓ Solutions included</span></div>'
  +'<div class="foot"><button class="btn-sm mint" style="padding:14px 22px" onclick="'+N+'(\'player\')">Try free preview</button>'
  +'<button class="btn-sm ghostb" style="padding:14px 18px" onclick="'+N+'(\'tests\')">All 112 tests</button></div></section>';
  /* revise queue */
  var revise='<section class="dash-card dash-revise"><div><span class="badge" style="background:rgba(255,255,255,.2);color:#fff">Revise queue</span></div>'
  +'<h4>24 flashcards due today</h4>'
  +'<p>'+(isFAA||!chosenExam?"Computer Fundamentals and Journal entries first":"Weak topics first")+', spaced repetition from 96 decks and 458 notes.</p>'
  +'<div class="due"><div><b>24</b><span>DUE TODAY*</span></div><div><b>96</b><span>DECKS</span></div><div><b>458</b><span>NOTES</span></div></div>'
  +(chosenExam
    ?'<div class="dash-meta-chips">'+(isFAA?'<span>Weak first: Computer 28%</span><span>Journal entries 34%</span>':'<span>Weak first: Reasoning 57%</span><span>English 63%</span>')+'</div>'
    :'<div class="dash-meta-chips"><span>96 decks \u00b7 458 notes</span></div>')
  +'<div class="foot"><button class="solid" onclick="openFlashcards(\''+N+'\',0)">Start revising</button>'
  +'<button class="ghostw" onclick="'+N+'(\'study\')">Browse notes</button></div></section>';
  /* exam updates */
  var updates='<section class="dash-card"><div class="dash-card-head"><div class="grow"><h4>'+(chosenExam?esc(examShort(chosenExam))+" updates for you":"Exam updates")+'</h4><p>'+(chosenExam?"Filtered to your exam, from official notices.":"Select an exam to filter updates to it.")+'</p></div></div>'
  +'<div class="dash-update-list">'
  +'<button class="dash-update" onclick="'+N+'(\'updates\')"><span class="date-box"><span>JAN</span><b>14</b></span><span><h5>Last date to apply · Advt. 04 of 2026</h5><p>JKSSB Various Posts · in 26 days</p></span><span class="arr">›</span></button>'
  +'<button class="dash-update" onclick="'+N+'(\'updates\')"><span class="date-box"><span>DEC</span><b>28</b></span><span><h5>Admit cards, check your login</h5><p>JKSSB · check your login</p></span><span class="arr">›</span></button>'
  +'</div>'
  +'<div class="foot"><button class="btn-sm ghostb" style="padding:13px 18px" onclick="'+N+'(\'updates\')">All exam updates</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 18px" onclick="'+N+'(\'profile\')">Alert settings</button></div></section>';
  var head='<section class="pg-band pg-compact"><div class="band-row"><div><h3>Dashboard</h3>'
  +'<p>Plan, countdown and progress for your chosen exam.</p></div>'
  +'<div class="band-stats"><span><b>112</b>tests</span><span><b>64</b>free tests</span>'
  +'<span><b>458</b>notes</span><span><b>96</b>decks</span></div></div></section>';
  return '<div class="dash-page '+(web?"is-web":"is-mobile")+'">'+head+hero+quick+walletDashHTML(N)
  +'<div class="dash-row r-7-5 r-plan-streak">'+plan+streak+'</div>'
  +cont
  +'<div class="dash-row r-7-5 r-perf-live">'+perf+live+'</div>'
  +mastery
  +'<div class="dash-row r-3">'+rec+revise+updates+'</div>'
  +'</div>';
}
function togglePlan(btn){
  var item=btn.closest(".plan-item");if(!item)return;
  var done=item.classList.toggle("done");
  btn.setAttribute("aria-pressed",done?"true":"false");
  var box=btn.querySelector(".box");if(box)box.textContent=done?"✓":"";
  var card=btn.closest(".dash-plan-card")||btn.closest(".card");if(!card)return;
  var items=card.querySelectorAll(".plan-item"),n=0;
  Array.prototype.forEach.call(items,function(i){if(i.classList.contains("done"))n++});
  var pct=items.length?Math.round(n/items.length*100):0;
  var count=card.querySelector(".plan-count");if(count)count.textContent=n+" of "+items.length+" done";
  var pctEl=card.querySelector(".dash-plan-pct");if(pctEl)pctEl.textContent=pct+"%";
  var fill=card.querySelector(".dash-plan-fill");if(fill)fill.style.width=pct+"%";
  toast(done?(n===items.length?"Plan complete, streak secured":"Done, plan progress updated"):"Moved back to to-do");
}
function bellTap(b){var on=b.classList.toggle("on");b.setAttribute("aria-pressed",on?"true":"false");if(!b.querySelector("svg"))b.textContent=on?"✓":"Notify";
  if(on&&memberOn&&typeof pushUserNotification==="function"){var what=(b.getAttribute("aria-label")||"").replace(/^Remind me about( the)? /,"")||"your test";
    pushUserNotification({id:"reminder-"+what.toLowerCase().replace(/[^a-z0-9]+/g,"-"),type:"alert",title:"Reminder set: "+what,
      text:"We will ping you here and on WhatsApp before it starts.",route:"updates"})}
  toast(on?"Reminder set · WhatsApp ping before it starts":"Reminder removed")}

/* My Tests data. Backend: GET /me/attempts returns inProgress and
   attempts in this shape; scores, weak topics and deltas come from
   submitted attempts only. */
var MY_IN_PROGRESS={title:"FAA Full Mock Test 2",meta:"FAA · Full mock · started today",answered:74,total:120,minsLeft:46};
var ATTEMPTS=[
 {title:"FAA Full Mock Test 1",exam:"FAA",type:"mock",typeLabel:"Full mock",date:"18 Dec 2026",score:"86/120",pct:72,delta:"+6 vs last mock",weak:"Computer Fundamentals"},
 {title:"Accountancy Sectional · Journal & Ledger",exam:"FAA",type:"sectional",typeLabel:"Sectional",date:"16 Dec 2026",score:"27/40",pct:68,delta:"+4 vs last sectional",weak:"Journal entries"},
 {title:"J&K GK Sectional · History & Polity",exam:"FAA",type:"sectional",typeLabel:"Sectional",date:"14 Dec 2026",score:"34/50",pct:68,delta:"Same as last sectional",weak:"Polity articles"},
 {title:"FAA Previous Year Paper 2024",exam:"FAA",type:"pyq",typeLabel:"PYQ paper",date:"11 Dec 2026",score:"79/120",pct:66,delta:"First PYQ attempt",weak:"Computer Fundamentals"},
 {title:"Daily Quiz, 10 Dec",exam:"FAA",type:"quiz",typeLabel:"Daily quiz",date:"10 Dec 2026",score:"8/10",pct:80,delta:"Best quiz this week",weak:"Current affairs"}
];
var mtShowAll=false;
function mtShowAllTap(){mtShowAll=true;renderMyTests()}
function renderMyTests(){
  if($("mMyTests"))$("mMyTests").innerHTML=myTestsHTML("go",false);
  if($("wMyTests"))$("wMyTests").innerHTML=myTestsHTML("wGo",true);
}
function myTestsHTML(N,web){
  var short=chosenExam?examShort(chosenExam):"";
  var mine=chosenExam?ATTEMPTS.filter(function(a){return a.exam===short}):ATTEMPTS;
  var showAll=!chosenExam||mine.length>0||mtShowAll;
  var rows=showAll?(mine.length?mine:ATTEMPTS):[];
  var band='<section class="pg-band"><div class="band-row"><div>'
    +'<h3>My Tests</h3><p>'+(chosenExam&&mine.length?"Attempts, scores and weak areas for "+esc(short)+", with one clear next step.":chosenExam&&mtShowAll?"All your attempts, scores and weak areas, with one clear next step.":chosenExam?"Attempts, scores and weak areas for "+esc(short)+", with one clear next step.":"Resume where you left off, see every score, and fix your weak areas first.")+'</p></div>'
    +'<div class="band-stats"><span><b>'+(rows.length?14:0)+'</b>attempted</span><span><b>'+(rows.length?"68%":"-")+'</b>avg accuracy</span><span><b>'+(rows.length?"72%":"-")+'</b>best mock</span><span><b>6 days</b>streak</span></div>'
    +'</div></section>';
  if(!rows.length){
    return band+'<div class="mt-empty"><b>No attempts for '+esc(short)+' yet</b>'
      +'Start a free '+esc(short)+' test and your scores, weak areas and resume point will appear here.'
      +'<div class="acts"><button class="btn-sm purple" onclick="openFreeTests('+web+')">Start a free test</button>'
      +'<button class="btn-sm ghostb" onclick="mtShowAllTap()">View all my attempts</button></div></div>';
  }
  var ip=MY_IN_PROGRESS,pctDone=Math.round(ip.answered/ip.total*100);
  var cont='<section class="mt-continue" aria-label="Continue your test"><div class="grow">'
    +'<span class="upd-tag dates">In progress</span><h4>'+esc(ip.title)+'</h4>'
    +'<p>'+esc(ip.meta)+' · '+ip.minsLeft+' min left on the timer</p>'
    +'<div class="mt-prog"><span class="track"><span class="fill" style="display:block;width:'+pctDone+'%"></span></span><b>'+ip.answered+' of '+ip.total+' answered · '+pctDone+'%</b></div></div>'
    +'<div class="acts"><button class="btn-sm purple" onclick="'+N+'(\'player\')">Resume test</button>'
    +'<button class="btn-sm ghostb" onclick="toast(\'Restarted from question 1\');'+N+'(\'player\')">Restart</button></div></section>';
  var weak=[["Computer Fundamentals",28],["Journal entries",34],["Reasoning & Maths",57]];
  var panels='<div class="mt-row2">'
    +'<section class="mt-panel"><h4>Weak areas, fix these first</h4><p class="sub">From your recent attempts. Lowest mastery first.</p>'
    +weak.map(function(w){return '<div class="weak-line"><b>'+w[0]+'</b><span>'+w[1]+'% mastery</span><span class="track"><span class="fill" style="display:block;width:'+w[1]+'%"></span></span></div>'}).join("")
    +'<div class="foot"><button class="btn-sm purple" onclick="'+N+'(\'revise\')">Revise weak topics</button>'
    +'<button class="btn-sm ghostb" onclick="openFlashcards(\''+N+'\',0)">24 cards due</button></div></section>'
    +'<section class="mt-panel"><h4>Your next best step</h4><p class="sub">Computer Fundamentals sectional, 50 questions, 40 minutes.</p>'
    +'<div class="mt-next-why"><b>Why this:</b> Computer is your weakest subject at 28%, and it carries weight in every FAA paper. One focused sectional moves it fastest, solutions included.</div>'
    +'<div class="foot"><button class="btn-sm purple" onclick="'+N+'(\'player\')">Start sectional</button>'
    +'<button class="btn-sm ghostb" onclick="'+N+'(\'tests\')">Browse all tests</button></div></section></div>';
  var counts={all:rows.length,mock:0,sectional:0,pyq:0,quiz:0};
  rows.forEach(function(a){counts[a.type]++});
  var chips=[["all","All attempts"],["mock","Full mocks"],["sectional","Sectionals"],["pyq","PYQ papers"],["quiz","Daily quiz"]].map(function(c,i){
    return '<button class="fchip'+(i===0?" sel":"")+'" data-mtfilter="'+c[0]+'" aria-pressed="'+(i===0)+'" onclick="mtFilter(this)">'+c[1]+'<span class="n">'+counts[c[0]]+'</span></button>';
  }).join("");
  var tools='<div class="upd-sec-head"><h4>Attempt history</h4><span data-mt-count>Showing '+rows.length+' recent attempts</span></div>'
    +'<div class="mt-tools"><label class="search-box"><span class="ic-search" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></span>'
    +'<input type="search" placeholder="Search your attempts" aria-label="Search your attempts" oninput="mtSearch(this)"></label>'
    +'<select class="sort-sel" aria-label="Sort attempts" onchange="mtSort(this)"><option value="recent">Most recent</option><option value="high">Highest score</option><option value="low">Lowest score</option></select></div>'
    +'<div class="mt-filters" role="group" aria-label="Filter attempts by type">'+chips+'</div>';
  var cards=rows.map(function(a,i){
    return '<article class="mt-card" data-mttype="'+a.type+'" data-mtpct="'+a.pct+'" data-mtorder="'+i+'" data-mtsearch="'+esc((a.title+" "+a.typeLabel+" "+a.weak).toLowerCase())+'">'
      +'<div class="top"><div style="flex:1;min-width:0"><h4>'+esc(a.title)+'</h4><p class="meta">'+esc(a.exam)+' · '+esc(a.typeLabel)+' · '+esc(a.date)+'</p></div>'
      +'<span class="mt-score"><b>'+a.score+'</b><span>'+a.pct+'% score</span></span></div>'
      +'<div class="mt-bar-row"><span class="track"><span class="fill" style="display:block;width:'+a.pct+'%"></span></span><b>'+a.pct+'%</b><span class="delta">'+esc(a.delta)+'</span></div>'
      +'<p class="mt-weak">Weakest in this attempt: <b>'+esc(a.weak)+'</b></p>'
      +'<div class="foot"><button class="btn-sm purple" onclick="'+N+'(\'result\')">View result</button>'
      +'<button class="btn-sm ghostb" onclick="'+N+'(\'player\')">Re-attempt</button></div></article>';
  }).join("");
  return band+cont+panels+tools
    +'<div class="mt-grid" data-mt-grid>'+cards+'</div>'
    +'<div class="mt-empty" data-mt-empty hidden><b>No attempts match</b>Try a different search or filter.'
    +'<div class="acts"><button class="btn-sm purple" onclick="mtReset(this)">Show all attempts</button></div></div>';
}
function mtApply(scope){
  var chip=scope.querySelector("[data-mtfilter].sel"),f=chip?chip.getAttribute("data-mtfilter"):"all";
  var inp=scope.querySelector("[data-mt-grid]")?scope.querySelector(".mt-tools input"):null;
  var q=inp?inp.value.trim().toLowerCase():"",shown=0;
  Array.prototype.forEach.call(scope.querySelectorAll("[data-mttype]"),function(card){
    var on=(f==="all"||card.getAttribute("data-mttype")===f)&&(!q||card.getAttribute("data-mtsearch").indexOf(q)>-1);
    card.style.display=on?"":"none";if(on)shown++;
  });
  var empty=scope.querySelector("[data-mt-empty]");if(empty)empty.hidden=shown>0;
  var count=scope.querySelector("[data-mt-count]");
  if(count)count.textContent="Showing "+shown+" attempt"+(shown===1?"":"s");
}
function mtFilter(btn){
  var scope=btn.closest(".screen,.w-screen");
  Array.prototype.forEach.call(scope.querySelectorAll("[data-mtfilter]"),function(c){
    var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on?"true":"false");
  });
  mtApply(scope);
}
function mtSearch(inp){mtApply(inp.closest(".screen,.w-screen"))}
function mtSort(sel){
  var scope=sel.closest(".screen,.w-screen"),grid=scope.querySelector("[data-mt-grid]");if(!grid)return;
  var cards=Array.prototype.slice.call(grid.children);
  cards.sort(function(a,b){
    if(sel.value==="high")return (+b.getAttribute("data-mtpct"))-(+a.getAttribute("data-mtpct"));
    if(sel.value==="low")return (+a.getAttribute("data-mtpct"))-(+b.getAttribute("data-mtpct"));
    return (+a.getAttribute("data-mtorder"))-(+b.getAttribute("data-mtorder"));
  });
  cards.forEach(function(c){grid.appendChild(c)});
}
function mtReset(btn){
  var scope=btn.closest(".screen,.w-screen"),inp=scope.querySelector(".mt-tools input");
  if(inp)inp.value="";
  var all=scope.querySelector('[data-mtfilter="all"]');if(all)mtFilter(all);
}

/* Updates data. Backend: GET /updates?exam= returns notices in this
   shape. kind is apply, dates, admit or results; source is the board
   name and sourceUrl the official notice link. Expired windows are
   marked closed, never left looking open. */
var UPDATES=[
 {kind:"dates",exam:"SI Telecom",board:"JKSSB",title:"SI Telecommunication OMR written examination",detail:"Carry your admit card and a valid photo ID. Reach the centre 45 minutes early.",date:"2026-12-23",source:"JKSSB official notice",sourceUrl:""},
 {kind:"apply",exam:"JE Civil",board:"JKSSB",title:"Last date to apply, 458 posts in PWD and Jal Shakti",detail:"Public Works (R&B) and Jal Shakti departments. Complete the form and fee payment before the window closes.",date:"2026-12-29",source:"JKSSB official notice",sourceUrl:""},
 {kind:"apply",exam:"JE Civil",board:"JKSSB",title:"Last date to apply, Junior Engineer (Civil)",detail:"Check your category, documents and fee status on the application portal before submitting.",date:"2026-12-29",source:"JKSSB official notice",sourceUrl:""},
 {kind:"apply",exam:"",board:"JKSSB",title:"Last date to apply, Advt. 04 of 2026, Various Posts",detail:"Various posts across departments. Apply only for posts you are eligible for, one form per post.",date:"2027-01-14",source:"JKSSB official notice",sourceUrl:""},
 {kind:"apply",exam:"",board:"JKSSB",title:"Application window closed",detail:"This window has ended. Turn on alerts so the next notification reaches you on day one.",date:"2026-11-30",closed:true,source:"JKSSB official notice",sourceUrl:""}
];
var UPD_KIND={apply:"Apply",dates:"Exam date",admit:"Admit card",results:"Result"};
function updDays(iso){
  var now=new Date();now.setHours(0,0,0,0);
  var d=new Date(iso+"T00:00:00");
  return Math.round((d-now)/86400000);
}
function updWhen(u){
  if(u.closed)return{label:"Closed",sub:"window ended",cls:""};
  var n=updDays(u.date);
  if(n<0)return{label:"Closed",sub:"date passed",cls:""};
  if(n===0)return{label:"Today",sub:"do not miss it",cls:"urgent"};
  if(n===1)return{label:"Tomorrow",sub:"1 day left",cls:"urgent"};
  return{label:n+" days left",sub:n<=3?"closing soon":n<=10?"apply this week":"plan ahead",cls:n<=3?"urgent":n<=10?"soon":""};
}
function updDateBox(iso){
  var d=new Date(iso+"T00:00:00");
  var mon=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][d.getMonth()];
  var full=d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getFullYear();
  return{mon:mon,day:d.getDate(),full:full};
}
function renderUpdates(){
  if($("mUpdates"))$("mUpdates").innerHTML=updatesHTML("go",false);
  if($("wUpdates"))$("wUpdates").innerHTML=updatesHTML("wGo",true);
}
function updatesHTML(N,web){
  var short=chosenExam?examShort(chosenExam):"";
  var sorted=UPDATES.slice().sort(function(a,b){
    var am=short&&a.exam===short?0:1,bm=short&&b.exam===short?0:1;
    if(am!==bm)return am-bm;
    var ac=a.closed||updDays(a.date)<0?1:0,bc=b.closed||updDays(b.date)<0?1:0;
    if(ac!==bc)return ac-bc;
    return a.date<b.date?-1:1;
  });
  var open=sorted.filter(function(u){return !u.closed&&updDays(u.date)>=0});
  var urgent=open.filter(function(u){return updDays(u.date)<=10}).length;
  var counts={all:sorted.length,mine:0,apply:0,dates:0,admit:0,results:0};
  sorted.forEach(function(u){counts[u.kind]++;if(short&&u.exam===short)counts.mine++});
  var band='<section class="pg-band"><div class="band-row"><div>'
    +'<h3>Exam updates</h3><p>Notifications, last dates, admit cards and results from official JKSSB and JKPSC notices.'
    +(short?" "+esc(short)+" notices are shown first.":" Select your exam and its notices come first.")+'</p></div>'
    +'<div class="band-stats"><span><b>'+open.length+'</b>open now</span><span><b>'+urgent+'</b>due in 10 days</span><span><b>'+(open.length?updDateBox(open[0].date).full:"-")+'</b>next date</span></div>'
    +'</div></section>';
  var chipDefs=[["all","All updates"]];
  if(short)chipDefs.push(["mine","For "+short]);
  chipDefs=chipDefs.concat([["apply","Apply"],["dates","Exam dates"],["admit","Admit cards"],["results","Results"]]);
  var chips=chipDefs.map(function(c,i){
    return '<button class="fchip'+(i===0?" sel":"")+'" data-ufilter="'+c[0]+'" aria-pressed="'+(i===0)+'" onclick="updFilter(this)">'+esc(c[1])+'<span class="n">'+counts[c[0]]+'</span></button>';
  }).join("");
  var tools='<div class="upd-tools"><label class="search-box"><span class="ic-search" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></span>'
    +'<input type="search" placeholder="Search notices, exams, boards" aria-label="Search exam updates" oninput="updSearch(this)"></label>'
    +(short?'':'<button class="btn-sm ghostb" onclick="openExamSheet()">Select my exam</button>')
    +'</div><div class="upd-filters" role="group" aria-label="Filter updates">'+chips+'</div>';
  var cards=sorted.map(function(u){
    var w=updWhen(u),db=updDateBox(u.date),mine=short&&u.exam===short,closed=u.closed||updDays(u.date)<0;
    var action=u.kind==="dates"
      ?'<button class="btn-sm purple upd-act" onclick="'+N+'(\'study\')">Revise for it</button>'
      :closed?'':'<button class="btn-sm purple upd-act" onclick="'+N+'(\'tests\')">Prepare for this exam</button>';
    var src=u.sourceUrl
      ?'<a href="'+esc(u.sourceUrl)+'" target="_blank" rel="noopener">Official notice</a>'
      :'<span>Source: '+esc(u.source)+'</span>';
    return '<article class="upd-card'+(mine?" mine":"")+(closed?" closed":"")+(w.cls?" "+w.cls:"")+'" data-ucat="'+u.kind+'" data-umime="'+(mine?"1":"0")+'" data-usearch="'+esc((u.title+" "+u.board+" "+u.exam+" "+UPD_KIND[u.kind]).toLowerCase())+'">'
      +'<span class="date-box"><span>'+db.mon+'</span><b>'+db.day+'</b></span>'
      +'<div class="upd-main"><div class="upd-tags"><span class="upd-tag '+u.kind+'">'+UPD_KIND[u.kind]+'</span>'
      +(mine?'<span class="upd-tag mine">Your exam</span>':'')
      +(closed?'<span class="upd-tag closed-tag">Closed</span>':'')+'</div>'
      +'<h4>'+esc(u.title)+'</h4><p>'+esc(u.detail)+'</p>'
      +'<div class="upd-src"><span>'+esc(u.board)+(u.exam?" · "+esc(u.exam):"")+'</span><span class="dot"></span><span>'+db.full+'</span><span class="dot"></span>'+src+'</div></div>'
      +'<div class="upd-rail"><span class="upd-when '+w.cls+'"><b>'+w.label+'</b><span>'+w.sub+'</span></span>'+action+'</div></article>';
  }).join("");
  var timeline=open.slice(0,4).map(function(u){
    var w=updWhen(u),db=updDateBox(u.date);
    return '<div class="tl-item '+w.cls+'"><span class="tl-dot"></span><div><b>'+esc(u.title)+'</b><span>'+db.full+' · '+esc(u.board)+'</span></div><span class="tl-when">'+w.label+'</span></div>';
  }).join("");
  var side='<aside class="upd-side">'
    +'<section class="tl-card"><h4>Important dates</h4><p class="sub">Nearest first, so nothing slips past.</p><div class="tl">'+timeline+'</div></section>'
    +'<section class="alerts-card"><h4>Never miss a date</h4><p class="sub">One WhatsApp message per official notice for '+(short?esc(short):"your exam")+': last dates, admit cards and results. No spam.</p>'
    +'<button class="btn-sm purple" onclick="alertsTap(this)">Get exam alerts on WhatsApp</button>'
    +'<button class="btn-sm ghostb manage" onclick="'+N+'(\'profile\')">Manage alert settings</button></section>'
    +'<section class="alerts-card"><h4>Preparing for a different exam?</h4><p class="sub">Switch your exam and updates, tests and PYQs re-filter around it.</p>'
    +'<button class="btn-sm ghostb manage" onclick="'+N+'(\'examselect\')">Browse all exams</button></section></aside>';

  return band+tools+'<div class="upd-layout"><div>'
    +'<div class="upd-sec-head"><h4>'+(short?esc(short)+" first, then everything else":"All notices, nearest date first")+'</h4><span data-upd-count>Showing '+sorted.length+' updates</span></div>'
    +'<div class="upd-list" data-upd-list>'+cards+'</div>'
    +'<div class="upd-empty" data-upd-empty hidden><b>Nothing here yet</b><span data-upd-empty-text>No updates match. Try a different search or filter.</span>'
    +'<br><button class="btn-sm purple" onclick="alertsTap(this)">Get exam alerts on WhatsApp</button></div>'
    +'</div>'+side+'</div>';
}
function updApply(scope){
  var chip=scope.querySelector("[data-ufilter].sel"),f=chip?chip.getAttribute("data-ufilter"):"all";
  var inp=scope.querySelector(".upd-tools input"),q=inp?inp.value.trim().toLowerCase():"",shown=0;
  Array.prototype.forEach.call(scope.querySelectorAll("[data-ucat]"),function(card){
    var on=(f==="all"||(f==="mine"?card.getAttribute("data-umime")==="1":card.getAttribute("data-ucat")===f))
      &&(!q||card.getAttribute("data-usearch").indexOf(q)>-1);
    card.style.display=on?"":"none";if(on)shown++;
  });
  var empty=scope.querySelector("[data-upd-empty]");
  if(empty){
    empty.hidden=shown>0;
    var texts={admit:"No admit card notice right now. When JKSSB or JKPSC releases one, it will appear here with the download date.",results:"No result declared right now. Declared results will appear here with the official notice.",mine:"No open notice for your exam right now. Turn on alerts and the next one reaches you first."};
    var t=empty.querySelector("[data-upd-empty-text]");
    if(t)t.textContent=q?"No updates match your search. Try a different word.":(texts[f]||"No updates match. Try a different search or filter.");
  }
  var count=scope.querySelector("[data-upd-count]");
  if(count)count.textContent="Showing "+shown+" update"+(shown===1?"":"s");
}
function updFilter(btn){
  var scope=btn.closest(".screen,.w-screen");
  Array.prototype.forEach.call(scope.querySelectorAll("[data-ufilter]"),function(c){
    var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on?"true":"false");
  });
  updApply(scope);
}
function updSearch(inp){updApply(inp.closest(".screen,.w-screen"))}

/* pages/Result.dc.html */
function resultHTML(N,web){
  var topics=[["General Knowledge · J&K",72],["Accountancy & Finance",64],["General English",78],["Computer Fundamentals",41],["Reasoning & Maths",69]];
  var review=[
   ["correct","Who wrote Rajatarangini, the chronicle of Kashmir’s kings?","Your answer: Kalhana ✓","Kalhana wrote Rajatarangini in the 12th century, a JKSSB favourite."],
   ["wrong","When did Jammu & Kashmir become a Union Territory?","Your answer: 5 August 2019 · Correct: 31 October 2019","The J&K Reorganisation Act took effect on 31 October 2019."],
   ["skipped","Which is the largest freshwater lake in J&K?","Skipped · Correct: Wular Lake","Wular Lake in Bandipora district is among Asia’s largest freshwater lakes."]
  ];
  return '<div class="guest-only"><section class="pg-band pg-compact"><div class="band-row"><div><h3>Your result</h3>'
  +'<p>Log in to see and save your result, topic-wise analysis, weak topics and rank.</p></div></div></section>'
  +'<div class="card" style="max-width:640px"><h4>Log in to see your analysis</h4><p class="sub">Scores, weak topics and streaks are saved to your dashboard once you log in, free tests stay free either way.</p>'
  +'<div class="foot"><button class="btn-sm purple" style="padding:14px 22px" onclick="openLogin(\'result\')">Log in to see result</button>'
  +'<button class="btn-sm ghostb" style="padding:14px 22px" onclick="openFreeTests('+web+')">Browse free tests</button></div></div></div>'
  +'<div class="member-only">'
  +'<section class="pg-band pg-compact"><div class="band-row"><div><h3>Result · FAA Full Mock Test 1</h3>'
  +'<p>Attempted 18 Dec 2026 · 120 questions · −0.25 per wrong answer</p></div>'
  +'<div class="band-stats"><span><b>86/120</b>score</span><span><b>72%</b>accuracy</span>'
  +'<span><b>120</b>questions</span><span><b>−0.25</b>wrong answer</span></div></div></section>'
  +'<div class="result-top">'
  +'<div class="card" style="text-align:center;align-items:center"><h4 style="align-self:flex-start">Your score</h4><div class="score-ring" style="--p:72;margin:14px auto 10px"><div class="in"><div><b>86/120</b><span>score</span></div></div></div><p class="sub">72% · better than your last mock (+6)</p><p class="card-note">Keep this pace and the next mock should cross 75%.</p></div>'
  +'<div class="card"><h4>Rank</h4><p class="sub">Your rank among everyone who attempted this test.</p><div class="stat3" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="cell"><b>#-</b><span>state rank</span></div><div class="cell"><b>-%</b><span>percentile</span></div></div><p class="card-note" style="text-align:left">Rank and percentile appear once results for this test are declared.</p></div>'
  +'<div class="card"><h4>Attempt summary</h4><p class="sub">120 questions, negative marking applied.</p><div class="stat3" style="margin-top:16px"><div class="cell"><b style="color:#059669">92</b><span>correct</span></div><div class="cell"><b style="color:var(--red)">24</b><span>incorrect</span></div><div class="cell"><b>4</b><span>skipped</span></div></div><div class="foot"><button class="btn-sm purple" onclick="'+N+'(\'player\')">Re-attempt test</button><button class="btn-sm ghostb" onclick="'+N+'(\'revise\')">Revise weak topics</button></div></div>'
  +'</div>'
  +'<div class="card" style="margin-bottom:16px"><h4>Topic-wise breakdown</h4><p class="sub">Weakest first in the revision queue · Computer Fundamentals needs work.</p>'
  +topics.map(function(t,ti){return '<button class="m-row-btn" onclick="openSubject(\''+N+'\','+[0,1,2,3,4][ti]+')"><span class="m-lab"><span>'+t[0]+'</span><span>'+t[1]+'% <span class="go-arr">›</span></span></span><span class="m-bar" style="display:block"><span class="m-fill" style="display:block;width:'+t[1]+'%"></span></span></button>'}).join("")+'</div>'
  +'<div class="app-sec-head"><h4>Review answers</h4><span class="meta-tag">3 answers</span></div>'
  +review.map(function(r){
    var badge=r[0]==="correct"?'<span class="badge b-free">Correct</span>':r[0]==="wrong"?'<span class="badge b-neg">Incorrect</span>':'<span class="badge b-type">Skipped</span>';
    return '<div class="review-item">'+badge+'<h4>'+r[1]+'</h4><p><b>'+r[2]+'</b></p><p style="margin-top:6px">'+r[3]+'</p>'
    +'<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:12px"><button class="btn-sm ghostb" onclick="bookmarkTap(this)">Bookmark</button><button class="btn-sm ghostb" onclick="'+N+'(\'topic\')">Read the topic note</button></div></div>';
  }).join("")
  +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn-sm purple" style="padding:14px 22px" onclick="'+N+'(\'player\')">Re-attempt test</button><button class="btn-sm ghostb" style="padding:14px 22px" onclick="'+N+'(\'revise\')">Revise weak topics</button><button class="btn-sm ghostb" style="padding:14px 22px" onclick="'+N+'(\'mytests\')">All my tests</button></div></div>';
}

/* test player (two instances: m / w). Question 2 is deliberately long
   with a diagram, so the layout is always proven against real papers:
   3+ lines of text, a chart, then the options below it. */
var PLAYER_DIAGRAM_Q={
 tag:"J&K GK · Diagram",
 q:"Study the bar diagram below, which shows how many questions were asked from five J&K GK topics in a previous-year paper. A candidate has revised History and Geography thoroughly, but has not yet touched Polity or Culture. Based only on the diagram, which pair of topics together accounts for the largest share of questions, and therefore deserves the candidate’s next revision session?",
 diagram:'<figure class="q-diagram"><svg viewBox="0 0 640 268" role="img" aria-label="Bar diagram: History 18 questions, Geography 14, Polity 12, Culture 8, Economy 6">'
 +'<text x="0" y="34">History</text><rect x="118" y="14" width="396" height="30" rx="8" fill="#6D28D9"/><text class="d-val" x="526" y="34">18</text>'
 +'<text x="0" y="86">Geography</text><rect x="118" y="66" width="308" height="30" rx="8" fill="#FF9F1C"/><text class="d-val" x="438" y="86">14</text>'
 +'<text x="0" y="138">Polity</text><rect x="118" y="118" width="264" height="30" rx="8" fill="#0E7490"/><text class="d-val" x="394" y="138">12</text>'
 +'<text x="0" y="190">Culture</text><rect x="118" y="170" width="176" height="30" rx="8" fill="#DB2777"/><text class="d-val" x="306" y="190">8</text>'
 +'<text x="0" y="242">Economy</text><rect x="118" y="222" width="132" height="30" rx="8" fill="#059669"/><text class="d-val" x="262" y="242">6</text>'
 +'</svg><figcaption>Questions asked per topic</figcaption></figure>',
 opts:["History + Geography","History + Polity","Geography + Polity","Polity + Culture"],a:0,
 why:"History (18) + Geography (14) = 32 questions, more than any other pair in the diagram."};
var PLAYER_Q=[QUIZ[0],PLAYER_DIAGRAM_Q].concat(QUIZ.slice(1),[
 {tag:"Accountancy",q:"In double-entry bookkeeping, every debit has a corresponding…",opts:["Credit","Journal entry","Ledger folio","Trial balance"],a:0,why:"Every debit has an equal and opposite credit, the core of double entry."},
 {tag:"Computer Fundamentals",q:"Which of these is an input device?",opts:["Monitor","Printer","Keyboard","Speaker"],a:2,why:"A keyboard sends data into the computer; the others are output devices."},
 {tag:"General English",q:"Choose the correctly spelt word:",opts:["Occassion","Occasion","Ocassion","Occation"],a:1,why:"“Occasion”, double c, single s."},
 {tag:"Reasoning",q:"If 2, 6, 12, 20, … what comes next?",opts:["28","30","32","36"],a:1,why:"Differences grow by 2: +4, +6, +8, +10 → 30."},
 {tag:"J&K GK · Geography",q:"The Chenab river is formed by the confluence of which two streams?",opts:["Chandra and Bhaga","Jhelum and Lidder","Ravi and Beas","Sind and Kishanganga"],a:0,why:"Chandra + Bhaga join at Tandi to form the Chenab."}
]);
var players={};
var playerTitle="FAA Full Mock Test 2";
/* sections in paper order: label + first question index in the sample set */
var PLAYER_SECTIONS=[["J&K GK",0],["Accountancy",6],["Computer",7],["English",8],["Reasoning",9]];
function playerSectionOf(i){
  var tag=PLAYER_Q[i].tag;
  if(tag.indexOf("J&K GK")===0)return "J&K GK";
  if(tag.indexOf("Accountancy")===0)return "Accountancy";
  if(tag.indexOf("Computer")===0)return "Computer";
  if(tag.indexOf("General English")===0)return "English";
  return "Reasoning";
}
/* pages/Player.dc.html, the full test player every Start/Attempt opens */
function playerHTML(N,web,p){
  return '<div class="player-focus'+(web?" is-web":"")+'">'
  +'<div class="player-floatbar"><div class="pf-row">'
  +'<div class="pf-title"><b id="'+p+'Title">FAA Full Mock Test 2</b><small>−0.25 / wrong · <span class="member-only">answers auto-save</span><span class="guest-only">log in to save answers</span></small></div>'
  +'<div class="player-sections" id="'+p+'Sections" role="tablist" aria-label="Test sections"></div>'
  +'<span class="timer" id="'+p+'Timer" role="timer" aria-label="Time left">10:00</span>'
  +(web?"":'<button class="pf-palette" id="'+p+'PalBtn" aria-label="Question palette" aria-expanded="false" onclick="playerPalette(\''+p+'\',this)">▦</button>')
  +'</div>'
  +'<div class="q-progress" aria-hidden="true"><div id="'+p+'Bar" style="width:9%"></div></div></div>'
  /* fixed frame: question scrolls in .q-scroll below the bar, actions
     pinned under it, palette rail beside (desktop), nothing overlays text */
  +'<div class="player-body"><div class="player-main">'
  +'<div class="q-scroll" id="'+p+'Scroll" tabindex="0" aria-label="Question and options">'
  +'<div class="q-card" id="'+p+'Card"><div class="q-card-head"><span class="qtag" id="'+p+'Tag"></span>'
  +'<button class="q-clear" onclick="playerClear(\''+p+'\')" id="'+p+'ClearBtn">Clear response</button></div>'
  +'<h4 id="'+p+'Text"></h4><div id="'+p+'Diagram"></div><div id="'+p+'Opts"></div></div>'
  +(web?"":'<aside class="card palette-drawer" id="'+p+'Drawer"><div class="pal-head"><h4>Question palette</h4><span class="pal-current"><i></i>Current question</span></div><div class="pal-counts" id="'+p+'PalCount"></div>'
  +'<div class="palette" id="'+p+'Palette"></div></aside>')
  +'</div>'
  +'<div class="player-actions">'
  +'<button class="btn-sm ghostb" id="'+p+'PrevBtn" onclick="playerNav(\''+p+'\',-1)">Prev</button>'
  +'<div class="pa-right"><button class="btn-sm ghostb" onclick="playerMark(\''+p+'\')" id="'+p+'MarkBtn" aria-label="Mark for review">Mark</button>'
  +'<button class="btn-sm purple" onclick="playerNav(\''+p+'\',1)" id="'+p+'NextBtn">Save &amp; next</button>'
  /* one Submit only: mobile floats it here; desktop uses the palette rail */
  +(web?"":'<button class="btn-sm" style="background:var(--saffron);color:#0B2856" onclick="playerAskSubmit(\''+p+'\')">Submit</button>')+'</div></div>'
  +'</div>'
  +(web?'<aside class="card player-side"><div class="pal-head"><h4>Question palette</h4><span class="pal-current"><i></i>Current question</span></div><div class="pal-counts" id="'+p+'PalCount"></div>'
  +'<div class="palette" id="'+p+'Palette"></div>'
  +'<div class="foot"><button class="btn-sm" style="background:var(--saffron);color:#0B2856;width:100%" onclick="playerAskSubmit(\''+p+'\')">Submit test</button></div></aside>':"")
  +'</div>'
  /* submit confirmation: popup over a blurred backdrop, never inline */
  +'<div class="submit-overlay" id="'+p+'Confirm" onclick="if(event.target===this)playerCloseSubmit(\''+p+'\')">'
  +'<div class="submit-popup" role="dialog" aria-modal="true" aria-labelledby="'+p+'ConfirmTitle">'
  +'<button class="submit-x" onclick="playerCloseSubmit(\''+p+'\')" aria-label="Close">✕</button>'
  +'<h4 id="'+p+'ConfirmTitle">Submit this test?</h4>'
  +'<p id="'+p+'ConfirmText"></p>'
  +'<div class="submit-stats" id="'+p+'ConfirmStats"></div>'
  +'<div class="submit-acts"><button class="btn-sm mint" onclick="playerSubmit(\''+p+'\',\''+N+'\')">Yes, submit &amp; see result</button>'
  +'<button class="btn-sm ghostb" id="'+p+'KeepBtn" onclick="playerCloseSubmit(\''+p+'\')">Keep answering</button></div>'
  +'</div></div>'
  /* enlarged diagram: tap the small inline diagram to see it full size */
  +'<div class="diagram-overlay" id="'+p+'DiagramZoom" onclick="if(event.target===this)playerCloseDiagram(\''+p+'\')">'
  +'<div class="diagram-popup" role="dialog" aria-modal="true" aria-label="Enlarged diagram">'
  +'<button class="diagram-x" onclick="playerCloseDiagram(\''+p+'\')" aria-label="Close enlarged diagram">✕</button>'
  +'<div id="'+p+'DiagramZoomBody"></div>'
  +'</div></div>'
  +'</div>';
}
function playerInit(p,autostart){
  if(players[p]&&players[p].timer)clearInterval(players[p].timer);
  players[p]={i:0,ans:{},marked:{},visited:{0:true},left:600,timer:null,started:!!autostart};
  var t=$(p+"Title");if(t)t.textContent=playerTitle;
  playerCloseSubmit(p,true);
  playerRender(p);
  if(!autostart)return;
  players[p].timer=setInterval(function(){
    var st=players[p];if(!st)return;
    if(st.left>0)st.left--;
    var el=$(p+"Timer");if(!el)return;
    var m=Math.floor(st.left/60),sec=st.left%60;
    el.textContent=(m<10?"0":"")+m+":"+(sec<10?"0":"")+sec;
    el.classList.toggle("low",st.left<60);
    if(st.left===0){clearInterval(st.timer);st.timer=null;toast("Time up, submit to see your result");playerAskSubmit(p)}
  },1000);
}
/* Every Start / Attempt / Join / daily-quiz button lands here. */
function startPlayer(title){
  if(title)playerTitle=title;
  else if(typeof chosenExam!=="undefined"&&chosenExam)playerTitle=examShort(chosenExam)+" · Full Mock Test 1";
  else playerTitle="FAA Full Mock Test 2";
  playerInit("mP",true);playerInit("wP",true);
  routeTo("player");
}
/* Direct #/player or dashboard Resume: start the clock if it never started. */
function ensurePlayerStarted(){
  if(!players.mP||!players.wP)return;
  if(!players.mP.started&&!players.wP.started){playerInit("mP",true);playerInit("wP",true)}
}
function playerRender(p){
  var st=players[p];if(!st)return;
  var item=PLAYER_Q[st.i];
  st.visited[st.i]=true;
  var sec=playerSectionOf(st.i);
  var secEl=$(p+"Sections");
  if(secEl)secEl.innerHTML=PLAYER_SECTIONS.map(function(x){
    var total=PLAYER_Q.filter(function(_,i){return playerSectionOf(i)===x[0]}).length;
    var done=PLAYER_Q.filter(function(_,i){return playerSectionOf(i)===x[0]&&st.ans[i]!==undefined}).length;
    return '<button role="tab" aria-selected="'+(x[0]===sec)+'" class="'+(x[0]===sec?"sel":"")+'" onclick="playerJump(\''+p+'\','+x[1]+')">'+x[0]+'<small>'+done+"/"+total+"</small></button>";
  }).join("");
  if(secEl){var sel=secEl.querySelector("button.sel");if(sel)secEl.scrollLeft=Math.max(0,sel.offsetLeft-(secEl.clientWidth-sel.offsetWidth)/2)}
  $(p+"Tag").textContent="Question "+(st.i+1)+" of "+PLAYER_Q.length+" · "+item.tag;
  $(p+"Text").textContent=item.q;
  var dg=$(p+"Diagram");if(dg){dg.innerHTML=item.diagram||"";dg.style.display=item.diagram?"":"none";
    var fig=dg.querySelector(".q-diagram");
    if(fig){fig.setAttribute("tabindex","0");fig.setAttribute("role","button");fig.setAttribute("aria-label","Enlarge diagram");
      fig.addEventListener("click",function(){playerZoomDiagram(p)});
      fig.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();playerZoomDiagram(p)}})}}
  $(p+"Bar").style.width=((st.i+1)/PLAYER_Q.length*100)+"%";
  $(p+"Opts").innerHTML=item.opts.map(function(o,i){
    var sel=st.ans[st.i]===i;
    return '<button class="q-opt'+(sel?" correct":"")+'" aria-pressed="'+sel+'" onclick="playerPick(\''+p+'\','+i+')">'+String.fromCharCode(65+i)+". "+o+(sel?" ✓":"")+"</button>";
  }).join("");
  var prev=$(p+"PrevBtn");if(prev){prev.disabled=st.i===0;prev.style.opacity=st.i===0?".45":"1"}
  var clr=$(p+"ClearBtn");if(clr){var has=st.ans[st.i]!==undefined;clr.disabled=!has;clr.style.opacity=has?"1":".45"}
  $(p+"MarkBtn").textContent=st.marked[st.i]?"Marked":"Mark";
  $(p+"NextBtn").textContent=st.i===PLAYER_Q.length-1?"Review & submit":"Save & next";
  var answered=Object.keys(st.ans).length,marked=Object.keys(st.marked).filter(function(k){return st.marked[k]}).length;
  var notVisited=PLAYER_Q.filter(function(_,i){return !st.visited[i]}).length;
  $(p+"PalCount").innerHTML='<span><i style="background:#047857"></i><b>'+answered+'</b> Answered</span>'
    +'<span><i style="background:#7C3AED"></i><b>'+marked+'</b> Marked</span>'
    +'<span><i style="background:var(--tint-saffron);border:1.5px solid var(--line-saffron)"></i><b>'+(PLAYER_Q.length-answered-notVisited)+'</b> Not answered</span>'
    +'<span><i style="background:var(--surface-2);border:1.5px solid var(--line)"></i><b>'+notVisited+'</b> Not visited</span>';
  var palEl=$(p+"Palette"),palRows=Math.ceil(PLAYER_Q.length/5);
  palEl.style.maxHeight=(palRows*36+(palRows-1)*6)+"px";
  palEl.innerHTML=PLAYER_Q.map(function(_,i){
    var cls="pal-btn"+(st.marked[i]?" marked":st.ans[i]!==undefined?" answered":st.visited[i]?" visited":" notvisited")+(i===st.i?" current":"");
    var state=st.marked[i]?"marked for review":st.ans[i]!==undefined?"answered":st.visited[i]?"not answered":"not visited";
    return '<button class="'+cls+'" onclick="playerJump(\''+p+'\','+i+')" aria-label="Go to question '+(i+1)+", "+state+'">'+(i+1)+"</button>";
  }).join("");
}
function playerPick(p,i){players[p].ans[players[p].i]=i;playerRender(p)}
function playerClear(p){var st=players[p];delete st.ans[st.i];playerRender(p);toast("Response cleared")}
function playerMark(p){var st=players[p];st.marked[st.i]=!st.marked[st.i];playerRender(p);toast(st.marked[st.i]?"Marked for review, purple in the palette":"Mark removed")}
function playerPalette(p,btn){
  var d=$(p+"Drawer");if(!d)return;
  var open=d.classList.toggle("open");
  if(btn)btn.setAttribute("aria-expanded",open?"true":"false");
  if(open){var sc=$(p+"Scroll");if(sc)sc.scrollTo({top:d.offsetTop-8,behavior:"smooth"})}
}
/* tap-to-enlarge: clone the diagram into the popup and fit it to the
   screen from its viewBox, so width and height scale together and the
   aspect ratio stays exact at any size */
function playerZoomDiagram(p){
  var src=$(p+"Diagram"),ov=$(p+"DiagramZoom"),body=$(p+"DiagramZoomBody");
  if(!src||!ov||!body||!src.innerHTML)return;
  body.innerHTML=src.innerHTML;
  var svg=body.querySelector("svg");
  if(svg&&svg.viewBox&&svg.viewBox.baseVal&&svg.viewBox.baseVal.width>0){
    var vb=svg.viewBox.baseVal;
    var maxW=Math.min(900,window.innerWidth-72),maxH=Math.max(200,window.innerHeight*0.76);
    var scale=Math.min(maxW/vb.width,maxH/vb.height);
    svg.style.width=Math.round(vb.width*scale)+"px";
    svg.style.height=Math.round(vb.height*scale)+"px";
  }
  ov.classList.add("open");document.body.classList.add("pf-lock");
  var x=ov.querySelector(".diagram-x");if(x)x.focus();
}
function playerCloseDiagram(p){
  var ov=$(p+"DiagramZoom");if(!ov)return;
  ov.classList.remove("open");document.body.classList.remove("pf-lock");
}
document.addEventListener("keydown",function(e){
  if(e.key!=="Escape")return;
  var open=document.querySelector(".diagram-overlay.open");
  if(open){open.classList.remove("open");document.body.classList.remove("pf-lock")}
});
function playerFocusQ(p){
  /* new question starts at the top of its own scroll area, the bar is in
     flow above it, so the first line is always fully visible */
  var sc=$(p+"Scroll");if(!sc)return;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  sc.scrollTo({top:0,behavior:reduce?"auto":"smooth"});
}
function playerJump(p,i){
  players[p].i=i;playerRender(p);
  var d=$(p+"Drawer");
  if(d&&d.classList.contains("open")){d.classList.remove("open");var b=$(p+"PalBtn");if(b)b.setAttribute("aria-expanded","false")}
  playerFocusQ(p);
}
function playerNav(p,d){
  var st=players[p];
  if(d>0&&st.i===PLAYER_Q.length-1){playerAskSubmit(p);return}
  st.i=Math.max(0,Math.min(PLAYER_Q.length-1,st.i+d));playerRender(p);playerFocusQ(p);
}
function playerAskSubmit(p){
  playerCloseDiagram(p);
  var st=players[p],answered=Object.keys(st.ans).length;
  var marked=Object.keys(st.marked).filter(function(k){return st.marked[k]}).length;
  var notVisited=PLAYER_Q.filter(function(_,i){return !st.visited[i]}).length;
  $(p+"ConfirmText").textContent="You have answered "+answered+" of "+PLAYER_Q.length+" questions"
    +(marked?(", with "+marked+" marked for review"):"")
    +(notVisited?(", and "+notVisited+" not visited yet"):"")
    +". Unanswered questions score 0; wrong answers lose 0.25.";
  $(p+"ConfirmStats").innerHTML='<div class="cell"><b>'+answered+"/"+PLAYER_Q.length+'</b><span>Answered</span></div>'
    +'<div class="cell"><b>'+marked+'</b><span>Marked</span></div>'
    +'<div class="cell"><b>'+notVisited+'</b><span>Not visited</span></div>';
  st.opener=document.activeElement;
  $(p+"Confirm").classList.add("open");
  document.body.classList.add("pf-lock");
  var keep=$(p+"KeepBtn");if(keep)keep.focus();
}
function playerCloseSubmit(p,noFocus){
  var ov=$(p+"Confirm");if(!ov||!ov.classList.contains("open"))return;
  ov.classList.remove("open");
  if(!document.querySelector(".submit-overlay.open"))document.body.classList.remove("pf-lock");
  var st=players[p];
  if(!noFocus&&st&&st.opener&&document.contains(st.opener))st.opener.focus();
  if(st)st.opener=null;
}
/* Esc closes the submit popup; Tab stays inside it while it is open */
document.addEventListener("keydown",function(e){
  var ov=document.querySelector(".submit-overlay.open");if(!ov)return;
  var p=ov.id.replace(/Confirm$/,"");
  if(e.key==="Escape"){playerCloseSubmit(p);return}
  if(e.key!=="Tab")return;
  var f=ov.querySelectorAll("button");
  if(!f.length)return;
  var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
function playerSubmit(p,N){
  playerCloseSubmit(p,true);
  if(players[p].timer)clearInterval(players[p].timer);
  players[p].started=false;
  if(memberOn&&typeof pushUserNotification==="function")
    pushUserNotification({id:"result-"+Date.now(),type:"activity",title:"Your result is ready",
      text:playerTitle+" · analysis, rank and weak topics are waiting.",route:"result"});
  toast(memberOn?"Submitted, analysis, rank and weak topics ready":"Submitted, log in to see your analysis, rank and weak topics");
  if(N==="wGo")wGo("result");else go("result");
}

/* study: subjects -> subject -> topic, revise (premium redesign) */
var SUBJECTS=[
 ["General Knowledge · J&K","History, geography & current J&K, the marks every paper repeats",72,"var(--lilac2)","J&K"],
 ["Accountancy & Finance","Journal entries to final accounts, step by step",45,"var(--tint-saffron2)","₹"],
 ["General English","Grammar, vocabulary & comprehension strategy",63,"var(--tint-blue)","Aa"],
 ["Computer Fundamentals","Hardware basics to MS Office essentials",28,"var(--tint-red2)","⌨"],
 ["Reasoning & Maths","Series, percentages & data interpretation",57,"var(--tint-mint2)","∑"],
 ["Indian Polity","Constitution, articles & local bodies",51,"var(--tint-pink)","§"]
];
var SUBJECT_META=[
 {grad:"#12315F",icon:"mountain",tag:"JKSSB · JKPSC"},
 {grad:"#8A4B12",icon:"calc",tag:"FAA core"},
 {grad:"#0C4A6E",icon:"book",tag:"All exams"},
 {grad:"#7A2440",icon:"monitor",tag:"JKSSB"},
 {grad:"#064E3B",icon:"chart",tag:"All exams"},
 {grad:"#3B2A6B",icon:"scale",tag:"JKPSC · JKSSB"}
];
var SUBJ_TOPICS=[
 [["Dogra period & Maharaja Hari Singh",72,"18 notes · 2 decks"],["Rajatarangini & ancient Kashmir",84,"12 notes · 1 deck"],["J&K Reorganisation Act 2019",66,"9 notes · 1 deck"],["Districts, rivers & lakes of J&K",58,"14 notes · 2 decks"],["Freedom movement in J&K",41,"10 notes · 1 deck"]],
 [["Journal entries & ledger",34,"16 notes · 2 decks"],["Trial balance & rectification",52,"11 notes · 1 deck"],["Depreciation",61,"8 notes · 1 deck"],["Final accounts",47,"14 notes · 2 decks"],["Partnership & company basics",39,"12 notes · 1 deck"]],
 [["Grammar, tenses & voice",68,"15 notes · 2 decks"],["Vocabulary & one-word substitution",59,"20 notes · 3 decks"],["Comprehension strategy",71,"6 notes · 1 deck"],["Error spotting",55,"9 notes · 1 deck"]],
 [["Input / output devices",28,"7 notes · 1 deck"],["MS Word & Excel essentials",44,"12 notes · 2 decks"],["Internet & email basics",63,"6 notes · 1 deck"],["Operating systems",36,"8 notes · 1 deck"]],
 [["Number series",57,"10 notes · 1 deck"],["Percentages & ratio",62,"12 notes · 2 decks"],["Data interpretation",49,"9 notes · 1 deck"],["Coding-decoding",66,"8 notes · 1 deck"]],
 [["Fundamental Rights (Articles 12-35)",51,"14 notes · 2 decks"],["Parliament & state legislature",58,"11 notes · 1 deck"],["Panchayati Raj & local bodies",64,"8 notes · 1 deck"],["Constitutional amendments",43,"9 notes · 1 deck"]]
];
function sIcon(k){
 var p={
  mountain:'<path d="M3 19 9.5 7l4 6 2.8-3.6L21 19z"/><circle cx="17.5" cy="5.5" r="1.8"/>',
  calc:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9.5 12h.01M12 12h.01M14.5 12h.01M9.5 15.5h.01M12 15.5h.01M14.5 15.5h.01"/>',
  book:'<path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 1 2-2h13"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  scale:'<path d="M12 3v18M6 21h12M12 6H5m7 0h7M5 6l-2.5 6a3.6 3.6 0 0 0 5 0zM19 6l-2.5 6a3.6 3.6 0 0 0 5 0z"/>',
  cards:'<rect x="4" y="7" width="14" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  revise:'<path d="M3 12a9 9 0 1 0 2.6-6.4M3 4v5h5"/>',
  play:'<rect x="3" y="5" width="18" height="13" rx="3"/><path d="M10.5 9.5 15 12l-4.5 2.5z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  check:'<path d="M4 12.5 9.5 18 20 6.5"/>',
  pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'
 };
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(p[k]||p.book)+'</svg>';
}
function sStatus(pct){
 if(pct>=70)return["done","✓ Mastered"];
 if(pct>=50)return["mid","In progress"];
 return["weak","Needs work"];
}
function subjMasteryHTML(pct,cap){
 return '<div class="subj-mastery member-only"><div class="lab"><span>Mastery</span><b>'+pct+'%</b></div>'
 +'<div class="track" role="img" aria-label="Mastery '+pct+' percent"><i style="width:'+pct+'%"></i></div>'
 +(cap?'<span class="cap">'+cap+'</span>':"")+'</div>'
 +'<div class="subj-guest guest-only"><p>Log in to track your mastery, weak topics and streak.</p>'
 +'<button onclick="openLogin(\'dashboard\')">Log in</button></div>';
}
function sRing(pct,big){
 return '<span class="ring'+(big?" big":"")+'" style="--p:'+pct+'" role="img" aria-label="Mastery '+pct+' percent"><span class="in">'+pct+'%</span></span>';
}
function subjectCardHTML(N,s,si){
 var m=SUBJECT_META[si],topics=SUBJ_TOPICS[si];
 var notes=topics.reduce(function(a,t){return a+parseInt(t[2],10)},0);
 var decks=topics.reduce(function(a,t){var d=t[2].match(/(\d+) deck/);return a+(d?parseInt(d[1],10):0)},0);
 var st=sStatus(s[2]);
 return '<button class="subject-card" data-study-item data-mastery="'+s[2]+'" data-search="'+(s[0]+" "+s[1]+" "+topics.map(function(t){return t[0]}).join(" ")).toLowerCase()+'" onclick="openSubject(\''+N+'\','+si+')">'
 +'<span class="sc-head" style="background:'+m.grad+'"><span class="ic">'+sIcon(m.icon)+'</span><span class="glyph" aria-hidden="true">'+s[4]+'</span></span>'
 +'<span class="sc-body"><h5>'+s[0]+'</h5><span class="desc">'+s[1]+'</span>'
 +'<span class="meta"><span>'+topics.length+' topics</span><span>'+notes+' notes</span><span>'+decks+' decks</span><span>'+m.tag+'</span></span>'
 +'<span class="sc-foot member-only member-flex">'+sRing(s[2])+'<span class="lab"><b>'+st[1]+'</b><span>Mastery · updates after tests</span></span><span class="go">Open</span></span>'
 +'<span class="sc-foot guest-only"><span class="guest-ring" aria-hidden="true">'+sIcon(m.icon)+'</span><span class="lab"><b>Start learning</b><span>Log in to track mastery</span></span><span class="go">Open</span></span>'
 +'</span></button>';
}
function subjectsHTML(N,web){
 return '<div class="subject-cards">'+SUBJECTS.map(function(s,si){return subjectCardHTML(N,s,si)}).join("")+'</div>';
}
/* pages/Subject.dc.html · Study home */
function studyHTML(N,web){
 var chips=[["all","All subjects"],["weak","Needs work"],["mid","In progress"],["done","Strong"]];
 return '<div class="study-page '+(web?"is-web":"is-mobile")+'" data-study-filter="all">'
 /* hero */
 +'<section class="study-hero"><div class="study-hero-in"><div>'
 +'<div class="study-pills"><span class="study-live-pill"><i></i>458 notes live</span><span class="study-pill">96 flashcard decks</span><span class="study-pill">English &amp; Urdu</span></div>'
 +'<p class="study-stats-line"><b>458 notes</b> · 96 decks · English &amp; Urdu</p>'
 +'<h3>Study notes that read like <em>the exam asks</em></h3>'
 +'<p class="study-sub">Topic-wise notes, flashcards and practice for JKSSB, JKPSC and J&amp;K Police, organised by syllabus, so every session moves a topic from “seen” to “scored”.</p>'
 +'<div class="study-search"><label class="box">'+sIcon("search")
 +'<input type="search" placeholder="Search notes, topics, subjects…" aria-label="Search notes and topics" data-study-search oninput="studySearch(this)"></label>'
 +'<button class="find" onclick="studySearchBtn(this)">Search</button></div>'
 +'<div class="study-chips member-only member-flex" role="group" aria-label="Filter subjects by mastery">'
 +chips.map(function(c){return '<button class="study-chip'+(c[0]==="all"?" sel":"")+'" data-study-chip="'+c[0]+'" aria-pressed="'+(c[0]==="all")+'" onclick="studyChip(this)">'+c[1]+'</button>'}).join("")
 +'</div>'
 +'<div class="study-chips guest-only" role="group" aria-label="Filter subjects">'
 +'<button class="study-chip sel" data-study-chip="all" aria-pressed="true" onclick="studyChip(this)">All subjects</button>'
 +'<button class="study-chip" onclick="openLogin(\'dashboard\')">Log in to track mastery</button>'
 +'</div>'
 +'<p class="study-count" data-study-count aria-live="polite"><b>6 subjects</b> · 458 notes · 96 decks</p></div>'
 +'<aside class="study-hero-card member-hero-card"><span class="badge b-best">Today’s revision</span>'
 +'<h4>24 flashcards due</h4><p>J&amp;K GK, Polity and Accountancy, spaced repetition picked today’s set from your weak topics.</p>'
 +'<div class="study-stat3"><div class="cell"><b>458</b><span>NOTES</span></div><div class="cell"><b>96</b><span>DECKS</span></div><div class="cell"><b>6</b><span>SUBJECTS</span></div></div>'
 +'<div class="row"><button class="btn-sm purple" style="padding:13px 20px" onclick="openFlashcards(\''+N+'\',0)">Revise now</button>'
 +'<button class="btn-sm ghostb" style="padding:13px 20px" onclick="'+N+'(\'revise\')">Revise queue</button></div><p style="margin-top:12px;font-size:12.5px">Next set tomorrow · 7 AM · weak topics first</p></aside>'
 +'<aside class="study-hero-card guest-only"><span class="badge b-best">Start free</span>'
 +'<h4>96 flashcard decks, ready to flip</h4><p>J&amp;K GK, Polity and Accountancy, log in and spaced repetition will queue your due cards and weak topics for you.</p>'
 +'<div class="study-stat3"><div class="cell"><b>458</b><span>NOTES</span></div><div class="cell"><b>96</b><span>DECKS</span></div><div class="cell"><b>6</b><span>SUBJECTS</span></div></div>'
 +'<div class="row"><button class="btn-sm purple" style="padding:13px 20px" onclick="openFlashcards(\''+N+'\',0)">Flip flashcards</button>'
 +'<button class="btn-sm ghostb" style="padding:13px 20px" onclick="openLogin(\'dashboard\')">Log in to track progress</button></div><p style="margin-top:12px;font-size:12.5px">Free to read and flip, no signup needed to start</p></aside>'
 +'</div></section>'
 /* search results (topics) */
 +'<section class="study-results" data-study-results aria-live="polite"></section>'
 /* mid row: continue + ways to study (left) beside the revise queue (right),
    so the left column is fully used and both columns end flush */
 +'<div class="study-mid"><div class="study-mid-main">'
 /* continue reading (member) */
 +'<section class="study-continue member-only"><div class="study-thumb" aria-hidden="true">'
 +'<svg class="art" viewBox="0 0 104 72" preserveAspectRatio="xMidYMid slice"><path d="M0 52 L24 26 L42 44 L62 18 L84 46 L104 30 L104 72 L0 72 Z" fill="rgba(11,40,86,.45)"/><circle cx="84" cy="15" r="8" fill="#FF9F1C"/></svg>'
 +'<button class="play" onclick="openReader(\''+N+'\',0,0)" aria-label="Resume reading Dogra period">'+sIcon("book")+'</button></div>'
 +'<div class="grow"><span class="badge b-exam">Continue reading</span>'
 +'<h4>J&amp;K History · Dogra period &amp; Maharaja Hari Singh</h4><p>Note 12 of 18 in this topic* · timeline, key points and facts box</p>'
 +'<div class="study-progress"><div class="lab"><span>Topic read</span><span>67%</span></div>'+mBar(67)+'</div></div>'
 +'<button class="btn-sm purple" style="padding:14px 22px" onclick="openReader(\''+N+'\',0,0)">Resume reading</button></section>'
 /* guest start */
 +'<section class="study-guest guest-only"><div class="study-thumb" aria-hidden="true">'
 +'<svg class="art" viewBox="0 0 104 72" preserveAspectRatio="xMidYMid slice"><path d="M0 52 L24 26 L42 44 L62 18 L84 46 L104 30 L104 72 L0 72 Z" fill="rgba(11,40,86,.45)"/><circle cx="84" cy="15" r="8" fill="#2EE6A8"/></svg>'
 +'<button class="play" onclick="openReader(\''+N+'\',0,0)" aria-label="Start reading Dogra period free">'+sIcon("book")+'</button></div>'
 +'<div class="grow"><span class="badge b-free">Start free</span>'
 +'<h4>Start with the topic JKSSB repeats most</h4><p>Dogra period &amp; Maharaja Hari Singh, timeline, key points and a facts box. No signup to read.</p></div>'
 +'<button class="btn-sm mint" style="padding:14px 22px" onclick="openReader(\''+N+'\',0,0)">Read free</button></section>'
 /* quick actions */
 +'<section><div class="study-sec-head"><h4>Ways to study</h4><p>Notes, cards, practice, one library</p></div>'
 +'<div class="study-quick" style="margin-top:16px">'
 +'<button class="quick-tile" onclick="openSubject(\''+N+'\',0)"><span class="ic" style="background:var(--lilac2);color:var(--purple-text)">'+sIcon("book")+'</span><b>Notes</b><span>458 notes · topic-wise, English &amp; Urdu</span><span class="go">Browse notes</span></button>'
 +'<button class="quick-tile" onclick="openFlashcards(\''+N+'\',0)"><span class="ic" style="background:var(--tint-saffron2);color:var(--saffron-d)">'+sIcon("cards")+'</span><b>Flashcards</b><span>96 decks · spaced repetition</span><span class="go">Flip cards</span></button>'
 +'<button class="quick-tile member-only member-flex" onclick="'+N+'(\'revise\')"><span class="ic" style="background:var(--tint-blue);color:#0284C7">'+sIcon("revise")+'</span><b>Revise queue</b><span>Due cards &amp; weak topics</span><span class="go">Open queue</span></button>'
 +'<button class="quick-tile guest-only" onclick="'+N+'(\'revise\')"><span class="ic" style="background:var(--tint-blue);color:#0284C7">'+sIcon("revise")+'</span><b>Revise queue</b><span>Log in to see due cards</span><span class="go">How it works</span></button>'
 +'<button class="quick-tile" onclick="'+N+'(\'courses\')"><span class="ic" style="background:var(--tint-mint2);color:var(--mint-d)">'+sIcon("play")+'</span><b>Courses</b><span>1 live · ₹400 · 3 coming soon</span><span class="go">View courses</span></button>'
 +'</div></section>'
 +'</div>'
 +'<aside class="study-revise-card member-only member-flex"><span class="tag">Revise queue</span>'
 +'<h4>24 cards due today · 2 weak topics</h4>'
 +'<p>Spaced repetition picked today’s set from your weak topics, ten focused minutes beats an hour of rereading.</p>'
 +'<div class="study-revise-stats"><div class="cell"><b>24</b><span>DUE</span></div><div class="cell"><b>9</b><span>SAVED</span></div><div class="cell"><b>2</b><span>WEAK</span></div></div>'
 +'<div class="study-weak-list">'
 +'<button onclick="openSubject(\''+N+'\',3)"><span>Computer Fundamentals</span><b>28%</b></button>'
 +'<button onclick="openSubject(\''+N+'\',1)"><span>Accountancy, journal entries</span><b>34%</b></button>'
 +'</div>'
 +'<div class="revise-streak"><b>6-day streak</b><span>10 focused minutes today keeps it alive, 3 of 5 days this week.</span><div class="track"><i style="width:60%"></i></div></div>'
 +'<div class="acts"><button class="solid" onclick="openFlashcards(\''+N+'\',0)">Start revision</button>'
 +'<button class="ghost" onclick="'+N+'(\'revise\')">Full queue</button></div></aside>'
 +'<aside class="study-revise-card guest-only"><span class="tag">Revise queue</span>'
 +'<h4>Log in to build your revise queue</h4>'
 +'<p>Due flashcards, bookmarked questions and weak topics collect here automatically, ten focused minutes beats an hour of rereading.</p>'
 +'<div class="study-revise-stats"><div class="cell"><b>96</b><span>DECKS</span></div><div class="cell"><b>458</b><span>NOTES</span></div><div class="cell"><b>6</b><span>SUBJECTS</span></div></div>'
 +'<div class="study-weak-list">'
 +'<button onclick="openSubject(\''+N+'\',3)"><span>Computer Fundamentals</span><b>Start</b></button>'
 +'<button onclick="openSubject(\''+N+'\',1)"><span>Accountancy, journal entries</span><b>Start</b></button>'
 +'</div>'
 +'<div class="revise-streak"><b>Build a streak</b><span>Log in and daily revision keeps your streak, weak topics and due cards in one queue.</span></div>'
 +'<div class="acts"><button class="solid" onclick="openLogin(\'dashboard\')">Log in to track progress</button>'
 +'<button class="ghost" onclick="openFlashcards(\''+N+'\',0)">Flip flashcards free</button></div></aside>'
 +'</div>'
 /* subjects */
 +'<section data-study-subjects><div class="study-sec-head"><h4 data-study-subjects-title>Subjects</h4><button class="btn-sm ghostb" onclick="'+N+'(\'syllabus\')">Full syllabus</button><p><span class="member-only">Full library is 458 notes &amp; 96 decks · mastery updates after every test</span><span class="guest-only">Full library is 458 notes &amp; 96 decks · log in to track mastery</span></p></div>'
 +'<div style="margin-top:16px">'+subjectsHTML(N,web)+'</div></section>'
 /* empty */
 +'<section class="study-empty" data-study-empty><div class="ic">'+sIcon("search")+'</div>'
 +'<h4 data-study-empty-title>Nothing matches yet</h4>'
 +'<p>Try a topic name like “Dogra”, “journal” or “articles”, or browse a subject below. New notes join the 458-note library as they are written.</p>'
 +'<div class="actions"><button class="btn-sm purple" style="padding:13px 22px" onclick="studyClear(this)">Show all subjects</button>'
 +'<button class="btn-sm ghostb" style="padding:13px 22px" onclick="openFlashcards(\''+N+'\',0)">Open flashcards</button></div></section>'
 +'</div>';
}
function studyApply(page){
 var stTitle=page.querySelector("[data-study-subjects-title]");
 if(stTitle)stTitle.textContent=(typeof chosenExam!=="undefined"&&chosenExam)
   ?(examShort(chosenExam)==="FAA"?"Subjects · FAA syllabus":"Subjects · shared library")
   :"Subjects";
 var filter=memberOn?(page.getAttribute("data-study-filter")||"all"):"all"; /* guests: no mastery bands */
 var input=page.querySelector("[data-study-search]");
 var q=input?input.value.trim().toLowerCase():"";
 var shown=0;
 Array.prototype.forEach.call(page.querySelectorAll("[data-study-item]"),function(card){
  var pct=parseInt(card.getAttribute("data-mastery"),10);
  var band=pct>=70?"done":(pct>=50?"mid":"weak");
  var show=(filter==="all"||filter===band)&&(!q||(card.getAttribute("data-search")||"").indexOf(q)>-1);
  card.style.display=show?"":"none";
  if(show)shown++;
 });
 /* topic-level results when searching */
 var res=page.querySelector("[data-study-results]");
 if(res){
  if(!q){res.classList.remove("show");res.innerHTML=""}
  else{
   var N=page.classList.contains("is-web")?"wGo":"go",hits=[];
   SUBJECTS.forEach(function(s,si){
    SUBJ_TOPICS[si].forEach(function(t,ti){
     if((t[0]+" "+s[0]).toLowerCase().indexOf(q)>-1)hits.push([si,ti]);
    });
   });
   res.innerHTML='<h4>'+hits.length+' topic'+(hits.length===1?"":"s")+' matching “'+esc(input.value.trim())+'”</h4>'
   +(hits.length?hits.map(function(h){
     var s=SUBJECTS[h[0]],t=SUBJ_TOPICS[h[0]][h[1]],m=SUBJECT_META[h[0]];
     return '<button class="result-row" onclick="openTopic(\''+N+'\','+h[0]+','+h[1]+')"><span class="rr-ic" style="background:'+s[3]+';color:var(--purple-text)">'+sIcon(m.icon)+'</span>'
     +'<span class="grow"><span class="rr-t">'+t[0]+'</span><span class="rr-s">'+s[0]+' · '+t[2]+(memberOn?' · '+t[1]+'% mastery':"")+'</span></span><span class="arr" aria-hidden="true">›</span></button>';
    }).join(""):'<p style="color:var(--muted);font-size:13.5px;padding:6px 0 10px">No topic matches, try “Dogra”, “journal” or “articles”.</p>');
   res.classList.add("show");
  }
 }
 var empty=page.querySelector("[data-study-empty]");
 if(empty){
  empty.classList.toggle("show",shown===0);
  var title=empty.querySelector("[data-study-empty-title]");
  if(title)title.textContent=q?('No subject matches “'+input.value.trim()+'” yet'):"No subject in this band yet";
 }
 var count=page.querySelector("[data-study-count]");
 if(count){
  count.innerHTML=q?("<b>"+shown+" subject"+(shown===1?"":"s")+"</b> matching your search")
   :(filter==="all"?"<b>6 subjects</b> · 458 notes · 96 decks":"<b>"+shown+" subject"+(shown===1?"":"s")+"</b> in this mastery band");
 }
}
function studyChip(btn){
 var page=btn.closest(".study-page");
 page.setAttribute("data-study-filter",btn.getAttribute("data-study-chip"));
 Array.prototype.forEach.call(btn.closest(".study-chips").querySelectorAll("[data-study-chip]"),function(c){
  var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on?"true":"false");
 });
 studyApply(page);
}
function studySearch(input){studyApply(input.closest(".study-page"))}
function studySearchBtn(btn){
 var page=btn.closest(".study-page");
 studyApply(page);
 var input=page.querySelector("[data-study-search]");
 toast(input&&input.value.trim()?("Notes & topics matching “"+input.value.trim()+"”"):"Browse all 6 subjects, 458 notes, 96 decks");
 var res=page.querySelector("[data-study-results]");
 if(res&&res.classList.contains("show"))res.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function studyClear(btn){
 var page=btn.closest(".study-page");
 var input=page.querySelector("[data-study-search]");
 if(input)input.value="";
 var all=page.querySelector((memberOn?".member-only":" .guest-only")+' [data-study-chip="all"]')||page.querySelector('[data-study-chip="all"]');
 if(all)studyChip(all);else studyApply(page);
}
function openSubject(N,i){
 i=(typeof i==="number")?i:0;
 if(N==="wGo"){$("wSubject").innerHTML=subjectHTML(N,true,i);wGo("subject")}
 else{$("mSubject").innerHTML=subjectHTML(N,false,i);go("subject")}
}
function openTopic(N,si,ti){
 si=(typeof si==="number")?si:0;ti=(typeof ti==="number")?ti:0;
 if(N==="wGo"){$("wTopic").innerHTML=topicHTML(N,true,si,ti);wGo("topic")}
 else{$("mTopic").innerHTML=topicHTML(N,false,si,ti);go("topic")}
}
function studyTabsHTML(tabs){
 return '<div class="study-tabs" role="tablist">'+tabs.map(function(t,i){
  return '<button role="tab" aria-selected="'+(i===0)+'" class="'+(i===0?"sel":"")+'" data-tab="'+t[0]+'" onclick="studyTab(this)">'+sIcon(t[2])+t[1]+(t[3]?' <span class="n">'+t[3]+'</span>':"")+'</button>';
 }).join("")+'</div>';
}
function studyTab(btn){
 var wrap=btn.closest("[data-tabs-wrap]");
 Array.prototype.forEach.call(wrap.querySelectorAll(".study-tabs button"),function(c){
  var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-selected",on?"true":"false");
 });
 Array.prototype.forEach.call(wrap.querySelectorAll(".tab-panel"),function(p){
  p.classList.toggle("on",p.getAttribute("data-panel")===btn.getAttribute("data-tab"));
 });
}
function topicCardHTML(N,si,t,ti){
 var st=sStatus(t[1]);
 return '<button class="topic-card'+(st[0]==="done"?" done":"")+'" onclick="openTopic(\''+N+'\','+si+','+ti+')">'
 +'<span class="num">'+(st[0]==="done"?'<span class="member-only">✓</span><span class="guest-only">'+(ti+1)+'</span>':(ti+1))+'</span>'
 +'<span class="grow"><h4>'+t[0]+'</h4><p>'+t[2]+' · practice questions included</p></span>'
 +'<span class="bar-wrap member-only"><span class="bar-lab"><span>Mastery</span><span>'+t[1]+'%</span></span>'+mBar(t[1])+'</span>'
 +'<span class="status-chip '+st[0]+' member-only">'+st[1]+'</span>'
 +'<span class="status-chip start guest-only">Start topic</span><span class="arr" aria-hidden="true">›</span></button>';
}
/* pages/Subject.dc.html, subject detail */
function subjectHTML(N,web,idx){
 idx=(typeof idx==="number")?idx:0;
 var subj=SUBJECTS[idx],topics=SUBJ_TOPICS[idx],m=SUBJECT_META[idx];
 var notes=topics.reduce(function(a,t){return a+parseInt(t[2],10)},0);
 var decks=topics.reduce(function(a,t){var d=t[2].match(/(\d+) deck/);return a+(d?parseInt(d[1],10):0)},0);
 var done=topics.filter(function(t){return t[1]>=70}).length;
 var groups=[["Foundations",topics.slice(0,2),0],["Core topics",topics.slice(2,4),2],["Advanced & revision",topics.slice(4),4]].filter(function(g){return g[1].length});
 var deckIdx=[0,2,3,4,5,1][idx];
 return '<div class="study-page '+(web?"is-web":"is-mobile")+'">'
 +'<nav class="crumbs" aria-label="Breadcrumb" style="margin-bottom:0"><button onclick="'+N+'(\'study\')">Study</button><span class="sep">›</span><span class="here">'+subj[0]+'</span></nav>'
 +'<section class="subj-banner" style="background:'+m.grad+'"><span class="subj-ic" aria-hidden="true">'+sIcon(m.icon)+'</span><div class="subj-banner-in">'
 +'<span class="subj-tag">'+m.tag+' · English &amp; Urdu</span>'
 +'<h3>'+subj[0]+'</h3><p class="sub">'+subj[1]+'.</p>'
 +'<div class="subj-stats"><div class="cell"><b>'+topics.length+'</b><span>Topics</span></div><div class="cell"><b>'+notes+'</b><span>Notes</span></div><div class="cell"><b>'+decks+'</b><span>Decks</span></div></div>'
 +subjMasteryHTML(subj[2],done+' of '+topics.length+' topics mastered · updates after every test')
 +'<div class="subj-acts"><button class="solid" onclick="openTopic(\''+N+'\','+idx+',0)">Start topic</button>'
 +'<button class="ghost" onclick="openFlashcards(\''+N+'\','+deckIdx+')">Flashcards</button></div>'
 +'</div></section>'
 +'<div data-tabs-wrap>'
 +studyTabsHTML([["notes","Notes","book",topics.length],["cards","Flashcards","cards",decks],["practice","Practice","pen",topics.length]])
 +'<div class="tab-panel on" data-panel="notes" style="margin-top:20px">'
 +groups.map(function(g){
   return '<div class="topic-group"><h5>'+g[0]+'</h5><div class="topic-list">'
   +g[1].map(function(t,i){return topicCardHTML(N,idx,t,g[2]+i)}).join("")+'</div></div>';
  }).join("")
 +'</div>'
 +'<div class="tab-panel" data-panel="cards" style="margin-top:20px"><div class="deck-cards">'
 +topics.map(function(t,ti){
   return '<button class="deck-card" onclick="openFlashcards(\''+N+'\','+deckIdx+')"><span class="dc-head" style="background:'+m.grad+'"><span class="cards-ic">'+sIcon("cards")+'</span><span class="due">'+t[2].split("·")[1].trim()+'</span></span>'
   +'<span class="dc-body"><h5>'+t[0]+'</h5><p>'+subj[0]+' · spaced repetition<span class="member-only"> · '+t[1]+'% mastery</span></p>'
   +'<span class="dc-foot"><span class="go">Flip cards</span></span></span></button>';
  }).join("")
 +'</div><p style="font-size:12.5px;color:var(--muted);margin-top:14px">Decks shown are this subject’s share of the 96-deck library. <span class="member-only">Cards you miss return in tomorrow’s Revise queue.</span><span class="guest-only">Log in and cards you miss return in tomorrow’s Revise queue.</span></p></div>'
 +'<div class="tab-panel" data-panel="practice" style="margin-top:20px"><div class="'+(web?"grid3":"stack")+'">'
 +'<div class="practice-card"><span class="badge b-free">Topic practice</span><h4>'+subj[0]+', topic sets</h4><p>Short sets per topic, with explanations after every answer.<span class="member-only"> Counts toward mastery.</span></p><div class="foot"><button class="btn-sm mint" onclick="'+N+'(\'player\')">Start practice</button></div></div>'
 +'<div class="practice-card"><span class="badge b-exam">Sectional tests</span><h4>Full-subject sectionals</h4><p>Timed sectionals in the real exam pattern, with subject-wise analysis.</p><div class="foot"><button class="btn-sm purple" onclick="'+N+'(\'tests\')">Browse tests</button></div></div>'
 +'<div class="practice-card member-only"><span class="badge b-best">Weak-topic drill</span><h4>10-question drill</h4><p>Built from your lowest-mastery topics in '+subj[0]+'.</p><div class="foot"><button class="btn-sm ghostb" onclick="'+N+'(\'revise\')">Open Revise queue</button></div></div>'
 +'<div class="practice-card guest-only"><span class="badge b-best">Weak-topic drill</span><h4>10-question drill</h4><p>Log in and this drill is built from your lowest-mastery topics in '+subj[0]+'.</p><div class="foot"><button class="btn-sm ghostb" onclick="openLogin(\'dashboard\')">Log in to track mastery</button></div></div>'
 +'</div></div>'
 +'</div>'
 +'<section class="revise-strip member-only member-flex"><div class="grow"><span class="tag">Revise '+subj[0]+'</span>'
 +'<h4>Due cards join your queue automatically</h4><p>Bookmarked questions and missed flashcards from this subject resurface until they stick.</p></div>'
 +'<div class="acts"><button class="solid" onclick="'+N+'(\'revise\')">Open Revise queue</button>'
 +'<button class="ghost" onclick="'+N+'(\'study\')">All subjects</button></div></section>'
 +'<section class="revise-strip guest-only"><div class="grow"><span class="tag">Revise '+subj[0]+'</span>'
 +'<h4>Log in to build your revise queue</h4><p>Bookmarked questions and missed flashcards from this subject will resurface until they stick.</p></div>'
 +'<div class="acts"><button class="solid" onclick="openLogin(\'dashboard\')">Log in</button>'
 +'<button class="ghost" onclick="'+N+'(\'study\')">All subjects</button></div></section>'
 +'</div>';
}
function practicePick(btn,correct){
 var wrap=btn.closest("[data-practice]");
 Array.prototype.forEach.call(wrap.querySelectorAll(".opt-btn"),function(o){o.classList.remove("right","wrong")});
 btn.classList.add(correct?"right":"wrong");
 if(!correct){
  var right=wrap.querySelector("[data-right]");
  if(right)right.classList.add("right");
 }
 var why=wrap.querySelector(".opt-why");
 if(why)why.classList.add("show");
 toast(correct?"Correct, that is the answer examiners reward":"Not quite, the highlighted answer is the one to remember");
}
function topicFlashMark(known){
 toast(memberOn?(known?"Marked known, next card due in 3 days (spaced repetition)":"Back in tomorrow’s queue, no shame, that is the system")
              :(known?"Marked known, log in to save your spaced-repetition schedule":"Marked for revision, log in to save it to your queue"));
}
/* pages/Topic.dc.html / TopicPhone.dc.html, topic detail */
function topicHTML(N,web,si,ti){
 si=(typeof si==="number")?si:0;ti=(typeof ti==="number")?ti:0;
 var subj=SUBJECTS[si],topic=SUBJ_TOPICS[si][ti],topics=SUBJ_TOPICS[si],m=SUBJECT_META[si],isDogra=(si===0&&ti===0);
 var st=sStatus(topic[1]);
 var noteRows=isDogra
  ?[["1846 · Treaty of Amritsar, how the Dogra state began","6 min read",true],["1925 · Maharaja Hari Singh ascends the throne","5 min read",true],["26 Oct 1947 · Instrument of Accession","7 min read",false],["31 Oct 2019 · J&K becomes a Union Territory","6 min read",false]]
  :[["Core concepts, the ideas examiners repeat","6 min read",true],["Worked examples, step by step","8 min read",false],["Previous-year questions on this topic","PYQ set",false],["One-page revision summary","2 min read",false]];
 var flashQ=isDogra?"When was the Instrument of Accession signed?":"What is the single most-tested idea in "+topic[0]+"?";
 var flashA=isDogra?"26 October 1947, by Maharaja Hari Singh.":"Start with the definition, then the rule, then its named exception.";
 var deckIdx=[0,2,3,4,5,1][si];
 var prev=ti>0?topics[ti-1]:null,next=ti<topics.length-1?topics[ti+1]:null;
 var related=topics.map(function(t,i){return [t,i]}).filter(function(x){return x[1]!==ti}).slice(0,3);
 return '<div class="study-page '+(web?"is-web":"is-mobile")+'">'
 +'<nav class="crumbs" aria-label="Breadcrumb" style="margin-bottom:0"><button onclick="'+N+'(\'study\')">Study</button><span class="sep">›</span>'
 +'<button onclick="openSubject(\''+N+'\','+si+')">'+subj[0]+'</button><span class="sep">›</span><span class="here">'+topic[0]+'</span></nav>'
 +'<section class="subj-banner" style="background:'+m.grad+'"><span class="subj-ic" aria-hidden="true">'+sIcon(m.icon)+'</span><div class="subj-banner-in">'
 +'<span class="subj-tag">'+subj[0]+' · English &amp; Urdu</span>'
 +'<h3>'+topic[0]+'</h3><p class="sub">'+(isDogra?"The spine of J&K general knowledge, learn the sequence once, and the dates JKSSB repeats become free marks.":"Read it, flip it, then prove it under time.")+'</p>'
 +'<div class="subj-stats"><div class="cell"><b>'+parseInt(topic[2],10)+'</b><span>Notes</span></div><div class="cell"><b>'+(topic[2].match(/(\d+) deck/)?topic[2].match(/(\d+) deck/)[1]:"0")+'</b><span>Decks</span></div><div class="cell"><b>~6 min</b><span>Read</span></div></div>'
 +subjMasteryHTML(topic[1],st[1]+' · updates after practice')
 +'<div class="subj-acts three"><button class="solid" onclick="openReader(\''+N+'\','+si+','+ti+')">Read</button>'
 +'<button class="ghost" onclick="openFlashcards(\''+N+'\','+deckIdx+')">Flashcards</button>'
 +'<button class="ghost" onclick="'+N+'(\'player\')">Practice</button></div>'
 +'</div></section>'
 +'<div data-tabs-wrap>'
 +studyTabsHTML([["notes","Notes","book",noteRows.length],["cards","Flashcards","cards",(topic[2].match(/(\d+) deck/)?topic[2].match(/(\d+) deck/)[1]:"")],["practice","Practice","pen",1]])
 +'<div class="tab-panel on" data-panel="notes" style="margin-top:20px">'
 +'<div class="study-sec-head"><h4>'+(isDogra?"Timeline, the dates JKSSB repeats":"Notes in this topic")+'</h4><p>Tap a note to open the reader</p></div>'
 +'<div class="note-rows" style="margin-top:16px">'
 +noteRows.map(function(r){
   return '<button class="note-row'+(r[2]?" done":"")+'" onclick="openReader(\''+N+'\','+si+','+ti+')"><span class="tick">'+(r[2]?'<span class="member-only">'+sIcon("check")+'</span><span class="guest-only">'+sIcon("book")+'</span>':sIcon("book"))+'</span>'
   +'<span class="grow"><b>'+r[0]+'</b><span>'+r[1]+' · '+subj[0]+'</span></span>'
   +'<span class="st">'+(r[2]?'<span class="member-only">Read ✓</span><span class="guest-only">Read</span>':"Read")+'</span></button>';
  }).join("")
 +'</div>'
 +'<div class="highlight-box" style="margin-top:18px"><b>Before you read</b><p>'+(isDogra?"Anchor every date to a person, 1846 Gulab Singh, 1925 Hari Singh, 1947 Accession, 2019 UT. Person + date pairs collapse the distractors.":"Definitions first, then the rule, then its named exception. One slow worked example before any timed practice.")+'</p></div>'
 +'</div>'
 +'<div class="tab-panel" data-panel="cards" style="margin-top:20px"><div class="fc-stage">'
 +'<div class="flashcard" id="'+(web?"w":"m")+'Flash" style="max-width:640px;margin:0 auto"><span class="meta-tag member-only" style="align-self:center">Flashcard 7 of 24 due</span><p class="fq">'+flashQ+'</p><p class="fa">'+flashA+'</p></div>'
 +'<div class="fc-actions"><button class="btn-sm purple" onclick="document.getElementById(\''+(web?"w":"m")+'Flash\').classList.toggle(\'flipped\')">Flip card</button>'
 +'<button class="btn-sm ghostb" onclick="topicFlashMark(true)">I knew this ✓</button>'
 +'<button class="btn-sm ghostb" onclick="topicFlashMark(false)">Revise again</button></div>'
 +'<div style="text-align:center;margin-top:16px"><button class="btn-sm mint" style="padding:14px 24px" onclick="openFlashcards(\''+N+'\','+deckIdx+')">Open full flashcard deck</button></div>'
 +'</div></div>'
 +'<div class="tab-panel" data-panel="practice" style="margin-top:20px"><div class="practice-card" data-practice>'
 +'<span class="badge b-free">Practice</span><h4>'+topic[0]+', quick check</h4><p>Topic-wise questions with explanations after every answer.<span class="member-only"> Counts toward mastery.</span></p>'
 +(isDogra?'<p style="font-weight:800;color:var(--navy-text);margin-top:16px">Who signed the Instrument of Accession?</p>'
   +'<button class="opt-btn" data-right onclick="practicePick(this,true)">Maharaja Hari Singh</button>'
   +'<button class="opt-btn" onclick="practicePick(this,false)">Sheikh Abdullah</button>'
   +'<button class="opt-btn" onclick="practicePick(this,false)">Maharaja Gulab Singh</button>'
   +'<button class="opt-btn" onclick="practicePick(this,false)">Lord Mountbatten</button>'
   +'<div class="opt-why"><b>26 October 1947.</b> Hari Singh signed the Instrument of Accession, acceding J&amp;K to India, the single most repeated date from this topic.</div>'
  :'<p style="font-weight:800;color:var(--navy-text);margin-top:16px">Check yourself, then read the explanation before moving on.</p>')
 +'<div class="foot"><button class="btn-sm mint" style="padding:14px 22px" onclick="'+N+'(\'player\')">Start practice set</button>'
 +'<button class="btn-sm ghostb" style="padding:14px 22px" onclick="'+N+'(\'tests\')">Sectional tests</button></div></div></div>'
 +'</div>'
 +'<section><div class="study-sec-head"><h4>Related topics</h4><p>Same subject, next marks</p></div>'
 +'<div class="related-grid" style="margin-top:16px">'
 +related.map(function(x){return topicCardHTML(N,si,x[0],x[1])}).join("")
 +'</div></section>'
 +'<div class="prev-next"><button '+(prev?'onclick="openTopic(\''+N+'\','+si+','+(ti-1)+')"':"disabled")+'>'+(prev?"<small>Previous topic</small>"+prev[0]:"<small>Previous topic</small>Start of subject")+'</button>'
 +'<button class="next" '+(next?'onclick="openTopic(\''+N+'\','+si+','+(ti+1)+')"':"disabled")+'>'+(next?"<small>Next topic</small>"+next[0]:"<small>Next topic</small>End of subject")+'</button></div>'
 +'</div>';
}
function topicTab(btn,name){
 var wrap=btn.closest("[data-tabs-wrap],.topic-wrap");
 if(!wrap)return;
 Array.prototype.forEach.call(wrap.querySelectorAll(".study-tabs button,.tabs .fchip"),function(c){
  var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-selected",on?"true":"false");
 });
 Array.prototype.forEach.call(wrap.querySelectorAll(".tab-panel"),function(p){
  p.classList.toggle("on",p.getAttribute("data-panel")===name);
 });
}
/* pages/Revise.dc.html */
function reviseHTML(N,web){
 return '<div class="study-page '+(web?"is-web":"is-mobile")+'">'
 /* guest: no queue exists yet, login prompt + neutral ways to start */
 +'<div class="guest-only guest-stack">'
 +'<section class="study-hero"><div class="study-hero-in"><div>'
 +'<div class="study-pills"><span class="study-live-pill"><i></i>Spaced repetition</span><span class="study-pill">Free to start</span></div>'
 +'<p class="hdr-stats-line"><b>96 decks</b> · 458 notes · log in to save your queue</p>'
 +'<h3>Log in to build your <em>revise queue</em></h3>'
 +'<p class="study-sub">Due flashcards, bookmarked questions and weak topics collect in one queue once you log in, the schedule does the remembering.</p>'
 +'<div class="subj-acts"><button class="solid" onclick="openLogin(\'dashboard\')">Log in to track progress</button>'
 +'<button class="ghost" onclick="openFlashcards(\''+N+'\',0)">Flip flashcards free</button></div></div>'
 +'<aside class="study-hero-card"><span class="badge b-best">Start free</span><h4>96 decks · 458 notes · 6 subjects</h4>'
 +'<p>J&amp;K GK, Polity and Accountancy, flip a deck now, log in to save what you miss.</p>'
 +'<div class="study-stat3"><div class="cell"><b>96</b><span>DECKS</span></div><div class="cell"><b>458</b><span>NOTES</span></div><div class="cell"><b>6</b><span>SUBJECTS</span></div></div></aside>'
 +'</div></section>'
 +'<div class="'+(web?"grid3":"stack")+'">'
 +'<div class="practice-card"><span class="badge b-best">Flashcards</span><h4>96 decks to flip</h4><p>From J&amp;K GK, Polity, Accountancy and more, free, no signup.</p><div class="foot"><button class="btn-sm purple" onclick="openFlashcards(\''+N+'\',0)">Flip flashcards</button></div></div>'
 +'<div class="practice-card"><span class="badge b-exam">Study notes</span><h4>458 topic-wise notes</h4><p>English &amp; Urdu, organised by syllabus, bookmark what matters after login.</p><div class="foot"><button class="btn-sm ghostb" onclick="'+N+'(\'study\')">Browse subjects</button></div></div>'
 +'<div class="practice-card"><span class="badge b-neg">Weak topics</span><h4>Found after you log in</h4><p>Your lowest-mastery topics become a revision queue and a 10-question drill.</p><div class="foot"><button class="btn-sm ghostb" onclick="openLogin(\'dashboard\')">Log in</button></div></div>'
 +'</div></div>'
 /* member: personal queue */
 +'<div class="member-only member-stack">'
 +'<section class="study-hero"><div class="study-hero-in"><div>'
 +'<div class="study-pills"><span class="study-live-pill"><i></i>Spaced repetition</span><span class="study-pill">Your queue</span></div>'
 +'<p class="hdr-stats-line"><b>24 due today</b> · 9 saved · 2 weak topics</p>'
 +'<h3>Revise what is <em>due</em>, skip what you know</h3>'
 +'<p class="study-sub">The schedule does the remembering, due flashcards, bookmarked questions and weak topics, in one queue.</p>'
 +'<div class="subj-acts"><button class="solid" onclick="openFlashcards(\''+N+'\',0)">Start today’s revision</button>'
 +'<button class="ghost" onclick="'+N+'(\'player\')">10-question weak-topic drill</button></div></div>'
 +'<aside class="study-hero-card member-hero-card"><span class="badge b-best">Due today</span><h4>24 flashcards · 9 bookmarks · 2 weak topics</h4>'
 +'<p>From the 96-deck library · J&amp;K GK, Polity and Accountancy.</p>'
 +'<div class="study-stat3"><div class="cell"><b>24</b><span>DUE</span></div><div class="cell"><b>9</b><span>SAVED</span></div><div class="cell"><b>2</b><span>WEAK</span></div></div></aside>'
 +'</div></section>'
 +'<div class="'+(web?"grid3":"stack")+'">'
 +'<div class="practice-card"><span class="badge b-best">Due today</span><h4>24 flashcards due</h4><p>From 96 decks · J&amp;K GK, Polity, Accountancy</p><div class="foot"><button class="btn-sm purple" onclick="openFlashcards(\''+N+'\',0)">Start revision</button></div></div>'
 +'<div class="practice-card"><span class="badge b-exam">Bookmarked</span><h4>9 bookmarked questions</h4><p>Saved from result reviews, with explanations</p><div class="foot"><button class="btn-sm ghostb" onclick="'+N+'(\'result\')">Review bookmarks</button></div></div>'
 +'<div class="practice-card"><span class="badge b-neg">Weak topics</span><h4>2 topics below 40%</h4><p>Computer Fundamentals 28% · Journal entries 34%</p><div class="foot"><button class="btn-sm ghostb" onclick="openSubject(\''+N+'\',3)">Open weak topics</button></div></div>'
 +'</div>'
 +'<section><div class="study-sec-head"><h4>Weak-topic revision queue</h4><p>Lowest mastery first</p></div>'
 +'<div class="topic-list" style="margin-top:16px">'
 +topicCardHTML(N,3,SUBJ_TOPICS[3][0],0)
 +topicCardHTML(N,1,SUBJ_TOPICS[1][0],0)
 +topicCardHTML(N,0,SUBJ_TOPICS[0][4],4)
 +'</div>'
 +'<div style="margin-top:16px"><button class="btn-sm mint" style="padding:14px 24px" onclick="'+N+'(\'player\')">10-question weak-topic drill</button></div></section>'
 +'</div></div>';
}


/* ===== Syllabus (#/syllabus): subject and topic list for the selected
   exam, same structure as the live site's syllabus explorer
   (jkexam.in/syllabus: exam list, then every subject and topic with
   mastery and linked notes/tests). Follows the selected exam exactly
   like PYQs and test series; with no exam chosen it shows the exam
   picker, never another exam's syllabus. Subject lists for FAA,
   Supervisor and Stock Assistant follow the live site; topic rows for
   shared subjects reuse the study library topics. ===== */
function sylTopics(si){return SUBJ_TOPICS[si].map(function(t){return t[0]})}
var SYLLABUS={
 "JKSSB Finance Accounts Assistant (FAA)":[
  ["General Knowledge · J&K","History, geography & polity",sylTopics(0),0],
  ["Accountancy & Book Keeping","Core subject",sylTopics(1),1],
  ["General English","Grammar & comprehension",sylTopics(2),2],
  ["Statistics","Data & averages",["Data collection & averages","Dispersion & deviation","Probability basics"],null],
  ["Mathematics","Numeracy",["Percentages & ratio","Number series","Data interpretation"],4],
  ["General Economics","Economy basics",["Demand & supply","National income","Budget basics"],null],
  ["General Science","Everyday science",["General science basics","Environment","Everyday science"],null],
  ["Knowledge of Computers","Computer basics",sylTopics(3),3]],
 "JKSSB Junior Assistant":[
  ["General Knowledge · J&K","History, geography & polity",sylTopics(0),0],
  ["General English","Grammar & comprehension",sylTopics(2),2],
  ["Reasoning & Maths","Aptitude",sylTopics(4),4],
  ["Computer Fundamentals","Computer basics",sylTopics(3),3],
  ["Indian Polity","Constitution & local bodies",sylTopics(5),5]],
 "JKSSB SI Telecommunication":[
  ["General Knowledge & Current Affairs","Part A",sylTopics(0),0],
  ["General English & Communication","Part A",sylTopics(2),2],
  ["Reasoning & Numeracy","Part A",sylTopics(4),4],
  ["Technical subjects","Part B",["Math & Signals","Circuits & Theory","Digital & Microprocessors","Telecom & Wireless","CS & Networks","Cyber Security","IT & e-Governance","DBMS","IoT & Embedded","AI & Big Data","Telecom Core","Electronics Core"],null]],
 "JKSSB JE Civil":[
  ["Civil Engineering","Core subjects",["Building Materials","Surveying","Strength of Materials","Structures","Concrete Technology","Soil Mechanics","Highway Engineering","Fluid Mechanics","Transportation Engineering"],null],
  ["General Knowledge · J&K","History, geography & polity",sylTopics(0),0]],
 "JKSSB Stock Assistant":[
  ["General English","Grammar & comprehension",sylTopics(2),2],
  ["Basic Mathematics","Numeracy",["Percentages & ratio","Number series","Data interpretation"],4],
  ["Basic Concepts of Computers","Computer basics",sylTopics(3),3],
  ["Subject-related topics","Agriculture department",["Agriculture basics","Stock & inventory","Department schemes"],null],
  ["General Aptitude","Reasoning",sylTopics(4),4]],
 "JKSSB Supervisor":[
  ["General Awareness · J&K","20 questions",sylTopics(0),0],
  ["General English","10 questions",sylTopics(2),2],
  ["Reasoning","10 questions",sylTopics(4),4],
  ["General Science","10 questions",["General science basics","Health & nutrition science","Environment"],null],
  ["Computer","10 questions",sylTopics(3),3],
  ["Specialization","60 questions",["Society & social institutions","Gender & human development","Human rights & child rights","Social issues & development indicators","Nutrition, health & food science","ICDS / Anganwadi Services","Poshan 2.0 & Poshan Tracker","PMMVY & JSY","Mission Vatsalya","Palna, Ladli Beti & marriage assistance"],null]]
};
/* ===== Syllabus auto-pack: balanced columns, no gaps =====
   Subject cards have very uneven heights (3 topics beside 12), and a
   plain grid row is as tall as its tallest card, so short cards left
   a dead gap underneath. Instead every card is measured and the set
   is split into columns whose total heights are as equal as possible:
   small subjects stack two or three deep beside one large subject,
   columns end level, and there is no empty space between cards.
   Nothing is hard-coded per exam. Whatever subjects arrive, from the
   SYLLABUS data above today or from GET /syllabus after backend
   integration, are packed the same way: renderSyllabus packs after
   every render, a MutationObserver packs again if cards are injected
   into #mSyllabus / #wSyllabus by other code, resize re-packs when
   the column count changes, and window.packSyllabusCards() is there
   to call by hand after injecting cards anywhere else. Within a
   column subjects keep syllabus order, and columns are ordered by
   their first subject, so reading still starts at the top-left. */
function sylCardWeight(card,colW){
  if(card.offsetHeight>0)return card.offsetHeight; /* visible: real height */
  /* Hidden shell/screen cannot be measured, so estimate from content:
     card padding + head + one row per topic, plus wrapped lines. */
  var topics=card.querySelectorAll(".syl-topics li"),h=86;
  var title=card.querySelector("h4");
  if(title)h+=Math.max(0,Math.ceil(title.textContent.length/Math.max(12,(colW-130)/8))-1)*21;
  if(topics.length){
    Array.prototype.forEach.call(topics,function(li){
      var room=colW-48-(li.querySelector("button")?66:0);
      h+=36+Math.max(0,Math.ceil(li.textContent.replace(/Notes ›$/,"").trim().length/Math.max(16,room/6.8))-1)*20;
    });
    return h;
  }
  return h+Math.ceil(card.textContent.length/Math.max(20,(colW-32)/6.8))*20;
}
function sylAssign(weights,cols){
  /* Split card indexes into `cols` columns minimising the tallest
     column (then the spread). Exact branch-and-bound for realistic
     subject counts, largest card first; greedy shortest-column as
     the fallback for very long lists. */
  var order=weights.map(function(w,i){return i}).sort(function(a,b){return weights[b]-weights[a]||a-b});
  function greedy(){
    var h=[],cards=[],i;
    for(i=0;i<cols;i++){h.push(0);cards.push([])}
    order.forEach(function(idx){
      var c=0;for(var j=1;j<cols;j++)if(h[j]<h[c])c=j;
      cards[c].push(idx);h[c]+=weights[idx];
    });
    return cards;
  }
  if(weights.length>16||cols<2)return greedy();
  /* seed the search with the greedy split so pruning starts tight */
  var best=greedy(),colH=[],colCards=[],i;
  var bestH=best.map(function(c){return c.reduce(function(a,idx){return a+weights[idx]},0)});
  var bestMax=Math.max.apply(null,bestH);
  var bestSq=bestH.reduce(function(a,h){return a+h*h},0);
  var suffix=[0];
  for(i=order.length-1;i>=0;i--)suffix[i]=suffix[i+1]+weights[order[i]];
  for(i=0;i<cols;i++){colH.push(0);colCards.push([])}
  var nodes=0;
  (function place(k){
    if(++nodes>20000)return;
    if(k<order.length){
      var placed=suffix[0]-suffix[k];
      var lowerBound=Math.max(Math.max.apply(null,colH),Math.ceil((placed+suffix[k])/cols));
      if(lowerBound>bestMax)return;
    }
    if(k===order.length){
      var mx=Math.max.apply(null,colH),sq=colH.reduce(function(a,h){return a+h*h},0);
      if(mx<bestMax||(mx===bestMax&&sq<bestSq)){
        bestMax=mx;bestSq=sq;
        best=colCards.map(function(c){return c.slice()});
      }
      return;
    }
    var idx=order[k],tried={};
    var tryCols=colH.map(function(h,c){return c}).sort(function(a,b){return colH[a]-colH[b]||a-b});
    for(var t=0;t<tryCols.length;t++){
      var c=tryCols[t];
      if(tried[colH[c]])continue; /* same height: symmetric, skip */
      tried[colH[c]]=1;
      colCards[c].push(idx);colH[c]+=weights[idx];
      var mx=Math.max.apply(null,colH);
      var sq=colH.reduce(function(a,h){return a+h*h},0);
      if(mx<bestMax||(mx===bestMax&&sq<bestSq))place(k+1);
      colCards[c].pop();colH[c]-=weights[idx];
      if(nodes>20000)return;
    }
  })(0);
  return best||greedy();
}
var sylObserver=null;
function sylWatch(){
  if(!window.MutationObserver)return;
  if(!sylObserver){
    var timer=null;
    sylObserver=new MutationObserver(function(){
      clearTimeout(timer);
      timer=setTimeout(function(){packSyllabusCards()},30);
    });
  }
  ["mSyllabus","wSyllabus"].forEach(function(id){
    var el=$(id);
    if(el)sylObserver.observe(el,{childList:true,subtree:true});
  });
}
function sylPackGrid(grid){
  var cards=Array.prototype.slice.call(grid.querySelectorAll(".syl-card"));
  if(!cards.length)return;
  /* Remember syllabus order once; later packs (resize, backend
     appends) reuse it, new cards take the next positions. */
  var maxIdx=-1;
  cards.forEach(function(c){
    var v=parseInt(c.getAttribute("data-syl-idx"),10);
    if(!isNaN(v)&&v>maxIdx)maxIdx=v;
  });
  cards.forEach(function(c){
    if(c.getAttribute("data-syl-idx")===null)c.setAttribute("data-syl-idx",++maxIdx);
  });
  cards.sort(function(a,b){
    return (+a.getAttribute("data-syl-idx"))-(+b.getAttribute("data-syl-idx"));
  });
  var gap=parseFloat(getComputedStyle(grid).columnGap)||16;
  var width=grid.clientWidth;
  if(!width){ /* hidden: derive from the shell this grid lives in */
    width=window.innerWidth-(grid.closest("#webView")?56:32);
  }
  var cols=Math.max(1,Math.min(cards.length,Math.floor((width+gap)/(340+gap))));
  var colW=(width-(cols-1)*gap)/cols;
  var weights=cards.map(function(c){return sylCardWeight(c,colW)+gap});
  var sig=cols+"|"+Math.round(colW/10)+"|"+weights.map(function(w){return Math.round(w/4)}).join(",");
  if(grid._sylSig===sig&&grid.querySelector(".syl-col"))return; /* already packed this way */
  grid._sylSig=sig;
  var columns=sylAssign(weights,cols)
    .filter(function(c){return c.length})
    .map(function(c){return c.sort(function(a,b){return a-b})})
    .sort(function(a,b){return a[0]-b[0]});
  if(sylObserver)sylObserver.disconnect(); /* our own moves are not new data */
  grid.innerHTML="";
  columns.forEach(function(col){
    var div=document.createElement("div");
    div.className="syl-col";
    col.forEach(function(i){div.appendChild(cards[i])});
    grid.appendChild(div);
  });
  grid.classList.add("is-packed");
  sylWatch();
}
function packSyllabusCards(){
  Array.prototype.forEach.call(document.querySelectorAll(".syl-grid"),sylPackGrid);
}
window.packSyllabusCards=packSyllabusCards;
var sylResizeTimer=null;
window.addEventListener("resize",function(){
  clearTimeout(sylResizeTimer);
  sylResizeTimer=setTimeout(function(){
    packSyllabusCards();
    /* second pass measures cards at their new column width */
    if(window.requestAnimationFrame)requestAnimationFrame(packSyllabusCards);
  },120);
});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){packSyllabusCards()});
function syllabusHTML(N,web){
  var exams=Object.keys(SYLLABUS);
  var chips='<div class="syl-chips" role="group" aria-label="Syllabus by exam">'
    +exams.map(function(e){
      var on=e===chosenExam;
      return '<button class="fchip'+(on?" sel":"")+'" aria-pressed="'+on+'" onclick="setChosenExam(\''+e+'\');examToast(\''+e+'\')">'+esc(examShort(e))+'</button>';
    }).join("")+'</div>';
  /* header band, same design as My Tests and Tests: title and sub on
     the left, the syllabus numbers as stat boxes on the right */
  var band=function(title,sub,stats){
    return '<section class="pg-band syl-band"><div class="band-row"><div><h3>'+esc(title)+'</h3><p>'+esc(sub)+'</p></div>'
      +'<div class="band-stats">'+stats.map(function(st){
        return '<span><b>'+esc(st[0])+'</b>'+esc(st[1])+'</span>';
      }).join("")+'</div></div></section>';
  };
  if(!chosenExam||!SYLLABUS[chosenExam]){
    var allSubjects=exams.reduce(function(a,e){return a+SYLLABUS[e].length},0);
    var allTopics=exams.reduce(function(a,e){
      return a+SYLLABUS[e].reduce(function(x,r){return x+r[2].length},0);
    },0);
    return ''
     +band("Syllabus","Pick your exam. Its subjects and topics load here, topic by topic, like PYQs and test series follow your exam.",
       [[String(exams.length),"exams"],[String(allSubjects),"subjects"],[String(allTopics),"topics"],["458","study notes"]])
     +chips
     +'<div class="syl-pick">'+exams.map(function(e){
        return '<button onclick="setChosenExam(\''+e+'\');examToast(\''+e+'\')">'+esc(e)
          +'<span>'+SYLLABUS[e].length+' subjects · topic-wise</span></button>';
      }).join("")+'</div>';
  }
  var rows=SYLLABUS[chosenExam];
  var topicCount=rows.reduce(function(a,r){return a+r[2].length},0);
  var questionCount=rows.reduce(function(a,r){
    var n=parseInt(r[1],10);return a+(isNaN(n)?0:n);
  },0);
  return ''
   +band(examShort(chosenExam)+" syllabus",
     chosenExam+". Tap Notes on a subject to study it topic by topic.",
     [[String(rows.length),"subjects"],[String(topicCount),"topics"],
      questionCount?[String(questionCount),"questions"]:["96","flashcard decks"],
      ["458","study notes"]])
   +chips
   +'<div class="syl-grid">'+rows.map(function(r){
      var subj=r[3];
      var mastery=(memberOn&&subj!==null&&typeof SUBJECTS!=="undefined")
        ?'<span class="badge b-exam">'+SUBJECTS[subj][2]+'% mastery</span>':"";
      return '<section class="syl-card"><div class="syl-card-head"><div><h4>'+esc(r[0])+'</h4><p>'+esc(r[1])+' · '+r[2].length+' topics</p></div><span class="sp"></span>'+mastery
       +(subj!==null?'<button class="btn-sm ghostb" onclick="openSubject(\''+N+'\','+subj+')">Notes</button>'
                    :'<button class="btn-sm ghostb" onclick="'+N+'(\'tests\')">Tests</button>')
       +'</div><ul class="syl-topics">'
       +r[2].map(function(t,ti){
          var mapped=subj!==null&&SUBJ_TOPICS[subj]&&SUBJ_TOPICS[subj][ti]&&SUBJ_TOPICS[subj][ti][0]===t;
          return '<li>'+esc(t)+(mapped?'<button onclick="openTopic(\''+N+'\','+subj+','+ti+')" aria-label="Open notes: '+esc(t)+'">Notes ›</button>':"")+'</li>';
        }).join("")
       +'</ul></section>';
    }).join("")+'</div>';
}
function renderSyllabus(){
  if($("mSyllabus"))$("mSyllabus").innerHTML=syllabusHTML("go",false);
  if($("wSyllabus"))$("wSyllabus").innerHTML=syllabusHTML("wGo",true);
  packSyllabusCards();
  /* routeTo shows the screen after rendering; pack once more when the
     cards can be measured at their real height */
  if(window.requestAnimationFrame)requestAnimationFrame(packSyllabusCards);
  sylWatch();
}
renderSyllabus();

/* pages/Courses.dc.html */
function coursesHTML(N,web){
  var tick='<span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>';
  var check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';
  var play='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var chips=[["all","All courses"],["jkssb","JKSSB"],["jkpsc","JKPSC"],["foundation","Foundation"],["current","Current Affairs"]];
  var learn=[
    "Read the FAA syllabus and exam pattern the way the paper-setter does",
    "Plan subject-wise preparation · Accountancy, GK, English and Computer basics",
    "Approach full mocks and PYQs so every attempt raises the next score",
    "Build a revision routine with notes and flashcards that survives a busy week"
  ];
  var soon=[
    {cat:"",search:"jkp constable j&k police jk police",badge:"J&K Police",glyph:"JKP",title:"JKP Constable",desc:"Syllabus-first preparation for the Constable exam, with mocks, PYQs and notes.",bg:"linear-gradient(140deg,#064E3B,#047857 60%,#0E7490)",art:'<circle cx="330" cy="18" r="72" fill="rgba(255,255,255,.12)"/><circle cx="356" cy="96" r="46" fill="rgba(255,159,28,.35)"/><path d="M0 96 L70 44 L128 84 L196 30 L268 88 L330 50 L400 96 L400 118 L0 118 Z" fill="rgba(11,40,86,.28)"/>'},
    {cat:"jkpsc",search:"jkpsc cce prelims civil services",badge:"JKPSC",glyph:"CCE",title:"JKPSC CCE",desc:"Prelims-first preparation for the Combined Competitive Examination, syllabus first.",bg:"linear-gradient(140deg,#3D3A9E,#6D28D9 62%,#9333EA)",art:'<circle cx="336" cy="10" r="78" fill="rgba(255,255,255,.12)"/><circle cx="364" cy="92" r="42" fill="rgba(46,230,168,.32)"/><path d="M0 100 L84 38 L150 86 L226 26 L300 88 L400 44 L400 118 L0 118 Z" fill="rgba(11,40,86,.28)"/>'},
    {cat:"foundation",search:"foundation j&k gk basics polity history geography",badge:"Foundation",glyph:"J&K",title:"Foundation · J&K GK &amp; Basics",desc:"The core every J&amp;K exam shares, in one place.",bg:"linear-gradient(140deg,#7C2D12,#B45309 58%,#FF9F1C)",art:'<circle cx="330" cy="16" r="74" fill="rgba(255,255,255,.14)"/><circle cx="360" cy="98" r="44" fill="rgba(11,40,86,.22)"/><path d="M0 98 L64 48 L132 88 L204 34 L276 90 L400 52 L400 118 L0 118 Z" fill="rgba(11,40,86,.26)"/>'}
  ];
  return '<div class="courses-page '+(web?"is-web":"is-mobile")+'" data-course-cat="all">'
  /* hero */
  +'<section class="course-hero"><div class="course-hero-in"><div class="course-hero-main">'
  +'<div class="course-hero-pills"><span class="course-live-pill"><i></i>1 live today</span><span class="course-hero-pill">English &amp; Urdu</span><span class="course-hero-pill">3 coming soon</span></div>'
  +'<p class="hdr-stats-line"><b>1 live today</b> · English &amp; Urdu · 3 coming soon</p>'
  +'<h3>Courses that teach, <em>then make you practise</em></h3>'
  +'<p class="course-sub">Video lessons in English &amp; Urdu, learn the syllabus, then practise it with mocks and PYQs.</p>'
  +'<div class="course-search"><label class="box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>'
  +'<input type="search" placeholder="Search FAA, JKPSC, foundation…" aria-label="Search courses" data-course-search oninput="courseSearch(this)"></label>'
  +'<button class="find" onclick="courseSearchBtn(this)">Search</button></div>'
  +'<div class="course-chips" role="group" aria-label="Filter courses by category">'
  +chips.map(function(c){return '<button class="course-chip'+(c[0]==="all"?" sel":"")+'" data-course-chip="'+c[0]+'" aria-pressed="'+(c[0]==="all")+'" onclick="courseChip(this)">'+c[1]+'</button>'}).join("")
  +'</div>'
  +'<p class="course-count" data-course-count aria-live="polite"><b>1 live course</b> · 3 coming soon</p></div>'
  +'<button class="course-hero-card" onclick="coursePreview()" aria-label="Watch the JKSSB FAA foundation lesson">'
  +'<span class="hh-cover"><svg viewBox="0 0 340 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="340" height="150" fill="#1D4066"/><circle cx="282" cy="34" r="20" fill="#FF9F1C"/><path d="M0 96 L64 42 L108 80 L160 28 L222 84 L268 50 L340 98 L340 150 L0 150 Z" fill="#2C5282"/><path d="M144 44 L160 28 L178 46 L166 51 L158 41 L150 51 Z" fill="#EAF2FF"/><path d="M0 108 Q56 100 112 108 T224 108 T340 108 L340 150 L0 150 Z" fill="#0E4D64"/><g><path d="M196 122 L262 122 L248 134 L210 134 Z" fill="#FF9F1C"/><path d="M214 122 L224 106 L246 106 L254 122 Z" fill="#FFF3D6"/></g></svg>'
  +'<span class="hh-play">'+play+'</span><span class="hh-dur">1 lesson · 10 min</span></span>'
  +'<span class="hh-body"><span class="badge live">● Live now</span><b>JKSSB FAA · Foundation Course</b>'
  +'<span class="hh-meta">English &amp; Urdu · watch on mobile and web</span>'
  +'<span class="hh-foot"><span class="hh-price">₹400 <small>one-time</small></span><span class="hh-watch">Watch</span></span></span></button>'
  +'</div></section>'
  /* member: continue learning */
  +'<section class="course-continue member-only"><div class="course-thumb" aria-hidden="true">'
  +'<svg viewBox="0 0 104 72" preserveAspectRatio="xMidYMid slice"><path d="M0 52 L24 26 L42 44 L62 18 L84 46 L104 30 L104 72 L0 72 Z" fill="rgba(11,40,86,.45)"/><circle cx="84" cy="15" r="8" fill="#FF9F1C"/></svg>'
  +'<button class="play" onclick="coursePreview()" aria-label="Resume the foundation lesson">'+play+'</button></div>'
  +'<div class="grow"><span class="badge b-exam">Continue learning</span>'
  +'<h4>JKSSB FAA · Foundation Course</h4><p data-course-min>The live foundation lesson · 4 of 10 minutes watched</p>'
  +'<div class="course-progress"><div class="lab"><span>Lesson progress</span><span data-course-pct>40%</span></div><div class="m-bar"><div class="m-fill" data-course-bar style="width:40%"></div></div></div></div>'
  +'<button class="btn-sm purple" style="padding:14px 22px" data-course-resume onclick="coursePreview()">Resume lesson</button></section>'
  /* guest: start free */
  +'<section class="course-guest guest-only"><div class="course-thumb" aria-hidden="true">'
  +'<svg viewBox="0 0 104 72" preserveAspectRatio="xMidYMid slice"><path d="M0 52 L24 26 L42 44 L62 18 L84 46 L104 30 L104 72 L0 72 Z" fill="rgba(11,40,86,.45)"/><circle cx="84" cy="15" r="8" fill="#2EE6A8"/></svg>'
  +'<button class="play" onclick="openFreeTests('+web+')" aria-label="Browse 64 free tests">'+play+'</button></div>'
  +'<div class="grow"><span class="badge b-free">Start free</span>'
  +'<h4>Not sure yet? Attempt a free mock first</h4><p>64 free tests, no signup needed, enrol only when the course earns it.</p></div>'
  +'<button class="btn-sm mint" style="padding:14px 22px" onclick="openFreeTests('+web+')">Browse free tests</button></section>'
  /* featured course + sticky price */
  +'<div class="course-layout" data-course-item data-cats="jkssb foundation" data-search="jkssb faa finance accounts assistant foundation course video lesson accountancy">'
  +'<article class="course-featured">'
  +'<div class="course-cover"><svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of Dal Lake with a shikara, houseboats and snow-capped Pir Panjal mountains at dusk">'
  +'<rect width="800" height="380" fill="#153A73"/><circle cx="664" cy="76" r="42" fill="#FF9F1C"/><circle cx="664" cy="76" r="66" fill="rgba(255,159,28,.18)"/>'
  +'<circle cx="110" cy="58" r="3" fill="#C9D2E8"/><circle cx="210" cy="38" r="2.4" fill="#C9D2E8"/><circle cx="470" cy="52" r="2.8" fill="#C9D2E8"/><circle cx="560" cy="110" r="2.2" fill="#C9D2E8"/>'
  +'<path d="M0 238 L150 104 L252 196 L372 66 L510 202 L616 118 L800 244 L800 380 L0 380 Z" fill="#2C5282"/>'
  +'<path d="M336 102 L372 66 L410 104 L388 116 L370 96 L352 116 Z" fill="#EAF2FF"/><path d="M122 130 L150 104 L180 132 L162 140 L148 124 L134 140 Z" fill="#EAF2FF"/>'
  +'<path d="M0 262 Q130 244 260 262 T520 262 T800 262 L800 380 L0 380 Z" fill="#0E4D64"/>'
  +'<path d="M0 300 Q150 286 300 300 T600 300 T800 296 L800 380 L0 380 Z" fill="#0A3A4D"/>'
  +'<g><path d="M492 312 L640 312 L612 334 L520 334 Z" fill="#FF9F1C"/><path d="M532 312 L552 282 L598 282 L618 312 Z" fill="#FFF3D6"/><rect x="572" y="266" width="6" height="20" fill="#FFF3D6"/><path d="M640 312 L668 294 L672 302 L648 320 Z" fill="#2EE6A8"/></g>'
  +'<g opacity=".9"><path d="M120 326 L226 326 L206 342 L140 342 Z" fill="#2EE6A8"/><path d="M150 326 L164 304 L196 304 L210 326 Z" fill="#EAF2FF"/></g>'
  +'<path d="M60 352 Q200 342 340 352 T620 352" stroke="rgba(46,230,168,.5)" stroke-width="4" fill="none" stroke-linecap="round"/>'
  +'</svg>'
  +'<div class="course-cover-badges"><span class="badge live">● Live now</span><span class="badge">JKSSB · FAA</span><span class="badge">Foundation</span></div>'
  +'<div class="course-cover-foot"><button class="course-preview-btn" onclick="coursePreview()"><span class="play">'+play+'</span>Watch the lesson</button>'
  +'<span class="course-duration">1 lesson · 10 min</span></div></div>'
  +'<div class="course-body">'
  +'<div class="course-badges"><span class="badge b-best">Featured course</span><span class="badge b-exam">English &amp; Urdu</span></div>'
  +'<h4 class="course-title">JKSSB FAA · Foundation Course</h4>'
  +'<p class="course-desc">A focused foundation for the Finance Accounts Assistant exam: what the paper actually asks, how to sequence the subjects, and how to turn mocks, notes and flashcards into marks. One lesson is live today; more are added here as they are recorded.</p>'
  +'<div class="course-meta"><div class="cell"><b>1</b><span>video lesson live</span></div><div class="cell"><b>10 min</b><span>total watch time</span></div><div class="cell"><b>English + Urdu</b><span>lesson language</span></div><div class="cell"><b>₹400</b><span>one-time price</span></div></div>'
  +'<div class="course-path"><div class="step"><b><i>1</i>Watch the lesson</b><p>The live foundation lesson, what the FAA paper asks and how to sequence subjects.</p></div><div class="step"><b><i>2</i>Practise the same day</b><p>Matching notes, flashcards and tests sit one tap below, so the lesson turns into marks.</p></div><div class="step"><b><i>3</i>Grow with the course</b><p>New lessons join this course as they are recorded, the count above only changes when they are real.</p></div></div>'
  +'<div class="course-sec"><h5>What you will learn</h5>'
  +'<p class="sub">Four outcomes from one focused foundation, no padded syllabus.</p><div class="learn-grid">'+learn.map(function(l){return '<div class="learn-item">'+tick+'<span>'+l+'</span></div>'}).join("")+'</div>'
  +'<div class="course-tags"><span>Accountancy</span><span>J&amp;K GK</span><span>English</span><span>Computer basics</span><span>Mocks &amp; PYQs</span><span>Revision routine</span></div></div>'
  +'</div></article>'
  /* sticky price card */
  +'<aside class="course-price" aria-label="Enrol in the JKSSB FAA Foundation Course">'
  +'<p class="price-label">JKSSB FAA · Foundation</p>'
  +'<p class="amount">₹400 <small>one-time</small></p>'
  +'<p class="price-sub">1 lesson · 10 min · English &amp; Urdu</p>'
  +'<button class="course-enrol guest-only" onclick="courseEnrol(\''+N+'\')">Enrol now: ₹400</button>'
  +'<button class="course-enrol member-only" onclick="coursePreview()">Watch the lesson</button>'
    +'<p class="assure">UPI accepted · 7-day refund · coins apply at checkout (10 = ₹1)</p>'
  +'<ul><li>'+check+'<span>1 video lesson · 10 minutes</span></li>'
  +'<li>'+check+'<span>English &amp; Urdu</span></li>'
  +'<li>'+check+'<span>Watch on mobile and web</span></li>'
  +'<li>'+check+'<span>New lessons added to this course as they are recorded</span></li></ul>'
  +'<div class="pro-compare"><h5>Or go <span>PRO</span>: ₹599/year</h5>'
  +'<p>Preparing for more than one exam? PRO covers premium mocks and full analysis across every exam, for about ₹50 a month.</p>'
  +'<div class="vs"><div><span>This course</span><b>₹400 · one course</b></div>'
  +'<div class="hl"><span>JKEXAM PRO</span><b>₹599/yr · every exam</b></div></div>'
  +'<button onclick="'+N+'(\'pro\')">Compare Free vs PRO</button></div>'
  +'<div class="course-help"><div><b>Questions before you enrol?</b><span>Ask us on WhatsApp, replies within 24 hours. UPI accepted, 7-day refund, no card needed to try the free tests first.</span></div>'
  +'<button onclick="toast(\'Support on WhatsApp, replies within 24 hours\')">Ask a question</button></div>'
  +'</aside></div>'
  /* includes + curriculum: full-width row under the price layout, so neither
     column ends in blank space below Compare Free vs PRO */
  +'<section class="course-more" data-course-item data-course-extra="1" data-cats="jkssb foundation" data-search="jkssb faa foundation notes flashcards tests curriculum lesson">'
  +'<div class="course-more-card course-learn-card"><h5>Learn it, then practise it</h5><p class="sub">The lesson sits in the full JKEXAM library, one tap away.</p>'
  +'<div class="includes-grid">'
  +'<button class="include-tile" onclick="coursePreview()"><span class="ic" style="background:var(--tint-mint2);color:var(--mint-d)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="3"/><path d="M10.5 9.5 15 12l-4.5 2.5z"/></svg></span><b>1 video lesson</b><span>10 minutes, live now</span><span class="go">Watch</span></button>'
  +'<button class="include-tile" onclick="'+N+'(\'subject\')"><span class="ic" style="background:var(--tint-saffron2);color:var(--saffron-d)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 1 2-2h13"/></svg></span><b>458 study notes</b><span>Topic-wise, English &amp; Urdu</span><span class="go">Browse notes</span></button>'
  +'<button class="include-tile" onclick="openFlashcards(\''+N+'\',0)"><span class="ic" style="background:var(--tint-pink);color:#EC4899"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="14" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg></span><b>96 flashcard decks</b><span>Spaced-repetition revision</span><span class="go">Revise</span></button>'
  +'<button class="include-tile" onclick="'+N+'(\'tests\')"><span class="ic" style="background:var(--lilac2);color:var(--purple-text)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg></span><b>112 tests</b><span>64 free · mocks &amp; PYQs</span><span class="go">Browse tests</span></button>'
  +'</div></div>'
  +'<div class="course-more-card course-curriculum-card"><h5>Curriculum</h5><p class="sub">Exactly what exists today, nothing padded, nothing promised twice.</p>'
  +'<div class="acc">'
  +'<div class="acc-item open"><button class="acc-btn" aria-expanded="true" onclick="courseAcc(this)"><span class="num">1</span><span class="t"><b>Available now</b><span>1 lesson · 10 minutes</span></span><span class="chev" aria-hidden="true">▾</span></button>'
  +'<div class="acc-panel"><div class="lesson-row"><button class="play" onclick="coursePreview()" aria-label="Play the live foundation lesson">'+play+'</button>'
  +'<div class="grow"><b>The live foundation lesson</b><span>Video · 10 min · English &amp; Urdu</span></div>'
  +'<button class="btn-sm purple guest-only" onclick="courseEnrol(\''+N+'\')">Enrol to watch</button>'
  +'<button class="btn-sm purple member-only" onclick="coursePreview()">Watch lesson</button></div></div></div>'
  +'<div class="acc-item"><button class="acc-btn" aria-expanded="false" onclick="courseAcc(this)"><span class="num">2</span><span class="t"><b>Pair it with practice</b><span>458 notes · 96 decks · 112 tests</span></span><span class="chev" aria-hidden="true">▾</span></button>'
  +'<div class="acc-panel"><p>Watch, then lock it in: read the matching notes, flip the flashcards until they stick, and prove it in a mock.</p>'
  +'<div class="acc-links"><button class="btn-sm ghostb" onclick="'+N+'(\'subject\')">Browse 458 notes</button>'
  +'<button class="btn-sm ghostb" onclick="openFlashcards(\''+N+'\',0)">Open flashcards</button>'
  +'<button class="btn-sm ghostb" onclick="startPlayer()">Attempt a test</button></div></div></div>'
  +'<div class="acc-item"><button class="acc-btn" aria-expanded="false" onclick="courseAcc(this)"><span class="num">3</span><span class="t"><b>More lessons coming soon</b><span>Added here as they are recorded</span></span><span class="chev" aria-hidden="true">▾</span></button>'
  +'<div class="acc-panel"><p>New lessons join this curriculum the day they are real, the lesson count above updates only then. Want a WhatsApp when the next one lands?</p>'
  +'<div class="acc-links"><button class="btn-sm ghostb" onclick="notifyTap(this)">Notify me</button></div></div></div>'
  +'</div></div>'
  +'</section>'
  /* coming soon */
  +'<section data-course-soon><div class="course-soon-head"><h4>More courses coming soon</h4><p>Tap Notify me and we will WhatsApp you when each course opens.</p></div>'
  +'<div class="soon-grid">'
  +soon.map(function(s){
    return '<article class="soon-card" data-course-item data-soon="1" data-cats="'+s.cat+'" data-search="'+s.search+'">'
    +'<div class="soon-cover" style="background:'+s.bg+'"><svg viewBox="0 0 400 118" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+s.art+'</svg>'
    +'<span class="badge">Coming soon</span><span class="glyph" aria-hidden="true">'+s.glyph+'</span></div>'
    +'<div class="soon-body"><span class="badge b-exam" style="align-self:flex-start">'+s.badge+'</span>'
    +'<h5 style="margin-top:10px">'+s.title+'</h5><p>'+s.desc+'</p>'
    +'<p class="soon-meta">Coming soon</p>'
    +'<div class="foot"><button class="btn-sm ghostb" onclick="notifyTap(this)">Notify me</button></div></div></article>';
  }).join("")
  +'</div></section>'
  /* empty state */
  +'<section class="course-empty" data-course-empty>'
  +'<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8M8.5 11h5"/></svg></div>'
  +'<h4 data-course-empty-title>No course here yet</h4>'
  +'<p data-course-empty-text>Nothing matches that filter today. Tap Notify me and we will WhatsApp you when it opens. Meanwhile, notes, flashcards and free tests are ready.</p>'
  +'<div class="actions"><button class="btn-sm purple" style="padding:13px 22px" onclick="notifyTap(this)">Notify me</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 22px" onclick="courseClear(this)">Show all courses</button>'
  +'<button class="btn-sm mint" style="padding:13px 22px" onclick="openFreeTests('+web+')">Browse 64 free tests</button></div></section>'
  /* mobile sticky buy bar */
  +'<div class="course-buybar" data-course-buybar><div class="amt">₹400<span>FAA · 1 lesson</span></div>'
  +'<button class="guest-only" onclick="courseEnrol(\''+N+'\')">Enrol now</button>'
  +'<button class="member-only" onclick="coursePreview()">Watch lesson</button></div>'
  +'</div>';
}
function courseApply(page){
  var cat=page.getAttribute("data-course-cat")||"all";
  var input=page.querySelector("[data-course-search]");
  var q=input?input.value.trim().toLowerCase():"";
  var live=0,soon=0;
  Array.prototype.forEach.call(page.querySelectorAll("[data-course-item]"),function(item){
    var cats=(item.getAttribute("data-cats")||"").split(" ");
    var hay=(item.getAttribute("data-search")||"")+" "+item.textContent.toLowerCase();
    var show=(cat==="all"||cats.indexOf(cat)>-1)&&(!q||hay.indexOf(q)>-1);
    item.style.display=show?"":"none";
    if(show&&!item.getAttribute("data-course-extra")){if(item.getAttribute("data-soon"))soon++;else live++}
  });
  var soonSec=page.querySelector("[data-course-soon]");
  if(soonSec)soonSec.style.display=soon?"":"none";
  var bar=page.querySelector("[data-course-buybar]");
  if(bar)bar.style.display=live?"":"none";
  var empty=page.querySelector("[data-course-empty]");
  if(empty){
    empty.classList.toggle("show",live+soon===0);
    var names={jkssb:"JKSSB",jkpsc:"JKPSC",foundation:"Foundation",current:"Current Affairs"};
    var title=empty.querySelector("[data-course-empty-title]");
    if(title)title.textContent=q?('No course matches “'+input.value.trim()+'” yet'):(names[cat]?("No "+names[cat]+" course yet"):"No course here yet");
  }
  var count=page.querySelector("[data-course-count]");
  if(count){
    if(live+soon===0)count.innerHTML="Nothing here yet · <b>notify-me is open</b>";
    else count.innerHTML="<b>"+live+" live course"+(live===1?"":"s")+"</b> · "+soon+" coming soon";
  }
}
function courseChip(btn){
  var page=btn.closest(".courses-page");
  page.setAttribute("data-course-cat",btn.getAttribute("data-course-chip"));
  Array.prototype.forEach.call(page.querySelectorAll("[data-course-chip]"),function(c){
    var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on?"true":"false");
  });
  courseApply(page);
}
function courseSearch(input){courseApply(input.closest(".courses-page"))}
function courseSearchBtn(btn){
  var page=btn.closest(".courses-page");
  courseApply(page);
  var input=page.querySelector("[data-course-search]");
  var count=page.querySelector("[data-course-count]");
  toast(input&&input.value.trim()?("Courses matching “"+input.value.trim()+"”"):("Showing all courses, 1 live, 3 coming soon"));
  if(count)count.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function courseClear(btn){
  var page=btn.closest(".courses-page");
  var input=page.querySelector("[data-course-search]");
  if(input)input.value="";
  var all=page.querySelector('[data-course-chip="all"]');
  if(all)courseChip(all);else courseApply(page);
}
function courseAcc(btn){
  var item=btn.closest(".acc-item"),open=item.classList.toggle("open");
  btn.setAttribute("aria-expanded",open?"true":"false");
}
/* pages/CoursePlayer.dc.html · #/course-player
   The one live lesson (10 min) plays here in four chapters. Playback is
   simulated in this prototype: production must stream the real lesson
   from video hosting (see IMPLEMENTATION.md) and persist progress,
   completion and notes per enrolled user on the server. Guests see a
   locked preview with log-in / enrol actions and no progress; a logged-in
   (enrolled demo) member can play, seek, change speed, toggle captions,
   mark complete and move between chapters with the Prev/Next buttons
   in the player's bottom control bar only (the centre overlay is just
   the big Play/Pause), so chapter navigation also works in fullscreen,
   fullscreen targets the stage
   wrapper and the overlay auto-hides while playing, returning on tap or
   hover. The player starts at the top of the page (no course header
   above it). Progress syncs back to the
   Continue Learning card on Courses. */
var CP_CHAPTERS=[
  {t:"Welcome, what the FAA paper asks",start:0,end:150,cap:"Welcome. First, read the FAA paper the way the paper-setter wrote it."},
  {t:"Sequence the subjects",start:150,end:300,cap:"Sequence the subjects · Accountancy first, then GK, English and Computer basics."},
  {t:"Turn mocks and PYQs into marks",start:300,end:450,cap:"Every mock and PYQ should raise the next score. Review mistakes the same day."},
  {t:"Build a revision routine",start:450,end:600,cap:"Close with a revision routine, notes and flashcards, a little every day."}
];
var CP={time:240,max:240,dur:600,playing:false,speed:1,captions:true,done:false,tab:"notes",notes:"",timer:null};
function cpFmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2)}
function cpChapterIdx(){for(var i=CP_CHAPTERS.length-1;i>=0;i--){if(CP.time>=CP_CHAPTERS[i].start)return i}return 0}
function cpPct(){return CP.done?100:Math.round(CP.max/CP.dur*100)}
function cpChaptersDone(){var n=0;CP_CHAPTERS.forEach(function(c){if(CP.done||CP.max>=c.end)n++});return n}
function cpIcon(name){
  if(name==="play")return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  if(name==="pause")return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
  if(name==="check")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';
  if(name==="lock")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>';
  if(name==="full")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  if(name==="prev")return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4.5" y="5" width="2.6" height="14" rx="1.2"/><path d="M20 5.5v13L9.5 12z"/></svg>';
  if(name==="next")return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.9" y="5" width="2.6" height="14" rx="1.2"/><path d="M4 5.5v13L14.5 12z"/></svg>';
  if(name==="doc")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/></svg>';
  if(name==="book")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4a2 2 0 0 1 2-2h13v18H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 1 2-2h13"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="14" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg>';
}
function coursePlayerHTML(N,web){
  var member=memberOn;
  var art='<svg class="cp-art" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of Dal Lake with a shikara, houseboats and snow-capped Pir Panjal mountains at dusk">'
  +'<rect width="800" height="450" fill="#153A73"/><circle cx="664" cy="86" r="42" fill="#FF9F1C"/><circle cx="664" cy="86" r="66" fill="rgba(255,159,28,.18)"/>'
  +'<circle cx="110" cy="64" r="3" fill="#C9D2E8"/><circle cx="210" cy="44" r="2.4" fill="#C9D2E8"/><circle cx="470" cy="58" r="2.8" fill="#C9D2E8"/>'
  +'<path d="M0 282 L150 128 L252 232 L372 84 L510 240 L616 142 L800 288 L800 450 L0 450 Z" fill="#2C5282"/>'
  +'<path d="M336 122 L372 84 L410 124 L388 136 L370 114 L352 136 Z" fill="#EAF2FF"/><path d="M122 154 L150 128 L180 156 L162 164 L148 148 L134 164 Z" fill="#EAF2FF"/>'
  +'<path d="M0 312 Q130 294 260 312 T520 312 T800 312 L800 450 L0 450 Z" fill="#0E4D64"/>'
  +'<path d="M0 356 Q150 342 300 356 T600 356 T800 352 L800 450 L0 450 Z" fill="#0A3A4D"/>'
  +'<g><path d="M492 368 L640 368 L612 392 L520 392 Z" fill="#FF9F1C"/><path d="M532 368 L552 336 L598 336 L618 368 Z" fill="#FFF3D6"/><rect x="572" y="320" width="6" height="20" fill="#FFF3D6"/></g>'
  +'<g opacity=".9"><path d="M120 384 L226 384 L206 402 L140 402 Z" fill="#2EE6A8"/><path d="M150 384 L164 360 L196 360 L210 384 Z" fill="#EAF2FF"/></g></svg>';
  var stage='<div class="cp-stage controls-on" data-cp-stage onclick="cpStageTap(event,this)" onpointermove="cpStageMove(event,this)">'+art+'<div class="cp-shade"></div>'
  +'<div class="cp-topbar"><span class="badge live">● Lesson 1 · Live</span><span class="badge">English &amp; Urdu</span>'
  +(member?'<span class="cp-chapter-now" data-cp-chapter></span>':'<span class="cp-chapter-now">10 min · 4 chapters</span>')+'</div>';
  if(member){
    stage+='<div class="cp-center-row">'
    +'<button class="cp-center" data-cp-play onclick="cpTogglePlay()" aria-label="Play the foundation lesson">'+cpIcon("play")+'</button>'
    +'</div>'
    +'<p class="cp-caption" data-cp-caption><span data-cp-caption-text></span></p>'
    +'<div class="cp-controls"><input class="cp-seek" type="range" min="0" max="600" step="1" value="'+Math.round(CP.time)+'" data-cp-seek oninput="cpSeek(this.value)" aria-label="Seek in the foundation lesson">'
    +'<div class="cp-ctl-row">'
    +'<button class="cp-ctl" data-cp-prev onclick="cpPrevChapter()" title="Previous chapter" aria-label="Previous chapter">'+cpIcon("prev")+'<span class="cp-ctl-word">Prev</span></button>'
    +'<button class="cp-ctl" data-cp-play onclick="cpTogglePlay()" aria-label="Play the foundation lesson">'+cpIcon("play")+'<span data-cp-play-word>Play</span></button>'
    +'<button class="cp-ctl" data-cp-next onclick="cpNextChapter()" title="Next chapter" aria-label="Next chapter">'+cpIcon("next")+'<span class="cp-ctl-word">Next</span></button>'
    +'<span class="cp-time" data-cp-time>4:00 / 10:00</span><span class="sp"></span>'
    +'<button class="cp-ctl" data-cp-cc aria-pressed="true" onclick="cpToggleCaptions()" aria-label="Toggle captions">CC</button>'
    +'<button class="cp-ctl" data-cp-speed onclick="cpCycleSpeed()" aria-label="Change playback speed">1x</button>'
    +'<button class="cp-ctl icon-only" onclick="cpFullscreen(this)" aria-label="Watch in fullscreen">'+cpIcon("full")+'</button>'
    +'</div></div>';
  }else{
    stage+='<div class="cp-locked"><div class="cp-locked-in"><span class="cp-lock-ic">'+cpIcon("lock")+'</span>'
    +'<h4>This lesson is locked</h4><p>Log in and enrol to watch the 10-minute foundation lesson, save your progress and keep notes beside the video.</p>'
    +'<div class="acts"><button class="btn-sm purple" onclick="openLogin(\'course-player\')">Log in to watch</button>'
    +'<button class="btn-sm" style="background:var(--saffron);color:#0B2856" onclick="courseEnrol(\''+N+'\')">Enrol now: ₹400</button></div>'
    +'</div></div>';
  }
  stage+='</div>';
  var actions=member
    ?'<div class="cp-actions"><button class="btn-sm mint" data-cp-complete onclick="cpMarkComplete()">Mark lesson complete</button>'
     +'<button class="btn-sm purple" onclick="startPlayer(\'FAA Foundation, practice quiz\')">Practice quiz</button></div>'
    :'<div class="cp-actions"><button class="btn-sm purple" onclick="openLogin(\'course-player\')">Log in to watch</button>'
     +'<button class="btn-sm ghostb" onclick="courseEnrol(\''+N+'\')">Enrol now: ₹400</button>'
     +'<button class="btn-sm ghostb" onclick="openFreeTests('+web+')">Browse 64 free tests</button></div>';
  var tabs='<div class="cp-tabs" role="tablist" aria-label="Lesson panels">'
  +[["notes","Notes"],["resources","Resources"],["practice","Practice"]].map(function(t){
      return '<button role="tab" data-cp-tab-btn="'+t[0]+'" aria-selected="'+(CP.tab===t[0])+'" class="'+(CP.tab===t[0]?"sel":"")+'" onclick="cpTab(\''+t[0]+'\')">'+t[1]+'</button>';
    }).join("")+'</div>';
  var notesPanel=member
    ?'<h5>Your notes for this lesson</h5><p class="sub">Jot the points you want to revise. Add a timestamp to jump back to that moment later.</p>'
     +'<label class="sr-only" for="'+(web?"w":"m")+'CpNotes">Your notes for this lesson</label>'
     +'<textarea class="cp-note" id="'+(web?"w":"m")+'CpNotes" data-cp-notes placeholder="Write your notes here…" oninput="cpNotesInput(this)">'+esc(CP.notes)+'</textarea>'
     +'<div class="cp-actions"><button class="btn-sm purple" onclick="cpSaveNotes()">Save notes</button>'
     +'<button class="btn-sm ghostb" onclick="cpAddTimestamp()">Add timestamp at <span data-cp-stamp>4:00</span></button></div>'
    :'<h5>Notes open with the lesson</h5><p class="sub">Log in to write timestamped notes beside the video and pick them up on any device.</p>'
     +'<div class="cp-actions"><button class="btn-sm purple" onclick="openLogin(\'course-player\')">Log in to take notes</button></div>';
  var resourcesPanel='<h5>Lesson resources</h5><p class="sub">Everything that pairs with this lesson, in one place.</p>'
  +'<div class="cp-resource"><span class="ic" style="background:var(--tint-red2);color:var(--red)">'+cpIcon("doc")+'</span>'
  +'<span class="grow"><b>Foundation lesson notes</b><span>PDF · English &amp; Urdu · chapter summary</span></span>'
  +(member?'<button class="btn-sm ghostb" onclick="cpDownloadNotes()">Download PDF</button>'
          :'<button class="btn-sm ghostb" onclick="openLogin(\'course-player\')">Log in to download</button>')+'</div>'
  +'<div class="cp-resource"><span class="ic" style="background:var(--tint-saffron2);color:var(--saffron-d)">'+cpIcon("book")+'</span>'
  +'<span class="grow"><b>458 study notes</b><span>Topic-wise, English &amp; Urdu</span></span>'
  +'<button class="btn-sm ghostb" onclick="'+N+'(\'study\')">Browse notes</button></div>'
  +'<div class="cp-resource"><span class="ic" style="background:var(--tint-pink);color:#EC4899">'+cpIcon("cards")+'</span>'
  +'<span class="grow"><b>96 flashcard decks</b><span>Spaced-repetition revision</span></span>'
  +'<button class="btn-sm ghostb" onclick="openFlashcards(\''+N+'\',0)">Open flashcards</button></div>';
  var practicePanel='<h5>Check what stuck</h5><p class="sub">A short practice set on the foundation lesson, explanations after every answer.</p>'
  +'<div class="cp-actions"><button class="btn-sm mint" onclick="startPlayer(\'FAA Foundation, practice quiz\')">Start practice quiz</button>'
  +'<button class="btn-sm ghostb" onclick="'+N+'(\'tests\')">Browse all 112 tests</button></div>';
  var panels='<section class="cp-panel" data-cp-panel="notes" role="tabpanel">'+notesPanel+'</section>'
  +'<section class="cp-panel" data-cp-panel="resources" role="tabpanel">'+resourcesPanel+'</section>'
  +'<section class="cp-panel" data-cp-panel="practice" role="tabpanel">'+practicePanel+'</section>';
  var rows=CP_CHAPTERS.map(function(c,i){
    return '<button class="cp-row" data-cp-row="'+i+'" onclick="'+(member?'cpSeekChapter('+i+')':'openLogin(\'course-player\')')+'" aria-label="Chapter '+(i+1)+': '+c.t+'">'
    +'<span class="st" data-cp-row-icon>'+cpIcon(member?"play":"lock")+'</span>'
    +'<span class="grow"><b>'+(i+1)+'. '+c.t+'</b><small>'+cpFmt(c.start)+' - '+cpFmt(c.end)+' · 2 min 30 sec</small></span>'
    +'<span class="state" data-cp-row-state>'+(member?"Up next":"Locked")+'</span></button>';
  }).join("")
  +'<button class="cp-row locked" onclick="cpNotifyNext()" aria-label="More lessons coming soon, locked">'
  +'<span class="st">'+cpIcon("lock")+'</span>'
  +'<span class="grow"><b>More lessons coming soon</b><small>Added here as they are recorded</small></span>'
  +'<span class="state">Locked</span></button>';
  var side=(member
    ?'<section class="cp-side-card"><h5>Course progress</h5><p class="sub" data-cp-chapters>1 of 4 chapters complete</p>'
     +'<div class="cp-progress"><div class="lab"><span>Lesson progress</span><span data-cp-pct>40%</span></div>'
     +'<div class="m-bar"><div class="m-fill" data-cp-bar style="width:40%"></div></div></div>'
     +'<p class="sub" style="margin-top:10px" data-cp-min>4 of 10 minutes watched</p></section>'
    :'<section class="cp-enrol-card"><h5>Watch the full lesson</h5>'
     +'<p>One focused foundation lesson today, new lessons join this course as they are recorded.</p>'
     +'<p class="amount">₹400 <small>one-time</small></p>'
     +'<div class="acts"><button class="btn-sm" style="background:var(--saffron);color:#0B2856" onclick="courseEnrol(\''+N+'\')">Enrol now: ₹400</button>'
     +'<button class="btn-sm ghostb" onclick="openLogin(\'course-player\')">Log in</button></div>'
     +'<p class="assure">UPI accepted · 7-day refund · coins apply at checkout</p></section>')
  +'<section class="cp-side-card"><h5>Lesson chapters</h5><p class="sub">Lesson 1 · The live foundation lesson · 10 min</p>'
  +'<div class="cp-chapter-list">'+rows+'</div></section>';
  return '<div class="cp-page '+(web?"is-web":"is-mobile")+'">'
  
  +'<div class="cp-layout"><div class="cp-main">'+stage
  +'<section class="cp-lesson-card"><span class="badge b-free">Lesson 1 of 1 live</span>'
  +'<h4>The live foundation lesson</h4>'
  +'<p>What the FAA paper actually asks, how to sequence Accountancy, GK, English and Computer basics, and how to turn mocks, PYQs, notes and flashcards into marks.</p>'
  +actions+'</section>'
  +'<section class="cp-lesson-card">'+tabs+'<div style="margin-top:18px">'+panels+'</div></section>'
  +'</div><aside class="cp-side">'+side+'</aside></div></div>';
}
function renderCoursePlayer(){
  if(!memberOn)cpPause();
  if($("mCoursePlayer"))$("mCoursePlayer").innerHTML=coursePlayerHTML("go",false);
  if($("wCoursePlayer"))$("wCoursePlayer").innerHTML=coursePlayerHTML("wGo",true);
  cpApplyTab();cpSync();
}
function cpSync(){
  var idx=cpChapterIdx(),pct=cpPct(),mins=Math.floor(CP.max/60);
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-stage]"),function(el){el.classList.toggle("playing",CP.playing)});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-play]"),function(b){
    var word=b.querySelector("[data-cp-play-word]");
    b.innerHTML=cpIcon(CP.playing?"pause":"play")+(word?'<span data-cp-play-word>'+(CP.playing?"Pause":"Play")+'</span>':"");
    b.setAttribute("aria-label",(CP.playing?"Pause":"Play")+" the foundation lesson");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-seek]"),function(el){el.value=Math.round(CP.time)});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-time]"),function(el){el.textContent=cpFmt(CP.time)+" / "+cpFmt(CP.dur)});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-stamp]"),function(el){el.textContent=cpFmt(CP.time)});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-chapter]"),function(el){el.textContent="Chapter "+(idx+1)+" of 4 · "+CP_CHAPTERS[idx].t});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-caption]"),function(el){el.hidden=!CP.captions});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-caption-text]"),function(el){el.textContent=CP_CHAPTERS[idx].cap});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-cc]"),function(b){
    b.classList.toggle("on",CP.captions);b.setAttribute("aria-pressed",CP.captions?"true":"false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-speed]"),function(b){b.textContent=CP.speed+"x"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-pct]"),function(el){el.textContent=pct+"%"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-bar]"),function(el){el.style.width=pct+"%"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-min]"),function(el){el.textContent=mins+" of 10 minutes watched"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-chapters]"),function(el){el.textContent=cpChaptersDone()+" of 4 chapters complete"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-complete]"),function(b){
    b.textContent=CP.done?"Lesson completed":"Mark lesson complete";b.disabled=CP.done;
  });
  var prevLabel=idx===0?"Previous chapter":"Previous chapter: "+CP_CHAPTERS[idx-1].t;
  var nextLabel=idx>=CP_CHAPTERS.length-1?"Next chapter":"Next chapter: "+CP_CHAPTERS[idx+1].t;
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-prev]"),function(b){
    b.disabled=idx===0;b.title=prevLabel;b.setAttribute("aria-label",prevLabel);
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-next]"),function(b){
    b.disabled=idx>=CP_CHAPTERS.length-1;b.title=nextLabel;b.setAttribute("aria-label",nextLabel);
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-row]"),function(row){
    var i=parseInt(row.getAttribute("data-cp-row"),10),c=CP_CHAPTERS[i];
    var done=CP.done||CP.max>=c.end,current=memberOn&&i===idx&&!CP.done;
    row.classList.toggle("done",memberOn&&done&&!current);
    row.classList.toggle("current",current);
    row.classList.toggle("locked",!memberOn);
    var icon=row.querySelector("[data-cp-row-icon]"),state=row.querySelector("[data-cp-row-state]");
    if(icon)icon.innerHTML=cpIcon(!memberOn?"lock":done&&!current?"check":"play");
    if(state)state.textContent=!memberOn?"Locked":current?(CP.playing?"Playing":"Current"):done?"Completed":"Up next";
  });
  /* Continue Learning card on Courses stays in sync */
  Array.prototype.forEach.call(document.querySelectorAll("[data-course-pct]"),function(el){el.textContent=pct+"%"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-course-bar]"),function(el){el.style.width=pct+"%"});
  Array.prototype.forEach.call(document.querySelectorAll("[data-course-min]"),function(el){
    el.textContent=CP.done?"The live foundation lesson · completed":"The live foundation lesson · "+mins+" of 10 minutes watched";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-course-resume]"),function(el){
    el.textContent=CP.done?"Watch again":CP.max>0?"Resume lesson":"Start lesson";
  });
}
function cpTick(){
  CP.time+=0.25*CP.speed;
  if(CP.time>CP.max)CP.max=Math.min(CP.time,CP.dur);
  if(CP.time>=CP.dur){cpFinish();return}
  cpSync();
}
/* Overlay controls: visible while paused; while playing they fade out
   after a short idle and return on tap (touch) or mouse move / hover.
   Fullscreen targets the stage wrapper, so Prev/Next stay available. */
function cpShowControls(stage){
  if(!stage)return;
  stage.classList.add("controls-on");
  if(stage._cpHide)clearTimeout(stage._cpHide);
  if(CP.playing)stage._cpHide=setTimeout(function(){stage.classList.remove("controls-on")},2800);
}
function cpShowAllControls(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-stage]"),cpShowControls);
}
function cpStageTap(e,stage){
  if(e.target.closest&&e.target.closest("button,input,a,textarea,select"))return;
  if(CP.playing&&!stage.classList.contains("controls-on")){cpShowControls(stage);return}
  cpTogglePlay();
}
function cpStageMove(e,stage){
  if(e.pointerType&&e.pointerType!=="mouse")return;
  cpShowControls(stage);
}
function cpPlay(){
  if(!memberOn){openLogin("course-player");return}
  if(CP.time>=CP.dur)CP.time=0;
  CP.playing=true;
  if(!CP.timer)CP.timer=setInterval(cpTick,250);
  cpSync();cpShowAllControls();
}
function cpPause(){
  CP.playing=false;
  if(CP.timer){clearInterval(CP.timer);CP.timer=null}
  if(typeof document!=="undefined"){cpSync();cpShowAllControls()}
}
function cpTogglePlay(){if(CP.playing)cpPause();else cpPlay()}
function cpFinish(){
  CP.time=CP.dur;CP.max=CP.dur;CP.done=true;cpPause();
  toast("Lesson complete",{sub:"Progress saved, try the practice quiz to lock it in",duration:3600});
  cpSync();
}
function cpSeek(v){
  if(!memberOn)return;
  CP.time=Math.max(0,Math.min(CP.dur,parseFloat(v)||0));
  if(CP.time>CP.max)CP.max=CP.time;
  if(CP.time>=CP.dur){cpFinish();return}
  cpSync();
}
function cpSeekChapter(i){
  if(!memberOn){openLogin("course-player");return}
  CP.time=CP_CHAPTERS[i].start;
  if(CP.time>CP.max)CP.max=CP.time;
  cpPlay();
}
function cpNextChapter(){
  var idx=cpChapterIdx();
  if(idx<CP_CHAPTERS.length-1)cpSeekChapter(idx+1);
}
function cpPrevChapter(){
  var idx=cpChapterIdx();
  if(idx>0)cpSeekChapter(idx-1);
}
function cpMarkComplete(){
  if(!memberOn){openLogin("course-player");return}
  cpFinish();
}
function cpCycleSpeed(){
  var speeds=[0.75,1,1.25,1.5,2],i=speeds.indexOf(CP.speed);
  CP.speed=speeds[(i+1)%speeds.length];cpSync();
  toast("Playback speed "+CP.speed+"x");
}
function cpToggleCaptions(){
  CP.captions=!CP.captions;cpSync();
  toast(CP.captions?"Captions on":"Captions off");
}
function cpFullscreen(btn){
  /* Fullscreen the stage wrapper (not a bare video) so the overlay,
     Prev/Next, seek, captions, speed, stays usable in fullscreen. */
  var stage=btn.closest("[data-cp-stage]");
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement){
      if(document.exitFullscreen)document.exitFullscreen();
      else if(document.webkitExitFullscreen)document.webkitExitFullscreen();
    }
    else if(stage&&stage.requestFullscreen)stage.requestFullscreen();
    else if(stage&&stage.webkitRequestFullscreen)stage.webkitRequestFullscreen();
    else toast("Fullscreen is not available in this browser");
    cpShowControls(stage);
  }catch(e){toast("Fullscreen is not available in this browser")}
}
document.addEventListener("fullscreenchange",cpShowAllControls);
document.addEventListener("webkitfullscreenchange",cpShowAllControls);
function cpTab(tab){
  CP.tab=tab;cpApplyTab();
}
function cpApplyTab(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-tab-btn]"),function(b){
    var on=b.getAttribute("data-cp-tab-btn")===CP.tab;
    b.classList.toggle("sel",on);b.setAttribute("aria-selected",on?"true":"false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-panel]"),function(p){
    p.classList.toggle("on",p.getAttribute("data-cp-panel")===CP.tab);
  });
}
function cpNotesInput(el){
  CP.notes=el.value;
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-notes]"),function(other){
    if(other!==el)other.value=CP.notes;
  });
}
function cpAddTimestamp(){
  var stamp="["+cpFmt(CP.time)+"] ";
  CP.notes=(CP.notes?CP.notes.replace(/\s+$/,"")+"\n":"")+stamp;
  Array.prototype.forEach.call(document.querySelectorAll("[data-cp-notes]"),function(el){el.value=CP.notes});
  var visible=document.querySelector("#scr-course-player [data-cp-notes],#w-course-player [data-cp-notes]");
  if(visible)visible.focus();
}
function cpSaveNotes(){
  toast(CP.notes.trim()?"Notes saved for this lesson":"Write a note first, then save");
}
function cpNotifyNext(){
  toast("We will WhatsApp you when the next lesson lands");
}
function cpDownloadNotes(){
  var lines=[
    "JKEXAM - JKSSB FAA Foundation Course",
    "Lesson 1: The live foundation lesson (10 min, English & Urdu)",
    "",
    "Chapter summary",
    "1. Welcome - what the FAA paper asks (0:00-2:30)",
    "   Read the paper the way the paper-setter wrote it.",
    "2. Sequence the subjects (2:30-5:00)",
    "   Accountancy first, then GK, English and Computer basics.",
    "3. Turn mocks and PYQs into marks (5:00-7:30)",
    "   Review every mistake the same day; let each attempt raise the next.",
    "4. Build a revision routine (7:30-10:00)",
    "   Notes and flashcards, a little every day, beat marathon sessions.",
    "",
    "Next step: attempt the practice quiz, then a free FAA mock."
  ];
  var escPdf=function(t){return t.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")};
  var stream="BT /F1 17 Tf 56 756 Td ("+escPdf(lines[0])+") Tj /F1 11.5 Tf";
  lines.slice(1).forEach(function(line){stream+=" 0 -21 Td ("+escPdf(line)+") Tj"});
  stream+=" ET";
  var objects=[
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    "<< /Length "+stream.length+" >>\nstream\n"+stream+"\nendstream"
  ];
  var pdf="%PDF-1.4\n",offsets=[];
  objects.forEach(function(body,i){offsets.push(pdf.length);pdf+=(i+1)+" 0 obj\n"+body+"\nendobj\n"});
  var xref=pdf.length;
  pdf+="xref\n0 "+(objects.length+1)+"\n0000000000 65535 f \n";
  offsets.forEach(function(off){pdf+=("0000000000"+off).slice(-10)+" 00000 n \n"});
  pdf+="trailer\n<< /Size "+(objects.length+1)+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF";
  var url=URL.createObjectURL(new Blob([pdf],{type:"application/pdf"}));
  var a=document.createElement("a");
  a.href=url;a.download="jkexam-faa-foundation-lesson-notes.pdf";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},2000);
  toast("Lesson notes PDF downloaded");
}
function coursePreview(){
  routeTo("course-player");
}
(function(){
  window.addEventListener("scroll",function(){
    var bar=document.querySelector("#scr-courses [data-course-buybar]");
    if(bar)bar.classList.toggle("show",window.scrollY>520);
  },{passive:true});
})();
function courseEnrol(N){openCheckout("JKSSB FAA · Foundation Course",400)}
/* pages/Profile.dc.html */
function profileHTML(N,web){
  var p=web?"w":"m";
  var exams=["JKSSB Finance Accounts Assistant (FAA)","JKSSB Junior Assistant","JKSSB SI Telecommunication","JKSSB JE Civil","JKSSB Stock Assistant","JKSSB Supervisor"];
  function atog(key,label,desc){
    var on=!!PROFILE.alerts[key];
    return '<div class="setting-row"><div class="grow"><h4>'+label+'</h4><p>'+desc+'</p></div>'
      +'<button class="toggle'+(on?" on":"")+'" data-alert="'+key+'" aria-pressed="'+on+'" aria-label="Toggle '+label.replace(/&amp;/g,"and")+' alerts" onclick="alertToggle(this,\''+label.replace(/&amp;/g,"and")+'\',\''+key+'\')"><span class="track"></span>'+(on?"On":"Off")+'</button></div>';
  }
  function tog(pref,on,label,desc){
    return '<div class="setting-row"><div class="grow"><h4>'+label+'</h4><p>'+desc+'</p></div>'
      +'<button class="toggle'+(on?" on":"")+'" data-pref="'+pref+'" aria-pressed="'+on+'" onclick="toggleTap(this)"><span class="track"></span>'+(on?"On":"Off")+'</button></div>';
  }
  return '<section class="pg-band pg-compact"><div class="band-row"><div><h3>Profile &amp; settings</h3>'
  +'<p>Google, Apple or email sign-in.</p></div></div></section>'
  +'<div class="card" style="margin-bottom:16px"><div class="profile-hero"><span class="avatar">'+profileInitials()+'</span>'
  +'<div class="grow"><h4 style="font-size:19px">'+esc(PROFILE.name)+'</h4><p class="sub">'+esc(PROFILE.phone)+' · '+esc(PROFILE.email)+'</p>'
  +'<div class="profile-meta"><span class="badge b-exam">'+(chosenExam?""+esc(chosenExam):"No exam chosen yet")+'</span><span class="badge b-best">Free plan</span><span class="badge b-free">'+WALLET.balance+' coins</span><span class="badge b-free">6-day streak</span><span class="badge b-type">'+esc(PROFILE.lang)+'</span></div></div>'
  +'<button class="btn-sm ghostb" onclick="document.getElementById(\''+p+'Name\').focus()">✎ Edit profile</button>'
  +'<button class="btn-sm" style="background:var(--saffron);color:#0B2856" onclick="'+N+'(\'pro\')">Upgrade to PRO</button></div></div>'
  +'<div class="'+(web?"profile-grid":"stack")+'">'
  +'<div class="card"><h4>Your details</h4><div class="form-grid" style="margin-top:16px">'
  +'<div class="field"><label for="'+p+'Name">Full name</label><input id="'+p+'Name" value="'+esc(PROFILE.name)+'" autocomplete="name"></div>'
  +'<div class="field"><label for="'+p+'Phone">Mobile</label><input id="'+p+'Phone" value="'+esc(PROFILE.phone)+'" inputmode="tel" autocomplete="tel"></div>'
  +'<div class="field"><label for="'+p+'Email">Email</label><input id="'+p+'Email" type="email" value="'+esc(PROFILE.email)+'" autocomplete="email"></div>'
  +'<div class="field"><label for="'+p+'Exam">Chosen exam</label><select id="'+p+'Exam"><option value="">Choose your exam…</option>'
  +exams.map(function(e){return '<option value="'+esc(e)+'"'+(e===chosenExam?" selected":"")+'>'+esc(e)+'</option>'}).join("")+'</select></div>'
  +'<div class="field"><label>Exam countdown</label><input aria-label="Exam countdown" value="'+(chosenExam?"42 days":"Set an exam to start the countdown")+'" readonly></div>'
  +'<div class="field"><label>Plan</label><input aria-label="Plan" value="Free, 64 free tests included" readonly></div></div>'
  +'<p class="sheet-msg" id="'+p+'ProfileMsg" role="status"></p>'
  +'<div class="foot"><button class="btn-sm purple" onclick="saveProfile(\''+p+'\')">Save changes</button><button class="btn-sm ghostb" onclick="openExamSheet()">Change exam</button></div></div>'
  +'<div class="card"><h4>Preferences &amp; notifications</h4>'
  +'<div class="setting-row"><div class="grow"><h4>Language</h4><p>Notes, tests &amp; explanations</p></div><span class="seg"><button class="'+(PROFILE.lang==="English"?"sel":"")+'" onclick="segTap(this)">English</button><button class="'+(PROFILE.lang!=="English"?"sel":"")+'" onclick="segTap(this)">اردو</button></span></div>'
  +tog("quizReminder",PROFILE.quizReminder,"Daily quiz reminder","WhatsApp at 7:00 AM")
  +tog("examAlerts",PROFILE.examAlerts,"Exam alerts","Dates, admit cards, results"+(chosenExam?" for "+esc(examShort(chosenExam)):" for your chosen exam"))
  +tog("liveReminders",PROFILE.liveReminders,"Live test reminders","30 minutes before a joined test")
  +'<h4 style="margin-top:16px"><svg class="ic-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/></svg> Job &amp; exam alerts</h4><p class="sub">One WhatsApp per official notice, only the alerts you pick.</p>'
  +atog("examDates","Exam dates","OMR / CBT dates for your chosen exam")
  +atog("admitCards","Admit cards","The day your admit card goes live")
  +atog("results","Results &amp; merit lists","Result, cut-off and selection lists")
  +atog("jobs","New job notifications","Fresh JKSSB / JKPSC advertisements")
  +'</div>'
  +walletCardHTML()
  +'<div class="card"><h4>PRO / Pass &amp; purchases</h4><p class="sub">Current plan: <b>Free</b> · UPI receipts, downloadable for your records.</p>'
  +'<div class="setting-row"><div class="grow"><h4>JKEXAM PRO Pass</h4><p>Not subscribed, from ₹50/month, every exam</p></div><button class="btn-sm purple" onclick="'+N+'(\'pro\')">See PRO Pass</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>FAA Complete Mock Series</h4><p>₹99 · UPI</p></div><button class="btn-sm ghostb" onclick="toast(\'Invoice sent to your email\')">Invoice</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>Free tests</h4><p>64 free on your account</p></div><button class="btn-sm ghostb" onclick="openFreeTests('+(web?"true":"false")+')">Browse</button></div></div>'
  +'<div class="card"><h4>Bookmarks</h4><p class="sub">Saved notes and questions join your Revise queue automatically.</p>'
  +'<div class="setting-row"><div class="grow"><h4>Dogra period &amp; Maharaja Hari Singh</h4><p>J&amp;K GK note · 72% mastery</p></div><button class="btn-sm ghostb" onclick="openReader(\''+N+'\',0,0)">Read</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>“Who wrote Rajatarangini?”</h4><p>Bookmarked question · Kalhana ✓</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'result\')">Review</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>Indian Polity · Articles deck</h4><p>24 cards due in Revise*</p></div><button class="btn-sm ghostb" onclick="openFlashcards(\''+N+'\',5)">Revise</button></div>'
  +'<div class="foot"><button class="btn-sm purple" onclick="'+N+'(\'revise\')">Open Revise queue</button></div></div>'
  +'<div class="card"><h4>Help &amp; support</h4><p class="sub">Replies within 24 hours, in English or Urdu.</p>'
  +'<div class="setting-row"><div class="grow"><h4> Contact support</h4><p>Payments, access, wrong answers</p></div><button class="btn-sm ghostb" onclick="toast(\'Support replies within 24 hours\')">Message us</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>FAQs</h4><p>Refunds, PRO Pass, changing your exam</p></div><button class="btn-sm ghostb" onclick="toast(\'FAQ page, 7-day refund, cancel PRO anytime\')">Open FAQs</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>↩ Refund policy</h4><p>7-day refund on series &amp; PRO</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'refund\')">Read</button></div></div>'
  +(web?"":'<div class="card profile-about"><h4>About JKEXAM</h4><p class="sub">Company pages and daily updates on social.</p>'
  +'<div class="setting-row"><div class="grow"><h4>About</h4><p>Who we are, for J&amp;K aspirants</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'about\')">Open</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>Contact</h4><p>Payments, access, suggestions</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'contact\')">Open</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>Privacy policy</h4><p>Your data, handled plainly</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'privacy\')">Open</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>Terms of use</h4><p>The rules, in plain words</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'terms\')">Open</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>↩ Refund policy</h4><p>7-day refund on series &amp; PRO</p></div><button class="btn-sm ghostb" onclick="'+N+'(\'refund\')">Open</button></div>'
  +'<div class="setting-row"><div class="grow"><h4>Instagram</h4><p>Daily J&amp;K GK at @jkexam</p></div><a class="btn-sm ghostb" href="https://www.instagram.com/jkexam/" target="_blank" rel="noopener" aria-label="Instagram @jkexam (opens in a new tab)">Visit</a></div>'
  +'<div class="setting-row"><div class="grow"><h4>YouTube</h4><p>Shorts &amp; lessons at @jkexams</p></div><a class="btn-sm ghostb" href="https://www.youtube.com/@jkexams" target="_blank" rel="noopener" aria-label="YouTube @jkexams (opens in a new tab)">Visit</a></div></div>')
  +'<div class="card"><h4>Account &amp; settings</h4><p class="sub">Your attempts, streak and bookmarks, all in one place.</p>'
  +'<div class="foot"><button class="btn-sm ghostb" onclick="'+N+'(\'mytests\')">My Tests</button>'
  +'<button class="btn-sm ghostb" onclick="openExamSheet()">Change exam</button>'
  +'<button class="btn-sm" style="background:var(--tint-red2);color:var(--red)" onclick="logout()">Log out</button>'
  +'</div></div>'
  +'</div>';
}
function saveProfile(p){
  var name=$(p+"Name").value.trim(),phone=$(p+"Phone").value.trim(),email=$(p+"Email").value.trim(),exam=$(p+"Exam").value;
  var msg=$(p+"ProfileMsg");
  function bad(t){if(msg){msg.textContent=t;msg.style.color="var(--red)"}toast(t)}
  if(name.length<2)return bad("Enter your full name to save.");
  if(phone.replace(/\D/g,"").length<10&&phone.indexOf("X")===-1)return bad("Enter a valid 10-digit mobile number.");
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return bad("That email does not look complete, check it and save again.");
  PROFILE.name=name;PROFILE.phone=phone;PROFILE.email=email;
  if(typeof bindNotificationOwner==="function"){bindNotificationOwner();renderNotifications()}
  setChosenExam(exam||null); /* also refreshes dashboard + both profile copies + header */
  toast("Profile saved",{sub:exam?("Preparing for "+examShort(exam)):"No exam chosen yet"});
}
function segTap(b){Array.prototype.forEach.call(b.parentNode.children,function(x){x.classList.toggle("sel",x===b)});var urdu=b.textContent.trim()==="اردو";PROFILE.lang=urdu?"Urdu":"English";applyLang(urdu);toast(urdu?"زبان اردو ہو گئی ہے، پورا صفحہ اردو میں ہے":"Language set to English across the site")}
function toggleTap(b){var on=b.classList.toggle("on");b.setAttribute("aria-pressed",on?"true":"false");b.lastChild.textContent=on?"On":"Off";
  var pref=b.getAttribute("data-pref");
  if(pref==="darkReader"){setReaderDark(on);toast(on?"Dark topic reader on, open any topic note to see it":"Dark topic reader off");return}
  if(pref&&pref in PROFILE)PROFILE[pref]=on;
  toast(on?"Reminder on":"Reminder off")}
/* All Exams (ExamSelector / ExamSelectorPhone): same navy band header
   as Tests, Syllabus and My Tests, then a clean card grid. Pick one
   exam and the dashboard, plan, countdown, PYQs and test series all
   follow it. Live JKSSB exams first, coming next below, one search
   and one filter row, no clutter. Card facts come from the real
   catalogue: SERIES for test series, PYQ_EXAM for papers, SYLLABUS
   for subjects, so a card never promises what is not there. */
var EXAM_SOON=[
 ["JKP Constable","J&K Police","JKP","jk"],
 ["JKPSC CCE Prelims","JKPSC","CCE","jk"],
 ["SSC CGL and CHSL","SSC","SSC","india"],
 ["SSC JE Civil","SSC","JE","india"],
 ["Banking, IBPS and SBI","Banking","IBPS","india"],
 ["Railways, RRB NTPC and Group D","Railways","RRB","india"],
 ["UPSC Civil Services","UPSC","UPSC","india"],
 ["Defence, Agniveer and NDA","Defence","NDA","india"],
 ["Teaching, CTET and state TET","Teaching","CTET","india"]
];
function examCardTags(name){
  var tags=[],series=null;
  if(typeof SERIES!=="undefined"&&typeof SERIES_EXAM!=="undefined")
    SERIES.forEach(function(x){if(x.exam===SERIES_EXAM[name])series=x});
  if(series)tags.push([series.total?series.total+" series tests":"Mock series",""]);
  else tags.push(["No test series yet","none"]);
  if(typeof PYQ_EXAM!=="undefined"&&PYQ_EXAM[name])tags.push(["PYQ papers",""]);
  if(typeof SYLLABUS!=="undefined"&&SYLLABUS[name])
    tags.push([SYLLABUS[name].length+" syllabus subjects",""]);
  return tags;
}
function examSelectHTML(N,web,p){
  var live=(typeof EXAM_CARDS!=="undefined"?EXAM_CARDS:[]).map(function(c){
    return {name:c.name,board:"JKSSB",icon:c.icon,grad:c.grad,meta:c.meta,free:c.free,group:"live jkssb"};
  });
  var soon=EXAM_SOON.map(function(e){
    return {name:e[0],board:e[1],icon:e[2],meta:"No series yet, we will not pretend otherwise.",group:"soon "+e[3]};
  });
  var total=live.length+soon.length;
  var band='<section class="pg-band exams-band"><div class="band-row"><div>'
    +'<h3>All Exams</h3>'
    +'<p>Choose your exam. Pick one and your dashboard, plan, countdown, PYQs and test series personalise around it. J&amp;K exams are live now, all-India exams are coming next.</p></div>'
    +'<div class="band-stats">'
    +'<span><b>'+total+'</b>exams in all</span>'
    +'<span><b>'+live.length+'</b>live now</span>'
    +'<span><b>'+soon.length+'</b>coming next</span>'
    +'<span><b>64</b>free tests</span>'
    +'</div></div></section>';
  var filters=[["all","All exams",total],["live","Live now",live.length],
    ["jkssb","JKSSB",live.length],["soon","Coming next",soon.length],
    ["india","All India",soon.filter(function(e){return e.group.indexOf("india")>-1}).length]];
  var tools='<div class="exam-tools"><div class="search-box"><span class="ic-search" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></span>'
    +'<input type="search" id="'+p+'ExamSearch" placeholder="Search JKSSB, JKP, JKPSC, SSC…" aria-label="Search exams" oninput="examFilter(\''+p+'\')"></div></div>'
    +'<div class="exam-filters" role="group" aria-label="Filter exams" id="'+p+'ExamFilters">'
    +filters.map(function(f,i){
      return '<button class="fchip'+(i===0?" sel":"")+'" data-exam-filter="'+f[0]+'" aria-pressed="'+(i===0)+'" onclick="examGroupFilter(this,\''+p+'\')">'+f[1]+'<span class="n">'+f[2]+'</span></button>';
    }).join("")+'</div>';
  var liveCards=live.map(function(e){
    var sel=e.name===chosenExam;
    var tags=examCardTags(e.name);
    tags.push([e.free,"free"]);
    return '<article class="exam-card2'+(sel?" sel":"")+'" data-exam-card data-group="'+e.group+'" data-examname="'+esc((e.name+" "+e.board+" "+examShort(e.name)).toLowerCase())+'">'
      +'<div class="ec-top"><span class="ec-ic" style="background:'+e.grad+'" aria-hidden="true">'+e.icon+'</span>'
      +'<span class="badge b-exam">'+e.board+'</span><span class="ec-live"><i></i>Live now</span>'
      +(sel?'<span class="ec-sel">Selected</span>':"")+'</div>'
      +'<h4>'+esc(e.name)+'</h4><p class="ec-meta">'+esc(e.meta)+' · English &amp; Urdu</p>'
      +'<div class="ec-tags">'+tags.map(function(t){
          return '<span class="ec-tag'+(t[1]?" "+t[1]:"")+'">'+esc(t[0])+'</span>';
        }).join("")+'</div>'
      +'<div class="ec-acts"><button class="btn-sm purple ec-main" aria-label="Prepare for '+esc(e.name)+'" onclick="pickExam(\''+e.name+'\',\''+N+'\')">Prepare</button>'
      +'<button class="btn-sm ghostb" onclick="examGo(\''+e.name+'\',\''+N+'\',\'tests\')">Tests</button>'
      +'<button class="btn-sm ghostb" onclick="examGo(\''+e.name+'\',\''+N+'\',\'syllabus\')">Syllabus</button></div></article>';
  }).join("");
  var soonCards=soon.map(function(e){
    return '<article class="exam-card2 soon" data-exam-card data-group="'+e.group+'" data-examname="'+esc((e.name+" "+e.board).toLowerCase())+'">'
      +'<div class="ec-top"><span class="ec-ic" aria-hidden="true">'+e.icon+'</span>'
      +'<span class="badge b-type">'+esc(e.board)+'</span><span class="badge b-best">Coming soon</span></div>'
      +'<h4>'+esc(e.name)+'</h4><p class="ec-meta">'+esc(e.meta)+'</p>'
      +'<div class="ec-acts"><button class="btn-sm ghostb ec-main" onclick="notifyTap(this)">Notify me</button></div></article>';
  }).join("");
  return ''
    +band+tools
    +'<div id="'+p+'ExamList">'
    +'<div class="exam-sec-head" data-exam-sec="live"><h4>Live now · JKSSB</h4><span>'+live.length+' exams · free tests in every one</span></div>'
    +'<div class="exam-grid" data-exam-grid="live">'+liveCards+'</div>'
    +'<div class="exam-sec-head" data-exam-sec="soon"><h4>Coming next · J&amp;K and all India</h4><span>'+soon.length+' exams · tap Notify me and we will WhatsApp you</span></div>'
    +'<div class="exam-grid" data-exam-grid="soon">'+soonCards+'</div>'
    +'<div class="exam-empty" id="'+p+'ExamEmpty" hidden><b>No exam matches that search.</b>'
    +'Try a board name like JKSSB or SSC, or clear the search to see every exam.'
    +'<br><button class="btn-sm ghostb" onclick="examClearFilters(\''+p+'\')">Show all exams</button></div>'
    +'</div>'
    +'<p class="exams-note">Coming-soon exams collect interest only. They move to Live now once real series exist.</p>';
}
function examApplyFilter(p){
  var list=$(p+"ExamList");if(!list)return;
  var input=$(p+"ExamSearch"),q=input?input.value.trim().toLowerCase():"";
  var chip=document.querySelector('#'+p+'ExamFilters .fchip.sel');
  var group=chip?chip.getAttribute("data-exam-filter"):"all";
  var shown={live:0,soon:0};
  Array.prototype.forEach.call(list.querySelectorAll("[data-exam-card]"),function(card){
    var groups=" "+card.getAttribute("data-group")+" ";
    var on=(group==="all"||groups.indexOf(" "+group+" ")>-1)
      &&(!q||card.getAttribute("data-examname").indexOf(q)>-1);
    card.style.display=on?"":"none";
    if(on)shown[groups.indexOf(" live ")>-1?"live":"soon"]++;
  });
  ["live","soon"].forEach(function(k){
    var head=list.querySelector('[data-exam-sec="'+k+'"]');
    var grid=list.querySelector('[data-exam-grid="'+k+'"]');
    if(head)head.hidden=shown[k]===0;
    if(grid)grid.hidden=shown[k]===0;
  });
  var empty=$(p+"ExamEmpty");
  if(empty)empty.hidden=(shown.live+shown.soon)>0;
}
function examFilter(p){examApplyFilter(p)}
function examGroupFilter(btn,p){
  Array.prototype.forEach.call(document.querySelectorAll('#'+p+'ExamFilters .fchip'),function(c){
    var on=c===btn;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on?"true":"false");
  });
  examApplyFilter(p);
}
function examClearFilters(p){
  var input=$(p+"ExamSearch");if(input)input.value="";
  var first=document.querySelector('#'+p+'ExamFilters .fchip[data-exam-filter="all"]');
  if(first)examGroupFilter(first,p);else examApplyFilter(p);
  if(input)input.focus();
}
/* Tests / Syllabus on a card: that exam becomes yours first, so the
   page you land on is already filtered to it. */
function examGo(name,N,dest){
  setChosenExam(name);
  examToast(name);
  if(N==="wGo")wGo(dest);else go(dest);
}
/* Re-render on every visit so the Selected card always matches the
   exam in the nav pill, whichever way it was changed. */
function renderExamSelect(){
  [["mExamSelect","go",false,"mEx"],["wExamSelect","wGo",true,"wEx"]].forEach(function(t){
    var host=$(t[0]);if(!host)return;
    host.innerHTML=examSelectHTML(t[1],t[2],t[3])
      +(typeof weightageHTML==="function"?weightageHTML(t[1]):"");
  });
}
function pickExam(name,N){
  setChosenExam(name);
  examToast(name);
  if(memberOn){if(N==="wGo")wGo("dashboard");else go("dashboard")}
  else if(N==="wGo")wGo("home");else go("home");
}

/* join quiz: lobby -> play -> leaderboard */
var joinState={};
/* pages/JoinQuiz.dc.html / JoinQuizPhone.dc.html */
function joinQuizHTML(N,web,p){
  var boxes=[0,1,2,3,4,5].map(function(i){
    return '<input class="jc-box" data-jc-box="'+p+'" maxlength="1" autocomplete="'+(i===0?"one-time-code":"off")+'" autocapitalize="characters" spellcheck="false" aria-label="Class code character '+(i+1)+' of 6" oninput="jcBoxInput(this,\''+p+'\')" onkeydown="jcBoxKey(event,this,\''+p+'\')" onpaste="jcBoxPaste(event,\''+p+'\')">';
  }).join("");
  var qr='<svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true"><rect width="104" height="104" rx="10" fill="var(--card)"/><g fill="var(--navy-text)"><rect x="10" y="10" width="26" height="26" rx="4"/><rect x="68" y="10" width="26" height="26" rx="4"/><rect x="10" y="68" width="26" height="26" rx="4"/></g><g fill="var(--card)"><rect x="16" y="16" width="14" height="14" rx="2"/><rect x="74" y="16" width="14" height="14" rx="2"/><rect x="16" y="74" width="14" height="14" rx="2"/></g><g fill="var(--navy-text)"><rect x="20" y="20" width="6" height="6"/><rect x="78" y="20" width="6" height="6"/><rect x="20" y="78" width="6" height="6"/><rect x="46" y="12" width="7" height="7"/><rect x="58" y="22" width="7" height="7"/><rect x="46" y="30" width="7" height="7"/><rect x="12" y="46" width="7" height="7"/><rect x="26" y="56" width="7" height="7"/><rect x="44" y="46" width="16" height="16" rx="3"/><rect x="68" y="46" width="7" height="7"/><rect x="82" y="56" width="7" height="7"/><rect x="46" y="70" width="7" height="7"/><rect x="58" y="82" width="7" height="7"/><rect x="72" y="72" width="7" height="7"/><rect x="86" y="86" width="7" height="7"/></g></svg>';
  return '<div id="'+p+'Lobby">'
  +'<div class="jc-head"><section class="pg-band pg-compact"><div class="band-row"><div><h3>Join a class quiz</h3>'
  +'<p>Enter the code your teacher shared, or scan their QR.</p></div>'
  +'<div class="band-stats"><span><b>6</b>character code</span><span><b>QR</b>scan to join</span>'
  +'<span><b>7 AM</b>daily quiz</span></div></div></section>'
  +'<div class="jc-steps" aria-label="Join steps"><span class="on" data-jc-step="'+p+'-1"><b>1</b>Code or scan</span><i></i><span data-jc-step="'+p+'-2"><b>2</b>Lobby</span><i></i><span data-jc-step="'+p+'-3"><b>3</b>Quiz</span></div></div>'
  +'<div id="'+p+'JoinEntry"><div class="jc-grid">'
  +'<section class="jc-card" aria-label="Join with a code"><h4>Quiz code</h4><p class="sub">Six characters, exactly as your teacher shared them. Letters and numbers both work.</p>'
  +'<form onsubmit="joinClassSubmit(event,\''+p+'\')"><div class="jc-boxes" role="group" aria-label="Six-character class code">'+boxes+'</div>'
  +'<button class="jc-join" type="submit">Join class</button>'
  +'<p class="jc-msg" id="'+p+'JoinMsg" role="status"></p></form>'
  +'<p class="sub" style="margin-top:14px">Got a link instead? Opening it brings you straight to the lobby.</p></section>'
  +'<section class="jc-card jc-scan-card" aria-label="Join by scanning a QR code"><h4>Or scan the QR</h4><p class="sub">The code on the board, slide or worksheet.</p>'
  +'<div class="jc-qr" aria-hidden="true">'+qr+'</div>'
  +'<button class="jc-scan" onclick="openScanner(\''+p+'\')">▦&nbsp; Scan QR code</button>'
  +'<p class="sub" style="margin-top:12px">Point your camera at the class QR code, or join with the code above.</p></section>'
  +'</div></div>'
  +'<div id="'+p+'ClassLobby" style="display:none"></div>'
  +'<div class="jc-or">No class code today?</div>'
  +'<div class="jc-quiz-row '+(web?"grid2":"stack")+'" style="margin-top:18px">'
  +'<div class="quiz-card" style="padding:22px"><span class="tag">Daily quiz · Today</span><h4 style="font-size:23px">Ready when you are.</h4><p>10 questions · J&amp;K GK + current affairs · new set 7 AM daily · instant explanations.</p><button onclick="joinStart(\''+p+'\')">Start today’s quiz</button></div>'
  +'<div class="card jc-how-card"><h4>How the daily quiz works</h4><p class="sub" style="margin-top:8px">Answer, see the explanation instantly, then check your score and the day leaderboard.</p>'
  +'<div class="stat3 member-only member-grid" style="margin-top:16px"><div class="cell"><b>6</b><span>your streak</span></div><div class="cell"><b>8/10</b><span>yesterday</span></div><div class="cell"><b>7 AM</b><span>new set</span></div></div>'
  +'<div class="stat3 guest-only" style="margin-top:16px"><div class="cell"><b>10</b><span>questions</span></div><div class="cell"><b>7 AM</b><span>new set</span></div><div class="cell"><b>Free</b><span>to play</span></div></div></div>'
  +'</div>'
  +'<div class="jc-lower '+(web?"grid2":"stack")+'" style="margin-top:16px">'
  +'<section class="card jc-board-card" aria-label="Today’s top leaders"><div class="jc-board-head"><h4>Today’s top leaders</h4></div>'
  +'<div id="'+p+'Board">'+leaderboardHTML(false)+'</div></section>'
  +'<section class="card jc-wait-card" aria-label="While you wait"><h4>While you wait</h4>'
  +'<p class="sub" style="margin-top:6px">Today’s daily knowledge capsule is five one-liners, two minutes, and it feeds straight into the quiz.</p>'
  +'<div class="jc-wait-acts"><button class="btn-sm purple" onclick="'+N+'(\'home\')">Read today’s capsule</button>'
  +'<button class="btn-sm ghostb" onclick="'+N+'(\'revise\')">Revise weak topics</button></div>'
  +'<p class="sub" style="margin-top:12px">Class quiz starts when your host taps Start. Keep this page open, your lobby place is saved.</p></section>'
  +'</div></div>'
  +'<div id="'+p+'Play" style="display:none"><p class="app-sub" id="'+p+'Count"></p><div class="q-progress"><div id="'+p+'Bar" style="width:0%"></div></div>'
  +'<div class="q-card"><span class="qtag" id="'+p+'Tag"></span><h4 id="'+p+'Text"></h4><div id="'+p+'Opts"></div><div class="q-why" id="'+p+'Why"></div>'
  +'<button class="btn-sm purple q-next" id="'+p+'Next">Next question</button></div></div>'
  +'<div id="'+p+'Done" style="display:none"></div>';
}
/* ----- Join Class: code boxes, QR scanner, lobby (original JoinQuiz flow) ----- */
var jcScanP="wJ", jcStream=null, jcDetectTimer=null;
function jcBoxes(p){return Array.prototype.slice.call(document.querySelectorAll('[data-jc-box="'+p+'"]'))}
function jcCode(p){return jcBoxes(p).map(function(b){return b.value}).join("").toUpperCase()}
function jcBoxInput(el,p){
  el.value=el.value.replace(/[^a-zA-Z0-9]/g,"").slice(-1).toUpperCase();
  el.classList.toggle("filled",!!el.value);
  var boxes=jcBoxes(p),i=boxes.indexOf(el);
  if(el.value&&i<boxes.length-1)boxes[i+1].focus();
  var msg=$(p+"JoinMsg");if(msg)msg.textContent="";
}
function jcBoxKey(e,el,p){
  var boxes=jcBoxes(p),i=boxes.indexOf(el);
  if(e.key==="Backspace"&&!el.value&&i>0){boxes[i-1].focus();boxes[i-1].select()}
  if(e.key==="ArrowLeft"&&i>0)boxes[i-1].focus();
  if(e.key==="ArrowRight"&&i<boxes.length-1)boxes[i+1].focus();
}
function jcBoxPaste(e,p){
  e.preventDefault();
  var text=((e.clipboardData||window.clipboardData).getData("text")||"").replace(/[^a-zA-Z0-9]/g,"").toUpperCase().slice(0,6);
  jcFillCode(p,text);
}
function jcFillCode(p,code){
  jcBoxes(p).forEach(function(b,i){b.value=code[i]||"";b.classList.toggle("filled",!!b.value)});
}
function focusJoinCode(){var b=jcBoxes(jcScanP)[0];if(b)b.focus()}
function joinClassSubmit(e,p){
  if(e)e.preventDefault();
  var code=jcCode(p),msg=$(p+"JoinMsg");
  /* For now any code a student enters proceeds to the lobby; the
     backend will validate real class codes at integration. */
  if(!code){
    if(msg)msg.textContent="Enter your class code.";
    var first=jcBoxes(p)[0];if(first)first.focus();
    return;
  }
  joinClassLobby(p,code);
}
function joinClassLobby(p,code){
  var entry=$(p+"JoinEntry"),lobby=$(p+"ClassLobby");
  if(entry)entry.style.display="none";
  Array.prototype.forEach.call(document.querySelectorAll('[data-jc-step^="'+p+'-"]'),function(el,i){el.classList.toggle("on",i===1)});
  var people=[["Aadil M.","A","#6D28D9"],["Iqra S.","I","#047857"],["Zoya K.","Z","#DB2777"],["Faisal N.","F","#0E7490"],["Mehak R.","M","#B45309"]];
  lobby.innerHTML='<section class="jc-lobby" aria-label="Class lobby"><div class="jc-lobby-top"><div style="flex:1;min-width:min(280px,100%)">'
  +'<span class="badge b-free">● You are in · code '+code+'</span>'
  +'<h4>JKSSB FAA · Class Quiz</h4>'
  +'<p>Hosted by your teacher / institute · 10 questions · J&amp;K GK + current affairs · answers and explanations after you submit.</p></div>'
  +'<div class="jc-wait"><b>Waiting</b><span>HOST STARTS THE QUIZ</span></div></div>'
  +'<div class="jc-people" aria-label="Participants">'+people.map(function(x){return '<span class="jc-person"><i style="background:'+x[2]+'">'+x[1]+'</i>'+x[0]+'</span>'}).join("")
  +'<span class="jc-person you"><i style="background:var(--saffron);color:#0B2856">You</i>You</span>'
  +'<span class="jc-person">+ class joining…</span></div>'
  +'<div class="jc-lobby-acts"><button class="jc-join" onclick="joinStart(\''+p+'\')">Start the quiz</button>'
  +'<button class="btn-sm ghostb" style="padding:14px 20px" onclick="leaveClassLobby(\''+p+'\')">Leave lobby</button></div>'
  +'<p class="sub" style="color:var(--muted);font-size:12.5px;margin-top:12px">Your host starts the quiz. You can also practise the set yourself right now.</p></section>';
  lobby.style.display="block";
  window.scrollTo({top:Math.max(0,lobby.getBoundingClientRect().top+window.scrollY-150),behavior:"smooth"});
  if(memberOn&&typeof pushUserNotification==="function")
    pushUserNotification({id:"class-"+code,type:"activity",title:"You joined class "+code,
      text:"You are in the lobby. The quiz starts when your host taps Start.",route:"join"});
  toast("Joined class "+code+", welcome to the lobby");
}
function leaveClassLobby(p){
  var entry=$(p+"JoinEntry"),lobby=$(p+"ClassLobby");
  if(lobby){lobby.style.display="none";lobby.innerHTML=""}
  if(entry)entry.style.display="block";
  Array.prototype.forEach.call(document.querySelectorAll('[data-jc-step^="'+p+'-"]'),function(el,i){el.classList.toggle("on",i===0)});
  focusJoinCodeP(p);
}
function focusJoinCodeP(p){jcScanP=p;focusJoinCode()}
function openScanner(p){
  jcScanP=p;
  var ov=$("jcOverlay"),frame=$("jcFrame"),status=$("jcStatus"),video=$("jcVideo");
  ov.classList.add("on");frame.classList.remove("no-cam");
  status.textContent="Looking for a QR code…";
  if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){
    frame.classList.add("no-cam");status.textContent="Camera unavailable, enter the code instead.";
    return;
  }
  navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false}).then(function(stream){
    if(!ov.classList.contains("on")){stream.getTracks().forEach(function(t){t.stop()});return}
    jcStream=stream;video.srcObject=stream;
    var play=video.play();if(play&&play.catch)play.catch(function(){});
    if("BarcodeDetector" in window){
      var detector=new BarcodeDetector({formats:["qr_code"]});
      jcDetectTimer=setInterval(function(){
        detector.detect(video).then(function(codes){
          if(codes&&codes.length)scanSuccess(codes[0].rawValue||"");
        }).catch(function(){});
      },450);
    }else{
      status.textContent="Camera on, centre the QR in the frame, or enter the code instead.";
    }
  }).catch(function(){
    frame.classList.add("no-cam");
    status.textContent="Camera unavailable, enter the code instead.";
  });
}
function stopScanner(){
  if(jcDetectTimer){clearInterval(jcDetectTimer);jcDetectTimer=null}
  if(jcStream){jcStream.getTracks().forEach(function(t){t.stop()});jcStream=null}
  var video=$("jcVideo");if(video)video.srcObject=null;
}
function closeScanner(){stopScanner();$("jcOverlay").classList.remove("on")}
function scanSuccess(raw){
  var code=String(raw||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  var m=code.match(/[A-Z0-9]{6}/);code=m?m[0]:(code||"CLASS");
  closeScanner();
  jcFillCode(jcScanP,code);
  joinClassLobby(jcScanP,code);
}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("jcOverlay").classList.contains("on"))closeScanner()});
$("jcOverlay").addEventListener("click",function(e){if(e.target===this)closeScanner()});

function leaderboardHTML(withMe){
  var rows=[["Aspirant A","9/10"],["Aspirant B","8/10"],["Aspirant C","8/10"]];
  if(withMe)rows.push(["You","-"]);
  return rows.map(function(r,i){
    var me=r[0].indexOf("You")===0;
    return '<div class="lb-row'+(me?" me":"")+'"><span class="lb-rank">'+(i+1)+'</span><b style="color:var(--navy-text)">'+r[0]+'</b><span class="pts">'+r[1]+'</span></div>';
  }).join("")+'<p style="font-size:12px;color:var(--muted)">Ranks update as today’s quiz attempts come in.</p>';
}
function joinStart(p){
  /* Class-quiz lobby and daily quiz play in the full test player:
     timer, palette, mark-for-review, submit -> result. */
  startPlayer(p==="wJ"||p==="mJ"?"Daily / Class Quiz · J&K GK + Current Affairs":undefined);
}
function joinRender(p){
  var st=joinState[p],item=QUIZ[st.i];st.answered=false;
  $(p+"Count").textContent="Question "+(st.i+1)+" of "+QUIZ.length+"";
  $(p+"Bar").style.width=(st.i/QUIZ.length*100)+"%";
  $(p+"Tag").textContent=item.tag;$(p+"Text").textContent=item.q;
  $(p+"Why").className="q-why";$(p+"Why").textContent="";
  var next=$(p+"Next");next.className="btn-sm purple q-next";
  next.textContent=st.i===QUIZ.length-1?"See leaderboard":"Next question";
  next.onclick=function(){
    if(st.i<QUIZ.length-1){st.i++;joinRender(p)}
    else{
      $(p+"Play").style.display="none";
      var done=$(p+"Done");done.style.display="block";
      done.innerHTML='<div class="card" style="text-align:center;align-items:center;margin-bottom:16px">'
      +'<h4 style="font-size:24px;margin-top:12px">You scored '+st.score+"/"+QUIZ.length+'</h4>'
      +'<p class="sub">Streak kept · explanations saved to Revise</p>'
      +'<div class="foot" style="justify-content:center"><button class="btn-sm purple" onclick="joinStart(\''+p+'\')">Play again</button></div></div>'
      +'<div class="app-sec-head"><h4>Today’s leaderboard</h4></div>'+leaderboardHTML(true);
    }
  };
  $(p+"Opts").innerHTML=item.opts.map(function(o,i){
    return '<button class="q-opt" data-i="'+i+'">'+String.fromCharCode(65+i)+". "+o+"</button>";
  }).join("");
  Array.prototype.forEach.call($(p+"Opts").children,function(btn){
    btn.addEventListener("click",function(){
      if(st.answered)return;st.answered=true;
      var i=parseInt(btn.getAttribute("data-i"),10),correct=i===item.a;
      if(correct)st.score++;
      Array.prototype.forEach.call($(p+"Opts").children,function(b,idx){
        b.disabled=true;
        if(idx===item.a)b.classList.add("correct");else if(idx===i)b.classList.add("wrong");
      });
      var why=$(p+"Why");why.className="q-why show "+(correct?"good":"bad");
      why.textContent=(correct?"✓ Correct. ":"✗ Not quite. ")+item.why;
      $(p+"Bar").style.width=((st.i+1)/QUIZ.length*100)+"%";
      next.classList.add("show");
    });
  });
}

/* render member pages into both devices */

/* ===== topic reader ===== */
var readerFont=16, readerRead={}, readerMarks={};
window.__readerDark=false;
function setReaderDark(on){
  window.__readerDark=!!on;
  Array.prototype.forEach.call(document.querySelectorAll("[data-reader-body]"),function(b){b.classList.toggle("dark",!!on)});
  Array.prototype.forEach.call(document.querySelectorAll("[data-reader-dark-btn]"),function(b){
    b.classList.toggle("dark-on",!!on);b.setAttribute("aria-pressed",on?"true":"false");
    b.textContent=on?"Light":"Dark";
  });
}
function readerDarkTap(){setReaderDark(!window.__readerDark);toast(window.__readerDark?"Dark reader on, easier at night":"Light reader on")}
function openReader(N,si,ti){
  si=(typeof si==="number")?si:0;ti=(typeof ti==="number")?ti:0;
  if(N==="wGo"){$("wReader").innerHTML=readerHTML(N,true,si,ti);wGo("reader")}
  else{$("mReader").innerHTML=readerHTML(N,false,si,ti);go("reader")}
}
/* pages/Topic.dc.html / TopicPhone.dc.html reader · TopicPhoneDark in dark theme */
function readerHTML(N,web,si,ti){
 var subj=SUBJECTS[si],topic=SUBJ_TOPICS[si][ti],topics=SUBJ_TOPICS[si],m=SUBJECT_META[si],isDogra=(si===0&&ti===0);
 var key=si+"-"+ti, read=!!readerRead[key], marked=!!readerMarks[key];
 var p=web?"w":"m", pct=read?Math.min(98,topic[1]+6):topic[1];
 var secs=[["why","Why this topic matters"],["core",isDogra?"The timeline examiners repeat":"Core concepts"],["key","Key points"],["facts","Facts box"],["exam","How JKSSB asks it"]];
 function secId(k){return p+"-sec-"+k}
 var tl=[["1846","Treaty of Amritsar","After the First Anglo-Sikh War, Jammu &amp; Kashmir passed to <b>Maharaja Gulab Singh</b>, the Dogra state begins."],
  ["1925","Hari Singh ascends","<b>Maharaja Hari Singh</b> takes the throne; the last ruling Maharaja of J&amp;K."],
  ["26 Oct 1947","Instrument of Accession","Facing invasion, Hari Singh signs the accession of J&amp;K to India."],
  ["31 Oct 2019","J&amp;K becomes a UT","Under the J&amp;K Reorganisation Act, 2019, the date modern-India questions now repeat."]];
 var body=isDogra
  ?'<h4 id="'+secId("why")+'">Why this topic matters</h4><p class="lede">The Dogra period is the spine of J&amp;K general knowledge, JKSSB returns to its dates again and again.</p><p>Learn the sequence once, in order, and at least three recurring questions become free marks. The trick is never to memorise a date alone: anchor every date to a person, and the distractors, which are always other real dates from the same story, collapse.</p>'
   +'<h4 id="'+secId("core")+'">The timeline examiners repeat</h4>'
   +'<div class="timeline">'+tl.map(function(r){return '<div class="tl-row"><span class="yr">'+r[0]+'</span><span class="dotcol"><span class="dot"></span><span class="line"></span></span><span class="tx"><b>'+r[1]+'</b><br>'+r[2]+'</span></div>'}).join("")+'</div>'
   +'<p>Between the bookends, Ranbir Singh and Pratap Singh expanded administration and codified law, useful for statement-based questions, but the four dates above carry the marks.</p>'
   +'<div class="highlight-box"><b>Examiner’s favourite trap</b><p>1846 and 1947 are swapped in options more than any other pair. Remember: <b>Amritsar creates the state, Accession joins India</b>, a century apart, in that order.</p></div>'
   +'<div class="key-points" id="'+secId("key")+'"><b>Key points, one-glance revision</b><ul><li>1846 · Treaty of Amritsar → Gulab Singh</li><li>1925 · Hari Singh ascends</li><li>26 Oct 1947 · Instrument of Accession</li><li>31 Oct 2019 · J&amp;K becomes a UT</li></ul></div>'
   +'<h4 id="'+secId("facts")+'">Facts box</h4><table class="facts-box"><tr><th>Item</th><th>Detail</th></tr>'
   +'<tr><td>First Dogra ruler</td><td>Maharaja Gulab Singh (1846)</td></tr>'
   +'<tr><td>Last ruling Maharaja</td><td>Hari Singh (1925-1947)</td></tr>'
   +'<tr><td>Accession signed</td><td>26 October 1947</td></tr>'
   +'<tr><td>UT status</td><td>31 October 2019</td></tr>'
   +'<tr class="member-only"><td>Your mastery</td><td data-mastery-cell>'+pct+'%</td></tr><tr class="guest-only"><td>Mastery</td><td>Log in to track</td></tr></table>'
   +'<h4 id="'+secId("exam")+'">How JKSSB asks it</h4><p>Expect direct date questions (“When was the Instrument of Accession signed?”), person-event matching, and one statement-based question mixing 1846 with 1947. Finish with the practice set while the timeline is fresh, retrieval, not rereading, is what makes it stick.</p>'
  :'<h4 id="'+secId("why")+'">Why this topic matters</h4><p class="lede"><b>'+topic[0]+'</b> is a repeat area in '+subj[0]+' for JKSSB papers.</p><p>This reader lays it out the way toppers revise: concept first, key points second, facts box last, then practice while it is fresh.</p>'
   +'<h4 id="'+secId("core")+'">Core concepts</h4><p>Start with the definitions examiners quote verbatim, then the two or three rules that generate most questions. Work one example slowly, naming every step; speed comes from the second and third, not the first.</p>'
   +'<p>Watch for the classic traps in this topic: swapped terms, near-identical options, and questions that test the exception rather than the rule. The practice set below is built around exactly those traps.</p>'
   +'<div class="highlight-box"><b>Before you practise</b><p>Say the rule and its named exception out loud once. If you cannot, reread this section, practice on a shaky rule only rehearses the mistake.</p></div>'
   +'<div class="key-points" id="'+secId("key")+'"><b>Key points, one-glance revision</b><ul><li>Definitions first · JKSSB quotes them directly</li><li>Learn the rule, then its named exception</li><li>One worked example before timed practice</li><li>Revisit via flashcards tomorrow (spaced repetition)</li></ul></div>'
   +'<h4 id="'+secId("facts")+'">Facts box</h4><table class="facts-box"><tr><th>Item</th><th>Detail</th></tr>'
   +'<tr><td>Subject</td><td>'+subj[0]+'</td></tr>'
   +'<tr><td>Topic</td><td>'+topic[0]+'</td></tr>'
   +'<tr><td>Library</td><td>'+topic[2]+'</td></tr>'
   +'<tr class="member-only"><td>Your mastery</td><td data-mastery-cell>'+pct+'%</td></tr><tr class="guest-only"><td>Mastery</td><td>Log in to track</td></tr></table>'
   +'<h4 id="'+secId("exam")+'">How JKSSB asks it</h4><p>Direct definition questions first, then application, then one exception-based statement question. The practice set mirrors that order.</p>'
   +'<p style="font-size:.85em;color:var(--muted)">From the 458-note library, in English &amp; Urdu.</p>';
 var prev=ti>0?topics[ti-1]:null,next=ti<topics.length-1?topics[ti+1]:null;
 var related=topics.map(function(t,i){return [t,i]}).filter(function(x){return x[1]!==ti}).slice(0,3);
 var deckIdx=[0,2,3,4,5,1][si];
 var tocBtns=secs.map(function(s,i){
  return '<button onclick="document.getElementById(\''+secId(s[0])+'\').scrollIntoView({behavior:\'smooth\',block:\'start\'})"><span class="n">'+(i+1)+'</span>'+s[1]+'</button>';
 }).join("");
 var tocChips=secs.map(function(s){
  return '<button onclick="document.getElementById(\''+secId(s[0])+'\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">'+s[1]+'</button>';
 }).join("");
 return '<div class="study-page '+(web?"is-web":"is-mobile")+'">'
 +'<nav class="crumbs" aria-label="Breadcrumb" style="margin-bottom:0"><button onclick="'+N+'(\'study\')">Study</button><span class="sep">›</span>'
 +'<button onclick="openSubject(\''+N+'\','+si+')">'+subj[0]+'</button><span class="sep">›</span>'
 +'<button class="crumb-topic" onclick="openTopic(\''+N+'\','+si+','+ti+')">'+topic[0]+'</button><span class="sep">›</span><span class="here">Reader</span></nav>'
 +'<div class="reader-progress" aria-hidden="true"><i data-reader-bar></i></div>'
 +'<section class="reader-hero" style="background:'+m.grad+'">'
 +'<div class="study-pills"><span class="study-live-pill"><i></i>'+subj[0]+'</span><span class="study-pill">'+topic[2]+'</span><span class="study-pill">~6 min read</span></div>'
 +'<h3>'+topic[0]+'</h3>'
 +'<p class="reader-stats">'+topic[2]+' · ~6 min read · <span class="member-only" data-mastery-chip>'+pct+'% mastery</span><span class="guest-only">Log in to track mastery</span></p>'
 +'<p class="sub"><span class="member-only" data-mastery-chip>'+pct+'% mastery</span><span class="guest-only">Log in to track mastery</span> · English &amp; Urdu</p></section>'
 +'<div class="reader-layout"><div class="reader-main">'
 +'<div class="toc-chips" aria-label="On this page">'+tocChips+'</div>'
 +'<div class="reader-tools">'
 +'<button class="tool-btn" onclick="readerFontTap(this,-1)" aria-label="Decrease text size">A−</button>'
 +'<button class="tool-btn" onclick="readerFontTap(this,1)" aria-label="Increase text size">A+</button>'
  +'<button class="tool-btn'+(marked?" on":"")+'" data-bookmark onclick="readerBookmark(this,\''+key+'\')" aria-label="Bookmark this topic" aria-pressed="'+marked+'">'+(marked?"✓ Bookmarked":"Bookmark")+'</button>'
 +'<button class="tool-btn'+(read?" on":"")+'" data-markread onclick="readerMarkRead(this,\''+key+'\','+topic[1]+')" aria-label="Mark as read" aria-pressed="'+read+'">'+(read?"✓ Read":"Mark read")+'</button></div>'
 +'<article class="reader-body'+(window.__readerDark?" dark":"")+'" data-reader-body style="font-size:'+readerFont+'px">'+body+'</article>'
 +'<div class="prev-next"><button '+(prev?'onclick="openReader(\''+N+'\','+si+','+(ti-1)+')"':"disabled")+'>'+(prev?"<small>Previous topic</small>"+prev[0]:"<small>Previous topic</small>Start of subject")+'</button>'
 +'<button class="next" '+(next?'onclick="openReader(\''+N+'\','+si+','+(ti+1)+')"':"disabled")+'>'+(next?"<small>Next topic</small>"+next[0]:"<small>Next topic</small>End of subject")+'</button></div>'
 +'<div class="reader-cta"><button class="btn-sm mint" onclick="'+N+'(\'player\')">✏️ Practice this topic</button>'
 +'<button class="btn-sm purple" onclick="openFlashcards(\''+N+'\','+deckIdx+')">Flashcards for this topic</button></div>'
 +'</div>'
 +'<aside class="reader-side">'
 +'<div class="toc-card"><h4>On this page</h4>'+tocBtns+'</div>'
 +'<div class="toc-card member-only"><h4>Your progress</h4><div style="display:flex;gap:14px;align-items:center">'+sRing(pct)
 +'<div><b style="color:var(--navy-text);display:block;font-size:14.5px">'+sStatus(pct)[1]+'</b><span style="color:var(--muted);font-size:12.5px;font-weight:700">Mark as read to lift mastery</span></div></div>'
 +'<div style="display:grid;gap:9px;margin-top:16px"><button class="btn-sm mint" style="padding:13px" onclick="'+N+'(\'player\')">Practice this topic</button>'
 +'<button class="btn-sm purple" style="padding:13px" onclick="openFlashcards(\''+N+'\','+deckIdx+')">Flashcards</button></div></div>'
 +'<div class="toc-card guest-only"><h4>Track your progress</h4><p style="color:var(--muted);font-size:13px;font-weight:600">Log in to track mastery, weak topics and your streak for this topic.</p>'
 +'<div style="display:grid;gap:9px;margin-top:16px"><button class="btn-sm purple" style="padding:13px" onclick="openLogin(\'dashboard\')">Log in to track mastery</button>'
 +'<button class="btn-sm mint" style="padding:13px" onclick="'+N+'(\'player\')">Practice this topic</button>'
 +'<button class="btn-sm ghostb" style="padding:13px" onclick="openFlashcards(\''+N+'\','+deckIdx+')">Flashcards</button></div></div>'
 +'<div class="toc-card"><h4>Related topics</h4>'
 +related.map(function(x){
   return '<button onclick="openTopic(\''+N+'\','+si+','+x[1]+')"><span class="n">'+(x[1]+1)+'</span><span>'+x[0][0]+'<br><small style="color:var(--muted);font-weight:700">'+x[0][2]+'<span class="member-only"> · '+x[0][1]+'% mastery</span></small></span></button>';
  }).join("")
 +'</div></aside></div>'
 +'</div>';
}

function readerFontTap(btn,d){
  readerFont=Math.max(14,Math.min(20,readerFont+d*1));
  var body=btn.closest(".screen,.w-screen").querySelector("[data-reader-body]");
  if(body)body.style.fontSize=readerFont+"px";
  toast("Text size "+readerFont+"px");
}
function readerBookmark(btn,key){
  var on=!readerMarks[key];readerMarks[key]=on;
  btn.classList.toggle("on",on);btn.setAttribute("aria-pressed",on?"true":"false");
  btn.textContent=on?"✓ Bookmarked":"Bookmark";
  toast(on?(memberOn?"Bookmarked, it joins your Revise queue":"Bookmarked, log in to save it to your Revise queue"):"Bookmark removed");
}
function readerMarkRead(btn,key,base){
  if(readerRead[key]){toast(memberOn?"Already marked read, mastery is up to date":"Already marked read, log in to save your progress");return}
  readerRead[key]=true;
  btn.classList.add("on");btn.setAttribute("aria-pressed","true");btn.textContent="✓ Read";
  var scope=btn.closest(".screen,.w-screen"),pct=Math.min(98,base+6);
  Array.prototype.forEach.call(scope.querySelectorAll("[data-mastery-chip]"),function(chip){chip.textContent=pct+"% mastery"});
  var cell=scope.querySelector("[data-mastery-cell]");if(cell)cell.textContent=pct+"%";
  var bar=scope.querySelector("[data-reader-bar]");if(bar)bar.style.width="100%";
  toast(memberOn?("Marked as read, topic mastery "+base+"% → "+pct+"%"):"Marked as read, log in to save it and track mastery");
}
function readerScroll(scope){
  var bar=scope.querySelector("[data-reader-bar]");if(!bar)return;
  var max=document.documentElement.scrollHeight-window.innerHeight;
  bar.style.width=(max>0?Math.min(100,window.scrollY/max*100):100)+"%";
}
window.addEventListener("scroll",function(){
  var m=$("scr-reader"),w=$("w-reader");
  if(m&&m.classList.contains("on"))readerScroll(m);
  if(w&&w.classList.contains("on"))readerScroll(w);
},{passive:true});

/* ===== flashcards ===== */
var DECKS=[
 ["J&K GK · Dates & Dogra period","24 cards",0],
 ["Indian Polity · Articles","24 cards",5],
 ["Accountancy · Journal entries","20 cards",1],
 ["English · Vocabulary","30 cards",2],
 ["Computer Fundamentals · Basics","18 cards",3],
 ["Reasoning · Number series","22 cards",4]
];
var FC_CARDS=[
 ["When was the Treaty of Amritsar signed?","1846","It transferred J&K to Maharaja Gulab Singh."],
 ["Who founded the Dogra state of J&K?","Maharaja Gulab Singh","First Dogra ruler, from 1846."],
 ["When did Maharaja Hari Singh ascend the throne?","1925","The last ruling Maharaja of J&K."],
 ["When was the Instrument of Accession signed?","26 October 1947","Signed by Maharaja Hari Singh."],
 ["Who signed the Instrument of Accession?","Maharaja Hari Singh","Acceding J&K to India."],
 ["When did J&K become a Union Territory?","31 October 2019","Under the J&K Reorganisation Act, 2019."],
 ["Who wrote the Rajatarangini?","Kalhana","The famous chronicle of Kashmir’s kings."],
 ["Which river flows through Srinagar?","Jhelum","It also drains Dal Lake."],
 ["Dal Lake is famous for which boats?","Shikaras","And its houseboats."],
 ["What is the winter capital of J&K (UT)?","Jammu","Srinagar is the summer capital."],
 ["Which pass connects Jammu with the Kashmir Valley?","Banihal Pass","On the Jammu-Srinagar highway."],
 ["Saffron of J&K is mainly grown around which town?","Pampore","Famous for its saffron fields."]
];
var fcState={};
function fcInit(p,deck){
  fcState[p]={deck:deck||0,order:FC_CARDS.map(function(_,i){return i}),i:0,known:0,learning:0,flipped:false,done:false};
}
function openFlashcards(N,deck){
  var web=(N==="wGo"),p=web?"w":"m";
  fcInit(p,deck||0);
  if(web){$("wFlashPage").innerHTML=flashHTML(N,true,p);renderFlash(p);wGo("flashcards")}
  else{$("mFlashPage").innerHTML=flashHTML(N,false,p);renderFlash(p);go("flashcards")}
}
/* pages/Revise.dc.html, flashcards */
function flashHTML(N,web,p){
 var deckGrads=[
  "linear-gradient(140deg,#153A73,#3D3A9E 58%,#6D28D9)",
  "linear-gradient(140deg,#4C1D95,#7C3AED 58%,#9333EA)",
  "linear-gradient(140deg,#7C2D12,#B45309 58%,#FF9F1C)",
  "linear-gradient(140deg,#0C4A6E,#0369A1 58%,#0E7490)",
  "linear-gradient(140deg,#831843,#BE185D 58%,#DB2777)",
  "linear-gradient(140deg,#064E3B,#047857 58%,#059669)"];
 return '<div class="study-page '+(web?"is-web":"is-mobile")+'">'
 +'<nav class="crumbs" aria-label="Breadcrumb" style="margin-bottom:0"><button onclick="'+N+'(\'study\')">Study</button><span class="sep">›</span><span class="here">Flashcards</span></nav>'
 +'<section class="study-hero"><div class="study-hero-in"><div>'
 +'<div class="study-pills"><span class="study-live-pill"><i></i>96 decks in the library</span><span class="study-pill">Spaced repetition</span><span class="study-pill">Due today</span></div>'
 +'<p class="hdr-stats-line"><b>96 decks</b> · spaced repetition · due today</p>'
 +'<h3>Flashcards that return <em>before you forget</em></h3>'
 +'<p class="study-sub">Flip, judge honestly · <span class="member-only">missed cards return tomorrow, known cards space out.</span><span class="guest-only">log in to save your schedule, so missed cards return tomorrow and known cards space out.</span></p>'
 +'<div class="subj-acts"><button class="solid" onclick="document.getElementById(\''+p+'FcCard\')&&document.getElementById(\''+p+'FcCard\').scrollIntoView({behavior:\'smooth\',block:\'center\'})">Start flipping</button>'
 +'<button class="ghost" onclick="'+N+'(\'revise\')">Revise queue</button></div></div>'
 +'<aside class="study-hero-card member-hero-card"><span class="badge b-best">Due today</span><h4>24 cards across 3 subjects</h4>'
 +'<p>J&amp;K GK, Polity and Accountancy, picked from your weak topics.</p>'
 +'<div class="study-stat3"><div class="cell"><b>96</b><span>DECKS</span></div><div class="cell"><b>24</b><span>DUE</span></div><div class="cell"><b>3d</b><span>SPACING</span></div></div></aside>'
 +'<aside class="study-hero-card guest-only"><span class="badge b-best">Start free</span><h4>96 decks across 6 subjects</h4>'
 +'<p>J&amp;K GK, Polity and Accountancy, log in and due cards are picked from your weak topics.</p>'
 +'<div class="study-stat3"><div class="cell"><b>96</b><span>DECKS</span></div><div class="cell"><b>6</b><span>SUBJECTS</span></div><div class="cell"><b>3d</b><span>SPACING</span></div></div></aside>'
 +'</div></section>'
 +'<section class="fc-stage">'
 +'<div class="fc-head" style="margin-top:0"><b style="color:var(--navy-text);font-size:16px" id="'+p+'FcDeck"></b><span class="sp"></span>'
 +'<span style="font-weight:800;color:var(--muted);font-size:13px" id="'+p+'FcCount"></span>'
 +'<button class="tool-btn" onclick="fcShuffle(\''+p+'\')" aria-label="Shuffle deck">Shuffle</button></div>'
 +'<div class="q-progress" style="max-width:640px;margin:0 auto 18px"><div id="'+p+'FcBar" style="width:0%"></div></div>'
 +'<div id="'+p+'FcPlay"><div class="fc-scene"><div class="fc-card" id="'+p+'FcCard" role="button" tabindex="0" aria-label="Flashcard, tap or press Space to flip" onclick="fcFlip(\''+p+'\')">'
 +'<div class="fc-face fc-front"><span class="hint">Question · tap to flip</span><p class="fq" id="'+p+'FcQ"></p></div>'
 +'<div class="fc-face fc-back"><span class="hint" style="color:var(--purple-text)">Answer</span><p class="fa" id="'+p+'FcA"></p><p class="why" id="'+p+'FcWhy"></p></div>'
 +'</div></div>'
 +'<div class="fc-actions"><button class="btn-sm" style="background:var(--tint-red2);color:var(--red)" onclick="fcAnswer(\''+p+'\',false)">Still learning</button>'
 +'<button class="btn-sm mint" onclick="fcAnswer(\''+p+'\',true)">✓ I know this</button></div>'
 +'<div class="fc-stats"><div class="cell"><b id="'+p+'FcKnown">0</b><span>KNOWN</span></div><div class="cell"><b id="'+p+'FcLearning">0</b><span>STILL LEARNING</span></div><div class="cell"><b>96</b><span>DECKS TOTAL</span></div></div>'
 +'<p style="text-align:center;font-size:12px;color:var(--muted);margin-top:14px">Web keys: <b>Space</b> flip · <b>←</b> still learning · <b>→</b> I know this</p></div>'
 +'<div id="'+p+'FcDone" style="display:none"></div>'
 +'</section>'
 +'<section><div class="study-sec-head"><h4>Decks</h4><p>Showing 6 of 96 decks</p><span class="end sample-tag">Sample cards</span></div>'
 +'<div class="deck-cards" id="'+p+'DeckGrid" style="margin-top:16px">'+DECKS.map(function(d,di){
   return '<button class="deck-card" data-deck="'+di+'" onclick="fcDeck(\''+p+'\','+di+')">'
   +'<span class="dc-head" style="background:'+deckGrads[di%deckGrads.length]+'"><span class="cards-ic">'+sIcon("cards")+'</span><span class="due">'+d[1].split("·")[0].trim()+'</span></span>'
   +'<span class="dc-body"><h5>'+d[0]+'</h5><p>'+d[1]+' · '+SUBJECTS[d[2]][0]+'</p>'
   +'<span class="dc-foot"><span class="go">Study deck</span></span></span></button>';
  }).join("")+'</div>'
 +'<p style="font-size:12.5px;color:var(--muted);margin-top:14px"><span class="member-only">Cards marked “Still learning” return in tomorrow’s Revise queue; known cards space out to 3 days, then a week.</span><span class="guest-only">Log in to save your schedule, cards marked “Still learning” then return in tomorrow’s Revise queue.</span></p></section>'
 +'<section class="revise-strip member-only member-flex"><div class="grow"><span class="tag">Revise queue</span>'
 +'<h4>Missed cards are already queued</h4><p>Bookmarked questions and weak topics wait with tomorrow’s due cards, one queue, no hunting.</p></div>'
 +'<div class="acts"><button class="solid" onclick="'+N+'(\'revise\')">Open Revise queue</button>'
 +'<button class="ghost" onclick="'+N+'(\'study\')">All subjects</button></div></section>'
 +'<section class="revise-strip guest-only"><div class="grow"><span class="tag">Revise queue</span>'
 +'<h4>Log in to queue your missed cards</h4><p>Bookmarked questions and weak topics will wait with tomorrow’s due cards, one queue, no hunting.</p></div>'
 +'<div class="acts"><button class="solid" onclick="openLogin(\'dashboard\')">Log in</button>'
 +'<button class="ghost" onclick="'+N+'(\'study\')">All subjects</button></div></section>'
 +'</div>';
}

function renderFlash(p){
  if(!fcState[p])fcInit(p,0);
  var st=fcState[p],card=FC_CARDS[st.order[st.i]];
  var deckEl=$(p+"FcDeck");if(!deckEl)return;
  deckEl.textContent=DECKS[st.deck][0];
  var kEl=$(p+"FcKnown"),lEl=$(p+"FcLearning");if(kEl)kEl.textContent=st.known;if(lEl)lEl.textContent=st.learning;
  $(p+"FcCount").textContent=st.done?"Deck complete":"Card "+(st.i+1)+" of "+st.order.length;
  $(p+"FcBar").style.width=((st.done?st.order.length:st.i)/st.order.length*100)+"%";
  $(p+"FcPlay").style.display=st.done?"none":"block";
  var done=$(p+"FcDone");done.style.display=st.done?"block":"none";
  if(st.done){
    done.innerHTML='<div class="card fc-done"><span class="badge b-free">Deck complete</span>'
     +'<h4 style="font-size:23px;margin-top:12px">'+st.known+" known · "+st.learning+' still learning</h4>'
     +'<p class="sub">'+(memberOn?(st.learning?st.learning+" card(s) added to tomorrow’s Revise queue. Known cards return in 3 days.":"Perfect run, every card spaces out to 3 days."):"Log in to save this deck to your revise queue and spaced-repetition schedule.")+'</p>'
     +'<div class="foot" style="justify-content:center"><button class="btn-sm purple" onclick="fcRestart(\''+p+'\')">Study again</button>'
     +'<button class="btn-sm ghostb" onclick="'+(p==="w"?"wGo":"go")+'(\'revise\')">Open Revise queue</button></div></div>';
  }else{
    $(p+"FcQ").textContent=card[0];$(p+"FcA").textContent=card[1];$(p+"FcWhy").textContent=card[2];
    $(p+"FcCard").classList.toggle("flipped",st.flipped);
  }
  Array.prototype.forEach.call($(p+"DeckGrid").children,function(b){
    b.classList.toggle("sel",parseInt(b.getAttribute("data-deck"),10)===st.deck);
  });
}
function fcFlip(p){var st=fcState[p];if(!st||st.done)return;st.flipped=!st.flipped;renderFlash(p)}
function fcAnswer(p,known){
  var st=fcState[p];if(!st||st.done)return;
  if(known)st.known++;else st.learning++;
  if(st.i<st.order.length-1){st.i++;st.flipped=false}
  else{st.done=true;toast(memberOn?("Deck complete · "+st.learning+" card(s) queued in Revise for tomorrow"):"Deck complete, log in to save it to your revise queue")}
  renderFlash(p);
}
function fcShuffle(p){
  var st=fcState[p];if(!st)return;
  for(var i=st.order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=st.order[i];st.order[i]=st.order[j];st.order[j]=t}
  st.i=0;st.known=0;st.learning=0;st.flipped=false;st.done=false;renderFlash(p);toast("Deck shuffled");
}
function fcRestart(p){var d=fcState[p]?fcState[p].deck:0;fcInit(p,d);renderFlash(p)}
function fcDeck(p,di){fcInit(p,di);renderFlash(p);toast("Deck: "+DECKS[di][0])}
document.addEventListener("keydown",function(e){
  var t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"))return;
  var web=!$("webView").hidden,p=web?"w":"m";
  var active=web?$("w-flashcards").classList.contains("on"):$("scr-flashcards").classList.contains("on");
  if(!active)return;
  if(e.code==="Space"){e.preventDefault();fcFlip(p)}
  else if(e.key==="ArrowRight"){e.preventDefault();fcAnswer(p,true)}
  else if(e.key==="ArrowLeft"){e.preventDefault();fcAnswer(p,false)}
});

/* ===== banner carousel ===== */
Array.prototype.forEach.call(document.querySelectorAll("[data-carousel]"),function(car){
  var slides=car.querySelectorAll(".car-slide"),dotsBox=car.querySelector("[data-car-dots]"),idx=0,timer=null,paused=false,userPaused=false;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  slides.forEach(function(_,i){
    var d=document.createElement("button");d.className="car-dot"+(i===0?" on":"");
    d.setAttribute("aria-label","Go to slide "+(i+1)+" of "+slides.length);
    d.addEventListener("click",function(){show(i);restart()});dotsBox.appendChild(d);
  });
  var dots=dotsBox.children;
  function show(i){
    idx=(i+slides.length)%slides.length;
    slides.forEach(function(sl,j){sl.classList.toggle("on",j===idx);sl.toggleAttribute("inert",j!==idx)});
    Array.prototype.forEach.call(dots,function(d,j){d.classList.toggle("on",j===idx)});
  }
  function tick(){if(!paused&&!userPaused&&car.offsetParent!==null)show(idx+1)}
  function restart(){clearInterval(timer);if(!reduce)timer=setInterval(tick,4500)}
  var pauseBtn=car.querySelector("[data-car-pause]");
  pauseBtn.addEventListener("click",function(){
    userPaused=!userPaused;pauseBtn.textContent=userPaused?"▶":"❚❚";
    pauseBtn.setAttribute("aria-pressed",userPaused?"true":"false");
    pauseBtn.setAttribute("aria-label",userPaused?"Play auto-play":"Pause auto-play");
  });
  ["mouseenter","focusin","touchstart"].forEach(function(ev){car.addEventListener(ev,function(){paused=true},{passive:true})});
  ["mouseleave","focusout","touchend"].forEach(function(ev){car.addEventListener(ev,function(){paused=false},{passive:true})});
  var startX=null;
  car.addEventListener("pointerdown",function(e){startX=e.clientX});
  car.addEventListener("pointerup",function(e){
    if(startX===null)return;var dx=e.clientX-startX;startX=null;
    if(Math.abs(dx)>42){show(idx+(dx<0?1:-1));restart()}
  });
  restart();
});

/* ===== floating social ===== */
function toggleSocial(btn){
  var box=btn.closest(".social-float"),collapsed=box.classList.toggle("collapsed");
  btn.textContent=collapsed?"+":"×";
  btn.setAttribute("aria-expanded",collapsed?"false":"true");
  btn.setAttribute("aria-label",collapsed?"Show social links":"Hide social links");
}

$("mDash").innerHTML=dashHTML("go",false);
$("wDash").innerHTML=dashHTML("wGo",true);
renderMyTests();renderUpdates();
$("mResult").innerHTML=resultHTML("go",false);
$("wResult").innerHTML=resultHTML("wGo",true);
$("mPlayer").innerHTML=playerHTML("go",false,"mP");
$("wPlayer").innerHTML=playerHTML("wGo",true,"wP");
$("mSubject").innerHTML=subjectHTML("go",false);
$("wSubject").innerHTML=subjectHTML("wGo",true);
$("mTopic").innerHTML=topicHTML("go",false);
$("mReader").innerHTML=readerHTML("go",false,0,0);
$("wReader").innerHTML=readerHTML("wGo",true,0,0);
$("mFlashPage").innerHTML=flashHTML("go",false,"m");
$("wFlashPage").innerHTML=flashHTML("wGo",true,"w");
renderFlash("m");renderFlash("w");
$("wTopic").innerHTML=topicHTML("wGo",true);
$("mRevise").innerHTML=reviseHTML("go",false);
$("wRevise").innerHTML=reviseHTML("wGo",true);
$("mCourses").innerHTML=coursesHTML("go",false);
$("wCourses").innerHTML=coursesHTML("wGo",true);
renderCoursePlayer();
$("mProfile").innerHTML=profileHTML("go",false);
$("wProfile").innerHTML=profileHTML("wGo",true);
$("mExamSelect").innerHTML=examSelectHTML("go",false,"mEx");
$("wExamSelect").innerHTML=examSelectHTML("wGo",true,"wEx");
$("mJoinQuiz").innerHTML=joinQuizHTML("go",false,"mJ");
$("wJoinQuiz").innerHTML=joinQuizHTML("wGo",true,"wJ");
$("mStudy").innerHTML=studyHTML("go",false);
$("wStudy").innerHTML=studyHTML("wGo",true);
playerInit("mP",false);playerInit("wP",false); /* clock starts when the player is opened */
var CAPSULE_BANK=[
 {theme:"J&K history",items:[
   "<b>Rajatarangini</b>, the chronicle of Kashmir’s kings, was written by Kalhana in the 12th century.",
   "The <b>Treaty of Amritsar (1846)</b> created the Dogra state under Maharaja Gulab Singh.",
   "<b>Lal Ded</b>, the 14th-century mystic poetess, is remembered for her vakhs in Kashmiri.",
   "The <b>Instrument of Accession</b> of J&amp;K to India was signed on 26 October 1947.",
   "J&amp;K became a <b>Union Territory on 31 October 2019</b>, the date modern-India questions repeat."]},
 {theme:"J&K geography",items:[
   "<b>Wular Lake</b> in Bandipora is among Asia’s largest freshwater lakes.",
   "The floating gardens of <b>Dal Lake</b> in Srinagar are called rad.",
   "The <b>Chenab</b> is formed by the Chandra and Bhaga streams in Himachal Pradesh.",
   "The <b>Pir Panjal</b> range separates the Kashmir Valley from the Jammu plains.",
   "<b>Zoji La</b> pass connects Kashmir with Ladakh on the Srinagar-Leh highway."]},
 {theme:"Indian polity",items:[
   "The Constitution was adopted on <b>26 November 1949</b> and came into force on 26 January 1950.",
   "<b>Fundamental Rights</b> sit in Part III, Articles 12 to 35.",
   "The <b>Election Commission</b> is set up under Article 324.",
   "The <b>73rd Amendment (1992)</b> gave Panchayati Raj constitutional status.",
   "The <b>Finance Commission</b> is appointed under Article 280, every five years."]},
 {theme:"Indian history",items:[
   "The revolt of <b>1857</b> began at Meerut on 10 May 1857.",
   "The first session of the <b>Indian National Congress</b> was held in Bombay in 1885.",
   "Gandhi began the <b>Dandi March</b> on 12 March 1930 against the salt tax.",
   "<b>Jallianwala Bagh</b> in Amritsar happened on 13 April 1919.",
   "The <b>Quit India</b> movement was launched in August 1942."]},
 {theme:"Geography of India",items:[
   "The <b>Tropic of Cancer</b> passes through eight Indian states.",
   "<b>Kanchenjunga</b> (8,586 m) is the highest peak in India.",
   "<b>Chilika Lake</b> in Odisha is India’s largest brackish-water lagoon.",
   "India’s standard meridian is <b>82.5° East</b>, passing near Mirzapur.",
   "The <b>Ganga</b> is the longest river flowing through India."]},
 {theme:"Science & computer",items:[
   "The SI unit of force is the <b>newton</b>; a pH of 7 is neutral.",
   "<b>RAM</b> is volatile memory, it clears when the power goes off.",
   "One <b>byte</b> equals 8 bits.",
   "<b>HTTP</b> stands for HyperText Transfer Protocol.",
   "Tim Berners-Lee invented the <b>World Wide Web</b> in 1989."]},
 {theme:"Economy & general",items:[
   "The <b>Reserve Bank of India</b> was established on 1 April 1935.",
   "<b>GST</b> was launched across India on 1 July 2017.",
   "<b>NITI Aayog</b> replaced the Planning Commission on 1 January 2015.",
   "<b>Fiscal deficit</b> is total expenditure minus total receipts other than borrowings.",
   "India’s last completed <b>Census was in 2011</b>, the count runs every ten years."]}
];
var capsuleOffset=0; /* 0 = today, -1 = yesterday, down to -6 */
setMember(memberOn);refreshMember(); /* sync login state, header avatar/name, dashboard, hero banner */

/* ---------- shared interaction helpers ---------- */
function openFreeTests(web){
  setTestFilter({free:true,exam:"all",q:"",type:"all"});
  if(web)wGo("tests");else go("tests");
  toast("64 free tests · Free only filter is on");
}
function alertsTap(b){
  var on=b.getAttribute("data-on")==="1";
  b.setAttribute("data-on",on?"0":"1");
  b.textContent=on?"Get exam alerts on WhatsApp":"✓ Exam alerts on · WhatsApp";
  toast(on?"Exam alerts off":"Exam alerts on, one WhatsApp per official notice for your exam");
}
function notifyTap(b){
  var on=b.getAttribute("data-on")==="1";
  b.setAttribute("data-on",on?"0":"1");
  b.textContent=on?"Notify me":"✓ Notify me, on";
  toast(on?"Notify-me removed":"Notify-me is on, we will WhatsApp you when it opens");
}
function bookmarkTap(b){
  var on=b.getAttribute("data-on")==="1";
  b.setAttribute("data-on",on?"0":"1");
  b.textContent=on?"Bookmark":"✓ Bookmarked";
  toast(on?"Bookmark removed":(memberOn?"Bookmarked, it joins your Revise queue":"Bookmarked, log in to save it to your Revise queue"));
}
/* ================= Urdu (اردو) full translation =================
   Switching to Urdu translates the actual words on the page, not just
   the direction: every visible string is looked up below, templated
   strings (counts, dates, test titles) go through phrase + pattern
   rules, and a MutationObserver translates anything rendered later
   (toasts, lists, the test player). Switching back restores the
   original English text node for node. */
var UR={
/* nav, chrome, common actions */
"Home":"ہوم","Study":"مطالعہ","Tests":"ٹیسٹ","Test Series":"ٹیسٹ سیریز","Test series":"ٹیسٹ سیریز",
"Courses":"کورسز","Updates":"اپڈیٹس","Dashboard":"ڈیش بورڈ","My Tests":"میرے ٹیسٹ","Profile":"پروفائل",
"My profile":"میری پروفائل","Syllabus":"نصاب","Join class":"کلاس میں شامل ہوں","Join a class":"کلاس میں شامل ہوں",
"Join a class quiz":"کلاس کوئز میں شامل ہوں","Join class quiz":"کلاس کوئز میں شامل ہوں",
"Log in":"لاگ اِن کریں","Log out":"لاگ آؤٹ","Login":"لاگ اِن","Search":"تلاش کریں","Back":"واپس",
"Select exam ▾":"امتحان منتخب کریں ▾","Select exam":"امتحان منتخب کریں","Select your exam":"اپنا امتحان منتخب کریں",
"Select my exam":"میرا امتحان منتخب کریں","Choose your exam":"اپنا امتحان چنیں","Change exam":"امتحان بدلیں",
"Select another exam":"کوئی اور امتحان منتخب کریں","Chosen exam":"منتخب امتحان","Your exam":"آپ کا امتحان",
"Current exam":"موجودہ امتحان","All exams":"تمام امتحانات","Browse exams":"امتحانات دیکھیں",
"Start free":"مفت شروع کریں","Start":"شروع کریں","Start now":"ابھی شروع کریں","Open":"کھولیں","Close":"بند کریں",
"Free":"مفت","FREE":"مفت","Coming soon":"جلد آ رہا ہے","Coming next":"اگلا مرحلہ","Notify me":"مجھے اطلاع دیں",
"View all":"سب دیکھیں","Show all":"سب دکھائیں","Browse":"دیکھیں","Read":"پڑھیں","Watch":"دیکھیں",
"Next":"اگلا","Prev":"پچھلا","Previous":"پچھلا","Save":"محفوظ کریں","Submit":"جمع کریں","Cancel":"منسوخ کریں",
"Apply":"لاگو کریں","Clear all":"سب صاف کریں","Clear":"صاف کریں","Filters":"فلٹرز","Filter tests":"ٹیسٹ فلٹر کریں",
"Sort":"ترتیب دیں","Language":"زبان","English":"انگریزی","Urdu":"اردو","English & Urdu":"انگریزی اور اردو",
"English and Urdu":"انگریزی اور اردو","English + Urdu":"انگریزی اور اردو","Theme":"تھیم","Settings":"ترتیبات","Account & settings":"اکاؤنٹ اور ترتیبات",
"Profile & settings":"پروفائل اور ترتیبات",
"Plan, countdown and progress for your chosen exam.":"آپ کے منتخب امتحان کا منصوبہ، کاؤنٹ ڈاؤن اور پیش رفت۔","free in each":"ہر ایک میں مفت","each":"ہر ایک","per month":"فی مہینہ","notes":"نوٹس","decks":"ڈیک","questions":"سوالات","topics":"موضوعات","no signup":"بغیر سائن اپ","character code":"حروف کا کوڈ","scan to join":"اسکین کر کے شامل ہوں","daily quiz":"روزانہ کوئز","score":"اسکور","accuracy":"درستگی","wrong answer":"غلط جواب","tests":"ٹیسٹ","series":"سیریز","Help & support":"مدد اور معاونت","Support":"معاونت",
"About":"ہمارے بارے میں","About JKEXAM":"JKEXAM کے بارے میں","Contact":"رابطہ","Contact page":"رابطہ صفحہ",
"Contact support":"معاونت سے رابطہ کریں","Contact us":"ہم سے رابطہ کریں","Terms":"شرائط","Terms of use":"استعمال کی شرائط",
"Privacy":"رازداری","Privacy policy":"رازداری کی پالیسی","Refund policy":"رقم واپسی کی پالیسی","↩ Refund policy":"↩ رقم واپسی کی پالیسی",
"FAQs":"عام سوالات","Open FAQs":"عام سوالات کھولیں","Legal":"قانونی","Company":"کمپنی","Pass":"پاس",
"PRO":"پرو","JKEXAM PRO":"JKEXAM پرو","JKEXAM PRO Pass":"JKEXAM پرو پاس","PRO Pass":"پرو پاس",
"Get PRO":"پرو حاصل کریں","Upgrade to PRO":"پرو میں اپ گریڈ کریں","See PRO Pass":"پرو پاس دیکھیں",
"Compare Free vs PRO":"مفت اور پرو کا موازنہ کریں","What you get":"آپ کو کیا ملے گا",
"Categories":"زمرے","Recommended":"تجویز کردہ","Popular exams":"مقبول امتحانات",
"Popular test series":"مقبول ٹیسٹ سیریز","All 4 series":"تمام 4 سیریز","All series":"تمام سیریز",
"More test series":"مزید ٹیسٹ سیریز","Browse tests":"ٹیسٹ دیکھیں","Browse free tests":"مفت ٹیسٹ دیکھیں",
"All free tests":"تمام مفت ٹیسٹ","All tests":"تمام ٹیسٹ","Free tests":"مفت ٹیسٹ","free tests":"مفت ٹیسٹ",
"Browse notes":"نوٹس دیکھیں","Browse subjects":"مضامین دیکھیں","All subjects":"تمام مضامین",
"All study material":"تمام مطالعاتی مواد","Study notes":"مطالعاتی نوٹس","Notes":"نوٹس","Flashcards":"فلیش کارڈز",
"Decks":"ڈیک","Revise":"دہرائی کریں","Revise queue":"دہرائی کی قطار","Open Revise queue":"دہرائی کی قطار کھولیں",
"Open revise queue":"دہرائی کی قطار کھولیں","Open queue":"قطار کھولیں","Full queue":"مکمل قطار",
"Weak topics":"کمزور موضوعات","Mastery":"مہارت","Your mastery":"آپ کی مہارت","Your syllabus mastery":"نصاب پر آپ کی مہارت",
"Daily quiz":"روزانہ کوئز","Daily quiz · Today":"روزانہ کوئز · آج","Daily knowledge capsule":"روزانہ علمی کیپسول",
"Daily knowledge & PYQs":"روزانہ علم اور پچھلے سال کے سوالات","PYQs":"پچھلے سال کے سوالات","PYQ Vault":"پچھلے پرچوں کا ذخیرہ",
"Exam updates":"امتحانی اپڈیٹس","Important dates":"اہم تاریخیں","Live & upcoming":"لائیو اور آنے والے",
"Live & upcoming tests":"لائیو اور آنے والے ٹیسٹ","Live now":"ابھی لائیو ہے","● Live now":"● ابھی لائیو ہے",
"Live":"لائیو","LIVE":"لائیو","Upcoming":"آنے والے","Results":"نتائج","Result":"نتیجہ","Your result":"آپ کا نتیجہ",
"View result":"نتیجہ دیکھیں","Rank":"رینک","Your rank":"آپ کا رینک","Score":"اسکور","Your score":"آپ کا اسکور",
"score":"اسکور","correct":"درست","Correct":"درست","Incorrect":"غلط","incorrect":"غلط","Answered":"جواب دیا گیا",
"Not answered":"جواب نہیں دیا گیا","Not visited":"نہیں دیکھا گیا","Marked":"نشان زدہ","Marked for review":"نظرثانی کے لیے نشان زدہ",
"Question palette":"سوالات کا پیلیٹ","Next question":"اگلا سوال","Save & next":"محفوظ کریں اور اگلا",
"Clear response":"جواب صاف کریں","Submit test":"ٹیسٹ جمع کریں","Submit this test?":"کیا یہ ٹیسٹ جمع کر دیں؟",
"Yes, submit & see result":"جی ہاں، جمع کریں اور نتیجہ دیکھیں","Review answers":"جوابات دیکھیں",
"Review":"جائزہ لیں","Re-attempt":"دوبارہ کوشش کریں","Re-attempt test":"ٹیسٹ دوبارہ دیں","Resume test":"ٹیسٹ جاری رکھیں",
"Attempt a free mock":"مفت ماک ٹیسٹ دیں","Attempt a test":"ٹیسٹ دیں","Start a free test":"مفت ٹیسٹ شروع کریں",
"Start a free mock":"مفت ماک شروع کریں","Start free mock":"مفت ماک شروع کریں","Take a mock":"ماک ٹیسٹ دیں",
"Try a free mock first":"پہلے مفت ماک آزمائیں","Try the free tests first":"پہلے مفت ٹیسٹ آزمائیں",
"Try free preview":"مفت جھلک آزمائیں","Free taster":"مفت آزمائش","Retake the taster":"آزمائش دوبارہ دیں",
"Save your score":"اپنا اسکور محفوظ کریں","Save your score · Log in":"اسکور محفوظ کریں · لاگ اِن کریں",
"Play":"کھیلیں","Play again":"دوبارہ کھیلیں","Play today’s quiz":"آج کا کوئز کھیلیں","Start today’s quiz":"آج کا کوئز شروع کریں",
"Start the quiz":"کوئز شروع کریں","Quiz":"کوئز","Class quiz":"کلاس کوئز","Quiz code":"کوئز کوڈ",
"Join free":"مفت شامل ہوں","Join":"شامل ہوں","Join live":"لائیو شامل ہوں","Leave lobby":"لابی چھوڑیں","Lobby":"لابی",
"Waiting":"انتظار ہو رہا ہے","Participants":"شرکا","HOST STARTS THE QUIZ":"میزبان کوئز شروع کرے گا",
"Bookmark":"بک مارک کریں","Bookmarked":"بک مارک ہو گیا","Bookmarks":"بک مارکس","Review bookmarks":"بک مارکس دیکھیں",
"Mark as read":"پڑھا ہوا نشان لگائیں","Read ✓":"پڑھ لیا ✓","✓ Read":"✓ پڑھ لیا","Mark":"نشان لگائیں",
"Previous topic":"پچھلا موضوع","Next topic":"اگلا موضوع","Related topics":"متعلقہ موضوعات","Topics":"موضوعات",
"Topic":"موضوع","Subject":"مضمون","Subjects":"مضامین","SUBJECTS":"مضامین","NOTES":"نوٹس","DECKS":"ڈیک",
"Due today":"آج واجب ہیں","due today":"آج واجب ہیں","DUE":"واجب","due":"واجب","Due cards & weak topics":"واجب کارڈ اور کمزور موضوعات",
"Open flashcards":"فلیش کارڈز کھولیں","Flip card":"کارڈ پلٹیں","Flip cards":"کارڈ پلٹیں","Flip flashcards":"فلیش کارڈز پلٹیں",
"Flip flashcards free":"مفت فلیش کارڈز پلٹیں","Start flipping":"پلٹنا شروع کریں","Deck complete":"ڈیک مکمل ہو گیا",
"I know this":"مجھے یہ آتا ہے","✓ I know this":"✓ مجھے یہ آتا ہے","I knew this ✓":"مجھے یہ آتا تھا ✓",
"Still learning":"ابھی سیکھ رہا ہوں","STILL LEARNING":"ابھی سیکھ رہا ہوں","KNOWN":"آتا ہے","WEAK":"کمزور",
"Spaced repetition":"وقفے وقفے سے دہرائی","Spaced-repetition revision":"وقفے وقفے سے دہرائی",
"Revise now":"ابھی دہرائی کریں","Revise again":"دوبارہ دہرائی کریں","Revise weak topics":"کمزور موضوعات دہرائیں",
"Revise with flashcards":"فلیش کارڈز سے دہرائی کریں","Fix weak topics":"کمزور موضوعات ٹھیک کریں",
"Fix these first":"پہلے انہیں ٹھیک کریں","Weak topics first":"پہلے کمزور موضوعات","Weak topics to revise":"دہرائی کے لیے کمزور موضوعات",
"Practice":"مشق کریں","Practice now":"ابھی مشق کریں","Practice quiz":"مشقی کوئز","Practice this topic":"اس موضوع کی مشق کریں",
"✏️ Practice this topic":"✏️ اس موضوع کی مشق کریں","Start practice":"مشق شروع کریں","Start practice quiz":"مشقی کوئز شروع کریں",
"Start practice set":"مشقی سیٹ شروع کریں","Start revising":"دہرائی شروع کریں","Start revision":"دہرائی شروع کریں",
"Start sectional":"سیکشنل شروع کریں","Start topic":"موضوع شروع کریں","Start learning":"سیکھنا شروع کریں",
"Continue learning":"سیکھنا جاری رکھیں","Continue reading":"پڑھنا جاری رکھیں","Resume reading":"پڑھنا جاری رکھیں",
"Resume lesson":"سبق جاری رکھیں","Watch lesson":"سبق دیکھیں","Watch the lesson":"سبق دیکھیں",
"Watch the full lesson":"پورا سبق دیکھیں","Enrol now":"ابھی داخلہ لیں","Enrol to watch":"دیکھنے کے لیے داخلہ لیں",
"Curriculum":"نصاب","Lesson chapters":"سبق کے ابواب","Lesson progress":"سبق کی پیش رفت","Course progress":"کورس کی پیش رفت",
"My course":"میرا کورس","This course":"یہ کورس","Explore courses":"کورسز دیکھیں","Show all courses":"تمام کورسز دکھائیں",
"More courses coming soon":"مزید کورسز جلد آ رہے ہیں","More lessons coming soon":"مزید اسباق جلد آ رہے ہیں",
"Featured course":"نمایاں کورس","Foundation":"بنیاد","Contents":"فہرست","Detail":"تفصیل","Details, plan & settings":"تفصیل، پلان اور ترتیبات",
"Price":"قیمت","Monthly":"ماہانہ","Yearly":"سالانہ","one-time":"ایک بار کی ادائیگی","one-time price":"ایک بار کی قیمت",
"Buy with UPI":"UPI سے خریدیں","Checkout":"چیک آؤٹ","Payable":"قابلِ ادائیگی","Invoice":"انوائس","Item":"آئٹم",
"Use my coins":"میرے سکے استعمال کریں","Coin history":"سکوں کی تاریخ","Your code":"آپ کا کوڈ",
"Referral code":"حوالہ کوڈ","Copy code":"کوڈ کاپی کریں","Copy invite":"دعوت کاپی کریں","Share invite":"دعوت شیئر کریں",
"Invite friends":"دوستوں کو بلائیں","Refer a friend, earn coins":"دوست کو بلائیں، سکے کمائیں",
"Current plan:":"موجودہ پلان:","Current plan: Free":"موجودہ پلان: مفت","Free plan":"مفت پلان","Plan":"پلان",
"Plan & billing":"پلان اور بلنگ","PRO status":"پرو حیثیت","PRO / Pass & purchases":"پرو / پاس اور خریداری",
"Payment & refund":"ادائیگی اور رقم واپسی","Alerts":"اطلاعات","Alert settings":"اطلاعات کی ترتیبات",
"Manage alert settings":"اطلاعات کی ترتیبات سنبھالیں","Exam alerts":"امتحانی اطلاعات","Job & exam alerts":"ملازمت اور امتحانی اطلاعات",
"Preferences & notifications":"ترجیحات اور اطلاعات",
"Full mocks, sectionals and previous-year papers for JKSSB and JKPSC. Every attempt ends with solutions, rank and weak topics.":"JKSSB اور JKPSC کے لیے مکمل ماک، سیکشنل اور پچھلے سال کے پرچے۔ ہر کوشش کے آخر میں حل، رینک اور کمزور موضوعات ملتے ہیں۔",
"exams":"امتحانات","subjects":"مضامین","topics":"موضوعات","questions":"سوالات","flashcard decks":"فلیش کارڈ ڈیک",
"free in all":"تمام میں مفت","series tests":"سیریز ٹیسٹ","in the series":"سیریز میں",
"test series yet":"ابھی ٹیسٹ سیریز نہیں","PYQ papers yet":"ابھی پچھلے پرچے نہیں","daily quiz":"روزانہ کوئز",
"Notifications":"اطلاعات","Mark all read":"سب پڑھا ہوا نشان لگائیں","All":"تمام",
"From JKEXAM":"JKEXAM کی طرف سے","Activity":"سرگرمی","Exam alert":"امتحانی اطلاع",
"No notifications yet":"ابھی کوئی اطلاع نہیں",
"Exam alerts, messages from JKEXAM and your activity will appear here.":"امتحانی اطلاعات، JKEXAM کے پیغامات اور آپ کی سرگرمی یہاں نظر آئے گی۔",
"Exam alerts for your chosen exam will appear here. Check your alert switches in Profile.":"آپ کے منتخب امتحان کی اطلاعات یہاں نظر آئیں گی۔ پروفائل میں اطلاعات کی ترتیبات دیکھیں۔",
"Messages from JKEXAM will appear here.":"JKEXAM کے پیغامات یہاں نظر آئیں گے۔",
"Results, coins and other activity will appear here.":"نتائج، سکے اور دیگر سرگرمی یہاں نظر آئے گی۔",
"Daily quiz is live":"روزانہ کوئز لائیو ہے",
"10 questions · J&K GK + current affairs. Finish it to keep your streak alive.":"10 سوالات · جموں و کشمیر عمومی معلومات اور حالاتِ حاضرہ۔ اپنا سلسلہ جاری رکھنے کے لیے اسے مکمل کریں۔",
"Your result is ready":"آپ کا نتیجہ تیار ہے",
"FAA Full Mock Test 1 · 86/120. Topic-wise analysis and weak topics are waiting.":"FAA مکمل ماک ٹیسٹ 1 · 86/120۔ موضوع وار تجزیہ اور کمزور موضوعات منتظر ہیں۔",
"State-wide mock is live":"ریاست بھر کا ماک لائیو ہے",
"J&K state-wide mock test is open until 8 PM. Join free from Home.":"جموں و کشمیر ریاست بھر کا ماک ٹیسٹ رات 8 بجے تک کھلا ہے۔ ہوم سے مفت شامل ہوں۔",
"Computer Fundamentals needs a little work":"کمپیوٹر کی بنیادیات پر تھوڑا کام درکار ہے",
"Your lowest topic right now. One focused sectional moves the score fastest.":"اس وقت آپ کا سب سے کمزور موضوع۔ ایک توجہ والا سیکشنل اسکور سب سے تیزی سے بڑھاتا ہے۔",
"Coins pay for test series, single tests, courses and PRO. 10 coins = ₹1.":"سکوں سے ٹیسٹ سیریز، انفرادی ٹیسٹ، کورسز اور پرو خرید سکتے ہیں۔ 10 سکے = ₹1۔",
"Welcome to JKEXAM":"JKEXAM میں خوش آمدید",
"Select your exam and your dashboard, PYQs and exam alerts will follow it.":"اپنا امتحان منتخب کریں، آپ کا ڈیش بورڈ، پچھلے سال کے سوالات اور امتحانی اطلاعات اسی کے مطابق ہوں گے۔",
"Official notices will land here and on WhatsApp.":"سرکاری اطلاعات یہاں اور واٹس ایپ پر ملیں گی۔",
"We will ping you here and on WhatsApp before it starts.":"شروع ہونے سے پہلے ہم یہاں اور واٹس ایپ پر اطلاع دیں گے۔",
"You are in the lobby. The quiz starts when your host taps Start.":"آپ لابی میں ہیں۔ کوئز تب شروع ہوگا جب میزبان شروع دبائے گا۔",
"Today · 7:00 AM":"آج · صبح 7:00","Just now":"ابھی ابھی","Yesterday":"کل","2 days ago":"2 دن پہلے",
"Close notifications":"اطلاعات بند کریں","Filter notifications":"اطلاعات فلٹر کریں",
"Notification list":"اطلاعات کی فہرست","Notifications, no unread":"اطلاعات، کوئی غیر پڑھی نہیں",
"Exam alerts, JKEXAM messages and your activity":"امتحانی اطلاعات، JKEXAM پیغامات اور آپ کی سرگرمی","Account details":"اکاؤنٹ کی تفصیل","Your details":"آپ کی تفصیل",
"Your name":"آپ کا نام","Full name":"پورا نام","Email":"ای میل","Password":"پاس ورڈ","Mobile":"موبائل",
"Phone or email":"فون یا ای میل","Forgot password?":"پاس ورڈ بھول گئے؟","Create account":"اکاؤنٹ بنائیں",
"Create your account":"اپنا اکاؤنٹ بنائیں","Continue with Google":"گوگل سے جاری رکھیں","Continue with Apple":"ایپل سے جاری رکھیں",
"Continue without login":"لاگ اِن کے بغیر جاری رکھیں","or with email":"یا ای میل سے","New to JKEXAM?":"JKEXAM پر نئے ہیں؟",
"Guest":"مہمان","You":"آپ","Aspirant":"امیدوار","Edit profile":"پروفائل میں تبدیلی کریں","✎ Edit profile":"✎ پروفائل میں تبدیلی کریں",
"Save changes":"تبدیلیاں محفوظ کریں","Open my dashboard":"میرا ڈیش بورڈ کھولیں","Open my profile":"میری پروفائل کھولیں",
"Manage in Profile":"پروفائل میں سنبھالیں","My activity":"میری سرگرمی","Attempt history":"کوششوں کی تاریخ",
"Attempt summary":"کوشش کا خلاصہ","All my tests":"میرے تمام ٹیسٹ","Show all attempts":"تمام کوششیں دکھائیں",
"View all my attempts":"میری تمام کوششیں دیکھیں","Latest result":"تازہ ترین نتیجہ","Highest score":"سب سے زیادہ اسکور",
"Lowest score":"سب سے کم اسکور","avg accuracy":"اوسط درستگی","ACCURACY":"درستگی","BEST SCORE*":"بہترین اسکور*",
"BEST STREAK":"بہترین سلسلہ","DAY STREAK":"دنوں کا سلسلہ","DAYS":"دن","DAYS LEFT":"دن باقی","DEC":"دسمبر","JAN":"جنوری",
"Weekly goal":"ہفتہ وار ہدف","Streak & weekly goal":"سلسلہ اور ہفتہ وار ہدف","Streak & standings":"سلسلہ اور درجہ بندی",
"Build a streak":"سلسلہ بنائیں","Keep your streak alive":"اپنا سلسلہ جاری رکھیں","your streak":"آپ کا سلسلہ","streak":"سلسلہ",
"Today’s study plan":"آج کا مطالعاتی منصوبہ","Today’s revision":"آج کی دہرائی","Today’s leaderboard":"آج کی درجہ بندی",
"Today’s top leaders":"آج کے سرفہرست طلبہ","Daily leaderboard":"روزانہ درجہ بندی","Rank & analysis":"رینک اور تجزیہ",
"Performance snapshot":"کارکردگی کی جھلک","Paper progress":"پرچے کی پیش رفت","Subject mastery":"مضمون پر مہارت",
"Subject-wise analysis":"مضمون وار تجزیہ","Topic-wise breakdown":"موضوع وار تفصیل","Questions asked per topic":"فی موضوع پوچھے گئے سوالات",
"Syllabus weightage":"نصاب کا وزن","Full syllabus":"مکمل نصاب","Ways to study":"مطالعے کے طریقے",
"Recommended next":"اگلی تجویز","Recommended first step":"تجویز کردہ پہلا قدم","Your next best step":"آپ کا اگلا بہترین قدم",
"Not sure where to start?":"سمجھ نہیں آ رہا کہاں سے شروع کریں؟","Ready when you are.":"جب آپ تیار ہوں، ہم تیار ہیں۔",
"How it works":"یہ کیسے کام کرتا ہے","How the daily quiz works":"روزانہ کوئز کیسے کام کرتا ہے",
"How JKSSB asks it":"JKSSB اسے کیسے پوچھتا ہے","Why it’s right":"یہ درست کیوں ہے","Why this topic matters":"یہ موضوع اہم کیوں ہے",
"Key points":"اہم نکات","Facts box":"حقائق کا خانہ","Core concepts":"بنیادی تصورات","Sample cards":"نمونہ کارڈ",
"Sample question · with solution":"نمونہ سوال · حل کے ساتھ","Solutions explained":"حل کی وضاحت",
"Detailed solutions":"تفصیلی حل","✓ Solutions included":"✓ حل شامل ہے","Check what stuck":"دیکھیں کیا یاد رہا",
"Keep answering":"جواب دیتے رہیں","Answer":"جواب","answers auto-save":"جوابات خود محفوظ ہو جاتے ہیں",
"Paused mock":"رکا ہوا ماک","In progress":"جاری ہے","Closed":"بند ہے","Locked":"مقفل ہے","Open now":"ابھی کھلا ہے","open now":"ابھی کھلا ہے",
"Available now":"اب دستیاب ہے","In series":"سیریز میں شامل","in series":"سیریز میں شامل","Last":"آخری","Show":"دکھائیں",
"Shuffle":"ملا جلا کریں","Restart":"دوبارہ شروع کریں","Visit":"دیکھیں","Follow":"فالو کریں","Message":"پیغام",
"Message us":"ہمیں پیغام بھیجیں","Send message":"پیغام بھیجیں","Send a message":"پیغام بھیجیں","Send another message":"ایک اور پیغام بھیجیں",
"Ask a question":"سوال پوچھیں","Type your question":"اپنا سوال لکھیں","Message received":"پیغام مل گیا",
"Get the JKEXAM app":"JKEXAM ایپ حاصل کریں","Get it on":"حاصل کریں","Download on the":"ڈاؤن لوڈ کریں",
"Google Play":"گوگل پلے","App Store":"ایپ اسٹور","Instagram":"انسٹاگرام","YouTube":"یوٹیوب","Telegram":"ٹیلی گرام","WhatsApp":"واٹس ایپ",
"JKEXAM Help":"JKEXAM مدد","Reader":"قاری","Back to today":"آج پر واپس جائیں","On this page":"اس صفحے پر",
"Full name":"پورا نام","At least 8 characters.":"کم از کم 8 حروف۔","Enter code instead":"اس کے بجائے کوڈ درج کریں",
"Code or scan":"کوڈ یا اسکین","Scan the class QR":"کلاس کا QR اسکین کریں","Or scan the QR":"یا QR اسکین کریں",
"▦ Scan QR code":"▦ QR کوڈ اسکین کریں","Looking for a QR code…":"QR کوڈ تلاش ہو رہا ہے…",
"Camera unavailable here.":"یہاں کیمرہ دستیاب نہیں ہے۔","No class code today?":"آج کلاس کوڈ نہیں ہے؟",
"Search":"تلاش کریں","Clear search & filters":"تلاش اور فلٹرز صاف کریں","Clear all filters":"تمام فلٹرز صاف کریں",
"✕ Clear selection":"✕ انتخاب صاف کریں","Free only":"صرف مفت","All languages":"تمام زبانیں","All types":"تمام اقسام",
"Most attempted":"سب سے زیادہ دیے گئے","Most questions":"سب سے زیادہ سوالات","Most recent":"سب سے حالیہ",
"Most tests":"سب سے زیادہ ٹیسٹ","Name A-Z":"نام A تا Z","Price: low → high":"قیمت: کم سے زیادہ",
"Price: high → low":"قیمت: زیادہ سے کم","Shortest first":"سب سے مختصر پہلے","Nearest first, so nothing slips past.":"قریب ترین پہلے، تاکہ کچھ چھوٹ نہ جائے۔",
"Type":"قسم","Exam":"امتحان","Questions":"سوالات","questions":"سوالات",
/* home, hero, sections */
"Prepare for":"تیاری کریں","J&K exams":"جموں و کشمیر کے امتحانات","JKSSB · JKPSC · J&K Police":"JKSSB · JKPSC · جموں و کشمیر پولیس",
"Most students pick":"زیادہ تر طلبہ یہ چنتے ہیں","No signup · timer, palette & result":"سائن اپ کے بغیر · ٹائمر، پیلیٹ اور نتیجہ",
"tests in all":"کل ٹیسٹ","Categories":"زمرے","J&K GK, front and centre":"جموں و کشمیر کی عمومی معلومات، سب سے آگے",
"Explore J&K GK notes":"جموں و کشمیر عمومی معلومات کے نوٹس دیکھیں","Prepare in your language":"اپنی زبان میں تیاری کریں",
"Notes and tests in English and Urdu.":"نوٹس اور ٹیسٹ انگریزی اور اردو میں۔","Notes in Urdu":"اردو میں نوٹس","Tests in Urdu":"اردو میں ٹیسٹ",
"See exam updates":"امتحانی اپڈیٹس دیکھیں","Learn from every answer":"ہر جواب سے سیکھیں","See tests with solutions":"حل کے ساتھ ٹیسٹ دیکھیں",
"View & try free":"دیکھیں اور مفت آزمائیں","Study & revise":"مطالعہ اور دہرائی","Daily J&K GK at @jkexam":"@jkexam پر روزانہ جموں و کشمیر عمومی معلومات",
"Never miss a date":"کوئی تاریخ نہ چھوٹے","J&K GK marathon":"جموں و کشمیر عمومی معلومات میراتھن","All J&K Mock · Sunday edition":"آل جموں و کشمیر ماک · اتوار ایڈیشن",
"SI Telecom last-week sectional":"SI ٹیلی کام آخری ہفتے کا سیکشنل","6:00 PM · 50 questions · free":"شام 6:00 · 50 سوالات · مفت",
"6:00 PM · 50 Q · free":"شام 6:00 · 50 سوالات · مفت","10:00 AM · 40 Q":"صبح 10:00 · 40 سوالات",
"10 questions. J&K GK + current affairs.":"10 سوالات۔ جموں و کشمیر عمومی معلومات + حالاتِ حاضرہ۔",
"New set every morning at 7 AM.":"ہر صبح 7 بجے نیا سیٹ۔","New set daily":"روز نیا سیٹ","new set":"نیا سیٹ",
"7 AM":"صبح 7 بجے","See how much syllabus you have covered":"دیکھیں آپ نے کتنا نصاب مکمل کیا ہے",
"Tap a subject to open its topics. Mastery updates after every test.":"مضمون پر دبائیں اور اس کے موضوعات کھولیں۔ ہر ٹیسٹ کے بعد مہارت تازہ ہو جاتی ہے۔",
"All India, coming next":"پورا بھارت، اگلا مرحلہ","Coming next, J&K and all India":"اگلا مرحلہ، جموں و کشمیر اور پورا بھارت",
"J&K exams, live now":"جموں و کشمیر کے امتحانات، ابھی لائیو","All India":"پورا بھارت","All India, coming soon":"پورا بھارت، جلد آ رہا ہے",
", every exam, one pass":"، ہر امتحان، ایک پاس","All premium mocks, full analysis, live ranks and daily current affairs. From ₹50/month.":"تمام پریمیم ماک، مکمل تجزیہ، لائیو رینک اور روزانہ حالاتِ حاضرہ۔ ₹50 ماہانہ سے شروع۔",
"Tests, notes and exam updates on your phone, in English & Urdu.":"ٹیسٹ، نوٹس اور امتحانی اپڈیٹس آپ کے فون پر، انگریزی اور اردو میں۔",
"Free mocks, PYQs, notes and exam updates for JKSSB, JKPSC and J&K Police aspirants, in English & Urdu.":"JKSSB، JKPSC اور جموں و کشمیر پولیس کے امیدواروں کے لیے مفت ماک، پچھلے سال کے سوالات، نوٹس اور امتحانی اپڈیٹس، انگریزی اور اردو میں۔",
"Notes, questions and solutions in English and Urdu, switch whenever a topic feels easier the other way.":"نوٹس، سوالات اور حل انگریزی اور اردو میں، جب کوئی موضوع دوسری زبان میں آسان لگے تو بدل لیں۔",
"Every question explains the right answer, so a wrong attempt still moves your score up.":"ہر سوال درست جواب کی وضاحت کرتا ہے، اس لیے غلط کوشش بھی آپ کا اسکور بڑھاتی ہے۔",
"Every answer explained, step by step.":"ہر جواب کی وضاحت، قدم بہ قدم۔",
"Timed tests with the real pattern, negative marking, question palette and detailed solutions, plus previous-year papers by exam and year.":"اصل پیٹرن کے ساتھ وقت بند ٹیسٹ، منفی نمبر، سوالات کا پیلیٹ اور تفصیلی حل، ساتھ ہی امتحان اور سال کے لحاظ سے پچھلے سال کے پرچے۔",
"A fresh knowledge capsule every morning, previous-year papers beside it. Exam notifications live in Updates.":"ہر صبح نیا علمی کیپسول، ساتھ پچھلے سال کے پرچے۔ امتحانی اطلاعات اپڈیٹس میں ملتی ہیں۔",
"A fresh set every morning, two minutes to revise. Just knowledge for the exam, notifications and dates stay in Exam updates.":"ہر صبح نیا سیٹ، دو منٹ کی دہرائی۔ صرف امتحان کے لیے علم، اطلاعات اور تاریخیں امتحانی اپڈیٹس میں رہتی ہیں۔",
"Today’s daily knowledge capsule is five one-liners, two minutes, and it feeds straight into the quiz.":"آج کا روزانہ علمی کیپسول پانچ یک سطری نکات ہیں، دو منٹ، اور یہ سیدھا کوئز میں کام آتا ہے۔",
"Quiz me on today’s capsule":"آج کے کیپسول پر میرا کوئز لیں","Read today’s capsule":"آج کا کیپسول پڑھیں",
"Capsule archive beyond 7 days":"7 دن سے پرانا کیپسول ذخیرہ","Full capsule archive beyond 7 days":"7 دن سے پرانا مکمل کیپسول ذخیرہ",
"One-liner revision cards":"یک سطری دہرائی کارڈ","Rapid revision":"تیز دہرائی","Revision that sticks":"دہرائی جو ذہن میں بیٹھ جائے",
"Revision routine":"دہرائی کا معمول","Build a streak":"سلسلہ بنائیں","Consistency beats marathon sessions.":"باقاعدگی لمبی نشستوں سے بہتر ہے۔",
"Log in to track mastery":"مہارت دیکھنے کے لیے لاگ اِن کریں","Log in to track progress":"پیش رفت دیکھنے کے لیے لاگ اِن کریں",
"Log in to build a streak":"سلسلہ بنانے کے لیے لاگ اِن کریں","Log in to see due cards":"واجب کارڈ دیکھنے کے لیے لاگ اِن کریں",
"Log in to queue your missed cards":"چھوٹے ہوئے کارڈ قطار میں لگانے کے لیے لاگ اِن کریں",
"Log in for dashboard, streak & ranks":"ڈیش بورڈ، سلسلے اور رینک کے لیے لاگ اِن کریں",
"Log in to see subject-wise mastery, weak topics and your streak, updated after every test you attempt.":"مضمون وار مہارت، کمزور موضوعات اور اپنا سلسلہ دیکھنے کے لیے لاگ اِن کریں، ہر ٹیسٹ کے بعد تازہ ہو جاتا ہے۔",
"Log in to keep this result, your weak topics and streak on your dashboard.":"یہ نتیجہ، اپنے کمزور موضوعات اور سلسلہ ڈیش بورڈ پر رکھنے کے لیے لاگ اِن کریں۔",
"Log in to see and save your result, topic-wise analysis, weak topics and rank.":"اپنا نتیجہ، موضوع وار تجزیہ، کمزور موضوعات اور رینک دیکھنے اور محفوظ کرنے کے لیے لاگ اِن کریں۔",
"Choose your exam and your mastery, countdown and study plan will personalise around it. No mastery is shown until you select one.":"اپنا امتحان چنیں، آپ کی مہارت، الٹی گنتی اور مطالعاتی منصوبہ اسی کے مطابق ہو جائے گا۔ جب تک امتحان نہ چنیں، مہارت نہیں دکھائی جاتی۔",
"Select your exam to set up your study plan, countdown, PYQs and subject mastery, or try a free mock right away.":"اپنا مطالعاتی منصوبہ، الٹی گنتی، پچھلے سال کے سوالات اور مضمون کی مہارت ترتیب دینے کے لیے امتحان منتخب کریں، یا ابھی مفت ماک آزمائیں۔",
"Pick one and your dashboard, plan and countdown follow it. J&K exams are live now, all-India exams are listed below them.":"ایک چنیں، آپ کا ڈیش بورڈ، منصوبہ اور الٹی گنتی اسی کے مطابق ہو جائے گی۔ جموں و کشمیر کے امتحانات ابھی لائیو ہیں، پورے بھارت کے امتحانات ان کے نیچے درج ہیں۔",
"Tap an exam · Home, PYQs, series and your dashboard update instantly.":"امتحان پر دبائیں · ہوم، پچھلے سال کے سوالات، سیریز اور آپ کا ڈیش بورڈ فوراً تازہ ہو جاتا ہے۔",
"Preparing for a different exam?":"کسی اور امتحان کی تیاری کر رہے ہیں؟","Preparing for":"تیاری کر رہے ہیں","Prepare for this exam":"اس امتحان کی تیاری کریں",
"Prepare for this":"اس کی تیاری کریں","Revise for it":"اس کے لیے دہرائی کریں","No exam matches that search.":"اس تلاش سے کوئی امتحان نہیں ملتا۔",
"No series matches that search.":"اس تلاش سے کوئی سیریز نہیں ملتی۔","No tests match these filters.":"ان فلٹرز سے کوئی ٹیسٹ نہیں ملتا۔",
"Try a different exam, type or language, or clear everything.":"کوئی اور امتحان، قسم یا زبان آزمائیں، یا سب صاف کر دیں۔",
"Start a free test in the full player.":"مکمل پلیئر میں مفت ٹیسٹ شروع کریں۔",
"Timer, question palette and mark-for-review, then submit for your result and analysis.":"ٹائمر، سوالات کا پیلیٹ اور نظرثانی کا نشان، پھر نتیجے اور تجزیے کے لیے جمع کریں۔",
"Start instantly, timer, palette, result and analysis.":"فوراً شروع کریں، ٹائمر، پیلیٹ، نتیجہ اور تجزیہ۔",
"64 tests are free, no signup, full player, instant result and analysis.":"64 ٹیسٹ مفت ہیں، سائن اپ کے بغیر، مکمل پلیئر، فوری نتیجہ اور تجزیہ۔",
"Filters":"فلٹرز","Recommended":"تجویز کردہ","Name A-Z":"نام A تا Z",
"3 free tests in every series":"ہر سیریز میں 3 مفت ٹیسٹ","Inside this series":"اس سیریز کے اندر",
"Every test in this series":"اس سیریز کا ہر ٹیسٹ","One series, or every series with PRO?":"ایک سیریز، یا پرو کے ساتھ ہر سیریز؟",
"Or get all 4 series with PRO":"یا پرو کے ساتھ تمام 4 سیریز لیں","Start with the 3 free tests. Buy one series for ₹99, or get all 4 series with the PRO Pass.":"3 مفت ٹیسٹ سے شروع کریں۔ ایک سیریز ₹99 میں خریدیں، یا پرو پاس کے ساتھ تمام 4 سیریز لیں۔",
"Full mocks, sectionals and PYQs, 3 free tests inside every series.":"مکمل ماک، سیکشنل اور پچھلے سال کے سوالات، ہر سیریز میں 3 مفت ٹیسٹ۔",
"Exam pattern, know what you’re buying":"امتحانی پیٹرن، جانیں آپ کیا خرید رہے ہیں","Test format, know what you’re buying":"ٹیسٹ کی شکل، جانیں آپ کیا خرید رہے ہیں",
"Paper format":"پرچے کی شکل","Test format":"ٹیسٹ کی شکل","7-day refund on series & PRO":"سیریز اور پرو پر 7 دن میں رقم واپسی",
"7-day refund · Instant · UPI · coins apply":"7 دن میں رقم واپسی · فوری · UPI · سکے لاگو ہوتے ہیں",
"UPI accepted · 7-day refund · cancel anytime ·":"UPI قبول ہے · 7 دن میں رقم واپسی · کبھی بھی منسوخ کریں ·",
"UPI accepted · 7-day refund · coins apply at checkout":"UPI قبول ہے · 7 دن میں رقم واپسی · چیک آؤٹ پر سکے لاگو ہوتے ہیں",
"Ask us on WhatsApp, replies within 24 hours. UPI accepted, 7-day refund, no card needed to try the free tests first.":"واٹس ایپ پر پوچھیں، 24 گھنٹے میں جواب ملتا ہے۔ UPI قبول ہے، 7 دن میں رقم واپسی، مفت ٹیسٹ آزمانے کے لیے کارڈ کی ضرورت نہیں۔",
"Replies within 24 hrs":"24 گھنٹے میں جواب","Replies within 24 hours, in English or Urdu.":"24 گھنٹے میں جواب، انگریزی یا اردو میں۔",
"Questions before you enrol?":"داخلے سے پہلے سوالات ہیں؟","Questions about privacy or your data? Reach us through the":"رازداری یا اپنے ڈیٹا کے بارے میں سوالات ہیں؟ ہم سے رابطہ کریں",
"How do I get a refund?":"رقم واپسی کیسے ملے گی؟","I forgot my password. What should I do?":"میں پاس ورڈ بھول گیا ہوں۔ کیا کروں؟",
"I found a wrong answer in a test.":"مجھے ٹیسٹ میں غلط جواب ملا۔","Can I change my exam after choosing one?":"کیا امتحان چننے کے بعد بدل سکتا ہوں؟",
"Yes, open your profile and switch exams anytime. Your test history and weak topics stay saved.":"جی ہاں، اپنی پروفائل کھولیں اور کبھی بھی امتحان بدل لیں۔ آپ کی ٹیسٹ تاریخ اور کمزور موضوعات محفوظ رہتے ہیں۔",
"Tap “Forgot password?” on the login sheet and we will email you a reset link. If you signed up with Google or Apple, use “Continue with Google” or “Continue with Apple” instead, there is no JKEXAM password to reset.":"لاگ اِن شیٹ پر ”پاس ورڈ بھول گئے؟“ دبائیں، ہم آپ کو ری سیٹ لنک ای میل کریں گے۔ اگر آپ نے گوگل یا ایپل سے سائن اپ کیا تھا تو ”گوگل سے جاری رکھیں“ یا ”ایپل سے جاری رکھیں“ استعمال کریں، JKEXAM کا کوئی پاس ورڈ ری سیٹ کرنے کو نہیں ہے۔",
"Choose “Wrong answer or content” above and tell us the test and question. We review every report and fix confirmed errors.":"اوپر ”غلط جواب یا مواد“ چنیں اور ہمیں ٹیسٹ اور سوال بتائیں۔ ہم ہر رپورٹ دیکھتے ہیں اور ثابت شدہ غلطیاں ٹھیک کرتے ہیں۔",
"Wrong answer or content":"غلط جواب یا مواد","Payments, access, wrong answers":"ادائیگی، رسائی، غلط جوابات",
"Payments, access, suggestions":"ادائیگی، رسائی، تجاویز","Test access or result":"ٹیسٹ رسائی یا نتیجہ","Login problem":"لاگ اِن مسئلہ",
"Refunds, PRO Pass, changing your exam":"رقم واپسی، پرو پاس، امتحان بدلنا","Something else":"کچھ اور",
"Use the form below for anything account- or payment-related. Include your registered phone number so we can find your account quickly.":"اکاؤنٹ یا ادائیگی سے متعلق کسی بھی بات کے لیے نیچے فارم استعمال کریں۔ اپنا رجسٹرڈ فون نمبر لکھیں تاکہ ہم آپ کا اکاؤنٹ جلد تلاش کر سکیں۔",
"We reply within 24 hours on working days. The form and Instagram work too.":"ہم کام کے دنوں میں 24 گھنٹے کے اندر جواب دیتے ہیں۔ فارم اور انسٹاگرام بھی کام کرتے ہیں۔",
"We reply within one working day. Never share your password or bank PIN with anyone · JKEXAM will never ask for them.":"ہم ایک کام کے دن میں جواب دیتے ہیں۔ اپنا پاس ورڈ یا بینک پن کسی کو نہ دیں · JKEXAM کبھی نہیں مانگے گا۔",
"Thanks, we will reply within one working day.":"شکریہ، ہم ایک کام کے دن میں جواب دیں گے۔",
"Daily J&K GK, important dates and exam reminders at":"روزانہ جموں و کشمیر عمومی معلومات، اہم تاریخیں اور امتحانی یاد دہانیاں",
"Shorts & lessons at @jkexams":"@jkexams پر شارٹس اور اسباق","@jkexam on Instagram":"انسٹاگرام پر @jkexam",
"Company pages and daily updates on social.":"کمپنی صفحات اور سوشل پر روزانہ اپڈیٹس۔",
"Made for J&K aspirants":"جموں و کشمیر کے امیدواروں کے لیے بنایا گیا","Made for Jammu & Kashmir":"جموں و کشمیر کے لیے بنایا گیا",
"Built for J&K aspirants,":"جموں و کشمیر کے امیدواروں کے لیے بنایا گیا،","Who we are, for J&K aspirants":"ہم کون ہیں، جموں و کشمیر کے امیدواروں کے لیے",
"Our mission":"ہمارا مقصد","J&K GK, front and centre":"جموں و کشمیر کی عمومی معلومات، سب سے آگے",
"National platforms treat J&K GK as a footnote. Here it is the centre: J&K history, geography, polity and current affairs, questions in the style JKSSB and JKPSC actually ask, and support that replies within one working day.":"قومی پلیٹ فارم جموں و کشمیر کی عمومی معلومات کو حاشیہ سمجھتے ہیں۔ یہاں یہ مرکز ہے: جموں و کشمیر کی تاریخ، جغرافیہ، سیاست اور حالاتِ حاضرہ، اسی انداز کے سوالات جو JKSSB اور JKPSC واقعی پوچھتے ہیں، اور معاونت جو ایک کام کے دن میں جواب دیتی ہے۔",
"Good preparation for J&K exams should not depend on where you live or what you can pay for coaching. We build one focused library for JKSSB and JKPSC syllabi, J&K GK, Accountancy, Computer Fundamentals and the rest, so an aspirant in any district can practise daily, see exactly which topics are weak, and fix them before exam day.":"جموں و کشمیر کے امتحانات کی اچھی تیاری اس پر منحصر نہیں ہونی چاہیے کہ آپ کہاں رہتے ہیں یا کوچنگ کے لیے کتنا دے سکتے ہیں۔ ہم JKSSB اور JKPSC کے نصاب، جموں و کشمیر عمومی معلومات، اکاؤنٹنسی، کمپیوٹر کی بنیادیات اور باقی مضامین کے لیے ایک مرکوز لائبریری بناتے ہیں، تاکہ کسی بھی ضلع کا امیدوار روز مشق کر سکے، دیکھ سکے کہ کون سے موضوعات کمزور ہیں، اور امتحان سے پہلے انہیں ٹھیک کر لے۔",
"JKEXAM helps students preparing for JKSSB, JKPSC and J&K Police exams practise the way the exam actually feels, full mocks, previous-year papers, topic notes and daily revision, in English & Urdu.":"JKEXAM، JKSSB، JKPSC اور جموں و کشمیر پولیس کے امتحانات کی تیاری کرنے والے طلبہ کو اصل امتحان جیسی مشق کراتا ہے، مکمل ماک، پچھلے سال کے پرچے، موضوع وار نوٹس اور روزانہ دہرائی، انگریزی اور اردو میں۔",
"Mock tests, solved papers, video courses and daily practice for JKSSB, JKPSC and J&K Police. SSC, Banking and Railways are next.":"JKSSB، JKPSC اور جموں و کشمیر پولیس کے لیے ماک ٹیسٹ، حل شدہ پرچے، ویڈیو کورسز اور روزانہ مشق۔ SSC، بینکنگ اور ریلوے اگلے ہیں۔",
"Mock tests, solved papers, video courses and daily practice. SSC, Banking and Railways are next.":"ماک ٹیسٹ، حل شدہ پرچے، ویڈیو کورسز اور روزانہ مشق۔ SSC، بینکنگ اور ریلوے اگلے ہیں۔",
"Structured video courses and one PRO Pass for premium mocks and full analysis across every exam, with free tests first, always.":"منظم ویڈیو کورسز اور پریمیم ماک و مکمل تجزیے کے لیے ایک پرو پاس، ہر امتحان کے لیے، ہمیشہ پہلے مفت ٹیسٹ۔",
"Free mock first, PYQs kept separate from mocks, and one pass for every exam.":"پہلے مفت ماک، پچھلے سال کے سوالات ماک سے الگ، اور ہر امتحان کے لیے ایک پاس۔",
"J&K first, then all-India exams as they open. Start with your exam.":"پہلے جموں و کشمیر، پھر پورے بھارت کے امتحانات جیسے جیسے کھلیں۔ اپنے امتحان سے شروع کریں۔",
"Coming-soon exams collect interest only. They are promoted here once real series exist.":"جلد آنے والے امتحانات صرف دلچسپی جمع کرتے ہیں۔ جب اصل سیریز موجود ہوگی تو یہاں آئیں گے۔",
"Nothing matches that filter today. Tap Notify me and we will WhatsApp you when it opens. Meanwhile, notes, flashcards and free tests are ready.":"آج اس فلٹر سے کچھ نہیں ملتا۔ ”مجھے اطلاع دیں“ دبائیں، جب یہ کھلے گا تو ہم واٹس ایپ کریں گے۔ اس دوران نوٹس، فلیش کارڈز اور مفت ٹیسٹ تیار ہیں۔",
"Nothing here yet":"ابھی یہاں کچھ نہیں","Nothing matches yet":"ابھی کچھ نہیں ملتا","No course here yet":"ابھی یہاں کوئی کورس نہیں",
"No attempts match":"کوئی کوشش نہیں ملتی","No exam matches that yet. Try FAA, JE Civil or Supervisor.":"ابھی کوئی امتحان نہیں ملتا۔ FAA، JE سول یا سپروائزر آزمائیں۔",
"No series yet, we will not pretend otherwise.":"ابھی کوئی سیریز نہیں، ہم جھوٹا دکھاوا نہیں کریں گے۔",
"No updates match. Try a different search or filter.":"کوئی اپڈیٹ نہیں ملتی۔ کوئی اور تلاش یا فلٹر آزمائیں۔",
"No topic matches, try “Dogra”, “journal” or “articles”.":"کوئی موضوع نہیں ملتا، ”ڈوگرا“، ”جرنل“ یا ”آرٹیکلز“ آزمائیں۔",
"Nothing matches that yet. Try an exam name like FAA or JE Civil, or a page like PYQs.":"ابھی کچھ نہیں ملتا۔ FAA یا JE سول جیسا امتحان کا نام، یا پچھلے سال کے سوالات جیسا صفحہ آزمائیں۔",
/* study, reader, flashcards */
"Study & revise":"مطالعہ اور دہرائی","All study material":"تمام مطالعاتی مواد","Notes, cards, practice, one library":"نوٹس، کارڈ، مشق، ایک لائبریری",
"458 study notes":"458 مطالعاتی نوٹس","458 notes":"458 نوٹس","458 notes live":"458 نوٹس لائیو ہیں","458 topic-wise notes":"458 موضوع وار نوٹس",
"96 flashcard decks":"96 فلیش کارڈ ڈیک","96 decks":"96 ڈیک","96 decks to flip":"پلٹنے کے لیے 96 ڈیک",
"96 flashcard decks, ready to flip":"96 فلیش کارڈ ڈیک، پلٹنے کے لیے تیار","flashcard decks for revision":"دہرائی کے لیے فلیش کارڈ ڈیک",
"Tap-to-flip decks that resurface cards you miss.":"پلٹنے والے ڈیک جو چھوٹے ہوئے کارڈ دوبارہ سامنے لاتے ہیں۔",
"Tap-to-flip decks that resurface cards you miss, weak topics fixed first.":"پلٹنے والے ڈیک جو چھوٹے ہوئے کارڈ دوبارہ سامنے لاتے ہیں، کمزور موضوعات پہلے ٹھیک ہوتے ہیں۔",
"Notes and flashcards for every subject in your syllabus.":"آپ کے نصاب کے ہر مضمون کے لیے نوٹس اور فلیش کارڈز۔",
"Topic-wise notes for J&K GK, Accountancy & Computer, read in minutes, bookmark what matters.":"جموں و کشمیر عمومی معلومات، اکاؤنٹنسی اور کمپیوٹر کے موضوع وار نوٹس، منٹوں میں پڑھیں، اہم بات بک مارک کریں۔",
"Topic-wise notes for J&K GK, Accountancy & Computer.":"جموں و کشمیر عمومی معلومات، اکاؤنٹنسی اور کمپیوٹر کے موضوع وار نوٹس۔",
"Topic-wise notes, flashcards and practice for JKSSB, JKPSC and J&K Police, organised by syllabus, so every session moves a topic from “seen” to “scored”.":"JKSSB، JKPSC اور جموں و کشمیر پولیس کے لیے موضوع وار نوٹس، فلیش کارڈز اور مشق، نصاب کے مطابق منظم، تاکہ ہر نشست موضوع کو ”دیکھا ہوا“ سے ”نمبر حاصل“ تک لے جائے۔",
"English & Urdu, organised by syllabus, bookmark what matters after login.":"انگریزی اور اردو، نصاب کے مطابق منظم، لاگ اِن کے بعد اہم بات بک مارک کریں۔",
"Study notes that read like":"مطالعاتی نوٹس جو ایسے پڑھے جائیں جیسے","written topic by topic for the J&K syllabus, readable in minutes and easy to bookmark for revision.":"جموں و کشمیر کے نصاب کے لیے موضوع بہ موضوع لکھے گئے، منٹوں میں پڑھے جا سکتے ہیں اور دہرائی کے لیے آسانی سے بک مارک ہوتے ہیں۔",
"Tap a note to open the reader":"قاری کھولنے کے لیے نوٹ پر دبائیں","Read free":"مفت پڑھیں","Read notes":"نوٹس پڑھیں",
"Read the topic note":"موضوع کا نوٹ پڑھیں","Notes ›":"نوٹس ›","Notes in this topic":"اس موضوع کے نوٹس",
"Flashcards for this topic":"اس موضوع کے فلیش کارڈز","More in flashcards":"فلیش کارڈز میں مزید",
"Open full flashcard deck":"پورا فلیش کارڈ ڈیک کھولیں","Study deck":"ڈیک کا مطالعہ کریں","Full queue":"مکمل قطار",
"Due cards join your queue automatically":"واجب کارڈ خود آپ کی قطار میں شامل ہو جاتے ہیں",
"Missed cards are already queued":"چھوٹے ہوئے کارڈ پہلے سے قطار میں ہیں",
"Bookmarked questions and missed flashcards from this subject resurface until they stick.":"اس مضمون کے بک مارک شدہ سوالات اور چھوٹے ہوئے فلیش کارڈز تب تک سامنے آتے رہتے ہیں جب تک یاد نہ ہو جائیں۔",
"Bookmarked questions and missed flashcards from this subject will resurface until they stick.":"اس مضمون کے بک مارک شدہ سوالات اور چھوٹے ہوئے فلیش کارڈز تب تک سامنے آتے رہیں گے جب تک یاد نہ ہو جائیں۔",
"Bookmarked questions and weak topics wait with tomorrow’s due cards, one queue, no hunting.":"بک مارک شدہ سوالات اور کمزور موضوعات کل کے واجب کارڈز کے ساتھ منتظر ہیں، ایک قطار، تلاش کی زحمت نہیں۔",
"Bookmarked questions and weak topics will wait with tomorrow’s due cards, one queue, no hunting.":"بک مارک شدہ سوالات اور کمزور موضوعات کل کے واجب کارڈز کے ساتھ منتظر رہیں گے، ایک قطار، تلاش کی زحمت نہیں۔",
"Due flashcards, bookmarked questions and weak topics collect here automatically, ten focused minutes beats an hour of rereading.":"واجب فلیش کارڈز، بک مارک شدہ سوالات اور کمزور موضوعات یہاں خود جمع ہو جاتے ہیں، توجہ کے دس منٹ ایک گھنٹے کے دوبارہ پڑھنے سے بہتر ہیں۔",
"Due flashcards, bookmarked questions and weak topics collect in one queue once you log in, the schedule does the remembering.":"لاگ اِن کرتے ہی واجب فلیش کارڈز، بک مارک شدہ سوالات اور کمزور موضوعات ایک قطار میں جمع ہو جاتے ہیں، یاد رکھنے کا کام شیڈول کرتا ہے۔",
"Saved notes and questions join your Revise queue automatically.":"محفوظ نوٹس اور سوالات خود آپ کی دہرائی قطار میں شامل ہو جاتے ہیں۔",
"Saved from result reviews, with explanations":"نتیجے کے جائزے سے محفوظ، وضاحت کے ساتھ",
"Mark as read to lift mastery":"مہارت بڑھانے کے لیے پڑھا ہوا نشان لگائیں","Counts toward mastery.":"مہارت میں شمار ہوتا ہے۔",
"Mastery · updates after tests":"مہارت · ٹیسٹ کے بعد تازہ ہوتی ہے","Log in to track":"دیکھنے کے لیے لاگ اِن کریں",
"Question · tap to flip":"سوال · پلٹنے کے لیے دبائیں","TAP TO REVEAL":"دکھانے کے لیے دبائیں","flip ·":"پلٹیں ·",
"Read the question, say the answer out loud, then tap to check, retrieval is what makes it stick.":"سوال پڑھیں، جواب بلند آواز سے کہیں، پھر جانچنے کے لیے دبائیں، یاد سے نکالنا ہی اسے ذہن میں بٹھاتا ہے۔",
"Check yourself, then read the explanation before moving on.":"خود کو جانچیں، پھر آگے بڑھنے سے پہلے وضاحت پڑھیں۔",
"Before you read":"پڑھنے سے پہلے","Before you practise":"مشق سے پہلے","Pair it with practice":"اسے مشق کے ساتھ جوڑیں",
"Practise the same day":"اسی دن مشق کریں","One worked example before timed practice":"وقت بند مشق سے پہلے ایک حل شدہ مثال",
"Examiner’s favourite trap":"ممتحن کا پسندیدہ جال","Definitions first · JKSSB quotes them directly":"پہلے تعریفیں · JKSSB انہیں براہِ راست نقل کرتا ہے",
"Learn the rule, then its named exception":"اصول سیکھیں، پھر اس کا نامزد استثنا",
"Say the rule and its named exception out loud once. If you cannot, reread this section, practice on a shaky rule only rehearses the mistake.":"اصول اور اس کا نامزد استثنا ایک بار بلند آواز سے کہیں۔ اگر نہ کہہ سکیں تو یہ حصہ دوبارہ پڑھیں، کمزور اصول پر مشق صرف غلطی کی مشق ہے۔",
"Start with the definitions examiners quote verbatim, then the two or three rules that generate most questions. Work one example slowly, naming every step; speed comes from the second and third, not the first.":"ان تعریفوں سے شروع کریں جنہیں ممتحن حرف بہ حرف نقل کرتے ہیں، پھر وہ دو تین اصول جن سے زیادہ تر سوالات بنتے ہیں۔ ایک مثال آہستہ حل کریں، ہر قدم کا نام لیں؛ رفتار دوسری اور تیسری سے آتی ہے، پہلی سے نہیں۔",
"Direct definition questions first, then application, then one exception-based statement question. The practice set mirrors that order.":"پہلے براہِ راست تعریف کے سوالات، پھر اطلاق، پھر استثنا پر مبنی ایک بیانیہ سوال۔ مشقی سیٹ اسی ترتیب کی عکاسی کرتا ہے۔",
"Watch for the classic traps in this topic: swapped terms, near-identical options, and questions that test the exception rather than the rule. The practice set below is built around exactly those traps.":"اس موضوع کے کلاسیکی جالوں سے بچیں: بدلی ہوئی اصطلاحات، تقریباً ایک جیسے اختیارات، اور وہ سوالات جو اصول کے بجائے استثنا کو جانچتے ہیں۔ نیچے مشقی سیٹ انہی جالوں کے گرد بنایا گیا ہے۔",
"Topic-wise questions with explanations after every answer.":"موضوع وار سوالات، ہر جواب کے بعد وضاحت کے ساتھ۔",
"A short practice set on the foundation lesson, explanations after every answer.":"بنیادی سبق پر مختصر مشقی سیٹ، ہر جواب کے بعد وضاحت۔",
"This reader lays it out the way toppers revise: concept first, key points second, facts box last, then practice while it is fresh.":"یہ قاری اسے اسی طرح پیش کرتا ہے جیسے ٹاپر دہرائی کرتے ہیں: پہلے تصور، دوسرے اہم نکات، آخر میں حقائق کا خانہ، پھر تازہ ہوتے ہوئے مشق۔",
"Key points, one-glance revision":"اہم نکات، ایک نظر میں دہرائی","The timeline examiners repeat":"وہ زمانی ترتیب جو ممتحن دہراتے ہیں",
"Learn the sequence once, in order, and at least three recurring questions become free marks. The trick is never to memorise a date alone: anchor every date to a person, and the distractors, which are always other real dates from the same story, collapse.":"ترتیب ایک بار، درست ترتیب میں سیکھ لیں، اور کم از کم تین بار بار آنے والے سوالات مفت نمبر بن جائیں گے۔ ترکیب یہ ہے کہ تاریخ اکیلی کبھی یاد نہ کریں: ہر تاریخ کو کسی شخص سے جوڑیں، اور غلط اختیارات، جو ہمیشہ اسی کہانی کی دوسری اصل تاریخیں ہوتے ہیں، خود گر جائیں گے۔",
"1846 and 1947 are swapped in options more than any other pair. Remember:":"1846 اور 1947 اختیارات میں کسی بھی دوسرے جوڑے سے زیادہ بدلے جاتے ہیں۔ یاد رکھیں:",
"Amritsar creates the state, Accession joins India":"امرتسر ریاست بناتا ہے، الحاق بھارت سے جوڑتا ہے",
", a century apart, in that order.":"، ایک صدی کے فرق سے، اسی ترتیب میں۔",
"Between the bookends, Ranbir Singh and Pratap Singh expanded administration and codified law, useful for statement-based questions, but the four dates above carry the marks.":"ان دونوں سروں کے درمیان، رنبیر سنگھ اور پرتاپ سنگھ نے انتظامیہ کو پھیلایا اور قانون کو مرتب کیا، یہ بیانیہ سوالات کے لیے مفید ہے، مگر نمبر اوپر والی چار تاریخوں پر ہیں۔",
"Hari Singh signed the Instrument of Accession, acceding J&K to India, the single most repeated date from this topic.":"ہری سنگھ نے دستاویزِ الحاق پر دستخط کیے، جموں و کشمیر کا بھارت سے الحاق ہوا، اس موضوع کی سب سے زیادہ دہرائی جانے والی تاریخ۔",
"Study again":"دوبارہ مطالعہ کریں","Study home":"مطالعہ ہوم","Study activity":"مطالعاتی سرگرمی","STUDIED THIS WEEK*":"اس ہفتے مطالعہ کیا*",
"Goal: study 5 days this week":"ہدف: اس ہفتے 5 دن مطالعہ کریں","10 focused minutes today keeps it alive, 3 of 5 days this week.":"آج توجہ کے 10 منٹ اسے جاری رکھتے ہیں، اس ہفتے 5 میں سے 3 دن۔",
"Next milestone: 7-day streak, tomorrow":"اگلا سنگِ میل: 7 دن کا سلسلہ، کل","Keep it alive, daily quiz":"اسے جاری رکھیں، روزانہ کوئز",
"before you forget":"اس سے پہلے کہ آپ بھول جائیں",", tap to revise:":"، دہرائی کے لیے دبائیں:",
"Log in to build your":"اپنا بنانے کے لیے لاگ اِن کریں","Log in to build your revise queue":"اپنی دہرائی قطار بنانے کے لیے لاگ اِن کریں",
"Log in to download":"ڈاؤن لوڈ کے لیے لاگ اِن کریں","Log in to take notes":"نوٹس لینے کے لیے لاگ اِن کریں",
"Log in to watch":"دیکھنے کے لیے لاگ اِن کریں","Log in to see result":"نتیجہ دیکھنے کے لیے لاگ اِن کریں",
"Log in to see your analysis":"اپنا تجزیہ دیکھنے کے لیے لاگ اِن کریں","log in to save answers":"جوابات محفوظ کرنے کے لیے لاگ اِن کریں",
"Log in to save progress":"پیش رفت محفوظ کرنے کے لیے لاگ اِن کریں",
"Log in and daily revision keeps your streak, weak topics and due cards in one queue.":"لاگ اِن کریں اور روزانہ دہرائی آپ کے سلسلے، کمزور موضوعات اور واجب کارڈز کو ایک قطار میں رکھتی ہے۔",
"Scores, weak topics and streaks are saved to your dashboard once you log in, free tests stay free either way.":"لاگ اِن کرتے ہی اسکور، کمزور موضوعات اور سلسلے آپ کے ڈیش بورڈ پر محفوظ ہو جاتے ہیں، مفت ٹیسٹ ہر حال میں مفت رہتے ہیں۔",
"Your attempts, streak and bookmarks, all in one place.":"آپ کی کوششیں، سلسلہ اور بک مارکس، سب ایک جگہ۔",
"Your plan, countdown, weak topics and updates, personalised to your exam.":"آپ کا منصوبہ، الٹی گنتی، کمزور موضوعات اور اپڈیٹس، آپ کے امتحان کے مطابق۔",
"Your countdown starts once you choose an exam.":"امتحان چنتے ہی آپ کی الٹی گنتی شروع ہو جاتی ہے۔",
"Exam countdown":"امتحان کی الٹی گنتی","Set an exam to start the countdown":"الٹی گنتی شروع کرنے کے لیے امتحان مقرر کریں",
"Select your exam first":"پہلے اپنا امتحان منتخب کریں","Select your exam first, mastery is tracked per exam, so nothing is shown until you choose one.":"پہلے اپنا امتحان منتخب کریں، مہارت ہر امتحان کے لحاظ سے دیکھی جاتی ہے، اس لیے جب تک نہ چنیں کچھ نہیں دکھایا جاتا۔",
"Choose a subject…":"مضمون چنیں…","Choose your exam…":"اپنا امتحان چنیں…","Please choose a subject.":"براہ کرم مضمون چنیں۔",
"Subject list follows the syllabus explorer on":"مضامین کی فہرست نصاب ایکسپلورر کے مطابق ہے",
"Pick your exam. Its subjects and topics load here, topic by topic, like PYQs and test series follow your exam.":"اپنا امتحان چنیں۔ اس کے مضامین اور موضوعات یہاں لوڈ ہوتے ہیں، موضوع بہ موضوع، جیسے پچھلے سال کے سوالات اور ٹیسٹ سیریز آپ کے امتحان کے مطابق ہوتے ہیں۔",
"Where the marks usually sit, plan hours in this order. Tap a subject to study it.":"نمبر عام طور پر کہاں ہوتے ہیں، اسی ترتیب سے گھنٹے منصوبہ بند کریں۔ مطالعے کے لیے مضمون پر دبائیں۔",
"From your attempts, tap a subject to study it. 458 notes · 96 decks in the library.":"آپ کی کوششوں سے، مطالعے کے لیے مضمون پر دبائیں۔ لائبریری میں 458 نوٹس · 96 ڈیک۔",
"Decks shown are this subject’s share of the 96-deck library.":"دکھائے گئے ڈیک 96 ڈیک لائبریری میں اس مضمون کا حصہ ہیں۔",
"Full library is 458 notes & 96 decks · log in to track mastery":"مکمل لائبریری 458 نوٹس اور 96 ڈیک ہے · مہارت دیکھنے کے لیے لاگ اِن کریں",
"Full library is 458 notes & 96 decks · mastery updates after every test":"مکمل لائبریری 458 نوٹس اور 96 ڈیک ہے · ہر ٹیسٹ کے بعد مہارت تازہ ہوتی ہے",
"Same subject, next marks":"وہی مضمون، اگلے نمبر","Start with the topic JKSSB repeats most":"اس موضوع سے شروع کریں جسے JKSSB سب سے زیادہ دہراتا ہے",
"Start with your exam":"اپنے امتحان سے شروع کریں","Lowest mastery first":"سب سے کم مہارت پہلے",
"From your recent attempts. Lowest mastery first.":"آپ کی حالیہ کوششوں سے۔ سب سے کم مہارت پہلے۔",
"Weak areas, fix these first":"کمزور حصے، پہلے انہیں ٹھیک کریں","Weakest subject":"سب سے کمزور مضمون",
"Your lowest-mastery topics become a revision queue and a 10-question drill.":"آپ کے سب سے کم مہارت والے موضوعات دہرائی قطار اور 10 سوالات کی مشق بن جاتے ہیں۔",
"Weak topics appear here once you select an exam and attempt tests.":"امتحان منتخب کر کے ٹیسٹ دینے کے بعد کمزور موضوعات یہاں آتے ہیں۔",
"Four small blocks. Tick them off as you go.":"چار چھوٹے حصے۔ جیسے جیسے مکمل کریں نشان لگاتے جائیں۔",
/* courses + player */
"Courses & PRO Pass":"کورسز اور پرو پاس","Courses that teach,":"کورسز جو سکھاتے ہیں،","then make you practise":"پھر آپ سے مشق کراتے ہیں",
"Learn it, then practise it":"سیکھیں، پھر مشق کریں","Grow with the course":"کورس کے ساتھ آگے بڑھیں",
"Video lessons in English & Urdu, learn the syllabus, then practise it with mocks and PYQs.":"انگریزی اور اردو میں ویڈیو اسباق، نصاب سیکھیں، پھر ماک اور پچھلے سال کے سوالات سے مشق کریں۔",
"English & Urdu · watch on mobile and web":"انگریزی اور اردو · موبائل اور ویب پر دیکھیں","Watch on mobile and web":"موبائل اور ویب پر دیکھیں",
"lesson language":"سبق کی زبان","total watch time":"کل دیکھنے کا وقت","video lesson live":"ویڈیو سبق لائیو ہے",
"1 video lesson":"1 ویڈیو سبق","1 lesson · 10 min":"1 سبق · 10 منٹ","1 lesson · 10 minutes":"1 سبق · 10 منٹ",
"1 video lesson · 10 minutes":"1 ویڈیو سبق · 10 منٹ","10 min · 4 chapters":"10 منٹ · 4 ابواب","10 minutes, live now":"10 منٹ، ابھی لائیو",
"Lesson 1 of 1 live":"1 میں سے سبق 1 لائیو ہے","● Lesson 1 · Live":"● سبق 1 · لائیو","This lesson is locked":"یہ سبق مقفل ہے",
"The live foundation lesson":"لائیو بنیادی سبق","Foundation lesson notes":"بنیادی سبق کے نوٹس",
"Notes open with the lesson":"نوٹس سبق کے ساتھ کھلتے ہیں","Lesson resources":"سبق کے وسائل",
"Your notes for this lesson":"اس سبق کے لیے آپ کے نوٹس","Save notes":"نوٹس محفوظ کریں",
"Jot the points you want to revise. Add a timestamp to jump back to that moment later.":"جن نکات کی دہرائی چاہتے ہیں وہ لکھیں۔ بعد میں اس لمحے پر واپس جانے کے لیے وقت کا نشان لگائیں۔",
"Log in to write timestamped notes beside the video and pick them up on any device.":"ویڈیو کے ساتھ وقت کے نشان والے نوٹس لکھنے اور کسی بھی ڈیوائس پر انہیں پانے کے لیے لاگ اِن کریں۔",
"Log in and enrol to watch the 10-minute foundation lesson, save your progress and keep notes beside the video.":"10 منٹ کا بنیادی سبق دیکھنے، اپنی پیش رفت محفوظ کرنے اور ویڈیو کے ساتھ نوٹس رکھنے کے لیے لاگ اِن کر کے داخلہ لیں۔",
"Everything that pairs with this lesson, in one place.":"جو کچھ اس سبق کے ساتھ جڑا ہے، سب ایک جگہ۔",
"Matching notes, flashcards and tests sit one tap below, so the lesson turns into marks.":"متعلقہ نوٹس، فلیش کارڈز اور ٹیسٹ ایک دباؤ نیچے ہیں، تاکہ سبق نمبروں میں بدل جائے۔",
"The lesson sits in the full JKEXAM library, one tap away.":"سبق مکمل JKEXAM لائبریری میں ہے، ایک دباؤ کی دوری پر۔",
"New lessons added to this course as they are recorded":"نئے اسباق ریکارڈ ہوتے ہی اس کورس میں شامل ہو جاتے ہیں",
"New lessons join this course as they are recorded, the count above only changes when they are real.":"نئے اسباق ریکارڈ ہوتے ہی اس کورس میں شامل ہو جاتے ہیں، اوپر کی تعداد تبھی بدلتی ہے جب وہ اصل ہوں۔",
"One focused foundation lesson today, new lessons join this course as they are recorded.":"آج ایک مرکوز بنیادی سبق، نئے اسباق ریکارڈ ہوتے ہی اس کورس میں شامل ہو جاتے ہیں۔",
"Exactly what exists today, nothing padded, nothing promised twice.":"بالکل وہی جو آج موجود ہے، نہ بڑھا چڑھا کر، نہ دوہرا وعدہ۔",
"Four outcomes from one focused foundation, no padded syllabus.":"ایک مرکوز بنیاد سے چار نتائج، کوئی بڑھایا ہوا نصاب نہیں۔",
"What you will learn":"آپ کیا سیکھیں گے","Mark lesson complete":"سبق مکمل نشان لگائیں","Lesson complete":"سبق مکمل","Lesson completed":"سبق مکمل ہو گیا",
"Watch again":"دوبارہ دیکھیں","Up next":"اگلا","While you wait":"جب آپ انتظار کر رہے ہیں",
"A focused foundation for the Finance Accounts Assistant exam: what the paper actually asks, how to sequence the subjects, and how to turn mocks, notes and flashcards into marks. One lesson is live today; more are added here as they are recorded.":"فنانس اکاؤنٹس اسسٹنٹ امتحان کے لیے مرکوز بنیاد: پرچہ اصل میں کیا پوچھتا ہے، مضامین کی ترتیب کیسے رکھیں، اور ماک، نوٹس و فلیش کارڈز کو نمبروں میں کیسے بدلیں۔ آج ایک سبق لائیو ہے؛ مزید ریکارڈ ہوتے ہی یہاں شامل ہو جائیں گے۔",
"What the FAA paper actually asks, how to sequence Accountancy, GK, English and Computer basics, and how to turn mocks, PYQs, notes and flashcards into marks.":"FAA پرچہ اصل میں کیا پوچھتا ہے، اکاؤنٹنسی، عمومی معلومات، انگریزی اور کمپیوٹر کی بنیادیات کی ترتیب کیسے رکھیں، اور ماک، پچھلے سال کے سوالات، نوٹس و فلیش کارڈز کو نمبروں میں کیسے بدلیں۔",
"Welcome. First, read the FAA paper the way the paper-setter wrote it.":"خوش آمدید۔ پہلے FAA پرچے کو اسی طرح پڑھیں جیسے پرچہ بنانے والے نے لکھا تھا۔",
"Welcome, what the FAA paper asks":"خوش آمدید، FAA پرچہ کیا پوچھتا ہے",
"Read the FAA syllabus and exam pattern the way the paper-setter does":"FAA نصاب اور امتحانی پیٹرن کو پرچہ بنانے والے کی نظر سے پڑھیں",
"Read the paper the way the paper-setter wrote it.":"پرچے کو اسی طرح پڑھیں جیسے پرچہ بنانے والے نے لکھا تھا۔",
"Sequence the subjects":"مضامین کی ترتیب رکھیں","Plan subject-wise preparation · Accountancy, GK, English and Computer basics":"مضمون وار تیاری کا منصوبہ بنائیں · اکاؤنٹنسی، عمومی معلومات، انگریزی اور کمپیوٹر کی بنیادیات",
"Turn mocks and PYQs into marks":"ماک اور پچھلے سال کے سوالات کو نمبروں میں بدلیں",
"Build a revision routine":"دہرائی کا معمول بنائیں","Build a revision routine with notes and flashcards that survives a busy week":"نوٹس اور فلیش کارڈز کے ساتھ دہرائی کا ایسا معمول بنائیں جو مصروف ہفتے میں بھی چلے",
"Close with a revision routine, notes and flashcards, a little every day.":"آخر میں دہرائی کا معمول، نوٹس اور فلیش کارڈز، روز تھوڑا تھوڑا۔",
"Approach full mocks and PYQs so every attempt raises the next score":"مکمل ماک اور پچھلے سال کے سوالات اس طرح دیں کہ ہر کوشش اگلا اسکور بڑھائے",
"Every mock and PYQ should raise the next score. Review mistakes the same day.":"ہر ماک اور پچھلے سال کا پرچہ اگلا اسکور بڑھائے۔ غلطیوں کا اسی دن جائزہ لیں۔",
"Notes and flashcards, a little every day, beat marathon sessions.":"نوٹس اور فلیش کارڈز، روز تھوڑا تھوڑا، لمبی نشستوں سے بہتر ہیں۔",
"Read it, flip it, then prove it under time.":"پڑھیں، پلٹیں، پھر وقت کے اندر ثابت کریں۔",
"Watch, then lock it in: read the matching notes, flip the flashcards until they stick, and prove it in a mock.":"دیکھیں، پھر پکا کریں: متعلقہ نوٹس پڑھیں، فلیش کارڈز تب تک پلٹیں جب تک یاد نہ ہو جائیں، اور ماک میں ثابت کریں۔",
"Added here as they are recorded":"ریکارڈ ہوتے ہی یہاں شامل ہو جاتے ہیں","Tap Notify me and we will WhatsApp you when each course opens.":"”مجھے اطلاع دیں“ دبائیں، ہر کورس کھلتے ہی ہم واٹس ایپ کریں گے۔",
"We will WhatsApp you when the next lesson lands":"اگلا سبق آتے ہی ہم واٹس ایپ کریں گے",
"64 free tests, no signup needed, enrol only when the course earns it.":"64 مفت ٹیسٹ، سائن اپ کی ضرورت نہیں، داخلہ تبھی لیں جب کورس اس کے قابل ہو۔",
"Enrol now: ₹400":"ابھی داخلہ لیں: ₹400","₹400 · one course":"₹400 · ایک کورس",
/* updates */
"Exam dates, admit cards and results in one place.":"امتحان کی تاریخیں، ایڈمٹ کارڈ اور نتائج ایک جگہ۔",
"Notifications, exam dates, admit cards and results for JKSSB, JKPSC and J&K Police, tracked in one place so you never miss a deadline.":"JKSSB، JKPSC اور جموں و کشمیر پولیس کی اطلاعات، امتحان کی تاریخیں، ایڈمٹ کارڈ اور نتائج، ایک جگہ تاکہ کوئی آخری تاریخ نہ چھوٹے۔",
"Notifications, last dates, admit cards and results for JKSSB, JKPSC and J&K Police, in one place.":"JKSSB، JKPSC اور جموں و کشمیر پولیس کی اطلاعات، آخری تاریخیں، ایڈمٹ کارڈ اور نتائج، ایک جگہ۔",
"Exam updates · Official notices":"امتحانی اپڈیٹس · سرکاری اطلاعات","Official notice":"سرکاری اطلاع",
"Admit cards":"ایڈمٹ کارڈ","Exam dates":"امتحان کی تاریخیں","Exam dates & updates":"امتحان کی تاریخیں اور اپڈیٹس",
"All exam updates":"تمام امتحانی اپڈیٹس","See updates":"اپڈیٹس دیکھیں","Get exam alerts on WhatsApp":"واٹس ایپ پر امتحانی اطلاعات حاصل کریں",
"One WhatsApp per official notice, only the alerts you pick.":"ہر سرکاری اطلاع پر ایک واٹس ایپ، صرف وہ اطلاعات جو آپ چنیں۔",
"Based on the official notice. Keep the plan steady.":"سرکاری اطلاع کی بنیاد پر۔ منصوبہ ثابت قدم رکھیں۔",
"Switch your exam and updates, tests and PYQs re-filter around it.":"اپنا امتحان بدلیں، اپڈیٹس، ٹیسٹ اور پچھلے سال کے سوالات اسی کے مطابق دوبارہ چھانٹے جائیں گے۔",
"Last date to apply · Advt. 04 of 2026":"درخواست کی آخری تاریخ · اشتہار 04 برائے 2026",
"Prepare for this":"اس کی تیاری کریں","Revise for it":"اس کے لیے دہرائی کریں",
". Always confirm notifications, dates and eligibility on the official board websites.":"۔ اطلاعات، تاریخیں اور اہلیت ہمیشہ بورڈ کی سرکاری ویب سائٹوں پر تصدیق کریں۔",
". Always confirm the official notification for your post.":"۔ اپنی اسامی کی سرکاری اطلاع ہمیشہ تصدیق کریں۔",
/* dashboard / my tests / result */
"Open my dashboard":"میرا ڈیش بورڈ کھولیں","All my tests":"میرے تمام ٹیسٹ","Attempt history":"کوششوں کی تاریخ",
"Last five attempts, trending up.":"آخری پانچ کوششیں، بہتری کی طرف۔","Keep this pace and the next mock should cross 75%.":"یہی رفتار رکھیں، اگلا ماک 75 فیصد سے آگے جانا چاہیے۔",
"Computer is your weakest subject at 28%, and it carries weight in every FAA paper. One focused sectional moves it fastest, solutions included.":"کمپیوٹر 28 فیصد کے ساتھ آپ کا سب سے کمزور مضمون ہے، اور ہر FAA پرچے میں اس کا وزن ہے۔ ایک مرکوز سیکشنل اسے سب سے تیزی سے آگے بڑھائے گا، حل شامل ہے۔",
"Your two lowest topics in this attempt, one focused sectional each moves the score fastest.":"اس کوشش میں آپ کے دو سب سے کمزور موضوعات، ہر ایک کے لیے ایک مرکوز سیکشنل اسکور سب سے تیزی سے بڑھائے گا۔",
"Good start. Your weak topics are very fixable.":"اچھی شروعات۔ آپ کے کمزور موضوعات بالکل ٹھیک ہو سکتے ہیں۔",
"Good start. Your weak topics below are very fixable.":"اچھی شروعات۔ نیچے آپ کے کمزور موضوعات بالکل ٹھیک ہو سکتے ہیں۔",
"Strong start, you’re ahead of most first-timers.":"مضبوط شروعات، آپ زیادہ تر پہلی بار دینے والوں سے آگے ہیں۔",
"Every topper started somewhere. Your personalised plan is ready.":"ہر ٹاپر نے کہیں سے شروع کیا تھا۔ آپ کا ذاتی منصوبہ تیار ہے۔",
"Full analysis & weak-topic plan":"مکمل تجزیہ اور کمزور موضوعات کا منصوبہ","Full analysis, weak topics & ranks":"مکمل تجزیہ، کمزور موضوعات اور رینک",
"Full test analysis & weak topics":"مکمل ٹیسٹ تجزیہ اور کمزور موضوعات","Rank shown after you submit":"جمع کرنے کے بعد رینک دکھایا جاتا ہے",
"Rank and percentile appear once results for this test are declared.":"اس ٹیسٹ کے نتائج کا اعلان ہوتے ہی رینک اور پرسنٹائل آ جاتے ہیں۔",
"Your rank among aspirants":"امیدواروں میں آپ کا رینک","Your rank among everyone who attempted this test.":"اس ٹیسٹ دینے والے سب لوگوں میں آپ کا رینک۔",
"State & district ranks":"ریاستی اور ضلعی رینک","All-India, state & district ranks":"پورے بھارت، ریاستی اور ضلعی رینک","state rank":"ریاستی رینک",
"percentile":"پرسنٹائل","attempted":"کوشش کی گئی","skipped":"چھوڑ دیا گیا","Skipped":"چھوڑ دیا گیا",
"Total · 120 min · −0.25 per wrong":"کل · 120 منٹ · ہر غلط پر −0.25","−0.25 / wrong ·":"ہر غلط پر −0.25 ·","−0.25 / wrong":"ہر غلط پر −0.25","−0.5 / wrong":"ہر غلط پر −0.5",
"120 questions, negative marking applied.":"120 سوالات، منفی نمبر لاگو ہے۔","Current question":"موجودہ سوال",
"Question 1 of 5":"سوال 1 از 5","Question 74 of 120":"سوال 74 از 120",
"5 J&K GK questions · no signup needed ·":"جموں و کشمیر عمومی معلومات کے 5 سوالات · سائن اپ کی ضرورت نہیں ·",
"You paused mid-paper. Pick up exactly where you left off, timer, marked questions and answers are saved.":"آپ پرچے کے درمیان رکے تھے۔ وہیں سے جاری رکھیں جہاں چھوڑا تھا، ٹائمر، نشان زدہ سوالات اور جوابات محفوظ ہیں۔",
"Answer, see the explanation instantly, then check your score and the day leaderboard.":"جواب دیں، فوراً وضاحت دیکھیں، پھر اپنا اسکور اور دن کی درجہ بندی دیکھیں۔",
"Ranks update as today’s quiz attempts come in.":"آج کے کوئز کی کوششیں آتے ہی رینک تازہ ہو جاتے ہیں۔",
"Next set tomorrow · 7 AM · weak topics first":"اگلا سیٹ کل · صبح 7 بجے · پہلے کمزور موضوعات",
"Every morning 7:00 AM · 10 Q · free":"ہر صبح 7:00 بجے · 10 سوالات · مفت",
"Streak kept · explanations saved to Revise":"سلسلہ برقرار رہا · وضاحتیں دہرائی میں محفوظ ہو گئیں",
"Plan complete, streak secured":"منصوبہ مکمل، سلسلہ محفوظ ہو گیا","Done, plan progress updated":"ہو گیا، منصوبے کی پیش رفت تازہ ہو گئی",
"yesterday":"کل","Just now":"ابھی ابھی",
/* profile, login, coins, referral */
"Log in to JKEXAM":"JKEXAM میں لاگ اِن کریں","Google, Apple or email sign-in.":"گوگل، ایپل یا ای میل سے سائن اِن۔",
"Continue with Google or Apple, or log in with your email and password.":"گوگل یا ایپل سے جاری رکھیں، یا اپنے ای میل اور پاس ورڈ سے لاگ اِن کریں۔",
"Log in with Google, Apple or email to see your profile, tests, streaks and ranks.":"اپنی پروفائل، ٹیسٹ، سلسلے اور رینک دیکھنے کے لیے گوگل، ایپل یا ای میل سے لاگ اِن کریں۔",
"Log in with your own email and password, or your Google or Apple account; keep your password private.":"اپنے ای میل اور پاس ورڈ، یا گوگل یا ایپل اکاؤنٹ سے لاگ اِن کریں؛ اپنا پاس ورڈ خفیہ رکھیں۔",
"Create an account with Google, Apple, or email. Referral code? Add it as the last field below before you continue, you both earn coins.":"گوگل، ایپل یا ای میل سے اکاؤنٹ بنائیں۔ حوالہ کوڈ ہے؟ جاری رکھنے سے پہلے نیچے آخری خانے میں لکھیں، آپ دونوں سکے کمائیں گے۔",
"Add it before creating your account ·":"اکاؤنٹ بنانے سے پہلے اسے لکھیں ·","you and your friend each earn 50 coins":"آپ اور آپ کے دوست دونوں 50 سکے کمائیں گے",
"Invite friends: when they sign up with your code,":"دوستوں کو بلائیں: جب وہ آپ کے کوڈ سے سائن اپ کریں،",
"Notes, tests & explanations":"نوٹس، ٹیسٹ اور وضاحتیں","Alert settings":"اطلاعات کی ترتیبات",
"Found after you log in":"لاگ اِن کے بعد ملے گا","Anything unclear? Message us via the":"کچھ واضح نہیں؟ ہمیں پیغام بھیجیں",
". DMs are open for quick questions.":"۔ فوری سوالات کے لیے ڈی ایم کھلے ہیں۔","or Instagram":"یا انسٹاگرام","or on Instagram":"یا انسٹاگرام پر",
"Go to the":"جائیں","Contact page":"رابطہ صفحہ","Ask about tests, plans or your exam":"ٹیسٹ، پلان یا اپنے امتحان کے بارے میں پوچھیں",
"Hi, how can we help? Ask about a test, a plan, or your exam date.":"سلام، ہم کیسے مدد کر سکتے ہیں؟ ٹیسٹ، پلان یا اپنے امتحان کی تاریخ کے بارے میں پوچھیں۔",
"Thanks, we have your question.":"شکریہ، آپ کا سوال مل گیا ہے۔",
"Help chat is coming soon. Message us from the Contact page and we will reply within 24 hours.":"مدد چیٹ جلد آ رہی ہے۔ رابطہ صفحے سے ہمیں پیغام بھیجیں، ہم 24 گھنٹے میں جواب دیں گے۔",
/* pass / pricing */
"PRO Pass, one pass. Every exam.":"پرو پاس، ایک پاس۔ ہر امتحان۔","Every premium mock & series":"ہر پریمیم ماک اور سیریز",
"Every premium series, every exam":"ہر پریمیم سیریز، ہر امتحان","64 free tests, daily quiz, notes & flashcards included. PRO opens every premium series and full analysis.":"64 مفت ٹیسٹ، روزانہ کوئز، نوٹس اور فلیش کارڈز شامل ہیں۔ پرو ہر پریمیم سیریز اور مکمل تجزیہ کھولتا ہے۔",
"Not subscribed, from ₹50/month, every exam":"سبسکرائب نہیں کیا، ₹50 ماہانہ سے، ہر امتحان",
"That’s ₹50/month, less than one ₹9 test a week.":"یہ ₹50 ماہانہ ہے، ہفتے میں ایک ₹9 ٹیسٹ سے بھی کم۔",
"Prepare for FAA, SI, JE and more, without buying each series separately.":"FAA، SI، JE اور مزید کی تیاری کریں، ہر سیریز الگ خریدے بغیر۔",
"Preparing for more than one exam? PRO covers premium mocks and full analysis across every exam, for about ₹50 a month.":"ایک سے زیادہ امتحان کی تیاری کر رہے ہیں؟ پرو تقریباً ₹50 ماہانہ میں ہر امتحان کے پریمیم ماک اور مکمل تجزیہ شامل کرتا ہے۔",
"Get PRO: ₹599/year":"پرو حاصل کریں: ₹599 سالانہ","Get PRO: ₹99/month":"پرو حاصل کریں: ₹99 ماہانہ",
"₹50/month":"₹50 ماہانہ","₹599/yr · every exam":"₹599 سالانہ · ہر امتحان",": ₹599/year":": ₹599 سالانہ","/month":"/ماہ","SAVE 49%":"49 فیصد بچت",
"Series ₹99":"سیریز ₹99","₹99 · UPI":"₹99 · UPI",
"Ask us on WhatsApp, replies within 24 hours.":"واٹس ایپ پر پوچھیں، 24 گھنٹے میں جواب۔",
/* join class */
"Join a class quiz":"کلاس کوئز میں شامل ہوں","Join class · code / QR scan":"کلاس میں شامل ہوں · کوڈ / QR اسکین",
"Enter the code your teacher shared, or scan their QR.":"وہ کوڈ درج کریں جو آپ کے استاد نے دیا، یا ان کا QR اسکین کریں۔",
"Enter the 6-character code instead, it joins the same class.":"اس کے بجائے 6 حروف کا کوڈ درج کریں، یہ اسی کلاس میں شامل کرے گا۔",
"Six characters, exactly as your teacher shared them. Letters and numbers both work.":"چھ حروف، بالکل ویسے جیسے آپ کے استاد نے دیے۔ حروف اور نمبر دونوں چلتے ہیں۔",
"The code on the board, slide or worksheet.":"بورڈ، سلائیڈ یا ورک شیٹ پر لکھا کوڈ۔",
"Point your camera at the class QR code, or join with the code above.":"اپنا کیمرہ کلاس کے QR کوڈ کی طرف کریں، یا اوپر والے کوڈ سے شامل ہوں۔",
"Point your camera at the QR code your teacher or institute shared.":"اپنا کیمرہ اس QR کوڈ کی طرف کریں جو آپ کے استاد یا ادارے نے دیا۔",
"Class quiz starts when your host taps Start. Keep this page open, your lobby place is saved.":"کلاس کوئز تب شروع ہوتا ہے جب میزبان شروع دبائے۔ یہ صفحہ کھلا رکھیں، لابی میں آپ کی جگہ محفوظ ہے۔",
"Your host starts the quiz. You can also practise the set yourself right now.":"آپ کا میزبان کوئز شروع کرتا ہے۔ آپ ابھی خود بھی سیٹ کی مشق کر سکتے ہیں۔",
"Got a link instead? Opening it brings you straight to the lobby.":"اس کے بجائے لنک ملا ہے؟ اسے کھولنے سے آپ سیدھا لابی میں آ جائیں گے۔",
"Teachers run live quizzes with a class code or QR scan, join from anywhere and compete with your batch in real time.":"استاد کلاس کوڈ یا QR اسکین سے لائیو کوئز چلاتے ہیں، کہیں سے بھی شامل ہوں اور اپنے بیچ کے ساتھ اصل وقت میں مقابلہ کریں۔",
/* legal, about, refund, privacy, terms */
"Last updated: 20 December 2026":"آخری تازہ کاری: 20 دسمبر 2026","The rules, in plain words":"قواعد، سادہ الفاظ میں",
"in plain words":"سادہ الفاظ میں","Your data, handled plainly":"آپ کا ڈیٹا، سادہ طریقے سے سنبھالا گیا",
"We never sell personal data.":"ہم ذاتی ڈیٹا کبھی نہیں بیچتے۔","We never ask for your password or bank PIN":"ہم آپ کا پاس ورڈ یا بینک پن کبھی نہیں مانگتے",
"JKEXAM is an independent exam-preparation platform for JKSSB, JKPSC, J&K Police and related exams. We provide mock tests, previous-year questions, study notes, flashcards, courses and live class quizzes.":"JKEXAM، JKSSB، JKPSC، جموں و کشمیر پولیس اور متعلقہ امتحانات کے لیے ایک آزاد تیاری پلیٹ فارم ہے۔ ہم ماک ٹیسٹ، پچھلے سال کے سوالات، مطالعاتی نوٹس، فلیش کارڈز، کورسز اور لائیو کلاس کوئز فراہم کرتے ہیں۔",
"JKEXAM is an independent preparation platform. We are":"JKEXAM ایک آزاد تیاری پلیٹ فارم ہے۔ ہم",
"not affiliated with, endorsed by, or connected to JKSSB, JKPSC, J&K Police or the Government of Jammu & Kashmir":"JKSSB، JKPSC، جموں و کشمیر پولیس یا حکومتِ جموں و کشمیر سے وابستہ، ان کی تائید یافتہ یا ان سے منسلک نہیں ہیں",
"JKEXAM is not affiliated with JKSSB, JKPSC or any government body":"JKEXAM، JKSSB، JKPSC یا کسی سرکاری ادارے سے وابستہ نہیں ہے",
", anyone who does is not JKEXAM.":"، جو کوئی ایسا کرے وہ JKEXAM نہیں ہے۔",
"These terms govern your use of JKEXAM, free and paid tests, notes, courses and classes. By using JKEXAM you agree to them.":"یہ شرائط JKEXAM، مفت اور ادا شدہ ٹیسٹ، نوٹس، کورسز اور کلاسز کے آپ کے استعمال پر لاگو ہوتی ہیں۔ JKEXAM استعمال کر کے آپ ان سے اتفاق کرتے ہیں۔",
"This policy explains what JKEXAM collects, why, and the choices you have. We collect only what we need to run your tests, notes and account.":"یہ پالیسی بتاتی ہے کہ JKEXAM کیا جمع کرتا ہے، کیوں، اور آپ کے پاس کیا اختیارات ہیں۔ ہم صرف وہی جمع کرتے ہیں جو آپ کے ٹیسٹ، نوٹس اور اکاؤنٹ چلانے کے لیے ضروری ہے۔",
"Test series, courses and the PRO Pass are digital products. This policy explains when you can get your money back and how.":"ٹیسٹ سیریز، کورسز اور پرو پاس ڈیجیٹل مصنوعات ہیں۔ یہ پالیسی بتاتی ہے کہ آپ کو رقم کب اور کیسے واپس مل سکتی ہے۔",
"1. What JKEXAM is":"1. JKEXAM کیا ہے","2. Your account":"2. آپ کا اکاؤنٹ","3. Acceptable use":"3. قابلِ قبول استعمال",
"4. Content & intellectual property":"4. مواد اور دانشورانہ ملکیت","5. Payments & PRO Pass":"5. ادائیگی اور پرو پاس",
"6. Test integrity & ranks":"6. ٹیسٹ کی دیانت اور رینک","7. Availability & accuracy":"7. دستیابی اور درستگی",
"8. Liability":"8. ذمہ داری","9. Changes to these terms":"9. ان شرائط میں تبدیلیاں","10. Governing law":"10. قابلِ اطلاق قانون",
"1. What we collect":"1. ہم کیا جمع کرتے ہیں","2. Email, Google & Apple sign-in":"2. ای میل، گوگل اور ایپل سائن اِن",
"3. Payments":"3. ادائیگی","4. Cookies & analytics":"4. کوکیز اور تجزیات","5. How we share data":"5. ہم ڈیٹا کیسے بانٹتے ہیں",
"6. Your rights & choices":"6. آپ کے حقوق اور اختیارات","7. Security & retention":"7. حفاظت اور ذخیرہ",
"8. Changes to this policy":"8. اس پالیسی میں تبدیلیاں","9. Contact us":"9. ہم سے رابطہ کریں",
"1. When you are eligible":"1. آپ کب اہل ہیں","2. How to request a refund":"2. رقم واپسی کی درخواست کیسے کریں",
"3. Processing time":"3. کارروائی کا وقت","4. When refunds are not available":"4. جب رقم واپسی دستیاب نہیں",
"5. Duplicate or failed payments":"5. دوہری یا ناکام ادائیگی","6. Questions":"6. سوالات",
"When you use JKEXAM we may collect:":"جب آپ JKEXAM استعمال کرتے ہیں تو ہم جمع کر سکتے ہیں:",
", your name, mobile number and the exam you are preparing for.":"، آپ کا نام، موبائل نمبر اور وہ امتحان جس کی آپ تیاری کر رہے ہیں۔",
", tests attempted, answers, scores, bookmarks, flashcards and weak topics, so your dashboard and revision queue work.":"، دیے گئے ٹیسٹ، جوابات، اسکور، بک مارکس، فلیش کارڈز اور کمزور موضوعات، تاکہ آپ کا ڈیش بورڈ اور دہرائی قطار کام کرے۔",
", support requests and feedback, kept so we can resolve them.":"، معاونت کی درخواستیں اور رائے، تاکہ ہم انہیں حل کر سکیں۔",
", browser/device type and pages visited, used to fix bugs and improve the product.":"، براؤزر/ڈیوائس کی قسم اور دیکھے گئے صفحات، خرابیاں ٹھیک کرنے اور مصنوعات بہتر بنانے کے لیے۔",
"Account details":"اکاؤنٹ کی تفصیل","Device and usage data":"ڈیوائس اور استعمال کا ڈیٹا","Messages you send us":"پیغامات جو آپ ہمیں بھیجتے ہیں",
"Access and correction":"رسائی اور درستگی","Withdrawal":"واپسی","Deletion":"حذف کرنا",
", view and update your profile details anytime, or ask us for a copy of your data.":"، کبھی بھی اپنی پروفائل کی تفصیل دیکھیں اور تازہ کریں، یا اپنے ڈیٹا کی نقل مانگیں۔",
", and we will correct confirmed mistakes.":"، اور ہم ثابت شدہ غلطیاں ٹھیک کریں گے۔",
", where processing is based on your consent, you can withdraw it, which may limit some features.":"، جہاں کارروائی آپ کی رضامندی پر مبنی ہو، آپ اسے واپس لے سکتے ہیں، جس سے کچھ خصوصیات محدود ہو سکتی ہیں۔",
", ask us to delete your account and study history; we will confirm once done, keeping only records we must retain for payments or legal reasons.":"، ہم سے اپنا اکاؤنٹ اور مطالعاتی تاریخ حذف کرنے کو کہیں؛ ہو جانے پر ہم تصدیق کریں گے، صرف وہ ریکارڈ رکھیں گے جو ادائیگی یا قانونی وجوہات سے رکھنا ضروری ہو۔",
", turn exam/job alerts on or off in Profile settings; essential account messages may still be sent.":"، پروفائل ترتیبات میں امتحانی/ملازمت اطلاعات آن یا آف کریں؛ ضروری اکاؤنٹ پیغامات پھر بھی بھیجے جا سکتے ہیں۔",
"We do not store your card, UPI PIN or bank credentials.":"ہم آپ کا کارڈ، UPI پن یا بینک تفصیل محفوظ نہیں کرتے۔",
"We share data only with service providers who help us run JKEXAM, for example email, Google and Apple sign-in, payment processing, hosting and analytics, and only as much as each needs. We may disclose data if required by law or to protect users from fraud or abuse.":"ہم ڈیٹا صرف ان خدمتی فراہم کنندگان کے ساتھ بانٹتے ہیں جو JKEXAM چلانے میں مدد کرتے ہیں، مثلاً ای میل، گوگل اور ایپل سائن اِن، ادائیگی کی کارروائی، ہوسٹنگ اور تجزیات، اور صرف اتنا جتنا ہر ایک کو چاہیے۔ قانون کی ضرورت ہو یا صارفین کو دھوکے یا بدسلوکی سے بچانا ہو تو ہم ڈیٹا ظاہر کر سکتے ہیں۔",
"We use access controls and encrypted connections to protect your data, and keep it only as long as your account is active or needed for the purposes above. No system is perfectly secure, so please keep your password private.":"ہم آپ کے ڈیٹا کی حفاظت کے لیے رسائی کنٹرول اور خفیہ روابط استعمال کرتے ہیں، اور اسے صرف تب تک رکھتے ہیں جب تک آپ کا اکاؤنٹ فعال ہو یا اوپر والے مقاصد کے لیے ضروری ہو۔ کوئی نظام مکمل محفوظ نہیں، اس لیے براہ کرم اپنا پاس ورڈ خفیہ رکھیں۔",
"We use essential storage to keep you logged in and remember preferences such as theme and chosen exam. We may use privacy-respecting analytics to understand which tests and notes help aspirants most. We do not sell your data or use it for third-party advertising. You can clear cookies/site data in your browser at any time; you may need to log in again.":"ہم آپ کو لاگ اِن رکھنے اور تھیم و منتخب امتحان جیسی ترجیحات یاد رکھنے کے لیے ضروری ذخیرہ استعمال کرتے ہیں۔ ہم رازداری کا احترام کرنے والے تجزیات استعمال کر سکتے ہیں تاکہ سمجھ سکیں کہ کون سے ٹیسٹ اور نوٹس امیدواروں کے لیے سب سے مددگار ہیں۔ ہم آپ کا ڈیٹا نہیں بیچتے اور نہ تیسرے فریق کی تشہیر کے لیے استعمال کرتے ہیں۔ آپ کبھی بھی براؤزر میں کوکیز/سائٹ ڈیٹا صاف کر سکتے ہیں؛ آپ کو دوبارہ لاگ اِن کرنا پڑ سکتا ہے۔",
"If we change this policy in a meaningful way, we will update the date at the top and, where appropriate, notify you in the app or by message. Continuing to use JKEXAM after a change means you accept the updated policy.":"اگر ہم اس پالیسی میں کوئی اہم تبدیلی کریں تو اوپر تاریخ تازہ کریں گے اور جہاں مناسب ہو ایپ یا پیغام سے اطلاع دیں گے۔ تبدیلی کے بعد JKEXAM استعمال جاری رکھنے کا مطلب ہے کہ آپ تازہ پالیسی قبول کرتے ہیں۔",
"Give accurate details and keep them updated.":"درست تفصیل دیں اور اسے تازہ رکھیں۔",
"One account per person, do not share paid access with others.":"فی شخص ایک اکاؤنٹ، ادا شدہ رسائی دوسروں کے ساتھ نہ بانٹیں۔",
"Tell us promptly if you suspect someone else is using your account.":"اگر شک ہو کہ کوئی اور آپ کا اکاؤنٹ استعمال کر رہا ہے تو فوراً بتائیں۔",
"You agree not to:":"آپ اتفاق کرتے ہیں کہ آپ نہیں کریں گے:",
"copy, scrape, resell or redistribute our tests, notes, solutions or videos;":"ہمارے ٹیسٹ، نوٹس، حل یا ویڈیوز کاپی، اسکریپ، دوبارہ فروخت یا تقسیم نہیں کریں گے؛",
"share paid content, class codes or your login with others;":"ادا شدہ مواد، کلاس کوڈ یا اپنا لاگ اِن دوسروں کے ساتھ نہیں بانٹیں گے؛",
"use bots or scripts to extract content or inflate ranks;":"مواد نکالنے یا رینک بڑھانے کے لیے بوٹ یا اسکرپٹ استعمال نہیں کریں گے؛",
"upload anything unlawful, abusive or infringing in classes or messages;":"کلاسز یا پیغامات میں کوئی غیر قانونی، توہین آمیز یا حق تلفی والی چیز اپ لوڈ نہیں کریں گے؛",
"attempt to break, overload or gain unauthorised access to the platform.":"پلیٹ فارم کو توڑنے، زیادہ بوجھ ڈالنے یا غیر مجاز رسائی حاصل کرنے کی کوشش نہیں کریں گے۔",
"Accounts suspended for breaking the":"قواعد توڑنے پر معطل اکاؤنٹس","handled plainly":"سادہ طریقے سے سنبھالا گیا",
"We may suspend or close accounts that break these rules.":"ہم ان قواعد کو توڑنے والے اکاؤنٹس معطل یا بند کر سکتے ہیں۔",
"Tests, solutions, notes, flashcards, videos and design on JKEXAM belong to JKEXAM or its licensors and are for your personal preparation only. Previous-year questions remain the property of their respective boards and are reproduced for practice. If you believe content infringes your rights, contact us and we will review it promptly.":"JKEXAM پر ٹیسٹ، حل، نوٹس، فلیش کارڈز، ویڈیوز اور ڈیزائن JKEXAM یا اس کے لائسنس دہندگان کی ملکیت ہیں اور صرف آپ کی ذاتی تیاری کے لیے ہیں۔ پچھلے سال کے سوالات متعلقہ بورڈز کی ملکیت رہتے ہیں اور مشق کے لیے دوبارہ پیش کیے گئے ہیں۔ اگر آپ سمجھتے ہیں کہ مواد آپ کے حقوق کی خلاف ورزی کرتا ہے تو ہم سے رابطہ کریں، ہم فوراً جائزہ لیں گے۔",
"Prices are shown in ₹ before you pay; access activates after successful payment.":"قیمتیں ادائیگی سے پہلے ₹ میں دکھائی جاتی ہیں؛ کامیاب ادائیگی کے بعد رسائی فعال ہو جاتی ہے۔",
"The PRO Pass covers the plan period you choose; renewals and expiry are shown in your profile.":"پرو پاس آپ کے چنے ہوئے پلان کی مدت شامل کرتا ہے؛ تجدید اور میعاد آپ کی پروفائل میں دکھائی جاتی ہے۔",
"Series and PRO Pass purchases carry a 7-day refund window. See the":"سیریز اور پرو پاس خریداری پر 7 دن کی رقم واپسی مدت ہے۔ دیکھیں",
"“Payment & refund”":"”ادائیگی اور رقم واپسی“","for eligibility and how to request one.":"اہلیت اور درخواست کے طریقے کے لیے۔",
"Ranks, percentiles and leaderboards are based on attempts on JKEXAM and are indicative, not official merit. We may remove attempts or ranks obtained through cheating, shared answers during live tests, or technical manipulation, so that honest aspirants are compared fairly.":"رینک، پرسنٹائل اور درجہ بندی JKEXAM پر کوششوں کی بنیاد پر ہیں اور اشارتی ہیں، سرکاری میرٹ نہیں۔ ہم نقل، لائیو ٹیسٹ کے دوران جوابات بانٹنے، یا تکنیکی ہیرا پھیری سے حاصل کوششیں یا رینک ہٹا سکتے ہیں، تاکہ ایماندار امیدواروں کا منصفانہ موازنہ ہو۔",
"We work to keep JKEXAM accurate and available, but exam patterns, dates and syllabus can change, and occasional errors or downtime can occur. Always confirm official notifications on the JKSSB/JKPSC websites. Report errors through the":"ہم JKEXAM کو درست اور دستیاب رکھنے کی کوشش کرتے ہیں، مگر امتحانی پیٹرن، تاریخیں اور نصاب بدل سکتے ہیں، اور کبھی کبھار غلطیاں یا بندش ہو سکتی ہے۔ سرکاری اطلاعات ہمیشہ JKSSB/JKPSC ویب سائٹوں پر تصدیق کریں۔ غلطیوں کی اطلاع دیں",
"JKEXAM is provided “as is” for preparation support. To the extent permitted by law, we are not liable for indirect or consequential losses, or for exam outcomes. Nothing in these terms limits liability that cannot be limited under Indian law, and your statutory consumer rights remain unaffected.":"JKEXAM تیاری کی مدد کے لیے ”جیسا ہے“ فراہم کیا جاتا ہے۔ قانون کی اجازت کی حد تک، ہم بالواسطہ یا نتیجتی نقصان، یا امتحانی نتائج کے ذمہ دار نہیں۔ ان شرائط میں کوئی بات اس ذمہ داری کو محدود نہیں کرتی جسے بھارتی قانون کے تحت محدود نہیں کیا جا سکتا، اور آپ کے قانونی صارف حقوق متاثر نہیں ہوتے۔",
", and using JKEXAM does not guarantee selection in any exam.":"، اور JKEXAM استعمال کرنا کسی امتحان میں انتخاب کی ضمانت نہیں دیتا۔",
"We may update these terms as the product evolves. The date at the top shows the latest version; material changes will be highlighted in the app or by message. Continuing to use JKEXAM means you accept the updated terms.":"جیسے جیسے مصنوعات ترقی کرے گی ہم یہ شرائط تازہ کر سکتے ہیں۔ اوپر کی تاریخ تازہ ترین صورت دکھاتی ہے؛ اہم تبدیلیاں ایپ یا پیغام میں نمایاں کی جائیں گی۔ JKEXAM استعمال جاری رکھنے کا مطلب ہے کہ آپ تازہ شرائط قبول کرتے ہیں۔",
"These terms are governed by the laws of India. Disputes will first be attempted to be resolved amicably through our support channels; failing that, they are subject to the jurisdiction of the competent courts in Jammu & Kashmir, India.":"یہ شرائط بھارت کے قوانین کے تحت ہیں۔ تنازعات پہلے ہمارے معاونت ذرائع سے خوش اسلوبی سے حل کرنے کی کوشش کی جائے گی؛ نہ ہو سکے تو وہ جموں و کشمیر، بھارت کی مجاز عدالتوں کے دائرہ اختیار میں ہوں گے۔",
"If a paid test series, course or PRO Pass is not for you, ask within":"اگر ادا شدہ ٹیسٹ سیریز، کورس یا پرو پاس آپ کے لیے نہیں ہے تو درخواست کریں",
"7 days of purchase":"خریداری کے 7 دن کے اندر","and we will refund it to your original payment method. Duplicate or failed-but-charged payments are always refunded in full.":"اور ہم اسے آپ کے اصل ادائیگی طریقے پر واپس کریں گے۔ دوہری یا ناکام مگر وصول شدہ ادائیگی ہمیشہ مکمل واپس کی جاتی ہے۔",
"The purchase was made on JKEXAM with the account/phone number you contact us from.":"خریداری JKEXAM پر اسی اکاؤنٹ/فون نمبر سے کی گئی تھی جس سے آپ ہم سے رابطہ کر رہے ہیں۔",
"You request a refund within":"آپ رقم واپسی کی درخواست کرتے ہیں","of the purchase date.":"خریداری کی تاریخ سے۔",
"Access was not substantially consumed, for example, most tests in the series not yet attempted or the course not largely watched. Light use to check quality is fine.":"رسائی بڑی حد تک استعمال نہیں ہوئی، مثلاً سیریز کے زیادہ تر ٹیسٹ ابھی نہیں دیے گئے یا کورس بڑی حد تک نہیں دیکھا گیا۔ معیار جانچنے کے لیے ہلکا استعمال ٹھیک ہے۔",
"You do not need to give a reason within the 7-day window, though telling us what did not work helps us improve.":"7 دن کی مدت میں وجہ دینے کی ضرورت نہیں، البتہ یہ بتانا کہ کیا کام نہیں آیا ہمیں بہتر بنانے میں مدد دیتا ہے۔",
"Share your registered phone number, what you bought, purchase date and the payment/transaction reference if you have it.":"اپنا رجسٹرڈ فون نمبر، کیا خریدا، خریداری کی تاریخ اور ادائیگی/لین دین کا حوالہ اگر ہو تو بتائیں۔",
"We verify the purchase and reply within one working day with the outcome.":"ہم خریداری کی تصدیق کرتے ہیں اور ایک کام کے دن میں نتیجے کے ساتھ جواب دیتے ہیں۔",
"Approved refunds are sent to the":"منظور شدہ رقم واپسی بھیجی جاتی ہے","original payment method":"اصل ادائیگی طریقے پر",
"within one working day":"ایک کام کے دن کے اندر","5-7 working days":"5 تا 7 کام کے دن",
". We will share the refund reference so you can track it with your bank.":"۔ ہم رقم واپسی کا حوالہ بتائیں گے تاکہ آپ اپنے بینک سے اس کا پتہ لگا سکیں۔",
"Content substantially consumed, most of a series attempted, a course largely completed, or a PRO Pass used across its period.":"مواد بڑی حد تک استعمال ہو چکا ہو، سیریز کا زیادہ تر حصہ دیا جا چکا ہو، کورس بڑی حد تک مکمل ہو، یا پرو پاس اپنی مدت میں استعمال ہو چکا ہو۔",
"Requests made after the 7-day window, except where the law requires otherwise or we failed to provide access.":"7 دن کی مدت کے بعد کی گئی درخواستیں، سوائے جہاں قانون کچھ اور چاہے یا ہم رسائی فراہم کرنے میں ناکام رہے ہوں۔",
"Free tests and free content, there is nothing to refund.":"مفت ٹیسٹ اور مفت مواد، واپس کرنے کو کچھ نہیں۔",
"Duplicate charges are refunded in full":"دوہری وصولی مکمل واپس کی جاتی ہے",
", and failed-but-charged payments are either activated or refunded, your choice, without needing to fit the 7-day window.":"، اور ناکام مگر وصول شدہ ادائیگی یا تو فعال کی جاتی ہے یا واپس، آپ کی مرضی، 7 دن کی مدت میں آنے کی ضرورت کے بغیر۔",
"If you were charged twice for the same purchase, or money left your account but access never activated, contact us with the transaction reference.":"اگر ایک ہی خریداری پر دو بار وصولی ہوئی، یا رقم آپ کے اکاؤنٹ سے گئی مگر رسائی کبھی فعال نہ ہوئی، تو لین دین کے حوالے کے ساتھ ہم سے رابطہ کریں۔",
"If a payment succeeds but access does not activate, contact us with the transaction reference and we will fix or refund it.":"اگر ادائیگی کامیاب ہو مگر رسائی فعال نہ ہو تو لین دین کے حوالے کے ساتھ ہم سے رابطہ کریں، ہم ٹھیک کریں گے یا رقم واپس کریں گے۔",
"Refunds follow our":"رقم واپسی ہماری پالیسی کے مطابق ہوتی ہے","Please note:":"براہ کرم نوٹ کریں:",
"© 2026 JKEXAM · Prices in ₹ · UPI accepted":"© 2026 JKEXAM · قیمتیں ₹ میں · UPI قبول ہے",
"· UPI receipts, downloadable for your records.":"· UPI رسیدیں، آپ کے ریکارڈ کے لیے ڈاؤن لوڈ کے قابل۔",
/* exams, subjects, topics, places, people */
"Finance Accounts Assistant":"فنانس اکاؤنٹس اسسٹنٹ","Junior Assistant":"جونیئر اسسٹنٹ","Jr Assistant":"جونیئر اسسٹنٹ",
"SI Telecommunication":"SI ٹیلی کمیونیکیشن","SI Telecom":"SI ٹیلی کام","JE Civil":"JE سول","Supervisor":"سپروائزر",
"Stock Assistant":"اسٹاک اسسٹنٹ","JKP Constable":"JKP کانسٹیبل","JKPSC CCE":"JKPSC CCE","JKPSC CCE Prelims":"JKPSC CCE ابتدائی",
"SSC":"SSC","Banking":"بینکنگ","Railways":"ریلوے","UPSC":"UPSC","Defence":"دفاع","Teaching":"تدریس",
"Accountancy":"اکاؤنٹنسی","Accountancy & Book Keeping":"اکاؤنٹنسی اور بک کیپنگ","Accountancy & Finance":"اکاؤنٹنسی اور فنانس",
"Computer Fundamentals":"کمپیوٹر کی بنیادیات","Computer basics":"کمپیوٹر کی بنیادیات","General Knowledge · J&K":"عمومی معلومات · جموں و کشمیر",
"General Knowledge & Current Affairs":"عمومی معلومات اور حالاتِ حاضرہ","General Awareness · J&K":"عمومی آگاہی · جموں و کشمیر",
"J&K GK":"جموں و کشمیر عمومی معلومات","History":"تاریخ","Geography":"جغرافیہ","Polity":"سیاسیات","Economy":"معیشت","Culture":"ثقافت",
"Indian Polity":"بھارتی سیاسیات","Indian Polity · Articles":"بھارتی سیاسیات · دفعات","Indian history":"بھارتی تاریخ",
"Geography of India":"بھارت کا جغرافیہ","General English":"عمومی انگریزی","General English & Communication":"عمومی انگریزی اور مواصلات",
"English":"انگریزی","Reasoning & Maths":"استدلال اور ریاضی","Reasoning & Numeracy":"استدلال اور عددی مہارت",
"General Aptitude":"عمومی استعداد","Basic Mathematics":"بنیادی ریاضی","General Science":"عمومی سائنس","General science basics":"عمومی سائنس کی بنیادیات",
"Current affairs":"حالاتِ حاضرہ","Current Affairs":"حالاتِ حاضرہ","Civil Engineering":"سول انجینئرنگ",
"Building Materials":"تعمیراتی مواد","Concrete Technology":"کنکریٹ ٹیکنالوجی","Fluid Mechanics":"سیال میکانیات",
"Soil Mechanics":"مٹی کی میکانیات","Highway Engineering":"شاہراہ انجینئرنگ","Transportation Engineering":"نقل و حمل انجینئرنگ",
"Strength of Materials":"مواد کی مضبوطی","Knowledge of Computers":"کمپیوٹر کا علم","Basic Concepts of Computers":"کمپیوٹر کے بنیادی تصورات",
"Operating systems":"آپریٹنگ سسٹم","Internet & email basics":"انٹرنیٹ اور ای میل کی بنیادیات","Input / output devices":"ان پٹ / آؤٹ پٹ آلات",
"MS Word & Excel essentials":"MS ورڈ اور ایکسل کی ضروریات","Hardware basics to MS Office essentials":"ہارڈویئر کی بنیادیات سے MS آفس کی ضروریات تک",
"Journal entries":"جرنل اندراجات","Journal entry":"جرنل اندراج","Journal entries & ledger":"جرنل اندراجات اور لیجر",
"Ledger folio":"لیجر فولیو","Trial balance":"ٹرائل بیلنس","Trial balance & rectification":"ٹرائل بیلنس اور اصلاح",
"Final accounts":"حتمی کھاتے","Partnership & company basics":"شراکت داری اور کمپنی کی بنیادیات","Budget basics":"بجٹ کی بنیادیات",
"Economy basics":"معیشت کی بنیادیات","Economy & general":"معیشت اور عمومی","National income":"قومی آمدنی",
"Demand & supply":"طلب اور رسد","Fiscal deficit":"مالی خسارہ","GST":"GST","Reserve Bank of India":"ریزرو بینک آف انڈیا",
"Finance Commission":"مالیاتی کمیشن","Election Commission":"انتخابی کمیشن","NITI Aayog":"نیتی آیوگ",
"Fundamental Rights":"بنیادی حقوق","Constitutional amendments":"آئینی ترامیم","Constitution & local bodies":"آئین اور مقامی ادارے",
"Constitution, articles & local bodies":"آئین، دفعات اور مقامی ادارے","Panchayati Raj & local bodies":"پنچایتی راج اور مقامی ادارے",
"Parliament & state legislature":"پارلیمنٹ اور ریاستی مقننہ","Human rights & child rights":"انسانی حقوق اور بچوں کے حقوق",
"J&K history":"جموں و کشمیر کی تاریخ","J&K History · Dogra period":"جموں و کشمیر کی تاریخ · ڈوگرا دور",
"J&K geography":"جموں و کشمیر کا جغرافیہ","Dogra period & Maharaja Hari Singh":"ڈوگرا دور اور مہاراجہ ہری سنگھ",
"Maharaja Gulab Singh":"مہاراجہ گلاب سنگھ","Maharaja Hari Singh":"مہاراجہ ہری سنگھ","First Dogra ruler":"پہلا ڈوگرا حکمران",
"Last ruling Maharaja":"آخری حکمران مہاراجہ","Instrument of Accession":"دستاویزِ الحاق","Accession signed":"الحاق پر دستخط ہوئے",
"Treaty of Amritsar":"معاہدہ امرتسر","Rajatarangini":"راج ترنگنی","Rajatarangini & ancient Kashmir":"راج ترنگنی اور قدیم کشمیر",
"Freedom movement in J&K":"جموں و کشمیر میں تحریکِ آزادی","J&K Reorganisation Act 2019":"جموں و کشمیر تنظیمِ نو ایکٹ 2019",
"UT status":"مرکز کے زیرِ انتظام علاقے کی حیثیت","Dal Lake":"ڈل جھیل","Wular Lake":"ولر جھیل","Manasbal Lake":"مانسبل جھیل",
"Nigeen Lake":"نگین جھیل","Chilika Lake":"چلکا جھیل","Chenab":"چناب","Ganga":"گنگا","Pir Panjal":"پیر پنجال",
"Zoji La":"زوجی لا","Banihal Pass":"بانیہال درہ","Kanchenjunga":"کنچن جنگا","Lal Ded":"لل دید","Sheikh Abdullah":"شیخ عبداللہ",
"Lord Mountbatten":"لارڈ ماؤنٹ بیٹن","Indian National Congress":"انڈین نیشنل کانگریس","Dandi March":"ڈانڈی مارچ",
"Jallianwala Bagh":"جلیانوالہ باغ","Quit India":"بھارت چھوڑو","Tropic of Cancer":"خطِ سرطان",
"Grammar & comprehension":"قواعد اور تفہیم","Grammar, tenses & voice":"قواعد، زمانے اور وائس",
"Grammar, vocabulary & comprehension strategy":"قواعد، ذخیرہ الفاظ اور تفہیم کی حکمتِ عملی",
"Vocabulary & one-word substitution":"ذخیرہ الفاظ اور ایک لفظی متبادل","Error spotting":"غلطی تلاش کرنا",
"Comprehension strategy":"تفہیم کی حکمتِ عملی","Number series":"عدد سلسلہ","Percentages & ratio":"فیصد اور تناسب",
"Data & averages":"ڈیٹا اور اوسط","Data collection & averages":"ڈیٹا جمع کرنا اور اوسط","Data interpretation":"ڈیٹا کی تشریح",
"Series, percentages & data interpretation":"سلسلہ، فیصد اور ڈیٹا کی تشریح","Probability basics":"احتمال کی بنیادیات",
"Dispersion & deviation":"پھیلاؤ اور انحراف","Agriculture basics":"زراعت کی بنیادیات","Agriculture department":"محکمہ زراعت",
"Department schemes":"محکمے کی اسکیمیں","Social issues & development indicators":"سماجی مسائل اور ترقی کے اشارے",
"Society & social institutions":"معاشرہ اور سماجی ادارے","Gender & human development":"صنف اور انسانی ترقی",
"Health & nutrition science":"صحت اور غذائیت سائنس","Nutrition, health & food science":"غذائیت، صحت اور خوراک سائنس",
"Everyday science":"روزمرہ سائنس","Stock & inventory":"اسٹاک اور انوینٹری","Core subject":"بنیادی مضمون","Core subjects":"بنیادی مضامین",
"Core topics":"بنیادی موضوعات","Advanced & revision":"اعلیٰ سطح اور دہرائی","Subject-related topics":"مضمون سے متعلق موضوعات",
"Districts, rivers & lakes of J&K":"جموں و کشمیر کے اضلاع، دریا اور جھیلیں",
"History, geography & polity":"تاریخ، جغرافیہ اور سیاسیات","History, geography & current J&K, the marks every paper repeats":"تاریخ، جغرافیہ اور موجودہ جموں و کشمیر، وہ نمبر جو ہر پرچہ دہراتا ہے",
"History, geography and polity for JKSSB & JKPSC.":"JKSSB اور JKPSC کے لیے تاریخ، جغرافیہ اور سیاسیات۔",
"The facts JKSSB and JKPSC actually repeat, from Dal and Wular to Kalhana and the UT.":"وہ حقائق جو JKSSB اور JKPSC واقعی دہراتے ہیں، ڈل اور ولر سے کلہن اور مرکز کے زیرِ انتظام علاقے تک۔",
"The spine of J&K general knowledge, learn the sequence once, and the dates JKSSB repeats become free marks.":"جموں و کشمیر عمومی معلومات کی ریڑھ کی ہڈی، ترتیب ایک بار سیکھ لیں، اور وہ تاریخیں جو JKSSB دہراتا ہے مفت نمبر بن جائیں گی۔",
"Timeline, the dates JKSSB repeats":"زمانی ترتیب، وہ تاریخیں جو JKSSB دہراتا ہے",
/* sample questions, options, explanations */
"Who wrote Rajatarangini?":"راج ترنگنی کس نے لکھی؟","“Who wrote Rajatarangini?”":"”راج ترنگنی کس نے لکھی؟“",
"Who wrote the Rajatarangini?":"راج ترنگنی کس نے لکھی؟","Who wrote Rajatarangini, the chronicle of Kashmir’s kings?":"کشمیری بادشاہوں کی تاریخ راج ترنگنی کس نے لکھی؟",
"The famous chronicle of Kashmir’s kings.":"کشمیری بادشاہوں کی مشہور تاریخ۔","Kalhana, 12th century.":"کلہن، بارہویں صدی۔",
"Kalhana wrote Rajatarangini in the 12th century, a JKSSB favourite.":"کلہن نے بارہویں صدی میں راج ترنگنی لکھی، JKSSB کا پسندیدہ سوال۔",
"Which is the largest freshwater lake in J&K?":"جموں و کشمیر کی سب سے بڑی میٹھے پانی کی جھیل کون سی ہے؟",
"Wular Lake, Bandipora.":"ولر جھیل، بانڈی پورہ۔","Wular Lake in Bandipora district is among Asia’s largest freshwater lakes.":"ضلع بانڈی پورہ کی ولر جھیل ایشیا کی سب سے بڑی میٹھے پانی کی جھیلوں میں سے ہے۔",
"Dal Lake is famous for which boats?":"ڈل جھیل کن کشتیوں کے لیے مشہور ہے؟","And its houseboats.":"اور اس کی ہاؤس بوٹس۔",
"Which river flows through Srinagar?":"سرینگر سے کون سا دریا بہتا ہے؟","Srinagar is the summer capital.":"سرینگر گرمیوں کا دارالحکومت ہے۔",
"Which pass connects Jammu with the Kashmir Valley?":"کون سا درہ جموں کو وادی کشمیر سے جوڑتا ہے؟","On the Jammu-Srinagar highway.":"جموں سرینگر شاہراہ پر۔",
"Saffron of J&K is mainly grown around which town?":"جموں و کشمیر کا زعفران بنیادی طور پر کس قصبے کے آس پاس اگایا جاتا ہے؟",
"Famous for its saffron fields.":"اپنے زعفران کے کھیتوں کے لیے مشہور۔",
"The Chenab river is formed by the confluence of which two streams?":"دریائے چناب کن دو ندیوں کے سنگم سے بنتا ہے؟",
"Chandra and Bhaga":"چندرا اور بھاگا","Jhelum and Lidder":"جہلم اور لدر","Ravi and Beas":"راوی اور بیاس","Sind and Kishanganga":"سندھ اور کشن گنگا",
"Who founded the Dogra state of J&K?":"جموں و کشمیر کی ڈوگرا ریاست کس نے قائم کی؟","First Dogra ruler, from 1846.":"پہلا ڈوگرا حکمران، 1846 سے۔",
"When was the Treaty of Amritsar signed?":"معاہدہ امرتسر پر کب دستخط ہوئے؟","It transferred J&K to Maharaja Gulab Singh.":"اس نے جموں و کشمیر مہاراجہ گلاب سنگھ کو منتقل کیا۔",
"When did Maharaja Hari Singh ascend the throne?":"مہاراجہ ہری سنگھ کب تخت نشین ہوئے؟","The last ruling Maharaja of J&K.":"جموں و کشمیر کے آخری حکمران مہاراجہ۔",
"Who signed the Instrument of Accession?":"دستاویزِ الحاق پر کس نے دستخط کیے؟",
"The Instrument of Accession of J&K to India was signed on…":"جموں و کشمیر کا بھارت سے الحاق کی دستاویز پر دستخط ہوئے…",
"Maharaja Hari Singh signed it on 26 October 1947.":"مہاراجہ ہری سنگھ نے 26 اکتوبر 1947 کو اس پر دستخط کیے۔",
"Signed by Maharaja Hari Singh.":"مہاراجہ ہری سنگھ کے دستخط شدہ۔","Acceding J&K to India.":"جموں و کشمیر کا بھارت سے الحاق۔",
"26 October 1947, by Maharaja Hari Singh.":"26 اکتوبر 1947، مہاراجہ ہری سنگھ کی طرف سے۔",
"When did J&K become a Union Territory?":"جموں و کشمیر کب مرکز کے زیرِ انتظام علاقہ بنا؟",
"When did Jammu & Kashmir become a Union Territory?":"جموں و کشمیر کب مرکز کے زیرِ انتظام علاقہ بنا؟",
"The J&K Reorganisation Act took effect on 31 October 2019.":"جموں و کشمیر تنظیمِ نو ایکٹ 31 اکتوبر 2019 کو نافذ ہوا۔",
"Union Territory on 31 October 2019":"31 اکتوبر 2019 کو مرکز کے زیرِ انتظام علاقہ",
"Under the J&K Reorganisation Act, 2019.":"جموں و کشمیر تنظیمِ نو ایکٹ 2019 کے تحت۔",
"Who was the first Lieutenant Governor of J&K UT?":"جموں و کشمیر مرکز کے زیرِ انتظام علاقے کے پہلے لیفٹیننٹ گورنر کون تھے؟",
"Girish Chandra Murmu took charge on 31 October 2019.":"گریش چندر مرمو نے 31 اکتوبر 2019 کو عہدہ سنبھالا۔",
"In double-entry bookkeeping, every debit has a corresponding…":"دوہری اندراج بک کیپنگ میں، ہر ڈیبٹ کا متعلقہ ہوتا ہے…",
"Every debit has an equal and opposite credit, the core of double entry.":"ہر ڈیبٹ کا برابر اور مخالف کریڈٹ ہوتا ہے، دوہرے اندراج کا مرکز۔",
"Which of these is an input device?":"ان میں سے کون سا ان پٹ آلہ ہے؟",
"Choose the correctly spelt word:":"درست املا والا لفظ چنیں:","“Occasion”, double c, single s.":"”Occasion“، دوہرا c، اکیلا s۔",
"If 2, 6, 12, 20, … what comes next?":"اگر 2، 6، 12، 20، … تو اگلا کیا آئے گا؟",
"For a cantilever beam with a point load at the free end, the bending moment at the free end is…":"آزاد سرے پر نقطہ بوجھ والے کینٹی لیور بیم کے لیے، آزاد سرے پر جھکاؤ کا مومنٹ ہے…",
"Moment is zero at a free end and maximum at the fixed support, a JE Civil staple.":"آزاد سرے پر مومنٹ صفر اور ثابت سہارے پر زیادہ سے زیادہ ہوتا ہے، JE سول کا اہم نکتہ۔",
"Equal to the fixed-end moment":"ثابت سرے کے مومنٹ کے برابر","Equal to the load × span ÷ 2":"بوجھ × اسپین ÷ 2 کے برابر",
"Census was in 2011":"مردم شماری 2011 میں ہوئی تھی","82.5° East":"82.5° مشرق","newton":"نیوٹن","RAM":"RAM","Space":"اسپیس","CC":"CC",
"Correct, that is the answer examiners reward":"درست، یہی وہ جواب ہے جس پر ممتحن نمبر دیتے ہیں",
"Not quite, the highlighted answer is the one to remember":"بالکل نہیں، نمایاں جواب وہی ہے جو یاد رکھنا ہے",
"✓ Correct, every question ships with an explanation like this":"✓ درست، ہر سوال کے ساتھ ایسی وضاحت آتی ہے",
"✗ Not quite, the correct answer is highlighted":"✗ بالکل نہیں، درست جواب نمایاں ہے","✓ Correct.":"✓ درست۔",
/* toasts and dynamic messages */
"Bookmark removed":"بک مارک ہٹا دیا گیا","✓ Bookmarked":"✓ بک مارک ہو گیا",
"Bookmarked, it joins your Revise queue":"بک مارک ہو گیا، یہ آپ کی دہرائی قطار میں شامل ہو گیا",
"Bookmarked, log in to save it to your Revise queue":"بک مارک ہو گیا، اسے اپنی دہرائی قطار میں محفوظ کرنے کے لیے لاگ اِن کریں",
"Notify-me removed":"اطلاع ہٹا دی گئی","Notify-me is on, we will WhatsApp you when it opens":"اطلاع آن ہے، جب یہ کھلے گا تو ہم واٹس ایپ کریں گے",
"✓ Notify me, on":"✓ مجھے اطلاع دیں، آن ہے","Reminder set · WhatsApp ping before it starts":"یاد دہانی مقرر ہو گئی · شروع ہونے سے پہلے واٹس ایپ پیغام آئے گا",
"Reminder set, we’ll ping you on WhatsApp before it starts":"یاد دہانی مقرر ہو گئی، شروع ہونے سے پہلے ہم واٹس ایپ پر پیغام بھیجیں گے",
"Reminder removed":"یاد دہانی ہٹا دی گئی","Reminder off":"یاد دہانی آف ہے","Reminder on":"یاد دہانی آن ہے",
"See Exam updates for the official notice":"سرکاری اطلاع کے لیے امتحانی اپڈیٹس دیکھیں",
"Opens with the series (₹99) or PRO, the first 3 tests are already free":"سیریز (₹99) یا پرو کے ساتھ کھلتا ہے، پہلے 3 ٹیسٹ پہلے سے مفت ہیں",
"Profile saved":"پروفائل محفوظ ہو گئی","Notes saved for this lesson":"اس سبق کے نوٹس محفوظ ہو گئے",
"Write a note first, then save":"پہلے نوٹ لکھیں، پھر محفوظ کریں","Lesson notes PDF downloaded":"سبق کے نوٹس کی PDF ڈاؤن لوڈ ہو گئی",
"Download PDF":"PDF ڈاؤن لوڈ کریں","Config copied":"کنفگ کاپی ہو گئی","Guide downloaded":"رہنما ڈاؤن لوڈ ہو گئی",
"Copy did not work here":"یہاں کاپی کام نہیں کی","Link coming soon":"لنک جلد آ رہا ہے",
"Invite link copied, friends who join earn you both":"دعوت لنک کاپی ہو گیا، شامل ہونے والے دوست آپ دونوں کو کمائی دیں گے",
"Invite message copied, paste it anywhere to share":"دعوت پیغام کاپی ہو گیا، شیئر کرنے کے لیے کہیں بھی چسپاں کریں",
"Referral code copied ·":"حوالہ کوڈ کاپی ہو گیا ·","Deck shuffled":"ڈیک ملا جلا کر دیا گیا",
"Captions on":"کیپشن آن ہیں","Captions off":"کیپشن آف ہیں","Playback speed":"چلانے کی رفتار",
"Fullscreen is not available in this browser":"اس براؤزر میں فل اسکرین دستیاب نہیں ہے",
"Camera on, centre the QR in the frame, or enter the code instead.":"کیمرہ آن ہے، QR کو فریم کے بیچ میں رکھیں، یا اس کے بجائے کوڈ درج کریں۔",
"Camera unavailable, enter the code instead.":"کیمرہ دستیاب نہیں، اس کے بجائے کوڈ درج کریں۔",
"Enter your class code.":"اپنا کلاس کوڈ درج کریں۔","Enter a code or scan the QR":"کوڈ درج کریں یا QR اسکین کریں",
"Please enter your name.":"براہ کرم اپنا نام درج کریں۔","Enter your name.":"اپنا نام درج کریں۔",
"Enter your full name to save.":"محفوظ کرنے کے لیے اپنا پورا نام درج کریں۔","Enter your password.":"اپنا پاس ورڈ درج کریں۔",
"Password must be at least 8 characters.":"پاس ورڈ کم از کم 8 حروف کا ہونا چاہیے۔",
"Enter a valid email address.":"درست ای میل پتہ درج کریں۔","Enter a valid 10-digit mobile number or email address.":"درست 10 ہندسوں کا موبائل نمبر یا ای میل پتہ درج کریں۔",
"That email does not look complete, check it and save again.":"یہ ای میل مکمل نہیں لگتا، جانچ کر دوبارہ محفوظ کریں۔",
"That code does not look right. Codes start with JK, check it and try again, or sign up without one.":"یہ کوڈ درست نہیں لگتا۔ کوڈ JK سے شروع ہوتے ہیں، جانچ کر دوبارہ کوشش کریں، یا اس کے بغیر سائن اپ کریں۔",
"That is your own code, a friend's code earns you both coins.":"یہ آپ کا اپنا کوڈ ہے، دوست کا کوڈ آپ دونوں کو سکے دیتا ہے۔",
"Enter a friend's code first, or sign up without one, it is optional.":"پہلے دوست کا کوڈ درج کریں، یا اس کے بغیر سائن اپ کریں، یہ اختیاری ہے۔",
"Fix or clear the referral code, then create your account.":"حوالہ کوڈ ٹھیک کریں یا صاف کریں، پھر اپنا اکاؤنٹ بنائیں۔",
"Account created, welcome to JKEXAM,":"اکاؤنٹ بن گیا، JKEXAM میں خوش آمدید،","Logged in, welcome to JKEXAM":"لاگ اِن ہو گیا، JKEXAM میں خوش آمدید",
"Logged out, sign in again to save progress":"لاگ آؤٹ ہو گیا، پیش رفت محفوظ کرنے کے لیے دوبارہ سائن اِن کریں",
"Exam cleared":"امتحان صاف کر دیا گیا","Series updated":"سیریز تازہ ہو گئی","Series and PYQs updated":"سیریز اور پچھلے سال کے سوالات تازہ ہو گئے",
"PYQs updated for this exam":"اس امتحان کے لیے پچھلے سال کے سوالات تازہ ہو گئے",
"Showing all J&K exams":"جموں و کشمیر کے تمام امتحانات دکھائے جا رہے ہیں",
"Exam alerts on, one WhatsApp per official notice for your exam":"امتحانی اطلاعات آن ہیں، آپ کے امتحان کی ہر سرکاری اطلاع پر ایک واٹس ایپ",
"Exam alerts off":"امتحانی اطلاعات آف ہیں","✓ Exam alerts on · WhatsApp":"✓ امتحانی اطلاعات آن ہیں · واٹس ایپ",
"Marked for review, purple in the palette":"نظرثانی کے لیے نشان زدہ، پیلیٹ میں جامنی","Mark removed":"نشان ہٹا دیا گیا",
"Response cleared":"جواب صاف کر دیا گیا","Time up, submit to see your result":"وقت ختم، نتیجہ دیکھنے کے لیے جمع کریں",
"Submitted, analysis, rank and weak topics ready":"جمع ہو گیا، تجزیہ، رینک اور کمزور موضوعات تیار ہیں",
"Submitted, log in to see your analysis, rank and weak topics":"جمع ہو گیا، اپنا تجزیہ، رینک اور کمزور موضوعات دیکھنے کے لیے لاگ اِن کریں",
"Full analysis, rank & weak topics are ready":"مکمل تجزیہ، رینک اور کمزور موضوعات تیار ہیں",
"Marked known, log in to save your spaced-repetition schedule":"آتا ہے نشان لگ گیا، اپنا وقفے وقفے سے دہرائی شیڈول محفوظ کرنے کے لیے لاگ اِن کریں",
"Back in tomorrow’s queue, no shame, that is the system":"کل کی قطار میں واپس، کوئی شرم نہیں، یہی نظام ہے",
"Perfect run, every card spaces out to 3 days.":"کامل کارکردگی، ہر کارڈ 3 دن کے وقفے پر چلا گیا۔",
"Deck complete, log in to save it to your revise queue":"ڈیک مکمل ہو گیا، اسے اپنی دہرائی قطار میں محفوظ کرنے کے لیے لاگ اِن کریں",
"Log in to save this deck to your revise queue and spaced-repetition schedule.":"اس ڈیک کو اپنی دہرائی قطار اور وقفے وقفے سے دہرائی شیڈول میں محفوظ کرنے کے لیے لاگ اِن کریں۔",
"Marked as read, topic mastery":"پڑھا ہوا نشان لگ گیا، موضوع کی مہارت",
"Marked as read, log in to save it and track mastery":"پڑھا ہوا نشان لگ گیا، اسے محفوظ کرنے اور مہارت دیکھنے کے لیے لاگ اِن کریں",
"Already marked read, mastery is up to date":"پہلے سے پڑھا ہوا نشان ہے، مہارت تازہ ہے",
"Already marked read, log in to save your progress":"پہلے سے پڑھا ہوا نشان ہے، اپنی پیش رفت محفوظ کرنے کے لیے لاگ اِن کریں",
"Marked for revision, log in to save it to your queue":"دہرائی کے لیے نشان زدہ، اسے اپنی قطار میں محفوظ کرنے کے لیے لاگ اِن کریں",
"Progress saved, try the practice quiz to lock it in":"پیش رفت محفوظ ہو گئی، اسے پکا کرنے کے لیے مشقی کوئز آزمائیں",
"Next step: attempt the practice quiz, then a free FAA mock.":"اگلا قدم: مشقی کوئز دیں، پھر مفت FAA ماک۔",
"Log in to buy, your coins apply at checkout":"خریدنے کے لیے لاگ اِن کریں، چیک آؤٹ پر آپ کے سکے لاگو ہوتے ہیں",
"Pay fully with coins":"مکمل ادائیگی سکوں سے کریں","Coins used ·":"استعمال شدہ سکے ·","Use coins at checkout":"چیک آؤٹ پر سکے استعمال کریں",
"No coins yet, invite friends from your Profile to earn":"ابھی سکے نہیں، کمانے کے لیے اپنی پروفائل سے دوستوں کو بلائیں",
"Friend joined with your code":"دوست آپ کے کوڈ سے شامل ہوا","Welcome bonus, you joined with JKFRIEND50":"خوش آمدید بونس، آپ JKFRIEND50 سے شامل ہوئے",
"Dark reader on, easier at night":"ڈارک قاری آن ہے، رات کو آسان ہے","Light reader on":"لائٹ قاری آن ہے",
"Dark topic reader on, open any topic note to see it":"ڈارک موضوع قاری آن ہے، دیکھنے کے لیے کوئی موضوع نوٹ کھولیں",
"Dark topic reader off":"ڈارک موضوع قاری آف ہے","System default":"سسٹم ڈیفالٹ","◐ System":"◐ سسٹم","Deep blue":"گہرا نیلا",
"✓ Applied":"✓ لاگو ہو گیا","✓ Mastered":"✓ مہارت حاصل ہو گئی","Needs work":"کام کی ضرورت ہے",
"Moved back to to-do":"واپس کرنے والے کاموں میں منتقل ہو گیا","Enlarge diagram":"خاکہ بڑا کریں",
"That exam is Coming soon, no series yet. Tap Notify me and we will WhatsApp you when it opens":"وہ امتحان جلد آ رہا ہے، ابھی کوئی سیریز نہیں۔ ”مجھے اطلاع دیں“ دبائیں، جب یہ کھلے گا تو ہم واٹس ایپ کریں گے",
"We will open it when its tests are ready, not before.":"جب اس کے ٹیسٹ تیار ہوں گے تب کھولیں گے، اس سے پہلے نہیں۔",
"New here? Create an account and add a referral code to earn coins.":"یہاں نئے ہیں؟ اکاؤنٹ بنائیں اور سکے کمانے کے لیے حوالہ کوڈ لکھیں۔",
"Already have an account?":"پہلے سے اکاؤنٹ ہے؟","Reset your password":"اپنا پاس ورڈ ری سیٹ کریں","Send reset link":"ری سیٹ لنک بھیجیں",
"New job notifications":"نئی ملازمت کی اطلاعات","Fresh JKSSB / JKPSC advertisements":"تازہ JKSSB / JKPSC اشتہارات",
"Admit card":"ایڈمٹ کارڈ","Exam date":"امتحان کی تاریخ","Result, cut-off and selection lists":"نتیجہ، کٹ آف اور انتخاب فہرستیں",
"OMR / CBT dates for your chosen exam":"آپ کے منتخب امتحان کی OMR / CBT تاریخیں",
"Carry your admit card and a valid photo ID. Reach the centre 45 minutes early.":"اپنا ایڈمٹ کارڈ اور درست تصویری شناخت ساتھ لائیں۔ مرکز پر 45 منٹ پہلے پہنچیں۔",
"Check your category, documents and fee status on the application portal before submitting.":"جمع کرنے سے پہلے درخواست پورٹل پر اپنا زمرہ، دستاویزات اور فیس کی حیثیت جانچیں۔",
"No admit card notice right now. When JKSSB or JKPSC releases one, it will appear here with the download date.":"ابھی ایڈمٹ کارڈ کی کوئی اطلاع نہیں۔ جب JKSSB یا JKPSC جاری کرے گا تو ڈاؤن لوڈ تاریخ کے ساتھ یہاں آئے گی۔",
"No result declared right now. Declared results will appear here with the official notice.":"ابھی کوئی نتیجہ اعلان نہیں ہوا۔ اعلان شدہ نتائج سرکاری اطلاع کے ساتھ یہاں آئیں گے۔",
"No open notice for your exam right now. Turn on alerts and the next one reaches you first.":"ابھی آپ کے امتحان کے لیے کوئی کھلی اطلاع نہیں۔ اطلاعات آن کریں، اگلی اطلاع سب سے پہلے آپ تک پہنچے گی۔",
"Filtered to your exam, from official notices.":"آپ کے امتحان کے مطابق چھانٹی گئی، سرکاری اطلاعات سے۔",
"All notices, nearest date first":"تمام اطلاعات، قریب ترین تاریخ پہلے",
"Select your exam and its notices come first.":"اپنا امتحان منتخب کریں، اس کی اطلاعات پہلے آئیں گی۔",
"Select an exam to filter updates to it.":"اپڈیٹس کو اسی تک محدود کرنے کے لیے امتحان منتخب کریں۔",
"No updates match your search. Try a different word.":"آپ کی تلاش سے کوئی اپڈیٹ نہیں ملتی۔ کوئی اور لفظ آزمائیں۔",
"Last date to apply, 458 posts in PWD and Jal Shakti":"درخواست کی آخری تاریخ، PWD اور جل شکتی میں 458 اسامیاں",
"SI Telecommunication OMR written examination":"SI ٹیلی کمیونیکیشن OMR تحریری امتحان",
"J&K state-wide mock test · open until 8 PM":"جموں و کشمیر بھر کا ماک ٹیسٹ · رات 8 بجے تک کھلا",
"WhatsApp at 7:00 AM":"صبح 7:00 بجے واٹس ایپ","30 minutes before a joined test":"شامل ٹیسٹ سے 30 منٹ پہلے",
"Live test reminders":"لائیو ٹیسٹ یاد دہانیاں","Daily quiz reminder":"روزانہ کوئز یاد دہانی","Exam alerts":"امتحانی اطلاعات",
/* attributes: placeholders, aria labels, titles */
"Search exams…":"امتحانات تلاش کریں…","Search exams":"امتحانات تلاش کریں","Search tests…":"ٹیسٹ تلاش کریں…",
"Search tests":"ٹیسٹ تلاش کریں","Search test series":"ٹیسٹ سیریز تلاش کریں","Search series, exams…":"سیریز، امتحانات تلاش کریں…",
"Search notes, topics, subjects…":"نوٹس، موضوعات، مضامین تلاش کریں…","Search notes and topics":"نوٹس اور موضوعات تلاش کریں",
"Search courses":"کورسز تلاش کریں","Search exam updates":"امتحانی اپڈیٹس تلاش کریں","Search notices, exams, boards":"اطلاعات، امتحانات، بورڈ تلاش کریں",
"Search JKEXAM":"JKEXAM تلاش کریں","Search tests, exams and pages":"ٹیسٹ، امتحانات اور صفحات تلاش کریں",
"Search tests, subjects, exams…":"ٹیسٹ، مضامین، امتحانات تلاش کریں…","Search FAA, JKPSC, foundation…":"FAA، JKPSC، بنیاد تلاش کریں…",
"Search JKSSB, JKP, JKPSC…":"JKSSB، JKP، JKPSC تلاش کریں…","Type a test, exam, subject or page":"ٹیسٹ، امتحان، مضمون یا صفحہ لکھیں",
"Type your question…":"اپنا سوال لکھیں…","Your name":"آپ کا نام","e.g. Aaqib Dar":"مثلاً عاقب ڈار",
"10-digit mobile or email":"10 ہندسوں کا موبائل یا ای میل","Your password":"آپ کا پاس ورڈ",
"Write your notes here…":"اپنے نوٹس یہاں لکھیں…","Tell us what happened, test name, date and payment details help us solve it faster.":"بتائیں کیا ہوا، ٹیسٹ کا نام، تاریخ اور ادائیگی کی تفصیل اسے جلد حل کرنے میں مدد کرتی ہے۔",
"Close":"بند کریں","Close login":"لاگ اِن بند کریں","Close search":"تلاش بند کریں","Close filters":"فلٹرز بند کریں",
"Close exam selector":"امتحان انتخاب بند کریں","Close checkout":"چیک آؤٹ بند کریں","Close quiz":"کوئز بند کریں",
"Close scanner":"اسکینر بند کریں","Close help chat":"مدد چیٹ بند کریں","Close enlarged diagram":"بڑا خاکہ بند کریں",
"Change theme":"تھیم بدلیں","Theme":"تھیم","Main navigation":"مرکزی نیویگیشن","Breadcrumb":"راستہ",
"Account":"اکاؤنٹ","Account menu":"اکاؤنٹ مینو","Open account menu":"اکاؤنٹ مینو کھولیں","Open profile":"پروفائل کھولیں",
"No exam selected":"کوئی امتحان منتخب نہیں","Clear selection and show all exams":"انتخاب صاف کریں اور تمام امتحانات دکھائیں",
"Filter tests":"ٹیسٹ فلٹر کریں","Filter series by exam":"امتحان کے لحاظ سے سیریز فلٹر کریں",
"Filter courses by category":"زمرے کے لحاظ سے کورسز فلٹر کریں","Filter subjects":"مضامین فلٹر کریں",
"Filter subjects by mastery":"مہارت کے لحاظ سے مضامین فلٹر کریں","Filter attempts by type":"قسم کے لحاظ سے کوششیں فلٹر کریں",
"Filter updates":"اپڈیٹس فلٹر کریں","Sort tests":"ٹیسٹ ترتیب دیں","Sort series":"سیریز ترتیب دیں","Sort attempts":"کوششیں ترتیب دیں",
"Search results":"تلاش کے نتائج","Exam countdown":"امتحان کی الٹی گنتی","Question palette":"سوالات کا پیلیٹ",
"Question and options":"سوال اور اختیارات","Test sections":"ٹیسٹ کے حصے","Time left":"باقی وقت",
"Mark for review":"نظرثانی کے لیے نشان لگائیں","Mark as read":"پڑھا ہوا نشان لگائیں","Bookmark this topic":"اس موضوع کو بک مارک کریں",
"Decrease text size":"متن کا سائز کم کریں","Increase text size":"متن کا سائز بڑھائیں","Text size":"متن کا سائز",
"Flashcard, tap or press Space to flip":"فلیش کارڈ، پلٹنے کے لیے دبائیں یا اسپیس دبائیں","Shuffle deck":"ڈیک ملا جلا کریں",
"Join a class quiz with a code or QR":"کوڈ یا QR سے کلاس کوئز میں شامل ہوں","Join with a code":"کوڈ سے شامل ہوں",
"Join by scanning a QR code":"QR کوڈ اسکین کر کے شامل ہوں","Join steps":"شامل ہونے کے مراحل","Class lobby":"کلاس لابی",
"Six-character class code":"چھ حروف کا کلاس کوڈ","Camera preview for QR scanning":"QR اسکین کے لیے کیمرہ جھلک",
"Help chat":"مدد چیٹ","JKEXAM help chat":"JKEXAM مدد چیٹ","Quick actions":"فوری اقدامات","Plan":"پلان",
"Play the foundation lesson":"بنیادی سبق چلائیں","Play the live foundation lesson":"لائیو بنیادی سبق چلائیں",
"Watch in fullscreen":"فل اسکرین میں دیکھیں","Toggle captions":"کیپشن آن/آف کریں","Change playback speed":"چلانے کی رفتار بدلیں",
"Seek in the foundation lesson":"بنیادی سبق میں آگے پیچھے کریں","Next chapter":"اگلا باب","Previous chapter":"پچھلا باب",
"Lesson panels":"سبق کے پینل","Enlarged diagram":"بڑا خاکہ","Contents":"فہرست","On this page":"اس صفحے پر",
"Daily knowledge capsule":"روزانہ علمی کیپسول","Free taster quiz":"مفت آزمائشی کوئز","Syllabus by exam":"امتحان کے لحاظ سے نصاب",
"PYQ Vault, previous-year papers":"پچھلے پرچوں کا ذخیرہ، پچھلے سال کے پرچے","No previous-year papers yet":"ابھی پچھلے سال کے پرچے نہیں",
"Exam results":"امتحانی نتائج","Featured on JKEXAM":"JKEXAM پر نمایاں","JKEXAM on social media":"سوشل میڈیا پر JKEXAM",
"JKEXAM Coins and referral":"JKEXAM سکے اور حوالہ","Get the JKEXAM app on Google Play":"گوگل پلے پر JKEXAM ایپ حاصل کریں",
"Download the JKEXAM app on the App Store":"ایپ اسٹور پر JKEXAM ایپ ڈاؤن لوڈ کریں",
"Instagram @jkexam (opens in a new tab)":"انسٹاگرام @jkexam (نئے ٹیب میں کھلتا ہے)",
"YouTube @jkexams (opens in a new tab)":"یوٹیوب @jkexams (نئے ٹیب میں کھلتا ہے)",
"Pause auto-play":"خودکار چلنا روکیں","Play auto-play":"خودکار چلنا شروع کریں","Dismiss this notification":"یہ اطلاع ہٹائیں",
"Remind me about the daily quiz":"روزانہ کوئز کی یاد دہانی کرائیں","Remind me about the sectional":"سیکشنل کی یاد دہانی کرائیں",
"Remind me about SI Telecom sectional":"SI ٹیلی کام سیکشنل کی یاد دہانی کرائیں",
"Remind me about J&K GK marathon":"جموں و کشمیر عمومی معلومات میراتھن کی یاد دہانی کرائیں",
"Browse study notes":"مطالعاتی نوٹس دیکھیں","Start a free test from this series":"اس سیریز سے مفت ٹیسٹ شروع کریں",
"Start reading Dogra period free":"ڈوگرا دور مفت پڑھنا شروع کریں","Resume reading Dogra period":"ڈوگرا دور پڑھنا جاری رکھیں",
"Resume the foundation lesson":"بنیادی سبق جاری رکھیں","Back to Study":"مطالعے پر واپس جائیں",
"Enrol in the JKSSB FAA Foundation Course":"JKSSB FAA بنیادی کورس میں داخلہ لیں",
"Watch the JKSSB FAA foundation lesson":"JKSSB FAA بنیادی سبق دیکھیں","More lessons coming soon, locked":"مزید اسباق جلد آ رہے ہیں، مقفل",
"Use coins at checkout":"چیک آؤٹ پر سکے استعمال کریں","Send message":"پیغام بھیجیں",
"Illustration of Dal Lake with a shikara and snow-capped Pir Panjal mountains":"شکارے اور برف پوش پیر پنجال پہاڑوں کے ساتھ ڈل جھیل کی تصویر",
"Illustration of Dal Lake with a shikara, houseboats and snow-capped Pir Panjal mountains at dusk":"شام کے وقت شکارے، ہاؤس بوٹس اور برف پوش پیر پنجال پہاڑوں کے ساتھ ڈل جھیل کی تصویر",
};
/* Phrase rules for templated strings: test titles, counts, meta lines.
   Applied longest-first on word boundaries, after exact lookup. */
var UR_PHRASES=[
["Finance Accounts Assistant","فنانس اکاؤنٹس اسسٹنٹ"],["SI Telecommunication","SI ٹیلی کمیونیکیشن"],
["Junior Assistant","جونیئر اسسٹنٹ"],["Jr Assistant","جونیئر اسسٹنٹ"],["Stock Assistant","اسٹاک اسسٹنٹ"],
["JKP Constable","JKP کانسٹیبل"],["SI Telecom","SI ٹیلی کام"],["JE Civil","JE سول"],["Supervisor","سپروائزر"],
["J&K Police","جموں و کشمیر پولیس"],["Jammu & Kashmir","جموں و کشمیر"],["J&K GK","جموں و کشمیر عمومی معلومات"],
["J&K","جموں و کشمیر"],["JKSSB","JKSSB"],["JKPSC","JKPSC"],
["Complete Mock Series","مکمل ماک سیریز"],["Mock Series","ماک سیریز"],["Full Mock Test","مکمل ماک ٹیسٹ"],
["Mock Test","ماک ٹیسٹ"],["Full mocks","مکمل ماک ٹیسٹ"],["Full mock","مکمل ماک"],["full mocks","مکمل ماک ٹیسٹ"],
["full mock","مکمل ماک"],["Previous Year Paper","پچھلے سال کا پرچہ"],["Previous-year papers","پچھلے سال کے پرچے"],
["Previous-year questions","پچھلے سال کے سوالات"],["previous-year papers","پچھلے سال کے پرچے"],
["previous-year questions","پچھلے سال کے سوالات"],["PYQ papers","پچھلے سال کے پرچے"],["PYQ paper","پچھلے سال کا پرچہ"],
["PYQ Vault","پچھلے پرچوں کا ذخیرہ"],["PYQs","پچھلے سال کے سوالات"],["PYQ","پچھلے سال کا پرچہ"],
["Foundation Course","بنیادی کورس"],["foundation lesson","بنیادی سبق"],["Foundation lesson","بنیادی سبق"],
["Computer Fundamentals","کمپیوٹر کی بنیادیات"],["General Knowledge","عمومی معلومات"],["Current affairs","حالاتِ حاضرہ"],
["Current Affairs","حالاتِ حاضرہ"],["Strength of Materials","مواد کی مضبوطی"],["Building Materials","تعمیراتی مواد"],
["Accountancy","اکاؤنٹنسی"],["Reasoning","استدلال"],["Surveying","سروے"],["History","تاریخ"],["Geography","جغرافیہ"],
["Polity","سیاسیات"],["Economy","معیشت"],["Culture","ثقافت"],["Maths","ریاضی"],["Science","سائنس"],
["English","انگریزی"],["Urdu","اردو"],["Eng","انگریزی"],
["detailed solutions","تفصیلی حل"],["Detailed solutions","تفصیلی حل"],["solutions included","حل شامل ہے"],
["solutions explained","حل کی وضاحت"],["subject-wise solutions","مضمون وار حل"],
["rank & percentile","رینک اور پرسنٹائل"],["Rank & percentile","رینک اور پرسنٹائل"],
["negative marking","منفی نمبر"],["per wrong answer","ہر غلط جواب پر"],["per wrong","ہر غلط پر"],
["OMR pattern","OMR پیٹرن"],["exam pattern","امتحانی پیٹرن"],["weak topics","کمزور موضوعات"],["weak topic","کمزور موضوع"],
["Weak topics","کمزور موضوعات"],["flashcard decks","فلیش کارڈ ڈیک"],["flashcards","فلیش کارڈز"],["flashcard","فلیش کارڈ"],
["study notes","مطالعاتی نوٹس"],["topic-wise","موضوع وار"],["subject-wise","مضمون وار"],
["sectionals","سیکشنل ٹیسٹ"],["Sectionals","سیکشنل ٹیسٹ"],["sectional","سیکشنل"],["Sectional","سیکشنل"],
["questions","سوالات"],["question","سوال"],["attempts","کوششیں"],["attempt","کوشش"],
["subjects","مضامین"],["subject","مضمون"],["topics","موضوعات"],["topic","موضوع"],
["chapters","ابواب"],["chapter","باب"],["lessons","اسباق"],["lesson","سبق"],
["decks","ڈیک"],["deck","ڈیک"],["cards","کارڈ"],["card","کارڈ"],["notes","نوٹس"],["note","نوٹ"],
["tests","ٹیسٹ"],["test","ٹیسٹ"],["series","سیریز"],["courses","کورسز"],["course","کورس"],
["papers","پرچے"],["paper","پرچہ"],["marks","نمبر"],["minutes","منٹ"],["minute","منٹ"],["min","منٹ"],
["days","دن"],["day","دن"],["weeks","ہفتے"],["week","ہفتہ"],["months","مہینے"],["month","مہینہ"],
["years","سال"],["year","سال"],["hours","گھنٹے"],["hour","گھنٹہ"],["hrs","گھنٹے"],
["free","مفت"],["Free","مفت"],["live","لائیو"],["Live","لائیو"],["each","ہر ایک"],["total","کل"],["Total","کل"],
["included","شامل ہے"],["remaining","باقی"],["selected","منتخب"],["chosen","منتخب"],["your","آپ کا"],["Your","آپ کا"],
["today","آج"],["Today","آج"],["tomorrow","کل"],["yesterday","کل"],["daily","روزانہ"],["Daily","روزانہ"],
["weekly","ہفتہ وار"],["new","نیا"],["New","نیا"],["first","پہلا"],["last","آخری"],["next","اگلا"],["Next","اگلا"],
["more","مزید"],["More","مزید"],["all","تمام"],["All","تمام"],["every","ہر"],["Every","ہر"],
["with","کے ساتھ"],["without","کے بغیر"],["for","کے لیے"],["from","سے"],["into","میں"],["after","کے بعد"],
["before","سے پہلے"],["until","تک"],["per","فی"],["and","اور"],["or","یا"],["in","میں"],["on","پر"],["to","کو"],["of","کا"],["the",""],
["January","جنوری"],["February","فروری"],["March","مارچ"],["April","اپریل"],["May","مئی"],["June","جون"],
["July","جولائی"],["August","اگست"],["September","ستمبر"],["October","اکتوبر"],["November","نومبر"],["December","دسمبر"],
["Jan","جنوری"],["Feb","فروری"],["Mar","مارچ"],["Apr","اپریل"],["Jun","جون"],["Jul","جولائی"],["Aug","اگست"],
["Sep","ستمبر"],["Oct","اکتوبر"],["Nov","نومبر"],["Dec","دسمبر"],
["Monday","پیر"],["Tuesday","منگل"],["Wednesday","بدھ"],["Thursday","جمعرات"],["Friday","جمعہ"],["Saturday","ہفتہ"],["Sunday","اتوار"],
["AM","صبح"],["PM","شام"],["WhatsApp","واٹس ایپ"],["Google","گوگل"],["Apple","ایپل"],["Instagram","انسٹاگرام"],
["YouTube","یوٹیوب"],["Telegram","ٹیلی گرام"],["PRO Pass","پرو پاس"],["PRO","پرو"],["coins","سکے"],["coin","سکہ"],
["streak","سلسلہ"],["mastery","مہارت"],["syllabus","نصاب"],["Syllabus","نصاب"],["dashboard","ڈیش بورڈ"],["Dashboard","ڈیش بورڈ"],
["profile","پروفائل"],["Profile","پروفائل"],["updates","اپڈیٹس"],["Updates","اپڈیٹس"],["exam","امتحان"],["Exam","امتحان"],["exams","امتحانات"],
["admit card","ایڈمٹ کارڈ"],["Admit card","ایڈمٹ کارڈ"],["admit cards","ایڈمٹ کارڈ"],["results","نتائج"],["result","نتیجہ"],
["rank","رینک"],["score","اسکور"],["accuracy","درستگی"],["attempted","کوشش کی گئی"],["answered","جواب دیا گیا"],
["bookmarks","بک مارکس"],["bookmark","بک مارک"],["revision","دہرائی"],["Revise","دہرائی"],["revise","دہرائی"],
["practice","مشق"],["Practice","مشق"],["quiz","کوئز"],["Quiz","کوئز"],["class","کلاس"],["Class","کلاس"],
["library","لائبریری"],["Library","لائبریری"],["catalogue","فہرست"],["attempt","کوشش"],
["coming soon","جلد آ رہا ہے"],["Coming soon","جلد آ رہا ہے"],["open","کھلا"],["Open","کھولیں"],["closed","بند"],["locked","مقفل"],
["watch","دیکھیں"],["read","پڑھیں"],["Read","پڑھیں"],["start","شروع کریں"],["Start","شروع کریں"],
["download","ڈاؤن لوڈ"],["Download","ڈاؤن لوڈ"],["video","ویڈیو"],["Video","ویڈیو"],["audio","آڈیو"],
["Dogra","ڈوگرا"],["Maharaja","مہاراجہ"],["Hari Singh","ہری سنگھ"],["Gulab Singh","گلاب سنگھ"],["Kalhana","کلہن"],
["Rajatarangini","راج ترنگنی"],["Srinagar","سرینگر"],["Jammu","جموں"],["Kashmir","کشمیر"],["Dal","ڈل"],["Wular","ولر"],
["Chenab","چناب"],["Jhelum","جہلم"],["Lidder","لدر"],["Pir Panjal","پیر پنجال"],["Bandipora","بانڈی پورہ"],
["Sheikh Abdullah","شیخ عبداللہ"],["Lal Ded","لل دید"],["Ranbir Singh","رنبیر سنگھ"],["Pratap Singh","پرتاپ سنگھ"],
["Amritsar","امرتسر"],["Accession","الحاق"],["Treaty","معاہدہ"],["ascends","تخت نشین ہوئے"],["signed","دستخط ہوئے"],
["becomes a UT","مرکز کے زیرِ انتظام علاقہ بنا"],["Union Territory","مرکز کے زیرِ انتظام علاقہ"],
["Journal","جرنل"],["Ledger","لیجر"],["ledger","لیجر"],["journal","جرنل"],["articles","دفعات"],["Articles","دفعات"],
["definition","تعریف"],["definitions","تعریفیں"],["exception","استثنا"],["rule","اصول"],
["Aspirant","امیدوار"],["aspirants","امیدوار"],["students","طلبہ"],["student","طالب علم"],["teacher","استاد"],
["host","میزبان"],["lobby","لابی"],["code","کوڈ"],["link","لنک"],["page","صفحہ"],["pages","صفحات"],
["search","تلاش"],["Search","تلاش"],["filter","فلٹر"],["filters","فلٹرز"],["sort","ترتیب"],
["price","قیمت"],["Price","قیمت"],["payment","ادائیگی"],["refund","رقم واپسی"],["plan","پلان"],["Plan","پلان"],
["account","اکاؤنٹ"],["Account","اکاؤنٹ"],["password","پاس ورڈ"],["email","ای میل"],["mobile","موبائل"],["phone","فون"],
["name","نام"],["Name","نام"],["settings","ترتیبات"],["alerts","اطلاعات"],["notifications","اطلاعات"],
["help","مدد"],["support","معاونت"],["contact","رابطہ"],["about","ہمارے بارے میں"],["terms","شرائط"],["privacy","رازداری"],
["home","ہوم"],["Home","ہوم"],["study","مطالعہ"],["Study","مطالعہ"],
["Browse","دیکھیں"],["Computer","کمپیوٹر"],["entries","اندراجات"],["inside","کے اندر"],["set","سیٹ"],["morning","صبح"],["evening","شام"],["closes","بند ہوتا ہے"],["started","شروع ہوا"],["welcome","خوش آمدید"],["Welcome","خوش آمدید"],["Change","بدلیں"],["drill","مشق"],["preview","جھلک"],["only","صرف"],["mocks","ماک ٹیسٹ"],["mock","ماک"],["solutions","حل"],["Full","مکمل"],["Basics","بنیادیات"],["Vocabulary","ذخیرہ الفاظ"],["Dates","تاریخیں"],["dates","تاریخیں"],["period","دور"],["Diagram","خاکہ"],["diagram","خاکہ"],["Indian","بھارتی"],["Banking","بینکنگ"],["Defence","دفاع"],["Railways","ریلوے"],["Teaching","تدریس"],["countdown","الٹی گنتی"],["Continue","جاری رکھیں"],["Copy","کاپی کریں"],["config","کنفگ"],["Find","تلاش کریں"],["First","پہلا"],["Get","حاصل کریں"],["app","ایپ"],["slide","سلائیڈ"],["picker","انتخاب"],["Networks","نیٹ ورکس"],["Circuits","سرکٹ"],["Theory","نظریہ"],["Digital","ڈیجیٹل"],["Microprocessors","مائیکرو پروسیسر"],["Embedded","ایمبیڈڈ"],["Data","ڈیٹا"],["e-Governance","ای گورننس"],["current affairs","حالاتِ حاضرہ"],["last-week","آخری ہفتے کا"],["Last-week","آخری ہفتے کا"],["revision plan","دہرائی منصوبہ"],["ascends the throne","تخت نشین ہوئے"],["Instrument of Accession","دستاویزِ الحاق"],["becomes a Union Territory","مرکز کے زیرِ انتظام علاقہ بنا"],["becomes a UT","مرکز کے زیرِ انتظام علاقہ بنا"],["state-wide","ریاست بھر کا"],["State-wide","ریاست بھر کا"],["signup","سائن اپ"],["scores","اسکور"],["weak areas","کمزور حصے"],["next step","اگلا قدم"],["analysis","تجزیہ"],["balance","بیلنس"],["referral","حوالہ"],["toggle","سوئچ"],["summary","خلاصہ"],["Chapter summary","باب کا خلاصہ"],["core","بنیادی"],["Core","بنیادی"],["Cyber Security","سائبر سیکیورٹی"],["Electronics","الیکٹرانکس"],["Telecom","ٹیلی کام"],["Wireless","وائرلیس"],["Signals","سگنل"],["Math","ریاضی"],["General Economics","عمومی معاشیات"],["civil services","سول سروسز"],["official notice","سرکاری اطلاع"],["official","سرکاری"],["notices","اطلاعات"],["check","جانچیں"],["vault","ذخیرہ"],["chosen exam","منتخب امتحان"],["pattern","پیٹرن"],["explained","وضاحت کے ساتھ"],["queue","قطار"],["honestly","ایمانداری سے"],["judge","جانچیں"],["Flip","پلٹیں"],["flip","پلٹیں"],["leaderboard","درجہ بندی"],["band","گروپ"],["yet","ابھی"],["Prepare","تیاری کریں"],["Screen","اسکرین"],["best mock","بہترین ماک"],["known","آتا ہے"],["marked","نشان زدہ"],["still learning","ابھی سیکھ رہا ہوں"],["matching","سے ملتا"],["Daily current affairs","روزانہ حالاتِ حاضرہ"],["Dates, admit cards, results","تاریخیں، ایڈمٹ کارڈ، نتائج"],["Exam updates and dates","امتحانی اپڈیٹس اور تاریخیں"],["Find exam","امتحان تلاش کریں"],["Browse all 4 series","تمام 4 سیریز دیکھیں"],["Browse all exams","تمام امتحانات دیکھیں"],["Browse all free tests","تمام مفت ٹیسٹ دیکھیں"],["Browse all tests","تمام ٹیسٹ دیکھیں"],["Continue your test","اپنا ٹیسٹ جاری رکھیں"],["Currently preparing for","اس وقت تیاری کر رہے ہیں"],["Dashboard and countdown follow your exam","ڈیش بورڈ اور الٹی گنتی آپ کے امتحان کے مطابق ہیں"],["Free · closes 8:00 PM","مفت · رات 8:00 بجے بند ہوتا ہے"],["10 questions · new set every morning at 7 AM","10 سوالات · ہر صبح 7 بجے نیا سیٹ"],["10 questions, new set at 7 AM","10 سوالات، صبح 7 بجے نیا سیٹ"],["10-question drill","10 سوالات کی مشق"],["10-question weak-topic drill","10 سوالات کی کمزور موضوع مشق"],["Best quiz this week","اس ہفتے کا بہترین کوئز"],["First PYQ attempt","پچھلے سال کے پرچے کی پہلی کوشش"],["Full-subject sectionals","مکمل مضمون سیکشنل"],["Home, exam picker","ہوم، امتحان انتخاب"],["Test player","ٹیسٹ پلیئر"],["Tests, papers, notes and updates, pick where to start.","ٹیسٹ، پرچے، نوٹس اور اپڈیٹس، چنیں کہاں سے شروع کریں۔"],["Scheduled tests and today’s quiz, in one place.","مقررہ ٹیسٹ اور آج کا کوئز، ایک جگہ۔"],["Short sets per topic, with explanations after every answer.","فی موضوع مختصر سیٹ، ہر جواب کے بعد وضاحت کے ساتھ۔"],["Start with the definition, then the rule, then its named exception.","تعریف سے شروع کریں، پھر اصول، پھر اس کا نامزد استثنا۔"],["Core concepts, the ideas examiners repeat","بنیادی تصورات، وہ خیالات جو ممتحن دہراتے ہیں"],["Attempts, scores and analysis","کوششیں، اسکور اور تجزیہ"],["All your attempts, scores and weak areas, with one clear next step.","آپ کی تمام کوششیں، اسکور اور کمزور حصے، ایک واضح اگلے قدم کے ساتھ۔"],["Accountancy first, then GK, English and Computer basics.","پہلے اکاؤنٹنسی، پھر عمومی معلومات، انگریزی اور کمپیوٹر کی بنیادیات۔"],["Journal entries to final accounts, step by step","جرنل اندراجات سے حتمی کھاتوں تک، قدم بہ قدم"],["Free to read and flip, no signup needed to start","پڑھنا اور پلٹنا مفت، شروع کرنے کے لیے سائن اپ کی ضرورت نہیں"],["Free mocks, sectionals and PYQs are live for every JKSSB post above, start with a free test.","اوپر ہر JKSSB اسامی کے لیے مفت ماک، سیکشنل اور پچھلے سال کے سوالات لائیو ہیں، مفت ٹیسٹ سے شروع کریں۔"],["Log in to track mastery, weak topics and your streak for this topic.","اس موضوع کے لیے مہارت، کمزور موضوعات اور اپنا سلسلہ دیکھنے کے لیے لاگ اِن کریں۔"],["No subject in this band yet","ابھی اس گروپ میں کوئی مضمون نہیں"],["Not sure yet? Attempt a free mock first","ابھی یقین نہیں؟ پہلے مفت ماک دیں"],["Papers for your chosen exam will appear here as soon as they are added to the vault.","آپ کے منتخب امتحان کے پرچے ذخیرے میں شامل ہوتے ہی یہاں آئیں گے۔"],["Recent JKSSB papers in the exact exam pattern. Select your exam and its papers will load here.","بالکل امتحانی پیٹرن میں حالیہ JKSSB پرچے۔ اپنا امتحان منتخب کریں، اس کے پرچے یہاں لوڈ ہوں گے۔"],["Select your exam · Home, PYQs and series personalise instantly. Log in later to save progress.","اپنا امتحان منتخب کریں · ہوم، پچھلے سال کے سوالات اور سیریز فوراً ذاتی ہو جاتے ہیں۔ پیش رفت محفوظ کرنے کے لیے بعد میں لاگ اِن کریں۔"],["Select your exam, countdown, plan, PYQs and mastery personalise around it.","اپنا امتحان منتخب کریں، الٹی گنتی، منصوبہ، پچھلے سال کے سوالات اور مہارت اسی کے مطابق ذاتی ہو جاتے ہیں۔"],["Select your exam, your dashboard, PYQs and mastery will personalise around it.","اپنا امتحان منتخب کریں، آپ کا ڈیش بورڈ، پچھلے سال کے سوالات اور مہارت اسی کے مطابق ذاتی ہو جائیں گے۔"],["Spaced repetition picked today’s set from your weak topics, ten focused minutes beats an hour of rereading.","وقفے وقفے سے دہرائی نے آج کا سیٹ آپ کے کمزور موضوعات سے چنا، توجہ کے دس منٹ ایک گھنٹے کے دوبارہ پڑھنے سے بہتر ہیں۔"],["The schedule does the remembering, due flashcards, bookmarked questions and weak topics, in one queue.","یاد رکھنے کا کام شیڈول کرتا ہے، واجب فلیش کارڈز، بک مارک شدہ سوالات اور کمزور موضوعات، ایک قطار میں۔"],["The series for your selected exam. 3 free tests inside, start without signup.","آپ کے منتخب امتحان کی سیریز۔ اندر 3 مفت ٹیسٹ، سائن اپ کے بغیر شروع کریں۔"],["Timed sectionals in the real exam pattern, with subject-wise analysis.","اصل امتحانی پیٹرن میں وقت بند سیکشنل، مضمون وار تجزیے کے ساتھ۔"],["We will add them here as soon as they are in the vault. Select another exam and its papers will load here instead.","جیسے ہی وہ ذخیرے میں آئیں گے ہم یہاں شامل کر دیں گے۔ کوئی اور امتحان منتخب کریں، اس کے پرچے اس کے بجائے یہاں لوڈ ہوں گے۔"],["Weakest first in the revision queue · Computer Fundamentals needs work.","دہرائی قطار میں سب سے کمزور پہلے · کمپیوٹر کی بنیادیات پر کام کی ضرورت ہے۔"],["Worked examples, step by step","حل شدہ مثالیں، قدم بہ قدم"],["Your recommended tests, PYQs and weak topics are picked per exam.","آپ کے تجویز کردہ ٹیسٹ، پچھلے سال کے سوالات اور کمزور موضوعات ہر امتحان کے لحاظ سے چنے جاتے ہیں۔"],["112 tests · 64 free · full mocks, sectionals & PYQs, the filter panel stays with you as you scroll.","112 ٹیسٹ · 64 مفت · مکمل ماک، سیکشنل اور پچھلے سال کے سوالات، اسکرول کرتے وقت فلٹر پینل آپ کے ساتھ رہتا ہے۔"],["4 series · 3 free tests inside every series · ₹99 each, or all 4 with PRO. Start free, pay only when it helps.","4 سیریز · ہر سیریز میں 3 مفت ٹیسٹ · ہر ایک ₹99، یا پرو کے ساتھ تمام 4۔ مفت شروع کریں، ادائیگی تبھی کریں جب فائدہ ہو۔"],["1846 · Treaty of Amritsar, how the Dogra state began","1846 · معاہدہ امرتسر، ڈوگرا ریاست کیسے شروع ہوئی"],["Dogra period & Maharaja Hari Singh, timeline, key points and a facts box. No signup to read.","ڈوگرا دور اور مہاراجہ ہری سنگھ، زمانی ترتیب، اہم نکات اور حقائق کا خانہ۔ پڑھنے کے لیے سائن اپ نہیں چاہیے۔"],["J&K GK, Polity and Accountancy, flip a deck now, log in to save what you miss.","جموں و کشمیر عمومی معلومات، سیاسیات اور اکاؤنٹنسی، ابھی ڈیک پلٹیں، جو چھوٹ جائے اسے محفوظ کرنے کے لیے لاگ اِن کریں۔"],["J&K GK, Polity and Accountancy, log in and due cards are picked from your weak topics.","جموں و کشمیر عمومی معلومات، سیاسیات اور اکاؤنٹنسی، لاگ اِن کریں اور واجب کارڈ آپ کے کمزور موضوعات سے چنے جائیں گے۔"],["J&K GK, Polity and Accountancy, spaced repetition picked today’s set from your weak topics.","جموں و کشمیر عمومی معلومات، سیاسیات اور اکاؤنٹنسی، وقفے وقفے سے دہرائی نے آج کا سیٹ آپ کے کمزور موضوعات سے چنا۔"],["New lessons join this curriculum the day they are real, the lesson count above updates only then. Want a WhatsApp when the next one lands?","نئے اسباق اسی دن اس نصاب میں شامل ہوتے ہیں جب وہ اصل ہوں، اوپر اسباق کی تعداد تبھی تازہ ہوتی ہے۔ اگلا سبق آئے تو واٹس ایپ چاہتے ہیں؟"],["Prelims-first preparation for the Combined Competitive Examination, syllabus first.","مشترکہ مسابقتی امتحان کے لیے ابتدائی مرحلے کو پہلے رکھ کر تیاری، پہلے نصاب۔"],["Strength of Materials, Structures, Concrete, Soil, Highway & more","مواد کی مضبوطی، ڈھانچے، کنکریٹ، مٹی، شاہراہ اور مزید"],["The live foundation lesson, what the FAA paper asks and how to sequence subjects.","لائیو بنیادی سبق، FAA پرچہ کیا پوچھتا ہے اور مضامین کی ترتیب کیسے رکھیں۔"],["When was the Instrument of Accession signed?","دستاویزِ الحاق پر کب دستخط ہوئے؟"],["· 458 notes · log in to save your queue","· 458 نوٹس · اپنی قطار محفوظ کرنے کے لیے لاگ اِن کریں"],["· log in to save progress","· پیش رفت محفوظ کرنے کے لیے لاگ اِن کریں"],["· spaced repetition · due today","· وقفے وقفے سے دہرائی · آج واجب"],["· State-wide mock · closes 8 PM","· ریاست بھر کا ماک · رات 8 بجے بند ہوتا ہے"],["with spaced repetition resurface the cards you miss, so weak topics get fixed first, ten focused minutes a day.","وقفے وقفے سے دہرائی کے ساتھ چھوٹے ہوئے کارڈ دوبارہ سامنے آتے ہیں، تاکہ کمزور موضوعات پہلے ٹھیک ہوں، روز توجہ کے دس منٹ۔"],["papers for your chosen exam, exact exam pattern, every solution explained after you submit.","آپ کے منتخب امتحان کے پرچے، بالکل امتحانی پیٹرن، جمع کرنے کے بعد ہر حل کی وضاحت۔"],["is coming soon, tap Notify me and we will WhatsApp you when it opens","جلد آ رہا ہے، ”مجھے اطلاع دیں“ دبائیں، جب یہ کھلے گا تو ہم واٹس ایپ کریں گے"],[". Check your inbox, or log in with Google or Apple.","۔ اپنا ان باکس دیکھیں، یا گوگل یا ایپل سے لاگ اِن کریں۔"],[". Tap another exam to switch instantly, or clear the selection below.","۔ فوراً بدلنے کے لیے کوئی اور امتحان دبائیں، یا نیچے انتخاب صاف کریں۔"],[". We aim to reply within one working day.","۔ ہم ایک کام کے دن میں جواب دینے کی کوشش کرتے ہیں۔"],["Admit cards, check your login","ایڈمٹ کارڈ، اپنا لاگ اِن دیکھیں"],["Add timestamp at","وقت کا نشان لگائیں"],[", skip what you know","، جو آتا ہے اسے چھوڑ دیں"],[", with one clear next step.","، ایک واضح اگلے قدم کے ساتھ۔"],["Flip, judge honestly ·","پلٹیں، ایمانداری سے جانچیں ·"],["Password reset link sent to","پاس ورڈ ری سیٹ لنک بھیجا گیا"],["Welcome bonus, you joined with","خوش آمدید بونس، آپ شامل ہوئے"],["Logged out ·","لاگ آؤٹ ہو گیا ·"],["Deck complete ·","ڈیک مکمل ہو گیا ·"],["Fix or clear the referral code, then continue with","حوالہ کوڈ ٹھیک کریں یا صاف کریں، پھر جاری رکھیں"],["matching “","سے ملتا “"],["” yet","” ابھی"],["Courses · JKEXAM","کورسز · JKEXAM"],["Test Series · JKEXAM","ٹیسٹ سیریز · JKEXAM"],["Syllabus · JKEXAM","نصاب · JKEXAM"],["JKEXAM · Free Mocks & PYQs for J&K Exams","JKEXAM · جموں و کشمیر کے امتحانات کے لیے مفت ماک اور پچھلے سال کے سوالات"],["JKSSB FAA Foundation Course · JKEXAM","JKSSB FAA بنیادی کورس · JKEXAM"],["· JKEXAM Test Series","· JKEXAM ٹیسٹ سیریز"],["It also drains Dal Lake.","یہ ڈل جھیل سے بھی نکلتا ہے۔"],["World Wide Web","ورلڈ وائڈ ویب"],["Mission Vatsalya","مشن واتسلیہ"],["ICDS / Anganwadi Services","ICDS / آنگن واڑی خدمات"],["Palna, Ladli Beti & marriage assistance","پالنا، لاڈلی بیٹی اور شادی امداد"],["Poshan 2.0 & Poshan Tracker","پوشن 2.0 اور پوشن ٹریکر"],["UPSC Civil Services","UPSC سول سروسز"],["JKPSC civil services","JKPSC سول سروسز"],["Math & Signals","ریاضی اور سگنل"],["CS & Networks","CS اور نیٹ ورکس"],["AI & Big Data","AI اور بڑا ڈیٹا"],["IT & e-Governance","IT اور ای گورننس"],["IoT & Embedded","IoT اور ایمبیڈڈ"],["Circuits & Theory","سرکٹ اور نظریہ"],["Digital & Microprocessors","ڈیجیٹل اور مائیکرو پروسیسر"],["Banking exams","بینکنگ امتحانات"],["Defence exams","دفاعی امتحانات"],["Railway exams","ریلوے امتحانات"],["SSC exams","SSC امتحانات"],["Teaching exams","تدریسی امتحانات"],["Banking, IBPS and SBI","بینکنگ، IBPS اور SBI"],["Defence, Agniveer and NDA","دفاع، اگنی ویر اور NDA"],["Railways, RRB NTPC and Group D","ریلوے، RRB NTPC اور گروپ D"],["SSC CGL and CHSL","SSC CGL اور CHSL"],["Teaching, CTET and state TET","تدریس، CTET اور ریاستی TET"],["SSC JE Civil","SSC JE سول"],["Girish Chandra Murmu","گریش چندر مرمو"],["Manoj Sinha","منوج سنہا"],["Satya Pal Malik","ستیا پال ملک"],["N. N. Vohra","این این ووہرا"],["Quick answers","فوری جوابات"],["See leaderboard","درجہ بندی دیکھیں"],["Remembered it?","یاد رہا؟"],["SAVED","محفوظ"],["SPACING","وقفہ"],["TESTS","ٹیسٹ"],["TESTS DONE","مکمل ٹیسٹ"],["DECKS TOTAL","کل ڈیک"],["DUE TODAY*","آج واجب*"],["DAILY","روزانہ"],["NO EXAM","کوئی امتحان نہیں"],["National","قومی"],["No","نہیں"],["Yes","جی ہاں"],["Screen","اسکرین"],["best mock","بہترین ماک"],["by focus","توجہ کے لحاظ سے"],["The short version","مختصر صورت"],["What each screen calls","ہر اسکرین کیا بلاتی ہے"],["The config block","کنفگ بلاک"],["Set your API address","اپنا API پتہ مقرر کریں"],["Copy the config","کنفگ کاپی کریں"],["Download this guide (.md)","یہ رہنما ڈاؤن لوڈ کریں (.md)"],["Example: one test row","مثال: ایک ٹیسٹ قطار"],["Hide social links","سوشل لنک چھپائیں"],["Show social links","سوشل لنک دکھائیں"],["Coins and referral","سکے اور حوالہ"],["Connecting this frontend to your backend","اس فرنٹ اینڈ کو اپنے بیک اینڈ سے جوڑنا"],["Keep money and marking on the server","رقم اور نمبر سرور پر رکھیں"],["Go nationwide by adding rows, not pages","صفحات نہیں، قطاریں شامل کر کے پورے ملک میں جائیں"],["Match the shapes below, or adapt once","نیچے والی شکلوں سے ملائیں، یا ایک بار ڈھال لیں"],["Things worth keeping as they are","وہ باتیں جو جیسی ہیں ویسی رکھنے کے قابل ہیں"],
["Attempts","کوششیں"],["Courses","کورسز"],["Flashcards","فلیش کارڈز"],["From","سے"],["geography","جغرافیہ"],["polity","سیاسیات"],["picked","چنے گئے"],["Monthly","ماہانہ"],["Yearly","سالانہ"],["earn","کمائیں"],["together","مل کر"],["Various","مختلف"],["Posts","اسامیاں"],["Join","شامل ہوں"],["my","میرا"],["Joined","شامل ہو گئے"],["Lesson","سبق"],["strip","پٹی"],["track","دیکھیں"],["Logged","لاگ اِن"],["Login","لاگ اِن"],["Mark","نشان لگائیں"],["Mocks","ماک ٹیسٹ"],["My","میرے"],["matches","سے ملتا"],["Notes","نوٹس"],["Notifications","اطلاعات"],["One","ایک"],["pass","پاس"],["showing","دکھائے جا رہے ہیں"],["Past","پچھلے"],["Payments","ادائیگی"],["language","زبان"],["Previous","پچھلا"],["answer","جواب"],["this","اس"],["timeline","زمانی ترتیب"],["try","آزمائیں"],["created","بن گیا"],["character","حرف"],["Capsule","کیپسول"],["Bar","بار"],["login","لاگ اِن"],["no","نہیں"],["not","نہیں"],["another","کوئی اور"],["at","پر"],["a","ایک"],["an","ایک"],["is","ہے"],["are","ہیں"],["was","تھا"],["were","تھے"],["will","گا"],["can","سکتے ہیں"],["you","آپ"],["we","ہم"],["it","یہ"],["its","اس کا"],["they","وہ"],["them","انہیں"],["us","ہمیں"],["me","مجھے"],["here","یہاں"],["there","وہاں"],["now","ابھی"],["then","پھر"],["also","بھی"],["just","بس"],["very","بہت"],["much","زیادہ"],["many","بہت سے"],["each","ہر"],["both","دونوں"],["same","وہی"],["other","دوسرا"],["own","اپنا"],["full","مکمل"],["real","اصل"],["official","سرکاری"],["general","عمومی"],["General","عمومی"],["special","خاص"],["important","اہم"],["available","دستیاب"],["ready","تیار"],["complete","مکمل"],["completed","مکمل ہو گیا"],["done","ہو گیا"],["saved","محفوظ"],["shown","دکھایا گیا"],["given","دیا گیا"],["made","بنایا گیا"],["kept","رکھا گیا"],["sent","بھیجا گیا"],["received","مل گیا"],["selected","منتخب"],["chosen","منتخب"],["started","شروع ہوا"],["finished","ختم ہوا"],["opened","کھل گیا"],["closed","بند ہو گیا"],["updated","تازہ ہو گیا"],["changed","بدل گیا"],["added","شامل ہو گیا"],["removed","ہٹا دیا گیا"],["applied","لاگو ہو گیا"],["used","استعمال ہوا"],["using","استعمال کر کے"],["use","استعمال کریں"],["make","بنائیں"],["get","حاصل کریں"],["take","لیں"],["give","دیں"],["see","دیکھیں"],["look","دیکھیں"],["keep","رکھیں"],["start","شروع کریں"],["stop","روکیں"],["open","کھولیں"],["close","بند کریں"],["read","پڑھیں"],["write","لکھیں"],["learn","سیکھیں"],["study","مطالعہ کریں"],["practice","مشق کریں"],["revise","دہرائی کریں"],["attempt","کوشش کریں"],["submit","جمع کریں"],["save","محفوظ کریں"],["check","جانچیں"],["choose","چنیں"],["select","منتخب کریں"],["tap","دبائیں"],["click","دبائیں"],["press","دبائیں"],["enter","درج کریں"],["type","لکھیں"],["search","تلاش کریں"],["find","تلاش کریں"],["show","دکھائیں"],["hide","چھپائیں"],["send","بھیجیں"],["receive","حاصل کریں"],["buy","خریدیں"],["pay","ادا کریں"],["join","شامل ہوں"],["leave","چھوڑیں"],["follow","فالو کریں"],["share","شیئر کریں"],["copy","کاپی کریں"],["download","ڈاؤن لوڈ کریں"],["watch","دیکھیں"],["play","کھیلیں"],["listen","سنیں"],["speak","بولیں"],["ask","پوچھیں"],["tell","بتائیں"],["help","مدد کریں"],["work","کام"],["works","کام کرتا ہے"],["working","کام کر رہا ہے"],["way","طریقہ"],["ways","طریقے"],["time","وقت"],["times","بار"],["date","تاریخ"],["dates","تاریخیں"],["place","جگہ"],["places","جگہیں"],["thing","چیز"],["things","چیزیں"],["part","حصہ"],["parts","حصے"],["side","طرف"],["end","آخر"],["beginning","شروع"],["top","اوپر"],["bottom","نیچے"],["left","بائیں"],["right","دائیں"],["high","زیادہ"],["low","کم"],["big","بڑا"],["small","چھوٹا"],["long","لمبا"],["short","مختصر"],["good","اچھا"],["best","بہترین"],["better","بہتر"],["new","نیا"],["old","پرانا"],["young","نوجوان"],["easy","آسان"],["hard","مشکل"],["simple","سادہ"],["clear","واضح"],["sure","یقین"],["true","سچ"],["false","جھوٹ"],["correct","درست"],["wrong","غلط"],["free","مفت"],["paid","ادا شدہ"],["live","لائیو"],["daily","روزانہ"],["weekly","ہفتہ وار"],["monthly","ماہانہ"],["yearly","سالانہ"],["first","پہلا"],["second","دوسرا"],["third","تیسرا"],["last","آخری"],["next","اگلا"],["previous","پچھلا"],["early","جلد"],["late","دیر"],["soon","جلد"],["today","آج"],["tomorrow","کل"],["yesterday","کل"],["morning","صبح"],["evening","شام"],["night","رات"],["week","ہفتہ"],["month","مہینہ"],["year","سال"],["day","دن"],["hour","گھنٹہ"],["minute","منٹ"],["second","سیکنڈ"]
];
UR_PHRASES.sort(function(a,b){return b[0].length-a[0].length});
var UR_PHRASE_RES=UR_PHRASES.map(function(p){
  var esc=p[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  return [new RegExp("(?<![A-Za-z])"+esc+"(?![A-Za-z])","g"),p[1]];
});
/* Numeric / templated patterns, tried before phrase rules. */
var UR_PATTERNS=[
 [/^(.+)\. Tap Notes on a subject to study it topic by topic\.$/,function(m,a){return urTranslate(a)+"۔ کسی مضمون کو موضوع بہ موضوع پڑھنے کے لیے نوٹس دبائیں۔"}],
 [/^Full mocks, sectionals and PYQs for (.+), filtered below\. Every attempt ends with solutions, rank and weak topics\.$/,function(m,a){return urTranslate(a)+" کے لیے مکمل ماک، سیکشنل اور پچھلے سال کے سوالات، نیچے فلٹر شدہ۔ ہر کوشش کے آخر میں حل، رینک اور کمزور موضوعات ملتے ہیں۔"}],
 [/^Tests for (.+), filtered below\. No test series yet, free tests and the daily quiz are open to everyone\.$/,function(m,a){return urTranslate(a)+" کے ٹیسٹ، نیچے فلٹر شدہ۔ ابھی ٹیسٹ سیریز نہیں، مفت ٹیسٹ اور روزانہ کوئز سب کے لیے کھلے ہیں۔"}],
 [/^Notifications, (\d+) unread$/,function(m,a){return "اطلاعات، "+a+" غیر پڑھی"}],
 [/^(\d+) unread$/,function(m,a){return a+" غیر پڑھی"}],
 [/^Exam today: (.+)$/,function(m,a){return "آج امتحان ہے: "+urTranslate(a)}],
 [/^Exam tomorrow: (.+)$/,function(m,a){return "کل امتحان ہے: "+urTranslate(a)}],
 [/^Exam in (\d+) days: (.+)$/,function(m,a,b){return a+" دن میں امتحان ہے: "+urTranslate(b)}],
 [/^Last date today: (.+)$/,function(m,a){return "آج آخری تاریخ ہے: "+urTranslate(a)}],
 [/^Last date tomorrow: (.+)$/,function(m,a){return "کل آخری تاریخ ہے: "+urTranslate(a)}],
 [/^Last date in (\d+) days: (.+)$/,function(m,a,b){return a+" دن میں آخری تاریخ ہے: "+urTranslate(b)}],
 [/^Admit card today: (.+)$/,function(m,a){return "آج ایڈمٹ کارڈ ہے: "+urTranslate(a)}],
 [/^Admit card in (\d+) days: (.+)$/,function(m,a,b){return a+" دن میں ایڈمٹ کارڈ ہے: "+urTranslate(b)}],
 [/^Result today: (.+)$/,function(m,a){return "آج نتیجہ ہے: "+urTranslate(a)}],
 [/^Result in (\d+) days: (.+)$/,function(m,a,b){return a+" دن میں نتیجہ ہے: "+urTranslate(b)}],
 [/^You have (\d+) JKEXAM Coins$/,function(m,a){return "آپ کے پاس "+a+" JKEXAM سکے ہیں"}],
 [/^Reminder set: (.+)$/,function(m,a){return "یاددہانی مقرر ہو گئی: "+urTranslate(a)}],
 [/^(.+) alerts are on$/,function(m,a){return urTranslate(a)+" اطلاعات آن ہیں"}],
 [/^You joined class (.+)$/,function(m,a){return "آپ کلاس "+a+" میں شامل ہو گئے"}],
 [/^(.+) is yours now$/,function(m,a){return urTranslate(a)+" اب آپ کا ہے"}],
 [/^(\d+) min ago$/,function(m,a){return a+" منٹ پہلے"}],
 [/^(\d+) hours? ago$/,function(m,a){return a+" گھنٹے پہلے"}],
 [/^(\d+) days ago$/,function(m,a){return a+" دن پہلے"}],
 [/^Question (\d+) of (\d+)$/,"سوال $1 از $2"],
 [/^Flashcard (\d+) of (\d+) due$/,"فلیش کارڈ $1 از $2 واجب"],
 [/^Showing (\d+) of (\d+) decks$/,"$2 میں سے $1 ڈیک دکھائے جا رہے ہیں"],
 [/^(\d+) of (\d+) chapters complete$/,"$2 میں سے $1 ابواب مکمل"],
 [/^(\d+) of (\d+) done$/,"$2 میں سے $1 مکمل"],
 [/^(\d+) of (\d+) days$/,"$2 میں سے $1 دن"],
 [/^(\d+) of (\d+)$/,"$1 از $2"],
 [/^Note (\d+) of (\d+) in this topic\* · timeline, key points and facts box$/,"اس موضوع میں نوٹ $1 از $2* · زمانی ترتیب، اہم نکات اور حقائق کا خانہ"],
 [/^Note (\d+) of (\d+) · 458 notes total$/,"نوٹ $1 از $2 · کل 458 نوٹس"],
 [/^(\d+)-day streak$/,"$1 دن کا سلسلہ"],
 [/^(\d+)-day streak · finish today’s quiz to keep it alive\.$/,"$1 دن کا سلسلہ · اسے جاری رکھنے کے لیے آج کا کوئز مکمل کریں۔"],
 [/^(\d+) Qs? · new at 7 AM$/,"$1 سوالات · صبح 7 بجے نئے"],
 [/^(\d+) Qs?$/,"$1 سوالات"],
 [/^(\d+) questions · done$/,"$1 سوالات · مکمل"],
 [/^(\d+) topics below 40%$/,"$1 موضوعات 40 فیصد سے نیچے"],
 [/^(\d+) cards due today · 96 decks$/,"آج $1 کارڈ واجب ہیں · 96 ڈیک"],
 [/^(\d+) cards due today · (\d+) weak topics$/,"آج $1 کارڈ واجب ہیں · $2 کمزور موضوعات"],
 [/^(\d+) flashcards · (\d+) bookmarks · (\d+) weak topics$/,"$1 فلیش کارڈز · $2 بک مارکس · $3 کمزور موضوعات"],
 [/^(\d+) cards across (\d+) subjects$/,"$2 مضامین میں $1 کارڈ"],
 [/^(\d+) cards due$/,"$1 کارڈ واجب ہیں"],
 [/^(\d+) cards due in Revise\*$/,"دہرائی میں $1 کارڈ واجب ہیں*"],
 [/^(\d+) flashcards due today$/,"آج $1 فلیش کارڈز واجب ہیں"],
 [/^(\d+) flashcards due$/,"$1 فلیش کارڈز واجب ہیں"],
 [/^(\d+) due today$/,"آج $1 واجب ہیں"],
 [/^(\d+) bookmarked questions$/,"$1 بک مارک شدہ سوالات"],
 [/^· (\d+) saved · (\d+) weak topics$/,"· $1 محفوظ · $2 کمزور موضوعات"],
 [/^(\d+) subjects$/,"$1 مضامین"],
 [/^(\d+) exams · free tests live$/,"$1 امتحانات · مفت ٹیسٹ لائیو ہیں"],
 [/^(\d+) exams · mocks, PYQs & free tests live$/,"$1 امتحانات · ماک، پچھلے سال کے سوالات اور مفت ٹیسٹ لائیو ہیں"],
 [/^(\d+) in preparation$/,"$1 تیاری میں ہیں"],
 [/^(\d+) coming soon$/,"$1 جلد آ رہے ہیں"],
 [/^· (\d+) coming soon$/,"· $1 جلد آ رہے ہیں"],
 [/^(\d+) live today$/,"آج $1 لائیو ہے"],
 [/^(\d+) live course$/,"$1 لائیو کورس"],
 [/^(\d+) free$/,"$1 مفت"],
 [/^(\d+) free on your account$/,"آپ کے اکاؤنٹ پر $1 مفت"],
 [/^Browse (\d+) free tests$/,"$1 مفت ٹیسٹ دیکھیں"],
 [/^Browse (\d+) tests$/,"$1 ٹیسٹ دیکھیں"],
 [/^Browse all (\d+) tests$/,"تمام $1 ٹیسٹ دیکھیں"],
 [/^All (\d+) tests$/,"تمام $1 ٹیسٹ"],
 [/^Browse (\d+) papers$/,"$1 پرچے دیکھیں"],
 [/^Browse (\d+) notes$/,"$1 نوٹس دیکھیں"],
 [/^(\d+) tests · (\d+) free$/,"$1 ٹیسٹ · $2 مفت"],
 [/^(\d+) tests$/,"$1 ٹیسٹ"],
 [/^(\d+) notes · (\d+) decks?$/,"$1 نوٹس · $2 ڈیک"],
 [/^(\d+) notes & flashcards$/,"$1 نوٹس اور فلیش کارڈز"],
 [/^(\d+) notes in the library · 15 min$/,"لائبریری میں $1 نوٹس · 15 منٹ"],
 [/^(\d+) notes, previous-year papers by exam$/,"$1 نوٹس، امتحان کے لحاظ سے پچھلے سال کے پرچے"],
 [/^(\d+) decks across (\d+) subjects$/,"$2 مضامین میں $1 ڈیک"],
 [/^(\d+) decks in the library$/,"لائبریری میں $1 ڈیک"],
 [/^(\d+) decks · spaced repetition$/,"$1 ڈیک · وقفے وقفے سے دہرائی"],
 [/^(\d+) decks · (\d+) due$/,"$1 ڈیک · $2 واجب"],
 [/^· (\d+) decks · English & Urdu$/,"· $1 ڈیک · انگریزی اور اردو"],
 [/^(\d+) days$/,"$1 دن"],
 [/^(\d+) days left$/i,"$1 دن باقی"],
 [/^(\d+) min$/,"$1 منٹ"],
 [/^~(\d+) min read$/,"تقریباً $1 منٹ میں پڑھیں"],
 [/^~(\d+) min$/,"تقریباً $1 منٹ"],
 [/^~(\d+) minutes$/,"تقریباً $1 منٹ"],
 [/^⏱ (\d+) min$/,"⏱ $1 منٹ"],
 [/^(\d+)h (\d+)m$/,"$1 گھنٹے $2 منٹ"],
 [/^(\d+) of (\d+) minutes watched$/,"$2 میں سے $1 منٹ دیکھے گئے"],
 [/^Mock (\d+)$/,"ماک $1"],
 [/^Full Mocks (\d+)-(\d+)$/,"مکمل ماک $1 تا $2"],
 [/^Part ([AB])$/,"حصہ $1"],
 [/^Result · (.+)$/,function(m,a){return "نتیجہ · "+urTranslate(a)}],
 [/^(.+) selected$/,function(m,a){return urTranslate(a)+" منتخب ہو گیا"}],
 [/^Preparing for (.+)$/,function(m,a){return urTranslate(a)+" کی تیاری کر رہے ہیں"}],
 [/^Currently preparing for (.+)$/,function(m,a){return "اس وقت "+urTranslate(a)+" کی تیاری کر رہے ہیں"}],
 [/^No test series for (.+)$/,function(m,a){return urTranslate(a)+" کے لیے کوئی ٹیسٹ سیریز نہیں"}],
 [/^No PYQ papers for (.+)$/,function(m,a){return urTranslate(a)+" کے لیے پچھلے سال کے پرچے نہیں"}],
 [/^Showing (.+) · 33 PYQs in the catalogue · English & Urdu$/,function(m,a){return urTranslate(a)+" دکھائے جا رہے ہیں · فہرست میں 33 پچھلے سال کے سوالات · انگریزی اور اردو"}],
 [/^Recent papers · 33 PYQs in the catalogue · English & Urdu$/,"حالیہ پرچے · فہرست میں 33 پچھلے سال کے سوالات · انگریزی اور اردو"],
 [/^· 33 PYQs in the catalogue · English & Urdu$/,"· فہرست میں 33 پچھلے سال کے سوالات · انگریزی اور اردو"],
 [/^Attempted (.+) · (\d+) questions · −0\.25 per wrong answer$/,function(m,a,b){return "کوشش کی گئی "+urTranslate(a)+" · "+b+" سوالات · ہر غلط جواب پر −0.25"}],
 [/^Your answer: (.+) · Correct: (.+)$/,function(m,a,b){return "آپ کا جواب: "+urTranslate(a)+" · درست: "+urTranslate(b)}],
 [/^Your answer: (.+) ✓$/,function(m,a){return "آپ کا جواب: "+urTranslate(a)+" ✓"}],
 [/^Skipped · Correct: (.+)$/,function(m,a){return "چھوڑ دیا گیا · درست: "+urTranslate(a)}],
 [/^Bookmarked question · (.+) ✓$/,function(m,a){return "بک مارک شدہ سوال · "+urTranslate(a)+" ✓"}],
 [/^Weakest in this attempt:$/,"اس کوشش میں سب سے کمزور:"],
 [/^Weak first: (.+)$/,function(m,a){return "پہلے کمزور: "+urTranslate(a)}],
 [/^Next chapter: (.+)$/,function(m,a){return "اگلا باب: "+urTranslate(a)}],
 [/^Previous chapter: (.+)$/,function(m,a){return "پچھلا باب: "+urTranslate(a)}],
 [/^Logged in with (.+)$/,function(m,a){return urTranslate(a)+" سے لاگ اِن ہو گیا"}],
 [/^Account created with (.+)$/,function(m,a){return urTranslate(a)+" سے اکاؤنٹ بن گیا"}],
 [/^Welcome bonus, you joined with (.+)$/,function(m,a){return "خوش آمدید بونس، آپ "+a+" سے شامل ہوئے"}],
 [/^(.+) is coming soon, tap Notify me and we will WhatsApp you when it opens$/,function(m,a){return urTranslate(a)+" جلد آ رہا ہے، ”مجھے اطلاع دیں“ دبائیں، جب یہ کھلے گا تو ہم واٹس ایپ کریں گے"}],
 [/^No course matches “(.+)”$/,"“$1” سے کوئی کورس نہیں ملتا"],
 [/^No subject matches “(.+)”$/,"“$1” سے کوئی مضمون نہیں ملتا"],
 [/^Courses matching “(.+)”$/,"“$1” سے ملتے کورسز"],
 [/^Notes & topics matching “(.+)”$/,"“$1” سے ملتے نوٹس اور موضوعات"],
 [/^Showing tests matching “(.+)”$/,"“$1” سے ملتے ٹیسٹ دکھائے جا رہے ہیں"],
 [/^Go to slide (\d+)$/,"سلائیڈ $1 پر جائیں"],
 [/^Slide (\d+) of (\d+)$/,"سلائیڈ $1 از $2"],
 [/^Go to question (\d+)$/,"سوال $1 پر جائیں"],
 [/^Class code character (\d+) of (\d+)$/,"کلاس کوڈ حرف $1 از $2"],
 [/^Chapter (\d+): (.+)$/,function(m,a,b){return "باب "+a+": "+urTranslate(b)}],
 [/^Mastery (\d+) percent$/,"مہارت $1 فیصد"],
 [/^Open (.+), mastery (\d+) percent$/,function(m,a,b){return urTranslate(a)+" کھولیں، مہارت "+b+" فیصد"}],
 [/^Open notes: (.+)$/,function(m,a){return "نوٹس کھولیں: "+urTranslate(a)}],
 [/^View (.+) tests$/,function(m,a){return urTranslate(a)+" ٹیسٹ دیکھیں"}],
 [/^Buy (.+)$/,function(m,a){return urTranslate(a)+" خریدیں"}],
 [/^Resume (.+)$/,function(m,a){return urTranslate(a)+" جاری رکھیں"}],
 [/^Mark “(.+)”$/,function(m,a){return "”"+urTranslate(a)+"“ نشان لگائیں"}],
 [/^Toggle (.+)$/,function(m,a){return urTranslate(a)+" آن/آف کریں"}],
 [/^Add timestamp at (.+)$/,"$1 پر وقت کا نشان لگائیں"],
 [/^(\d+) days to exam$/,"امتحان میں $1 دن باقی"],
 [/^due in (\d+) days$/,"$1 دن میں واجب"],
 [/^Enrol now: ₹(\d+)$/,"ابھی داخلہ لیں: ₹$1"],
 [/^Get PRO: ₹(\d+)\/year$/,"پرو حاصل کریں: ₹$1 سالانہ"],
 [/^Get PRO: ₹(\d+)\/month$/,"پرو حاصل کریں: ₹$1 ماہانہ"],
 [/^₹(\d+)\/month$/,"₹$1 ماہانہ"],
 [/^₹(\d+)\/yr · every exam$/,"₹$1 سالانہ · ہر امتحان"],
 [/^SAVE (\d+)%$/,"$1 فیصد بچت"],
 [/^(\d+)% mastery$/,"$1 فیصد مہارت"],
 [/^(\d+)%$/,"$1 فیصد"]
];
function urTranslate(s){
  if(!s)return s;
  var lead=s.match(/^\s*/)[0], trail=s.match(/\s*$/)[0];
  var core=s.trim().replace(/\s+/g," ");
  if(!core||!/ [A-Za-z]|[A-Za-z]/.test(core))return s;
  if(core.indexOf("@")>-1||core.indexOf("://")>-1)return s;
  if(UR.hasOwnProperty(core))return lead+UR[core]+trail;
  for(var i=0;i<UR_PATTERNS.length;i++){
    var p=UR_PATTERNS[i];
    if(p[0].test(core)){
      var out=core.replace(p[0],p[1]);
      return lead+out+trail;
    }
  }
  if(core.length>240)return s; /* long prose only ships when fully translated above */
  var out=core;
  for(var j=0;j<UR_PHRASE_RES.length;j++)out=out.replace(UR_PHRASE_RES[j][0],UR_PHRASE_RES[j][1]);
  out=out.replace(/\s+&\s+/g," اور ").replace(/→/g,"←").replace(/\s{2,}/g," ").trim();
  if(out===core)return s;
  /* If plenty of English prose remains, it was not a templated string:
     keep the original rather than show broken half-Urdu. Proper nouns,
     exam codes and numbers are fine to remain. */
  var left=out.match(/[A-Za-z]{3,}/g)||[];
  var allowed={JKEXAM:1,JKSSB:1,JKPSC:1,FAA:1,SSC:1,UPSC:1,OMR:1,CBT:1,UPI:1,PDF:1,QR:1,GK:1,SI:1,JE:1,JKP:1,CCE:1,GST:1,RAM:1,PWD:1,IBPS:1,SBI:1,RRB:1,NTPC:1,CTET:1,TET:1,NDA:1,MS:1,IT:1,AI:1,CS:1,IoT:1,ICDS:1,PMMVY:1,JSY:1,UT:1,Eng:1};
  var bad=left.filter(function(w){return !allowed[w]&&w.toUpperCase()!==w});
  if(bad.length>2)return s;
  return lead+out+trail;
}
/* DOM engine: translate in place, remember originals, watch for new nodes */
var urduOn=false, urRegistry=[], urAttrRegistry=[], urObserver=null, urApplying=false;
function urSkipNode(node){
  var el=node.parentElement;
  while(el){
    var tag=el.tagName;
    if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA"||tag==="CODE"||tag==="PRE")return true;
    if(el.classList&&(el.classList.contains("lang-val")||el.classList.contains("dev-code")||el.classList.contains("no-i18n")))return true;
    if(el.hasAttribute&&el.hasAttribute("data-no-i18n"))return true;
    el=el.parentElement;
  }
  return false;
}
function urTranslateTextNode(node){
  if(!node||node.nodeType!==3||urSkipNode(node))return;
  var cur=node.nodeValue;
  if(!cur||!/ [A-Za-z]|[A-Za-z]/.test(cur))return;
  var rec=null;
  for(var i=0;i<urRegistry.length;i++){if(urRegistry[i].node===node){rec=urRegistry[i];break}}
  if(rec&&cur===rec.ur)return; /* our own write */
  var orig=cur;
  var out=urTranslate(orig);
  if(out===orig){if(rec){rec.orig=orig;rec.ur=orig}return}
  if(rec){rec.orig=orig;rec.ur=out}else urRegistry.push({node:node,orig:orig,ur:out});
  urApplying=true;node.nodeValue=out;urApplying=false;
}
function urTranslateAttrs(el){
  if(!el||el.nodeType!==1||urSkipNode(el.firstChild||el))return;
  ["placeholder","aria-label","title","alt"].forEach(function(attr){
    var cur=el.getAttribute&&el.getAttribute(attr);
    if(!cur||!/[A-Za-z]/.test(cur))return;
    var rec=null;
    for(var i=0;i<urAttrRegistry.length;i++){if(urAttrRegistry[i].el===el&&urAttrRegistry[i].attr===attr){rec=urAttrRegistry[i];break}}
    if(rec&&cur===rec.ur)return;
    var out=urTranslate(cur);
    if(out===cur){if(rec){rec.orig=cur;rec.ur=cur}return}
    if(rec){rec.orig=cur;rec.ur=out}else urAttrRegistry.push({el:el,attr:attr,orig:cur,ur:out});
    urApplying=true;el.setAttribute(attr,out);urApplying=false;
  });
}
function urTranslateTree(root){
  if(!root)return;
  if(root.nodeType===3){urTranslateTextNode(root);return}
  if(root.nodeType!==1&&root.nodeType!==9)return;
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  var nodes=[],n;
  while((n=walker.nextNode()))nodes.push(n);
  nodes.forEach(urTranslateTextNode);
  if(root.nodeType===1)urTranslateAttrs(root);
  if(root.querySelectorAll)root.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(urTranslateAttrs);
}
function urRestore(){
  urApplying=true;
  urRegistry.forEach(function(r){if(r.node.isConnected&&r.node.nodeValue===r.ur)r.node.nodeValue=r.orig});
  urAttrRegistry.forEach(function(r){if(r.el.isConnected&&r.el.getAttribute(r.attr)===r.ur)r.el.setAttribute(r.attr,r.orig)});
  urApplying=false;
  urRegistry=urRegistry.filter(function(r){return r.node.isConnected});
  urAttrRegistry=urAttrRegistry.filter(function(r){return r.el.isConnected});
}
function urStartObserver(){
  if(urObserver)return;
  urObserver=new MutationObserver(function(muts){
    if(!urduOn||urApplying)return;
    muts.forEach(function(m){
      if(m.type==="characterData")urTranslateTextNode(m.target);
      else if(m.type==="attributes")urTranslateAttrs(m.target);
      else m.addedNodes.forEach(function(nd){urTranslateTree(nd)});
    });
  });
  urObserver.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title","alt"]});
}
/* long exact strings + remaining user-facing lines */
UR["Choose your exam. Pick one and your dashboard, plan, countdown, PYQs and test series personalise around it. J&K exams are live now, all-India exams are coming next."]="اپنا امتحان چنیں۔ ایک منتخب کریں اور آپ کا ڈیش بورڈ، منصوبہ، الٹی گنتی، پچھلے سال کے سوالات اور ٹیسٹ سیریز اسی کے مطابق ہو جائیں گے۔ جموں و کشمیر کے امتحانات ابھی لائیو ہیں، پورے بھارت کے امتحانات اگلے مرحلے میں آ رہے ہیں۔";
UR["exams in all"]="کل امتحانات";UR["live now"]="ابھی لائیو";UR["coming next"]="اگلے مرحلے میں";UR["free tests"]="مفت ٹیسٹ";
UR["Live now · JKSSB"]="ابھی لائیو · JKSSB";UR["Coming next · J&K and all India"]="اگلے مرحلے میں · جموں و کشمیر اور پورا بھارت";
UR["Selected"]="منتخب";UR["Continue preparing"]="تیاری جاری رکھیں";UR["Show all exams"]="تمام امتحانات دکھائیں";
UR["No test series yet"]="ابھی کوئی ٹیسٹ سیریز نہیں";UR["PYQ papers"]="پچھلے سال کے پرچے";UR["Mock series"]="ماک سیریز";
UR["Try a board name like JKSSB or SSC, or clear the search to see every exam."]="JKSSB یا SSC جیسا بورڈ نام آزمائیں، یا ہر امتحان دیکھنے کے لیے تلاش صاف کریں۔";
UR["Coming-soon exams collect interest only. They move to Live now once real series exist."]="جلد آنے والے امتحانات صرف دلچسپی جمع کرتے ہیں۔ اصل سیریز بنتے ہی وہ ابھی لائیو میں آ جائیں گے۔";
UR["Arrow keys to move, Enter to open. J&K exams are live, all-India exams say coming soon."]="حرکت کے لیے تیر والی کلیدیں، کھولنے کے لیے Enter۔ جموں و کشمیر کے امتحانات لائیو ہیں، پورے بھارت کے امتحانات جلد آ رہے ہیں۔";
UR["Balance, history, referral code, and the coin value the checkout applies. Rates come from the server, not the page."]="بیلنس، تاریخ، حوالہ کوڈ، اور سکوں کی قیمت جو چیک آؤٹ لاگو کرتا ہے۔ شرحیں سرور سے آتی ہیں، صفحے سے نہیں۔";
UR["Definitions first, then the rule, then its named exception. One slow worked example before any timed practice."]="پہلے تعریفیں، پھر اصول، پھر اس کا نامزد استثنا۔ وقت بند مشق سے پہلے ایک آہستہ حل شدہ مثال۔";
UR["Exam dates, admit cards, results and job alerts for the chosen exam. WhatsApp sending stays on the server."]="منتخب امتحان کی امتحانی تاریخیں، ایڈمٹ کارڈ، نتائج اور ملازمت اطلاعات۔ واٹس ایپ بھیجنا سرور پر رہتا ہے۔";
UR["Free tests can be attempted without an account; we only link activity to you once you log in."]="مفت ٹیسٹ اکاؤنٹ کے بغیر دیے جا سکتے ہیں؛ سرگرمی آپ سے تبھی جوڑتے ہیں جب آپ لاگ اِن کریں۔";
UR["J&K GK, Polity and Accountancy, log in and spaced repetition will queue your due cards and weak topics for you."]="جموں و کشمیر عمومی معلومات، سیاسیات اور اکاؤنٹنسی، لاگ اِن کریں اور وقفے وقفے سے دہرائی آپ کے واجب کارڈ اور کمزور موضوعات قطار میں لگا دے گی۔";
UR["Sectional · history, geography & polity"]="سیکشنل · تاریخ، جغرافیہ اور سیاسیات";
UR["Study the bar diagram below, which shows how many questions were asked from five J&K GK topics in a previous-year paper. A candidate has revised History and Geography thoroughly, but has not yet touched Polity or Culture. Based only on the diagram, which pair of topics together accounts for the largest share of questions, and therefore deserves the candidate’s next revision session?"]="نیچے بار خاکے کا مطالعہ کریں، جو دکھاتا ہے کہ پچھلے سال کے پرچے میں جموں و کشمیر عمومی معلومات کے پانچ موضوعات سے کتنے سوالات پوچھے گئے۔ ایک امیدوار نے تاریخ اور جغرافیہ اچھی طرح دہرا لیا ہے، مگر سیاسیات یا ثقافت کو ابھی نہیں چھوا۔ صرف خاکے کی بنیاد پر، موضوعات کا کون سا جوڑا مل کر سوالات کا سب سے بڑا حصہ بنتا ہے، اور اس لیے امیدوار کے اگلے دہرائی سیشن کا حقدار ہے؟";
UR["Subjects with mastery, topics with notes in English and Urdu, bookmark and mark-read state per student."]="مہارت کے ساتھ مضامین، انگریزی اور اردو نوٹس والے موضوعات، فی طالب علم بک مارک اور پڑھا ہوا نشان۔";
UR["Today set with explanations. One scored attempt per student per day, streak counted on the server."]="آج کا سیٹ وضاحت کے ساتھ۔ فی طالب علم روز ایک اسکور والی کوشش، سلسلہ سرور پر گنا جاتا ہے۔";
UR["Try a topic name like “Dogra”, “journal” or “articles”, or browse a subject below. New notes join the 458-note library as they are written."]="”ڈوگرا“، ”جرنل“ یا ”دفعات“ جیسا موضوع کا نام آزمائیں، یا نیچے مضمون دیکھیں۔ نئے نوٹس لکھے جاتے ہی 458 نوٹس کی لائبریری میں شامل ہو جاتے ہیں۔";
UR["We keep the transaction reference, amount and plan purchased so we can activate access and handle refunds, see the"]="ہم لین دین کا حوالہ، رقم اور خریدا گیا پلان رکھتے ہیں تاکہ رسائی فعال کر سکیں اور رقم واپسی سنبھال سکیں، دیکھیں";
UR["What is the single most-tested idea in"]="سب سے زیادہ جانچا جانے والا واحد تصور کیا ہے";
UR["and we will correct confirmed mistakes."]="اور ہم ثابت شدہ غلطیاں ٹھیک کریں گے۔";
UR["test and your scores, weak areas and resume point will appear here."]="ٹیسٹ اور آپ کے اسکور، کمزور حصے اور جاری رکھنے کا نقطہ یہاں آئیں گے۔";
UR["✗ Not quite."]="✗ بالکل نہیں۔";
UR["Or go"]="یا جائیں";
UR["3 answers"]="3 جوابات";
UR["Web keys:"]="ویب کلیدیں:";
UR["Why this:"]="یہ کیوں:";
UR["Score trend: 62, 66, 68, 65 and 72 percent over the last five attempts"]="اسکور کا رجحان: آخری پانچ کوششوں میں 62، 66، 68، 65 اور 72 فیصد";
UR[", applies across notes, tests and explanations"]="، نوٹس، ٹیسٹ اور وضاحتوں پر لاگو ہوتا ہے";
UR["Log in to track your mastery, weak topics and streak."]="اپنی مہارت، کمزور موضوعات اور سلسلہ دیکھنے کے لیے لاگ اِن کریں۔";
UR["Lesson 1 · The live foundation lesson · 10 min"]="سبق 1 · لائیو بنیادی سبق · 10 منٹ";
UR["My Tests, Dashboard"]="میرے ٹیسٹ، ڈیش بورڈ";
UR["Reasoning · Number series"]="استدلال · عدد سلسلہ";
UR["Remaining papers · rank & percentile after every test"]="باقی پرچے · ہر ٹیسٹ کے بعد رینک اور پرسنٹائل";
UR["Result and analysis"]="نتیجہ اور تجزیہ";
UR["Resume where you left off, see every score, and fix your weak areas first."]="وہیں سے جاری رکھیں جہاں چھوڑا تھا، ہر اسکور دیکھیں، اور پہلے اپنے کمزور حصے ٹھیک کریں۔";
UR["Review & submit"]="جائزہ لیں اور جمع کریں";
UR["Revise 24 due flashcards"]="24 واجب فلیش کارڈز دہرائیں";
UR["SI Telecommunication · PYQ Practice Set"]="SI ٹیلی کمیونیکیشن · پچھلے سال کے سوالات مشقی سیٹ";
UR["Same as last sectional"]="پچھلے سیکشنل جیسا";
UR["Scheduled tests and today’s quiz."]="مقررہ ٹیسٹ اور آج کا کوئز۔";
UR["Science & computer"]="سائنس اور کمپیوٹر";
UR["See my result"]="میرا نتیجہ دیکھیں";
UR["Sequence the subjects · Accountancy first, then GK, English and Computer basics."]="مضامین کی ترتیب رکھیں · پہلے اکاؤنٹنسی، پھر عمومی معلومات، انگریزی اور کمپیوٹر کی بنیادیات۔";
UR["Series, free mocks and PYQs"]="سیریز، مفت ماک اور پچھلے سال کے سوالات";
UR["Show all subjects"]="تمام مضامین دکھائیں";
UR["Show all tests"]="تمام ٹیسٹ دکھائیں";
UR["Show tests"]="ٹیسٹ دکھائیں";
UR["Courses, player"]="کورسز، پلیئر";
UR["Notes & PDFs"]="نوٹس اور PDFs";
UR["On"]="آن";UR["Off"]="آف";UR["No exam chosen yet"]="ابھی کوئی امتحان منتخب نہیں";
UR["No exam selected yet"]="ابھی کوئی امتحان منتخب نہیں";UR["Topic-wise"]="موضوع وار";
UR["View series"]="سیریز دیکھیں";UR["10 Qs · 7 AM"]="10 سوالات · صبح 7 بجے";
UR["Go to slide 1 of 4"]="سلائیڈ 1 از 4 پر جائیں";UR["Go to slide 2 of 4"]="سلائیڈ 2 از 4 پر جائیں";
UR["Go to slide 3 of 4"]="سلائیڈ 3 از 4 پر جائیں";UR["Go to slide 4 of 4"]="سلائیڈ 4 از 4 پر جائیں";
UR["Application window closed"]="درخواست کی مدت بند ہو گئی";
UR["This window has ended. Turn on alerts so the next notification reaches you on day one."]="یہ مدت ختم ہو گئی ہے۔ اطلاعات آن کریں تاکہ اگلی اطلاع پہلے دن آپ تک پہنچے۔";
UR["Public Works (R&B) and Jal Shakti departments. Complete the form and fee payment before the window closes."]="محکمہ تعمیرات عامہ (R&B) اور جل شکتی۔ مدت بند ہونے سے پہلے فارم اور فیس کی ادائیگی مکمل کریں۔";
UR["Various posts across departments. Apply only for posts you are eligible for, one form per post."]="مختلف محکموں میں مختلف اسامیاں۔ صرف ان اسامیوں کے لیے درخواست دیں جن کے آپ اہل ہیں، فی اسامی ایک فارم۔";
UR["Last date to apply, Junior Engineer (Civil)"]="درخواست کی آخری تاریخ، جونیئر انجینئر (سول)";
UR["Last date to apply, Advt. 04 of 2026, Various Posts"]="درخواست کی آخری تاریخ، اشتہار 04 برائے 2026، مختلف اسامیاں";
UR["window ended"]="مدت ختم ہو گئی";UR["do not miss it"]="اسے نہ چھوٹیں";UR["apply this week"]="اس ہفتے درخواست دیں";
UR["plan ahead"]="پہلے سے منصوبہ بنائیں";UR["Source: JKSSB official notice"]="ماخذ: JKSSB سرکاری اطلاع";
UR["Showing 5 updates"]="5 اپڈیٹس دکھائی جا رہی ہیں";

function applyLang(urdu){
  urduOn=urdu;
  document.documentElement.setAttribute("lang",urdu?"ur":"en");
  document.documentElement.setAttribute("dir",urdu?"rtl":"ltr");
  document.querySelectorAll(".lang-val").forEach(function(v){v.textContent=urdu?"اردو · انگریزی کے لیے دبائیں":"English · tap for اردو"});
  if(typeof PROFILE!=="undefined")PROFILE.lang=urdu?"Urdu":"English";
  try{localStorage.setItem("jkexam-lang",urdu?"ur":"en")}catch(e){}
  if(urdu){urTranslateTree(document.documentElement);urStartObserver()}
  else urRestore();
}
function langTap(b){
  var urdu=document.documentElement.getAttribute("lang")!=="ur";
  applyLang(urdu);
  toast(urdu?"زبان اردو ہو گئی ہے، پورا صفحہ اردو میں ہے":"Language set to English across the site");
}
try{if(localStorage.getItem("jkexam-lang")==="ur")applyLang(true)}catch(e){}
/* update rows + locked rows + sample options respond everywhere */
document.addEventListener("click",function(e){
  var row=e.target.closest?e.target.closest(".update-row"):null;
  if(row&&!e.target.closest("button")){toast("See Exam updates for the official notice");return}
  var lock=e.target.closest?e.target.closest(".lock-row"):null;
  if(lock){toast("Opens with the series (₹99) or PRO, the first 3 tests are already free");return}
  var opt=e.target.closest?e.target.closest(".sample-q .opt"):null;
  if(opt){
    var box=opt.parentNode;
    Array.prototype.forEach.call(box.querySelectorAll(".opt"),function(o){o.classList.remove("picked-wrong")});
    if(opt.classList.contains("right"))toast("✓ Correct, every question ships with an explanation like this");
    else{opt.classList.add("picked-wrong");toast("✗ Not quite, the correct answer is highlighted")}
  }
});

/* updates + my tests filters use inline handlers (updFilter, mtFilter) */
/* ===== user-icon menu + theme (Light/Dark/System: guest nav button menu, member user-icon menu) ===== */
function setThemePref(pref){
  themePref=pref;
  try{localStorage.setItem("jkexam-theme-pref",pref)}catch(e){}
  applyTheme();renderUserMenu();renderThemeMenu();
  toast("Theme: "+(pref==="system"?"System default":pref==="dark"?"Dark":"Light"));
}
function themeOptIcon(pref){
  if(pref==="light")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  if(pref==="dark")return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>';
}
function renderThemeMenu(){
  var m=$("themeMenu");if(!m)return;
  m.innerHTML='<h5>Theme</h5>'+[["light","Light"],["dark","Dark"],["system","System"]].map(function(t){
    return '<button class="theme-opt'+(themePref===t[0]?" sel":"")+'" role="menuitemradio" aria-checked="'+(themePref===t[0])+'" onclick="pickTheme(\''+t[0]+'\')"><span class="ic">'+themeOptIcon(t[0])+'</span>'+t[1]+'<span class="tick" aria-hidden="true">✓</span></button>';
  }).join("");
}
function pickTheme(pref){closeThemeMenu();setThemePref(pref)}
function toggleThemeMenu(e){
  if(e)e.stopPropagation();
  closeUserMenu();closeNotifications();
  var m=$("themeMenu"),btn=e&&e.currentTarget,open=!m.classList.contains("on");
  if(open){
    renderThemeMenu();m.classList.add("on");
    if(btn){var r=btn.getBoundingClientRect(),w=m.offsetWidth;
      m.style.top=(r.bottom+8)+"px";
      m.style.left=Math.max(12,Math.min(r.right-w,window.innerWidth-w-12))+"px";}
  }else m.classList.remove("on");
  Array.prototype.forEach.call(document.querySelectorAll("[data-theme-btn]"),function(b){b.setAttribute("aria-expanded",open?"true":"false")});
}
function closeThemeMenu(){
  var m=$("themeMenu");if(m)m.classList.remove("on");
  Array.prototype.forEach.call(document.querySelectorAll("[data-theme-btn]"),function(b){b.setAttribute("aria-expanded","false")});
}
function umIcon(path){return '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg></span>'}
function renderUserMenu(){
  var m=$("userMenu");if(!m)return;
  var seg=[["light","Light"],["dark","Dark"],["system","◐ System"]].map(function(t){
    return '<button class="'+(themePref===t[0]?"sel":"")+'" aria-pressed="'+(themePref===t[0])+'" onclick="setThemePref(\''+t[0]+'\')">'+t[1]+'</button>';
  }).join("");
  m.innerHTML='<div class="um-head"><span class="avatar-btn" aria-hidden="true">'+(memberOn?profileInitials():"JK")+'</span><div>'
  +(memberOn?'<b>'+esc(PROFILE.name)+'</b><span>'+esc(PROFILE.phone)+' · Free plan</span>'
            :'<b>Guest</b><span>Log in for dashboard, streak &amp; ranks</span>')
  +'</div></div>'
  +'<button class="um-item" role="menuitem" onclick="userMenuGo(\'profile\')">'+umIcon('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>')+'View profile<span class="arr">›</span></button>'
  +'<button class="um-item" role="menuitem" onclick="userMenuGo(\'dashboard\')">'+umIcon('<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>')+'Dashboard<span class="arr">›</span></button>'
  +'<button class="um-item" role="menuitem" onclick="userMenuGo(\'mytests\')">'+umIcon('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>')+'My Tests<span class="arr">›</span></button>'
  +(memberOn?'<button class="um-item" role="menuitem" onclick="openNotificationsFromMenu(event)">'+umIcon('<path d="M6.4 16.6v-5.1a5.6 5.6 0 1 1 11.2 0v5.1l1.4 2.6H5l1.4-2.6Z"/><path d="M10.1 21.2a2.1 2.1 0 0 0 3.8 0"/>')+'Notifications'+(typeof notifUnreadCount==="function"&&notifUnreadCount()?'<span class="um-count">'+(notifUnreadCount()>9?"9+":notifUnreadCount())+'</span>':'<span class="arr">›</span>')+'</button>':"")
  +'<div class="um-theme"><h5>Theme</h5><div class="um-seg" role="group" aria-label="Theme">'+seg+'</div></div>'
  +(memberOn
    ?'<button class="um-item danger" role="menuitem" onclick="closeUserMenu();logout()">'+umIcon('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>')+'Log out</button>'
    :'<button class="um-item" role="menuitem" onclick="closeUserMenu();openLogin(\'dashboard\')">'+umIcon('<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/>')+'Log in / Create account<span class="arr">›</span></button>');
}
function toggleUserMenu(e){
  if(e)e.stopPropagation();
  closeThemeMenu();closeNotifications();
  /* Guest: no account menu. The mobile bottom-bar Profile icon (the only
     guest user icon; desktop guests get the Log in button instead) opens
     the login sheet directly. Members get the Profile menu below. */
  if(!memberOn){closeUserMenu();openLogin("dashboard");return}
  var m=$("userMenu"),open=m.classList.toggle("on");
  if(open)renderUserMenu();
  Array.prototype.forEach.call(document.querySelectorAll("[data-user-menu-btn]"),function(b){b.setAttribute("aria-expanded",open?"true":"false")});
}
function closeUserMenu(){
  var m=$("userMenu");if(m)m.classList.remove("on");
  Array.prototype.forEach.call(document.querySelectorAll("[data-user-menu-btn]"),function(b){b.setAttribute("aria-expanded","false")});
}
function userMenuGo(screen){closeUserMenu();routeTo(screen)}
/* ===== Notifications bell: alerts + JKEXAM messages + activity =====
   Members only. One list, three kinds:
     alert    official-notice alerts for the chosen exam (exam dates,
              admit cards, results, new job notifications), following
              the Profile alert switches
     admin    messages sent by JKEXAM (daily quiz live, live mock,
              announcements pushed from the backend)
     activity generated by the student's own actions (result ready,
              coins, purchase, class joined, reminder set)
   Backend: GET /me/notifications returns every kind in one array
   [{id,type,title,text,route|actionUrl,createdAt,read}]; the panel
   loads it on login and on open, and mark-read posts back. For
   instant push call window.pushUserNotification(row) from a
   websocket handler, or window.setUserNotifications(rows) to replace
   the list. Until the API is wired, the sample list below is built
   from the same updates, quiz and wallet data the site already shows,
   and generated events are kept on this device. */
var notifFilter="all",notifRead={},notifPushed=[],notifBackend=null,notifLoadedAt=0,notifOwner=null;
/* Notification state belongs to one signed-in student. It is stored
   with that student's email, loaded only when the same student is
   signed in, and wiped on logout, so the next person to log in on
   this browser never sees the previous student's result, purchase,
   coin or reminder notifications. */
function notifCurrentOwner(){
  var email=String(PROFILE.email||"").trim().toLowerCase();
  if(email)return email;
  var phone=String(PROFILE.phone||"").replace(/\D/g,"");
  if(phone.length>=10)return "phone:"+phone;
  /* no stable identifier (phone-only account with masked number):
     one consistent in-memory owner for the session, never persisted */
  return memberOn?"signed-in":"";
}
function saveNotifState(){
  if(!notifOwner||notifOwner==="signed-in")return;
  try{localStorage.setItem("jkexam-notifications",JSON.stringify(
    {owner:notifOwner,read:notifRead,pushed:notifPushed.slice(0,30)}))}catch(e){}
}
function clearNotificationState(){
  notifRead={};notifPushed=[];notifBackend=null;notifFilter="all";
  notifLoadedAt=0;notifOwner=null;
  try{localStorage.removeItem("jkexam-notifications");
      localStorage.removeItem("jkexam-notif-read");
      localStorage.removeItem("jkexam-notif-pushed")}catch(e){}
}
function bindNotificationOwner(){
  var owner=notifCurrentOwner();
  if(notifOwner===owner)return;
  notifRead={};notifPushed=[];notifBackend=null;notifFilter="all";notifLoadedAt=0;
  notifOwner=owner||null;
  try{localStorage.removeItem("jkexam-notif-read");
      localStorage.removeItem("jkexam-notif-pushed")}catch(e){}
  if(!owner||owner==="signed-in")return;
  try{
    var stored=JSON.parse(localStorage.getItem("jkexam-notifications")||"null");
    if(stored&&stored.owner===owner){
      notifRead=stored.read||{};
      notifPushed=Array.isArray(stored.pushed)?stored.pushed:[];
    }else if(stored){
      localStorage.removeItem("jkexam-notifications"); /* another student's: drop it */
    }
  }catch(e){}
}
if(memberOn)bindNotificationOwner();else clearNotificationState();
function notifIcon(type){
  var p=type==="alert"
    ?'<path d="M6.4 16.6v-5.1a5.6 5.6 0 1 1 11.2 0v5.1l1.4 2.6H5l1.4-2.6Z"/><path d="M10.1 21.2a2.1 2.1 0 0 0 3.8 0"/>'
    :type==="admin"
    ?'<path d="m3 11 14-5v12L3 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-3.6"/><path d="M20 9a3.5 3.5 0 0 1 0 6"/>'
    :'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/>';
  return '<span class="notif-ic '+type+'" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg></span>';
}
function notifKindLabel(type){
  return type==="alert"?"Exam alert":type==="admin"?"From JKEXAM":"Activity";
}
function normalizeNotification(r,i){
  r=r||{};
  var type=["alert","admin","activity"].indexOf(r.type)>-1?r.type:"activity";
  var ts=r.ts||(r.createdAt?Date.parse(r.createdAt):0)||(Date.now()-(i||0)*60000);
  return {id:String(r.id||("notif-"+ts+"-"+(i||0))),type:type,
    title:String(r.title||"Notification"),text:String(r.text||r.message||""),
    route:r.route||"",actionUrl:r.actionUrl||r.url||"",
    when:r.when||"",ts:ts,read:!!(r.read||r.readAt)};
}
function notifWhen(n){
  if(n.when)return n.when;
  var mins=Math.max(0,Math.round((Date.now()-n.ts)/60000));
  if(mins<2)return "Just now";
  if(mins<60)return mins+" min ago";
  var hrs=Math.round(mins/60);
  if(hrs<24)return hrs+(hrs===1?" hour ago":" hours ago");
  var days=Math.round(hrs/24);
  if(days===1)return "Yesterday";
  if(days<7)return days+" days ago";
  return new Date(n.ts).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}
/* Nearest open official notice the student asked to hear about: their
   chosen exam first (general notices count for every exam), only the
   kinds switched on in Profile. No match, no alert item. */
function dynamicAlertNotification(){
  if(typeof UPDATES==="undefined")return null;
  var short=chosenExam?examShort(chosenExam):"";
  var prefKey={dates:"examDates",admit:"admitCards",results:"results",apply:"jobs"};
  var open=UPDATES.filter(function(u){
    return !u.closed&&updDays(u.date)>=0
      &&(!short||!u.exam||u.exam===short)
      &&(!PROFILE.alerts||PROFILE.alerts[prefKey[u.kind]]!==false);
  }).sort(function(a,b){
    var am=short&&a.exam===short?0:1,bm=short&&b.exam===short?0:1;
    if(am!==bm)return am-bm;
    return a.date<b.date?-1:1;
  });
  if(!open.length)return null;
  var u=open[0],n=updDays(u.date),db=updDateBox(u.date),prefix;
  if(u.kind==="dates")prefix=n===0?"Exam today":n===1?"Exam tomorrow":"Exam in "+n+" days";
  else if(u.kind==="apply")prefix=n===0?"Last date today":n===1?"Last date tomorrow":"Last date in "+n+" days";
  else if(u.kind==="admit")prefix=n===0?"Admit card today":"Admit card in "+n+" days";
  else prefix=n===0?"Result today":"Result in "+n+" days";
  return {id:"alert-"+u.kind+"-"+(u.exam||"all")+"-"+u.date,type:"alert",
    title:prefix+": "+u.title,
    text:u.detail+" "+u.board+" · "+db.full+".",
    route:"updates",when:n===0?"Today":n===1?"Tomorrow":db.full,
    ts:Date.now()-15*60000,read:false};
}
function seedNotifications(){
  var now=Date.now(),list=[];
  var alert=dynamicAlertNotification();
  if(alert)list.push(alert);
  list.push({id:"admin-daily-quiz",type:"admin",title:"Daily quiz is live",
    text:"10 questions · J&K GK + current affairs. Finish it to keep your streak alive.",
    route:"daily-quiz",when:"Today · 7:00 AM",ts:now-2*3600000,read:false});
  list.push({id:"activity-result",type:"activity",title:"Your result is ready",
    text:"FAA Full Mock Test 1 · 86/120. Topic-wise analysis and weak topics are waiting.",
    route:"result",when:"Yesterday",ts:now-26*3600000,read:false});
  list.push({id:"admin-live-mock",type:"admin",title:"State-wide mock is live",
    text:"J&K state-wide mock test is open until 8 PM. Join free from Home.",
    route:"player",when:"Yesterday",ts:now-30*3600000,read:true});
  list.push({id:"activity-weak-topic",type:"activity",title:"Computer Fundamentals needs a little work",
    text:"Your lowest topic right now. One focused sectional moves the score fastest.",
    route:"revise",when:"Yesterday",ts:now-32*3600000,read:true});
  list.push({id:"activity-coins",type:"activity",title:"You have "+WALLET.balance+" JKEXAM Coins",
    text:"Coins pay for test series, single tests, courses and PRO. 10 coins = ₹1.",
    route:"profile",when:"2 days ago",ts:now-2*86400000,read:true});
  return list;
}
function allUserNotifications(){
  var base=notifBackend||seedNotifications(),seen={},out=[];
  (notifPushed||[]).concat(base||[]).forEach(function(r,i){
    var n=normalizeNotification(r,i);
    if(seen[n.id])return;
    seen[n.id]=1;
    n.read=n.read||!!(notifRead&&notifRead[n.id]);
    out.push(n);
  });
  return out.sort(function(a,b){return b.ts-a.ts});
}
function notifUnreadCount(){
  if(!memberOn)return 0;
  return allUserNotifications().filter(function(n){return !n.read}).length;
}
function renderNotifications(){
  var unread=notifUnreadCount();
  Array.prototype.forEach.call(document.querySelectorAll("[data-notif-count]"),function(b){
    b.textContent=unread>9?"9+":String(unread);
    b.hidden=unread===0;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-notif-btn]"),function(b){
    b.setAttribute("aria-label",unread?"Notifications, "+unread+" unread":"Notifications, no unread");
    b.title=unread?"Notifications · "+unread+" unread":"Notifications";
  });
  var panel=$("notifPanel");if(!panel)return;
  var all=allUserNotifications();
  var counts={all:all.length,alert:0,admin:0,activity:0};
  all.forEach(function(n){counts[n.type]++});
  var shown=notifFilter==="all"?all:all.filter(function(n){return n.type===notifFilter});
  var chips=[["all","All"],["alert","Alerts"],["admin","JKEXAM"],["activity","Activity"]]
    .map(function(c){
      return '<button type="button" class="notif-filter'+(notifFilter===c[0]?" sel":"")+'" data-notif-filter="'+c[0]+'" aria-pressed="'+(notifFilter===c[0])+'">'+c[1]+'<span class="n">'+counts[c[0]]+'</span></button>';
    }).join("");
  var items=shown.length?shown.map(function(n){
      return '<button type="button" class="notif-item'+(n.read?"":" unread")+'" data-notif-id="'+esc(n.id)+'" aria-label="'+esc(n.title+(n.read?"":", unread"))+'">'
      +notifIcon(n.type)
      +'<span><b>'+esc(n.title)+'</b>'+(n.text?'<p>'+esc(n.text)+'</p>':"")
      +'<span class="notif-meta"><span class="kind">'+notifKindLabel(n.type)+'</span><span aria-hidden="true">·</span><span>'+esc(notifWhen(n))+'</span></span></span>'
      +'<span class="notif-dot" aria-hidden="true"></span></button>';
    }).join("")
    :'<div class="notif-empty">'+notifIcon("alert")+'<b>No notifications yet</b>'
      +(notifFilter==="alert"?"Exam alerts for your chosen exam will appear here. Check your alert switches in Profile."
        :notifFilter==="admin"?"Messages from JKEXAM will appear here."
        :notifFilter==="activity"?"Results, coins and other activity will appear here."
        :"Exam alerts, messages from JKEXAM and your activity will appear here.")
      +'</div>';
  panel.innerHTML='<div class="notif-head"><h4>Notifications</h4>'
    +(unread?'<span class="notif-unread">'+unread+' unread</span>':"")
    +'<button type="button" class="notif-mark" onclick="markAllNotificationsRead()"'+(unread?"":" disabled")+'>Mark all read</button>'
    +'<button type="button" class="notif-x" onclick="closeNotifications(true)" aria-label="Close notifications">✕</button></div>'
    +'<div class="notif-filters" role="group" aria-label="Filter notifications">'+chips+'</div>'
    +'<div class="notif-list" tabindex="0" aria-label="Notification list">'+items+'</div>'
    +'<div class="notif-foot"><button type="button" class="primary" onclick="closeNotifications();routeTo(\'updates\')">Exam updates</button>'
    +'<button type="button" class="ghost" onclick="closeNotifications();routeTo(\'profile\')">Alert settings</button></div>';
  Array.prototype.forEach.call(panel.querySelectorAll("[data-notif-filter]"),function(b){
    b.addEventListener("click",function(){notifFilter=b.getAttribute("data-notif-filter");renderNotifications()});
  });
  Array.prototype.forEach.call(panel.querySelectorAll("[data-notif-id]"),function(b){
    b.addEventListener("click",function(){openNotification(b.getAttribute("data-notif-id"))});
  });
}
function notifApiReady(){
  return typeof JKEXAM_CONFIG!=="undefined"&&!JKEXAM_CONFIG.useMockData&&!!JKEXAM_CONFIG.apiBase;
}
function markNotificationRead(id){
  notifRead[id]=1;saveNotifState();
  if(notifApiReady())JKEXAM_API.post("notificationRead",{id:id}).catch(function(){});
}
function markAllNotificationsRead(){
  allUserNotifications().forEach(function(n){notifRead[n.id]=1});
  saveNotifState();renderNotifications();
  if(notifApiReady())JKEXAM_API.post("notificationsReadAll",{}).catch(function(){});
}
function openNotification(id){
  var n=allUserNotifications().filter(function(x){return x.id===id})[0];
  if(!n)return;
  markNotificationRead(id);
  closeNotifications();
  renderNotifications();
  if(n.actionUrl){window.open(n.actionUrl,"_blank","noopener");return}
  if(n.route==="daily-quiz")startPlayer("Daily Quiz · J&K GK + Current Affairs");
  else routeTo(n.route||"updates");
}
function closeNotifications(returnFocus){
  var panel=$("notifPanel");
  if(panel)panel.hidden=true;
  Array.prototype.forEach.call(document.querySelectorAll("[data-notif-btn]"),function(b){
    b.setAttribute("aria-expanded","false");
  });
  if(returnFocus){
    var btn=document.querySelector("[data-notif-btn]");
    /* focus the bell the student can actually see in this shell */
    Array.prototype.forEach.call(document.querySelectorAll("[data-notif-btn]"),function(b){
      if(b.offsetParent!==null)btn=b;
    });
    if(btn)btn.focus();
  }
}
function openNotifications(){
  if(!memberOn){openLogin("dashboard");return}
  closeUserMenu();closeThemeMenu();
  renderNotifications();
  var panel=$("notifPanel");if(!panel)return;
  panel.hidden=false;
  Array.prototype.forEach.call(document.querySelectorAll("[data-notif-btn]"),function(b){
    b.setAttribute("aria-expanded","true");
  });
  loadUserNotifications();
  var x=panel.querySelector(".notif-x");if(x)x.focus();
}
function toggleNotifications(e){
  if(e)e.stopPropagation();
  var panel=$("notifPanel");
  if(panel&&!panel.hidden){closeNotifications();return}
  openNotifications();
}
function openNotificationsFromMenu(e){
  if(e)e.stopPropagation();
  closeUserMenu();
  openNotifications();
}
/* Generated events and instant admin push land here. Same id again
   replaces the old item and marks it unread, so a re-sent alert
   surfaces instead of duplicating. */
function pushUserNotification(row){
  if(!memberOn)return null;
  bindNotificationOwner();
  var n=normalizeNotification(row,0);
  if(!row||!row.ts)n.ts=Date.now();
  n.when=row&&row.when?row.when:"Just now";
  n.read=false;
  delete notifRead[n.id];
  notifPushed=notifPushed.filter(function(x){return String(x.id)!==n.id});
  notifPushed.unshift(n);
  notifPushed=notifPushed.slice(0,30);
  saveNotifState();renderNotifications();
  return n;
}
window.pushUserNotification=pushUserNotification;
function setUserNotifications(rows){
  if(!memberOn||!Array.isArray(rows))return;
  bindNotificationOwner();
  notifBackend=rows.map(function(r,i){return normalizeNotification(r,i)});
  renderNotifications();
}
window.setUserNotifications=setUserNotifications;
function loadUserNotifications(force){
  if(!memberOn||!notifApiReady())return;
  if(!force&&Date.now()-notifLoadedAt<30000)return;
  notifLoadedAt=Date.now();
  var owner=notifOwner;
  JKEXAM_API.get("notifications").then(function(rows){
    if(!memberOn||notifOwner!==owner)return;
    var list=Array.isArray(rows)?rows:(rows&&(rows.items||rows.notifications));
    if(Array.isArray(list))setUserNotifications(list);
  }).catch(function(e){if(window.console)console.warn(e.message)});
}
function initUserNotifications(){
  renderNotifications();
  if(memberOn)loadUserNotifications(true);
}
document.addEventListener("click",function(e){
  if(!document.contains(e.target))return; /* theme re-render replaces the clicked button */
  var m=$("userMenu");
  if(m&&m.classList.contains("on")&&!m.contains(e.target)&&!(e.target.closest&&e.target.closest("[data-user-menu-btn]")))closeUserMenu();
  var tm=$("themeMenu");
  if(tm&&tm.classList.contains("on")&&!tm.contains(e.target)&&!(e.target.closest&&e.target.closest("[data-theme-btn]")))closeThemeMenu();
  var np=$("notifPanel");
  if(np&&!np.hidden&&!np.contains(e.target)&&!(e.target.closest&&e.target.closest("[data-notif-btn]")))closeNotifications();
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeUserMenu();closeThemeMenu();closeNotifications()}});

/* ===== niche patterns (patterns inspired by leading exam apps & J&K sites; content is JKEXAM sample) ===== */
/* Daily knowledge capsule: NOT PYQs and NOT exam notifications (those
   live in the PYQ Vault beside it and in Updates). One fresh set of
   five one-liners every morning at 7 AM, a different theme each day,
   last seven days tappable below the list. In production the day's
   capsule comes from GET /capsule/today (see Backend guide); the bank
   below is the sample rotation, picked by date so it changes daily. */
function capsuleFor(offset){
  var now=new Date();
  var day=new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset);
  var epochDay=Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/86400000);
  var idx=((epochDay%CAPSULE_BANK.length)+CAPSULE_BANK.length)%CAPSULE_BANK.length;
  return {date:day,cap:CAPSULE_BANK[idx]};
}
function capsuleDayLabel(offset,date){
  if(offset===0)return "Today";
  if(offset===-1)return "Yesterday";
  return date.toLocaleDateString("en-IN",{weekday:"long"});
}
function caCapsuleHTML(N,home){
  var today=capsuleFor(0);
  var date=today.date.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
  var week="";
  for(var o=-6;o<=0;o++){
    var d=capsuleFor(o).date;
    week+='<button type="button" class="cap-day'+(o===0?" sel":"")+'" data-cap-day="'+o+'" aria-pressed="'+(o===0)+'" aria-label="Capsule for '+d.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})+'" onclick="capsuleShow('+o+')"><span>'+d.toLocaleDateString("en-IN",{weekday:"short"})+'</span><b>'+d.getDate()+'</b></button>';
  }
  return '<section class="niche-card" data-niche="ca" aria-label="Daily knowledge capsule">'
  +'<div class="niche-head"><span class="badge b-best">Daily knowledge capsule</span><span class="meta-tag" data-cap-date>'+date+' · 7 AM</span></div>'
  +'<h4 data-cap-title>Today: '+today.cap.theme+' in 5 one-liners</h4>'
  +'<p class="sub">A fresh set every morning, two minutes to revise. Just knowledge for the exam, notifications and dates stay in Exam updates.</p>'
  +'<ol class="ca-list" data-cap-list>'+today.cap.items.map(function(t,i){return '<li><b>'+(i+1)+'</b><span>'+t+'</span></li>'}).join("")+'</ol>'
  +'<div class="cap-week"><span class="cap-week-lab">Last<br>7 days</span>'+week+'</div>'
  +'<div class="niche-acts"><button class="btn-sm purple" style="padding:13px 20px" onclick="startPlayer(\'Daily Quiz · J&K GK + Current Affairs\')">Quiz me on today’s capsule</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 20px" data-cap-study onclick="'+N+'(\'study\')">Study notes</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 20px" data-cap-today hidden onclick="capsuleShow(0)">Back to today</button></div></section>';
}
/* Tapping a day in the strip swaps every capsule copy (home mobile,
   home desktop, dashboard) to that day's set, so they never disagree. */
function capsuleShow(offset){
  capsuleOffset=Math.max(-6,Math.min(0,offset));
  var got=capsuleFor(capsuleOffset);
  var date=got.date.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
  Array.prototype.forEach.call(document.querySelectorAll('[data-niche="ca"]'),function(card){
    var title=card.querySelector("[data-cap-title]");
    if(title)title.textContent=capsuleDayLabel(capsuleOffset,got.date)+": "+got.cap.theme+" in 5 one-liners";
    var tag=card.querySelector("[data-cap-date]");
    if(tag)tag.textContent=date+(capsuleOffset===0?" · 7 AM":"");
    var list=card.querySelector("[data-cap-list]");
    if(list)list.innerHTML=got.cap.items.map(function(t,i){return '<li><b>'+(i+1)+'</b><span>'+t+'</span></li>'}).join("");
    Array.prototype.forEach.call(card.querySelectorAll("[data-cap-day]"),function(b){
      var on=parseInt(b.getAttribute("data-cap-day"),10)===capsuleOffset;
      b.classList.toggle("sel",on);b.setAttribute("aria-pressed",on?"true":"false");
    });
    var study=card.querySelector("[data-cap-study]"),back=card.querySelector("[data-cap-today]");
    if(study)study.hidden=capsuleOffset!==0;
    if(back)back.hidden=capsuleOffset===0;
  });
}
function pyqHeading(key){
  if(key==="recent")return "Previous-year papers";
  if(key==="none")return examShort(chosenExam)+" previous-year papers";
  return PYQ_LABEL[key]+" previous-year papers";
}
function pyqSub(key){
  var label=key==="none"?examShort(chosenExam):(PYQ_LABEL[key]||"");
  return key==="recent"
    ?"Recent JKSSB papers in the exact exam pattern. Select your exam and its papers will load here."
    :key==="none"
    ?"Papers for your chosen exam will appear here as soon as they are added to the vault."
    :"Showing "+label+" papers for your chosen exam, exact exam pattern, every solution explained after you submit.";
}
function pyqNote(key){
  var label=key==="none"?examShort(chosenExam):(PYQ_LABEL[key]||"");
  return key==="recent"?"Recent papers · 33 PYQs in the catalogue · English & Urdu"
    :key==="none"?"No "+label+" papers yet · 33 PYQs in the catalogue"
    :"Showing "+label+" · 33 PYQs in the catalogue · English & Urdu";
}
function pyqVaultHTML(N){
  var papers=[
    {exam:"FAA",year:"2024",title:"FAA Previous Year Paper 2024",meta:"120 questions · 120 min · English &amp; Urdu",price:"Free",free:true,cta:"Attempt",act:"startPlayer('FAA Previous Year Paper 2024')"},
    {exam:"SI Telecom",year:"2023",title:"SI Telecom · Previous Year Paper 2023",meta:"100 questions · 120 min · English &amp; Urdu",price:"Free",free:true,cta:"Attempt",act:"startPlayer('SI Telecom · Previous Year Paper 2023')"},
    {exam:"JE Civil",year:"2022",title:"JE Civil · Previous Year Paper 2022",meta:"120 questions · 120 min · English &amp; Urdu",price:"In series · ₹99",free:false,cta:"View series",act:"openSeriesForExam('JE Civil','"+N+"')"}
  ];
  var key=pyqActiveKey();
  var shown=papers.filter(function(p){return key==="recent"||p.exam===key}).length;
  return '<section class="niche-card" data-niche="pyq" data-pyq-nav="'+N+'" aria-label="PYQ Vault, previous-year papers">'
  +'<div class="pyq-head"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg></span><span class="lab">PYQ Vault</span><span class="count" data-pyq-count>'+(key==="recent"?"33 papers":shown+(shown===1?" paper shown":" papers shown"))+'</span></div>'
  +'<h4 data-pyq-heading>'+esc(pyqHeading(key))+'</h4><p class="sub" data-pyq-sub>'+esc(pyqSub(key))+'</p>'
  +'<div class="pyq-list">'+papers.map(function(p){
      return '<div class="pyq-row" data-pyq-exam="'+p.exam+'"'+((key==="recent"||p.exam===key)?"":" hidden")+'><div class="pyq-year"><b>'+p.year+'</b><span>JKSSB</span></div>'
      +'<div class="grow"><b>'+p.title+'</b><span>'+p.meta+' <span class="pyq-price '+(p.free?"free":"paid")+'">'+p.price+'</span></span></div>'
      +'<button class="pyq-attempt'+(p.free?"":" ghost")+'" onclick="'+p.act+'" aria-label="'+p.cta+': '+p.title+'">'+p.cta+'</button></div>';
    }).join("")
  +'<div class="pyq-empty" data-pyq-empty'+(shown?" hidden":"")+'><b data-pyq-empty-title>'+(key==="none"?esc("No PYQ papers for "+examShort(chosenExam)+" yet"):"")+'</b><p>We will add them here as soon as they are in the vault. Select another exam and its papers will load here instead.</p>'
  +'<button class="btn-sm ghostb" onclick="openExamSheet()">Select another exam</button></div></div>'
  +'<div class="niche-acts pyq-foot"><span class="note" data-pyq-note>'+esc(pyqNote(key))+'</span>'
  +'<button class="browse" data-pyq-browse onclick="openPyq(\''+N+'\',\'\')">Browse 33 papers</button></div></section>';
}
/* Papers follow the chosen exam everywhere: Home + Dashboard, mobile + web
   copies all re-render from pyqActiveKey() whenever the exam changes. */
function syncPyqVaults(){
  var key=pyqActiveKey();
  var label=key==="none"?examShort(chosenExam):(PYQ_LABEL[key]||"");
  var query=key==="FAA"?"FAA":key==="SI Telecom"?"SI":key==="JE Civil"?"JE":"";
  Array.prototype.forEach.call(document.querySelectorAll('[data-niche="pyq"]'),function(card){
    var N=card.getAttribute("data-pyq-nav")||"go";
    var shown=0;
    Array.prototype.forEach.call(card.querySelectorAll(".pyq-row"),function(r){
      r.hidden=!(key==="recent"||r.getAttribute("data-pyq-exam")===key);
      if(!r.hidden)shown++;
    });
    var heading=card.querySelector("[data-pyq-heading]");if(heading)heading.textContent=pyqHeading(key);
    var sub=card.querySelector("[data-pyq-sub]");if(sub)sub.textContent=pyqSub(key);
    var count=card.querySelector("[data-pyq-count]");
    if(count)count.textContent=key==="recent"?"33 papers":shown+(shown===1?" paper shown":" papers shown");
    var empty=card.querySelector("[data-pyq-empty]");
    if(empty){
      empty.hidden=shown>0;
      var et=empty.querySelector("[data-pyq-empty-title]");
      if(et)et.textContent=label?"No PYQ papers for "+label+" yet":"No PYQ papers yet";
    }
    var note=card.querySelector("[data-pyq-note]");if(note)note.textContent=pyqNote(key);
    var browse=card.querySelector("[data-pyq-browse]");
    if(browse){
      browse.textContent=query?("Browse "+label+" papers"):"Browse 33 papers";
      browse.setAttribute("onclick","openPyq('"+N+"','"+query+"')");
    }
  });
}
function openPyq(N,q){
  var exam=q==="FAA"?"FAA":q==="SI"?"SI Telecom":q==="JE"?"JE Civil":"all";
  setTestFilter({type:"PYQ",q:"",exam:exam,free:false});
  if(N==="wGo")wGo("tests");else go("tests");
  toast(q?("PYQ Vault, showing "+q+" previous-year papers"):"PYQ Vault, previous-year papers");
}
function weightageHTML(N){
  var chips=[["J&K GK","~25%"],["Accountancy","~30%"],["English","~15%"],["Computer","~15%"],["Reasoning","~15%"]];
  return '<section class="weightage" data-niche="weightage"><h4>Syllabus weightage</h4>'
  +'<p class="sub">Where the marks usually sit, plan hours in this order. Tap a subject to study it.</p>'
  +'<div class="wchips">'+chips.map(function(c,i){return '<button class="wchip" onclick="openSubject(\''+N+'\','+[0,1,2,3,4][i]+')">'+c[0]+' <b>'+c[1]+'</b></button>'}).join("")+'</div></section>';
}
function oneLinersHTML(N){
  var cards=[
    ["Who wrote Rajatarangini?","Kalhana, 12th century."],
    ["J&amp;K became a UT on…?","31 October 2019."],
    ["First Dogra ruler of J&amp;K?","Maharaja Gulab Singh (1846)."],
    ["Largest freshwater lake in J&amp;K?","Wular Lake, Bandipora."]
  ];
  return '<section class="niche-card" data-niche="oneliners"><div class="niche-head"><span class="badge b-free">Rapid revision</span></div>'
  +'<h4>One-liner revision cards</h4><p class="sub">Read the question, say the answer out loud, then tap to check, retrieval is what makes it stick.</p>'
  +'<div class="oneliner-grid">'+cards.map(function(c){
    return '<button class="oneliner" aria-expanded="false" onclick="var o=this.classList.toggle(\'open\');this.setAttribute(\'aria-expanded\',o)"><span class="q">'+c[0]+'</span><span class="a">✓ '+c[1]+'</span><span class="hint">TAP TO REVEAL</span></button>';
  }).join("")+'</div>'
  +'<div class="niche-acts"><button class="btn-sm purple" style="padding:13px 20px" onclick="openFlashcards(\''+N+'\',0)">More in flashcards</button></div></section>';
}
function alertToggle(b,label,key){
  var on=b.classList.toggle("on");b.setAttribute("aria-pressed",on?"true":"false");
  if(b.lastChild&&b.lastChild.nodeType===3)b.lastChild.textContent=on?"On":"Off";
  if(key&&PROFILE.alerts){
    PROFILE.alerts[key]=on;
    try{localStorage.setItem("jkexam-alerts",JSON.stringify(PROFILE.alerts))}catch(e){}
    Array.prototype.forEach.call(document.querySelectorAll('[data-alert="'+key+'"]'),function(x){
      x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false");
      if(x.lastChild&&x.lastChild.nodeType===3)x.lastChild.textContent=on?"On":"Off";
    });
  }
  if(on&&memberOn&&typeof pushUserNotification==="function")
    pushUserNotification({id:"alert-pref-"+(key||label),type:"alert",title:label+" alerts are on",
      text:"Official notices will land here and on WhatsApp.",route:"updates"});
  if(typeof renderNotifications==="function")renderNotifications();
  toast(label+" alerts "+(on?"on · WhatsApp ping on the official notice":"off"));
}
function leaderboardCardHTML(N){
  return '<section class="niche-card" data-niche="leaderboard"><div class="niche-head"><span class="badge b-exam">Daily leaderboard</span></div>'
  +'<h4>Streak &amp; standings</h4><p class="sub">6-day streak · finish today’s quiz to keep it alive.</p>'
  +'<div class="lb-mini">'+leaderboardHTML(true)+'</div>'
  +'<div class="niche-acts"><button class="btn-sm purple" style="padding:13px 20px" onclick="'+N+'(\'join\')">Join class quiz</button>'
  +'<button class="btn-sm ghostb" style="padding:13px 20px" onclick="startPlayer(\'Daily Quiz · J&K GK + Current Affairs\')">Daily quiz</button></div></section>';
}
function weakTopicsHTML(N){
  var rows=[["Computer Fundamentals",41,3],["Accountancy &amp; Finance",64,1]];
  return '<section class="niche-card weak-card member-only" data-niche="weak" style="margin:0 0 16px"><div class="niche-head"><span class="badge b-neg">Fix these first</span></div>'
  +'<h4>Weak topics → practice</h4><p class="sub">Your two lowest topics in this attempt, one focused sectional each moves the score fastest.</p>'
  +'<div class="weak-rows">'+rows.map(function(r){
    return '<div class="weak-row"><b>'+r[0]+'</b><span class="pct">'+r[1]+'%</span>'
    +'<button class="btn-sm purple" onclick="'+N+'(\'player\')">Practice now</button>'
    +'<button class="btn-sm ghostb" onclick="openSubject(\''+N+'\','+r[2]+')">Read notes</button></div>';
  }).join("")+'</div>'
  +'<div class="niche-acts"><button class="btn-sm mint" style="padding:13px 20px" onclick="'+N+'(\'revise\')">Open revise queue</button></div></section>';
}
function nicheInsert(anchor,html,position){
  if(!anchor)return;
  var wrap=document.createElement("div");wrap.innerHTML=html;
  var node=wrap.firstChild;
  var scope=anchor.closest(".screen,.w-screen")||document;
  if(scope.querySelector('[data-niche="'+node.getAttribute("data-niche")+'"]'))return;
  if(position==="after")anchor.parentNode.insertBefore(node,anchor.nextSibling);
  else if(position==="before")anchor.parentNode.insertBefore(node,anchor);
  else anchor.appendChild(node);
}
function injectNiche(){
  /* home: CA capsule + PYQ vault in the Daily capsule & PYQs section */
  Array.prototype.forEach.call(document.querySelectorAll("[data-home-niche]"),function(host){
    if(host.querySelector('[data-niche-grid="home"]'))return;
    var N=host.closest("#w-home")?"wGo":"go";
    var grid=document.createElement("div");grid.className="niche-grid";grid.setAttribute("data-niche-grid","home");
    grid.innerHTML=caCapsuleHTML(N,true)+pyqVaultHTML(N);
    host.appendChild(grid);
  });
  /* dashboard: CA capsule + leaderboard/streak (re-injected after member re-render) */
  [["mDash","go"],["wDash","wGo"]].forEach(function(pair){
    var host=$(pair[0]);if(!host)return;
    var page=host.querySelector(".dash-page");if(!page||page.querySelector('[data-niche="ca"]'))return;
    var grid=document.createElement("div");grid.className="niche-grid";
    grid.innerHTML=caCapsuleHTML(pair[1])+pyqVaultHTML(pair[1]);
    page.appendChild(grid);
    nicheInsert(page,leaderboardCardHTML(pair[1]),"append");
  });
  /* study + revise: one-liners */
  [["mStudy","go"],["wStudy","wGo"],["mRevise","go"],["wRevise","wGo"]].forEach(function(pair){
    var host=$(pair[0]);if(host)nicheInsert(host.firstChild||host,oneLinersHTML(pair[1]),"append");
  });
  /* exam selector: syllabus weightage (series detail renders its own, FAA only) */
  [["mExamSelect","go"],["wExamSelect","wGo"]].forEach(function(pair){
    var host=$(pair[0]);if(host)nicheInsert(host,weightageHTML(pair[1]),"append");
  });
  /* result: weak topics -> practice, before answer review */
  [["mResult","go"],["wResult","wGo"]].forEach(function(pair){
    var host=$(pair[0]);if(!host)return;
    var heads=host.querySelectorAll(".app-sec-head"),anchor=null;
    Array.prototype.forEach.call(heads,function(h){if(h.textContent.indexOf("Review answers")>-1)anchor=h});
    if(anchor)nicheInsert(anchor,weakTopicsHTML(pair[1]),"before");
    else nicheInsert(host,weakTopicsHTML(pair[1]),"append");
  });
  renderUserMenu();
  if(capsuleOffset!==0)capsuleShow(capsuleOffset); /* re-injected copies match the day being read */
  syncPyqVaults();
}
injectNiche();
if(chosenExam)setChosenExam(chosenExam); /* restore persisted exam: hero banner, tests filter + PYQ Vault */

/* ---------- Info pages: About / Contact / Privacy / Terms / Refund ----------
   One shared renderer per page for both shells (Mobile + Main), like
   Courses/Profile. Reached from the footer links (#/about etc.). */
function infoScroll(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}
function infoHero(chip,title,sub){
  return '<div class="info-hero"><span class="chip">'+chip+'</span><h3>'+title+'</h3><p>'+sub+'</p></div>';
}
function infoLegal(p,chip,title,sub,sections){
  var toc=sections.map(function(x){return '<button onclick="infoScroll(\''+p+'-'+x[0]+'\')">'+x[1]+'</button>'}).join("");
  var body=sections.map(function(x){
    return '<section class="info-doc" id="'+p+'-'+x[0]+'"><h4>'+x[1]+'</h4>'+x[2]+'</section>';
  }).join("");
  return '<div class="info-page">'+infoHero(chip,title,sub)
    +'<p class="info-updated">Last updated: 20 December 2026</p>'
    +'<div class="info-legal"><nav class="info-toc" aria-label="Contents"><h5>Contents</h5>'+toc+'</nav>'
    +'<div class="info-body">'+body
    +''
    +'</div></div></div>';
}
function aboutHTML(){
  return '<div class="info-page">'
  +'<div class="info-hero"><span class="chip">About JKEXAM</span><h3>Built for J&amp;K aspirants, <em>by focus</em></h3>'
  +'<p>JKEXAM helps students preparing for JKSSB, JKPSC and J&amp;K Police exams practise the way the exam actually feels, full mocks, previous-year papers, topic notes and daily revision, in English &amp; Urdu.</p>'
  +'<div class="acts"><button class="btn-sm" style="background:var(--saffron);color:#0B2856" onclick="startPlayer()">Start a free mock</button>'
  +'<button class="btn-sm ghostb" onclick="go(\'tests\')">Browse 112 tests</button></div></div>'
  +'<div class="info-stats">'
  +'<div class="info-stat"><b>112</b><span>tests, mocks, sectionals &amp; PYQs</span></div>'
  +'<div class="info-stat"><b>64 free</b><span>tests, no signup needed</span></div>'
  +'<div class="info-stat"><b>458</b><span>study notes, topic-wise</span></div>'
  +'<div class="info-stat"><b>96</b><span>flashcard decks for revision</span></div></div>'
  +'<h4 class="info-sec-h">Our mission</h4>'
  +'<p class="info-sec-sub">Good preparation for J&amp;K exams should not depend on where you live or what you can pay for coaching. We build one focused library for JKSSB and JKPSC syllabi, J&amp;K GK, Accountancy, Computer Fundamentals and the rest, so an aspirant in any district can practise daily, see exactly which topics are weak, and fix them before exam day.</p>'
  +'<div class="info-grid">'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-mint2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg></div><h4>Mocks &amp; PYQs</h4><p>Timed tests with the real pattern, negative marking, question palette and detailed solutions, plus previous-year papers by exam and year.</p><a class="go" href="#/tests">Browse tests</a></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-saffron2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg></div><h4>Notes in English &amp; Urdu</h4><p><b>458 study notes</b> written topic by topic for the J&amp;K syllabus, readable in minutes and easy to bookmark for revision.</p><a class="go" href="#/study">Browse notes</a></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-pink)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/></svg></div><h4>Revision that sticks</h4><p><b>96 flashcard decks</b> with spaced repetition resurface the cards you miss, so weak topics get fixed first, ten focused minutes a day.</p><a class="go" href="#/revise">Start revising</a></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-blue)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/></svg></div><h4>Exam updates</h4><p>Notifications, exam dates, admit cards and results for JKSSB, JKPSC and J&amp;K Police, tracked in one place so you never miss a deadline.</p><a class="go" href="#/updates">See updates</a></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--lilac2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 4 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/></svg></div><h4>Courses &amp; PRO Pass</h4><p>Structured video courses and one PRO Pass for premium mocks and full analysis across every exam, with free tests first, always.</p><a class="go" href="#/courses">Explore courses</a></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-mint2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg></div><h4>Join a class</h4><p>Teachers run live quizzes with a class code or QR scan, join from anywhere and compete with your batch in real time.</p><a class="go" href="#/join">Join class</a></div>'
  +'</div>'
  +'<h4 class="info-sec-h">Made for Jammu &amp; Kashmir</h4>'
  +'<p class="info-sec-sub">National platforms treat J&amp;K GK as a footnote. Here it is the centre: J&amp;K history, geography, polity and current affairs, questions in the style JKSSB and JKPSC actually ask, and support that replies within one working day.</p>'
  +'<div class="info-note"><b>Please note:</b> JKEXAM is an independent preparation platform. We are <b>not affiliated with, endorsed by, or connected to JKSSB, JKPSC, J&amp;K Police or the Government of Jammu &amp; Kashmir</b>. Always confirm notifications, dates and eligibility on the official board websites.</div>'
  +'<div class="info-cta"><div class="grow"><h4>Try a free mock first</h4><p>64 tests are free, no signup, full player, instant result and analysis.</p></div><button onclick="startPlayer()">Start free mock</button></div>'
  +'</div>';
}
function contactHTML(p){
  return '<div class="info-page">'
  +infoHero("Contact us","Talk to <em>JKEXAM</em>","Payments, access, a wrong answer, or a suggestion, send us a message and we will get back to you. We aim to reply <b>within one working day</b>.")
  +'<div class="info-grid">'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-mint2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg></div><h4>Message us</h4><p>Use the form below for anything account- or payment-related. Include your registered phone number so we can find your account quickly.</p></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-pink)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/></svg></div><h4>Instagram</h4><p>Daily J&amp;K GK, important dates and exam reminders at <b>@jkexam</b>. DMs are open for quick questions.</p><a class="go" href="https://www.instagram.com/jkexam/" target="_blank" rel="noopener">@jkexam on Instagram</a></div>'
  +'<div class="info-card"><div class="ic" style="background:var(--tint-saffron2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></div><h4>Email</h4><p><b>support@jkexam.in</b></p><p style="margin-top:4px">We reply within 24 hours on working days. The form and Instagram work too.</p></div>'
  +'</div>'
  +'<form class="info-form" id="'+p+'-cf" novalidate onsubmit="return contactSubmit(event,\''+p+'\')">'
  +'<h4 style="font-size:17px;color:var(--navy-text);margin-bottom:14px">Send a message</h4>'
  +'<div class="form-grid">'
  +'<div class="field"><label for="'+p+'-cf-name">Your name</label><input id="'+p+'-cf-name" type="text" autocomplete="name" placeholder="e.g. Aaqib Dar"><p class="info-err" id="'+p+'-cf-name-err">Please enter your name.</p></div>'
  +'<div class="field"><label for="'+p+'-cf-contact">Phone or email</label><input id="'+p+'-cf-contact" type="text" autocomplete="email" placeholder="10-digit mobile or email"><p class="info-err" id="'+p+'-cf-contact-err">Enter a valid 10-digit mobile number or email address.</p></div>'
  +'</div>'
  +'<div class="field"><label for="'+p+'-cf-subject">Subject</label><select id="'+p+'-cf-subject">'
  +'<option value="">Choose a subject…</option><option>Payment &amp; refund</option><option>Login problem</option><option>Test access or result</option><option>Wrong answer or content</option><option>Courses &amp; PRO Pass</option><option>Exam updates</option><option>Something else</option></select>'
  +'<p class="info-err" id="'+p+'-cf-subject-err">Please choose a subject.</p></div>'
  +'<div class="field"><label for="'+p+'-cf-msg">Message</label><textarea id="'+p+'-cf-msg" placeholder="Tell us what happened, test name, date and payment details help us solve it faster."></textarea>'
  +'<p class="info-err" id="'+p+'-cf-msg-err">Please write a little more (at least 10 characters).</p></div>'
  +'<button class="btn-sm purple" type="submit" style="width:100%;padding:14px">Send message</button>'
  +'<p style="font-size:12px;color:var(--muted);text-align:center;margin-top:10px">We reply within one working day. Never share your password or bank PIN with anyone · JKEXAM will never ask for them.</p>'
  +'</form>'
  +'<div class="info-success" id="'+p+'-cf-ok" hidden><div class="tick">✓</div><h4>Message received</h4>'
  +'<p id="'+p+'-cf-ok-text">Thanks, we will reply within one working day.</p>'
  +'<button class="btn-sm ghostb" style="margin-top:14px" onclick="contactReset(\''+p+'\')">Send another message</button>'
  +'</div>'
  +'<h4 class="info-sec-h">Quick answers</h4>'
  +'<div class="info-faq">'
  +'<details><summary>How do I get a refund?</summary><p>Series and PRO Pass purchases carry a 7-day refund window. See the <a href="#/refund">Refund policy</a> for eligibility and how to request one.</p></details>'
  +'<details><summary>I forgot my password. What should I do?</summary><p>Tap “Forgot password?” on the login sheet and we will email you a reset link. If you signed up with Google or Apple, use “Continue with Google” or “Continue with Apple” instead, there is no JKEXAM password to reset.</p></details>'
  +'<details><summary>Can I change my exam after choosing one?</summary><p>Yes, open your profile and switch exams anytime. Your test history and weak topics stay saved.</p></details>'
  +'<details><summary>I found a wrong answer in a test.</summary><p>Choose “Wrong answer or content” above and tell us the test and question. We review every report and fix confirmed errors.</p></details>'
  +'</div></div>';
}
function contactField(p,id,ok){
  var el=$(p+"-cf-"+id),err=$(p+"-cf-"+id+"-err");
  if(el)el.setAttribute("aria-invalid",ok?"false":"true");
  if(err)err.classList.toggle("on",!ok);
  return ok;
}
function contactSubmit(ev,p){
  ev.preventDefault();
  var name=$(p+"-cf-name").value.trim();
  var contact=$(p+"-cf-contact").value.trim();
  var subject=$(p+"-cf-subject").value;
  var msg=$(p+"-cf-msg").value.trim();
  var digits=contact.replace(/[\s-]/g,"").replace(/^\+91/,"");
  var contactOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)||/^[6-9]\d{9}$/.test(digits);
  var ok=true,first=null;
  [["name",name.length>=2],["contact",contactOk],["subject",!!subject],["msg",msg.length>=10]].forEach(function(pair){
    if(!contactField(p,pair[0],pair[1])){ok=false;if(!first)first=p+"-cf-"+pair[0]}
  });
  if(!ok){if(first)$(first).focus();return false}
  $(p+"-cf").hidden=true;
  var okBox=$(p+"-cf-ok");okBox.hidden=false;
  $(p+"-cf-ok-text").textContent="Thanks, "+name.split(" ")[0]+", your message about “"+subject+"” is with us. We will reply to "+contact+" within one working day.";
  okBox.scrollIntoView({behavior:"smooth",block:"center"});
  return false;
}
function contactReset(p){
  var f=$(p+"-cf");f.reset();f.hidden=false;$(p+"-cf-ok").hidden=true;
  ["name","contact","subject","msg"].forEach(function(id){contactField(p,id,true)});
  $(p+"-cf-name").focus();
}
function privacyHTML(p){
  return infoLegal(p,"Privacy policy","Your data, <em>handled plainly</em>",
  "This policy explains what JKEXAM collects, why, and the choices you have. We collect only what we need to run your tests, notes and account.",[
  ["collect","1. What we collect","<p>When you use JKEXAM we may collect:</p><ul>"
    +"<li><b>Account details</b>, your name, mobile number and the exam you are preparing for.</li>"
    +"<li><b>Study activity</b>, tests attempted, answers, scores, bookmarks, flashcards and weak topics, so your dashboard and revision queue work.</li>"
    +"<li><b>Device and usage data</b>, browser/device type and pages visited, used to fix bugs and improve the product.</li>"
    +"<li><b>Messages you send us</b>, support requests and feedback, kept so we can resolve them.</li></ul>"
    +"<p>Free tests can be attempted without an account; we only link activity to you once you log in.</p>"],
  ["login","2. Email, Google & Apple sign-in","<p>We use your email address to log you in, either with a password you set or through Google sign-in or Sign in with Apple (Apple may share a private relay email address instead of your real one, and we use that relay address the same way), and to send important account or exam alerts you have opted into. Passwords are stored hashed, never in plain text. <b>We never ask for your password or bank PIN</b>, anyone who does is not JKEXAM.</p>"],
  ["payments","3. Payments","<p>Payments for test series, courses and the PRO Pass are processed by our payment partner (UPI and other supported methods). <b>We do not store your card, UPI PIN or bank credentials.</b> We keep the transaction reference, amount and plan purchased so we can activate access and handle refunds, see the <a href=\"#/refund\">Refund policy</a>.</p>"],
  ["cookies","4. Cookies & analytics","<p>We use essential storage to keep you logged in and remember preferences such as theme and chosen exam. We may use privacy-respecting analytics to understand which tests and notes help aspirants most. We do not sell your data or use it for third-party advertising. You can clear cookies/site data in your browser at any time; you may need to log in again.</p>"],
  ["sharing","5. How we share data","<p>We share data only with service providers who help us run JKEXAM, for example email, Google and Apple sign-in, payment processing, hosting and analytics, and only as much as each needs. We may disclose data if required by law or to protect users from fraud or abuse. <b>We never sell personal data.</b></p>"],
  ["rights","6. Your rights & choices","<ul><li><b>Access and correction</b>, view and update your profile details anytime, or ask us for a copy of your data.</li>"
    +"<li><b>Deletion</b>, ask us to delete your account and study history; we will confirm once done, keeping only records we must retain for payments or legal reasons.</li>"
    +"<li><b>Alerts</b>, turn exam/job alerts on or off in Profile settings; essential account messages may still be sent.</li>"
    +"<li><b>Withdrawal</b>, where processing is based on your consent, you can withdraw it, which may limit some features.</li></ul>"],
  ["security","7. Security & retention","<p>We use access controls and encrypted connections to protect your data, and keep it only as long as your account is active or needed for the purposes above. No system is perfectly secure, so please keep your password private.</p>"],
  ["changes","8. Changes to this policy","<p>If we change this policy in a meaningful way, we will update the date at the top and, where appropriate, notify you in the app or by message. Continuing to use JKEXAM after a change means you accept the updated policy.</p>"],
  ["contact","9. Contact us","<p>Questions about privacy or your data? Reach us through the <a href=\"#/contact\">Contact page</a> or on Instagram <a href=\"https://www.instagram.com/jkexam/\" target=\"_blank\" rel=\"noopener\">@jkexam</a>. We aim to reply within one working day.</p>"]
  ]);
}
function termsHTML(p){
  return infoLegal(p,"Terms of use","The rules, <em>in plain words</em>",
  "These terms govern your use of JKEXAM, free and paid tests, notes, courses and classes. By using JKEXAM you agree to them.",[
  ["service","1. What JKEXAM is","<p>JKEXAM is an independent exam-preparation platform for JKSSB, JKPSC, J&amp;K Police and related exams. We provide mock tests, previous-year questions, study notes, flashcards, courses and live class quizzes. <b>JKEXAM is not affiliated with JKSSB, JKPSC or any government body</b>, and using JKEXAM does not guarantee selection in any exam.</p>"],
  ["account","2. Your account","<ul><li>Log in with your own email and password, or your Google or Apple account; keep your password private.</li>"
    +"<li>Give accurate details and keep them updated.</li>"
    +"<li>One account per person, do not share paid access with others.</li>"
    +"<li>Tell us promptly if you suspect someone else is using your account.</li></ul>"],
  ["use","3. Acceptable use","<p>You agree not to:</p><ul>"
    +"<li>copy, scrape, resell or redistribute our tests, notes, solutions or videos;</li>"
    +"<li>share paid content, class codes or your login with others;</li>"
    +"<li>use bots or scripts to extract content or inflate ranks;</li>"
    +"<li>upload anything unlawful, abusive or infringing in classes or messages;</li>"
    +"<li>attempt to break, overload or gain unauthorised access to the platform.</li></ul>"
    +"<p>We may suspend or close accounts that break these rules.</p>"],
  ["content","4. Content & intellectual property","<p>Tests, solutions, notes, flashcards, videos and design on JKEXAM belong to JKEXAM or its licensors and are for your personal preparation only. Previous-year questions remain the property of their respective boards and are reproduced for practice. If you believe content infringes your rights, contact us and we will review it promptly.</p>"],
  ["payments","5. Payments & PRO Pass","<ul><li>Prices are shown in ₹ before you pay; access activates after successful payment.</li>"
    +"<li>The PRO Pass covers the plan period you choose; renewals and expiry are shown in your profile.</li>"
    +"<li>Refunds follow our <a href=\"#/refund\">Refund policy</a>.</li>"
    +"<li>If a payment succeeds but access does not activate, contact us with the transaction reference and we will fix or refund it.</li></ul>"],
  ["integrity","6. Test integrity & ranks","<p>Ranks, percentiles and leaderboards are based on attempts on JKEXAM and are indicative, not official merit. We may remove attempts or ranks obtained through cheating, shared answers during live tests, or technical manipulation, so that honest aspirants are compared fairly.</p>"],
  ["availability","7. Availability & accuracy","<p>We work to keep JKEXAM accurate and available, but exam patterns, dates and syllabus can change, and occasional errors or downtime can occur. Always confirm official notifications on the JKSSB/JKPSC websites. Report errors through the <a href=\"#/contact\">Contact page</a> and we will correct confirmed mistakes.</p>"],
  ["liability","8. Liability","<p>JKEXAM is provided “as is” for preparation support. To the extent permitted by law, we are not liable for indirect or consequential losses, or for exam outcomes. Nothing in these terms limits liability that cannot be limited under Indian law, and your statutory consumer rights remain unaffected.</p>"],
  ["changes","9. Changes to these terms","<p>We may update these terms as the product evolves. The date at the top shows the latest version; material changes will be highlighted in the app or by message. Continuing to use JKEXAM means you accept the updated terms.</p>"],
  ["law","10. Governing law","<p>These terms are governed by the laws of India. Disputes will first be attempted to be resolved amicably through our support channels; failing that, they are subject to the jurisdiction of the competent courts in Jammu &amp; Kashmir, India.</p>"]
  ]);
}
function refundHTML(p){
  return infoLegal(p,"Refund policy","Refunds, <em>without the runaround</em>",
  "Test series, courses and the PRO Pass are digital products. This policy explains when you can get your money back and how.",[
  ["short","The short version","<p>If a paid test series, course or PRO Pass is not for you, ask within <b>7 days of purchase</b> and we will refund it to your original payment method. Duplicate or failed-but-charged payments are always refunded in full.</p>"],
  ["eligible","1. When you are eligible","<ul>"
    +"<li>You request a refund within <b>7 days</b> of the purchase date.</li>"
    +"<li>The purchase was made on JKEXAM with the account/phone number you contact us from.</li>"
    +"<li>Access was not substantially consumed, for example, most tests in the series not yet attempted or the course not largely watched. Light use to check quality is fine.</li>"
    +"<li>We could not provide what was promised (for example, access never activated and could not be fixed).</li></ul>"],
  ["how","2. How to request a refund","<ol>"
    +"<li>Go to the <a href=\"#/contact\">Contact page</a> and choose <b>“Payment &amp; refund”</b>.</li>"
    +"<li>Share your registered phone number, what you bought, purchase date and the payment/transaction reference if you have it.</li>"
    +"<li>We verify the purchase and reply within one working day with the outcome.</li></ol>"
    +"<p>You do not need to give a reason within the 7-day window, though telling us what did not work helps us improve.</p>"],
  ["processing","3. Processing time","<p>Approved refunds are sent to the <b>original payment method</b> (for example, the UPI account you paid from). We initiate them promptly after approval; banks and UPI apps typically reflect the amount within <b>5-7 working days</b>. We will share the refund reference so you can track it with your bank.</p>"],
  ["nonrefundable","4. When refunds are not available","<ul>"
    +"<li>Requests made after the 7-day window, except where the law requires otherwise or we failed to provide access.</li>"
    +"<li>Content substantially consumed, most of a series attempted, a course largely completed, or a PRO Pass used across its period.</li>"
    +"<li>Accounts suspended for breaking the <a href=\"#/terms\">Terms of use</a> (for example, sharing paid content).</li>"
    +"<li>Free tests and free content, there is nothing to refund.</li></ul>"],
  ["duplicate","5. Duplicate or failed payments","<p>If you were charged twice for the same purchase, or money left your account but access never activated, contact us with the transaction reference. <b>Duplicate charges are refunded in full</b>, and failed-but-charged payments are either activated or refunded, your choice, without needing to fit the 7-day window.</p>"],
  ["contact","6. Questions","<p>Anything unclear? Message us via the <a href=\"#/contact\">Contact page</a> or Instagram <a href=\"https://www.instagram.com/jkexam/\" target=\"_blank\" rel=\"noopener\">@jkexam</a>. We aim to reply within one working day.</p>"]
  ]);
}
[["m","mAbout","mContact","mPrivacy","mTerms","mRefund"],
 ["w","wAbout","wContact","wPrivacy","wTerms","wRefund"]].forEach(function(row){
  var p=row[0];
  if($(row[1]))$(row[1]).innerHTML=aboutHTML();
  if($(row[2]))$(row[2]).innerHTML=contactHTML(p);
  if($(row[3]))$(row[3]).innerHTML=privacyHTML(p);
  if($(row[4]))$(row[4]).innerHTML=termsHTML(p);
  if($(row[5]))$(row[5]).innerHTML=refundHTML(p);
});


/* ===== Test Series: list (#/testseries) + per-series detail (#/series-<id>) =====
   4 known series only (FAA, SI Telecommunication, JE Civil, Supervisor).
   Counts shown always match the cards/tests actually listed. */
var currentSeriesId="faa";
var tsFilter={q:"",exam:"all",sort:"rec"};
function seriesById(id){
  for(var i=0;i<SERIES.length;i++)if(SERIES[i].id===id)return SERIES[i];
  return SERIES[0];
}
function openSeries(id,N){routeTo("series-"+seriesById(id).id)}
function openSeriesForExam(exam,N){
  for(var i=0;i<SERIES.length;i++)if(SERIES[i].exam===exam){openSeries(SERIES[i].id,N);return}
  routeTo("testseries");
}
function seriesCard(x,N){
  var firstFree=x.inside.filter(function(r){return r.free})[0];
  /* side icon per series, back on the card header (23 Dec) */
  var ic={faa:"calc","si-telecom":"monitor","je-civil":"pen",supervisor:"book"}[x.id]||"book";
  return '<article class="series-card" onclick="openSeries(\''+x.id+'\',\''+N+'\')">'
    +'<div class="series-head" style="background:'+x.grad+'"><span class="board">'+x.board+' · '+x.exam+'</span><h4>'+x.t+'</h4><span class="series-ic" aria-hidden="true">'+sIcon(ic)+'</span></div>'
    +'<div class="series-body"><p class="contents">'+x.contents+'</p><p class="lang">'+x.lang+' · detailed solutions</p>'
    +'<div class="series-foot"><button class="free-badge" onclick="event.stopPropagation();startPlayer(\''+firstFree.t.replace(/'/g,"")+'\')" title="Start a free test from this series">'+x.free+'</button>'
    +'<span class="price">₹'+x.price+'</span>'
    +'<a href="#/series-'+x.id+'" onclick="openSeries(\''+x.id+'\',\''+N+'\');return false">View series</a></div></div></article>';
}
function filteredSeries(){
  var q=tsFilter.q.trim().toLowerCase();
  var list=SERIES.filter(function(x){
    if(tsFilter.exam!=="all"&&x.exam!==tsFilter.exam)return false;
    if(q&&(x.t+" "+x.title+" "+x.exam+" "+x.board+" "+x.contents).toLowerCase().indexOf(q)===-1)return false;
    return true;
  });
  if(tsFilter.sort==="az")list=list.slice().sort(function(a,b){return a.t.localeCompare(b.t)});
  if(tsFilter.sort==="tests")list=list.slice().sort(function(a,b){return b.total-a.total});
  return list;
}
function proCompareHTML(N){
  return '<section class="ts-sec"><h4>One series, or every series with PRO?</h4>'
    +'<p class="sub">Start with the 3 free tests. Buy one series for ₹99, or get all 4 series with the PRO Pass.</p>'
    +'<table class="compare ts-compare"><tr><th>What you get</th><th>Free</th><th>Series ₹99</th><th>PRO</th></tr>'
    +'<tr><td>3 free tests in every series</td><td class="yes">✓</td><td class="yes">✓</td><td class="yes">✓</td></tr>'
    +'<tr><td>Every test in this series</td><td class="no">-</td><td class="yes">✓</td><td class="yes">✓</td></tr>'
    +'<tr><td>All 4 series (FAA, SI, JE, Supervisor)</td><td class="no">-</td><td class="no">-</td><td class="yes hl">✓</td></tr>'
    +'<tr><td>Full analysis, weak topics &amp; ranks</td><td class="no">-</td><td class="yes">✓</td><td class="yes">✓</td></tr>'
    +'<tr><td>Capsule archive beyond 7 days</td><td class="no">-</td><td class="no">-</td><td class="yes">✓</td></tr></table>'
    +'<div class="ts-acts"><button class="btn-sm" style="background:var(--saffron);color:#0B2856;padding:13px 20px" onclick="'+N+'(\'pro\')">Compare Free vs PRO</button>'
    +'<button class="btn-sm ghostb" style="padding:13px 20px" onclick="seriesExamFilter(\'all\');'+N+'(\'testseries\')">Browse all 4 series</button></div></section>';
}
function renderSeriesList(){
  var list=filteredSeries();
  var examLabel={"Jr Assistant":"Junior Assistant","SI Telecom":"SI Telecommunication"}[tsFilter.exam]||tsFilter.exam;
  var examHasSeries=SERIES.some(function(x){return x.exam===tsFilter.exam});
  [["mSeriesList","go"],["wSeriesList","wGo"]].forEach(function(pair){
    var host=$(pair[0]);if(!host)return;
    host.innerHTML=list.length
      ? '<div class="ts-grid'+(list.length===1?" one":"")+'">'+list.map(function(x){return seriesCard(x,pair[1])}).join("")+'</div>'
      : tsFilter.q.trim()
      ? '<div class="empty"><p style="margin-bottom:12px"><b style="color:var(--navy-text)">No series matches that search.</b></p>'
        +'<button class="btn-sm purple" onclick="clearSeriesFilters()">Clear search &amp; filters</button></div>'
      : '<div class="empty"><p style="margin-bottom:12px"><b style="color:var(--navy-text)">No test series for '+esc(examLabel)+' yet.</b></p>'
        +'<button class="btn-sm purple" onclick="clearSeriesFilters()">Browse all '+SERIES.length+' series</button></div>';
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ts-sub]"),function(el){
    el.textContent=tsFilter.exam==="all"
      ?(el.closest("#w-testseries")
        ?"4 series · 3 free tests inside every series · ₹99 each, or all 4 with PRO. Start free, pay only when it helps."
        :"4 series · 3 free tests inside every series · ₹99 each, or all 4 with PRO")
      :examHasSeries
      ?examLabel+" test series · 3 free tests inside · ₹99, or all 4 with PRO."
      :"No test series for "+examLabel+" yet.";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ts-count]"),function(el){
    el.textContent="Showing "+list.length+" of "+SERIES.length+" series"
      +(tsFilter.exam!=="all"?" · "+examLabel:"");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ts-exam]"),function(chip){
    var on=chip.getAttribute("data-ts-exam")===tsFilter.exam;
    chip.classList.toggle("sel",on);chip.setAttribute("aria-pressed",on?"true":"false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ts-search]"),function(inp){
    if(inp.value!==tsFilter.q)inp.value=tsFilter.q;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ts-sort]"),function(sel){
    if(sel.value!==tsFilter.sort)sel.value=tsFilter.sort;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ts-pro]"),function(host){
    var N=host.closest("#w-testseries")?"wGo":"go";
    /* no PRO comparison under a no-series empty state: it lists the other
       exams' series right where the student was just told there are none */
    host.innerHTML=(tsFilter.exam!=="all"&&!examHasSeries)?"":proCompareHTML(N);
  });
}
function seriesSearch(v){tsFilter.q=v;renderSeriesList()}
function seriesExamFilter(v){tsFilter.exam=v;renderSeriesList()}
function seriesSort(v){tsFilter.sort=v;renderSeriesList()}
function clearSeriesFilters(){tsFilter={q:"",exam:"all",sort:"rec"};renderSeriesList()}
function seriesTests(exam,N){
  if(typeof setTestFilter==="function")setTestFilter({exam:exam});
  routeTo("tests");
}
function seriesDetailHTML(x,N,web){
  var freeRows=x.inside.filter(function(r){return r.free});
  var lockedRows=x.inside.filter(function(r){return !r.free});
  var pattern=x.pattern.length
    ? '<section class="ts-sec"><h4>'+(x.id==="faa"?"Exam pattern, know what you’re buying":"Test format, know what you’re buying")+'</h4>'
      +'<table class="pattern"><tr>'+x.patternHead.map(function(h){return "<th>"+h+"</th>"}).join("")+'</tr>'
      +x.pattern.map(function(r){return "<tr>"+r.map(function(c){return "<td>"+c+"</td>"}).join("")+"</tr>"}).join("")
      +'</table></section>'
    : "";
  var inside='<section class="ts-sec"><h4>Inside this series</h4>'
    +'<p class="sub">'+freeRows.length+' tests are free to start, start now, no card and no signup wall. The rest open with the series (₹'+x.price+') or PRO.</p>'
    +freeRows.map(function(r){
        return '<div class="inside-row free"><span class="lock-ic free-tag">Free</span><div class="grow"><h5>'+r.t+'</h5><p>'+r.meta+'</p></div>'
          +'<span class="badge b-free">Free</span><button class="btn-sm mint" onclick="startPlayer(\''+r.t.replace(/'/g,"")+'\')">Start</button></div>';
      }).join("")
    +lockedRows.map(function(r){
        return '<div class="inside-row lock-row" style="color:inherit"><span class="lock-ic lock-tag">In series</span><div class="grow"><h5>'+r.t+'</h5><p>'+r.meta+'</p></div>'
          +'<span class="in-tag">in series</span></div>';
      }).join("")
    +'</section>';
  var sample='<div class="sample-q"><span class="tag">Sample question · with solution</span><p>'+x.sample.q+'</p>'
    +x.sample.opts.map(function(o,i){
        return '<div class="opt'+(i===x.sample.a?" right":"")+'">'+String.fromCharCode(65+i)+". "+o+(i===x.sample.a?" ✓":"")+'</div>';
      }).join("")
    +'<p style="font-size:12.5px;color:var(--muted);font-weight:600;margin:4px 0 0">✓ '+x.sample.why+' Every question comes with an explanation like this.</p></div>';
  var more='<section class="ts-sec"><h4>More test series</h4><div class="ts-more">'
    +SERIES.filter(function(y){return y.id!==x.id}).map(function(y){
        return '<button onclick="openSeries(\''+y.id+'\',\''+N+'\')"><b>'+y.t+'</b><span>'+y.contents+' · ₹'+y.price+'</span></button>';
      }).join("")+'</div></section>';
  var buy='<span class="free-badge">'+x.free+' inside</span>'
    +'<div class="price" style="margin-top:14px">₹'+x.price+' <s>₹499</s></div>'
    +'<ul>'+x.includes.map(function(i){return "<li>"+i+"</li>"}).join("")+'</ul>'
    +'<button class="cta-big" onclick="openCheckout(\''+x.title+'\','+x.price+')">Buy with UPI: ₹'+x.price+'</button>'
    +'<button class="btn-sm ghostb" style="width:100%;margin-top:10px" onclick="startPlayer(\''+freeRows[0].t.replace(/'/g,"")+'\')">Try the free tests first</button>'
    +'<button class="btn-sm ghostb" style="width:100%;margin-top:10px" onclick="'+N+'(\'pro\')">Or get all 4 series with PRO</button>'
    +'<p class="assure" style="font-size:12px;color:var(--muted);text-align:center;margin-top:12px">7-day refund · Instant · UPI · coins apply</p>';
  var head=''
    +'<div class="ts-banner" style="background:'+x.grad+'"><span class="board">'+x.board+' · '+x.exam+'</span>'
    +'<h3 class="'+(web?"":"app-h")+'" style="'+(web?"font-size:26px":"font-size:22px;color:#fff")+'">'+x.title+(x.total?" · "+x.total+" Tests":"")+'</h3>'
    +'<p>'+x.sub+'</p><span class="glyph" aria-hidden="true">'+x.glyph+'</span>'
    +'<div class="ts-badges">'
    +(x.badge?'<span class="badge b-best">'+x.badge+'</span>':"")
    +'<span class="badge b-free">'+x.free+' inside</span><span class="badge b-exam">₹'+x.price+' · UPI</span></div></div>';
  var weight=(x.id==="faa"&&typeof weightageHTML==="function")?weightageHTML(N):"";
  if(web){
    return head+'<div class="w-series-detail"><div>'+pattern+inside+sample+weight+proCompareHTML(N)+more+'</div>'
      +'<aside class="w-buy" aria-label="Buy '+x.title+'">'+buy+'</aside></div>';
  }
  return head+pattern+inside+sample+weight+proCompareHTML(N)+more
    +'<div class="sticky-buy"><div class="row"><div class="price">₹'+x.price+' <s>₹499</s></div>'
    +'<span class="sp" style="flex:1"></span>'
    +'<button class="btn-sm purple" style="padding:14px 22px;font-size:15px" onclick="openCheckout(\''+x.title+'\','+x.price+')">Buy with UPI</button></div>'
    +'<p class="assure">7-day refund · Instant · UPI · coins apply</p></div>';
}
function renderSeriesDetail(id){
  var x=seriesById(id||currentSeriesId);
  currentSeriesId=x.id;
  if($("mSeriesDetail"))$("mSeriesDetail").innerHTML=seriesDetailHTML(x,"go",false);
  if($("wSeriesDetail"))$("wSeriesDetail").innerHTML=seriesDetailHTML(x,"wGo",true);
  document.title=x.title+" · JKEXAM Test Series";
}
/* A saved exam must filter the list on first load too, not only after
   the exam is picked again (this section runs after the exam restore). */
if(chosenExam)tsFilter.exam=seriesExamKey()||"all";
tsSyncedExam=chosenExam;
renderSeriesList();
renderSeriesDetail(currentSeriesId);

/* Deep link / back button: open the hash route (default Home). */
routeTo(location.hash.replace(/^#\/?/,"")||"home",!location.hash);

/* =====================================================================
   Backend integration, the one place to wire this frontend to your server
   ---------------------------------------------------------------------
   You already have a backend, so nothing here asks you to rebuild it.
   To go live:
     1. Set apiBase below to your API root, for example
        "https://api.jkexam.in/v1" (no trailing slash).
     2. Set useMockData to false.
     3. Make your endpoints return the shapes in the Backend guide
        (footer link, or open #/developers). Field names there match
        the names this page already uses, so most screens need no
        other change.
   Until then the page runs on the sample data in this file and makes
   no network calls at all. Auth: return a token from login and keep it
   wherever your app already keeps it; getToken below is the only hook
   the API layer uses. Payments stay on your server: this page only
   opens the order your API creates and trusts your webhook, never the
   browser, to mark anything paid.
   ===================================================================== */
var JKEXAM_CONFIG={
  /* Social links shown in the footer. Telegram and WhatsApp are empty
     placeholders until the real channel/group links exist: paste them
     here and the footer icons start opening them. No handle or number
     is guessed anywhere in the page. */
  social:{
    instagram:"https://www.instagram.com/jkexam/",
    youtube:"https://www.youtube.com/@jkexams",
    telegram:"",   /* e.g. "https://t.me/yourchannel" */
    whatsapp:""    /* e.g. "https://chat.whatsapp.com/yourinvite" or "https://wa.me/91XXXXXXXXXX" */
  },
  /* App store links for the "Get the JKEXAM app" badges (footer +
     mobile Home). Empty placeholders for now: paste the real store
     URLs here and the badges start opening them. */
  app:{
    googlePlay:"",  /* e.g. "https://play.google.com/store/apps/details?id=..." */
    appStore:""     /* e.g. "https://apps.apple.com/app/id..." */
  },
  /* Floating help chat (icon-only button, bottom right). Point
     endpoint at your AI/help service and answer inside
     sendHelpMessage(); until then it replies that help is being
     set up and points to Contact. */
  helpChat:{endpoint:""},  /* e.g. "/help/chat" on apiBase */
  apiBase:"",                 /* e.g. "https://api.jkexam.in/v1" */
  useMockData:true,           /* false = load catalogue from apiBase */
  liveRotateMs:25000,         /* live strip notification rotation */
  getToken:function(){return null},  /* return your login token here */
  endpoints:{
    exams:"/exams", tests:"/tests", series:"/test-series",
    testDetail:"/tests/{id}", attemptStart:"/attempts",
    attemptSubmit:"/attempts/{id}/submit", myTests:"/me/attempts",
    dashboard:"/me/dashboard", profile:"/me",
    studySubjects:"/study/subjects", studyTopic:"/study/topics/{id}",
    flashcards:"/study/flashcards", courses:"/courses",
    course:"/courses/{id}", updates:"/updates",
    dailyQuiz:"/quiz/today", dailyCapsule:"/capsule/today", joinClass:"/classes/join",
    orders:"/orders", wallet:"/me/wallet", referral:"/me/referral",
    alerts:"/me/alerts", theme:"/site/theme", liveNotifications:"/notifications/live",
    notifications:"/me/notifications", notificationRead:"/me/notifications/read",
    notificationsReadAll:"/me/notifications/read-all",
    authEmail:"/auth/login", authGoogle:"/auth/google",
    authApple:"/auth/apple", authRegister:"/auth/register"
  }
};
var JKEXAM_API={
  url:function(name,params){
    var path=JKEXAM_CONFIG.endpoints[name]||name;
    if(params)for(var k in params)path=path.replace("{"+k+"}",encodeURIComponent(params[k]));
    return JKEXAM_CONFIG.apiBase+path;
  },
  request:function(name,opts){
    opts=opts||{};
    var headers={"Content-Type":"application/json"};
    var token=JKEXAM_CONFIG.getToken&&JKEXAM_CONFIG.getToken();
    if(token)headers["Authorization"]="Bearer "+token;
    return fetch(JKEXAM_API.url(name,opts.params),{
      method:opts.method||"GET",headers:headers,
      body:opts.body?JSON.stringify(opts.body):undefined
    }).then(function(r){
      if(!r.ok)throw new Error("JKEXAM API "+r.status+" on "+name);
      return r.status===204?null:r.json();
    });
  },
  get:function(name,params){return JKEXAM_API.request(name,{params:params})},
  post:function(name,body,params){return JKEXAM_API.request(name,{method:"POST",body:body,params:params})}
};
/* Shape adapters: your rows in, the fields the cards already read out.
   Rename fields here once instead of touching every screen. */
function adaptTest(row){
  return {t:row.title||row.t,exam:row.exam,type:row.type,lang:row.language||row.lang||"English",
    qs:row.questions||row.qs,marks:row.marks,min:row.durationMin||row.min,
    neg:row.negativeMarking||row.neg||"0",price:row.priceInr!=null?row.priceInr:(row.price||0),
    attempts:row.attempts||0,id:row.id};
}
function adaptSeries(row){
  return {id:row.slug||row.id,board:row.board,exam:row.exam,t:row.title||row.t,
    title:row.title,contents:row.contents,lang:row.language||row.lang,
    free:row.freeTests!=null?row.freeTests+" free":row.free,price:row.priceInr!=null?row.priceInr:row.price,
    total:row.totalTests||row.total||0,badge:row.badge||"",
    grad:row.colour||row.grad||"#12315F",glyph:"",sub:row.sub||"",patternHead:row.patternHead||[],
    pattern:row.pattern||[],inside:row.inside||[],includes:row.includes||[],sample:row.sample||null};
}
/* Optional live catalogue. Runs only when you switch the config on, and
   only replaces the sample lists when the response looks right, so a
   half-ready API can never blank the home page. */
function applySocialLinks(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-social]"),function(a){
    var key=a.getAttribute("data-social");
    var url=JKEXAM_CONFIG.social&&JKEXAM_CONFIG.social[key];
    var label={instagram:"Instagram",youtube:"YouTube",telegram:"Telegram",whatsapp:"WhatsApp"}[key]||key;
    if(url){a.href=url;a.target="_blank";a.rel="noopener";
      if(key==="telegram"||key==="whatsapp")a.setAttribute("aria-label",label+" (opens in a new tab)");}
    else{a.removeAttribute("target");
      a.onclick=function(e){e.preventDefault();
        toast(label+" link coming soon",
          {kind:"info",sub:"Link coming soon"});};}
  });
}
applySocialLinks();
function applyAppLinks(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-app-link]"),function(a){
    var key=a.getAttribute("data-app-link");
    var url=JKEXAM_CONFIG.app&&JKEXAM_CONFIG.app[key];
    var label=key==="googlePlay"?"Google Play":"App Store";
    if(url){a.href=url;a.target="_blank";a.rel="noopener";
      a.setAttribute("aria-label","Get the JKEXAM app on "+label+" (opens in a new tab)");}
    else{a.removeAttribute("target");
      a.onclick=function(e){e.preventDefault();
        toast(label+" link coming soon",
          {kind:"info",sub:"Link coming soon"});};}
  });
}
applyAppLinks();
/* Floating help chat shell. To connect AI/help later: set
   JKEXAM_CONFIG.helpChat.endpoint and replace the placeholder reply
   below with your request, e.g.
   JKEXAM_API.post("helpChat",{message:text}).then(function(r){addHelpMsg(r.reply,"bot")})
   (add helpChat to endpoints first). The panel, bubbles and input
   stay as they are. */
function toggleHelpChat(open){
  var panel=$("helpPanel"),fab=$("helpFab");
  if(!panel||!fab)return;
  var show=open==null?panel.hidden:open;
  panel.hidden=!show;
  fab.setAttribute("aria-expanded",show?"true":"false");
  if(show){var inp=$("helpInput");if(inp)inp.focus();}
  else fab.focus();
}
function addHelpMsg(text,who){
  var box=$("helpMsgs");if(!box)return;
  var d=document.createElement("div");
  d.className="help-msg "+who;d.textContent=text;
  box.appendChild(d);box.scrollTop=box.scrollHeight;
}
function sendHelpMessage(e){
  e.preventDefault();
  var inp=$("helpInput"),text=inp?inp.value.trim():"";
  if(!text)return false;
  addHelpMsg(text,"me");inp.value="";
  if(JKEXAM_CONFIG.helpChat&&JKEXAM_CONFIG.helpChat.endpoint){
    /* TODO: call the help/AI endpoint here and addHelpMsg(reply,"bot"). */
    addHelpMsg("Thanks, we have your question.","bot");
  }else{
    addHelpMsg("Help chat is coming soon. Message us from the Contact page and we will reply within 24 hours.","bot");
  }
  return false;
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){var p=$("helpPanel");if(p&&!p.hidden)toggleHelpChat(false);}
});
function loadLiveCatalogue(){
  if(JKEXAM_CONFIG.useMockData||!JKEXAM_CONFIG.apiBase)return;
  JKEXAM_API.get("tests").then(function(rows){
    if(!rows||!rows.length)return;
    TESTS=rows.map(adaptTest);
    if($("homeFree"))$("homeFree").innerHTML=TESTS.filter(function(t){return t.price===0}).slice(0,2).map(function(t){return testCard(t,true)}).join("");
    if(typeof renderTests==="function")renderTests();
  }).catch(function(e){if(window.console)console.warn(e.message)});
  JKEXAM_API.get("series").then(function(rows){
    if(!rows||!rows.length)return;
    SERIES=rows.map(adaptSeries);
    if(typeof renderHomePersonal==="function")renderHomePersonal();
    if(typeof renderSeriesList==="function")renderSeriesList();
  }).catch(function(e){if(window.console)console.warn(e.message)});
}

/* =====================================================================
   Live strip notifications. The strip at the top of Home shows one
   notification at a time and, when the backend has pushed two or
   more, cross-fades between them every JKEXAM_CONFIG.liveRotateMs
   (25s) at a fixed height, so the page below never shifts and the
   change is barely noticeable. Rotation pauses on hover, touch and
   keyboard focus, while the tab is hidden, and entirely under
   prefers-reduced-motion. Dismissing hides that notification for the
   session and moves to the next.
   Backend: GET /notifications/live returns active notifications in
   priority order, [{id,title,text,actionLabel,route|actionUrl}].
   The page polls it every 5 minutes when the API is configured; for
   instant push, call window.setLiveNotifications(rows) from a
   websocket handler with the same shape. Sample rows below run until
   then, using the live mock and daily quiz the site already has.
   ===================================================================== */
var LIVE_NOTIFICATIONS=[
 {id:"live-mock",title:"Live now",text:"J&K state-wide mock test · open until 8 PM",
  actionLabel:"Join free",route:"player"},
 {id:"daily-quiz",title:"Daily quiz",text:"10 questions · new set every morning at 7 AM",
  actionLabel:"Play",route:"quiz"}
];
var liveIdx=0,livePaused=false,liveTimer=null,liveDismissed={};
function liveVisible(){
  return LIVE_NOTIFICATIONS.filter(function(n){return !liveDismissed[n.id]});
}
function renderLiveStrip(){
  var list=liveVisible();
  Array.prototype.forEach.call(document.querySelectorAll("[data-live-strip]"),function(strip){
    if(!list.length){strip.style.display="none";return}
    strip.style.display="";
    var n=list[liveIdx%list.length];
    var msg=strip.querySelector(".live-msg"),btn=strip.querySelector("[data-live-action]");
    if(msg)msg.innerHTML="<b>"+esc(n.title)+"</b> · "+esc(n.text);
    if(btn){btn.textContent=n.actionLabel||"Open";btn.style.display=n.actionLabel?"":"none"}
  });
}
function rotateLiveStrip(){
  var list=liveVisible();
  if(list.length<2||livePaused||document.hidden)return;
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var strips=document.querySelectorAll("[data-live-strip]");
  Array.prototype.forEach.call(strips,function(s){s.classList.add("live-fading")});
  setTimeout(function(){
    liveIdx=(liveIdx+1)%liveVisible().length;
    renderLiveStrip();
    Array.prototype.forEach.call(strips,function(s){s.classList.remove("live-fading")});
  },460);
}
function setLiveNotifications(rows){
  if(!Array.isArray(rows))return;
  var current=liveVisible()[liveIdx%Math.max(1,liveVisible().length)];
  LIVE_NOTIFICATIONS=rows.map(function(r,i){
    return {id:String(r.id||("n"+i)),title:r.title||"Update",
      text:r.text||r.message||"",actionLabel:r.actionLabel||r.cta||"",
      route:r.route||"",actionUrl:r.actionUrl||r.url||""};
  }).filter(function(n){return n.text});
  var keep=current?liveVisible().findIndex(function(n){return n.id===current.id}):-1;
  liveIdx=keep>=0?keep:0;
  renderLiveStrip();
}
window.setLiveNotifications=setLiveNotifications;
function liveNotificationAction(){
  var n=liveVisible()[liveIdx%Math.max(1,liveVisible().length)];
  if(!n)return;
  if(n.actionUrl){window.open(n.actionUrl,"_blank","noopener");return}
  if(n.route==="quiz")startPlayer("Daily Quiz · J&K GK + Current Affairs");
  else if(n.route==="updates")routeTo("updates");
  else startPlayer();
}
function dismissLiveNotification(){
  var list=liveVisible(),n=list[liveIdx%Math.max(1,list.length)];
  if(n)liveDismissed[n.id]=1;
  liveIdx=0;
  renderLiveStrip();
}
function loadLiveNotifications(){
  if(JKEXAM_CONFIG.useMockData||!JKEXAM_CONFIG.apiBase)return;
  JKEXAM_API.get("liveNotifications").then(function(rows){
    if(rows&&rows.length)setLiveNotifications(rows);
  }).catch(function(e){if(window.console)console.warn(e.message)});
}
function initLiveStrip(){
  renderLiveStrip();
  Array.prototype.forEach.call(document.querySelectorAll("[data-live-strip]"),function(strip){
    ["mouseenter","touchstart","focusin"].forEach(function(ev){
      strip.addEventListener(ev,function(){livePaused=true},{passive:true});
    });
    ["mouseleave","focusout"].forEach(function(ev){
      strip.addEventListener(ev,function(){livePaused=false});
    });
    strip.addEventListener("touchend",function(){
      setTimeout(function(){livePaused=false},4000);
    },{passive:true});
  });
  clearInterval(liveTimer);
  liveTimer=setInterval(rotateLiveStrip,JKEXAM_CONFIG.liveRotateMs||25000);
  loadLiveNotifications();
  if(!JKEXAM_CONFIG.useMockData&&JKEXAM_CONFIG.apiBase)
    setInterval(loadLiveNotifications,5*60*1000);
}

/* =====================================================================
   Colour themes: NOT active. The site runs one fixed theme (navy
   headers, indigo primary, saffron highlight) in light and dark.
   The rotating weekly palette was removed on 23 Dec 2026 because it
   only reached buttons and made pages look inconsistent. The palette
   data and applyWeekColour stay here, dormant, so colour themes can
   return later as an additional feature: re-add a picker or a
   GET /site/theme override that calls applyWeekColour(index), and
   the --wk-* tokens in the stylesheet do the rest. Nothing calls it
   today, and any colour preference saved by the old picker is
   cleared so returning students land on the fixed theme.
   ===================================================================== */
var WEEK_COLOURS=[
 {name:"Indigo",accent:"#3730A3",accent2:"#4338CA",highlight:"#FF9F1C",soft:"#EEF0FF",soft2:"#E0E3FF",text:"#3730A3",textDark:"#B9BEFF",line:"#C7CBF5"},
 {name:"Teal",accent:"#0F766E",accent2:"#115E59",highlight:"#F5B841",soft:"#E7F4F1",soft2:"#CFEAE4",text:"#0B5F58",textDark:"#7DD8CC",line:"#A9D8CF"},
 {name:"Maroon",accent:"#8A2432",accent2:"#751D2A",highlight:"#E8B04B",soft:"#F9ECEC",soft2:"#F2D8DB",text:"#7C1F2C",textDark:"#F0A8B2",line:"#E3B7BC"},
 {name:"Forest",accent:"#276749",accent2:"#1F553C",highlight:"#C9D64F",soft:"#EAF3EC",soft2:"#D3E8D9",text:"#1F553C",textDark:"#9AD1AE",line:"#AECFB8"},
 {name:"Deep blue",accent:"#1D4ED8",accent2:"#1E40AF",highlight:"#FFB25E",soft:"#EAF0FE",soft2:"#D5E2FD",text:"#1E40AF",textDark:"#A9C2FF",line:"#B3C8F7"},
 {name:"Plum",accent:"#7A2E5A",accent2:"#66244B",highlight:"#F2A65A",soft:"#F7EAF1",soft2:"#EFD3E1",text:"#6D2750",textDark:"#E8A9C9",line:"#DFA9C6"}
];
function applyWeekColour(index){
  var c=WEEK_COLOURS[index]||WEEK_COLOURS[0],root=document.documentElement.style;
  root.setProperty("--wk-accent",c.accent);root.setProperty("--wk-accent-2",c.accent2);
  root.setProperty("--wk-highlight",c.highlight);root.setProperty("--wk-soft",c.soft);
  root.setProperty("--wk-soft-2",c.soft2);root.setProperty("--wk-text",c.text);
  root.setProperty("--wk-text-dark",c.textDark);root.setProperty("--wk-line",c.line);
  document.documentElement.setAttribute("data-week-colour",c.name.toLowerCase().replace(/\s+/g,"-"));
  return c;
}
try{localStorage.removeItem("jkexam-week-colour")}catch(e){}
/* No Search entry in the account menu or nav bar: exam search lives in
   the hero Find-exam box (exam cards drop down under it, see below). */

/* =====================================================================
   Quick search and jump links, so nobody scrolls or hunts for a page.
   One box searches pages, live J&K exams, coming all-India exams and
   the actions students actually take. Ctrl+K or / opens it anywhere.
   ===================================================================== */
function jumpTo(id){
  var el=$(id);if(!el)return;
  el.scrollIntoView({behavior:"smooth",block:"start"});
}
var QS_ITEMS=[
 {g:"Go to",t:"Free tests",s:"64 tests, start without signup",run:function(){openFreeTests(window.innerWidth>=768)}},
 {g:"Go to",t:"Test series",s:"FAA, SI Telecom, JE Civil, Supervisor",run:function(){routeTo("testseries")}},
 {g:"Go to",t:"All tests",s:"Full mocks, sectionals and PYQs with filters",run:function(){routeTo("tests")}},
 {g:"Go to",t:"Study notes and PYQs",s:"458 notes, previous-year papers by exam",run:function(){routeTo("study")}},
 {g:"Go to",t:"Syllabus",s:"Subject and topic list for your exam",run:function(){routeTo("syllabus")}},
 {g:"Go to",t:"Flashcards",s:"96 decks, weak topics first",run:function(){routeTo("flashcards")}},
 {g:"Go to",t:"Courses",s:"Video courses by exam",run:function(){routeTo("courses")}},
 {g:"Go to",t:"Exam updates and dates",s:"Notifications, last dates, admit cards, results",run:function(){routeTo("updates")}},
 {g:"Go to",t:"Daily quiz",s:"10 questions, new set at 7 AM",run:function(){startPlayer("Daily Quiz · J&K GK + Current Affairs")}},
 {g:"Go to",t:"Join a class",s:"Enter a code or scan the QR",run:function(){routeTo("join")}},
 {g:"Go to",t:"PRO Pass",s:"One pass for every exam, from Rs 50 a month",run:function(){routeTo("pro")}},
 {g:"Go to",t:"All Exams",s:"Choose your exam, dashboard and countdown follow it",run:function(){routeTo("examselect")}},
 {g:"Go to",t:"My Tests",s:"Attempts, scores and analysis",run:function(){routeTo("mytests")}},
 {g:"Go to",t:"Dashboard",s:"Streak, mastery and what to do next",run:function(){routeTo("dashboard")}},
 {g:"Go to",t:"Profile and settings",s:"Plan, coins, language, alerts",run:function(){routeTo("profile")}},
 {g:"Go to",t:"Notifications",s:"Exam alerts, JKEXAM messages and your activity",run:function(){openNotifications()}},
 {g:"J&K exams, live now",t:"JKSSB Finance Accounts Assistant (FAA)",s:"Series, free mocks and PYQs",exam:"JKSSB Finance Accounts Assistant (FAA)"},
 {g:"J&K exams, live now",t:"JKSSB Junior Assistant",s:"Full mocks, sectionals and PYQs",exam:"JKSSB Junior Assistant"},
 {g:"J&K exams, live now",t:"JKSSB SI Telecommunication",s:"OMR pattern, exam 23 Dec 2026",exam:"JKSSB SI Telecommunication"},
 {g:"J&K exams, live now",t:"JKSSB JE Civil",s:"Subject sectionals and PYQs",exam:"JKSSB JE Civil"},
 {g:"J&K exams, live now",t:"JKSSB Stock Assistant",s:"Full mocks and PYQs",exam:"JKSSB Stock Assistant"},
 {g:"J&K exams, live now",t:"JKSSB Supervisor",s:"Full mocks and sectionals",exam:"JKSSB Supervisor"},
 {g:"Coming next",t:"JKP Constable",s:"J&K Police, coming soon",soon:"JKP Constable"},
 {g:"Coming next",t:"JKPSC CCE Prelims",s:"JKPSC, coming soon",soon:"JKPSC CCE Prelims"},
 {g:"Coming next",t:"SSC CGL and CHSL",s:"All India, coming soon",soon:"SSC exams"},
 {g:"Coming next",t:"SSC JE Civil",s:"All India, coming soon",soon:"SSC JE Civil"},
 {g:"Coming next",t:"Banking, IBPS and SBI",s:"All India, coming soon",soon:"Banking exams"},
 {g:"Coming next",t:"Railways, RRB NTPC and Group D",s:"All India, coming soon",soon:"Railway exams"},
 {g:"Coming next",t:"UPSC Civil Services",s:"All India, coming soon",soon:"UPSC"},
 {g:"Coming next",t:"Defence, Agniveer and NDA",s:"All India, coming soon",soon:"Defence exams"},
 {g:"Coming next",t:"Teaching, CTET and state TET",s:"All India, coming soon",soon:"Teaching exams"}
];
var qsSel=0,qsShown=[];
function qsRun(item){
  closeQuickSearch();
  if(item.exam){pickExam(item.exam,window.innerWidth>=768?"wGo":"go");return}
  if(item.soon){toast(item.soon+" is coming soon",{kind:"info",sub:"We will open it when its tests are ready, not before."});routeTo("examselect");return}
  item.run();
}
function renderQuickSearch(q){
  q=(q||"").trim().toLowerCase();
  qsShown=QS_ITEMS.filter(function(it){
    return !q||(it.t+" "+it.s+" "+it.g).toLowerCase().indexOf(q)>-1;
  });
  qsSel=0;
  var list=$("qsList");if(!list)return;
  if(!qsShown.length){
    list.innerHTML='<p class="qs-empty">Nothing matches that yet. Try an exam name like FAA or JE Civil, or a page like PYQs.</p>';
    return;
  }
  var html="",lastGroup="";
  qsShown.forEach(function(it,i){
    if(it.g!==lastGroup){html+='<div class="qs-group">'+esc(it.g)+'</div>';lastGroup=it.g}
    html+='<button class="qs-item'+(i===qsSel?" sel":"")+'" role="option" aria-selected="'+(i===qsSel)+'" data-qs="'+i+'">'
      +'<span><b>'+esc(it.t)+'</b><small>'+esc(it.s)+'</small></span><span class="qs-go" aria-hidden="true">›</span></button>';
  });
  list.innerHTML=html;
  Array.prototype.forEach.call(list.querySelectorAll(".qs-item"),function(b){
    b.addEventListener("click",function(){qsRun(qsShown[parseInt(b.getAttribute("data-qs"),10)])});
    b.addEventListener("mousemove",function(){qsSelect(parseInt(b.getAttribute("data-qs"),10))});
  });
}
function qsSelect(i){
  if(!qsShown.length)return;
  qsSel=(i+qsShown.length)%qsShown.length;
  Array.prototype.forEach.call(document.querySelectorAll(".qs-item"),function(b,j){
    b.classList.toggle("sel",j===qsSel);
    b.setAttribute("aria-selected",j===qsSel?"true":"false");
    if(j===qsSel)b.scrollIntoView({block:"nearest"});
  });
}
function openQuickSearch(){
  var o=$("quickSearch");if(!o)return;
  o.hidden=false;renderQuickSearch("");
  var input=$("qsInput");input.value="";
  setTimeout(function(){input.focus()},30);
}
function closeQuickSearch(){
  var o=$("quickSearch");if(o)o.hidden=true;
}
document.addEventListener("keydown",function(e){
  var typing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement&&document.activeElement.tagName||"");
  var o=$("quickSearch");
  if(!o||o.hidden)return;
  if(e.key==="Escape")closeQuickSearch();
  else if(e.key==="ArrowDown"){e.preventDefault();qsSelect(qsSel+1)}
  else if(e.key==="ArrowUp"){e.preventDefault();qsSelect(qsSel-1)}
  else if(e.key==="Enter"&&qsShown[qsSel]){e.preventDefault();qsRun(qsShown[qsSel])}
});
document.addEventListener("DOMContentLoaded",function(){
  var input=$("qsInput"),o=$("quickSearch");
  if(input)input.addEventListener("input",function(){renderQuickSearch(input.value)});
  if(o)o.addEventListener("click",function(e){if(e.target===o)closeQuickSearch()});
});


/* =====================================================================
   Find-exam search (hero "Search exams" box, mobile + desktop).
   Focus or type and exam cards drop down under the box: the live J&K
   exams first, coming exams when the query matches them. Tapping a
   live exam selects it in place; the Find button keeps its old
   behaviour (matched exam, then its tests).
   ===================================================================== */
var FIND_COMING=[
 {name:"JKP Constable",meta:"J&K Police",keys:"jkp constable police"},
 {name:"JKPSC CCE Prelims",meta:"JKPSC civil services",keys:"jkpsc cce prelims civil services kas"},
 {name:"SSC CGL and CHSL",meta:"All India",keys:"ssc cgl chsl"},
 {name:"SSC JE Civil",meta:"All India",keys:"ssc je civil junior engineer"},
 {name:"Banking, IBPS and SBI",meta:"All India",keys:"banking ibps sbi bank po clerk"},
 {name:"Railways, RRB NTPC and Group D",meta:"All India",keys:"railways rrb ntpc group d railway"},
 {name:"UPSC Civil Services",meta:"All India",keys:"upsc civil services ias"},
 {name:"Defence, Agniveer and NDA",meta:"All India",keys:"defence agniveer nda army"},
 {name:"Teaching, CTET and state TET",meta:"All India",keys:"teaching ctet tet teacher"}
];
var FIND_ALIAS={
 "JKSSB Finance Accounts Assistant (FAA)":"faa finance accounts assistant",
 "JKSSB Junior Assistant":"junior assistant jr assistant ja",
 "JKSSB SI Telecommunication":"si telecom telecommunication sub inspector",
 "JKSSB JE Civil":"je civil junior engineer",
 "JKSSB Stock Assistant":"stock assistant",
 "JKSSB Supervisor":"supervisor"
};
function findExamItems(q){
 q=String(q||"").trim().toLowerCase();
 var live=EXAM_CARDS.filter(function(c){
   return !q||(c.name+" "+c.meta+" "+(FIND_ALIAS[c.name]||"")).toLowerCase().indexOf(q)>-1;
 }).map(function(c){return{live:true,name:c.name,meta:c.meta,icon:c.icon,grad:c.grad,free:c.free}});
 var soon=q?FIND_COMING.filter(function(c){
   return (c.name+" "+c.meta+" "+c.keys).toLowerCase().indexOf(q)>-1;
 }).map(function(c){return{live:false,name:c.name,meta:c.meta}}):[];
 return{live:live,soon:soon};
}
function wireFindExam(inputId,boxId,web){
 var input=$(inputId),box=$(boxId);if(!input||!box)return;
 var sel=-1,items=[];
 input.setAttribute("aria-haspopup","listbox");
 input.setAttribute("aria-controls",boxId);
 input.setAttribute("aria-expanded","false");
 input.setAttribute("autocomplete","off");
 function close(){box.hidden=true;sel=-1;input.setAttribute("aria-expanded","false")}
 function paintSel(){
   Array.prototype.forEach.call(box.querySelectorAll(".exam-find-item"),function(b,i){
     b.classList.toggle("sel",i===sel);
     b.setAttribute("aria-selected",i===sel?"true":"false");
     if(i===sel)b.scrollIntoView({block:"nearest"});
   });
 }
 function pick(it){
   close();
   if(it.live){
     input.value="";
     setChosenExam(it.name);examToast(it.name);
   }else{
     toast(it.name+" is coming soon",{kind:"info",sub:"We will open it when its tests are ready, not before."});
     if(web)wGo("examselect");else go("examselect");
   }
 }
 function render(){
   var r=findExamItems(input.value);
   items=r.live.concat(r.soon);sel=-1;
   if(!items.length){
     box.innerHTML='<p class="exam-find-empty">No exam matches that yet. Try FAA, JE Civil or Supervisor.</p>';
   }else{
     var html="";
     if(r.live.length)html+='<div class="exam-find-h">J&K exams, live now</div>';
     html+=r.live.map(function(it,i){
       return '<button type="button" class="exam-find-item" role="option" aria-selected="false" data-find="'+i+'">'
         +'<span class="ic" style="background:'+it.grad+'" aria-hidden="true">'+it.icon+'</span>'
         +'<span class="tx"><b>'+esc(it.name)+'</b><small>'+esc(it.meta)+'</small></span>'
         +'<span class="free">'+esc(it.free)+'</span></button>';
     }).join("");
     if(r.soon.length)html+='<div class="exam-find-h">Coming next</div>';
     html+=r.soon.map(function(it,j){
       return '<button type="button" class="exam-find-item" role="option" aria-selected="false" data-find="'+(r.live.length+j)+'">'
         +'<span class="ic" style="background:var(--tint-grey);color:var(--muted)" aria-hidden="true">…</span>'
         +'<span class="tx"><b>'+esc(it.name)+'</b><small>'+esc(it.meta)+'</small></span>'
         +'<span class="soon">Coming soon</span></button>';
     }).join("");
     box.innerHTML=html;
     Array.prototype.forEach.call(box.querySelectorAll(".exam-find-item"),function(b){
       var i=parseInt(b.getAttribute("data-find"),10);
       b.addEventListener("click",function(){pick(items[i])});
       b.addEventListener("mousemove",function(){if(sel!==i){sel=i;paintSel()}});
     });
   }
   box.hidden=false;input.setAttribute("aria-expanded","true");
 }
 input.addEventListener("focus",render);
 input.addEventListener("input",render);
 input.addEventListener("keydown",function(e){
   if(e.key==="Escape"){close();return}
   if(box.hidden)return;
   if(e.key==="ArrowDown"||e.key==="ArrowUp"){
     e.preventDefault();if(!items.length)return;
     sel=e.key==="ArrowDown"?(sel+1)%items.length:(sel-1+items.length)%items.length;
     paintSel();
   }else if(e.key==="Enter"&&sel>=0&&items[sel]){
     e.preventDefault();pick(items[sel]);
   }
 });
 document.addEventListener("click",function(e){
   if(!box.hidden&&!e.target.closest("#"+inputId)&&!e.target.closest("#"+boxId))close();
 });
}
wireFindExam("heroSearchIn","heroExamFind",false);
wireFindExam("wHeroSearchIn","wHeroExamFind",true);

/* =====================================================================
   Backend guide page (#/developers). Written for whoever connects this
   frontend to the existing server: what to integrate, in what order,
   and the exact shapes each screen expects.
   ===================================================================== */
var DEV_ENDPOINTS=[
 ["Home, exam picker","GET /exams","Live and coming exams grouped by board: id, name, board, status (live or soon), language. Coming exams only collect interest, they never show tests."],
 ["Tests, Start free","GET /tests?exam=&type=&free=&q=","Rows for the test cards: id, title, exam, type, language, questions, marks, durationMin, negativeMarking, priceInr, attempts."],
 ["Test series","GET /test-series and GET /test-series/{slug}","Series card plus detail: contents, freeTests, priceInr, pattern rows, inside list with a free flag on each test, includes, sample question."],
 ["Test player","POST /attempts, then GET /tests/{id}","Start returns an attempt id and the paper. Questions carry options and the correct answer only after submit, never in the paper payload."],
 ["Result and analysis","POST /attempts/{id}/submit","Server marks the attempt and returns score, accuracy, section breakdown, weak topics, rank and percentile from real submissions in the same window."],
 ["My Tests, Dashboard","GET /me/attempts and GET /me/dashboard","My Tests needs inProgress (title, answered, total, minsLeft) plus attempts (title, exam, type, date, score, pct, delta, weak topic). Filters, search and sort run on the page. Dashboard adds streak, subject mastery and the next suggested test for the chosen exam."],
 ["Syllabus","GET /syllabus?exam=","Subject and topic list for the selected exam, in official order, each topic linked to its notes and tests. No exam selected returns the exam list only, never another exam's syllabus. Card heights are analysed on the page and subjects are auto-packed into balanced columns, small subjects stacking beside a large one with no gaps, whatever subjects the API returns. If you inject subject cards yourself, they pack automatically; packSyllabusCards() forces a re-pack."],
 ["Study, reader","GET /study/subjects and GET /study/topics/{id}","Subjects with mastery, topics with notes in English and Urdu, bookmark and mark-read state per student."],
 ["Flashcards, Revise","GET /study/flashcards?due=1","Due cards first, missed cards resurface sooner. POST the grade back so the queue stays honest."],
 ["Courses, player","GET /courses and GET /courses/{id}","Lessons with duration, free preview flag, enrolment and progress. Video URLs should be signed and short lived."],
 ["Updates","GET /updates?exam=","Official notices only: title, detail, board, exam, kind (apply, dates, admit, results), date, source and sourceUrl. The page sorts the selected exam first, then nearest date, computes days left and urgency from date, and marks expired windows closed. Search and category tabs filter on the page."],
 ["Live strip notifications","GET /notifications/live","Active notifications for the strip at the top of Home: id, title, text, actionLabel, and route (player, quiz, updates) or actionUrl, plus optional startsAt/endsAt. Return only notifications that are live now, in priority order. With two or more, the strip cross-fades between them every 25 seconds (JKEXAM_CONFIG.liveRotateMs) at a fixed height, pauses on hover, touch, focus and reduced motion, and never shifts the layout. The page polls this endpoint every 5 minutes when the API is configured; for instant push, call setLiveNotifications(rows) from your websocket handler with the same shape."],
 ["Daily quiz","GET /quiz/today","Today set with explanations. One scored attempt per student per day, streak counted on the server."],
 ["Daily knowledge capsule","GET /capsule/today?date=","Publish one capsule every morning by 7 AM: date, theme, five one-liners, each with its source link. No date returns today, a past date returns that day for the last-7-days strip. Knowledge only, exam notifications stay on GET /updates."],
 ["Join class","POST /classes/join","Body: code. Returns the lobby and the live quiz session. QR codes carry the same code. Until this endpoint is wired, any code a student enters proceeds to the lobby; validation switches on with the backend."],
 ["Login and signup","POST /auth/login, /auth/register, /auth/google, /auth/apple","Return a token and the profile. Signup accepts an optional referralCode as the last field."],
 ["Coins and referral","GET /me/wallet and GET /me/referral","Balance, history, referral code, and the coin value the checkout applies. Rates come from the server, not the page."],
 ["Payments, PRO","POST /orders","Create the order on the server, open your payment provider, and grant access from the webhook only. The browser result is never proof of payment."],
 ["Alerts","GET and PUT /me/alerts","Exam dates, admit cards, results and job alerts for the chosen exam. WhatsApp sending stays on the server."],
 ["Notifications bell","GET /me/notifications, POST /me/notifications/read, POST /me/notifications/read-all","The bell in the nav after login. Return one array for the logged-in student, newest first: id, type (alert for official-notice alerts, admin for messages you send, activity for generated events like result ready, coins, purchase, class joined), title, text, route (updates, result, profile, mytests, revise, player, join, dashboard) or actionUrl, createdAt, read. Create alert rows from official notices only for the alert kinds the student switched on in /me/alerts, admin rows when you send an announcement, activity rows when the event happens. The page loads the list on login and when the panel opens, shows the unread count on the bell, and posts mark-read back. For instant push, call pushUserNotification(row) from your websocket handler, or setUserNotifications(rows) to replace the list."],
 ["Colour themes (later feature)","GET /site/theme","Not active. The site runs one fixed theme (navy headers, indigo primary, saffron highlight) in light and dark, and no endpoint is needed. Colour themes may return later as an additional feature; then this endpoint can return a colour name (Indigo, Teal, Maroon, Forest, Deep blue, Plum) and the frontend will apply it through the dormant applyWeekColour path."]
];
function devGuideHTML(web){
  var rows=DEV_ENDPOINTS.map(function(r){
    return '<tr><td><b>'+esc(r[0])+'</b></td><td><code>'+esc(r[1])+'</code></td><td>'+esc(r[2])+'</td></tr>';
  }).join("");
  return '<div class="dev-page">'
   +'<section class="pg-band pg-compact"><div class="band-row"><div><h3>Connecting this frontend to your backend</h3>'
   +'<p>One config block, the endpoints each screen calls, and the field names they expect.</p></div></div></section>'
   +'<p class="lede">Your backend stays as it is. This page is the contract between the two: one config block to fill in, the endpoints each screen calls, and the field names they expect. Nothing here needs a rewrite of your server, and the site keeps running on sample data until you switch it over.</p>'
   +'<ol class="dev-steps">'
   +'<li><div><b>Set your API address</b><p>In this file, find JKEXAM_CONFIG near the end of the script. Set apiBase to your API root, for example https://api.jkexam.in/v1, and set useMockData to false. That alone switches the test and series lists to your live catalogue.</p></div></li>'
   +'<li><div><b>Point getToken at your login</b><p>Return the token your login already issues. Every API call then sends it as a Bearer header. Guests simply return null and still get free tests, notes and updates.</p></div></li>'
   +'<li><div><b>Match the shapes below, or adapt once</b><p>If your field names differ, rename them in adaptTest and adaptSeries instead of editing screens. Those two functions are the only translation layer.</p></div></li>'
   +'<li><div><b>Keep money and marking on the server</b><p>Orders are created by POST /orders and access is granted from your payment webhook. Test marking, rank and percentile are computed by the server from real attempts. The page never invents a rank.</p></div></li>'
   +'<li><div><b>Go nationwide by adding rows, not pages</b><p>SSC, Banking, Railways, UPSC, Defence and Teaching already sit in the exam picker as coming soon. Add the exam to GET /exams with status live and its tests to GET /tests, and it appears everywhere with no new screens.</p></div></li>'
   +'</ol>'
   +'<section class="dev-card"><h4>The config block</h4>'
   +'<p>This is the whole integration surface. Endpoint paths can be renamed here if your routes differ.</p>'
   +'<div class="dev-code">var JKEXAM_CONFIG = {\n  social: { instagram: "https://www.instagram.com/jkexam/",\n    youtube: "https://www.youtube.com/@jkexams",\n    telegram: "",  /* paste the Telegram channel link */\n    whatsapp: "" }, /* paste the WhatsApp group/channel link */\n  apiBase: "https://api.jkexam.in/v1",\n  useMockData: false,\n  getToken: function () { return yourToken; },\n  endpoints: { exams: "/exams", tests: "/tests", /* and so on */ }\n};</div>'
   +'<p>Footer social icons read JKEXAM_CONFIG.social. Telegram and WhatsApp ship empty on purpose: until you paste the real links, those icons say the link is coming soon instead of opening a guessed handle or number.</p>'
   +'<div class="dev-acts"><button class="btn-sm purple" onclick="copyDevConfig()">Copy the config</button>'
   +'<button class="btn-sm ghostb" onclick="downloadDevGuide()">Download this guide (.md)</button></div></section>'
   +'<section class="dev-card"><h4>What each screen calls</h4>'
   +'<p>Read screens are GET, actions are POST. Lists accept exam, type, free and q filters so the filter panel maps straight onto query parameters.</p>'
   +'<table class="dev-table"><thead><tr><th>Screen</th><th>Endpoint</th><th>What it returns</th></tr></thead><tbody>'+rows+'</tbody></table></section>'
   +'<section class="dev-card"><h4>Example: one test row</h4>'
   +'<div class="dev-code">{\n  "id": 101,\n  "title": "FAA Full Mock Test 1",\n  "exam": "FAA",\n  "type": "Full mock",\n  "language": "English &amp; Urdu",\n  "questions": 120, "marks": 120, "durationMin": 120,\n  "negativeMarking": "-0.25",\n  "priceInr": 0,\n  "attempts": 1240\n}</div>'
   +'<p>priceInr 0 means free and shows Start free. Anything above 0 shows the buy button and opens checkout for that test or its series.</p></section>'
   +'<section class="dev-card"><h4>Things worth keeping as they are</h4>'
   +'<p>Free tests open without login, because that is how students decide to trust the site. PYQs stay separate from mocks and follow the selected exam. Coming-soon exams collect interest only. The site runs one fixed theme in light and dark; colour themes are a possible later feature (see GET /site/theme in the table) and need no backend work today. Light, dark and system theme, English and Urdu, and the mobile bottom bar are all frontend only and need no backend work.</p></section>'
   +'</div>';
}
function renderDevGuide(){
  if($("mDevelopers"))$("mDevelopers").innerHTML=devGuideHTML(false);
  if($("wDevelopers"))$("wDevelopers").innerHTML=devGuideHTML(true);
}
function copyDevConfig(){
  var text='var JKEXAM_CONFIG={\n  social:'+JSON.stringify(JKEXAM_CONFIG.social,null,2)+',\n  apiBase:"https://api.jkexam.in/v1",\n  useMockData:false,\n  getToken:function(){return yourToken},\n  endpoints:'+JSON.stringify(JKEXAM_CONFIG.endpoints,null,2)+'\n};';
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){toast("Config copied",{sub:"Paste it over JKEXAM_CONFIG in index.html"})},
      function(){toast("Copy did not work here",{kind:"info",sub:"The config is printed on this page"})});
  }else toast("Copy did not work here",{kind:"info",sub:"The config is printed on this page"});
}
function downloadDevGuide(){
  var md="# JKEXAM backend integration guide\n\n"
   +"1. Set apiBase in JKEXAM_CONFIG and useMockData to false. Paste the Telegram and WhatsApp links into JKEXAM_CONFIG.social (empty until then, no guessed handles).\n"
   +"2. Point getToken at your existing login token.\n"
   +"3. Match the shapes below, or rename fields in adaptTest and adaptSeries.\n"
   +"4. Orders and marking stay on the server. Access is granted from the payment webhook only.\n"
   +"5. Nationwide exams go live by adding rows to GET /exams and GET /tests.\n\n"
   +"## Endpoints\n\n| Screen | Endpoint | Returns |\n|---|---|---|\n"
   +DEV_ENDPOINTS.map(function(r){return "| "+r[0]+" | "+r[1]+" | "+r[2]+" |"}).join("\n")
   +"\n\n## Config\n\n```js\nvar JKEXAM_CONFIG={\n  apiBase:\"https://api.jkexam.in/v1\",\n  useMockData:false,\n  getToken:function(){return yourToken},\n  endpoints:"+JSON.stringify(JKEXAM_CONFIG.endpoints,null,2)+"\n};\n```\n";
  var a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([md],{type:"text/markdown"}));
  a.download="jkexam-backend-guide.md";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  toast("Guide downloaded",{sub:"jkexam-backend-guide.md"});
}

/* start: fixed theme from the stylesheet, then the guide page and
   the optional live catalogue */
renderDevGuide();
loadLiveCatalogue();
initLiveStrip();
initUserNotifications();
