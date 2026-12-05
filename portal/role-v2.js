/* Demo role switcher (Mohamed 2026-11-30: «اسويتشر لكل نوع موظف عشان نشوف كل شاشه على حسب نوعية كل موظف»).
   Loaded in <head> before the page scripts, so they read window.SB_ROLE when they render.
   Roles (agreed 2026-11-30): emp موظف · lead مدير مباشر · hr الموارد البشرية · mgmt الإدارة العليا · pending حساب قيد الموافقة · new حساب جديد التفعيل (Mohamed 2026-12-01: an employee on his first day after HR activates him — employee rights, nothing done yet).
   Rule: every decision on someone's request is taken in the portal (manager, then HR for advances); the dashboard link
   shows only to HR and management. ?role=<code> sets it (and is remembered); the choice lives in localStorage.
   APEX: the role comes from the session (department leader = DEPARTMENTS.TEAM_LEADER_ID; hr/management = USER_ACCOUNTS.ROLE_ID;
   pending = APPROVAL 0); this bar is the demo only. */
(function(){
  /* one portal for everyone (Mohamed 2026-12-02: «احنا عايزين البوابه واحد للكل»): no manager / HR / management versions;
     what is left are the states every employee passes through (approval pending, newly activated). Admin work is in the dashboard. */
  /* Mohamed 2026-12-05: «اعمل واجهة قائد الفريق في البوابة» — the team leader is an employee plus his team's decisions */
  var ROLES=[["emp","موظف"],["lead","قائد الفريق"],["pending","حساب قيد الموافقة"],["new","حساب جديد التفعيل"]],K="sb-v2-role";
  function ok(r){return ROLES.some(function(x){return x[0]===r})}
  var m=/[?&]role=(\w+)/.exec(location.search),r=m&&ok(m[1])?m[1]:null;
  try{if(r)localStorage.setItem(K,r);else r=localStorage.getItem(K)}catch(e){}
  if(!ok(r))r="emp";
  window.SB_ROLE=r;document.documentElement.setAttribute("data-role",r);
  /* Mohamed 2026-12-02: «شيل اى حاجه تخص الاداريات من البوابه … بس سجلها اننا هنحتاج نشوف هى بتتعمل ازاى فى البوابه».
     Every admin part of the portal (team requests and decisions, HR's advances, team training results, HR's complaints inbox,
     the «فريقي» card) is off behind this one switch; the code stays for when that question is settled (log/DECISIONS.md). */
  /* 2026-12-05: on again for the team leader only (his team's leave and early-leave decisions, results, «فريقي»);
     HR and management stay in the dashboard. */
  window.SB_ADMIN_IN_PORTAL=r==="lead";
  /* QA2 2026-12-05 (EXP-07): a newly activated account keeps its own acknowledgements (like «sb-compl-mine-new»);
     emp, lead and pending are the same signed-in employee in the demo */
  window.SB_ACK_KEY="sb-v2-acked"+(r==="new"?"-new":"");
  /* QA2 (EXP-34): the team leader's team, one list for «حسابي», «طلباتي» and «مركز التدريب» (all in التسويق, colleagues-v2.js).
     APEX: EMPLOYEES of the department whose TEAM_LEADER_ID is the session employee */
  /* 2026-12-05 (LIVE-GAP row 16, «v2 هو تطوير للlive»): the job file, one list for «حسابي» and the home card's «اكتمال الملف».
     Live's items and groups (EMP_DOC_TYPES + the IBAN): 7 required documents + IBAN = 8; «صحيفة الحالة الجنائية» and the
     personal links are optional and never counted. A newly activated account has nothing yet. Demo values only. */
  window.SB_FILE={iban:{state:"missing"},docs:[{g:"BASIC",n:"شهادة المؤهل الدراسي",req:1,st:"approved"},{g:"BASIC",n:"شهادة الميلاد",req:1,st:"pending",sent:"2 ديسمبر 2026"},
    {g:"BASIC",n:"صحيفة الحالة الجنائية",req:0,st:"optional"},{g:"BASIC",n:"الصور الشخصية",req:1,st:"rejected",why:"الخلفية غير واضحة، يُرجى رفع صورة بخلفية فاتحة."},
    {g:"CAREER",n:"السيرة الذاتية",req:1,st:"missing"},{g:"CAREER",n:"شهادات الخبرة والدورات",req:1,st:"approved"},
    {g:"TRAVEL",n:"صورة الإقامة",req:1,st:"exempt"},{g:"TRAVEL",n:"صور جواز السفر",req:1,st:"expiring",exp:"14 يناير 2027"}]};
  if(r==="new")window.SB_FILE.docs.forEach(function(d){d.st=d.req?"missing":"optional";delete d.sent;delete d.why;delete d.exp});
  /* done = approved, exempt or still valid (expiring) required documents + an approved IBAN */
  window.sbFileCount=function(f){f=f||window.SB_FILE;var req=f.docs.filter(function(d){return d.req});
    return {done:req.filter(function(d){return /approved|exempt|expiring/.test(d.st)}).length+(f.iban.state==="approved"?1:0),total:req.length+1}};
  console.assert(window.sbFileCount().total===8&&window.sbFileCount().done===(r==="new"?0:4));
  window.SB_TEAM=[{n:"عمر فاروق",j:"منسق تسويق"},{n:"ريم البلوشي",j:"مصممة جرافيك"},{n:"عمر فاروق",j:"أخصائي تسويق رقمي"}];
  /* QA2 M-05: is the demo user (يوسف ناصر, colleagues-v2.js) in a dashboard audience? Read the way the dashboard's forms.js audCalc
     writes it: aud.on = "all" | "lead" | "dept:X" | "branch:X" | "job:X", plus/minus = names; no aud = everyone.
     APEX: SINDBAD_LIB.can_view in the region query */
  var MEU={n:"يوسف ناصر",dept:"التسويق",branch:"المكتب الرئيسي",job:"مطور ويب"};
  window.sbForMe=function(a){if(!a)return true;var has=function(k){return (a[k]||[]).indexOf(MEU.n)>=0};
    if(has("plus"))return true;if(has("minus"))return false;
    return (a.on||["all"]).some(function(c){return c==="all"||(c==="lead"&&r==="lead")||["dept","branch","job"].some(function(k){return c===k+":"+MEU[k]})})};
  console.assert(window.sbForMe(null)&&window.sbForMe({on:["dept:التسويق"]})&&!window.sbForMe({on:["dept:المبيعات"]})&&window.sbForMe({on:["dept:المبيعات"],plus:["يوسف ناصر"]})&&!window.sbForMe({on:["all"],minus:["يوسف ناصر"]}));
  /* QA2 (EXP-04/05): Arabic-Indic digits (٠-٩, and Persian ۰-۹) typed in a code or phone field become Latin before any check */
  window.sbDigits=function(s){return String(s==null?"":s).replace(/[٠-٩۰-۹]/g,function(d){return d.charCodeAt(0)%16})};
  console.assert(window.sbDigits("١٢٣۴x9")==="1234x9");
  document.addEventListener("input",function(e){var i=e.target;
    if(i.matches&&i.matches('input[inputmode="numeric"],input[type="tel"]')){var v=window.sbDigits(i.value);if(v!==i.value)i.value=v}},true);
  console.assert(ok("new")&&ok("lead")&&!ok("hr"));  var css='html:not([data-role=hr]):not([data-role=mgmt]) [data-sb-dashboard]{display:none!important}'+
    '.v2role{position:fixed;inset-inline-end:16px;bottom:16px;z-index:2147483001;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;padding-inline:14px 6px;border-radius:99px;background:rgba(14,34,38,.92);color:#E7F1F2;font:13px/1.2 inherit;box-shadow:0 6px 24px rgba(0,0,0,.25);backdrop-filter:blur(8px)}'+
    '.v2role label{white-space:nowrap;opacity:.8}.v2role select{min-height:36px;padding:0 12px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:#0A7F92;color:#fff;font:inherit;cursor:pointer}'+
    '.v2role select:focus-visible{outline:2px solid #70CDDD;outline-offset:2px}'+
    '.v2wait{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:#07161A;color:#E7F1F2}'+
    '.v2wait div{max-width:440px;text-align:center}.v2wait span{display:grid;place-items:center;width:72px;height:72px;margin:0 auto 18px;border-radius:24px;background:rgba(10,139,160,.16);color:#70CDDD}'+
    '.v2wait svg{width:34px;height:34px}.v2wait h1{font-family:Alexandria,sans-serif;font-weight:400;font-size:26px;margin-bottom:10px}.v2wait p{opacity:.75;line-height:1.8}'+
    '.v2wait small{display:block;margin-top:14px;font-size:13.5px;opacity:.6;line-height:1.8}.v2wait a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin-top:22px;padding:0 22px;border-radius:99px;border:1px solid rgba(112,205,221,.45);color:#E7F1F2;text-decoration:none;font-weight:600}'+
    '.v2wait a:hover{border-color:#70CDDD}.v2wait a:focus-visible{outline:2px solid #70CDDD;outline-offset:2px}'+
    'html[data-role=pending] body{overflow:hidden}'+
    '.v2skip{position:fixed;top:-80px;inset-inline-start:16px;z-index:2147483002;padding:10px 18px;border-radius:12px;background:#08343B;color:#fff;font-weight:600;text-decoration:none}.v2skip:focus{top:12px;outline:2px solid #70CDDD;outline-offset:2px}'+
    '@media (max-width:1023px){.v2role{bottom:84px}html:not([data-role=pending]) .v2role{position:static;width:max-content;max-width:calc(100% - 32px);margin:16px auto 0}footer::after{content:"";display:block;height:80px}}'; /* above the mobile bottom bar */
  /* QA 2026-12-05: on a phone the demo switch sits at the end of the footer, in the page flow, so it never covers content
     (the pending screen keeps it fixed on top, the only way out of that state) */
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  document.addEventListener("DOMContentLoaded",function(){
    if(r==="pending"){var w=document.createElement("div");w.className="v2wait";w.setAttribute("role","main");
      w.innerHTML='<div><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>'+
        "<h1>حسابك قيد المراجعة</h1><p>استلمت الموارد البشرية طلب تسجيلك، وستصلك رسالة عند تفعيل الحساب. بعدها تفتح البوابة بكل أقسامها.</p>"+
        '<small>للاستفسار تواصل مع الموارد البشرية.</small><a href="login.html">تسجيل الخروج</a></div>';
      /* QA 2026-12-05 (TC-PEND-02): the page behind is out of reach for Tab and screen readers; only the demo switch stays usable */
      [].forEach.call(document.body.children,function(c){c.inert=true;c.setAttribute("aria-hidden","true")});
      document.body.appendChild(w);w.querySelector("a").focus()}
    /* QA2 (EXP-36): a skip link, the first stop of Tab, past the header to the page's content */
    var mn=document.getElementById("main");if(mn&&r!=="pending"){mn.tabIndex=-1;var sk=document.createElement("a");sk.className="v2skip";sk.href="#main";sk.textContent="الانتقال إلى المحتوى";document.body.prepend(sk)}
    var b=document.createElement("div");b.className="v2role";
    b.innerHTML='<label for="v2role-s">حالة الحساب</label><select id="v2role-s">'+ROLES.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===r?" selected":"")+">"+x[1]+"</option>"}).join("")+"</select>";
    (r!=="pending"&&document.querySelector("footer")||document.body).appendChild(b); /* pending: the footer is inert */
    b.querySelector("select").addEventListener("change",function(e){try{localStorage.setItem(K,e.target.value)}catch(_){}
      location.href=location.pathname+location.search.replace(/([?&])role=\w+&?/,"$1").replace(/[?&]$/,"")+location.hash})});
})();
