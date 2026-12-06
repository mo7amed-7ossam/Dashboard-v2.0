/* «الزملاء» (v2/colleagues.html) — Live page 13 (pulled read-only 2026-11-30) redesigned: search, the departments, and an Arabic
   letter rail to jump by name like a phone book. Contact is email only (rule 2026-11-15: never colleagues' phones); the direct
   manager of each department is marked. Names are samples: the real staff list stays off the public demo.
   Mohamed 2026-11-30 (night): «عايز اشوف ابداعك و استغلال المهارات فى التصميم».
   APEX: EMPLOYEES (name, photo, email, job, department → branch) where the account is approved; leader = DEPARTMENTS.TEAM_LEADER_ID.
   Test: ?people=0. */
(function(){
  /* QA2 EXP-33/34: the signed-in employee and his department as «حسابي» shows them (profile-v2.js BASE), the team as role-v2.js SB_TEAM */
  var ME="يوسف ناصر",MYDEP="التسويق";
  /* [name, job, department, branch, email, leader?] */
  var P=[["أحمد الشحي","مسؤول مبيعات ميدانية","مبيعات المعبيلة","المعبيلة","sales1@example.com"],["أسماء الحارثية","ممثلة خدمة العملاء","خدمات ما بعد البيع","المكتب الرئيسي","care1@example.com"],
    ["بدر الكلباني","فني تركيب","خدمات ما بعد البيع","المكتب الرئيسي","install2@example.com"],["بشرى المعمرية","محاسبة","المحاسبة","المكتب الرئيسي","acc2@example.com"],
    ["حمد بن علي","مسؤول القياسات","القياسات","المكتب الرئيسي","measures@example.com",1],["خالد سعيد","مدير التسويق","التسويق","المكتب الرئيسي","marketing@example.com",1],
    ["راشد البلوشي","مدير الحسابات","المحاسبة","المكتب الرئيسي","accounts@example.com",1],["ريم البلوشي","مصممة جرافيك","التسويق","المكتب الرئيسي","design@example.com"],
    ["سالم الريامي","مدير خدمات ما بعد البيع","خدمات ما بعد البيع","المكتب الرئيسي","aftersales@example.com",1],["سيف بن راشد","مدير العمليات","العمليات","المكتب الرئيسي","operations@example.com",1],
    ["شيماء الهنائية","مصممة مطابخ","مبيعات العذيبة","العذيبة","sales7@example.com"],["عبدالله الفارسي","مسؤول مبيعات ميدانية","مبيعات صحار","صحار","sales9@example.com"],
    ["علي بن سيف","مدير الموارد البشرية","الموارد البشرية","المكتب الرئيسي","hr@example.com",1],["سعيد الغافري","مدير فرع","مبيعات عبري","عبري","ibri@example.com",1],
    ["فهد المعشني","مدير فرع","مبيعات صلالة","صلالة","salalah@example.com",1],["ليلى الرواحية","أخصائية موارد بشرية","الموارد البشرية","المكتب الرئيسي","hr2@example.com"],
    ["مازن الكندي","مدير فرع","مبيعات العذيبة","العذيبة","azaiba@example.com",1],["ناصر بن حمد","المدير العام","الإدارة العامة","المكتب الرئيسي","gm@example.com",1],
    ["هلال العامري","مدير فرع","مبيعات إبراء","إبراء","ibra@example.com",1],["يوسف الهنائي","مدير فرع","مبيعات المعبيلة","المعبيلة","mabela@example.com",1],
    ["يوسف ناصر","مطور ويب","التسويق","المكتب الرئيسي","demo.user@example.com"],["عمر فاروق","منسق تسويق","التسويق","المكتب الرئيسي","marketing2@example.com"],
    ["عمر فاروق","أخصائي تسويق رقمي","التسويق","المكتب الرئيسي","digital@example.com"]];
  /* the same list feeds the public profile page (employee.html, 2026-12-02) */
  window.SB_PEOPLE=P;
  var sec=document.querySelector('[data-sb="colleagues"]');if(!sec)return;
  if(/[?&]people=0/.test(location.search))P=[];
  var LET="ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(" ");
  var S={dep:"",q:""};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={search:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),mail:I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')};
  function norm(t,h){t=String(t||"");if(h&&window.sbTr&&/[؀-ۿ]/.test(t))t+=" "+sbTr(t);return t.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase()} /* English mode searches the shown English too */
  function first(n){return norm(n).charAt(0)}
  console.assert(first("أحمد")==="ا"&&first("علي")==="ع");
  function list(){var w=norm(S.q.trim());return P.filter(function(p){return (!S.dep||p[2]===S.dep)&&(!w||norm(p[0]+" "+p[1]+" "+p[2]+" "+p[3],1).indexOf(w)>=0)})
    .sort(function(a,b){return a[0].localeCompare(b[0],"ar")})}
  function card(p){var me=p[0]===ME;
    return '<li class="v2g-p'+(me?" v2g-me":"")+'"><span class="v2g-av" aria-hidden="true">'+esc(p[0].charAt(0))+"</span><div><b>"+'<a class="v2g-name" href="employee.html?'+(me?"me=1":"n="+encodeURIComponent(p[0]))+'">'+esc(p[0])+"</a>"+(me?" <small>أنت</small>":"")+"</b><span>"+esc(p[1])+"</span><small>"+esc(p[2])+" · "+esc(p[3])+"</small>"+
      (p[5]?'<i class="v2g-lead">المدير المباشر</i>':"")+"</div>"+(me?"":'<a class="v2g-mail" href="mailto:'+p[4]+'" aria-label="مراسلة '+esc(p[0])+'">'+IC.mail+"مراسلة</a>")+"</li>"}
  function body(){var ps=list();if(!P.length)return '<p class="v2g-nil">لا توجد بيانات زملاء متاحة.</p>';
    if(!ps.length)return '<p class="v2g-nil">لا يوجد زميل بهذا الاسم أو القسم. جرّب كلمة أخرى.</p>';
    var groups={},order=[];ps.forEach(function(p){var l=first(p[0]);if(!groups[l]){groups[l]=[];order.push(l)}groups[l].push(p)});
    return order.map(function(l){return '<section class="v2g-g" id="v2g-l-'+l+'"><h3>'+l+'</h3><ul>'+groups[l].map(card).join("")+"</ul></section>"}).join("")}
  function rail(){var have={};list().forEach(function(p){have[first(p[0])]=1});
    return '<nav class="v2g-rail" aria-label="الانتقال بالحرف">'+LET.map(function(l){return have[l]?'<a href="#v2g-l-'+l+'">'+l+"</a>":'<span aria-hidden="true">'+l+"</span>"}).join("")+"</nav>"}
  function deps(){var ds=[];P.forEach(function(p){if(ds.indexOf(p[2])<0)ds.push(p[2])});ds.sort(function(a,b){return a.localeCompare(b,"ar")});
    return '<div class="v2g-deps" role="group" aria-label="القسم"><button type="button" id="v2g-d-all" data-d="" aria-pressed="'+(S.dep==="")+'">كل الأقسام <small>'+P.length+"</small></button>"+
      '<button type="button" id="v2g-d-mine" data-d="'+MYDEP+'" aria-pressed="'+(S.dep===MYDEP)+'">قسمي <small>'+MYDEP+"</small></button>"+
      ds.filter(function(d){return d!==MYDEP}).map(function(d,i){return '<button type="button" id="v2g-d-'+i+'" data-d="'+d+'" aria-pressed="'+(S.dep===d)+'">'+d+"</button>"}).join("")+"</div>"}
  function refresh(){sec.querySelector("#v2g-body").innerHTML=body();sec.querySelector("#v2g-railw").innerHTML=rail();sec.querySelector("#v2g-count").textContent=count()}
  function count(){var n=list().length;return n===0?"لا نتائج":n===1?"زميل واحد":n===2?"زميلان":n<=10?n+" زملاء":n+" زميلًا"}
  sec.innerHTML='<div class="v2g-top"><label class="v2g-search"><span class="v2g-vh">ابحث عن زميل</span>'+IC.search+'<input id="v2g-q" type="search" placeholder="الاسم أو الوظيفة أو الفرع"></label><span class="v2g-count" id="v2g-count" aria-live="polite">'+count()+"</span></div>"+
    '<div id="v2g-depsw">'+deps()+'</div><div class="v2g-wrap"><div id="v2g-railw">'+rail()+'</div><div id="v2g-body">'+body()+"</div></div>";
  sec.addEventListener("input",function(e){if(e.target.id==="v2g-q"){S.q=e.target.value;refresh()}});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-d]");if(!b)return;S.dep=b.dataset.d;var id=b.id;sec.querySelector("#v2g-depsw").innerHTML=deps();refresh();document.getElementById(id).focus()});
})();
