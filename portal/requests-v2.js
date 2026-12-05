/* «طلباتي» (v2/requests.html) — the employee's side of the dashboard's requests page (requests.html there, 2026-11-23).
   Mohamed 2026-11-30: «تضيف الصفحات و الافكار الجديده اللى اسسنلها فى الداشبورد». Rules carried from the dashboard:
   - three kinds: إجازة (kind, from–to, days against the balance), سلفة (amount, months → monthly instalment), انصراف مبكر (date, time); a reason for all;
   - path: تقديم → المدير المباشر (leader of the employee's department) → الموارد البشرية for advances only;
   - statuses: قيد الإجراء (shown as «بانتظار المدير المباشر» / «بانتظار الموارد البشرية»), معتمد, مرفوض, ملغى; a rejection carries a note;
   - the direct manager decides in the portal: «طلبات فريقي» appears only to a department leader;
   - HR decides advances in the portal too (Mohamed 2026-11-30: every decision on a request is taken in the portal, the
     dashboard is for follow-up): «سلف بانتظار الموارد البشرية» appears only to HR. Role = window.SB_ROLE (role-v2.js).
   Test states: ?reqs=0 (none) · ?reqs=long · ?role=emp|lead|hr|mgmt.
   APEX: a requests table {no, employee, type, details (json), reason, status, created} + one decision row per step {step, ok, note, by, at};
   the leave balance comes from HR (no source in the DB yet). Not in the DB today: nothing here exists on Live (page 10 is «قريبًا»). */
