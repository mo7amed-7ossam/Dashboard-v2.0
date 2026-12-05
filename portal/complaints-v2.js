/* «الشكاوى والمقترحات»: the employee's side (v2/complaints.html). Mohamed 2026-11-29: «هنضيف شاشة الشكاوى و المقترحات».
   The dashboard's page (complaints.html there, decided 2026-11-23) fixes the rules this follows:
   - a message is a complaint or a suggestion, has a category, and is anonymous unless the sender adds their name;
   - the sender keeps a follow-up code SH-xxxx; the status (جديدة / قيد المراجعة / مغلقة) and HR's reply are read by it;
   - nothing links an anonymous message to the person, so the codes sent from this device are kept on this device only.
   Test states from the address: ?mine=0 (nothing sent yet) · ?code=SH-4796 (opens that message).
   APEX: a complaints table {code, kind, cat, text, sender NULL unless named, status, reply, created}; the code is the only
   way back to a message; «رسائلي» stays in the browser (localStorage), never on the server for an anonymous one. */
(function(){
  var sec=document.querySelector('[data-sb="complaints"]');if(!sec)return;
  var CATS=["بيئة العمل","الإدارة","الرواتب والمستحقات","الزملاء","أخرى"],MIN=20,MAX=1000;
  /* the same messages the dashboard shows (ui.js COMPL), as the server would answer a code */
  var DB={
    "SH-4796":{kind:"شكوى",cat:"الزملاء",at:"11 نوفمبر 2026",st:"قيد المراجعة",x:"أحد الزملاء يتحدث مع العملاء بأسلوب غير لائق أمام بقية الفريق.",reply:"وصلت شكواك ونتابعها مع مدير الفرع. شكرًا لتنبيهك."},
    "SH-4770":{kind:"شكوى",cat:"بيئة العمل",at:"3 نوفمبر 2026",st:"مغلقة",x:"لا توجد مواقف كافية للموظفين في فرع صلالة.",reply:"تم الاتفاق مع إدارة المبنى على 6 مواقف إضافية تبدأ من 15 نوفمبر."},
    "SH-4812":{kind:"مقترح",cat:"بيئة العمل",at:"19 نوفمبر 2026",st:"جديدة",x:"أقترح تخصيص ساعة أسبوعية لتدريب فريق المبيعات على منتجات OPPEIN الجديدة قبل وصولها للمعارض.",named:1}};
  /* the rest of the dashboard's messages (ui.js COMPL), for HR's inbox; «by» only on a named message */
  DB["SH-4821"]={kind:"شكوى",cat:"بيئة العمل",at:"22 نوفمبر 2026",st:"جديدة",x:"التكييف في مكتب العذيبة معطّل منذ أسبوعين، والحرارة تجعل العمل بعد الظهر صعبًا. بلّغنا المشرف أكثر من مرة ولم يتغيّر شيء."};
  DB["SH-4817"]={kind:"شكوى",cat:"الإدارة",at:"20 نوفمبر 2026",st:"جديدة",x:"توزيع المناوبات في نهاية الأسبوع غير عادل، ونفس الأشخاص يأخذون المناوبة كل مرة."};
  DB["SH-4809"]={kind:"شكوى",cat:"الرواتب والمستحقات",at:"17 نوفمبر 2026",st:"قيد المراجعة",by:"عمر صادق",x:"عمولة شهر أكتوبر لم تُحتسب كاملة مع أن الهدف تحقق."};
  DB["SH-4812"].by="هدى الكندي";
  var STEPS=["جديدة","قيد المراجعة","مغلقة"],STX={"جديدة":"وصلت، ولم تُفتح بعد","قيد المراجعة":"تتابعها الموارد البشرية","مغلقة":"انتهت متابعتها"};
  var q=location.search,NEW=window.SB_ROLE==="new",KEY="sb-compl-mine"+(NEW?"-new":""),mine; /* a newly activated account keeps its own list, empty at first (Mohamed 2026-12-01) */
  /* mockup only: what this device sent stands in for the server's answer to its code */
  try{mine=JSON.parse(localStorage.getItem(KEY)||"null");var own=JSON.parse(localStorage.getItem(KEY+"-db")||"{}");for(var c in own)DB[c]=own[c]}catch(e){}
  if(!mine)mine=NEW?[]:["SH-4812","SH-4796","SH-4770"]; /* sample: three sent from this device */
  if(/[?&]mine=0/.test(q))mine=[];
  function save(code){try{localStorage.setItem(KEY,JSON.stringify(mine));var own=JSON.parse(localStorage.getItem(KEY+"-db")||"{}");own[code]=DB[code];localStorage.setItem(KEY+"-db",JSON.stringify(own))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={send:I('<path d="M21 3 3 10.5l7 2.5 2.5 7Z"/><path d="m10 13 4-4"/>'),copy:I('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
    lock:I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),search:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    reply:I('<path d="M4 5h16v11H8l-4 4Z"/>'),flag:I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),bulb:I('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>'),user:I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),back:I('<path d="m9 6 6 6-6 6"/>')};
  var S={kind:"شكوى",cat:"",x:"",named:false,sent:null,open:(/[?&]code=(SH-\d+)/i.exec(q)||[])[1]||null,err:""};
  if(S.open)S.open=S.open.toUpperCase();
  /* HR (role-v2.js «hr», Mohamed 2026-12-01 «ابنيه»): every decision is taken in the portal, so HR receives the messages here,
     opens one (a new one becomes «قيد المراجعة»), replies, and closes it once answered. A message sent without a name stays without one. */
  var HR=window.SB_ADMIN_IN_PORTAL&&window.SB_ROLE==="hr",H={tab:"in",f:"",sel:null,draft:"",err:""};
  function newCode(){var c;do{c="SH-"+(4830+Math.floor(Math.random()*160))}while(DB[c]);return c}

  function form(){
    if(S.sent)return '<section class="v2c-card v2c-done" aria-live="polite"><span class="v2c-okic">'+IC.ok+"</span><h2>"+(S.sent.kind==="مقترح"?"وصل مقترحك":"وصلت شكواك")+"</h2>"+
      "<p>"+(S.sent.named?"أُرسلت باسمك.":"أُرسلت دون اسمك؛ لا يظهر لأحد من أرسلها.")+" احتفظ بهذا الرمز لتتابع حالتها وتقرأ الرد.</p>"+
      '<div class="v2c-code"><bdi dir="ltr">'+S.sent.code+'</bdi><button type="button" class="v2c-ghost" data-act="copy">'+IC.copy+"نسخ الرمز</button></div>"+
      '<p class="v2c-note">حُفظ الرمز أيضًا في «رسائلي» على هذا الجهاز.</p>'+
      '<div class="v2c-row"><button type="button" class="v2c-btn" data-act="track" data-code="'+S.sent.code+'">متابعة الرسالة</button><button type="button" class="v2c-ghost" data-act="again">إرسال رسالة أخرى</button></div></section>';
    var n=S.x.trim().length;
    return '<section class="v2c-card"><h2>رسالة جديدة</h2><p class="v2c-sub">تصل إلى الموارد البشرية مباشرة. اكتب ما حدث أو ما تقترحه بوضوح.</p>'+
      '<div id="v2c-form">'+
      '<fieldset class="v2c-f"><legend>النوع</legend><div class="v2c-kinds">'+[["شكوى","مشكلة تحتاج إلى حل",IC.flag],["مقترح","فكرة تحسّن العمل",IC.bulb]].map(function(k){return '<label><input type="radio" name="kind" value="'+k[0]+'"'+(S.kind===k[0]?" checked":"")+'><span><i>'+k[2]+"</i><b>"+k[0]+"</b><small>"+k[1]+"</small></span></label>"}).join("")+"</div></fieldset>"+
      '<fieldset class="v2c-f"><legend>التصنيف</legend><div class="v2c-chips">'+CATS.map(function(c){return '<label><input type="radio" name="cat" value="'+c+'"'+(S.cat===c?" checked":"")+"><span>"+c+"</span></label>"}).join("")+"</div>"+
        (S.err==="cat"?'<p class="v2c-err" role="alert">اختر تصنيف الرسالة.</p>':"")+"</fieldset>"+
      '<div class="v2c-f"><label for="v2c-x" class="v2c-lb">'+(S.kind==="مقترح"?"مقترحك":"شكواك")+'</label><textarea id="v2c-x" name="x" rows="6" maxlength="'+MAX+'" placeholder="'+(S.kind==="مقترح"?"ما الفكرة، وكيف تفيد العمل؟":"ماذا حدث، وأين، ومنذ متى؟")+'"'+(S.err==="x"?' aria-invalid="true" aria-describedby="v2c-xe"':"")+">"+esc(S.x)+"</textarea>"+
        '<div class="v2c-cnt"><span>'+(S.err==="x"?'<b class="v2c-err" id="v2c-xe" role="alert">اكتب '+MIN+" حرفًا على الأقل.</b>":"")+'</span><small><bdi dir="ltr">'+n+" / "+MAX+"</bdi></small></div></div>"+
      '<fieldset class="v2c-f"><legend>الإرسال</legend><div class="v2c-who">'+[["0","دون اسم","لا يعرف أحد من أرسلها، والرد يصلك بالرمز فقط.",IC.lock],["1","باسمي","يظهر اسمك للموارد البشرية، فيمكنها التواصل معك.",IC.user]].map(function(o){return '<label><input type="radio" name="who" value="'+o[0]+'"'+((S.named?"1":"0")===o[0]?" checked":"")+'><span><i>'+o[3]+"</i><b>"+o[1]+"</b><small>"+o[2]+"</small></span></label>"}).join("")+"</div></fieldset>"+
      '<div class="v2c-row"><button type="button" class="v2c-btn" data-act="send">'+IC.send+"إرسال</button>"+(S.named?"":'<span class="v2c-anon">'+IC.lock+"رسالة دون اسم</span>")+"</div></div></section>"}

  function steps(st){var k=STEPS.indexOf(st);return '<ol class="v2c-steps">'+STEPS.map(function(s,i){return '<li class="'+(i<k?"v2c-past":i===k?"v2c-now":"")+'"><i></i><span>'+s+"</span></li>"}).join("")+"</ol>"}
  function one(code){var m=DB[code];
    if(!m)return '<div class="v2c-miss" role="alert">لا توجد رسالة بالرمز <bdi dir="ltr">'+esc(code)+"</bdi>. تأكد من كتابته كما وصلك.</div>";
    return '<article class="v2c-msg"><header><span class="v2c-kind v2c-k-'+(m.kind==="مقترح"?"s":"c")+'">'+esc(m.kind)+"</span><span>"+esc(m.cat)+" · "+esc(m.at)+'</span><bdi dir="ltr">'+esc(code)+"</bdi></header>"+
      steps(m.st)+'<p class="v2c-stx">'+STX[m.st]+"</p><blockquote>"+esc(m.x)+"</blockquote>"+
      (m.reply?'<div class="v2c-reply"><b>'+IC.reply+"رد الموارد البشرية</b><p>"+esc(m.reply)+"</p></div>":'<p class="v2c-note">لا يوجد رد بعد. سيظهر هنا عند كتابته.</p>')+"</article>"}

  function side(){
    var list=mine.map(function(c){var m=DB[c]||{kind:"",cat:"",st:"جديدة",at:"اليوم"};
      return '<li><button type="button" data-act="track" data-code="'+esc(c)+'"'+(S.open===c?' aria-current="true"':"")+'><span class="v2c-kind v2c-k-'+(m.kind==="مقترح"?"s":"c")+'">'+esc(m.kind||"رسالة")+'</span><span class="v2c-li"><b>'+esc(m.cat||"—")+"</b><small>"+esc(m.at)+(m.reply?" · وصل رد":"")+'</small></span><span class="v2c-st v2c-st'+STEPS.indexOf(m.st)+'"><span class="v2c-dots" aria-hidden="true">'+STEPS.map(function(x,i){return '<i class="'+(i<STEPS.indexOf(m.st)?"ok":i===STEPS.indexOf(m.st)?(m.st==="مغلقة"?"ok":"now"):"")+'"></i>'}).join("")+"</span>"+m.st+"</span></button></li>"}).join("");
    return '<div class="v2c-side"><section class="v2c-track"><span class="v2c-tk">'+IC.lock+'</span><h2>تابع رسالتك</h2><p>اكتب الرمز الذي وصلك عند الإرسال لترى حالتها ورد الموارد البشرية.</p><div id="v2c-find" class="v2c-find" role="search"><label for="v2c-code" class="v2c-vh">رمز المتابعة</label>'+
      '<input id="v2c-code" dir="ltr" autocomplete="off" placeholder="SH-0000" value="'+esc(S.open||"")+'"><button type="button" class="v2c-ghost" data-act="find">'+IC.search+"عرض</button></div></section>"+
      (S.open?one(S.open):"")+
      '<section class="v2c-card"><h3>رسائلي <small>على هذا الجهاز</small></h3>'+(mine.length?'<ul class="v2c-mine">'+list+"</ul>":'<p class="v2c-note">لم ترسل رسائل من هذا الجهاز. الرموز التي ترسلها تُحفظ هنا لتعود إليها.</p>')+"</section></div>"}

  var ORDER=["SH-4821","SH-4817","SH-4812","SH-4809","SH-4796","SH-4770"];
  function codes(){var own=Object.keys(DB).filter(function(c){return ORDER.indexOf(c)<0});return own.concat(ORDER)} /* sent from this browser first */
  function who(m){return m.by||m.named&&"باسم المرسل"||""}
  function inbox(){var all=codes(),nw=all.filter(function(c){return DB[c].st==="جديدة"}).length,
      list=all.filter(function(c){return !H.f||DB[c].st===H.f});
    if(!H.sel||list.indexOf(H.sel)<0)H.sel=list[0]||null;
    var tabs='<div class="v2c-tabs" role="tablist" aria-label="الشكاوى والمقترحات">'+[["in","الرسائل الواردة",nw],["new","رسالة جديدة",0]].map(function(t){
        return '<button type="button" role="tab" data-act="htab" data-v="'+t[0]+'" aria-selected="'+(H.tab===t[0])+'">'+t[1]+(t[2]?" <em>"+t[2]+"</em>":"")+"</button>"}).join("")+"</div>";
    if(H.tab==="new")return tabs+'<div class="v2c-grid">'+form()+side()+"</div>";
    var filters='<div class="v2c-flt" role="group" aria-label="الحالة">'+[["","الكل"]].concat(STEPS.map(function(x){return [x,x]})).map(function(f){
        var n=all.filter(function(c){return !f[0]||DB[c].st===f[0]}).length;return '<button type="button" data-act="hf" data-v="'+f[0]+'" aria-pressed="'+(H.f===f[0])+'">'+f[1]+" <small>"+n+"</small></button>"}).join("")+"</div>";
    var rows=list.map(function(c){var m=DB[c];
      return '<li><button type="button" data-act="hsel" data-code="'+c+'"'+(H.sel===c?' aria-current="true"':"")+(m.st==="جديدة"?' class="v2c-unread"':"")+'><span class="v2c-kind v2c-k-'+(m.kind==="مقترح"?"s":"c")+'">'+m.kind+'</span>'+
        '<span class="v2c-li"><b>'+m.cat+"</b><small>"+esc(m.x)+"</small><small>"+(who(m)?esc(who(m)):IC.lock+"دون اسم")+" · "+m.at+(m.reply?" · رُدّ عليها":"")+"</small></span>"+
        '<span class="v2c-st v2c-st'+STEPS.indexOf(m.st)+'">'+m.st+"</span></button></li>"}).join("");
    return tabs+'<div class="v2c-inbox"><section class="v2c-card v2c-ilist" aria-label="الرسائل الواردة">'+filters+(rows?'<ul class="v2c-irows">'+rows+"</ul>":'<p class="v2c-note">لا توجد رسائل بهذه الحالة.</p>')+"</section>"+detail(H.sel)+"</div>"}
  function detail(c){var m=c&&DB[c];if(!m)return '<section class="v2c-card v2c-idet"><p class="v2c-note">اختر رسالة لتقرأها وترد عليها.</p></section>';
    var closed=m.st==="مغلقة";
    return '<section class="v2c-card v2c-idet" aria-label="الرسالة '+c+'"><header><span class="v2c-kind v2c-k-'+(m.kind==="مقترح"?"s":"c")+'">'+m.kind+"</span><span>"+m.cat+" · "+m.at+'</span><bdi dir="ltr">'+c+"</bdi></header>"+
      '<p class="v2c-from">'+(who(m)?IC.user+"من <b>"+esc(who(m))+"</b>":IC.lock+"دون اسم · لا يظهر المرسل لأحد، والرد يصله بالرمز")+"</p>"+
      steps(m.st)+"<blockquote>"+esc(m.x)+"</blockquote>"+
      (m.reply?'<div class="v2c-reply"><b>'+IC.reply+"ردّك</b><p>"+esc(m.reply)+"</p></div>":"")+
      (closed?'<p class="v2c-note">'+IC.ok+"أُغلقت هذه الرسالة.</p>":
        '<div class="v2c-f"><label class="v2c-lb" for="v2c-r">'+(m.reply?"تعديل الرد":"ردّك على المرسل")+'</label><textarea id="v2c-r" rows="4" maxlength="'+MAX+'" placeholder="يصل الرد إلى المرسل مع حالة رسالته."'+(H.err?' aria-invalid="true"':"")+">"+esc(H.draft)+"</textarea>"+
        (H.err?'<p class="v2c-err" role="alert">'+H.err+"</p>":"")+"</div>"+
        '<div class="v2c-row"><button type="button" class="v2c-btn" data-act="hreply">'+IC.send+(m.reply?"حفظ الرد":"إرسال الرد")+'</button><button type="button" class="v2c-ghost" data-act="hclose">'+IC.ok+"إغلاق الرسالة</button></div>")+"</section>"}
  function render(){if(HR){sec.innerHTML=inbox();return}sec.innerHTML='<div class="v2c-grid">'+form()+side()+"</div>"}
  render();

  sec.addEventListener("change",function(e){var t=e.target;
    if(t.name==="kind"){S.kind=t.value;render()}else if(t.name==="cat"){S.cat=t.value;if(S.err==="cat")S.err="";render()}else if(t.name==="who"){S.named=t.value==="1";render()}});
  sec.addEventListener("input",function(e){if(e.target.id==="v2c-r"){H.draft=e.target.value;return}if(e.target.id!=="v2c-x")return;S.x=e.target.value;var c=sec.querySelector(".v2c-cnt bdi");if(c)c.textContent=S.x.trim().length+" / "+MAX});
  /* no <form> here: APEX wraps the whole page in one, and a nested form is dropped by the parser (its submit would post the APEX page) */
  /* QA2 EXP-31: after a rebuild, focus lands on what changed instead of falling to <body> */
  function land(sel){var el=sec.querySelector(sel);if(!el)return;if(!/^(A|BUTTON|INPUT|TEXTAREA)$/.test(el.tagName))el.setAttribute("tabindex","-1");el.focus()}
  function find(){var v=sec.querySelector("#v2c-code").value.trim().toUpperCase();S.open=v||null;render();land(S.open?".v2c-msg,.v2c-miss":"#v2c-code")}
  sec.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="v2c-code"){e.preventDefault();find()}});
  function send(){
    S.err=!S.cat?"cat":S.x.trim().length<MIN?"x":"";
    if(S.err){render();var f=sec.querySelector(S.err==="cat"?'input[name="cat"]':"#v2c-x");if(f)f.focus();return}
    var code=newCode();DB[code]={kind:S.kind,cat:S.cat,at:"اليوم",st:"جديدة",x:S.x.trim(),named:S.named};
    mine.unshift(code);save(code);S.sent={code:code,kind:S.kind,named:S.named};S.x="";S.cat="";S.open=null;render();land(".v2c-done h2");
    sec.scrollIntoView({block:"start",behavior:"smooth"})}
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act;
    if(a==="htab"){H.tab=b.dataset.v;render();sec.querySelector('[data-act=htab][data-v="'+H.tab+'"]').focus();return}
    if(a==="hf"){H.f=b.dataset.v;H.sel=null;H.err="";render();sec.querySelector('[data-act=hf][data-v="'+H.f+'"]').focus();return}
    if(a==="hsel"){H.sel=b.dataset.code;H.err="";var m=DB[H.sel];H.draft=m.reply||"";if(m.st==="جديدة"){m.st="قيد المراجعة";save(H.sel)} /* opened = under review */
      render();var d=sec.querySelector(".v2c-idet");if(d&&innerWidth<1000)d.scrollIntoView({block:"start",behavior:"smooth"});return}
    if(a==="hreply"||a==="hclose"){var r=(sec.querySelector("#v2c-r")||{}).value||"",mm=DB[H.sel];r=r.trim();
      if(a==="hreply"&&r.length<5){H.err="اكتب الرد أولًا.";render();sec.querySelector("#v2c-r").focus();return}
      if(a==="hclose"&&!r&&!mm.reply){H.err="اكتب ردًّا للمرسل قبل إغلاق الرسالة.";render();sec.querySelector("#v2c-r").focus();return}
      if(r)mm.reply=r;if(mm.st==="جديدة")mm.st="قيد المراجعة";if(a==="hclose")mm.st="مغلقة";H.err="";H.draft=mm.reply||"";save(H.sel);render();
      var t=sec.querySelector(".v2c-idet");if(t){t.setAttribute("tabindex","-1");t.focus()}return}
    if(a==="send")send();else if(a==="find")find();
    else if(a==="again"){S.sent=null;render();land('input[name="kind"]:checked')}
    else if(a==="track"){S.open=b.dataset.code;render();land(".v2c-msg");var m=sec.querySelector(".v2c-msg");if(m&&innerWidth<1000)m.scrollIntoView({block:"start",behavior:"smooth"})}
    else if(a==="copy"){var t=S.sent&&S.sent.code;try{navigator.clipboard.writeText(t)}catch(x){}b.innerHTML=IC.ok+"نُسخ الرمز"}});
  console.assert(STEPS.indexOf("مغلقة")===2&&/^SH-\d{4}$/.test(newCode()));
})();
