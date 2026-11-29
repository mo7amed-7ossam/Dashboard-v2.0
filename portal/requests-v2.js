/* «طلباتي» (v2/requests.html) — the employee's side of the dashboard's requests page (requests.html there, 2026-11-23).
   Mohamed 2026-11-30: «تضيف الصفحات و الافكار الجديده اللى اسسنلها فى الداشبورد». Rules carried from the dashboard:
   - three kinds: إجازة (kind, from–to, days against the balance), سلفة (amount, months → monthly instalment), انصراف مبكر (date, time); a reason for all;
   - path: تقديم → المدير المباشر (leader of the employee's department) → الموارد البشرية for advances only;
   - statuses: قيد الإجراء (shown as «بانتظار المدير المباشر» / «بانتظار الموارد البشرية»), معتمد, مرفوض, ملغى; a rejection carries a note;
   - the direct manager decides in the portal: «طلبات فريقي» appears only to a department leader.
   Test states: ?reqs=0 (none) · ?reqs=long · ?lead=0 (not a leader: no team tab).
   APEX: a requests table {no, employee, type, details (json), reason, status, created} + one decision row per step {step, ok, note, by, at};
   the leave balance comes from HR (no source in the DB yet). Not in the DB today: nothing here exists on Live (page 10 is «قريبًا»). */
