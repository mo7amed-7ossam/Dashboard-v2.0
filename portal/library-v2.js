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
    D(3,"دليل الموظف العام","اللوائح",3,"2026-11-05","871 KB",{ack:1,due:"2026-11-19",done:"2026-11-14",nw:"إضافة قسم البوابة الداخلية وتعديل أرقام التواصل.",prev:[[2,"2026-03-01"],[1,"2025-09-01"]]}),
    D(4,"إجراءات تسليم الطلبيات","اللوائح",4,"2026-11-03","540 KB",{ack:1,done:"2026-11-13",prev:[[3,"2026-05-10"]]}),
    D(5,"سياسة الإجازات","اللوائح",4,"2026-10-20","298 KB",{ack:1,done:"2026-11-13",nw:"طلب الإجازة السنوية قبل شهرين، ويُقدَّم من «طلباتي»."}),
    D(6,"دليل استخدام البوابة","اللوائح",2,"2026-11-05","1.2 MB",{ack:1,due:"2026-11-26",done:"2026-11-08"}),
    D(7,"دليل إجراءات المبيعات والتصميم","اللوائح",2,"2026-11-05","2.4 MB",{ack:1,due:"2026-11-19",done:"2026-11-10"}),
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
  /* acknowledgements made in the mockup are kept for this browser so «حسابي» reads the same (profile-v2.js reads «sb-v2-acked»);
     on the portal both read DOCUMENT_READ_CONFIRMATIONS for the current version */
  var ACK_KEY="sb-v2-acked";function acked(){try{return JSON.parse(localStorage.getItem(ACK_KEY)||"{}")}catch(e){return {}}}
  (function(){var a=acked();DOCS.forEach(function(d){var k=d.n+"#"+d.v;if(a[k]&&!d.done)d.done=a[k]})})();
  var doc0=(/(?:^|[?&])doc=(\d+)(?:&|$)/.exec(q)||[])[1];
  var S={cat:"",qy:""};
  /* «?cat=اللوائح» from the footer's quick links opens on that category (autopilot 2026-11-30) */
  (function(m){var c=m?decodeURIComponent(m[1]):"";CATS.forEach(function(x){if(x[0]===c)S.cat=c})})(/[?&]cat=([^&]*)/.exec(q)),PDF="static/sample-doc.pdf";
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={grid:I('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),rows:I('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>'),search:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),
    doc:I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),out:I('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
    clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),lock:I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')};
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dmy(s){var p=s.split("-");return +p[2]+" "+MON[+p[1]-1]+" "+p[0]}
  function left(due){var n=Math.round((Date.parse(due)-Date.parse(TODAY))/864e5);
    return n<0?["انتهى الموعد","late"]:n===0?["ينتهي اليوم","soon"]:n===1?["باقٍ يوم واحد","soon"]:n===2?["باقٍ يومان","soon"]:[(n<=10?"باقٍ "+n+" أيام":"باقٍ "+n+" يومًا"),"ok"]}
  console.assert(left("2026-11-20")[0]==="انتهى الموعد"&&left("2026-12-05")[0]==="باقٍ 5 أيام"&&left("2026-12-01")[0]==="باقٍ يوم واحد");
  function color(c){for(var i=0;i<CATS.length;i++)if(CATS[i][0]===c)return CATS[i][1];return "#0A8BA0"}
  function waiting(d){return d.ack&&!d.done}
  /* no deadline on Live yet: a waiting document without one shows the state alone */
  function state(d){if(waiting(d)){var l=d.due?left(d.due):null;return '<span class="v2l-st v2l-'+(l?l[1]:"ok")+'">'+IC.clock+"بانتظار إقرارك"+(l?" · "+l[0]:"")+"</span>"}
    return d.done?'<span class="v2l-st v2l-done">'+IC.ok+"قرأته وأقررت به</span>":""}
  function cover(d){var book=d.c==="الكتب والمراجع";
    return '<span class="v2l-cov'+(book?" v2l-book":"")+'" style="--c:'+color(d.c)+'" aria-hidden="true"><span class="v2l-paper">'+(book?"<b>"+esc(d.n)+"</b><i></i>":"<i></i><i></i><i></i><i></i><i></i>")+"</span>"+
      '<em>'+(book?"كتاب":"PDF")+"</em>"+(d.v>1?'<span class="v2l-ver">الإصدار '+d.v+"</span>":"")+"</span>"}
  function card(d){return '<li><button type="button" class="v2l-card" id="v2l-c-'+d.id+'" data-act="open" data-id="'+d.id+'">'+cover(d)+'<span class="v2l-bd"><b>'+esc(d.n)+"</b>"+
    "<small>"+esc(d.desc||(d.form?"نموذج ورقي معتمد. يمكنك تقديم الطلب نفسه من «طلباتي».":"نُشر في "+dmy(d.up)))+"</small>"+
    '<span class="v2l-meta" style="--c:'+color(d.c)+'"><i>'+d.c+'</i><bdi dir="ltr">'+d.size+"</bdi></span>"+state(d)+"</span></button></li>"}
  function norm(t){return String(t||"").toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")}
  console.assert(norm("الإجازات").indexOf(norm("اجازات"))>=0);
  function matches(d,w){return !w||norm(d.n+" "+(d.desc||"")+" "+d.c+" "+(d.nw||"")).indexOf(norm(w))>=0}
  function list(){var w=S.qy.trim(),ds=DOCS.filter(function(d){return (!S.cat||d.c===S.cat)&&matches(d,w)}),
      wait=ds.filter(waiting).sort(function(a,b){return (a.due||"9")<(b.due||"9")?-1:(a.due||"9")>(b.due||"9")?1:0}),rest=ds.filter(function(d){return !waiting(d)});
    if(!DOCS.length)return '<div class="v2l-nil">'+IC.doc+"<b>لا توجد مستندات متاحة</b><p>المستندات التي تنشرها الإدارة لك تظهر هنا.</p></div>";
    if(!ds.length)return '<div class="v2l-nil">'+IC.search+"<b>لا توجد مستندات بهذه الشروط</b><p>جرّب تغيير البحث أو التصنيف.</p></div>";
    return '<ul class="v2l-grid'+(S.view==="rows"?" v2l-rows":"")+'">'+wait.concat(rest).map(card).join("")+"</ul>"}
  /* the categories filter what is listed (pressed buttons, not tabs); their numbers follow the search */
  function chips(){var w=S.qy.trim();return '<div class="v2l-cats" role="group" aria-label="التصنيف">'+[["","كل المستندات"]].concat(CATS.map(function(c){return [c[0],c[0]]})).map(function(c,i){
      var n=DOCS.filter(function(d){return (!c[0]||d.c===c[0])&&matches(d,w)}).length;return '<button type="button" id="v2l-k-'+i+'" data-act="cat" data-c="'+c[0]+'" aria-pressed="'+(S.cat===c[0])+'"><i style="--c:'+(c[0]?color(c[0]):"#7C9599")+'"></i>'+c[1]+" <small>"+n+"</small></button>"}).join("")+"</div>"}
  /* Mohamed 2026-12-01 picked idea 2 of three («فكرة مختلفة خالص» after five passes) and asked «و نسبة اكتمال»:
     one banner saying what is waiting, one button starting with the most urgent, and the completion ratio beside it */
  function docsN(n){return n===1?"مستند واحد":n===2?"مستندان":n<=10?n+" مستندات":n+" مستندًا"}
  console.assert(docsN(2)==="مستندان"&&docsN(5)==="5 مستندات"&&docsN(11)==="11 مستندًا");
  function ackData(){var all=DOCS.filter(function(d){return d.ack}),done=all.filter(function(d){return d.done}),
      wait=all.filter(waiting).sort(function(a,b){return (a.due||"9")<(b.due||"9")?-1:1});
    return {all:all,done:done,wait:wait,late:wait.filter(function(d){return d.due&&left(d.due)[1]==="late"})}}
  function summary(){var k=ackData();if(!k.all.length)return "";return pcBarOf(k)+banner(k)}
  function pcBarOf(){var mode=S.pc||"1";return '<div class="v2l-pcs" role="group" aria-label="بدائل نسبة الاكتمال">'+["خط تحت الكارت","شريحة نص","خانات"].map(function(x,i){return '<button type="button" data-act="pc" data-v="'+(i+1)+'" aria-pressed="'+(mode===String(i+1))+'">'+(i+1)+" · "+x+"</button>"}).join("")+"</div>"}
  function banner(k){
    var pc=Math.round(k.done.length/k.all.length*100),
      ratio=""; /* Mohamed 2026-12-01: big number + bar, then a ring, both «مش مناسب» → three ways to pick from (strip above, ?pc=1|2|3) */
    var mode=S.pc||"1",n=k.done.length,t=k.all.length,
      _x='<div class="v2l-pcs" role="group" aria-label="بدائل نسبة الاكتمال">'+["خط تحت الكارت","شريحة نص","خانات"].map(function(x,i){return '<button type="button" data-act="pc" data-v="'+(i+1)+'" aria-pressed="'+(mode===String(i+1))+'">'+(i+1)+" · "+x+"</button>"}).join("")+"</div>",
      line=mode==="1"?'<i class="v2l-pc1" role="img" aria-label="نسبة الاكتمال '+pc+'%"><i style="width:'+pc+'%"></i></i>':"",
      sub=mode==="1"?" · اكتمل "+pc+"%":"",
      chip=mode==="2"?' <span class="v2l-pc2">'+pc+"% مكتمل</span>":"",
      segs=mode==="3"?'<span class="v2l-pc3" role="img" aria-label="أقررت بـ '+n+" من "+t+'">'+Array.apply(null,Array(t)).map(function(_,i){return '<i class="'+(i<n?"on":"")+'"></i>'}).join("")+"<small>"+n+" من "+t+"</small></span>":"";
    if(!k.wait.length)return '<section class="v2l-a2 v2l-a2-ok">'+IC.ok+"<b>أقررت بجميع المستندات المطلوبة</b>"+ratio+"</section>";
    var f=k.wait[0];
    return '<section class="v2l-a2'+(k.late.length?" v2l-a2-late":"")+'" aria-label="إقرارات القراءة"><span class="v2l-a2i">'+IC.clock+'</span><div><b>'+docsN(k.wait.length)+" بانتظار إقرارك"+chip+"</b><small>"+
      k.wait.map(function(d){return "«"+esc(d.n)+"» "+(d.due?left(d.due)[0]:"")}).join(" · ")+sub+"</small>"+segs+"</div>"+ratio+'<button type="button" data-act="open" data-id="'+f.id+'" id="v2l-w-'+f.id+'">ابدأ بـ«'+esc(f.n)+"»</button>"+line+"</section>"}

  function render(){var f=document.activeElement&&document.activeElement.id;
    /* Live's layout he liked (2026-11-30): categories in a side list beside the documents, search and a grid/list switch above them */
    sec.innerHTML='<div class="v2l-wrap"><aside class="v2l-side" aria-label="التصنيفات"><h2>التصنيفات</h2><div id="v2l-cats">'+chips()+'</div></aside><div class="v2l-main"><div id="v2l-sum">'+summary()+"</div>"+
      '<div class="v2l-bar"><label class="v2l-search"><span class="v2l-vh">بحث في المكتبة</span>'+IC.search+'<input id="v2l-q" type="search" placeholder="ابحث باسم المستند أو موضوعه" value="'+esc(S.qy)+'"></label>'+
      '<div class="v2l-mode" role="group" aria-label="طريقة العرض"><button type="button" id="v2l-v-grid" data-act="view" data-v="grid" aria-pressed="'+(S.view!=="rows")+'" aria-label="شبكة" title="شبكة">'+IC.grid+'</button><button type="button" id="v2l-v-rows" data-act="view" data-v="rows" aria-pressed="'+(S.view==="rows")+'" aria-label="قائمة" title="قائمة">'+IC.rows+"</button></div></div>"+
      '<div class="v2l-list" id="v2l-list">'+list()+"</div></div></div>";
    if(f){var el=document.getElementById(f);if(el)el.focus()}}
  function refresh(){sec.querySelector("#v2l-list").innerHTML=list();sec.querySelector("#v2l-cats").innerHTML=chips();sec.querySelector("#v2l-sum").innerHTML=summary()}
  render();

  function toast(m){var t=document.getElementById("v2l-toast")||document.createElement("div");t.id="v2l-toast";t.className="v2l-toast";t.setAttribute("role","status");t.textContent=m;document.body.appendChild(t);clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},5000)}
  sec.addEventListener("input",function(e){if(e.target.id==="v2l-q"){S.qy=e.target.value;refresh()}});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;
    if(b.dataset.act==="pc"){S.pc=b.dataset.v;sec.querySelector("#v2l-sum").innerHTML=summary();document.querySelector('[data-act=pc][data-v="'+S.pc+'"]').focus();return}
    if(b.dataset.act==="view"){S.view=b.dataset.v;render();document.getElementById(b.id).focus();return}
    if(b.dataset.act==="cat"){S.cat=b.dataset.c;var id=b.id;refresh();document.getElementById(id).focus();return}
    if(b.dataset.act==="open")openDoc(+b.dataset.id,b.id)});

  /* the viewer and the acknowledgement are native modal dialogs: focus stays in the top one, Esc closes only it, the page behind is inert.
     Live's flow (sb-doc-ack.js): the PDF, «قرأت المستند كاملًا وفهمته», «أقر بالقراءة», a WhatsApp code, then «قرأته وأقررت به». */
  var V=null,K=null,from=null,timer=null;
  function viewerHTML(d){
    var side='<div class="v2l-info"><span class="v2l-chip" style="--c:'+color(d.c)+'">'+d.c+'</span><h2 id="v2l-vt">'+esc(d.n)+"</h2>"+
      '<dl><div><dt>الإصدار</dt><dd>'+d.v+"</dd></div><div><dt>تاريخ النشر</dt><dd>"+dmy(d.up)+'</dd></div><div><dt>الحجم</dt><dd><bdi dir="ltr">'+d.size+"</bdi></dd></div>"+
      (d.ack?"<div><dt>الإقرار</dt><dd>"+(d.done?"أقررت في "+dmy(d.done):d.due?"مطلوب قبل "+dmy(d.due):"مطلوب")+"</dd></div>":"")+"</dl>"+
      (d.nw?'<div class="v2l-new"><b>ما الجديد في الإصدار '+d.v+"</b><p>"+esc(d.nw)+"</p></div>":"")+(d.desc?'<p class="v2l-desc">'+esc(d.desc)+"</p>":"")+
      (d.form?'<a class="v2l-ghost" href="requests.html">تقديم الطلب من «طلباتي»</a>':"")+
      (d.prev?'<details class="v2l-prev"><summary>الإصدارات السابقة <small>'+d.prev.length+"</small></summary><ul>"+d.prev.map(function(p){return "<li><span>الإصدار "+p[0]+"</span><small>"+dmy(p[1])+"</small></li>"}).join("")+"</ul></details>":"")+"</div>";
    var foot=waiting(d)?'<label class="v2l-chk"><input type="checkbox" id="v2l-chk"><span>قرأت المستند كاملًا وفهمته</span></label><button type="button" class="v2l-btn" data-act="ack" disabled>أقر بالقراءة</button>':
      d.done?'<span class="v2l-st v2l-done">'+IC.ok+"قرأته وأقررت به · "+dmy(d.done)+"</span>":"";
    return '<header><button type="button" class="v2l-x" data-act="close" aria-label="إغلاق">'+IC.x+'</button></header><div class="v2l-vbody">'+side+
      '<div class="v2l-pdf"><iframe src="'+PDF+'#toolbar=0" title="'+esc(d.n)+'"></iframe><a class="v2l-open" href="'+PDF+'" target="_blank" rel="noopener">'+IC.out+"فتح في تبويب جديد</a></div></div>"+
      (foot?'<footer class="v2l-foot" id="v2l-foot">'+foot+"</footer>":"")}
  function openDoc(id,opener){var d=DOCS.filter(function(x){return x.id===id})[0];if(!d)return;from=opener||null;
    V=document.createElement("dialog");V.className="v2l-view";V.setAttribute("aria-labelledby","v2l-vt");V.innerHTML=viewerHTML(d);document.body.appendChild(V);
    document.documentElement.classList.add("v2l-lock");V.showModal();V.querySelector(".v2l-x").focus();
    V.addEventListener("close",function(){V.remove();V=null;document.documentElement.classList.remove("v2l-lock");var o=from&&document.getElementById(from);(o||sec.querySelector("#v2l-q")).focus()});
    V.addEventListener("change",function(e){if(e.target.id==="v2l-chk")V.querySelector('[data-act="ack"]').disabled=!e.target.checked});
    V.addEventListener("click",function(e){if(e.target===V)return V.close();var b=e.target.closest("[data-act]");if(!b)return;
      if(b.dataset.act==="close")V.close();else if(b.dataset.act==="ack")ackOpen(d)})}

  /* the code: sent when the dialog opens, resend after 30 seconds, a wrong code says so (in the mockup the right one is 123456) */
  function ackOpen(d){K=document.createElement("dialog");K.className="v2l-ackd";K.setAttribute("aria-labelledby","v2l-at");
    K.innerHTML='<h3 id="v2l-at">إقرار بالقراءة</h3><p>أقر بأنني قرأت «'+esc(d.n)+'» (الإصدار '+d.v+') كاملًا وفهمت ما ورد فيه، وألتزم بتطبيقه في عملي.</p>'+
      '<div class="v2l-warn">'+IC.lock+'<div><b>لا يمكن التراجع عن الإقرار بعد حفظه.</b><span>يُسجَّل باسمك وتاريخ اليوم، وتكون ملزمًا بتطبيق ما ورد في المستند.</span></div></div>'+
      '<p class="v2l-sent" id="v2l-sent" aria-live="polite">جارٍ إرسال الرمز إلى واتساب…</p><label for="v2l-otp" class="v2l-lb">رمز التحقق</label>'+
      '<input id="v2l-otp" dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" aria-describedby="v2l-oe"><p class="v2l-err" id="v2l-oe" role="alert"></p>'+
      '<p class="v2l-hint">في النموذج الرمز هو <bdi dir="ltr">123456</bdi>.</p><div class="v2l-row"><button type="button" class="v2l-btn" data-act="verify">أقر بالقراءة</button>'+
      '<button type="button" class="v2l-ghost" data-act="resend" disabled>إعادة الإرسال</button><button type="button" class="v2l-ghost" data-act="cancel">إلغاء</button></div>';
    document.body.appendChild(K);K.showModal();var o=K.querySelector("#v2l-otp");o.focus();send();
    function send(){var sent=K.querySelector("#v2l-sent"),rs=K.querySelector('[data-act="resend"]'),n=30;sent.textContent="جارٍ إرسال الرمز إلى واتساب…";rs.disabled=true;
      setTimeout(function(){if(!K)return;sent.innerHTML='أرسلنا الرمز إلى واتساب <bdi dir="ltr">+968 •••• 7722</bdi>';
        clearInterval(timer);timer=setInterval(function(){if(!K)return clearInterval(timer);n--;rs.textContent=n>0?"إعادة الإرسال بعد "+n+" ث":"إعادة الإرسال";if(n<=0){rs.disabled=false;clearInterval(timer)}},1000)},700)}
    function verify(){var v=o.value.trim(),e=K.querySelector("#v2l-oe");
      if(!/^\d{6}$/.test(v)){e.textContent="أدخل الرمز المكوّن من ستة أرقام كما وصلك.";o.setAttribute("aria-invalid","true");return o.focus()}
      if(v!=="123456"){e.textContent="الرمز غير صحيح. تأكد منه أو اطلب رمزًا جديدًا.";o.setAttribute("aria-invalid","true");o.select();return}
      d.done=TODAY;var a=acked();a[d.n+"#"+d.v]=TODAY;try{localStorage.setItem(ACK_KEY,JSON.stringify(a))}catch(x){}
      K.close();var f=V&&V.querySelector("#v2l-foot");if(f)f.innerHTML='<span class="v2l-st v2l-done" tabindex="-1" id="v2l-done">'+IC.ok+"قرأته وأقررت به · "+dmy(TODAY)+"</span>";
      var dn=V&&V.querySelector("#v2l-done");if(dn)dn.focus();refresh();toast("سُجّل إقرارك بقراءة «"+d.n+"».")}
    o.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();verify()}});
    K.addEventListener("close",function(){clearInterval(timer);K.remove();K=null;var b=V&&V.querySelector('[data-act="ack"]');if(b)b.focus()});
    K.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;
      if(b.dataset.act==="verify")verify();else if(b.dataset.act==="resend")send();else if(b.dataset.act==="cancel")K.close()})}
  if(doc0)openDoc(+doc0);
})();
