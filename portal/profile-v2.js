/* «حسابي» v2 (89940 page 6), redesigned from Live (Mohamed 2026-11-29: «احنا بنقلد و نعيد تصميمها ب UI UX افضل").
   From the two reviews (Claude's and GPT's, tasks/profile-redesign-2026-11-29):
   - what the employee must do comes first: a «ملفك الوظيفي» summary with the next actions by name, on top;
   - data HR manages is read, not a form: label + value, «طلب تصحيح» beside the section, no global «حفظ التعديلات»;
     only the photo, the mobile number and the professional links are the employee's own to change, in place;
   - documents grouped by whose turn it is: «مطلوب منك», «قيد المراجعة», «مكتمل»; every state has a word, a colour and
     one action; bank details and links have their own small cards;
   - account security (last sign-in, password, sign-out) is one small section, apart from identity.
   A first round (three layouts: tabs, one page, two columns) was turned down: «التصاميم مش عجبانى»; this is the second.
   Data: one object shaped like what the database returns for :APP_USER (SINDBAD_EMP_FILES.profile_json + the
   employee row). Test sets from the address: ?p=new | done | rejected | nophoto | long.
   Mockup only: nothing is saved; actions show what would happen. */
(function(){
  var sec=document.querySelector('[data-sb="profile"]');if(!sec)return;
  var P="static/";
  var BASE={name:"يوسف ناصر",nameEn:"Yousef Nasser",job:"مطور ويب",dept:"التسويق",branch:"المكتب الرئيسي",manager:"خالد سعيد",
    email:"demo.user@example.com",phone:"71234567",civil:"10458823",companyNo:"",joined:"3 مارس 2024",lastLogin:"4 ديسمبر 2026، 8:15 ص",photo:P+"profile_0.jpg",
    links:{linkedin:"linkedin.com/in/demo-user",portfolio:""}};
  /* the job file is Live's eight (role-v2.js SB_FILE, the same list the home card counts) */
  BASE.docs=JSON.parse(JSON.stringify(window.SB_FILE.docs));BASE.iban=JSON.parse(JSON.stringify(window.SB_FILE.iban));
  function but(o){var r=JSON.parse(JSON.stringify(BASE)),k;for(k in o)r[k]=o[k];return r}
  var TEST={new:but({civil:"",nameEn:"",photo:"",manager:"",iban:{state:"missing"},docs:BASE.docs.map(function(d){return {g:d.g,n:d.n,req:d.req,st:d.req?"missing":"optional"}})}),
    done:but({civil:"12345678",companyNo:"1043",iban:{state:"approved",last:"4471"},links:{linkedin:"linkedin.com/in/demo-user",portfolio:""},
      docs:BASE.docs.map(function(d){return {g:d.g,n:d.n,req:d.req,st:d.req?"approved":"optional",exp:d.exp}})}),
    rejected:but({iban:{state:"rejected",why:"رقم الحساب لا يطابق اسم صاحب الحساب."}}),
    nophoto:but({photo:""}),
    long:but({name:"سيف بن راشد بن حمد البلوشي",nameEn:"Saif Bin Rashid Bin Hamad Al Balushi",job:"مسؤول أول متابعة التركيبات والصيانات وخدمة العملاء",
      email:"saif.albalushi@example.com",manager:"حمد بن علي الكندي"})};
  var q=/[?&]p=(\w+)/.exec(location.search)||(window.SB_ROLE==="new"?["","new"]:null),E=q&&TEST[q[1]]||BASE; /* role «new» = the «new» file state */

  function n3(n,one,two,few,many){return n===1?one:n===2?two:n<=10?n+" "+few:n+" "+many} /* Arabic count agreement */
  function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  var I=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"};
  var IC={doc:I('<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/>'),up:I('<path d="M12 16V4M6 10l6-6 6 6M4 20h16"/>'),eye:I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    edit:I('<path d="M4 20h4L19 9l-4-4L4 16Z"/>'),cam:I('<path d="M4 8h3l2-3h6l2 3h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>'),lock:I('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    out:I('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),msg:I('<path d="M4 5h16v11H8l-4 4Z"/>'),bank:I('<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18M12 3l9 5H3Z"/>'),
    link:I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),ok:I('<path d="m5 12 5 5 9-10"/>'),
    clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),warn:I('<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>'),user:I('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.5 3.3-5.5 7-5.5s6.2 2 7 5.5"/>'),
    work:I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/>'),shield:I('<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6Z"/>')};
  /* document states: word, tone, whose turn, action */
  var ST={missing:["ناقص","bad","me","رفع المستند"],rejected:["مرفوض","bad","me","رفع نسخة بديلة"],expiring:["قارب على الانتهاء","warn","me","رفع نسخة محدّثة"],
    pending:["بانتظار المراجعة","wait","hr",""],approved:["معتمد","ok","done","عرض المستند"],exempt:["معفى","ok","done",""],optional:["اختياري","muted","done","إضافة مستند"]};
  /* the completion count of the portal: required documents + IBAN (the optional ones never block it) */
  function counts(e){return window.sbFileCount(e)} /* role-v2.js: one rule for «حسابي» and the home card */
  console.assert(counts(TEST.done).done===8&&counts(TEST.done).total===8&&counts(TEST.new).done===0);
  function todo(e){var t=e.docs.filter(function(d){return ST[d.st][2]==="me"&&(d.req||d.st==="rejected")}).map(function(d){return {n:d.n,a:ST[d.st][3],st:d.st}});
    if(e.iban.state==="missing")t.push({n:"رقم الحساب البنكي (IBAN)",a:"إضافة رقم الحساب",st:"missing"});if(e.iban.state==="rejected")t.push({n:"رقم الحساب البنكي (IBAN)",a:"تصحيح رقم الحساب",st:"rejected"});return t}
  function n2(n,one,two,few,many){return n===1?one:n===2?two:n<=10?n+" "+few:n+" "+many}
  console.assert(n2(2,"إجراء واحد","إجراءان","إجراءات","إجراءً")==="إجراءان"&&n2(4,"","","إجراءات","")==="4 إجراءات");

  function face(e,big){return e.photo?'<img class="v2p-ph" src="'+esc(e.photo)+'" alt="">':'<span class="v2p-ph v2p-ini" aria-hidden="true">'+esc(e.name.trim().charAt(0))+"</span>"}
  var EDIT=null,EERR=""; /* the field being edited in place (only the mobile number is the employee's own) */
  function kv(label,value,opt){opt=opt||{};
    if(opt.mine&&EDIT===opt.mine)return '<div class="v2p-kv v2p-kved"><label for="v2p-ed">'+label+'</label><div class="v2p-edrow"><span class="v2p-num" dir="ltr"><span class="v2p-cc">+968</span><input id="v2p-ed" dir="ltr" inputmode="numeric" maxlength="8" autocomplete="tel-national" value="'+esc(value||"")+'"'+(EERR?' aria-invalid="true" aria-describedby="v2p-ederr"':"")+'></span>'+
      '<button type="button" class="v2p-btn" data-act="esave">حفظ</button><button type="button" class="v2p-btn v2p-btn-ghost" data-act="ecancel">إلغاء</button></div>'+(EERR?'<p class="v2p-ederr" id="v2p-ederr" role="alert">'+EERR+"</p>":"")+"</div>";
    var v=value?'<b'+(opt.ltr?' dir="ltr"':"")+(opt.keep?' translate="no" dir="rtl"':"")+">"+esc(value)+"</b>":'<b class="v2p-none">'+(opt.mine?"لم يُضف بعد":"غير مسجّل")+"</b>";
    return '<div class="v2p-kv"><span>'+label+"</span>"+v+(opt.mine?'<button type="button" class="v2p-link" data-act="edit" data-f="'+opt.mine+'">'+(value?"تعديل":"إضافة")+"</button>":"")+"</div>"}
  function card(icon,title,sub,body,aside){return '<section class="v2p-card"><header><span class="v2p-ic">'+icon+'</span><div><h3>'+title+"</h3>"+(sub?"<p>"+sub+"</p>":"")+"</div>"+(aside||"")+"</header>"+body+"</section>"}
  var FIX='<button type="button" class="v2p-link" data-act="hr">'+IC.msg+"راسل الموارد البشرية</button>"; /* Live: «لتحديث بياناتك، تواصل مع الموارد البشرية» + «راسل الموارد البشرية» */
  function doc(d){var s=ST[d.st],extra=d.st==="rejected"?'<p class="v2p-why">'+IC.warn+esc(d.why||"")+"</p>":d.st==="pending"?'<p class="v2p-sub">أُرسل في '+esc(d.sent||"")+"</p>":d.exp&&/approved|expiring/.test(d.st)?'<p class="v2p-sub">ينتهي في '+esc(d.exp)+"</p>":"";
    var act=s[3]?'<button type="button" class="v2p-btn '+(s[2]==="me"?"":"v2p-btn-ghost")+'" data-act="'+(d.st==="approved"?"view":"upload")+'" data-n="'+esc(d.n)+'">'+(d.st==="approved"?IC.eye:IC.up)+s[3]+"</button>":"";
    return '<li class="v2p-doc"'+(s[2]==="me"&&(d.req||d.st==="rejected")?" data-me":"")+'><span class="v2p-fi v2p-'+s[1]+'">'+IC.doc+'</span><div class="v2p-dt"><b>'+esc(d.n)+(d.req?"":' <small class="v2p-opt">اختياري</small>')+'</b><span class="v2p-chip v2p-'+s[1]+'">'+s[0]+"</span>"+extra+"</div>"+act+"</li>"}
  /* 2026-12-05 (LIVE-GAP row 16): Live's eight items with «x من 8» and «أكمل الناقص» on top; the 11-29 grouping by whose turn stays */
  function files(e){var c=counts(e),pc=Math.round(c.done/c.total*100),left=todo(e).length;
    var ib=e.iban,ibs={missing:["ناقص","bad","إضافة رقم الحساب"],pending:["بانتظار المراجعة","wait",""],approved:["معتمد","ok","طلب تحديث"],rejected:["مرفوض","bad","تصحيح رقم الحساب"]}[ib.state];
    var top='<div class="v2p-fsum"><div class="sb-prog grid gap-1.5 [.v2p-fsum_&]:flex-1 [.v2p-fsum_&]:min-w-[200px]"><div class="sb-prog-h flex justify-between gap-2.5 text-[13px] text-[rgb(var(--sb-muted))]"><span>اكتمال الملف</span><b>'+c.done+" من "+c.total+'</b></div><div class="sb-bar h-2 rounded-full [background:var(--sb-line)] overflow-hidden"><i style="width:'+pc+'%"></i></div></div>'+
      (left?'<button type="button" class="v2p-btn" data-act="next">'+IC.up+"أكمل الناقص</button>":'<span class="v2p-chip v2p-ok">'+IC.ok+"ملفك مكتمل</span>")+"</div>";
    /* grouped by whose turn (Mohamed 11-29), Live's eight documents inside; done ones fold away */
    var g={me:[],hr:[],done:[]};e.docs.forEach(function(d){g[ST[d.st][2]].push(d)});
    function group(title,list,fold){if(!list.length)return "";var h="<h4>"+title+" <small>"+list.length+"</small></h4>",b="<ul>"+list.map(doc).join("")+"</ul>";
      return fold?'<details class="v2p-grp v2p-fold"><summary>'+h+'<span class="v2p-link">عرض</span></summary>'+b+"</details>":'<div class="v2p-grp">'+h+b+"</div>"}
    var groups=group("مطلوب منك",g.me)+group("قيد المراجعة",g.hr)+group("مكتمل",g.done,1);
    var bank='<div class="v2p-grp"><h4>البيانات البنكية</h4><div class="v2p-iban"'+(/missing|rejected/.test(ib.state)?" data-me":"")+'><div><span>رقم الحساب البنكي (IBAN) · حساب الراتب</span><b'+(ib.last?' dir="ltr">OM•• •••• •••• '+ib.last:' class="v2p-ibn">لم يُضف بعد')+'</b></div><span class="v2p-chip v2p-'+ibs[1]+'">'+ibs[0]+"</span>"+(ibs[2]?'<button type="button" class="v2p-btn'+(ib.state==="approved"?" v2p-btn-ghost":"")+'" data-act="iban">'+ibs[2]+"</button>":"")+"</div>"+(ib.why?'<p class="v2p-why">'+IC.warn+esc(ib.why)+"</p>":"")+"</div>";
    /* the personal links: optional, never counted (Live «الروابط الشخصية»); the same forms as «نبذة» */
    var links='<div class="v2p-grp"><h4>الروابط الشخصية</h4><ul>'+Object.keys(LI).map(function(k){var v=e.links[k];
      return '<li class="v2p-doc"><span class="v2p-fi v2p-'+(v?"ok":"muted")+'">'+LI[k][1]+'</span><div class="v2p-dt"><b>'+LI[k][0]+' <small class="v2p-opt">اختياري</small></b>'+(v?'<span class="v2p-sub" dir="ltr">'+esc(v)+"</span>":'<span class="v2p-chip v2p-muted">لم يُضف بعد</span>')+"</div>"+
        '<button type="button" class="v2p-btn v2p-btn-ghost" data-act="link" data-k="'+k+'">'+(v?IC.edit+"تعديل":IC.link+"إضافة")+"</button></li>"}).join("")+"</ul></div>";
    return '<div class="v2p-col" id="v2p-files">'+card(IC.doc,"ملفي الوظيفي","ارفع كل مستند في مكانه، PDF أو JPG أو PNG حتى 2 ميجابايت للملف.",top+groups+bank+links)+"</div>"}

  /* ---------- the page, one design (Mohamed 2026-11-29: «التصاميم مش عجبانى … يكون فيها كل احصائيات و ما يخص الموظف»;
     plan merged from Claude's and GPT's, tasks/profile-redesign-2026-11-29/CLAUDE_PLAN.md + PLAN_RESULT.md):
     identity in the hero · four quick figures · what is asked of you · this month's performance (the home card's five
     measures, full) · reading acknowledgements · the job file · notifications · my team (direct managers) · my data ·
     my permissions · account security · services to come. Sources per block are in DEV_DATA.md; the performance
     measures for attendance, news and training have no table yet (sample numbers, as on the home card). */
  var X={perf:{score:82,rank:4,month:"نوفمبر",checkin:"08:52",items:[["att","الالتزام بالحضور",96,null],["news","متابعة الأخبار",5,6],["ack","إقرارات القراءة",7,9],["trn","التدريب",2,3],["file","اكتمال الملف",null,null]]},
    acks:[{n:"لائحة الحضور والانصراف",v:"الإصدار 3",st:"late",due:"20 نوفمبر 2026"},{n:"سياسة السرية وحماية البيانات",v:"الإصدار 1",st:"wait",due:"5 ديسمبر 2026"},
      {n:"دليل الموظف",v:"الإصدار 3",st:"done",at:"14 نوفمبر 2026"},{n:"إجراءات تسليم الطلبيات",v:"الإصدار 4",st:"done",at:"13 نوفمبر 2026"},{n:"سياسة الإجازات",v:"الإصدار 4",st:"done",at:"13 نوفمبر 2026"}],
    ackTotal:9,ackDone:7,
    /* Mohamed 2026-11-29: «استبدلها بسجل النشاط بتاع الشخص» — what the employee did in the portal, newest first, by day.
       APEX: built from the portal's own logs (acks, file uploads, profile edits, badges); [icon, what, time] */
    act:[["اليوم",[["up","رفعت مستند «صورة شخصية رسمية»","10:42 ص"]]],
      ["أمس",[["news","قرأت خبر «تنظيم إجازة اليوم الوطني»","2:15 م"],["edit","حدّثت رقم الهاتف المحمول","11:30 ص"]]],
      ["26 نوفمبر",[["badge","حصلت على شارة «موظف الشهر»",""]]],
      ["24 نوفمبر",[["up","رفعت مستند «البطاقة المدنية»","1:10 م"],["lock","غيّرت كلمة المرور","9:40 ص"]]],
      ["14 نوفمبر",[["ok","أقررت بقراءة «دليل الموظف»","3:20 م"]]],
      ["13 نوفمبر",[["ok","أقررت بقراءة «إجراءات تسليم الطلبيات»","12:05 م"],["ok","أقررت بقراءة «سياسة الإجازات»","11:48 ص"]]]],
    /* QA 2026-12-05: the role follows the demo switch (role-v2.js); admin roles and their permission count live in the dashboard */
    perms:window.SB_ROLE==="lead"?{role:"قائد الفريق",on:["تقديم الطلبات","الاطلاع على المكتبة والتدريب","اعتماد طلبات الفريق","مراجعة نتائج تدريب الفريق"]}:{role:"موظف",on:["تقديم الطلبات","الاطلاع على المكتبة والتدريب"]},
    team:(window.SB_TEAM||[]).map(function(m){return {n:m.n,j:m.j}}), /* QA2 EXP-34: the same team as «طلباتي» and «مركز التدريب» (role-v2.js) */
    created:"1 أكتوبر 2026",since:"سنتان وثمانية أشهر",
    /* the last six months' scores (Mohamed 2026-11-29: «تقييم اخر شهور + الشارات الحاليه و السابقه»), oldest first.
       APEX: one row per employee and month in a monthly scores table (not in Dev yet) */
    hist:[["يونيو",68,9],["يوليو",71,7],["أغسطس",74,6],["سبتمبر",70,8],["أكتوبر",77,5],["نوفمبر",82,4]],
    /* badges: earned this month, and earlier ones with their month. APEX: an awards table (not in Dev yet) */
    /* Mohamed 2026-11-29 approved six badge types only (log/DECISIONS.md). [type, name, when · why]. APEX: badge types + earned badges tables (not in Dev yet) */
    badges:{now:[["eom","موظف الشهر","نوفمبر 2026 · المرة الثانية هذا العام"],["att","ملتزم بالحضور","نوفمبر 2026 · حضور 96%"]],
      before:[["yrs","سنتان في السندباد","مارس 2026"],["att","ملتزم بالحضور","أكتوبر 2026"],["att","ملتزم بالحضور","سبتمبر 2026"],["eom","موظف الشهر","يونيو 2026"],["att","ملتزم بالحضور","مايو 2026"],["yrs","سنة في السندباد","مارس 2025"]]}};
  if(q&&q[1]==="new"){X.perf.score=null;X.hist=[];X.badges={now:[],before:[]};X.acks=X.acks.map(function(a){return {n:a.n,v:a.v,st:"wait",due:a.due}});X.ackDone=0;X.team=[];
    X.act=[["اليوم",[["ok","فعّلت حسابك وسجّلت دخولك لأول مرة","8:40 ص"]]]];X.created="1 ديسمبر 2026";X.since="أقل من شهر"}
  /* an acknowledgement made in «المكتبة» (mockup: this browser's «sb-v2-acked», name#version) shows here too */
  (function(){var k={};try{k=JSON.parse(localStorage.getItem(window.SB_ACK_KEY||"sb-v2-acked")||"{}")}catch(e){}
    X.acks.forEach(function(a){var at=k[a.n+"#"+String(a.v).replace(/\D/g,"")];if(at&&a.st!=="done"){a.st="done";a.at=at.split("-").reverse().map(Number).join(" ").replace(/ (\d+) /,function(m,mo){return " "+["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][mo-1]+" "});X.ackDone++}})})();
  if(q&&q[1]==="done"){X.acks=X.acks.map(function(a){return {n:a.n,v:a.v,st:"done",at:a.at||"20 نوفمبر 2026"}});X.ackDone=X.ackTotal}
  var GR=[[90,"ممتاز"],[75,"جيد جدًا"],[60,"جيد"]];
  function grade(s){for(var i=0;i<GR.length;i++)if(s>=GR[i][0])return GR[i][1];return "يحتاج إلى تحسين"}
  /* the same words and figures as the home card «أداؤك في …» (Mohamed 2026-11-29: «اعكس دا بشكل منطقى جوا شاشة الحساب») */
  function points(n){return n===1?"نقطة واحدة":n===2?"نقطتان":n<=10?n+" نقاط":n+" نقطة"}
  function nextG(s){for(var i=GR.length-1;i>=0;i--)if(s<GR[i][0])return "باقٍ "+points(GR[i][0]-s)+" للوصول إلى «"+GR[i][1]+"»";return "أنت في أعلى تقدير"}
  function t12(t){var p=t.split(":"),h=+p[0];return ((h+11)%12+1)+":"+p[1]+(h<12?" ص":" م")}
  console.assert(nextG(82)==="باقٍ 8 نقاط للوصول إلى «ممتاز»"&&t12("08:52")==="8:52 ص");
  var PLACE=["الأول","الثاني","الثالث"];function place(n){return n<=3?PLACE[n-1]:"رقم "+n}
  console.assert(grade(82)==="جيد جدًا"&&place(4)==="رقم 4"&&place(2)==="الثاني");

  /* the hero is the same band as every other page (Mohamed 2026-11-29: the cover-only band «مش شبه باقى الصفحات»);
     only its line under the title says what this page holds */
  function hero(e){var p=document.querySelector("#R18999515373606954915 h1+p");if(p)p.textContent="ملفك الوظيفي، أداؤك وشاراتك، وما يلزمك من إجراءات."}

  function trend(){var h=X.hist,n=h.length;if(n<2)return "ترتيبك "+place(X.perf.rank);var d=h[n-1][1]-h[n-2][1];
    return (d>0?"↑ "+d:d<0?"↓ "+(-d):"دون تغيير")+" عن "+h[n-2][0]}
  if(!q)console.assert(trend()==="↑ 5 عن أكتوبر");

  var PI={att:IC.clock,news:I('<path d="M4 6h13v12H6a2 2 0 0 1-2-2Z"/><path d="M17 9h3v7a2 2 0 0 1-2 2M8 10h5M8 14h5"/>'),ack:IC.doc,trn:I('<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>'),file:IC.user};
  /* the five measures lead the card (Mohamed 2026-11-29: «ضيفها بشكل ادق و تظهر بشكل يديها اهميه اكتر من اى حاجه جوا السكشن»):
     exact figure, percentage, bar and what is left; the overall score and the six months come after */
  function perf(e){var p=X.perf,c=counts(e);if(p.score==null)return card(PI.trn,"أداؤك هذا الشهر","","<p class=\"v2p-sub\">يظهر تقييمك بعد أول أسبوع عمل.</p>");
    /* a ring per measure (circumference 2πr, r=26): aqua for all, red only under 60% so the one that needs work stands out */
    var tiles=p.items.map(function(m){var d=m[0]==="file"?c.done:m[0]==="ack"?X.ackDone:m[2],t=m[0]==="file"?c.total:m[0]==="ack"?X.ackTotal:m[3],pc=t?Math.round(d/t*100):d,
        C=163.4,low=pc<60,note=t?d+" من "+t+(d<t?" · المتبقي "+(t-d):" · مكتمل"):(pc>=95?"ضمن الهدف":"دون الهدف");
      return '<li class="v2p-mt'+(low?" v2p-low":"")+'"><span class="v2p-rg"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="v2p-rgb"/><circle cx="32" cy="32" r="26" class="v2p-rgv" stroke-dasharray="'+(C*pc/100).toFixed(1)+" "+C+'"/></svg><b>'+pc+"<small>%</small></b></span>"+
        '<span class="v2p-mtn">'+m[1]+'</span><span class="v2p-mtf">'+note+"</span></li>"}).join("");
    return '<section class="v2p-card" id="v2p-perf"><header><span class="v2p-ic">'+PI.trn+"</span><div><h3>أداؤك في "+p.month+'</h3><p>خمسة مقاييس يُحتسب منها تقييمك الشهري.</p></div>'+(p.checkin?'<span class="v2p-in">'+IC.clock+(p.checkin==="off"?"اليوم عطلة":"بدأت دوامك اليوم "+t12(p.checkin))+"</span>":"")+'</header><ul class="v2p-mts">'+tiles+"</ul>"+
      '<div class="v2p-score"><b>'+p.score+"</b><span><strong>"+grade(p.score)+"</strong>"+p.score+" من 100 · "+nextG(p.score)+" · ترتيبك على مستوى الشركة: "+place(p.rank)+"</span></div>"+hist()+"</section>"}
  /* the last months as a line on the grade bands (60 جيد · 75 جيد جدًا · 90 ممتاز): scores move between 60 and 90, so bars
     from zero all looked the same height; a line may start above zero, and the bands say what each level means.
     One series (no legend; the heading names it); value labels on the latest and the best month, every month on hover;
     time runs right to left (RTL). A hidden table carries the same numbers for screen readers. */
  function hist(){var h=X.hist,n=h.length;if(n<2)return "";var sm=innerWidth<600,W=sm?360:600,H=150,L=sm?16:24,R=sm?58:78,T=22,B=30,lo=55,hi=95; /* a phone draws a narrower canvas so the text stays legible */ /* the grade names sit in the right margin, where the oldest month starts (RTL) */
    function x(i){return W-R-(W-R-L)*i/(n-1)}function y(v){return T+(H-T-B)*(hi-v)/(hi-lo)}
    var best=Math.max.apply(null,h.map(function(v){return v[1]})),pts=h.map(function(v,i){return x(i).toFixed(1)+","+y(v[1]).toFixed(1)}).join(" ");
    var bands=GR.map(function(g){return '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(g[0])+'" y2="'+y(g[0])+'" class="v2p-gl"/><text x="'+(W-4)+'" y="'+(y(g[0])+4)+'" class="v2p-gt" direction="rtl" text-anchor="start">'+g[1]+"</text>"}).join("");
    var dots=h.map(function(v,i){var last=i===n-1,lab=last||v[1]===best;return '<g class="v2p-pt'+(last?" v2p-now":"")+'" tabindex="0"><title>'+v[0]+": "+v[1]+" من 100 · "+grade(v[1])+" · ترتيبك "+place(v[2])+"</title>"+
      '<circle cx="'+x(i)+'" cy="'+y(v[1])+'" r="14" class="v2p-hit"/><circle cx="'+x(i)+'" cy="'+y(v[1])+'" r="'+(last?6:4.5)+'" class="v2p-dotc"/>'+(lab?'<text x="'+x(i)+'" y="'+(y(v[1])-12)+'" class="v2p-pv">'+v[1]+"</text>":"")+
      '<text x="'+x(i)+'" y="'+(H-8)+'" class="v2p-mx">'+v[0]+"</text></g>"}).join("");
    return '<div class="v2p-hist"><h4>آخر '+n+' أشهر</h4><svg viewBox="0 0 '+W+" "+H+'" class="v2p-line" role="img" aria-label="التقييم الشهري: '+h.map(function(v){return v[0]+" "+v[1]}).join("، ")+'">'+bands+'<polyline points="'+pts+'" class="v2p-pl"/>'+dots+"</svg>"+
      '<table class="v2p-sr"><caption>التقييم الشهري</caption><tr><th>الشهر</th><th>التقييم</th><th>الترتيب</th></tr>'+h.map(function(v){return "<tr><td>"+v[0]+"</td><td>"+v[1]+"</td><td>"+place(v[2])+"</td></tr>"}).join("")+"</table></div>"}

  /* «قراءة وإقرار» opens the document in «المكتبة» (its viewer and code), the same ids as library-v2.js (2026-11-30) */
  var LIBID={"لائحة الحضور والانصراف":1,"سياسة السرية وحماية البيانات":2,"دليل الموظف":3,"إجراءات تسليم الطلبيات":4,"سياسة الإجازات":5};
  function acks(){var A={late:["متأخر","bad"],wait:["بانتظار إقرارك","warn"],done:["أقررت","ok"]};
    function row(a){var s=A[a.st];return '<li><span class="v2p-fi v2p-'+s[1]+'">'+IC.doc+'</span><div class="v2p-dt"><b>'+esc(a.n)+'</b><span class="v2p-sub">'+esc(a.v)+" · "+(a.st==="done"?"أقررت في "+esc(a.at):"آخر موعد "+esc(a.due))+"</span></div>"+
      (a.st==="done"?'<span class="v2p-chip v2p-ok">أقررت</span>':'<a class="v2p-btn" href="library.html?doc='+(LIBID[a.n]||"")+'">'+IC.ok+"قراءة وإقرار</a>")+"</li>"}
    var open=X.acks.filter(function(a){return a.st!=="done"}),done=X.acks.filter(function(a){return a.st==="done"});
    return '<section class="v2p-card" id="v2p-acks"><header><span class="v2p-ic">'+IC.doc+'</span><div><h3>إقرارات القراءة</h3><p>مستندات تطلب الإدارة الإقرار بها.</p></div><span class="v2p-big">'+X.ackDone+"<small> من "+X.ackTotal+"</small></span></header>"+
      (open.length?'<ul class="v2p-acks">'+open.map(row).join("")+"</ul>":'<p class="v2p-sub">أقررت بجميع المستندات المطلوبة.</p>')+
      (done.length?'<details class="v2p-fold"><summary><h4>تم الإقرار <small>'+done.length+'</small></h4><span class="v2p-link">عرض</span></summary><ul class="v2p-acks">'+done.map(row).join("")+"</ul></details>":"")+"</section>"}

  var BI={eom:I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'),att:IC.clock,read:I('<path d="M4 6h13v12H6a2 2 0 0 1-2-2Z"/><path d="M17 9h3v7a2 2 0 0 1-2 2M8 10h5M8 14h5"/>'),
    trn:I('<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>'),file:IC.user,star:I('<circle cx="12" cy="9" r="5"/><path d="m9 13.5-2 7 5-2.5 5 2.5-2-7"/>')};
  function activity(){var AI={up:I('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 20h14"/>'),news:PI.news,edit:I('<path d="M4 20h4L19 9l-4-4L4 16Z"/>'),badge:BI.eom,lock:IC.lock,ok:IC.ok},SHOW=3;
    function day(d){return '<li class="v2p-ad"><h4>'+d[0]+'</h4><ul>'+d[1].map(function(a){return '<li><span class="v2p-mi">'+AI[a[0]]+"</span><span>"+esc(a[1])+"</span><small>"+a[2]+"</small></li>"}).join("")+"</ul></li>"}
    return '<section class="v2p-card" id="v2p-act"><header><span class="v2p-ic">'+IC.clock+'</span><div><h3>سجل النشاط</h3><p>ما قمت به في البوابة، الأحدث أولًا.</p></div></header><ul class="v2p-al">'+X.act.slice(0,SHOW).map(day).join("")+"</ul>"+
      (X.act.length>SHOW?'<details class="v2p-fold"><summary><h4>نشاط أقدم</h4><span class="v2p-link">عرض</span></summary><ul class="v2p-al">'+X.act.slice(SHOW).map(day).join("")+"</ul></details>":"")+"</section>"}

  /* the side column shows people, not a report (file/ack progress stays in the managers' dashboard) */
  function team(e){if(!window.SB_ADMIN_IN_PORTAL||window.SB_ROLE!=="lead")return ""; /* only the direct manager sees his team (role-v2.js) */
    var t=X.team.filter(function(m){return m.n!==e.name&&m.n!==e.manager}); /* his people: not himself, not his own manager */
    if(!t.length)return "";
    return '<section class="v2p-card v2p-tm"><h3>فريقي <span class="v2p-sub">'+t.length+'</span></h3><ul>'+t.map(function(m){return '<li><span class="v2p-av">'+esc(m.n.charAt(0))+"</span><b>"+esc(m.n)+'</b><small>'+esc(m.j)+"</small></li>"}).join("")+"</ul></section>"}

  function security(e){var p=X.perms;return card(IC.lock,"الحساب والأمان","",'<div class="v2p-rows">'+'<div class="v2p-kv"><span>حالة الحساب</span><b><span class="v2p-chip v2p-ok">نشط</span></b></div>'+kv("آخر تسجيل دخول",e.lastLogin)+kv("تاريخ الانضمام",X.created)+
      '<details class="v2p-kv v2p-permd"><summary><span>الدور والصلاحيات</span><b>'+esc(p.role)+'</b><i class="v2p-link">عرض</i></summary><ul class="v2p-perm">'+p.on.map(function(x){return "<li>"+IC.ok+esc(x)+"</li>"}).join("")+"</ul></details>"+
      '</div><div class="v2p-acts"><button type="button" class="v2p-btn" data-act="pass">'+IC.lock+'تغيير كلمة المرور</button><a class="v2p-btn v2p-btn-ghost" href="login.html">'+IC.out+"تسجيل الخروج</a></div>")}

  /* Mohamed 2026-11-29 «كمّل على تبويب بياناتي والحساب»: personal and contact details only (the work details are in «نبذة»
     beside it), the mobile number edited in place, permissions folded into the account card, «خدمات قادمة» removed */
  function mydata(e){return card(IC.user,"البيانات الشخصية","لتحديث بياناتك تواصل مع الموارد البشرية. رقم الهاتف المحمول وحده تعدّله بنفسك.",'<div class="v2p-grid">'+kv("الاسم بالعربية",e.name,{keep:1})+kv("الاسم بالإنجليزية",e.nameEn,{ltr:1})+kv("الرقم الشخصي",e.civil,{ltr:1})+kv("رقم الشركة (اختياري)",e.companyNo,{ltr:1})+kv("رقم الهاتف المحمول",e.phone,{ltr:1,mine:"phone"})+kv("البريد الإلكتروني",e.email,{ltr:1})+"</div>",FIX)}

  var CUR="over";
  function G(e){var openAcks=X.acks.filter(function(a){return a.st!=="done"}).length;
    return [["over","نظرة عامة",0,perf(e)],
      ["file","ملفي الوظيفي",todo(e).length,files(e)],
      ["inbox","الإقرارات والنشاط",openAcks,acks()+activity()],
      ["me","بياناتي والحساب",0,'<div id="v2p-mine">'+mydata(e)+"</div>"+security(e)]]}
  /* «الدنيا زحمه» (2026-11-29): the header keeps the person, one action row and this month's badges only */
  /* Mohamed 2026-11-29: «خليها ابسط + عرض المزيد تفتح بوب اب»: small icons with the name only; the full list in a dialog */
  /* badges reuse the portal's own honour seal (the «موظف نوفمبر» seal on the home page, .v2k-seal): lime stamp with an
     inner ring for this month's badges, the same seal faded for earlier ones (Mohamed 2026-11-29: «بعيد عن الهويه» / «سيئه») */
  /* the badge cabinet: every approved type, earned ones with their count and last date, the rest locked with how to earn them */
  var BT=[["eom","موظف الشهر","يختاره فريق الإدارة كل شهر."],["s1","الأول في المبيعات","المركز الأول في مبيعات الشهر."],["s2","الثاني في المبيعات","المركز الثاني في مبيعات الشهر."],
    ["s3","الثالث في المبيعات","المركز الثالث في مبيعات الشهر."],["att","ملتزم بالحضور","نسبة حضور 96% أو أكثر خلال الشهر."],["yrs","سنوات في السندباد","تُمنح مع إتمام كل سنة خدمة."]];
  var RANK={s1:"1",s2:"2",s3:"3"};
  BI.yrs=I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>');
  /* badge = a soft hexagon gem (references: tasks/profile-redesign-2026-11-29/refs, Behance «Achievement Badge System»
     and a ranked laurel set; Mohamed 2026-11-29: «نضيفه و ناعمه و قويه»): a rim a shade darker, the face in the badge
     gradient, a soft light on the upper half, a white emblem; sales ranks get a laurel round the number */
  function hx(R){var p=[];for(var i=0;i<6;i++){var a=Math.PI/3*i-Math.PI/2;p.push((50+R*Math.cos(a)).toFixed(2)+","+(50+R*Math.sin(a)).toFixed(2))}return p.join(" ")}
  var HXO=hx(41),HXI=hx(33),SID=0,
    /* laurel: leaves on a circle (r 18) up both sides of the number, each turned along the curve */
    LAUREL=(function(){var g="";for(var i=0;i<5;i++){var t=118+i*22,a=t*Math.PI/180,x=50+18*Math.cos(a),y=50+18*Math.sin(a);
      g+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="1.9" ry="4" transform="rotate('+t+" "+x.toFixed(1)+" "+y.toFixed(1)+')"/>'+
         '<ellipse cx="'+(100-x).toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="1.9" ry="4" transform="rotate('+(-t)+" "+(100-x).toFixed(1)+" "+y.toFixed(1)+')"/>'}
      return '<g class="v2p-laurel">'+g+"</g>"})();
  function seal(k){var id="v2pg"+(++SID);return '<svg class="v2p-seal" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient>'+
    '<clipPath id="'+id+'c"><polygon points="'+HXI+'"/></clipPath></defs>'+
    '<polygon points="'+HXO+'" class="v2p-hxrim" stroke-width="10" stroke-linejoin="round"/>'+
    '<polygon points="'+HXI+'" fill="url(#'+id+')" stroke="url(#'+id+')" stroke-width="6" stroke-linejoin="round"/>'+
    '<rect x="0" y="0" width="100" height="47" fill="#fff" opacity=".16" clip-path="url(#'+id+'c)"/>'+(RANK[k]?LAUREL:"")+"</svg>"}
  function emb(b,now){var k=b[0];return '<span class="v2p-emb v2p-c-'+k+(now?" v2p-emb-now":"")+'">'+seal(k)+(RANK[k]?'<i class="v2p-embn">'+RANK[k]+"</i>":BI[k]||BI.star)+"</span>"}
  /* one calm control instead of icons + a separate link (Mohamed 2026-11-29: «مش لذيذ و زر عرض جميع الشارات مش لذيذ»):
     this month's medals overlap, the count and the names beside them; the whole thing opens the dialog */
  function highlights(){var B=X.badges,n=B.now.length+B.before.length;
    if(!n)return '<p class="v2p-hl-empty" id="v2p-hl">'+BI.star+"ستظهر هنا الشارات التي تحصل عليها.</p>";
    var cur=(B.now.length?B.now:B.before).slice(0,3),more=n-cur.length;
    return '<button type="button" class="v2p-bk" id="v2p-hl" data-act="badges" aria-label="عرض جميع الشارات"><span class="v2p-bkm">'+cur.map(function(b){return emb(b,1)}).join("")+
      (more>0?'<span class="v2p-bkc v2p-bkn"><bdi dir="ltr">+'+more+"</bdi></span>":"")+'</span><span class="v2p-bkt"><b>'+n3(n,"شارة واحدة","شارتان","شارات","شارة")+"</b></span>"+'<span class="v2p-bka" aria-hidden="true">‹</span></button>'}
  /* «رفع المستند» (Mohamed 2026-12-02: «فين التصميم اللى برفع منه و اعدل»): a dialog from the components reference
     (.sb-dlg, .sb-file, .sb-filed): the rejection reason first, then choose or drop a file, see it, change it, send it.
     Live's rule: PDF, JPG or PNG up to 2 MB. Nothing is uploaded in the mockup. */
  function upDlg(d){var old=document.getElementById("v2p-udlg");if(old)old.remove();
    var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
        AL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16h.01"/></svg>';
    var g=document.createElement("dialog");g.id="v2p-udlg";g.className="sb-dlg w-[min(560px,calc(100vw_-_32px))] max-h-[calc(100vh_-_48px)] m-auto px-[26px] py-6 overflow-auto rounded-[var(--sb-r-2xl)] border-t border-solid border-[var(--sb-line)] border-r border-b border-l [background:rgb(var(--sb-surface))] text-[rgb(var(--sb-ink))] [box-shadow:var(--sb-pop)] [&::backdrop]:bg-[rgba(3,18,21,.58)] max-[600px]:w-full max-[600px]:max-w-full max-[600px]:mb-0 max-[600px]:mt-auto max-[600px]:mx-0 max-[600px]:max-h-[92vh] max-[600px]:px-[18px] max-[600px]:py-[22px] max-[600px]:rounded-[24px_24px_0_0] max-[600px]:[&_>_footer]:flex-wrap";g.setAttribute("aria-labelledby","v2p-udlg-h");
    g.innerHTML='<header><h2 id="v2p-udlg-h">'+((ST[d.st]||[])[3]||"رفع المستند")+'</h2><button type="button" class="sb-icon inline-grid place-items-center w-9 h-9 p-0 rounded-full border-0 border-none [background:none] text-inherit cursor-pointer [transition:background_.18s] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] [.sb-slide_&]:w-10 [.sb-slide_&]:h-10 [.sb-slide_&]:border-t [.sb-slide_&]:border-solid [.sb-slide_&]:border-[var(--sb-line2)] [.sb-slide_&]:border-r [.sb-slide_&]:border-b [.sb-slide_&]:border-l [.sb-pass_&]:absolute [.sb-pass_&]:end-1 [.sb-pass_&]:top-[50%] [.sb-pass_&]:[transform:translateY(-50%)] [.sb-share_&&]:w-[38px] [.sb-share_&&]:h-[38px] [.sb-share_&&]:border-t [.sb-share_&&]:border-solid [.sb-share_&&]:border-[var(--sb-line2)] [.sb-share_&&]:border-r [.sb-share_&&]:border-b [.sb-share_&&]:border-l" data-x aria-label="إغلاق">'+X+"</button></header>"+
      '<p style="margin:-8px 0 14px;font-size:14px;color:rgb(var(--sb-muted))">'+esc(d.n)+"</p>"+
      (d.why?'<p class="sb-note sb-note-bad flex items-start gap-2.5 px-3.5 py-2.5 rounded-[var(--sb-r-m)] text-[13.5px] leading-[1.7] [background:var(--sb-bad-bg)]" style="margin:0 0 14px">'+AL+"<span>سبب الرفض: "+esc(d.why)+"</span></p>":"")+
      '<div id="v2p-uslot"></div><p class="sb-err m-0 text-[13px] font-medium text-[#E06C5A] empty:hidden" id="v2p-uerr" role="alert" style="margin-top:8px"></p>'+
      '<footer style="margin-top:16px"><button type="button" class="sb-btn sb-btn-l relative inline-flex items-center justify-center gap-2 rounded-[var(--sb-r-pill)] border-t border-solid border-transparent border-r border-b border-l [font-family:inherit] [font-style:inherit] font-medium leading-none whitespace-nowrap cursor-pointer no-underline [transition:background_.18s,border-color_.18s,color_.18s] text-white [background:var(--sb-sea-btn)] hover:[background:var(--sb-sea-btn-h)] [&&.is-hover]:[background:var(--sb-sea-btn-h)] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none [&&[aria-disabled=true]]:opacity-45 [&&[aria-disabled=true]]:cursor-not-allowed [&&[aria-disabled=true]]:pointer-events-none [&[aria-busy=true]]:!text-transparent [&&&[aria-busy=true]]:pointer-events-none [&[aria-busy=true]]:after:absolute [&[aria-busy=true]]:after:top-0 [&[aria-busy=true]]:after:right-0 [&[aria-busy=true]]:after:bottom-0 [&[aria-busy=true]]:after:left-0 after:[&&[aria-busy=true]]:mt-auto [&[aria-busy=true]]:after:mr-auto [&[aria-busy=true]]:after:mb-auto [&[aria-busy=true]]:after:ml-auto [&[aria-busy=true]]:after:w-[18px] [&[aria-busy=true]]:after:h-[18px] [&[aria-busy=true]]:after:rounded-full [&[aria-busy=true]]:after:border-[2px] [&[aria-busy=true]]:after:border-solid [&[aria-busy=true]]:after:border-t-white [&[aria-busy=true]]:after:border-r-white [&[aria-busy=true]]:after:border-b-transparent [&[aria-busy=true]]:after:border-l-transparent min-h-[var(--sb-h-l)] px-6 py-0 text-[15px] [.sb-dlg_>_footer_&:first-child]:flex-1 [.sb-empty_&]:mt-2.5 motion-reduce:[&[aria-busy=true]]:after:[animation-duration:3s] max-[640px]:[.sb-attn_&]:[grid-column:1/-1] max-[600px]:[.sb-person_>_&&]:[grid-column:2] max-[600px]:[.sb-person_>_&]:[justify-self:start] [.sb-app-l_&&&]:[grid-column:2] [.sb-app-l_&&]:[justify-self:start] [.sb-app-l_&&]:mt-2" data-send disabled>إرسال للمراجعة</button><button type="button" class="sb-btn sb-ghost sb-btn-l relative inline-flex items-center justify-center gap-2 rounded-[var(--sb-r-pill)] border-t border-solid border-r border-b border-l [font-family:inherit] [font-style:inherit] font-medium leading-none whitespace-nowrap cursor-pointer no-underline [transition:background_.18s,border-color_.18s,color_.18s] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none [&&[aria-disabled=true]]:opacity-45 [&&[aria-disabled=true]]:cursor-not-allowed [&&[aria-disabled=true]]:pointer-events-none [&[aria-busy=true]]:!text-transparent [&&&[aria-busy=true]]:pointer-events-none [&[aria-busy=true]]:after:absolute [&[aria-busy=true]]:after:top-0 [&[aria-busy=true]]:after:right-0 [&[aria-busy=true]]:after:bottom-0 [&[aria-busy=true]]:after:left-0 after:[&&[aria-busy=true]]:mt-auto [&[aria-busy=true]]:after:mr-auto [&[aria-busy=true]]:after:mb-auto [&[aria-busy=true]]:after:ml-auto [&[aria-busy=true]]:after:w-[18px] [&[aria-busy=true]]:after:h-[18px] [&[aria-busy=true]]:after:rounded-full [&[aria-busy=true]]:after:border-[2px] [&[aria-busy=true]]:after:border-solid [&[aria-busy=true]]:after:border-t-[var(--sb-sea)] [&[aria-busy=true]]:after:border-r-[var(--sb-sea)] [&[aria-busy=true]]:after:border-b-transparent [&[aria-busy=true]]:after:border-l-transparent text-[rgb(var(--sb-ink))] [background:none] border-[var(--sb-line2)] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] min-h-[var(--sb-h-l)] px-6 py-0 text-[15px] [.sb-dlg_>_footer_&:first-child]:flex-1 [.sb-empty_&]:mt-2.5 motion-reduce:[&[aria-busy=true]]:after:[animation-duration:3s] max-[640px]:[.sb-attn_&]:[grid-column:1/-1] max-[600px]:[.sb-person_>_&&]:[grid-column:2] max-[600px]:[.sb-person_>_&]:[justify-self:start] [.sb-app-l_&&&]:[grid-column:2] [.sb-app-l_&&]:[justify-self:start] [.sb-app-l_&&]:mt-2" data-x>إلغاء</button></footer>';
    document.body.appendChild(g);var file=null,slot=g.querySelector("#v2p-uslot"),err=g.querySelector("#v2p-uerr"),send=g.querySelector("[data-send]");
    function kb(n){return n<1048576?Math.max(1,Math.round(n/1024))+" كيلوبايت":(n/1048576).toFixed(1)+" ميجابايت"}
    function draw(){if(!file){slot.innerHTML='<label class="sb-file relative grid [justify-items:center] gap-1.5 px-4 py-[22px] rounded-[var(--sb-r-l)] border-[1.5px] border-dashed border-[var(--sb-line2)] text-center cursor-pointer [transition:border-color_.18s,background_.18s] hover:border-[var(--sb-sea)] hover:[background:var(--sb-soft)] [&&.is-hover]:border-[var(--sb-sea)] [&&.is-hover]:[background:var(--sb-soft)]">'+IC.up+'<b>اختر ملفًا أو اسحبه هنا</b><small>PDF أو صورة JPG/PNG، حتى 2 ميجابايت</small><input type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" aria-label="اختر ملفًا"></label>';
        slot.querySelector("input").addEventListener("change",function(e){pick(e.target.files[0])})}
      else{var t=/\.pdf$/i.test(file.name)?"PDF":"صورة";
        slot.innerHTML='<div class="sb-filed grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 rounded-[var(--sb-r-m)] border-t border-solid border-[var(--sb-line)] border-r border-b border-l"><span class="sb-fi grid [place-items:end_center] flex-none w-10 h-12 pb-1.5 rounded-[10px] text-[10px] font-medium [letter-spacing:0] text-[var(--sb-link)] [background:var(--sb-soft)] relative before:absolute before:top-0 before:start-0 before:w-3 before:h-3 before:[border-end-end-radius:6px] before:[background:rgb(var(--sb-surface))] before:opacity-60 sb-fi-'+(t==="PDF"?"pdf":"doc")+'">'+(t==="PDF"?"PDF":"IMG")+'</span><span><b><bdi dir="ltr">'+esc(file.name)+"</bdi></b><small>"+t+" · "+kb(file.size)+'</small></span><button type="button" class="sb-btn sb-ghost sb-btn-s relative inline-flex items-center justify-center gap-2 rounded-[var(--sb-r-pill)] border-t border-solid border-r border-b border-l [font-family:inherit] [font-style:inherit] font-medium leading-none whitespace-nowrap cursor-pointer no-underline [transition:background_.18s,border-color_.18s,color_.18s] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none [&&[aria-disabled=true]]:opacity-45 [&&[aria-disabled=true]]:cursor-not-allowed [&&[aria-disabled=true]]:pointer-events-none [&[aria-busy=true]]:!text-transparent [&&&[aria-busy=true]]:pointer-events-none [&[aria-busy=true]]:after:absolute [&[aria-busy=true]]:after:top-0 [&[aria-busy=true]]:after:right-0 [&[aria-busy=true]]:after:bottom-0 [&[aria-busy=true]]:after:left-0 after:[&&[aria-busy=true]]:mt-auto [&[aria-busy=true]]:after:mr-auto [&[aria-busy=true]]:after:mb-auto [&[aria-busy=true]]:after:ml-auto [&[aria-busy=true]]:after:w-[18px] [&[aria-busy=true]]:after:h-[18px] [&[aria-busy=true]]:after:rounded-full [&[aria-busy=true]]:after:border-[2px] [&[aria-busy=true]]:after:border-solid [&[aria-busy=true]]:after:border-t-[var(--sb-sea)] [&[aria-busy=true]]:after:border-r-[var(--sb-sea)] [&[aria-busy=true]]:after:border-b-transparent [&[aria-busy=true]]:after:border-l-transparent text-[rgb(var(--sb-ink))] [background:none] border-[var(--sb-line2)] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] min-h-[var(--sb-h-s)] px-3.5 py-0 text-[13px] [.sb-dlg_>_footer_&:first-child]:flex-1 [.sb-empty_&]:mt-2.5 motion-reduce:[&[aria-busy=true]]:after:[animation-duration:3s] max-[640px]:[.sb-attn_&]:[grid-column:1/-1] max-[600px]:[.sb-person_>_&&]:[grid-column:2] max-[600px]:[.sb-person_>_&]:[justify-self:start] [.sb-app-l_&&&]:[grid-column:2] [.sb-app-l_&&]:[justify-self:start] [.sb-app-l_&&]:mt-2 max-[640px]:min-h-[44px]" data-change>تغيير</button></div>'}
      send.disabled=!file}
    function pick(f){if(!f)return;err.textContent="";
      if(!/\.(pdf|jpe?g|png)$/i.test(f.name)){err.textContent="نوع الملف غير مقبول. ارفع PDF أو صورة JPG/PNG.";return}
      if(f.size>2*1048576){err.textContent="حجم الملف "+kb(f.size)+"، والحد الأعلى 2 ميجابايت.";return}
      file=f;draw();send.focus()}
    g.addEventListener("dragover",function(e){e.preventDefault();var l=g.querySelector(".sb-file");if(l)l.classList.add("is-hover")});
    g.addEventListener("dragleave",function(){var l=g.querySelector(".sb-file");if(l)l.classList.remove("is-hover")});
    g.addEventListener("drop",function(e){e.preventDefault();pick(e.dataTransfer.files[0])});
    g.addEventListener("click",function(e){if(e.target===g||e.target.closest("[data-x]"))return g.close();
      if(e.target.closest("[data-change]")){file=null;draw();var i=slot.querySelector("input");if(i)i.click();return}
      if(e.target.closest("[data-send]")){var was={st:d.st,why:d.why,sent:d.sent};d.st="pending";d.sent="اليوم";delete d.why;g.close();render();
        toast("تم رفع «"+d.n+"»، وهو الآن بانتظار المراجعة.",function(){d.st=was.st;d.why=was.why;d.sent=was.sent;render()})}});
    g.addEventListener("close",function(){g.remove()});draw();g.showModal()}
  /* every button does what it says (Mohamed 2026-12-02: «اى حاجه مش شغاله كدا شغلها»): the photo, the links, a message
     to HR and the password each open a dialog from the components reference (.sb-dlg, .sb-field, .sb-input, .sb-err).
     dlg(): title, sub-line, body, main button; ok(g) returns an error text to keep it open. Nothing is saved anywhere. */
  var XI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  function dlg(title,sub,body,okText,ok){var g=document.createElement("dialog");g.className="sb-dlg w-[min(560px,calc(100vw_-_32px))] max-h-[calc(100vh_-_48px)] m-auto px-[26px] py-6 overflow-auto rounded-[var(--sb-r-2xl)] border-t border-solid border-[var(--sb-line)] border-r border-b border-l [background:rgb(var(--sb-surface))] text-[rgb(var(--sb-ink))] [box-shadow:var(--sb-pop)] [&::backdrop]:bg-[rgba(3,18,21,.58)] max-[600px]:w-full max-[600px]:max-w-full max-[600px]:mb-0 max-[600px]:mt-auto max-[600px]:mx-0 max-[600px]:max-h-[92vh] max-[600px]:px-[18px] max-[600px]:py-[22px] max-[600px]:rounded-[24px_24px_0_0] max-[600px]:[&_>_footer]:flex-wrap";g.setAttribute("aria-labelledby","v2p-dh");
    g.innerHTML='<header><h2 id="v2p-dh">'+title+'</h2><button type="button" class="sb-icon inline-grid place-items-center w-9 h-9 p-0 rounded-full border-0 border-none [background:none] text-inherit cursor-pointer [transition:background_.18s] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] [.sb-slide_&]:w-10 [.sb-slide_&]:h-10 [.sb-slide_&]:border-t [.sb-slide_&]:border-solid [.sb-slide_&]:border-[var(--sb-line2)] [.sb-slide_&]:border-r [.sb-slide_&]:border-b [.sb-slide_&]:border-l [.sb-pass_&]:absolute [.sb-pass_&]:end-1 [.sb-pass_&]:top-[50%] [.sb-pass_&]:[transform:translateY(-50%)] [.sb-share_&&]:w-[38px] [.sb-share_&&]:h-[38px] [.sb-share_&&]:border-t [.sb-share_&&]:border-solid [.sb-share_&&]:border-[var(--sb-line2)] [.sb-share_&&]:border-r [.sb-share_&&]:border-b [.sb-share_&&]:border-l" data-x aria-label="إغلاق">'+XI+"</button></header>"+
      (sub?'<p style="margin:-8px 0 14px;font-size:14px;color:rgb(var(--sb-muted))">'+sub+"</p>":"")+body+'<p class="sb-err m-0 text-[13px] font-medium text-[#E06C5A] empty:hidden" data-err role="alert"></p>'+
      '<footer style="margin-top:14px"><button type="button" class="sb-btn sb-btn-l relative inline-flex items-center justify-center gap-2 rounded-[var(--sb-r-pill)] border-t border-solid border-transparent border-r border-b border-l [font-family:inherit] [font-style:inherit] font-medium leading-none whitespace-nowrap cursor-pointer no-underline [transition:background_.18s,border-color_.18s,color_.18s] text-white [background:var(--sb-sea-btn)] hover:[background:var(--sb-sea-btn-h)] [&&.is-hover]:[background:var(--sb-sea-btn-h)] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none [&&[aria-disabled=true]]:opacity-45 [&&[aria-disabled=true]]:cursor-not-allowed [&&[aria-disabled=true]]:pointer-events-none [&[aria-busy=true]]:!text-transparent [&&&[aria-busy=true]]:pointer-events-none [&[aria-busy=true]]:after:absolute [&[aria-busy=true]]:after:top-0 [&[aria-busy=true]]:after:right-0 [&[aria-busy=true]]:after:bottom-0 [&[aria-busy=true]]:after:left-0 after:[&&[aria-busy=true]]:mt-auto [&[aria-busy=true]]:after:mr-auto [&[aria-busy=true]]:after:mb-auto [&[aria-busy=true]]:after:ml-auto [&[aria-busy=true]]:after:w-[18px] [&[aria-busy=true]]:after:h-[18px] [&[aria-busy=true]]:after:rounded-full [&[aria-busy=true]]:after:border-[2px] [&[aria-busy=true]]:after:border-solid [&[aria-busy=true]]:after:border-t-white [&[aria-busy=true]]:after:border-r-white [&[aria-busy=true]]:after:border-b-transparent [&[aria-busy=true]]:after:border-l-transparent min-h-[var(--sb-h-l)] px-6 py-0 text-[15px] [.sb-dlg_>_footer_&:first-child]:flex-1 [.sb-empty_&]:mt-2.5 motion-reduce:[&[aria-busy=true]]:after:[animation-duration:3s] max-[640px]:[.sb-attn_&]:[grid-column:1/-1] max-[600px]:[.sb-person_>_&&]:[grid-column:2] max-[600px]:[.sb-person_>_&]:[justify-self:start] [.sb-app-l_&&&]:[grid-column:2] [.sb-app-l_&&]:[justify-self:start] [.sb-app-l_&&]:mt-2" data-ok>'+okText+'</button><button type="button" class="sb-btn sb-ghost sb-btn-l relative inline-flex items-center justify-center gap-2 rounded-[var(--sb-r-pill)] border-t border-solid border-r border-b border-l [font-family:inherit] [font-style:inherit] font-medium leading-none whitespace-nowrap cursor-pointer no-underline [transition:background_.18s,border-color_.18s,color_.18s] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none [&&[aria-disabled=true]]:opacity-45 [&&[aria-disabled=true]]:cursor-not-allowed [&&[aria-disabled=true]]:pointer-events-none [&[aria-busy=true]]:!text-transparent [&&&[aria-busy=true]]:pointer-events-none [&[aria-busy=true]]:after:absolute [&[aria-busy=true]]:after:top-0 [&[aria-busy=true]]:after:right-0 [&[aria-busy=true]]:after:bottom-0 [&[aria-busy=true]]:after:left-0 after:[&&[aria-busy=true]]:mt-auto [&[aria-busy=true]]:after:mr-auto [&[aria-busy=true]]:after:mb-auto [&[aria-busy=true]]:after:ml-auto [&[aria-busy=true]]:after:w-[18px] [&[aria-busy=true]]:after:h-[18px] [&[aria-busy=true]]:after:rounded-full [&[aria-busy=true]]:after:border-[2px] [&[aria-busy=true]]:after:border-solid [&[aria-busy=true]]:after:border-t-[var(--sb-sea)] [&[aria-busy=true]]:after:border-r-[var(--sb-sea)] [&[aria-busy=true]]:after:border-b-transparent [&[aria-busy=true]]:after:border-l-transparent text-[rgb(var(--sb-ink))] [background:none] border-[var(--sb-line2)] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] min-h-[var(--sb-h-l)] px-6 py-0 text-[15px] [.sb-dlg_>_footer_&:first-child]:flex-1 [.sb-empty_&]:mt-2.5 motion-reduce:[&[aria-busy=true]]:after:[animation-duration:3s] max-[640px]:[.sb-attn_&]:[grid-column:1/-1] max-[600px]:[.sb-person_>_&&]:[grid-column:2] max-[600px]:[.sb-person_>_&]:[justify-self:start] [.sb-app-l_&&&]:[grid-column:2] [.sb-app-l_&&]:[justify-self:start] [.sb-app-l_&&]:mt-2" data-x>إلغاء</button></footer>';
    document.body.appendChild(g);var err=g.querySelector("[data-err]");
    g.addEventListener("click",function(e){if(e.target===g||e.target.closest("[data-x]"))return g.close();
      if(e.target.closest("[data-ok]")){var m=ok(g);if(m){err.textContent=m;return}g.close()}});
    g.addEventListener("input",function(){err.textContent=""});g.addEventListener("close",function(){g.remove()});g.showModal();
    var f=g.querySelector("input:not([type=file]),select,textarea");if(f)f.focus();return g}
  function fld(label,inner,hint){return '<label class="sb-field grid gap-1.5 mb-3.5 mt-0 mx-0 min-w-0 p-0 border-0 border-none [&_>_legend]:p-0 [&_>_legend]:text-[13px] [&_>_legend]:text-[rgb(var(--sb-muted))]"><span class="sb-label p-0 text-[13px] text-[rgb(var(--sb-muted))]">'+label+"</span>"+inner+(hint?'<span class="sb-hint m-0 text-[12.5px] leading-[1.7] text-[rgb(var(--sb-muted))]">'+hint+"</span>":"")+"</label>"}
  /* photo: pick an image, see it in the round frame (centred square crop, as the portal shows it), save */
  function photoDlg(){var url="";
    var g=dlg(E.photo?"تغيير الصورة":"إضافة صورة","صورة شخصية واضحة بخلفية فاتحة، تظهر في دائرة.",
      '<div style="display:grid;justify-items:center;gap:14px"><span style="width:148px;height:148px;border-radius:50%;overflow:hidden;border:1px solid var(--sb-line2);display:grid;place-items:center;background:var(--sb-soft)" data-pv>'+face(E)+'</span>'+
      '<label class="sb-file relative grid [justify-items:center] gap-1.5 px-4 py-[22px] rounded-[var(--sb-r-l)] border-[1.5px] border-dashed border-[var(--sb-line2)] text-center cursor-pointer [transition:border-color_.18s,background_.18s] hover:border-[var(--sb-sea)] hover:[background:var(--sb-soft)] [&&.is-hover]:border-[var(--sb-sea)] [&&.is-hover]:[background:var(--sb-soft)]" style="width:100%">'+IC.up+'<b>اختر صورة أو اسحبها هنا</b><small>JPG أو PNG، حتى 2 ميجابايت</small><input type="file" accept="image/jpeg,image/png" aria-label="اختر صورة"></label></div>',
      "حفظ الصورة",function(){if(!url)return "اختر صورة أولًا.";var old=E.photo;E.photo=url;render();toast("حُفظت صورتك الجديدة.",function(){E.photo=old})});
    var pv=g.querySelector("[data-pv]"),inp=g.querySelector("input[type=file]"),er=g.querySelector("[data-err]");
    var ph=pv.querySelector("img");if(ph)ph.style.cssText="width:100%;height:100%;object-fit:cover";
    function take(f){if(!f)return;if(!/^image\/(jpeg|png)$/.test(f.type)){er.textContent="ارفع صورة JPG أو PNG.";return}
      if(f.size>2*1048576){er.textContent="حجم الصورة أكبر من 2 ميجابايت.";return}
      url=URL.createObjectURL(f);er.textContent="";pv.innerHTML='<img src="'+url+'" alt="معاينة الصورة" style="width:100%;height:100%;object-fit:cover">'}
    inp.addEventListener("change",function(){take(inp.files[0])});
    g.addEventListener("dragover",function(e){e.preventDefault()});g.addEventListener("drop",function(e){e.preventDefault();take(e.dataTransfer.files[0])})}
  /* each link has its own form (Mohamed 2026-12-02: «كل واحد فورم منفصل»): typed without https://; a saved one can be opened or removed */
  function linkDlg(k){var L=E.links,l=LI[k],v=L[k]||"",ph={linkedin:"linkedin.com/in/…",portfolio:"example.com"}[k];
    var g=dlg((v?"تعديل ":"إضافة ")+l[0],"يظهر في «نبذة» لزملائك.",
      fld("الرابط",'<input class="sb-input w-full min-h-[var(--sb-h-m)] px-3.5 py-0 rounded-[var(--sb-r-m)] border-t border-solid border-[var(--sb-line2)] border-r border-b border-l [background:rgb(var(--sb-surface2,var(--sb-surface)))] text-[rgb(var(--sb-ink))] [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-[14.5px] leading-[1.7] [transition:border-color_.18s] [textarea&]:min-h-[96px] [textarea&]:px-3.5 [textarea&]:py-2.5 [textarea&]:[resize:vertical] [select&]:[appearance:none] [select&]:pe-10 [select&]:[background-repeat:no-repeat] [select&]:[background-size:16px] [select&]:[background-position:left_14px_center] [select&]:cursor-pointer placeholder:text-[rgb(var(--sb-muted))] hover:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] [&&.is-hover]:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] focus:[outline:2px_solid_rgba(112,205,221,.6)] focus:[outline-offset:0] focus:[&&&]:border-transparent [&&.is-focus]:[outline:2px_solid_rgba(112,205,221,.6)] [&&.is-focus]:[outline-offset:0] [&&&&.is-focus]:border-transparent disabled:opacity-50 disabled:cursor-not-allowed [&&&&&[aria-invalid=true]]:border-[#E06C5A] [&[type=number]]:[-moz-appearance:textfield] [&[type=number]]:[appearance:textfield] [&[type=number]]:text-right [&[type=number]::-webkit-inner-spin-button]:[-webkit-appearance:none] [&[type=number]::-webkit-inner-spin-button]:m-0 [&&[type=number]::-webkit-outer-spin-button]:[-webkit-appearance:none] [&&[type=number]::-webkit-outer-spin-button]:m-0 [.sb-search_&]:rounded-[var(--sb-r-pill)] [.sb-search_&]:ps-11 [.sb-search_&]:[background:rgb(var(--sb-surface))] [.sb-pass_&]:pe-12" dir="ltr" name="u" placeholder="'+ph+'" value="'+esc(v)+'">')+
      (v?'<p style="display:flex;gap:16px;margin:-4px 0 0;font-size:13.5px"><a class="sb-link min-h-[auto] px-0.5 py-1 border-0 border-none rounded-[6px] text-[var(--sb-link)] [background:none] text-[13.5px] hover:[background:none] hover:underline hover:[text-underline-offset:4px] [&&.is-hover]:[background:none] [&&.is-hover]:underline [&&.is-hover]:[text-underline-offset:4px]" href="https://'+esc(v)+'" target="_blank" rel="noopener">فتح الرابط</a><button type="button" class="sb-link min-h-[auto] px-0.5 py-1 border-0 border-none rounded-[6px] text-[var(--sb-link)] [background:none] text-[13.5px] hover:[background:none] hover:underline hover:[text-underline-offset:4px] [&&.is-hover]:[background:none] [&&.is-hover]:underline [&&.is-hover]:[text-underline-offset:4px]" data-del style="border:0;background:none;padding:0;font:inherit;cursor:pointer;color:#E06C5A">حذف الرابط</button></p>':""),
      "حفظ",function(g){var x=g.querySelector("[name=u]").value.trim().replace(/^https?:\/\//i,"").replace(/\/$/,"");
        if(!x)return "اكتب الرابط أولًا.";if(!/^[^\s.]+(\.[^\s.]+)+(\/\S*)?$/.test(x))return "الرابط غير صحيح.";
        if(k==="linkedin"&&!/linkedin\.com\//i.test(x))return "رابط LinkedIn يبدأ بـ linkedin.com/";
        L[k]=x;render();toast("حُفظ رابط "+l[0]+".",function(){L[k]=v})});
    var d=g.querySelector("[data-del]");if(d)d.addEventListener("click",function(){L[k]="";g.close();render();toast("حُذف رابط "+l[0]+".",function(){L[k]=v})})}
  /* a message to HR: the subject (a correction of the row it was opened from, or a general question) and the text */
  function hrDlg(item){var items=["الاسم بالعربية","الاسم بالإنجليزية","الرقم الشخصي","رقم الشركة (اختياري)","البريد الإلكتروني","الإدارة","المسمى الوظيفي","الفرع","المدير المباشر"];
    if(item&&items.indexOf(item)<0)items.unshift(item);
    dlg("مراسلة الموارد البشرية","يصلك الرد في الإشعارات وعلى واتساب.",
      fld("الموضوع",'<select class="sb-input w-full min-h-[var(--sb-h-m)] px-3.5 py-0 rounded-[var(--sb-r-m)] border-t border-solid border-[var(--sb-line2)] border-r border-b border-l [background:rgb(var(--sb-surface2,var(--sb-surface)))] text-[rgb(var(--sb-ink))] [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-[14.5px] leading-[1.7] [transition:border-color_.18s] [textarea&]:min-h-[96px] [textarea&]:px-3.5 [textarea&]:py-2.5 [textarea&]:[resize:vertical] [select&]:[appearance:none] [select&]:pe-10 [select&]:[background-repeat:no-repeat] [select&]:[background-size:16px] [select&]:[background-position:left_14px_center] [select&]:cursor-pointer placeholder:text-[rgb(var(--sb-muted))] hover:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] [&&.is-hover]:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] focus:[outline:2px_solid_rgba(112,205,221,.6)] focus:[outline-offset:0] focus:[&&&]:border-transparent [&&.is-focus]:[outline:2px_solid_rgba(112,205,221,.6)] [&&.is-focus]:[outline-offset:0] [&&&&.is-focus]:border-transparent disabled:opacity-50 disabled:cursor-not-allowed [&&&&&[aria-invalid=true]]:border-[#E06C5A] [&[type=number]]:[-moz-appearance:textfield] [&[type=number]]:[appearance:textfield] [&[type=number]]:text-right [&[type=number]::-webkit-inner-spin-button]:[-webkit-appearance:none] [&[type=number]::-webkit-inner-spin-button]:m-0 [&&[type=number]::-webkit-outer-spin-button]:[-webkit-appearance:none] [&&[type=number]::-webkit-outer-spin-button]:m-0 [.sb-search_&]:rounded-[var(--sb-r-pill)] [.sb-search_&]:ps-11 [.sb-search_&]:[background:rgb(var(--sb-surface))] [.sb-pass_&]:pe-12" name="s"><option value="">استفسار عام</option>'+items.map(function(x){return "<option"+(x===item?" selected":"")+">تصحيح «"+esc(x)+"»</option>"}).join("")+"</select>")+
      fld("الرسالة",'<textarea class="sb-input w-full min-h-[var(--sb-h-m)] px-3.5 py-0 rounded-[var(--sb-r-m)] border-t border-solid border-[var(--sb-line2)] border-r border-b border-l [background:rgb(var(--sb-surface2,var(--sb-surface)))] text-[rgb(var(--sb-ink))] [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-[14.5px] leading-[1.7] [transition:border-color_.18s] [textarea&]:min-h-[96px] [textarea&]:px-3.5 [textarea&]:py-2.5 [textarea&]:[resize:vertical] [select&]:[appearance:none] [select&]:pe-10 [select&]:[background-repeat:no-repeat] [select&]:[background-size:16px] [select&]:[background-position:left_14px_center] [select&]:cursor-pointer placeholder:text-[rgb(var(--sb-muted))] hover:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] [&&.is-hover]:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] focus:[outline:2px_solid_rgba(112,205,221,.6)] focus:[outline-offset:0] focus:[&&&]:border-transparent [&&.is-focus]:[outline:2px_solid_rgba(112,205,221,.6)] [&&.is-focus]:[outline-offset:0] [&&&&.is-focus]:border-transparent disabled:opacity-50 disabled:cursor-not-allowed [&&&&&[aria-invalid=true]]:border-[#E06C5A] [&[type=number]]:[-moz-appearance:textfield] [&[type=number]]:[appearance:textfield] [&[type=number]]:text-right [&[type=number]::-webkit-inner-spin-button]:[-webkit-appearance:none] [&[type=number]::-webkit-inner-spin-button]:m-0 [&&[type=number]::-webkit-outer-spin-button]:[-webkit-appearance:none] [&&[type=number]::-webkit-outer-spin-button]:m-0 [.sb-search_&]:rounded-[var(--sb-r-pill)] [.sb-search_&]:ps-11 [.sb-search_&]:[background:rgb(var(--sb-surface))] [.sb-pass_&]:pe-12" name="m" rows="4" placeholder="'+(item?"اكتب البيان الصحيح، وأرفق ما يثبته إن وُجد.":"اكتب سؤالك أو طلبك.")+'"></textarea>'),
      "إرسال",function(g){if(g.querySelector("[name=m]").value.trim().length<5)return "اكتب رسالتك أولًا.";toast("أُرسلت رسالتك إلى الموارد البشرية.")})}
  /* password: the current one, a new one of 8+ characters typed twice; each can be shown */
  function passDlg(){var EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
    function pw(n,l,ac,h){return fld(l,'<span class="sb-pass relative block"><input class="sb-input w-full min-h-[var(--sb-h-m)] px-3.5 py-0 rounded-[var(--sb-r-m)] border-t border-solid border-[var(--sb-line2)] border-r border-b border-l [background:rgb(var(--sb-surface2,var(--sb-surface)))] text-[rgb(var(--sb-ink))] [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-[14.5px] leading-[1.7] [transition:border-color_.18s] [textarea&]:min-h-[96px] [textarea&]:px-3.5 [textarea&]:py-2.5 [textarea&]:[resize:vertical] [select&]:[appearance:none] [select&]:pe-10 [select&]:[background-repeat:no-repeat] [select&]:[background-size:16px] [select&]:[background-position:left_14px_center] [select&]:cursor-pointer placeholder:text-[rgb(var(--sb-muted))] hover:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] [&&.is-hover]:border-[color-mix(in_srgb,var(--sb-sea)_55%,transparent)] focus:[outline:2px_solid_rgba(112,205,221,.6)] focus:[outline-offset:0] focus:[&&&]:border-transparent [&&.is-focus]:[outline:2px_solid_rgba(112,205,221,.6)] [&&.is-focus]:[outline-offset:0] [&&&&.is-focus]:border-transparent disabled:opacity-50 disabled:cursor-not-allowed [&&&&&[aria-invalid=true]]:border-[#E06C5A] [&[type=number]]:[-moz-appearance:textfield] [&[type=number]]:[appearance:textfield] [&[type=number]]:text-right [&[type=number]::-webkit-inner-spin-button]:[-webkit-appearance:none] [&[type=number]::-webkit-inner-spin-button]:m-0 [&&[type=number]::-webkit-outer-spin-button]:[-webkit-appearance:none] [&&[type=number]::-webkit-outer-spin-button]:m-0 [.sb-search_&]:rounded-[var(--sb-r-pill)] [.sb-search_&]:ps-11 [.sb-search_&]:[background:rgb(var(--sb-surface))] [.sb-pass_&]:pe-12" type="password" name="'+n+'" dir="ltr" autocomplete="'+ac+'"><button type="button" class="sb-icon inline-grid place-items-center w-9 h-9 p-0 rounded-full border-0 border-none [background:none] text-inherit cursor-pointer [transition:background_.18s] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] [.sb-slide_&]:w-10 [.sb-slide_&]:h-10 [.sb-slide_&]:border-t [.sb-slide_&]:border-solid [.sb-slide_&]:border-[var(--sb-line2)] [.sb-slide_&]:border-r [.sb-slide_&]:border-b [.sb-slide_&]:border-l [.sb-pass_&]:absolute [.sb-pass_&]:end-1 [.sb-pass_&]:top-[50%] [.sb-pass_&]:[transform:translateY(-50%)] [.sb-share_&&]:w-[38px] [.sb-share_&&]:h-[38px] [.sb-share_&&]:border-t [.sb-share_&&]:border-solid [.sb-share_&&]:border-[var(--sb-line2)] [.sb-share_&&]:border-r [.sb-share_&&]:border-b [.sb-share_&&]:border-l" data-eye aria-label="إظهار كلمة المرور" aria-pressed="false">'+EYE+"</button></span>",h)}
    var g=dlg("تغيير كلمة المرور","",pw("c","كلمة المرور الحالية","current-password")+pw("n","كلمة المرور الجديدة","new-password","8 أحرف على الأقل.")+pw("r","أعد كتابة كلمة المرور الجديدة","new-password"),
      "حفظ كلمة المرور",function(g){var c=g.querySelector("[name=c]").value,n=g.querySelector("[name=n]").value,r=g.querySelector("[name=r]").value;
        if(!c)return "أدخل كلمة المرور الحالية.";if(n.length<8)return "كلمة المرور الجديدة 8 أحرف على الأقل.";if(n===c)return "اختر كلمة مرور مختلفة عن الحالية.";if(n!==r)return "كلمتا المرور الجديدتان غير متطابقتين.";
        toast("تم تغيير كلمة المرور.")});
    g.addEventListener("click",function(e){var b=e.target.closest("[data-eye]");if(!b)return;var i=b.previousElementSibling,on=i.type==="password";i.type=on?"text":"password";b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"إخفاء كلمة المرور":"إظهار كلمة المرور")})}
  function badgesDlg(){var B=X.badges,all=B.now.concat(B.before),d=document.getElementById("v2p-bdlg");if(d)d.remove();
    var tiles=BT.map(function(t){var got=all.filter(function(b){return b[0]===t[0]}),n=got.length,isNow=B.now.some(function(b){return b[0]===t[0]});
      var name=t[0]==="yrs"&&n?got.filter(function(b){return 1})[0][1]:t[1],
        sub=n?(t[0]==="yrs"?"التالية: ثلاث سنوات في مارس 2027":"آخرها "+esc(got[0][2].split(" · ")[0])):t[2];
      return '<li class="v2p-bt'+(n?"":" v2p-bt-off")+'">'+emb([t[0]],n>0)+'<span class="v2p-btt">'+(isNow?'<span class="v2p-btnew">هذا الشهر</span>':"<span></span>")+(n>1&&t[0]!=="yrs"?'<span class="v2p-btx" dir="ltr">×'+n+"</span>":"")+"</span>"+
        "<b>"+esc(name)+"</b><small>"+sub+"</small>"+(n?"":'<span class="v2p-btl">'+IC.lock+"لم تُكتسب بعد</span>")+"</li>"}).join("");
    var log='<ul class="v2p-dl">'+all.map(function(b,i){return "<li>"+emb(b,i<B.now.length)+"<div><b>"+esc(b[1])+"</b><small>"+esc(b[2])+"</small></div></li>"}).join("")+"</ul>";
    d=document.createElement("dialog");d.id="v2p-bdlg";d.className="v2p-dlg v2p-cab";d.setAttribute("aria-labelledby","v2p-bdlg-t");
    d.innerHTML='<header><div><h3 id="v2p-bdlg-t">خزانة الشارات</h3><p class="v2p-sub">'+n3(all.length,"شارة واحدة مكتسبة","شارتان مكتسبتان","شارات مكتسبة","شارة مكتسبة")+" من "+n3(BT.length,"نوع واحد","نوعين","أنواع","نوعًا")+'.</p></div><button type="button" class="v2p-x" aria-label="إغلاق">✕</button></header><div class="v2p-dlgb"><ul class="v2p-bts">'+tiles+"</ul>"+
      (all.length?"<h4>سجل الشارات</h4>"+log:"")+"</div>";
    document.body.appendChild(d);d.querySelector(".v2p-x").onclick=function(){d.close()};
    d.addEventListener("click",function(e){if(e.target===d)d.close()}); /* a click on the backdrop closes it */
    d.showModal()}
  function head(e,L){
    return '<section class="v2p-head" aria-label="ملفي"><div class="v2p-htop"><div class="v2p-face v2p-face-xl">'+face(e)+'<button type="button" class="v2p-cam" data-act="photo" aria-label="'+(e.photo?"تغيير الصورة":"إضافة صورة")+'">'+IC.cam+"</button></div>"+
      '<div class="v2p-who"><h1 title="'+esc(e.name)+'">'+esc(e.name)+'</h1><p class="v2p-line">'+esc(e.job)+" · "+esc(e.dept)+'</p>'+
      '<div class="v2p-hacts">'+'<button type="button" class="v2p-btn v2p-btn-ghost" data-act="hr">'+IC.msg+"راسل الموارد البشرية</button></div></div>"+highlights()+"</div>"+
      '<nav class="v2p-tabs" aria-label="أقسام حسابي">'+L.map(function(x){return '<a href="#v2p-g-'+x[0]+'" data-sec="'+x[0]+'">'+x[1]+(x[2]?' <i class="v2p-badge">'+x[2]+"</i>":"")+"</a>"}).join("")+"</nav></section>"}
  /* Facebook's «Intro» / LinkedIn's side column: who you are at a glance, on every tab */
  var JI={bag:I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>'),pin:I('<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Z"/><circle cx="12" cy="10" r="2"/>'),
    cal:I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),mail:I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>')};
  /* «نبذة»: one pattern per line: icon · small label · value (Mohamed 2026-11-29: «حسن الدنيا شويه») */
  /* «نبذة» like Facebook's Intro: a quiet lead-in + the value in bold (labels alone looked like a form, bare values too plain) */
  function intro(e){function r(ic,lead,v){return '<li><span class="v2p-ii">'+ic+"</span><span>"+(lead?"<i>"+lead+"</i> ":"")+v+"</span></li>"}
    return '<section class="v2p-card v2p-intro"><h3>نبذة</h3><ul>'+r(JI.bag,"المسمى الوظيفي","<b>"+esc(e.job)+"</b>")+r(I('<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2"/>'),"الإدارة","<b>"+esc(e.dept)+"</b>")+
      r(JI.pin,"الفرع","<b>"+esc(e.branch)+"</b>")+(e.manager?r(IC.user,"المدير المباشر","<b>"+esc(e.manager)+"</b>"):"")+r(JI.cal,"تاريخ التعيين","<b>"+esc(e.joined)+"</b>")+
      r(JI.mail,"",'<a href="mailto:'+esc(e.email)+'" dir="ltr">'+esc(e.email)+"</a>")+
      "</ul>"+plinks(e)+"</section>"}
  /* the employee's own links (Mohamed 2026-11-29: instead of «كل بياناتي»): a filled one opens, an empty one invites adding it */
  var LI={linkedin:["LinkedIn",I('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')],portfolio:["معرض الأعمال",I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/>')]};
  function plinks(e){return '<div class="v2p-pl">'+Object.keys(LI).map(function(k){var v=e.links[k],l=LI[k];
    return '<button type="button" class="v2p-plk'+(v?"":" v2p-pladd")+'" data-act="link" data-k="'+k+'"'+(v?' title="'+esc(v)+'"':"")+">"+l[1]+"<span>"+(v?l[0]:"إضافة "+l[0])+"</span></button>"}).join("")+
      '<a class="v2p-plk v2p-plview" href="employee.html?me=1">'+IC.eye+"<span>كيف يراك زملاؤك</span></a></div>"}
  function render(){hero(E);var y=scrollY,L=G(E);
    sec.innerHTML=head(E,L)+'<div class="v2p-body"><aside class="v2p-aside">'+intro(E)+team(E)+'</aside><div class="v2p2 grid gap-[22px]">'+L.map(function(x){return '<div class="v2p-g" id="v2p-g-'+x[0]+'" data-g="'+x[0]+'"'+(x[0]===CUR?"":" hidden")+">"+x[3]+"</div>"}).join("")+"</div></div>";
    scrollTo(0,y);spy()}
  function spy(){[].forEach.call(sec.querySelectorAll(".v2p-tabs a"),function(a){var on=a.dataset.sec===CUR;a.classList.toggle("v2p-here",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})}
  sec.addEventListener("click",function(e){var a=e.target.closest(".v2p-tabs a");if(!a)return;e.preventDefault();if(CUR!==a.dataset.sec){CUR=a.dataset.sec;render()}
    var t=sec.querySelector(".v2p-tabs");if(t.getBoundingClientRect().top<0)t.scrollIntoView({block:"start"})});
  function toast(m,undo){var t=document.getElementById("v2p-toast")||document.createElement("div");t.id="v2p-toast";t.setAttribute("role","status");t.className="v2p-toast";
    t.innerHTML="<span></span>"+(undo?'<button type="button">تراجع</button>':"");t.firstChild.textContent=m;document.body.appendChild(t);
    if(undo)t.querySelector("button").onclick=function(){undo();render();t.remove()};clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},5000)}
  /* an action can point into another group: open it first (tabs, side), then scroll */
  function go(id){var f=document.getElementById(id);if(!f)for(var i=0,L=G(E);i<L.length;i++)if(L[i][3].indexOf('id="'+id+'"')>=0){CUR=L[i][0];render();f=document.getElementById(id);break}
    if(f){var g=f.closest(".v2p-g");if(g&&g.hidden){CUR=g.dataset.g;render();f=document.getElementById(id)}f.scrollIntoView({behavior:"smooth",block:"start"})}}
  /* the hero is outside the section: one listener for both */
  /* mockup state changes: the page answers every action, and each can be undone (nothing is saved) */
  function refocus(f){var b=document.querySelector('[data-act="edit"][data-f="'+f+'"]');if(b)b.focus()}
  function find(n){return E.docs.filter(function(d){return d.n===n})[0]}
  document.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b||!b.closest('[data-sb="profile"],.v2p-hero'))return;var a=b.dataset.act,n=b.dataset.n;
    if(a.indexOf("go-")===0)return go("v2p-"+a.slice(3));
    if(a==="upload"){var d=find(n);if(d)upDlg(d);return}
    if(a==="iban"){var ws=E.iban.state;E.iban.state="pending";delete E.iban.why;render();return toast("أُرسل رقم الحساب، وهو بانتظار اعتماد الموارد البشرية.",function(){E.iban.state=ws})}
    if(a==="badges")return badgesDlg();
    /* «أكمل الناقص» (Live): to the first item waiting on the employee, its action focused */
    if(a==="next"){var nx=sec.querySelector("#v2p-files [data-me]");if(nx){nx.scrollIntoView({behavior:"smooth",block:"center"});var nb=nx.querySelector("button");if(nb)nb.focus({preventScroll:true})}return}
    if(a==="link")return linkDlg(b.dataset.k);  /* the personal links (plinks), one form each */
    if(a==="edit"){EDIT=b.dataset.f;EERR="";render();var i=document.getElementById("v2p-ed");if(i){i.focus();i.select()}return}
    if(a==="ecancel"){var f0=EDIT;EDIT=null;EERR="";render();return refocus(f0)}
    /* QA2: Arabic-Indic digits count (EXP-05); a wrong number stays in the field to correct (item 20); focus returns to «تعديل» (EXP-31) */
    if(a==="esave"){var raw=document.getElementById("v2p-ed").value||"",v=(window.sbDigits?sbDigits(raw):raw).replace(/\D/g,"");
      if(!/^[79]\d{7}$/.test(v)){EERR="أدخل رقمًا عمانيًا من 8 أرقام يبدأ بـ 7 أو 9.";render();var ed=document.getElementById("v2p-ed");ed.value=raw;return ed.focus()}
      var old=E.phone,f1=EDIT;E.phone=v;EDIT=null;EERR="";render();refocus(f1);return toast("حُفظ رقم الهاتف المحمول الجديد.",function(){E.phone=old})}
    if(a==="photo")return photoDlg();
    if(a==="hr"){var kvr=b.closest(".v2p-kv");return hrDlg(kvr&&kvr.firstChild?kvr.firstChild.textContent:"")}
    if(a==="pass")return passDlg();
    if(a==="view")return window.open("static/sample-doc.pdf","_blank","noopener")});
  render();
})();