(function(){
  var sec=document.querySelector('[data-sb="requests"]');if(!sec)return;
  var q=location.search,BAL=14,
    MINE=[
      {no:"REQ-1052",type:"إجازة",at:"2026-11-29 09:40",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-14",to:"2026-12-18",days:5},why:"سفر عائلي إلى صلالة."},
      {no:"REQ-1049",type:"سلفة",at:"2026-11-24 11:05",st:"قيد الإجراء",d:{amount:400,months:4},why:"رسوم دراسية للأبناء.",lead:{ok:true,at:"2026-11-24 15:20"}},
      {no:"REQ-1043",type:"إجازة",at:"2026-11-16 11:20",st:"معتمد",d:{kind:"سنوية",from:"2026-11-26",to:"2026-11-27",days:2},why:"ظرف شخصي.",lead:{ok:true,at:"2026-11-16 14:02"}},
      {no:"REQ-1038",type:"انصراف مبكر",at:"2026-11-09 08:30",st:"معتمد",d:{date:"2026-11-09",time:"13:00"},why:"موعد في المستشفى.",lead:{ok:true,at:"2026-11-09 08:55"}},
      {no:"REQ-1031",type:"سلفة",at:"2026-10-28 10:10",st:"مرفوض",d:{amount:900,months:3},why:"صيانة السيارة.",lead:{ok:true,at:"2026-10-28 13:00"},hr:{ok:false,at:"2026-10-29 09:15",note:"المبلغ يتجاوز الحد المسموح به، ويمكن تقديم طلب بمبلغ أقل."}},
      {no:"REQ-1027",type:"إجازة",at:"2026-10-20 16:00",st:"ملغى",d:{kind:"طارئة",from:"2026-10-21",to:"2026-10-21",days:1},why:"ظرف عائلي."}],
    TEAM=[
      {no:"REQ-1051",name:"عمر فاروق",type:"إجازة",at:"2026-11-28 13:25",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-07",to:"2026-12-09",days:3,bal:11},why:"حضور زفاف أحد الأقارب."},
      {no:"REQ-1050",name:"ريم البلوشي",type:"انصراف مبكر",at:"2026-11-28 08:10",st:"قيد الإجراء",d:{date:"2026-11-30",time:"14:00"},why:"مراجعة جهة حكومية."},
      {no:"REQ-1045",name:"عمر فاروق",type:"سلفة",at:"2026-11-19 10:00",st:"معتمد",d:{amount:250,months:2},why:"مصاريف طارئة.",lead:{ok:true,at:"2026-11-19 12:30"},hr:{ok:true,at:"2026-11-20 09:00"}}],
    LEAD=!/[?&]lead=0/.test(q),TODAY="2026-11-30";
  if(/[?&]reqs=0/.test(q)){MINE=[];TEAM=[]}
  if(/[?&]reqs=long/.test(q))MINE.unshift({no:"REQ-1053",type:"إجازة",at:"2026-11-30 07:50",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-20",to:"2027-01-03",days:15},why:"إجازة سنوية طويلة لزيارة الأهل خارج السلطنة، مع ترتيب تسليم المهام الجارية لزميل من الفريق نفسه قبل السفر بأسبوع كامل."});
  var KINDS=["إجازة","سلفة","انصراف مبكر"],LEAVE=["سنوية","مرضية","طارئة"];
  var S={tab:"mine",open:null,form:null,err:{},note:{},undo:null};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={plus:I('<path d="M12 5v14M5 12h14"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),
    leave:I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),cash:I('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9v.01M17 15v.01"/>'),
    exit:I('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>'),chev:I('<path d="m6 9 6 6 6-6"/>')};
  var KI={"إجازة":IC.leave,"سلفة":IC.cash,"انصراف مبكر":IC.exit};
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dmy(s){var p=String(s).slice(0,10).split("-");return +p[2]+" "+MON[+p[1]-1]+(p[0]!==TODAY.slice(0,4)?" "+p[0]:"")}
  function t12(t){var p=t.split(":"),h=+p[0];return ((h+11)%12+1)+":"+p[1]+(h<12?" ص":" م")}
  function days(n){return n===1?"يوم واحد":n===2?"يومان":n<=10?n+" أيام":n+" يومًا"}
  function months(n){return n===1?"شهر واحد":n===2?"شهران":n<=10?n+" أشهر":n+" شهرًا"}
  function ago(at){var d=Math.round((Date.parse(TODAY)-Date.parse(at.slice(0,10)))/864e5);return d<=0?"اليوم":d===1?"منذ يوم":d===2?"منذ يومين":d<=10?"منذ "+d+" أيام":"منذ "+d+" يومًا"}
  function omr(n){return '<bdi dir="ltr">'+n+"</bdi> ر.ع"}
  console.assert(days(1)==="يوم واحد"&&days(5)==="5 أيام"&&days(11)==="11 يومًا"&&dmy("2026-12-14")==="14 ديسمبر"&&t12("13:00")==="1:00 م"&&ago("2026-11-28 08:10")==="منذ يومين");
  function sum(r){var d=r.d;return r.type==="إجازة"?"إجازة "+d.kind+" · "+(d.from===d.to?dmy(d.from):dmy(d.from)+" – "+dmy(d.to))+" · "+days(d.days):
    r.type==="سلفة"?"سلفة "+omr(d.amount)+" على "+months(d.months)+" · القسط "+omr(Math.round(d.amount/d.months*1000)/1000):"انصراف مبكر · "+dmy(d.date)+" · الساعة "+t12(d.time)}
  /* where a request stands: the step that waits, or the outcome */
  function waiting(r){return r.st!=="قيد الإجراء"?"":!r.lead?"بانتظار المدير المباشر":(r.type==="سلفة"&&!r.hr)?"بانتظار الموارد البشرية":""}
  function stLabel(r){return waiting(r)||r.st}
  function stCls(r){return r.st==="معتمد"?"ok":r.st==="مرفوض"?"bad":r.st==="ملغى"?"off":"wait"}
  function path(r,who){var cancelled=r.st==="ملغى",steps=[["تقديم الطلب",who||"أنت",{ok:true,at:r.at,txt:cancelled?"ألغاه الموظف":"قُدّم"}],["المدير المباشر","",r.lead]];
    if(r.type==="سلفة")steps.push(["الموارد البشرية","",r.hr]);
    var reached=true;
    return '<ol class="v2r-path">'+steps.map(function(s,i){var dec=s[2],cls,txt;
      if(i===0){cls=cancelled?"off":"done";txt=dec.txt}
      else{cls=dec?(dec.ok?"done":"bad"):(reached&&!cancelled&&r.st==="قيد الإجراء")?"now":"off";txt=dec?(dec.ok?"وافق":"رفض"):cls==="now"?"بانتظار القرار":cancelled?"لم يصل إليه":"لم يحن دوره";
        if(!dec)reached=false}
      return '<li class="v2r-'+cls+'"><i></i><div><b>'+s[0]+"</b>"+(dec&&dec.note?'<p class="v2r-note">'+esc(dec.note)+"</p>":"")+'</div><span><em>'+txt+"</em>"+(dec&&dec.at?"<small>"+dmy(dec.at)+' · <bdi dir="ltr">'+t12(dec.at.slice(11,16))+"</bdi></small>":"")+"</span></li>"}).join("")+"</ol>"}
  function card(r,team){var open=S.open===r.no,ws=waiting(r);
    return '<li class="v2r-item'+(open?" v2r-open":"")+'"><button type="button" class="v2r-row" data-act="open" data-no="'+r.no+'" aria-expanded="'+open+'">'+
      (team?'<span class="v2r-ki v2r-av" aria-hidden="true">'+esc(r.name.charAt(0))+"</span>":'<span class="v2r-ki">'+KI[r.type]+"</span>")+'<span class="v2r-main">'+(team?'<b>'+esc(r.name)+"</b>":"")+'<span class="v2r-t">'+sum(r)+'</span><small><bdi dir="ltr">'+r.no+"</bdi> · "+ago(r.at)+"</small></span>"+
      '<span class="v2r-st v2r-st-'+stCls(r)+'">'+stLabel(r)+"</span>"+IC.chev+"</button>"+
      (open?'<div class="v2r-det"><p class="v2r-why"><span>السبب</span>'+esc(r.why)+"</p>"+(team&&r.d.bal!=null?'<p class="v2r-why"><span>رصيده من الإجازات</span>'+days(r.d.bal)+"</p>":"")+path(r,team?r.name:"")+
        (team&&ws==="بانتظار المدير المباشر"?decide(r):!team&&r.st==="قيد الإجراء"&&!r.lead?'<div class="v2r-acts"><button type="button" class="v2r-ghost" data-act="cancel" data-no="'+r.no+'">إلغاء الطلب</button></div>':"")+"</div>":"")+"</li>"}
  function decide(r){var e=S.err[r.no];
    return '<div class="v2r-dec"><label for="v2r-n-'+r.no+'">ملاحظة <small>مطلوبة عند الرفض</small></label><textarea id="v2r-n-'+r.no+'" rows="2" data-note="'+r.no+'"'+(e?' aria-invalid="true"':"")+">"+esc(S.note[r.no]||"")+"</textarea>"+
      (e?'<p class="v2r-err" role="alert">'+e+"</p>":"")+'<div class="v2r-acts"><button type="button" class="v2r-btn" data-act="approve" data-no="'+r.no+'">'+IC.ok+'موافقة</button><button type="button" class="v2r-ghost v2r-danger" data-act="reject" data-no="'+r.no+'">رفض</button></div></div>'}
  function group(title,list,team){return list.length?'<h3 class="v2r-h">'+title+" <small>"+list.length+'</small></h3><ul class="v2r-list">'+list.map(function(r){return card(r,team)}).join("")+"</ul>":""}
  function nil(t,s){return '<div class="v2r-nil"><span>'+IC.leave+"</span><b>"+t+"</b><p>"+s+"</p></div>"}
  function mine(){var open=MINE.filter(function(r){return r.st==="قيد الإجراء"}),past=MINE.filter(function(r){return r.st!=="قيد الإجراء"});
    return MINE.length?group("قيد الإجراء",open)+group("الطلبات السابقة",past):nil("لا توجد طلبات بعد","الطلبات التي تقدّمها تظهر هنا مع حالتها ومسار اعتمادها.")}
  function team(){var open=TEAM.filter(function(r){return waiting(r)==="بانتظار المدير المباشر"}),rest=TEAM.filter(function(r){return waiting(r)!=="بانتظار المدير المباشر"});
    return TEAM.length?group("بانتظار قرارك",open,1)+group("قرارات سابقة",rest,1):nil("لا توجد طلبات من فريقك","طلبات أعضاء فريقك تصل إليك هنا لتوافق عليها أو ترفضها.")}

  function form(){var f=S.form,e=S.err;if(!f)return "";
    var body=f.type==="إجازة"?
      '<div class="v2r-f"><span class="v2r-lb">نوع الإجازة</span><div class="v2r-chips">'+LEAVE.map(function(k){return '<label><input type="radio" name="kind" value="'+k+'"'+(f.kind===k?" checked":"")+"><span>"+k+"</span></label>"}).join("")+"</div></div>"+
      '<div class="v2r-two"><div class="v2r-f"><label class="v2r-lb" for="v2r-from">من</label><input type="date" id="v2r-from" name="from" value="'+(f.from||"")+'" min="'+TODAY+'"></div><div class="v2r-f"><label class="v2r-lb" for="v2r-to">إلى</label><input type="date" id="v2r-to" name="to" value="'+(f.to||"")+'" min="'+(f.from||TODAY)+'"></div></div>'+
      (f.days?'<p class="v2r-calc'+(f.kind==="سنوية"&&f.days>BAL?" v2r-short":"")+'">'+days(f.days)+(f.kind==="سنوية"?" · "+(f.days>BAL?"الرصيد لا يكفي (المتاح "+days(BAL)+")":"الرصيد بعد الطلب: "+days(BAL-f.days)):"")+"</p>":"")+(e.dates?'<p class="v2r-err" role="alert">'+e.dates+"</p>":""):
      f.type==="سلفة"?
      '<div class="v2r-two"><div class="v2r-f"><label class="v2r-lb" for="v2r-amt">المبلغ (ر.ع)</label><input type="number" id="v2r-amt" name="amount" dir="ltr" min="1" step="1" value="'+(f.amount||"")+'"></div><div class="v2r-f"><label class="v2r-lb" for="v2r-mon">عدد الأشهر</label><input type="number" id="v2r-mon" name="months" dir="ltr" min="1" max="12" value="'+(f.months||"")+'"></div></div>'+
      (f.amount>0&&f.months>0?'<p class="v2r-calc">القسط الشهري: '+omr(Math.round(f.amount/f.months*1000)/1000)+" لمدة "+months(+f.months)+"</p>":"")+(e.amount?'<p class="v2r-err" role="alert">'+e.amount+"</p>":""):
      '<div class="v2r-two"><div class="v2r-f"><label class="v2r-lb" for="v2r-date">التاريخ</label><input type="date" id="v2r-date" name="date" value="'+(f.date||"")+'" min="'+TODAY+'"></div><div class="v2r-f"><label class="v2r-lb" for="v2r-time">وقت الانصراف</label><input type="time" id="v2r-time" name="time" value="'+(f.time||"")+'"></div></div>'+(e.when?'<p class="v2r-err" role="alert">'+e.when+"</p>":"");
    return '<div class="v2r-shade" data-act="close"></div><section class="v2r-dlg" role="dialog" aria-modal="true" aria-labelledby="v2r-dt"><header><h2 id="v2r-dt">طلب جديد</h2><button type="button" class="v2r-x" data-act="close" aria-label="إغلاق">'+IC.x+"</button></header>"+
      '<div class="v2r-seg" role="radiogroup" aria-label="نوع الطلب">'+KINDS.map(function(k){return '<label><input type="radio" name="type" value="'+k+'"'+(f.type===k?" checked":"")+"><span>"+KI[k]+k+"</span></label>"}).join("")+"</div>"+body+
      '<div class="v2r-f"><label class="v2r-lb" for="v2r-why">السبب</label><textarea id="v2r-why" name="why" rows="3" maxlength="500"'+(e.why?' aria-invalid="true"':"")+">"+esc(f.why||"")+"</textarea>"+(e.why?'<p class="v2r-err" role="alert">'+e.why+"</p>":"")+"</div>"+
      '<p class="v2r-hint">'+(f.type==="سلفة"?"يمرّ الطلب على المدير المباشر ثم الموارد البشرية.":"يمرّ الطلب على المدير المباشر.")+" ستصلك رسالة واتساب عند القرار.</p>"+
      '<footer><button type="button" class="v2r-btn" data-act="submit">تقديم الطلب</button><button type="button" class="v2r-ghost" data-act="close">إلغاء</button></footer></section>'}

  function render(){var y=scrollY,f=document.activeElement&&document.activeElement.id;
    var open=MINE.filter(function(r){return r.st==="قيد الإجراء"}).length,tw=TEAM.filter(function(r){return waiting(r)==="بانتظار المدير المباشر"}).length;
    sec.innerHTML='<div class="v2r-top"><dl class="v2r-figs"><div><dt>رصيد الإجازة السنوية</dt><dd>'+days(BAL)+"</dd></div><div><dt>قيد الإجراء</dt><dd>"+open+"</dd></div>"+(LEAD?"<div><dt>بانتظار قرارك</dt><dd>"+tw+"</dd></div>":"")+"</dl>"+
      '<button type="button" class="v2r-btn" data-act="new">'+IC.plus+"طلب جديد</button></div>"+
      (LEAD?'<nav class="v2r-tabs" role="tablist"><button type="button" role="tab" data-act="tab" data-t="mine" aria-selected="'+(S.tab==="mine")+'">طلباتي</button><button type="button" role="tab" data-act="tab" data-t="team" aria-selected="'+(S.tab==="team")+'">طلبات فريقي'+(tw?" <i>"+tw+"</i>":"")+"</button></nav>":"")+
      '<div class="v2r-body">'+(S.tab==="team"&&LEAD?team():mine())+"</div>"+form();
    scrollTo(0,y);if(f){var el=document.getElementById(f);if(el)el.focus()}}
  render();

  function toast(m,undo){var t=document.getElementById("v2r-toast")||document.createElement("div");t.id="v2r-toast";t.className="v2r-toast";t.setAttribute("role","status");
    t.innerHTML="<span>"+m+"</span>"+(undo?'<button type="button">تراجع</button>':"");document.body.appendChild(t);
    if(undo)t.querySelector("button").onclick=function(){undo();render();t.remove()};clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},6000)}
  function find(no){return MINE.concat(TEAM).filter(function(r){return r.no===no})[0]}
  function check(f){var e={};
    if(f.type==="إجازة"){if(!f.from||!f.to)e.dates="اختر تاريخ البداية والنهاية.";else if(f.to<f.from)e.dates="تاريخ النهاية قبل تاريخ البداية.";else if(f.kind==="سنوية"&&f.days>BAL)e.dates="الرصيد لا يكفي لهذه المدة."}
    else if(f.type==="سلفة"){if(!(f.amount>0)||!(f.months>0))e.amount="أدخل المبلغ وعدد الأشهر."}
    else if(!f.date||!f.time)e.when="اختر التاريخ ووقت الانصراف.";
    if(!f.why||f.why.trim().length<5)e.why="اكتب سبب الطلب.";return e}
  function span(a,b){return Math.round((Date.parse(b)-Date.parse(a))/864e5)+1}
  console.assert(span("2026-12-14","2026-12-18")===5&&check({type:"سلفة",amount:0,months:2,why:"سبب الطلب"}).amount);

  sec.addEventListener("input",function(e){var t=e.target,f=S.form;
    if(t.dataset.note){S.note[t.dataset.note]=t.value;return}
    if(!f||!t.name)return;f[t.name]=t.type==="number"?+t.value:t.value;
    if(f.type==="إجازة"&&f.from&&f.to&&f.to>=f.from)f.days=span(f.from,f.to);else if(t.name==="from"||t.name==="to")f.days=0;
    if(t.name!=="why"||S.err.why){S.err={};render()}});
  sec.addEventListener("change",function(e){var t=e.target,f=S.form;if(!f)return;
    if(t.name==="type"){S.form={type:t.value,kind:"سنوية",why:f.why};S.err={};render()}else if(t.name==="kind"){f.kind=t.value;render()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&S.form){S.form=null;render()}});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act,no=b.dataset.no,r;
    if(a==="tab"){S.tab=b.dataset.t;S.open=null;return render()}
    if(a==="open"){S.open=S.open===no?null:no;return render()}
    if(a==="new"){S.form={type:"إجازة",kind:"سنوية"};S.err={};render();var s=sec.querySelector('.v2r-seg input:checked');if(s&&innerWidth>700)s.focus();return}
    if(a==="close"){S.form=null;return render()}
    if(a==="submit"){var f=S.form;S.err=check(f);if(Object.keys(S.err).length)return render();
      var nr={no:"REQ-"+(Math.max.apply(null,MINE.concat(TEAM).map(function(x){return +x.no.slice(4)}).concat([1052]))+1),type:f.type,at:TODAY+" "+new Date().toTimeString().slice(0,5),st:"قيد الإجراء",why:f.why.trim(),
        d:f.type==="إجازة"?{kind:f.kind,from:f.from,to:f.to,days:f.days}:f.type==="سلفة"?{amount:+f.amount,months:+f.months}:{date:f.date,time:f.time}};
      MINE.unshift(nr);S.form=null;S.tab="mine";S.open=nr.no;render();
      return toast("قُدّم طلبك "+nr.no+"، وهو الآن بانتظار المدير المباشر.",function(){MINE.shift();S.open=null})}
    if(a==="cancel"){r=find(no);r.st="ملغى";render();return toast("أُلغي الطلب "+no+".",function(){r.st="قيد الإجراء"})}
    if(a==="approve"||a==="reject"){r=find(no);var note=(S.note[no]||"").trim();
      if(a==="reject"&&!note){S.err[no]="اكتب سبب الرفض؛ يظهر للموظف.";render();var n=document.getElementById("v2r-n-"+no);if(n)n.focus();return}
      delete S.err[no];r.lead={ok:a==="approve",at:TODAY+" "+new Date().toTimeString().slice(0,5),note:note||undefined};
      if(a==="reject")r.st="مرفوض";else if(r.type!=="سلفة")r.st="معتمد";
      S.open=null;render();
      return toast(a==="approve"?(r.type==="سلفة"?"وافقت على طلب "+r.name+"، وانتقل إلى الموارد البشرية.":"وافقت على طلب "+r.name+". سيصله إشعار بالقرار."):"رفضت طلب "+r.name+". سيصله السبب مع القرار.",
        function(){delete r.lead;r.st="قيد الإجراء"})}});
})();
