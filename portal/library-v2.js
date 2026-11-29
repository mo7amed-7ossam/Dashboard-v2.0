/* «المكتبة» (v2/library.html) — redesigns Live page 3 (pulled read-only to live/library.html on 2026-11-30) with the dashboard's
   library ideas (library.html + ui.js DOCS there): versions with «ما الجديد», a deadline for documents that need acknowledging,
   books with their author. Mohamed 2026-11-30: «تضيف الصفحات و الافكار الجديده اللى اسسنلها فى الداشبورد».
   Kept from Live as it is: the categories with counts, the search, the viewer, and the acknowledgement flow of sb-doc-ack.js
   («قرأت المستند كاملًا وفهمته» → «أقر بالقراءة» → WhatsApp code → «قرأته وأقررت به»; «لا يمكن التراجع عن الإقرار بعد حفظه.»).
   Opening a file never counts as acknowledging it; a new version that needs acknowledging asks again.
   The acknowledgements match «حسابي» (9 required, 7 done: the two open ones are the same documents).
   Test states: ?docs=0 · ?docs=long · ?acked=1 (nothing waiting) · ?doc=<id> opens one.
   APEX: DOCUMENTS / DOCUMENT_VERSIONS / DOCUMENT_CATEGORIES / DOCUMENT_READ_CONFIRMATIONS filtered by SINDBAD_LIB.can_view; the PDF
   through GET_LIBRARY_DOCUMENT; the code through OTP_REQUEST / OTP_VERIFY. No deadline column on Live yet (dashboard idea). */