(function(){
  var sec=document.querySelector('[data-sb="requests"]');if(!sec)return;
  var q=location.search,BAL=12, /* = the dashboard's REQ-1043 (14 before its 2 approved days) */
    MINE=[
      {no:"REQ-1052",type:"إجازة",at:"2026-11-29 09:40",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-14",to:"2026-12-18",days:5},why:"سفر عائلي إلى صلالة."},
      {no:"REQ-1049",type:"سلفة",at:"2026-11-24 11:05",st:"قيد الإجراء",d:{amount:50,months:1},why:"رسوم دراسية للأبناء."},
      {no:"REQ-1043",type:"إجازة",at:"2026-11-16 11:20",st:"معتمد",d:{kind:"سنوية",from:"2026-11-25",to:"2026-11-26",days:2},why:"ظرف شخصي.",lead:{ok:true,at:"2026-11-16 14:02"}},
      {no:"REQ-1038",type:"انصراف مبكر",at:"2026-11-09 08:30",st:"معتمد",d:{date:"2026-11-09",time:"13:00"},why:"موعد في المستشفى.",lead:{ok:true,at:"2026-11-09 08:55"}},
      {no:"REQ-1031",type:"سلفة",at:"2026-10-28 10:10",st:"مرفوض",d:{amount:150,months:2},why:"صيانة السيارة.",hr:{ok:false,at:"2026-10-29 09:15",note:"توجد سلفة قائمة لم يكتمل سدادها، ويمكن التقديم بعد سدادها."}},
      {no:"REQ-1027",type:"إجازة",at:"2026-10-20 16:00",cancelAt:"2026-10-20 18:30",st:"ملغى",d:{kind:"طارئة",from:"2026-10-21",to:"2026-10-21",days:1},why:"ظرف عائلي."}],
    TEAM=[
      {no:"REQ-1051",name:"عمر فاروق",type:"إجازة",at:"2026-11-28 13:25",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-07",to:"2026-12-09",days:3,bal:11},why:"حضور زفاف أحد الأقارب."},
      {no:"REQ-1050",name:"ريم البلوشي",type:"انصراف مبكر",at:"2026-11-28 08:10",st:"قيد الإجراء",d:{date:"2026-11-30",time:"14:00"},why:"مراجعة جهة حكومية."}],
    /* advances the direct managers approved, from the whole company, waiting for HR */
    HRQ=[
      {no:"REQ-1045",name:"عمر فاروق",dep:"التسويق",type:"سلفة",at:"2026-11-19 10:00",st:"معتمد",d:{amount:60,months:1},why:"مصاريف طارئة.",hr:{ok:true,at:"2026-11-20 09:00"}},
      {no:"REQ-1054",name:"ريم البلوشي",dep:"التسويق",type:"سلفة",at:"2026-11-29 12:40",st:"قيد الإجراء",d:{amount:50,months:1},why:"مصاريف علاج طارئة."},
      {no:"REQ-1047",name:"سالم الريامي",dep:"خدمات ما بعد البيع",type:"سلفة",at:"2026-11-26 10:15",st:"قيد الإجراء",d:{amount:80,months:2},why:"تجديد عقد السكن."},
      {no:"REQ-1044",name:"شيماء الهنائية",dep:"مبيعات العذيبة",type:"سلفة",at:"2026-11-22 09:00",st:"قيد الإجراء",d:{amount:50,months:1},why:"تجهيز المنزل قبل انتقال الأسرة."},
      {no:"REQ-1040",name:"أحمد الشحي",dep:"مبيعات المعبيلة",type:"سلفة",at:"2026-11-15 08:30",st:"معتمد",d:{amount:50,months:1},why:"إصلاح السيارة.",hr:{ok:true,at:"2026-11-16 09:20"}}],
    /* the rest of the company's requests, for HR's «طلبات الموظفين» (Mohamed 2026-12-01: «تظهر للموارد البشريه ان فى حد اخد اجازه او انصرف…») */
    OTHERS=[
      {no:"REQ-1048",name:"ناصر بن حمد",dep:"مبيعات العذيبة",type:"انصراف مبكر",at:"2026-11-29 16:20",st:"معتمد",d:{date:"2026-11-30",time:"12:30"},why:"موعد في المستشفى.",lead:{ok:true,at:"2026-11-29 17:05"}},
      {no:"REQ-1046",name:"هدى الكندي",dep:"التسويق",type:"إجازة",at:"2026-11-30 07:10",st:"معتمد",d:{kind:"مرضية",from:"2026-11-30",to:"2026-11-30",days:1},why:"وعكة صحية.",lead:{ok:true,at:"2026-11-30 07:40"}},
      {no:"REQ-1041",name:"خالد سعيد",dep:"المحاسبة",type:"إجازة",at:"2026-11-20 10:30",st:"معتمد",d:{kind:"سنوية",from:"2026-11-29",to:"2026-12-03",days:5},why:"سفر.",lead:{ok:true,at:"2026-11-20 12:00"},seen:"2026-11-20 13:10"},
      {no:"REQ-1042",name:"عمر صادق",dep:"خدمات العملاء",type:"إجازة",at:"2026-11-21 09:15",st:"معتمد",d:{kind:"سنوية",from:"2026-12-10",to:"2026-12-14",days:5},why:"زيارة الأهل.",lead:{ok:true,at:"2026-11-21 11:30"},seen:"2026-11-21 12:05"},
      {no:"REQ-1037",name:"بشرى المعمرية",dep:"المحاسبة",type:"انصراف مبكر",at:"2026-11-25 08:00",st:"مرفوض",d:{date:"2026-11-25",time:"11:00"},why:"ظرف شخصي.",lead:{ok:false,at:"2026-11-25 08:30",note:"وقت إقفال الحسابات الشهري."}}],
    ROLE=window.SB_ROLE||"emp",LEAD=window.SB_ADMIN_IN_PORTAL&&ROLE==="lead",HR=window.SB_ADMIN_IN_PORTAL&&ROLE==="hr",TODAY="2026-11-30";
  MINE.concat(TEAM,HRQ,OTHERS).forEach(function(r){if(r.type==="إجازة")r.d.days=span(r.d.from,r.d.to)});
  if(/[?&]reqs=0/.test(q)){MINE=[];TEAM=[];HRQ=[];OTHERS=[]}
  if(ROLE==="new"){MINE=[];TEAM=[];HRQ=[];BAL=30} /* a newly activated account: nothing asked yet, the full year ahead */
  if(/[?&]reqs=long/.test(q))MINE.unshift({no:"REQ-1053",type:"إجازة",at:"2026-11-30 07:50",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-20",to:"2027-01-03",days:15},why:"إجازة سنوية طويلة لزيارة الأهل خارج السلطنة، مع ترتيب تسليم المهام الجارية لزميل من الفريق نفسه قبل السفر بأسبوع كامل."});
  var KINDS=["إجازة","سلفة","انصراف مبكر"],LEAVE=["سنوية","مرضية","طارئة"],NEXT=1055; /* mock numbers only go up: an undone request keeps its number */
  var S={tab:"mine",open:null,err:{},note:{},rej:{}};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={plus:I('<path d="M12 5v14M5 12h14"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),
    leave:I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),cash:I('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9v.01M17 15v.01"/>'),
    exit:I('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>'),clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),chev:I('<path d="m6 9 6 6 6-6"/>'),eye:I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>')};
  var KI={"إجازة":IC.leave,"سلفة":IC.cash,"انصراف مبكر":IC.exit};
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dmy(s,yr){var p=String(s).slice(0,10).split("-");return +p[2]+" "+MON[+p[1]-1]+(yr||p[0]!==TODAY.slice(0,4)?" "+p[0]:"")}
  function range(a,b){return a===b?dmy(a):dmy(a,a.slice(0,4)!==b.slice(0,4))+" – "+dmy(b)}
  function t12(t){var p=t.split(":"),h=+p[0];return '<bdi dir="ltr">'+((h+11)%12+1)+":"+p[1]+"</bdi>"+(h<12?" ص":" م")}
  function days(n){return n===1?"يوم واحد":n===2?"يومان":n<=10?n+" أيام":n+" يومًا"}
  function months(n){return n===1?"شهر واحد":n===2?"شهران":n<=10?n+" أشهر":n+" شهرًا"}
  function ago(at){var d=Math.round((Date.parse(TODAY)-Date.parse(at.slice(0,10)))/864e5);return d<=0?"اليوم":d===1?"منذ يوم":d===2?"منذ يومين":d<=10?"منذ "+d+" أيام":"منذ "+d+" يومًا"}
  function omr(n){return '<bdi dir="ltr">'+n+"</bdi> ر.ع"}
  /* the dashboard shows the instalment rounded to whole rials (requests.html); the two sides use the same figure until Mohamed sets the rule */
  function inst(d){return Math.round(d.amount/d.months)}
  function after(n){return n>0?days(n):"لا يتبقى رصيد"}
  console.assert(days(1)==="يوم واحد"&&days(5)==="5 أيام"&&days(11)==="11 يومًا"&&dmy("2026-12-14")==="14 ديسمبر"&&range("2026-12-20","2027-01-03")==="20 ديسمبر 2026 – 3 يناير 2027"&&ago("2026-11-28 08:10")==="منذ يومين"&&inst({amount:10,months:3})===3);
  /* a request at a glance (design pass 2026-11-30): what it is, its one figure (days / amount / time), then the details */
  function head(r){var d=r.d;return r.type==="إجازة"?["إجازة "+d.kind,days(d.days),range(d.from,d.to)]:
    r.type==="سلفة"?["سلفة",omr(d.amount),plan(d)]:["انصراف مبكر",t12(d.time),dmy(d.date)]}
  /* how it is paid back: one deduction or monthly instalments (a typical advance is 50 OMR, one month; Mohamed 2026-11-30: 400 is a loan) */
  function plan(d){return d.months===1?"تُخصم مرة واحدة من الراتب":"على "+(d.months===2?"شهرين":months(d.months))+" · القسط "+omr(inst(d))+" شهريًا"}
  /* annual days not yet asked for: the balance minus annual leave still waiting for a decision */
  function free(){return Math.max(0,BAL-MINE.filter(function(r){return r.type==="إجازة"&&r.st==="قيد الإجراء"&&r.d.kind==="سنوية"}).reduce(function(t,r){return t+r.d.days},0))}
  /* where a request stands: the step that waits, or the outcome */
  /* one decision per request (Mohamed 2026-12-01: «المدير المباشر اى علاقته بالسلفه»): the direct manager decides a leave
     or an early leave, HR decides an advance on its own */
  function step(r){return r.type==="سلفة"?["الموارد البشرية",r.hr]:["المدير المباشر",r.lead]}
  function waiting(r){return r.st!=="قيد الإجراء"||step(r)[1]?"":"بانتظار "+step(r)[0]}
  function stLabel(r){return waiting(r)||r.st}
  function stCls(r){return r.st==="معتمد"?"ok":r.st==="مرفوض"?"bad":r.st==="ملغى"?"off":"wait"}
  function when(at){return "<small>"+dmy(at)+" · "+t12(at.slice(11,16))+"</small>"}
  /* a step after a rejection or a cancellation is never reached («لم يصل إليه»); one still ahead of a pending step «لم يحن دوره» */
  function path(r){var steps=[step(r)];
    var prevOk=true,ended=r.st!=="قيد الإجراء";
    var rows=[["done","تقديم الطلب","قُدّم",r.at,""]].concat(steps.map(function(s){var dec=s[1],row;
      if(dec)row=[dec.ok?"done":"bad",s[0],dec.ok?"وافق":"رفض",dec.at,dec.note];
      else if(prevOk&&!ended)row=["now",s[0],"بانتظار القرار","",""];
      else row=["off",s[0],ended?"لم يصل إليه":"لم يحن دوره","",""];
      prevOk=!!(dec&&dec.ok);return row}));
    if(r.st==="ملغى")rows.push(["off","إلغاء الطلب","ألغاه الموظف",r.cancelAt||"",""]);
    return '<ol class="v2r-path">'+rows.map(function(x){return '<li class="v2r-'+x[0]+'"><i></i><div><b>'+x[1]+"</b>"+(x[4]?'<p class="v2r-note">'+esc(x[4])+"</p>":"")+"</div><span><em>"+x[2]+"</em>"+(x[3]?when(x[3]):"")+"</span></li>"}).join("")+"</ol>"}
  /* team = "team" (the manager's inbox) or "hr" (HR's advances); each decides only the step that waits for it */
  function mine4(r,team){var ws=waiting(r);if(team==="see")return toSee(r);return team==="team"?ws==="بانتظار المدير المباشر":team==="hr"&&ws==="بانتظار الموارد البشرية"}
  function card(r,team){var open=S.open===r.no,h=head(r);
    return '<li class="v2r-item'+(open?" v2r-open":"")+'"><button type="button" class="v2r-row" id="v2r-o-'+r.no+'" data-act="open" data-no="'+r.no+'" aria-expanded="'+open+'">'+
      (team?'<span class="v2r-ki v2r-av" aria-hidden="true">'+esc(r.name.charAt(0))+"</span>":'<span class="v2r-ki">'+KI[r.type]+"</span>")+'<span class="v2r-main">'+(team?'<b class="v2r-who">'+esc(r.name)+(r.dep?" <small>"+esc(r.dep)+"</small>":"")+"</b>":"")+
      '<span class="v2r-tl"><span class="v2r-t">'+h[0]+'</span><span class="v2r-st v2r-st-'+stCls(r)+'">'+stLabel(r)+"</span></span>"+
      '<span class="v2r-sub">'+h[2]+'</span><small><bdi dir="ltr">'+r.no+"</bdi> · قُدّم "+dmy(r.at)+" ("+ago(r.at)+")</small></span>"+
      '<span class="v2r-fig">'+h[1]+"</span>"+IC.chev+"</button>"+
      (open?'<div class="v2r-det"><p class="v2r-why"><span>السبب</span>'+esc(r.why)+"</p>"+(team&&r.d.bal!=null?'<p class="v2r-why"><span>رصيده من الإجازة السنوية</span>'+days(r.d.bal)+(r.d.kind==="سنوية"?" · بعد الطلب: "+(r.d.bal>=r.d.days?after(r.d.bal-r.d.days):"الرصيد لا يكفي"):"")+"</p>":"")+path(r)+
        (mine4(r,team)?(team==="see"?'<div class="v2r-acts"><button type="button" class="v2r-btn" data-act="seen" data-no="'+r.no+'" id="v2r-s-'+r.no+'">'+IC.eye+"تأكيد الاطلاع</button></div>":decide(r)):!team&&r.st==="قيد الإجراء"&&!step(r)[1]?'<div class="v2r-acts"><button type="button" class="v2r-ghost" id="v2r-c-'+r.no+'" data-act="cancel" data-no="'+r.no+'">إلغاء الطلب</button></div>':"")+"</div>":"")+"</li>"}
  /* the reason is asked only after «رفض» (Mohamed 2026-11-30: «ملاحظة الرفض تنطلب بعد الرفض مش قبله»); approving needs no note */
  function decide(r){var e=S.err[r.no],no=r.no;
    if(!S.rej[no])return '<div class="v2r-dec"><div class="v2r-acts"><button type="button" class="v2r-btn" data-act="approve" data-no="'+no+'" aria-label="موافقة على طلب '+esc(r.name)+'">'+IC.ok+'موافقة</button><button type="button" class="v2r-ghost v2r-danger" id="v2r-rj-'+no+'" data-act="rejask" data-no="'+no+'" aria-label="رفض طلب '+esc(r.name)+'">رفض</button></div></div>';
    return '<div class="v2r-dec"><label for="v2r-n-'+no+'">سبب الرفض <small>يظهر للموظف مع القرار</small></label><textarea id="v2r-n-'+no+'" rows="2" data-note="'+no+'"'+(e?' aria-invalid="true" aria-describedby="v2r-ne-'+no+'"':"")+">"+esc(S.note[no]||"")+"</textarea>"+
      (e?'<p class="v2r-err" id="v2r-ne-'+no+'" role="alert">'+e+"</p>":"")+'<div class="v2r-acts"><button type="button" class="v2r-btn v2r-danger-btn" data-act="reject" data-no="'+no+'">تأكيد الرفض</button><button type="button" class="v2r-ghost" data-act="rejback" data-no="'+no+'">رجوع</button></div></div>'}
  function group(title,list,team,past){return list.length?'<h3 class="v2r-h">'+title+" <small>"+list.length+'</small></h3><ul class="v2r-list'+(past?" v2r-past":"")+(S.sheet&&team?" v2r-slist":"")+'">'+list.map(function(r){return S.sheet&&team?scard(r,team):card(r,team)}).join("")+"</ul>":""}
  /* a request in the side sheet (Mohamed 2026-12-01: «حسن شكل الكارد اللى فى اللوحه الجانبيه»): who asked, the request in its own
     block with its figure, then the status and the decision right on the card; the reason and the path open on demand */
  function scard(r,team){var h=head(r),open=S.open===r.no,act=mine4(r,team);
    return '<li class="v2r-sc'+(open?" v2r-open":"")+'"><div class="v2r-sch"><span class="v2r-av" aria-hidden="true">'+esc(r.name.charAt(0))+'</span><span><b>'+esc(r.name)+"</b><small>"+esc(r.dep||"")+"</small></span><small>"+ago(r.at)+"</small></div>"+
      '<div class="v2r-scb"><span class="v2r-ki">'+KI[r.type]+'</span><span><b>'+h[0]+"</b><small>"+h[2]+'</small></span><strong>'+h[1]+"</strong></div>"+
      '<div class="v2r-scf"><span class="v2r-st v2r-st-'+(act?"wait":stCls(r))+'">'+(act?(team==="see"?"بانتظار اطّلاعك":"بانتظار قرارك"):stLabel(r))+'</span><button type="button" class="v2r-more" id="v2r-o-'+r.no+'" data-act="open" data-no="'+r.no+'" aria-expanded="'+open+'">'+(open?"إخفاء التفاصيل":"التفاصيل")+"</button>"+
        /* the decision sits on the same line; only «رفض» unfolds the reason box below */
        (act&&!S.rej[r.no]?(team==="see"?'<span class="v2r-acts"><button type="button" class="v2r-btn" data-act="seen" data-no="'+r.no+'" id="v2r-s-'+r.no+'">'+IC.eye+"تأكيد الاطلاع</button></span>":
          '<span class="v2r-acts"><button type="button" class="v2r-ghost v2r-danger" id="v2r-rj-'+r.no+'" data-act="rejask" data-no="'+r.no+'" aria-label="رفض طلب '+esc(r.name)+'">رفض</button><button type="button" class="v2r-btn" data-act="approve" data-no="'+r.no+'" aria-label="موافقة على طلب '+esc(r.name)+'">'+IC.ok+"موافقة</button></span>"):"")+"</div>"+
      (open?'<div class="v2r-det"><p class="v2r-why"><span>السبب</span>'+esc(r.why)+"</p>"+(r.d.bal!=null?'<p class="v2r-why"><span>رصيده من الإجازة السنوية</span>'+days(r.d.bal)+"</p>":"")+path(r)+"</div>":"")+
      (act&&S.rej[r.no]?decide(r):"")+"</li>"}
  function nil(t,s){return '<div class="v2r-nil"><span>'+IC.leave+"</span><b>"+t+"</b><p>"+s+"</p></div>"}
  function mine(){var open=MINE.filter(function(r){return r.st==="قيد الإجراء"}),past=MINE.filter(function(r){return r.st!=="قيد الإجراء"&&r.st!=="ملغى"}),
      off=MINE.filter(function(r){return r.st==="ملغى"});
    return MINE.length?group("قيد الإجراء",open)+group("الطلبات السابقة",past,0,1)+
      (off.length?'<details class="v2r-off"><summary>طلبات ألغيتها <small>'+off.length+'</small></summary><ul class="v2r-list v2r-past">'+off.map(function(r){return card(r)}).join("")+"</ul></details>":""):nil("لا توجد طلبات بعد","الطلبات التي تقدّمها تظهر هنا مع حالتها ومسار اعتمادها.")}
  function inbox(list,mode,none,noneTxt){var open=list.filter(function(r){return mine4(r,mode)}),rest=list.filter(function(r){return !mine4(r,mode)});
    return list.length?group("بانتظار قرارك",open,mode)+group("قرارات سابقة",rest,mode,1):nil(none,noneTxt)}
  function team(){return inbox(TEAM,"team","لا توجد طلبات من فريقك","طلبات أعضاء فريقك تصل إليك هنا لتوافق عليها أو ترفضها.")}
  /* HR's follow-up of every employee's request: who is off or leaving early today, then the whole list by type.
     HR decides advances; a leave or an early leave is the direct manager's decision, HR only acknowledges it. */
  function everyone(){return OTHERS.concat(TEAM.map(function(x){return Object.assign({dep:"التسويق"},x)}),HRQ).sort(function(a,b){return a.at<b.at?1:-1})}
  /* Mohamed 2026-12-01 «مطلوب يأكد اطلاع بس»: a leave or an early leave the manager approved needs HR's acknowledgement, nothing more */
  function toSee(r){return r.type!=="سلفة"&&r.st==="معتمد"&&!r.seen}
  /* the page per role (Mohamed 2026-12-01: «راجع الصفحه على كل المستخدمين و خليك منطقى»): each role opens on its own work;
     the employee's own requests and the three kind cards live in «طلباتي», always the first tab */
  function arow(r,act){var h=head(r);
    return '<li><span class="v2r-ai">'+KI[r.type]+'</span><span class="v2r-aw"><b>'+esc(r.name)+"</b><small>"+esc(r.dep||"")+" · قُدّم "+dmy(r.at)+'</small></span><span class="v2r-ad"><b>'+h[0]+" · "+h[1]+"</b><small>"+h[2]+"</small></span>"+
      '<span class="v2r-st v2r-st-'+stCls(r)+'">'+stLabel(r)+"</span>"+
      (act&&toSee(r)?'<button type="button" class="v2r-seen" data-act="seen" data-no="'+r.no+'" id="v2r-s-'+r.no+'">'+IC.eye+"تأكيد الاطلاع</button>":
       r.seen?'<small class="v2r-aa">'+IC.ok+"اطّلعت · "+dmy(r.seen)+"</small>":toSee(r)?'<small class="v2r-aa">بانتظار اطّلاعك</small>':"<span></span>")+"</li>"}
  /* HR · «مطلوب منك»: the advances waiting for HR's decision, then what the managers approved for HR to acknowledge */
  function work(){var list=everyone(),adv=HRQ.filter(function(r){return mine4(r,"hr")}),see=list.filter(toSee);
    return group("سلف بانتظار قرارك",adv,"hr")+ /* «اليوم» boxes removed (Mohamed 2026-12-01: «احذف دول»): the same people are in «بانتظار اطّلاعك» */
      group("بانتظار اطّلاعك",see,"see")+ /* same cards as the advances above (one look for one kind of thing) */
      (adv.length||see.length?"":nil("لا يوجد ما ينتظرك","السلف تصل إليك هنا لتقرر فيها، والإجازات والانصراف التي يعتمدها المديرون لتطّلع عليها."))}
  /* HR · «كل الطلبات»: every employee's request, read only, by type */
  function all(){var list=everyone(),f=S.kind||"",shown=list.filter(function(r){return !f||r.type===f});
    return '<div class="v2r-kf" role="group" aria-label="نوع الطلب">'+[["","الكل"]].concat(KINDS.map(function(k){return [k,k]})).map(function(k){
        var n=list.filter(function(r){return !k[0]||r.type===k[0]}).length;return '<button type="button" data-act="kind" data-v="'+k[0]+'" aria-pressed="'+(f===k[0])+'">'+k[1]+" <small>"+n+"</small></button>"}).join("")+"</div>"+
      (shown.length?'<ul class="v2r-all">'+shown.map(function(r){return arow(r,0)}).join("")+"</ul>":'<p class="v2r-none">لا توجد طلبات من هذا النوع.</p>')}
  /* the person's own requests first, then what waits for them (Mohamed 2026-12-01: «الفريق اهم من الشخص نفسه ؟») */
  /* no tabs (Mohamed 2026-12-01: «التصميم مبقاش لذيذ… اتخلى عن موضوع التابس»): the page is the person's own requests;
     a manager or HR gets one line above the cards — what waits for them — that opens their work in a side sheet */
  var WORK=LEAD||HR;S.sheet=null;
  function waitingFor(){var a=LEAD?TEAM.filter(function(r){return mine4(r,"team")}):HRQ.filter(function(r){return mine4(r,"hr")}),
      b=HR?everyone().filter(toSee):[];return {dec:a,see:b,all:a.concat(b)}}
  function workBar(){var w=waitingFor(),n=w.all.length,names=w.all.slice(0,3).map(function(r){return '<i aria-hidden="true">'+esc(r.name.charAt(0))+"</i>"}).join("");
    var sub=LEAD?(n?w.dec.length+" من فريقك بانتظار قرارك":"لا شيء من فريقك بانتظارك"):
      (n?[w.dec.length?(w.dec.length===1?"سلفة واحدة":w.dec.length===2?"سلفتان":w.dec.length+" سلف")+" بانتظار قرارك":"",w.see.length?w.see.length+" للاطلاع":""].filter(Boolean).join(" · "):"لا شيء بانتظارك");
    return '<section class="v2r-wb'+(n?"":" v2r-wb-0")+'" aria-label="طلبات بانتظارك"><span class="v2r-wbi">'+(n?'<span class="v2r-wbn">'+names+"</span>":IC.ok)+'</span>'+
      '<div><b>'+(LEAD?"طلبات فريقك":"طلبات الموظفين")+(n?" <em>"+n+"</em>":"")+"</b><small>"+sub+"</small></div>"+
      '<button type="button" class="v2r-btn" id="v2r-wb" data-act="sheet" data-v="'+(LEAD?"team":"work")+'">'+(n?"راجعها":"عرض")+"</button></section>"}
  function sheet(){if(!S.sheet)return "";var t=S.sheet==="team"?["طلبات فريقك",team()]:S.sheet==="all"?["كل طلبات الموظفين",all()]:["طلبات الموظفين",work()];
    return '<dialog class="v2r-sheet" id="v2r-sheet" aria-labelledby="v2r-sh-t"><header>'+(S.sheet==="all"?'<button type="button" class="v2r-x" data-act="sheet" data-v="work" aria-label="رجوع">'+IC.chev+"</button>":"")+
      '<h2 id="v2r-sh-t">'+t[0]+'</h2><button type="button" class="v2r-x" data-act="unsheet" aria-label="إغلاق">'+IC.x+'</button></header><div class="v2r-shb">'+t[1]+
      (S.sheet==="work"?'<button type="button" class="v2r-ghost v2r-allbtn" data-act="sheet" data-v="all">كل طلبات الموظفين</button>':"")+"</div></dialog>"}

  /* the annual entitlement as one capsule per day: taken, waiting for a decision, still free (sample: 30 a year) */
  /* the big figure is what can still be asked for (Mohamed 2026-11-30: 12 beside «متاح 7» read as a contradiction) */
  var YEAR=30;
  /* hero, second pass (Mohamed 2026-11-30: «السكشن دا يجى منه تصميم افضل»): one filled card holds the balance and the three
     actions, so asking sits beside what can be asked. The 30 capsules became one proportional bar (free · waiting · used),
     the legend carries the numbers, and the next leave is named under it. */
  function nextLeave(){var up=MINE.filter(function(r){return r.type==="إجازة"&&r.st==="معتمد"&&r.d.from>=TODAY}).sort(function(a,b){return a.d.from<b.d.from?-1:1})[0];
    /* inside the leave card, as its last line (Mohamed 2026-11-30: the chip under the cards «تصميمها غير مناسب داخل الصفحه») */
    return up?'<small class="v2r-knext">القادمة <b>'+range(up.d.from,up.d.to)+"</b> · "+stLabel(up)+"</small>":""}
  /* hero: one card per kind, each answering «where do I stand with this?» before asking (Mohamed picked it from three, 2026-11-30) */
  var NAMES=["طلب إجازة","طلب سلفة","طلب انصراف مبكر"],TITLES=["الإجازة السنوية","السلفة","الانصراف المبكر"];
  /* each card says what its big number means first (Mohamed 2026-11-30: «الكلام المكتوب مش مدى المعنى الصح»):
     leave = days left this year, advance = the request in progress and the salary it comes off, early leave = uses this month */
  function hero3(){var fr=free(),wait=BAL-fr,taken=YEAR-BAL,adv=MINE.filter(function(r){return r.type==="سلفة"&&r.st==="قيد الإجراء"})[0],
      mon=MON[+TODAY.slice(5,7)-1],next=MON[(+TODAY.slice(5,7))%12],
      early=MINE.filter(function(r){return r.type==="انصراف مبكر"&&r.st==="معتمد"&&r.d.date.slice(0,7)===TODAY.slice(0,7)}),n=early.length;
    function seg(c,x){return x?'<i class="'+c+'" style="flex:'+x+'"></i>':""}
    function lb(t){return '<em class="v2r-klb">'+t+"</em>"}
    var ctx=[
      /* Mohamed 2026-12-01 (logic pass): the big figure is what can be asked for now; the balance and the days held by a pending
         request are said under it, and the pending request itself lives only in «قيد الإجراء» below */
      lb("المتاح لك الآن")+'<b class="v2r-kfig">'+fr+"</b><span>"+(fr===1?"يوم":fr===2?"يومان":fr<=10?"أيام":"يومًا")+' يمكنك طلبها</span><div class="v2r-bar v2r-bar-s" aria-hidden="true">'+seg("f",fr)+seg("w",wait)+seg("t",taken)+"</div>"+
        "<small>رصيدك "+days(BAL)+" من "+YEAR+(wait?"، منها "+days(wait)+" في طلب بانتظار القرار":"")+"</small>"+(nextLeave()||""),
      adv?lb("لديك سلفة قيد المراجعة")+'<b class="v2r-kfig">'+omr(adv.d.amount)+"</b><span>"+stLabel(adv)+"</span><small>يمكنك طلب سلفة جديدة بعد البتّ في طلبك الحالي.</small>":
        lb("لا توجد سلفة قائمة")+"<span>يمكنك طلب سلفة تُخصم من راتبك.</span>",
      lb("استخدمته في "+mon)+'<b class="v2r-kfig">'+n+"</b><span>"+(n===0?"لم تستخدمه هذا الشهر":n===1?"مرة":n===2?"مرتان":n<=10?"مرات":"مرة")+"</span>"+(n?"<small>آخرها يوم "+dmy(early[0].d.date)+"</small>":"")];
    return '<div class="v2r-h3" role="group" aria-label="طلب جديد">'+KINDS.map(function(k,i){
      return '<div class="v2r-kc v2r-kc-'+i+'"><div class="v2r-kt"><span class="v2r-tic">'+KI[k]+"</span><b>"+TITLES[i]+'</b></div><div class="v2r-kx">'+ctx[i]+"</div>"+
        '<button type="button" class="v2r-kb" id="v2r-new-'+i+'" data-act="new" data-k="'+k+'"'+(i===1&&adv?" disabled":"")+">"+IC.plus+NAMES[i]+"</button></div>"}).join("")+"</div>"}
  function render(){var y=scrollY,f=document.activeElement&&document.activeElement.id,old=sec.querySelector(".v2r-shb"),sy=old?old.scrollTop:0;
    sec.innerHTML=(WORK?workBar():"")+'<div class="v2r-body">'+hero3()+mine()+"</div>"+sheet();
    var d=sec.querySelector("#v2r-sheet");if(d){d.showModal();d.addEventListener("close",function(){if(S.sheet){S.sheet=null;render();var b=document.getElementById("v2r-wb");if(b)b.focus()}});d.querySelector(".v2r-shb").scrollTop=sy}
    scrollTo(0,y);if(f){var el=document.getElementById(f);if(el)el.focus()}}
  render();

  /* QA2 EXP-26: with «تراجع» the focus moves to it (Esc or a click elsewhere returns), and the message stays while it is focused or hovered */
  function toast(m,undo){var t=document.getElementById("v2r-toast")||document.createElement("div"),back=document.activeElement;t.id="v2r-toast";t.className="v2r-toast";t.setAttribute("role","status");
    t.innerHTML="<span>"+m+"</span>"+(undo?'<button type="button">تراجع</button>':"");document.body.appendChild(t);
    function gone(){var f=t.contains(document.activeElement);t.remove();var b=back&&(back.isConnected?back:back.id&&document.getElementById(back.id))||document.getElementById(opener);if(f&&b)b.focus()}
    if(undo){var u=t.querySelector("button");u.onclick=function(){undo();render();gone()};u.onkeydown=function(e){if(e.key==="Escape")gone()};u.focus()}
    clearTimeout(t._h);(function wait(){t._h=setTimeout(function(){if(t.contains(document.activeElement)||t.matches(":hover"))return wait();gone()},6000)})()}
  function find(no){return MINE.concat(TEAM,HRQ).filter(function(r){return r.no===no})[0]}
  /* Mohamed 2026-12-05: Friday is the weekly day off and is not taken from the leave; Saturday is a workday */
  function span(a,b){for(var n=0,t=Date.parse(a),e=Date.parse(b);t<=e;t+=864e5)if(new Date(t).getUTCDay()!==5)n++;return n}
  function nowAt(){return TODAY+" "+new Date().toTimeString().slice(0,5)}

  /* «طلب جديد»: a native modal <dialog> (focus stays inside, Esc and the backdrop close it, the page behind is inert).
     Typing never rebuilds it: only the figure under the fields and the error lines change. */
  var F=null,dlg=null,dirty=false;
  /* date and time fields (design pass 2026-11-30, «التصميم سيء»): the native picker stays (keyboard, mobile wheels), but the
     field shows the value in Arabic («14 ديسمبر», «2:00 م») instead of the browser's mm/dd/yyyy, and a press anywhere opens it */
  function pick(id,name,label,type,desc,min){
    return '<div class="v2r-f"><label class="v2r-lb" for="'+id+'">'+label+'</label><div class="v2r-pick" data-pick="'+id+'">'+(type==="date"?IC.leave:IC.clock)+
      '<span class="v2r-pv v2r-ph" id="'+id+'-v">'+(type==="date"?"اختر التاريخ":"اختر الوقت")+'</span><input type="'+type+'" id="'+id+'" name="'+name+'"'+(min?' min="'+min+'"':"")+' aria-describedby="'+desc+'"></div></div>'}
  function shown(i){var v=dlg.querySelector("#"+i.id+"-v");if(!v)return;v.classList.toggle("v2r-ph",!i.value);
    v.innerHTML=i.value?(i.type==="date"?dmy(i.value):t12(i.value)):(i.type==="date"?"اختر التاريخ":"اختر الوقت")}
  function fields(){var f=F;
    return f.type==="إجازة"?
      '<fieldset class="v2r-f"><legend class="v2r-lb">نوع الإجازة</legend><div class="v2r-chips">'+LEAVE.map(function(k){return '<label><input type="radio" name="kind" value="'+k+'"'+(f.kind===k?" checked":"")+"><span>"+k+"</span></label>"}).join("")+"</div></fieldset>"+
      '<div class="v2r-two">'+pick("v2r-from","from","من","date","v2r-e-dates",TODAY)+pick("v2r-to","to","إلى","date","v2r-e-dates",TODAY)+"</div>"+
      '<p class="v2r-calc" id="v2r-calc" aria-live="polite"></p><p class="v2r-err" id="v2r-e-dates" role="alert"></p>':
      f.type==="سلفة"?
      '<div class="v2r-two"><div class="v2r-f"><label class="v2r-lb" for="v2r-amt">المبلغ (ر.ع)</label><input type="number" id="v2r-amt" name="amount" dir="ltr" inputmode="numeric" min="1" step="1" aria-describedby="v2r-e-amount"></div><div class="v2r-f"><label class="v2r-lb" for="v2r-mon">عدد الأشهر</label><input type="number" id="v2r-mon" name="months" dir="ltr" inputmode="numeric" min="1" max="12" step="1" aria-describedby="v2r-e-amount"></div></div>'+
      '<p class="v2r-calc" id="v2r-calc" aria-live="polite"></p><p class="v2r-err" id="v2r-e-amount" role="alert"></p>':
      '<div class="v2r-two">'+pick("v2r-date","date","التاريخ","date","v2r-e-when",TODAY)+pick("v2r-time","time","وقت الانصراف","time","v2r-e-when")+"</div>"+
      '<p class="v2r-err" id="v2r-e-when" role="alert"></p>'}
  function body(){return '<header><h2 id="v2r-dt">طلب جديد</h2><button type="button" class="v2r-x" data-act="close" aria-label="إغلاق">'+IC.x+"</button></header>"+
      '<fieldset class="v2r-seg"><legend class="v2r-vh">نوع الطلب</legend>'+KINDS.map(function(k){return '<label><input type="radio" name="type" value="'+k+'"'+(F.type===k?" checked":"")+"><span>"+KI[k]+k+"</span></label>"}).join("")+"</fieldset>"+
      '<div id="v2r-fields">'+fields()+"</div>"+
      '<div class="v2r-f"><label class="v2r-lb" for="v2r-why">السبب</label><textarea id="v2r-why" name="why" rows="3" maxlength="500" aria-describedby="v2r-e-why"></textarea><p class="v2r-err" id="v2r-e-why" role="alert"></p></div>'+
      '<p class="v2r-hint" id="v2r-hint"></p><div class="v2r-leave" id="v2r-leave" hidden><span>لم يُقدَّم الطلب بعد. هل تريد إغلاقه دون تقديمه؟</span><button type="button" class="v2r-ghost" data-act="discard">إغلاق دون تقديم</button><button type="button" class="v2r-btn" data-act="stay">متابعة الطلب</button></div>'+
      '<footer><button type="button" class="v2r-btn" data-act="submit">تقديم الطلب</button><button type="button" class="v2r-ghost" data-act="close">إلغاء</button></footer>'}
  function calc(){var f=F,el=dlg.querySelector("#v2r-calc"),t="",short=false;
    if(f.type==="إجازة"&&f.from&&f.to&&f.to>=f.from){f.days=span(f.from,f.to);short=f.kind==="سنوية"&&f.days>free();
      t=!f.days?"يوم الجمعة عطلة ولا يُحتسب من الإجازة.":days(f.days)+(f.kind==="سنوية"?" · "+(short?"الرصيد لا يكفي (المتاح "+after(free())+")":"الرصيد بعد الطلب: "+after(free()-f.days)):"")}
    else if(f.type==="إجازة")f.days=0;
    if(f.type==="سلفة"&&f.amount>0&&f.months>0&&f.months<=12&&f.months%1===0)t="القسط الشهري: "+omr(inst(f))+" لمدة "+(f.months===2?"شهرين":months(f.months));
    if(el){el.innerHTML=t;el.classList.toggle("v2r-short",short)}
    dlg.querySelector("#v2r-hint").textContent=(f.type==="سلفة"?"يمرّ الطلب على الموارد البشرية.":"يمرّ الطلب على المدير المباشر.")+" ستصلك رسالة واتساب عند القرار."}
  function check(f){var e={};
    if(f.type==="إجازة"){if(!f.from||!f.to)e.dates="اختر تاريخ البداية والنهاية.";else if(f.from<TODAY)e.dates="لا يمكن طلب إجازة بتاريخ مضى.";else if(f.to<f.from)e.dates="تاريخ النهاية قبل تاريخ البداية.";else if(!span(f.from,f.to))e.dates="الفترة المختارة يوم جمعة، وهو عطلة. اختر أيام عمل.";else if(f.kind==="سنوية"&&f.days>free())e.dates="الرصيد لا يكفي لهذه المدة.";
      /* QA2 EXP-21: no two leaves on the same day; a cancelled or rejected one frees its days */
      else{var o=MINE.filter(function(r){return r.type==="إجازة"&&r.st!=="ملغى"&&r.st!=="مرفوض"&&r.d.from<=f.to&&f.from<=r.d.to})[0];
        if(o)e.dates="لديك طلب إجازة "+o.no+" يشمل بعض هذه الأيام ("+range(o.d.from,o.d.to)+"). اختر أيامًا لا تتداخل معه."}}
    else if(f.type==="سلفة"){if(!(f.amount>=1)||f.amount%1)e.amount="أدخل المبلغ بالريال دون كسور.";else if(!(f.months>=1&&f.months<=12)||f.months%1)e.amount="عدد الأشهر من 1 إلى 12.";
      /* one open advance at a time: the «طلب سلفة» button is off, but the type can also be switched inside the form */
      else if(MINE.some(function(r){return r.type==="سلفة"&&r.st==="قيد الإجراء"}))e.amount="لديك سلفة قيد المراجعة، ويمكنك طلب سلفة جديدة بعد البتّ فيها."}
    else if(!f.date||!f.time)e.when="اختر التاريخ ووقت الانصراف.";else if(f.date<TODAY)e.when="لا يمكن طلب انصراف بتاريخ مضى.";
    if(!f.why||f.why.trim().length<5)e.why=f.why&&f.why.trim()?"اكتب سببًا أوضح: 5 أحرف على الأقل.":"اكتب سبب الطلب.";return e}
  console.assert(span("2026-12-14","2026-12-18")===4&&span("2026-12-18","2026-12-18")===0&&span("2026-12-19","2026-12-19")===1&&check({type:"سلفة",amount:10.5,months:2,why:"سبب الطلب"}).amount&&check({type:"سلفة",amount:100,months:13,why:"سبب الطلب"}).amount&&check({type:"إجازة",kind:"سنوية",from:"2026-11-01",to:"2026-11-02",days:2,why:"سبب الطلب"}).dates);
  console.assert(ROLE==="new"||/[?&]reqs=0/.test(q)||/REQ-1052/.test(check({type:"إجازة",kind:"طارئة",from:"2026-12-18",to:"2026-12-20",days:3,why:"سبب الطلب"}).dates||"")); /* overlaps the sample REQ-1052 (14–18 Dec) */
  function showErr(e){["dates","amount","when","why"].forEach(function(k){var p=dlg.querySelector("#v2r-e-"+k);if(!p)return;p.textContent=e[k]||"";
      [].forEach.call(dlg.querySelectorAll('[aria-describedby="v2r-e-'+k+'"]'),function(i){if(e[k])i.setAttribute("aria-invalid","true");else i.removeAttribute("aria-invalid")})})}
  var opener="v2r-new-0";
  function openForm(k,id){F={type:k||"إجازة",kind:"سنوية"};dirty=false;opener=id||opener;
    dlg=document.createElement("dialog");dlg.className="v2r-dlg";dlg.setAttribute("aria-labelledby","v2r-dt");dlg.innerHTML=body();document.body.appendChild(dlg);
    document.documentElement.classList.add("v2r-lock");dlg.showModal();calc();dlg.querySelector('input[name="type"]:checked').focus();
    dlg.addEventListener("input",function(e){var t=e.target;if(!t.name)return;dirty=true;
      if(t.name==="type"){F={type:t.value,kind:"سنوية",why:F.why};dlg.querySelector("#v2r-fields").innerHTML=fields();showErr({});calc();return}
      F[t.name]=t.type==="number"?(t.value===""?NaN:+t.value):t.value;
      if(t.type==="date"||t.type==="time")shown(t);
      if(t.name==="from"){var to=dlg.querySelector("#v2r-to");if(to)to.min=t.value||TODAY}
      calc()});
    dlg.addEventListener("cancel",function(e){e.preventDefault();ask()});
    dlg.addEventListener("click",function(e){if(e.target===dlg)return ask();
      var p=e.target.closest("[data-pick]");if(p){var pi=p.querySelector("input");pi.focus();try{pi.showPicker()}catch(_){}return}
      var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act;
      if(a==="close")return ask();if(a==="discard")return closeForm();if(a==="stay"){dlg.querySelector("#v2r-leave").hidden=true;return dlg.querySelector("#v2r-why").focus()}
      if(a==="submit")submit()})}
  function ask(){if(!dirty)return closeForm();var l=dlg.querySelector("#v2r-leave");l.hidden=false;l.querySelector('[data-act="stay"]').focus()}
  function closeForm(focusId){dlg.close();dlg.remove();dlg=null;F=null;document.documentElement.classList.remove("v2r-lock");var el=document.getElementById(focusId||opener);if(el)el.focus()}
  function submit(){var e=check(F);showErr(e);var k=Object.keys(e)[0];
    if(k){var i=dlg.querySelector('[aria-describedby="v2r-e-'+k+'"]');if(i)i.focus();return}
    var f=F,nr={no:"REQ-"+(NEXT++),type:f.type,at:nowAt(),st:"قيد الإجراء",why:f.why.trim(),
      d:f.type==="إجازة"?{kind:f.kind,from:f.from,to:f.to,days:f.days}:f.type==="سلفة"?{amount:f.amount,months:f.months}:{date:f.date,time:f.time}};
    MINE.unshift(nr);S.open=nr.no;render();closeForm("v2r-o-"+nr.no);
    toast("قُدّم طلبك "+nr.no+"، وهو الآن "+waiting(nr)+".",function(){MINE=MINE.filter(function(x){return x!==nr});S.open=null})}

  sec.addEventListener("input",function(e){var t=e.target;if(t.dataset.note)S.note[t.dataset.note]=t.value});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act,no=b.dataset.no,r;
    if(a==="sheet"){S.sheet=b.dataset.v;S.open=null;render();var h=document.getElementById("v2r-sh-t");if(h){h.tabIndex=-1;h.focus()}return}
    if(a==="unsheet"){S.sheet=null;render();var wb=document.getElementById("v2r-wb");if(wb)wb.focus();return}
    if(a==="seen"){var x=OTHERS.concat(TEAM,HRQ).filter(function(r){return r.no===b.dataset.no})[0];if(x)x.seen=nowAt();render();
      if(!e.detail){var n=document.querySelector(".v2r-seen,[data-act=seen]")||document.getElementById("v2r-sh-t");if(n)n.focus()}return} /* keyboard only: a mouse click leaves no outline behind */
    if(a==="kind"){S.kind=b.dataset.v;render();var k=document.querySelector('[data-act=kind][data-v="'+S.kind+'"]');if(k)k.focus();return}
    if(a==="open"){S.open=S.open===no?null:no;return render()}
    if(a==="new")return openForm(b.dataset.k,b.id);
    if(a==="cancel"){r=find(no);r.st="ملغى";r.cancelAt=nowAt();render();document.getElementById("v2r-o-"+no).focus();
      return toast("أُلغي الطلب "+no+".",function(){r.st="قيد الإجراء";delete r.cancelAt})}
    if(a==="rejask"){S.rej[no]=1;render();return document.getElementById("v2r-n-"+no).focus()}
    if(a==="rejback"){delete S.rej[no];delete S.err[no];render();return document.getElementById("v2r-rj-"+no).focus()}
    if(a==="approve"||a==="reject"){r=find(no);var note=a==="reject"?(S.note[no]||"").trim():"";
      if(a==="reject"&&!note){S.err[no]="اكتب سبب الرفض؛ يظهر للموظف.";render();var n=document.getElementById("v2r-n-"+no);if(n)n.focus();return}
      delete S.err[no];delete S.rej[no];var hr=r.type==="سلفة",dec={ok:a==="approve",at:nowAt(),note:note||undefined},mode=hr?"hr":"team";
      if(hr)r.hr=dec;else r.lead=dec;r.st=dec.ok?"معتمد":"مرفوض";
      S.open=null;render();var nx=(hr?HRQ:TEAM).filter(function(x){return mine4(x,mode)})[0],fe=document.getElementById("v2r-o-"+(nx?nx.no:no));if(fe)fe.focus();
      return toast(a==="approve"?(hr?"اعتمدت سلفة "+r.name+"، وأُرسل إشعار بالقرار.":"وافقت على طلب "+r.name+"، وأُرسل إشعار بالقرار."):"رفضت طلب "+r.name+"، وأُرسل السبب مع القرار.",
        function(){if(hr)delete r.hr;else delete r.lead;r.st="قيد الإجراء"})}});
})();
