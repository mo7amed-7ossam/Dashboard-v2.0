/* «الشركة» (v2/about-company.html) — Live page 12 as it is, plus the dashboard's structure idea (2026-11-24/25: departments with
   their direct manager, «المدير المباشر» is the only term): «الأقسام والمدير المباشر», by branch. Mohamed 2026-11-30.
   Read-only. No phones, personal or branch (rule 2026-11-15); contact stays email. Names here are samples (real staff stay off the demo).
   APEX: DEPARTMENTS (BRANCH_ID, TEAM_LEADER_ID) + EMPLOYEES (name, photo, email, DEPARTMENT_ID) + BRANCHES; a department with no
   leader shows «بلا مدير مباشر». Test: ?deps=0. */
(function(){
  var sec=document.querySelector('[data-sb="company"]');if(!sec)return;
  var BR=["المكتب الرئيسي","المعبيلة","العذيبة","صحار","عبري","نزوى","إبراء","صلالة"];
  /* [department, branch, direct manager, his job, email, people] */
  var DEP=[["الإدارة العامة","المكتب الرئيسي","ناصر بن حمد","المدير العام","gm@example.com",3],["التسويق","المكتب الرئيسي","خالد سعيد","مدير التسويق","marketing@example.com",6],
    ["العمليات","المكتب الرئيسي","سيف بن راشد","مدير العمليات","operations@example.com",4],["القياسات","المكتب الرئيسي","حمد بن علي","مسؤول القياسات","measures@example.com",3],
    ["المحاسبة","المكتب الرئيسي","راشد البلوشي","مدير الحسابات","accounts@example.com",3],["الموارد البشرية","المكتب الرئيسي","علي بن سيف","مدير الموارد البشرية","hr@example.com",2],
    ["خدمات ما بعد البيع","المكتب الرئيسي","سالم الريامي","مدير خدمات ما بعد البيع","aftersales@example.com",7],
    ["مبيعات المعبيلة","المعبيلة","يوسف الهنائي","مدير فرع","mabela@example.com",5],["مبيعات العذيبة","العذيبة","مازن الكندي","مدير فرع","azaiba@example.com",4],
    ["مبيعات عبري","عبري","سعيد الغافري","مدير فرع","ibri@example.com",2],["مبيعات نزوى","نزوى","","","",2],["مبيعات إبراء","إبراء","هلال العامري","مدير فرع","ibra@example.com",2],
    ["مبيعات صلالة","صلالة","فهد المعشني","مدير فرع","salalah@example.com",2]];
  if(/[?&]deps=0/.test(location.search))DEP=[];
  var S={br:""};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function people(n){return n===1?"موظف واحد":n===2?"موظفان":n<=10?n+" موظفين":n+" موظفًا"}
  console.assert(people(2)==="موظفان"&&people(7)==="7 موظفين");
  function card(d){return '<li class="v2c2-d"><div class="v2c2-dh"><b>'+esc(d[0])+"</b><small>"+esc(d[1])+" · "+people(d[5])+"</small></div>"+
    (d[2]?'<div class="v2c2-m"><span class="v2c2-av" aria-hidden="true">'+esc(d[2].charAt(0))+'</span><span><small>المدير المباشر</small><b>'+esc(d[2])+"</b><i>"+esc(d[3])+'</i></span><a href="mailto:'+d[4]+'" aria-label="مراسلة '+esc(d[2])+'"><bdi dir="ltr">'+d[4]+"</bdi></a></div>":
      '<p class="v2c2-none">بلا مدير مباشر</p>')+"</li>"}
  function render(){var f=document.activeElement&&document.activeElement.id,ds=DEP.filter(function(d){return !S.br||d[1]===S.br});
    sec.innerHTML='<header class="v2c2-head"><h2>الأقسام والمدير المباشر</h2><p>لكل قسم مدير مباشر واحد، وهو من تصل إليه طلباتك ونتائج تدريبك. للتواصل استخدم البريد.</p></header>'+
      (DEP.length?'<div class="v2c2-route"><button type="button" class="v2c2-all" id="v2c2-b-0" data-b="" aria-pressed="'+(S.br==="")+'">كل الفروع <small>'+DEP.length+'</small></button>'+
        '<ol class="v2c2-stops" aria-label="الفروع">'+BR.map(function(b,i){var n=DEP.filter(function(d){return d[1]===b}).length;if(!n)return "";
        return '<li><button type="button" id="v2c2-b-'+(i+1)+'" data-b="'+b+'" aria-pressed="'+(S.br===b)+'"><i></i><b>'+b+"</b><small>"+(n===1?"قسم واحد":n===2?"قسمان":n+" أقسام")+"</small></button></li>"}).join("")+"</ol></div>"+
        '<ul class="v2c2-grid">'+ds.map(card).join("")+"</ul>":'<p class="v2c2-nil">لا توجد أقسام متاحة.</p>');
    if(f){var el=document.getElementById(f);if(el)el.focus()}}
  render();
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-b]");if(!b)return;S.br=b.dataset.b;render()});
})();