(function(){
  var sec=document.querySelector('[data-sb="library"]');if(!sec)return;
  var q=location.search,TODAY="2026-11-30";
  var CATS=[["اللوائح","#0A8BA0"],["النماذج","#B07A4A"],["الهوية","#6F52D9"],["الكتب والمراجع","#2E8B57"]];
  function D(id,n,c,v,up,size,o){o=o||{};o.id=id;o.n=n;o.c=c;o.v=v;o.up=up;o.size=size;return o}
  var DOCS=[
    D(1,"لائحة الحضور والانصراف","اللوائح",3,"2026-11-12","412 KB",{ack:1,due:"2026-11-20",nw:"فترة السماح 15 دقيقة مرة واحدة في الأسبوع، والمرة الثانية تُحتسب تأخيرًا.",prev:[[2,"2026-03-02"],[1,"2025-06-15"]]}),
    D(2,"سياسة السرية وحماية البيانات","اللوائح",1,"2026-11-28","356 KB",{ack:1,due:"2026-12-05",nw:"إصدار أول: ما يُعدّ معلومة سرية، ومشاركة بيانات العملاء، والإبلاغ عن أي تسريب."}),
    D(3,"دليل الموظف العام","اللوائح",2,"2026-11-05","871 KB",{ack:1,done:"2026-11-14",nw:"إضافة قسم البوابة الداخلية وتعديل أرقام التواصل.",prev:[[1,"2025-09-01"]]}),
    D(4,"إجراءات تسليم الطلبيات","اللوائح",4,"2026-11-03","540 KB",{ack:1,done:"2026-11-13",prev:[[3,"2026-05-10"]]}),
    D(5,"سياسة الإجازات","اللوائح",2,"2026-10-20","298 KB",{ack:1,done:"2026-11-13",nw:"طلب الإجازة السنوية قبل شهرين، ويُقدَّم من «طلباتي»."}),
    D(6,"دليل استخدام البوابة","اللوائح",2,"2026-11-05","1.2 MB",{ack:1,done:"2026-11-08"}),
    D(7,"دليل إجراءات المبيعات والتصميم","اللوائح",2,"2026-11-05","2.4 MB",{ack:1,done:"2026-11-10"}),
    D(8,"سياسة استخدام الأجهزة والبريد","اللوائح",1,"2026-10-01","220 KB",{ack:1,done:"2026-10-05"}),
    D(9,"دليل الهوية المختصر","الهوية",1,"2026-11-02","669 KB",{ack:1,done:"2026-11-06"}),
    D(10,"بروفايل الشركة","الهوية",1,"2026-11-02","11.3 MB"),
    D(11,"نموذج طلب إجازة","النماذج",1,"2026-11-01","640 KB",{form:1}),
    D(12,"نموذج طلب سلفة مالية","النماذج",1,"2026-11-01","689 KB",{form:1}),
    D(13,"نموذج إذن انصراف من العمل","النماذج",1,"2026-11-01","580 KB",{form:1}),
    D(14,"قوة البيع","الكتب والمراجع",1,"2026-11-18","7.2 MB",{desc:"يساعد المصممين وموظفي المبيعات على التحول من عرض الأسعار والمواصفات إلى البيع الاستشاري."}),
    D(15,"التفاوض","الكتب والمراجع",1,"2026-11-18","857 KB",{desc:"إدارة مفاوضات الأسعار وشروط التعاقد، والتعامل مع العملاء المترددين دون اللجوء مباشرة إلى الخصومات."}),
    D(16,"إدارة الوقت والأولويات","الكتب والمراجع",1,"2026-11-18","928 KB",{desc:"تنظيم المسؤوليات اليومية والالتزام بمواعيد العملاء وتقليل التأخير في تنفيذ المهام."}),
    D(17,"التواصل بين الأشخاص: الروابط الأساسية","الكتب والمراجع",1,"2026-11-18","33.8 MB",{desc:"تطوير أسلوب التعامل مع العملاء والزملاء وتقليل سوء الفهم داخل بيئة العمل."}),
    D(18,"نظريات وممارسات التفاوض","الكتب والمراجع",1,"2026-11-18","1004 KB",{desc:"فهم دوافع العملاء والتعامل مع الاعتراضات دون تنازلات غير ضرورية، وحل الخلافات بين الأقسام."})];
  if(/[?&]docs=0/.test(q))DOCS=[];
  if(/[?&]acked=1/.test(q))DOCS.forEach(function(d){if(d.ack&&!d.done)d.done="2026-11-29"});
  if(/[?&]docs=long/.test(q))DOCS.unshift(D(99,"دليل إجراءات خدمة ما بعد البيع والتركيب والصيانة الدورية للمطابخ وخزائن الملابس في جميع الفروع","اللوائح",7,"2026-11-29","3.1 MB",{ack:1,due:"2026-11-30",nw:"تحديث شامل لمراحل الاستلام والتركيب والصيانة، وإضافة نماذج التوقيع الإلكتروني للعميل، وتعديل مسؤوليات كل قسم عند تأخر القطع أو تلفها أثناء النقل."}));
  var S={cat:"",qy:"",open:(/[?&]doc=(\d+)/.exec(q)||[])[1]||null,ack:null};if(S.open)S.open=+S.open;
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={search:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),
    doc:I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),out:I('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
    clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),lock:I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),back:I('<path d="m9 6 6 6-6 6"/>')};
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dmy(s){var p=s.split("-");return +p[2]+" "+MON[+p[1]-1]+" "+p[0]}
  function left(due){var n=Math.round((Date.parse(due)-Date.parse(TODAY))/864e5);
    return n<0?["انتهى الموعد","late"]:n===0?["ينتهي اليوم","soon"]:n===1?["باقٍ يوم واحد","soon"]:n===2?["باقٍ يومان","soon"]:[(n<=10?"باقٍ "+n+" أيام":"باقٍ "+n+" يومًا"),"ok"]}
  console.assert(left("2026-11-20")[0]==="انتهى الموعد"&&left("2026-12-05")[0]==="باقٍ 5 أيام"&&left("2026-12-01")[0]==="باقٍ يوم واحد");
  function color(c){for(var i=0;i<CATS.length;i++)if(CATS[i][0]===c)return CATS[i][1];return "#0A8BA0"}
  function waiting(d){return d.ack&&!d.done}
  function state(d){if(waiting(d)){var l=left(d.due);return '<span class="v2l-st v2l-'+l[1]+'">'+IC.clock+"بانتظار إقرارك · "+l[0]+"</span>"}
    return d.done?'<span class="v2l-st v2l-done">'+IC.ok+"قرأته وأقررت به</span>":""}
  function cover(d){return '<span class="v2l-cov" style="--c:'+color(d.c)+'">'+IC.doc+'<em>PDF</em></span>'}
  function card(d){return '<li><button type="button" class="v2l-card" data-act="open" data-id="'+d.id+'">'+cover(d)+'<span class="v2l-bd"><b>'+esc(d.n)+"</b>"+
    "<small>"+esc(d.desc||(d.form?"نموذج ورقي معتمد. يمكنك تقديم الطلب نفسه من «طلباتي».":"الإصدار "+d.v+" · "+dmy(d.up)))+"</small>"+
    '<span class="v2l-meta"><i>'+d.c+'</i><bdi dir="ltr">'+d.size+"</bdi></span>"+state(d)+"</span></button></li>"}
  function list(){var w=S.qy.trim(),ds=DOCS.filter(function(d){return (!S.cat||d.c===S.cat)&&(!w||d.n.indexOf(w)>=0||(d.desc||"").indexOf(w)>=0)}),
      wait=ds.filter(waiting).sort(function(a,b){return a.due<b.due?-1:1}),rest=ds.filter(function(d){return !waiting(d)});
    if(!DOCS.length)return '<div class="v2l-nil">'+IC.doc+"<b>لا توجد مستندات متاحة</b><p>المستندات التي تنشرها الإدارة لك تظهر هنا.</p></div>";
    if(!ds.length)return '<div class="v2l-nil">'+IC.search+"<b>لا توجد مستندات بهذه الشروط</b><p>جرّب تغيير البحث أو التصنيف.</p></div>";
    return (wait.length?'<h3 class="v2l-h">بانتظار إقرارك <small>'+wait.length+'</small></h3><ul class="v2l-grid">'+wait.map(card).join("")+"</ul>":"")+
      (rest.length?(wait.length?'<h3 class="v2l-h">كل المستندات <small>'+rest.length+"</small></h3>":"")+'<ul class="v2l-grid">'+rest.map(card).join("")+"</ul>":"")}
  function chips(){return '<div class="v2l-cats" role="tablist">'+[["","كل المستندات"]].concat(CATS.map(function(c){return [c[0],c[0]]})).map(function(c){
      var n=DOCS.filter(function(d){return !c[0]||d.c===c[0]}).length;return '<button type="button" role="tab" data-act="cat" data-c="'+c[0]+'" aria-selected="'+(S.cat===c[0])+'">'+c[1]+" <small>"+n+"</small></button>"}).join("")+"</div>"}
  function summary(){var all=DOCS.filter(function(d){return d.ack}),done=all.filter(function(d){return d.done}).length;if(!all.length)return "";
    return '<p class="v2l-sum">'+(done===all.length?IC.ok+"أقررت بجميع المستندات المطلوبة ("+all.length+" من "+all.length+").":"أقررت بـ "+done+" من "+all.length+" مستندات مطلوبة.")+"</p>"}

  /* the viewer: Live's (PDF + «قرأت المستند كاملًا وفهمته» + «أقر بالقراءة»), with the version, what's new and earlier versions beside it */
  function viewer(){var d=DOCS.filter(function(x){return x.id===S.open})[0];if(!d)return "";var a=S.ack;
    var side='<div class="v2l-info"><span class="v2l-chip" style="--c:'+color(d.c)+'">'+d.c+"</span><h2 id=\"v2l-vt\">"+esc(d.n)+"</h2>"+
      '<dl><div><dt>الإصدار</dt><dd>'+d.v+"</dd></div><div><dt>تاريخ النشر</dt><dd>"+dmy(d.up)+'</dd></div><div><dt>الحجم</dt><dd><bdi dir="ltr">'+d.size+"</bdi></dd></div>"+
      (d.ack?"<div><dt>الإقرار</dt><dd>"+(d.done?"أقررت في "+dmy(d.done):"مطلوب قبل "+dmy(d.due))+"</dd></div>":"")+"</dl>"+
      (d.nw?'<div class="v2l-new"><b>ما الجديد في الإصدار '+d.v+"</b><p>"+esc(d.nw)+"</p></div>":"")+(d.desc?'<p class="v2l-desc">'+esc(d.desc)+"</p>":"")+
      (d.form?'<a class="v2l-ghost" href="requests.html">تقديم الطلب من «طلباتي»</a>':"")+
      (d.prev?'<details class="v2l-prev"><summary>الإصدارات السابقة <small>'+d.prev.length+"</small></summary><ul>"+d.prev.map(function(p){return "<li><span>الإصدار "+p[0]+"</span><small>"+dmy(p[1])+"</small></li>"}).join("")+"</ul></details>":"")+"</div>";
    var foot=waiting(d)?(a&&a.step==="code"?"":'<label class="v2l-chk"><input type="checkbox" data-act="chk"'+(a&&a.chk?" checked":"")+'><span>قرأت المستند كاملًا وفهمته</span></label><button type="button" class="v2l-btn" data-act="ack"'+(a&&a.chk?"":" disabled")+">أقر بالقراءة</button>"):
      d.done?'<span class="v2l-st v2l-done">'+IC.ok+"قرأته وأقررت به · "+dmy(d.done)+"</span>":"";
    return '<div class="v2l-shade" data-act="close"></div><section class="v2l-view" role="dialog" aria-modal="true" aria-labelledby="v2l-vt"><header><button type="button" class="v2l-x" data-act="close" aria-label="إغلاق">'+IC.x+"</button></header>"+
      '<div class="v2l-vbody">'+side+'<div class="v2l-pdf" aria-label="معاينة المستند"><div class="v2l-page"><span>'+esc(d.n)+"</span><i></i><i></i><i></i><i></i><i></i><i></i></div>"+
      '<a class="v2l-open" href="#" data-act="tab">'+IC.out+"فتح في تبويب جديد</a></div></div>"+(foot?'<footer class="v2l-foot">'+foot+"</footer>":"")+ackDlg(d)+"</section>"}
  /* Live's acknowledgement dialog: the statement, the warning, the WhatsApp code */
  function ackDlg(d){var a=S.ack;if(!a||a.step!=="code")return "";
    return '<div class="v2l-ackd" role="alertdialog" aria-labelledby="v2l-at"><h3 id="v2l-at">إقرار بالقراءة</h3><p>أقر بأنني قرأت «'+esc(d.n)+'» كاملًا وفهمت ما ورد فيه، وألتزم بتطبيقه في عملي.</p>'+
      '<div class="v2l-warn">'+IC.lock+'<div><b>لا يمكن التراجع عن الإقرار بعد حفظه.</b><span>يُسجَّل باسمك وتاريخ اليوم، وتكون ملزمًا بتطبيق ما ورد في المستند.</span></div></div>'+
      '<p class="v2l-sent">أرسلنا الرمز إلى واتساب <bdi dir="ltr">+968 •••• 7722</bdi></p><label for="v2l-otp" class="v2l-lb">رمز التحقق</label>'+
      '<input id="v2l-otp" dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••"'+(a.err?' aria-invalid="true"':"")+">"+(a.err?'<p class="v2l-err" role="alert">'+a.err+"</p>":"")+
      '<p class="v2l-hint">في النموذج: أي ستة أرقام.</p><div class="v2l-row"><button type="button" class="v2l-btn" data-act="verify">أقر بالقراءة</button><button type="button" class="v2l-ghost" data-act="cancelack">إلغاء</button></div></div>'}

  function render(){var y=scrollY,f=document.activeElement&&document.activeElement.id;
    sec.innerHTML='<div class="v2l-top"><label class="v2l-search"><span class="v2l-vh">بحث في المكتبة</span>'+IC.search+'<input id="v2l-q" type="search" placeholder="بحث في المكتبة" value="'+esc(S.qy)+'"></label>'+chips()+"</div>"+summary()+
      '<div class="v2l-list">'+list()+"</div>"+viewer();
    document.documentElement.classList.toggle("v2l-lock",!!S.open);scrollTo(0,y);if(f){var el=document.getElementById(f);if(el){el.focus();if(el.setSelectionRange&&el.type==="search")el.setSelectionRange(el.value.length,el.value.length)}}}
  render();

  function toast(m){var t=document.getElementById("v2l-toast")||document.createElement("div");t.id="v2l-toast";t.className="v2l-toast";t.setAttribute("role","status");t.textContent=m;document.body.appendChild(t);clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},5000)}
  var back=null; /* the id of the card that opened the viewer: render() replaces the card, so focus goes back by id */
  function refocus(){var t=sec.querySelector('[data-act=open][data-id="'+back+'"]');if(t)t.focus()}
  sec.addEventListener("input",function(e){if(e.target.id==="v2l-q"){S.qy=e.target.value;var l=sec.querySelector(".v2l-list");if(l)l.innerHTML=list()}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&S.open){S.open=null;S.ack=null;render();refocus()}});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act;
    if(a==="cat"){S.cat=b.dataset.c;return render()}
    if(a==="open"){back=b.dataset.id;S.open=+b.dataset.id;S.ack=null;render();var x=sec.querySelector(".v2l-x");if(x)x.focus();return}
    if(a==="close"){S.open=null;S.ack=null;render();return refocus()}
    if(a==="tab"){e.preventDefault();return toast("في البوابة يُفتح الملف في تبويب جديد.")}
    if(a==="chk"){S.ack={chk:b.checked};var btn=sec.querySelector('[data-act=ack]');if(btn)btn.disabled=!b.checked;return}
    if(a==="ack"){S.ack={chk:true,step:"code"};render();var o=document.getElementById("v2l-otp");if(o)o.focus();return}
    if(a==="cancelack"){S.ack={chk:true};return render()}
    if(a==="verify"){var v=(document.getElementById("v2l-otp").value||"").trim();
      if(!/^\d{6}$/.test(v)){S.ack.err="أدخل الرمز المكوّن من ستة أرقام كما وصلك.";render();return document.getElementById("v2l-otp").focus()}
      var d=DOCS.filter(function(x){return x.id===S.open})[0];d.done=TODAY;S.ack=null;render();
      return toast("سُجّل إقرارك بقراءة «"+d.n+"».")}});
})();
