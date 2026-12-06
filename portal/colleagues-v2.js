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
    return '<li class="v2g-p grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3.5 px-4 py-3.5 rounded-[20px] border-t border-solid border-[var(--sb-line)] border-r border-b border-l [background:rgb(var(--sb-surface))] [&_>_div]:grid [&_>_div]:gap-[1px] [&_>_div]:min-w-0 max-[640px]:grid-cols-[44px_minmax(0,1fr)_auto] max-[640px]:p-3'+(me?" v2g-me":"")+'"><span class="v2g-av grid place-items-center w-[52px] h-[52px] rounded-full font-d text-[19px] text-white [background:linear-gradient(135deg,#70CDDD,#0A8BA0)] max-[640px]:w-11 max-[640px]:h-11 max-[640px]:text-[17px]" aria-hidden="true">'+esc(p[0].charAt(0))+"</span><div><b>"+'<a class="v2g-name text-inherit no-underline hover:underline hover:[text-underline-offset:3px]" href="employee.html?'+(me?"me=1":"n="+encodeURIComponent(p[0]))+'">'+esc(p[0])+"</a>"+(me?" <small>أنت</small>":"")+"</b><span>"+esc(p[1])+"</span><small>"+esc(p[2])+" · "+esc(p[3])+"</small>"+
      (p[5]?'<i class="v2g-lead [justify-self:start] mt-1 px-[9px] py-0.5 rounded-full not-italic text-[11.5px] text-[#0A7F92] bg-[rgba(10,139,160,.12)] [html:not([data-theme=light])_&]:text-[#8ED8E5]">المدير المباشر</i>':"")+"</div>"+(me?"":'<a class="v2g-mail inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-0 rounded-full border-t border-solid border-[var(--sb-line2)] border-r border-b border-l text-[13px] text-[rgb(var(--sb-ink))] whitespace-nowrap hover:[background:var(--sb-soft)] max-[640px]:px-2.5 max-[640px]:py-0 max-[640px]:text-[0] max-[640px]:gap-0 max-[640px]:min-h-[44px] max-[640px]:min-w-[44px] max-[640px]:justify-center" href="mailto:'+p[4]+'" aria-label="مراسلة '+esc(p[0])+'">'+IC.mail+"مراسلة</a>")+"</li>"}
  function body(){var ps=list();if(!P.length)return '<p class="v2g-nil p-8 rounded-[24px] border-t border-dashed border-[var(--sb-line2)] border-r border-b border-l text-center text-[rgb(var(--sb-muted))]">لا توجد بيانات زملاء متاحة.</p>';
    if(!ps.length)return '<p class="v2g-nil p-8 rounded-[24px] border-t border-dashed border-[var(--sb-line2)] border-r border-b border-l text-center text-[rgb(var(--sb-muted))]">لا يوجد زميل بهذا الاسم أو القسم. جرّب كلمة أخرى.</p>';
    var groups={},order=[];ps.forEach(function(p){var l=first(p[0]);if(!groups[l]){groups[l]=[];order.push(l)}groups[l].push(p)});
    return order.map(function(l){return '<section class="v2g-g [scroll-margin-top:100px] [.v2g-g_+_&]:mt-[22px] [&_h3]:flex [&_h3]:items-center [&_h3]:gap-3 [&_h3]:mb-3 [&_h3]:font-d [&_h3]:font-[300] [&_h3]:text-[30px] [&_h3]:text-sea [&_h3]:leading-none [&_h3]:after:flex-1 [&_h3]:after:h-[1px] [&_h3]:after:[background:var(--sb-line)] [&_ul]:mt-0 [&_ul]:mr-0 [&&_ul]:mb-0 [&_ul]:ml-0 [&_ul]:p-0 [&_ul]:list-none [&&_ul]:grid [&_ul]:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] [&&_ul]:gap-3 max-[640px]:[&_ul]:grid-cols-[minmax(0,1fr)]" id="v2g-l-'+l+'"><h3>'+l+'</h3><ul>'+groups[l].map(card).join("")+"</ul></section>"}).join("")}
  function rail(){var have={};list().forEach(function(p){have[first(p[0])]=1});
    return '<nav class="v2g-rail sticky top-24 grid [justify-items:center] gap-0.5 px-0 py-2.5 rounded-full [background:rgb(var(--sb-surface))] border-t border-solid border-[var(--sb-line)] border-r border-b border-l [&_a]:grid [&_a]:place-items-center [&_a]:w-7 [&_a]:h-[22px] [&_a]:rounded-[8px] [&_a]:font-d [&_a]:text-[13px] [&_a]:text-sea [&_a:hover]:bg-[rgba(10,139,160,.14)] max-[640px]:hidden" aria-label="الانتقال بالحرف">'+LET.map(function(l){return have[l]?'<a href="#v2g-l-'+l+'">'+l+"</a>":'<span aria-hidden="true">'+l+"</span>"}).join("")+"</nav>"}
  function deps(){var ds=[];P.forEach(function(p){if(ds.indexOf(p[2])<0)ds.push(p[2])});ds.sort(function(a,b){return a.localeCompare(b,"ar")});
    return '<div class="v2g-deps flex gap-2 mb-[22px] mt-4 mx-0 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&_button[aria-pressed=true]]:border-sea [&_button[aria-pressed=true]]:bg-[rgba(10,139,160,.12)]" role="group" aria-label="القسم"><button type="button" id="v2g-d-all" data-d="" aria-pressed="'+(S.dep==="")+'">كل الأقسام <small>'+P.length+"</small></button>"+
      '<button type="button" id="v2g-d-mine" data-d="'+MYDEP+'" aria-pressed="'+(S.dep===MYDEP)+'">قسمي <small>'+MYDEP+"</small></button>"+
      ds.filter(function(d){return d!==MYDEP}).map(function(d,i){return '<button type="button" id="v2g-d-'+i+'" data-d="'+d+'" aria-pressed="'+(S.dep===d)+'">'+d+"</button>"}).join("")+"</div>"}
  function refresh(){sec.querySelector("#v2g-body").innerHTML=body();sec.querySelector("#v2g-railw").innerHTML=rail();sec.querySelector("#v2g-count").textContent=count()}
  function count(){var n=list().length;return n===0?"لا نتائج":n===1?"زميل واحد":n===2?"زميلان":n<=10?n+" زملاء":n+" زميلًا"}
  sec.innerHTML='<div class="v2g-top flex flex-wrap items-center gap-[12px_20px]"><label class="v2g-search relative [flex:1_1_360px] max-w-[560px] max-[640px]:basis-full"><span class="v2g-vh absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0_0_0_0)]">ابحث عن زميل</span>'+IC.search+'<input id="v2g-q" type="search" placeholder="الاسم أو الوظيفة أو الفرع"></label><span class="v2g-count" id="v2g-count" aria-live="polite">'+count()+"</span></div>"+
    '<div id="v2g-depsw">'+deps()+'</div><div class="v2g-wrap grid grid-cols-[44px_minmax(0,1fr)] gap-5 items-start max-[640px]:grid-cols-[minmax(0,1fr)]"><div id="v2g-railw">'+rail()+'</div><div id="v2g-body">'+body()+"</div></div>";
  sec.addEventListener("input",function(e){if(e.target.id==="v2g-q"){S.q=e.target.value;refresh()}});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-d]");if(!b)return;S.dep=b.dataset.d;var id=b.id;sec.querySelector("#v2g-depsw").innerHTML=deps();refresh();document.getElementById(id).focus()});
})();
