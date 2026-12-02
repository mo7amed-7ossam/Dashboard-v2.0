/* «مركز التدريب» (v2/training.html) — Live page 15 (pulled read-only 2026-11-30) with the dashboard's training idea (training.html +
   ui.js TRAIN there): trainings directed to the employee, lettered sections (أ، ب، ج) with their materials first and their questions after,
   a score «N من M» with no pass mark, and the direct manager's decision («اعتمد النتيجة» / «طلب إعادة الاختبار», rule 2026-11-24).
   Kept from Live: the four tabs (تدريب OPPEIN، تدريبات السندباد، تدريبات خارجية، كتب ومراجع) and the OPPEIN platform card.
   The figures match «أداؤك»: 2 of the 3 trainings directed to him are complete. Mohamed 2026-11-30: «تضيف الصفحات و الافكار الجديده».
   Test states: ?trn=0 (nothing directed) · ?role=lead (team results) · ?t=<id> opens one.
   APEX: no table on Live (training is library-backed there): trainings, sections, materials, questions, attempts (answers + score,
   frozen per attempt) and the decision tied to the attempt — schema needs Mohamed's approval. */
(function(){
  var sec=document.querySelector('[data-sb="training"]');if(!sec)return;
  var q=location.search,TODAY="2026-11-30",A="assets/images/",PDF="static/sample-doc.pdf",LEAD=window.SB_ADMIN_IN_PORTAL&&window.SB_ROLE==="lead"; /* role-v2.js: team results only for the direct manager */
  var TABS=[["تدريب OPPEIN","منصة المصنع: جلسات مباشرة وتسجيلات واختبارات."],["تدريبات السندباد","ورش وتدريبات داخلية لفريق السندباد."],["تدريبات خارجية","دورات وفرص من جهات خارج الشركة."],["كتب ومراجع","كتب وأدلة للقراءة والرجوع إليها."]];
  /* mats: [section, kind, title, cover, src]; qs: [section, question, options, correct]; me: {seen:[mat idx], tries:[{score,at,dec}], ans:{}} */
  var T=[
    {id:1,tab:"تدريب OPPEIN",n:"منتجات مطابخ OPPEIN 2026",x:"الخامات والتشطيبات والملحقات الجديدة قبل وصولها إلى المعارض.",due:"2026-11-26",cats:["التصميم","المبيعات"],
     mats:[[0,"فيديو","خامات الأبواب والأسطح","kitchen.jpg"],[0,"فيديو","الألوان والتشطيبات","living.jpg"],[1,"ملف PDF","دليل إجراءات المبيعات والتصميم","workspace.webp"]],
     qs:[[0,"أي خامة تُستخدم لأسطح المطابخ المقاومة للحرارة؟",["الكوارتز","الخشب المضغوط","البلاستيك"],0],[1,"ما أول خطوة في بناء عرض السعر؟",["تحديد الخصم","أخذ قياسات المطبخ","اختيار الإكسسوارات"],1]],
     me:{seen:[0,1,2],tries:[{id:"a11",score:1,of:2,at:"2026-11-24",dec:"retake",note:"راجع قسم التصميم ثم أعد الاختبار."}]}},
    {id:2,tab:"تدريب OPPEIN",n:"دليل تطبيق OPPEIN Delivery Manager",x:"متابعة الطلبيات من المصنع حتى التسليم من التطبيق.",due:"2026-12-07",cats:["التطبيق"],
     mats:[[0,"ملف PDF","الدليل المصوّر للتطبيق","design.webp"]],qs:[[0,"من أين تُتابَع حالة الطلبية؟",["من البريد","من تبويب الطلبيات في التطبيق","من المعرض"],1],[0,"متى يُرسل إشعار التسليم للعميل؟",["عند الشحن","عند خروج الطلبية للتركيب","بعد التركيب"],1]],
     me:{seen:[0],tries:[{id:"a21",score:2,of:2,at:"2026-11-18",dec:"ok"}]}},
    {id:3,tab:"تدريبات السندباد",n:"برنامج تدريب فريق المبيعات",x:"من فهم الشركة والعميل، إلى الحوار البيعي ومواقف العملاء والاعتراضات، ثم الإغلاق والمتابعة.",due:"2026-11-20",cats:["فهم الشركة والعميل","الحوار البيعي","الإغلاق والمتابعة"],
     mats:[[0,"ملف PDF","من نحن: السندباد وOPPEIN","leadership.webp"],[1,"فيديو","الاستماع والتعامل مع الاعتراض","team.webp"],[2,"ملف PDF","الإغلاق والمتابعة بعد الزيارة","onboarding.webp"]],
     qs:[[0,"ما أول ما تسأل عنه العميل في الزيارة الأولى؟",["الميزانية فقط","احتياجه واستخدامه للمساحة","موعد التركيب"],1],[1,"عند اعتراض العميل على السعر:",["تخفض السعر فورًا","توضّح قيمة المنتج وما يشمله","تنهي الحوار"],1],[2,"متى تُسجَّل الزيارة في النظام؟",["خلال 30 دقيقة","آخر الأسبوع","عند الإغلاق فقط"],0]],
     me:{seen:[0,1,2],tries:[{id:"a31",score:3,of:3,at:"2026-11-15",dec:"ok"}]}}];
  var TEAM=[{id:"r1",name:"عمر فاروق",t:1,score:2,of:2,tries:1,at:"2026-11-28"},{id:"r2",name:"ريم البلوشي",t:1,score:1,of:2,tries:2,at:"2026-11-29"}];
  if(/[?&]trn=0/.test(q)){T=[];TEAM=[]}
  if(window.SB_ROLE==="new")T.forEach(function(t){t.me={seen:[],tries:[]};if(t.due)t.due="2026-12-14"}); /* a newly activated account: directed, nothing opened yet */
  var S={tab:TABS[0][0],open:+((/[?&]t=(\d+)/.exec(q)||[])[1]||0),err:"",team:false};
  (function(){var t=T.filter(function(x){return x.id===S.open})[0];if(t)S.tab=t.tab})();
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={play:I('<path d="M8 5v14l11-7Z"/>'),doc:I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),
    back:I('<path d="m9 6 6 6-6 6"/>'),clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),redo:I('<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/>'),cap:I('<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>'),out:I('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>')};
  var LET=["أ","ب","ج","د","هـ"],MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dmy(s){var p=s.split("-");return +p[2]+" "+MON[+p[1]-1]+" "+p[0]}
  function tries(n){return n===1?"محاولة واحدة":n===2?"محاولتان":n<=10?n+" محاولات":n+" محاولة"}
  function left(due){var n=Math.round((Date.parse(due)-Date.parse(TODAY))/864e5);return n<0?["انتهى الموعد","late"]:n===0?["ينتهي اليوم","soon"]:n===1?["باقٍ يوم واحد","soon"]:n===2?["باقٍ يومان","soon"]:[(n<=10?"باقٍ "+n+" أيام":"باقٍ "+n+" يومًا"),"ok"]}
  console.assert(tries(2)==="محاولتان"&&left("2026-12-10")[0]==="باقٍ 10 أيام"&&left("2026-11-20")[1]==="late");
  /* the employee's state, in the dashboard's words */
  function last(t){return t.me.tries[t.me.tries.length-1]}
  function state(t){var l=last(t);return !l?(t.me.seen.length?"قيد التنفيذ":"لم يبدأ"):l.dec==="ok"?"مكتمل":l.dec==="retake"?"طلب إعادة الاختبار":"بانتظار المدير المباشر"}
  function stCls(s){return s==="مكتمل"?"done":s==="طلب إعادة الاختبار"?"late":s==="بانتظار المدير المباشر"?"wait":s==="قيد التنفيذ"?"ok":"off"}
  function chip(s){return '<span class="v2t-st v2t-'+stCls(s)+'">'+s+"</span>"}

  function card(t){var s=state(t),l=last(t),d=left(t.due);
    return '<li><button type="button" class="v2t-card" id="v2t-c-'+t.id+'" data-act="open" data-id="'+t.id+'"><span class="v2t-cov"><img src="'+A+t.mats[0][3]+'" alt="" loading="lazy"><em>'+t.cats.length+" "+(t.cats.length>2?"أقسام":t.cats.length===2?"قسمان":"قسم")+"</em></span>"+
      '<span class="v2t-bd"><b>'+esc(t.n)+"</b><small>"+esc(t.x)+'</small><span class="v2t-meta">'+chip(s)+(l?"<span>النتيجة "+l.score+" من "+l.of+"</span>":"<span>"+t.me.seen.length+" من "+t.mats.length+" مواد</span>")+
      (s!=="مكتمل"?'<span class="v2t-due v2t-'+d[1]+'">'+IC.clock+d[0]+"</span>":"")+"</span></span></button></li>"}
  function platform(){return '<section class="v2t-plat"><div><span class="v2t-tag">OPPEIN</span><h3>منصة OPPEIN للتدريب</h3><p>كل جلسات المصنع المباشرة وتسجيلاتها ومهام التدريب والاختبارات في مكان واحد. الحساب يصلك من مسؤول المبيعات في المقر.</p></div>'+
    '<div class="v2t-pacts"><a class="v2t-btn" href="https://oppein.yunxuetang.cn/login.html?isadmin=1" target="_blank" rel="noopener">'+IC.out+'دخول المنصة</a><a class="v2t-ghost" href="library.html">الدليل المصوّر</a></div>'+
    '<details class="v2t-how"><summary>طريقة الدخول</summary><div><div><b>من المتصفح</b><ol><li>افتح المنصة من Chrome واحفظ الرابط في المفضلة.</li><li>أدخل الحساب وكلمة المرور من مسؤول المبيعات في المقر، ووافق على سياسة الخصوصية.</li><li>من تبويب Learning تظهر مهام التدريب، ويرسل المقر الرابط قبل البدء.</li><li>اضغط Watch the livestream، واستخدم Hand up للتحدث مع المدرب.</li></ol></div>'+
    '<div><b>من الجوال</b><ol><li>ثبّت تطبيق Yunxuetang من رمز QR في الدليل.</li><li>أدخل النطاق <bdi dir="ltr">oppein.yunxuetang.cn</bdi> ثم التالي.</li><li>سجّل الدخول مرة واحدة بنفس الحساب.</li><li>افتح التدريب من تبويب Learn أو امسح رمز QR الذي يرسله المقر.</li></ol></div></div></details></section>'}
  var BOOKS=[[14,"قوة البيع"],[15,"التفاوض"],[16,"إدارة الوقت والأولويات"],[17,"التواصل بين الأشخاص: الروابط الأساسية"],[18,"نظريات وممارسات التفاوض"]];
  function books(){return '<ul class="v2t-books">'+BOOKS.map(function(b){
      return '<li><a href="library.html?doc='+b[0]+'">'+IC.doc+"<span>"+b[1]+"</span><small>في المكتبة</small></a></li>"}).join("")+"</ul>"}
  /* Live p15's programme card: the full reference (20 parts, six days), opened as a PDF */
  function program(){return '<section class="v2t-prog"><span class="v2t-tag">برنامج داخلي إلزامي</span><div><h3>برنامج تدريب فريق المبيعات</h3><small>20 جزءًا · 6 أيام تدريب</small>'+
    '<p>المرجع التدريبي لفريق المبيعات والتصميم: من فهم الشركة والعميل، إلى الحوار البيعي ومواقف العملاء والاعتراضات، ثم الإغلاق والمتابعة والتقييم.</p></div><a class="v2t-ghost" href="'+PDF+'" target="_blank" rel="noopener">'+IC.doc+"عرض البرنامج</a></section>"}
  function nil(t,s){return '<div class="v2t-nil">'+IC.cap+"<b>"+t+"</b><p>"+s+"</p></div>"}
  function list(){var mine=T.filter(function(t){return t.tab===S.tab});
    if(S.tab==="كتب ومراجع")return books();
    return (S.tab==="تدريب OPPEIN"?platform():"")+(S.tab==="تدريبات السندباد"?program():"")+(mine.length?'<ul class="v2t-grid">'+mine.map(card).join("")+"</ul>":nil(T.length?"لا توجد تدريبات في هذا القسم":"لا توجد تدريبات موجَّهة إليك","التدريبات التي تُوجَّه إليك تظهر هنا مع موعدها ونتيجتك."))}
  function summary(){if(!T.length)return "";var done=T.filter(function(t){return state(t)==="مكتمل"}),rest=T.filter(function(t){return state(t)!=="مكتمل"});
    var caps=done.map(function(){return '<i class="d"></i>'}).join("")+rest.map(function(t){return '<i class="'+(state(t)==="طلب إعادة الاختبار"?"r":"w")+'"></i>'}).join("");
    var next=rest.map(function(t){var s=state(t),go=s==="طلب إعادة الاختبار"?"إعادة الاختبار":s==="بانتظار المدير المباشر"?"عرض النتيجة":s==="لم يبدأ"?"بدء التدريب":"متابعة التدريب";
      return '<li><button type="button" data-act="open" data-id="'+t.id+'" id="v2t-n-'+t.id+'"><span><b>'+esc(t.n)+"</b><small>"+s+(s!=="بانتظار المدير المباشر"?" · "+left(t.due)[0]:"")+'</small></span><em class="'+stCls(s)+'">'+go+"</em></button></li>"}).join("");
    return '<section class="v2t-hero" aria-label="تدريباتك"><div class="v2t-hh"><span>تدريباتك</span><div><b>'+done.length+"</b><em>من "+T.length+' مكتملة</em></div><div class="v2t-caps" role="img" aria-label="أكملت '+done.length+" من "+T.length+'">'+caps+"</div>"+
      "<p>لا توجد درجة نجاح: يراجع المدير المباشر نتيجتك ويعتمدها أو يطلب إعادة الاختبار.</p></div>"+
      (next?'<div class="v2t-next"><h3>التالي لك</h3><ul>'+next+"</ul></div>":'<div class="v2t-next"><p class="v2t-alldone">أكملت كل التدريبات الموجَّهة إليك.</p></div>')+"</section>"}

  /* one training: sections with their materials, then their questions; the answers are sent together */
  function view(t){var s=state(t),l=last(t),retake=s==="طلب إعادة الاختبار",ask=!l||retake,ans=t.me.ans||(t.me.ans={});
    var head='<button type="button" class="v2t-back" data-act="back">'+IC.back+'كل التدريبات</button><header class="v2t-head"><img src="'+A+t.mats[0][3]+'" alt=""><div><span class="v2t-tag">'+t.tab+"</span><h2>"+esc(t.n)+"</h2><p>"+esc(t.x)+"</p>"+
      '<div class="v2t-meta">'+chip(s)+"<span>"+t.me.seen.length+" من "+t.mats.length+" مواد</span><span>"+t.qs.length+" أسئلة</span>"+(s!=="مكتمل"?'<span class="v2t-due v2t-'+left(t.due)[1]+'">'+IC.clock+"آخر موعد "+dmy(t.due)+"</span>":"")+"</div></div></header>";
    var res=l?'<div class="v2t-res v2t-r-'+stCls(s)+'"><b>نتيجتك '+l.score+" من "+l.of+"</b><span>"+tries(t.me.tries.length)+" · آخرها "+dmy(l.at)+"</span><p>"+
      (l.dec==="ok"?"اعتمد المدير المباشر النتيجة.":l.dec==="retake"?"طلب المدير المباشر إعادة الاختبار."+(l.note?" «"+esc(l.note)+"»":""):"بانتظار المدير المباشر. لا توجد درجة نجاح؛ يراجع المدير المباشر النتيجة ويقرّر.")+"</p></div>":"";
    var secs=t.cats.map(function(c,g){var mats=t.mats.map(function(m,i){return [m,i]}).filter(function(x){return x[0][0]===g}),qs=t.qs.map(function(x,i){return [x,i]}).filter(function(x){return x[0][0]===g});
      return '<section class="v2t-sec"><h3><span>'+LET[g]+"</span>"+esc(c)+'</h3><ol class="v2t-mats">'+mats.map(function(x){var m=x[0],seen=t.me.seen.indexOf(x[1])>=0;
          return '<li><button type="button" class="v2t-mat" data-act="mat" data-i="'+x[1]+'"><img src="'+A+m[3]+'" alt="" loading="lazy"><span class="v2t-k">'+(m[1]==="فيديو"?IC.play:IC.doc)+m[1]+"</span><b>"+esc(m[2])+'</b><small>'+(seen?IC.ok+"شوهدت":m[1]==="فيديو"?"تشغيل الفيديو":"فتح الملف")+"</small></button></li>"}).join("")+"</ol>"+
        (ask&&qs.length?'<div class="v2t-qs"><h4>أسئلة القسم '+LET[g]+"</h4>"+qs.map(function(x){var qq=x[0],i=x[1];
          return '<fieldset class="v2t-q"><legend>'+esc(qq[1])+'</legend><div class="v2t-opts">'+qq[2].map(function(o,k){return '<label><input type="radio" name="q'+i+'" value="'+k+'"'+(ans[i]===k?" checked":"")+"><span>"+esc(o)+"</span></label>"}).join("")+"</div></fieldset>"}).join("")+"</div>":"")+"</section>"}).join("");
    var n=Object.keys(ans).length;
    var foot=ask?'<div class="v2t-send"><span>'+n+" من "+t.qs.length+" إجابات</span>"+(S.err?'<p class="v2t-err" role="alert">'+S.err+"</p>":"")+'<button type="button" class="v2t-btn" data-act="send">'+(retake?IC.redo+"إرسال الإعادة":"إرسال الإجابات")+"</button></div>":"";
    return '<div class="v2t-one">'+head+res+(retake?'<p class="v2t-note">أعد قراءة المواد عند الحاجة، ثم أجب عن الأسئلة من جديد. تُحفظ محاولتك السابقة.</p>':"")+secs+foot+"</div>"}

  function teamView(){var p=TEAM.filter(function(r){return !r.dec}),d=TEAM.filter(function(r){return r.dec});
    function row(r){var t=T.filter(function(x){return x.id===r.t})[0];
      return '<li class="v2t-tr"><span class="v2t-av" aria-hidden="true">'+esc(r.name.charAt(0))+'</span><span class="v2t-tb"><b>'+esc(r.name)+"</b><small>"+esc(t?t.n:"")+" · "+tries(r.tries)+" · "+dmy(r.at)+'</small></span><span class="v2t-score"><span class="v2t-sc" aria-hidden="true">'+Array.apply(null,Array(r.of)).map(function(x,i){return '<i class="'+(i<r.score?"y":"")+'"></i>'}).join("")+"</span>"+r.score+" من "+r.of+"</span>"+
        (r.dec?chip(r.dec==="ok"?"اعتمد النتيجة":"طلب إعادة الاختبار"):'<span class="v2t-tacts"><button type="button" class="v2t-btn" data-act="tok" data-n="'+r.id+'">اعتمد النتيجة</button><button type="button" class="v2t-ghost" data-act="tredo" data-n="'+r.id+'">طلب إعادة الاختبار</button></span>')+"</li>"}
    return (p.length?'<h3 class="v2t-h">بانتظار قرارك <small>'+p.length+'</small></h3><ul class="v2t-team">'+p.map(row).join("")+"</ul>":nil("لا توجد نتائج بانتظار القرار","نتائج أعضاء فريقك تصل إليك هنا بعد إرسال إجاباتهم."))+
      (d.length?'<h3 class="v2t-h">قرارات سابقة</h3><ul class="v2t-team">'+d.map(row).join("")+"</ul>":"")}

  function render(){var y=scrollY,f=document.activeElement&&document.activeElement.id;var t=T.filter(function(x){return x.id===S.open})[0];
    var pend=TEAM.filter(function(r){return !r.dec}).length;
    if(t){sec.innerHTML=view(t);return}
    sec.innerHTML=summary()+'<div class="v2t-tabs" role="tablist">'+TABS.map(function(x){var n=x[0]==="كتب ومراجع"?BOOKS.length:T.filter(function(t){return t.tab===x[0]}).length,on=!S.team&&S.tab===x[0];
        return '<button type="button" role="tab" id="v2t-t-'+TABS.indexOf(x)+'" aria-selected="'+on+'" data-act="tab" data-t="'+x[0]+'"><b>'+x[0]+'</b><small>'+x[1]+"</small><i>"+(n||"–")+"</i></button>"}).join("")+
      (LEAD?'<button type="button" role="tab" id="v2t-t-team" aria-selected="'+S.team+'" data-act="team"><b>نتائج فريقي</b><small>تعتمد النتيجة أو تطلب إعادة الاختبار.</small><i>'+(pend||"–")+"</i></button>":"")+"</div>"+
      '<div class="v2t-body">'+(S.team?teamView():list())+"</div>";
    scrollTo(0,y);if(f){var el=document.getElementById(f);if(el)el.focus()}}
  render();

  /* a video plays in a dialog from the components reference (.sb-dlg), Mohamed 2026-12-02: «اى حاجه مش شغاله كدا شغلها».
     shortcut: one sample clip (assets/video/training-sample.mp4) for every video; the portal plays each training's own file. */
  function video(m){var g=document.createElement("dialog");g.className="sb-dlg";g.style.width="min(880px,calc(100vw - 32px))";g.setAttribute("aria-labelledby","v2t-vh");
    g.innerHTML='<header><h2 id="v2t-vh">'+esc(m[2])+'</h2><button type="button" class="sb-icon" data-x aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>'+
      '<video controls autoplay playsinline preload="metadata" poster="'+A+m[3]+'" src="assets/video/training-sample.mp4" style="display:block;width:100%;aspect-ratio:16/9;border-radius:var(--sb-r-l);background:#000"></video>';
    document.body.appendChild(g);g.addEventListener("click",function(e){if(e.target===g||e.target.closest("[data-x]"))g.close()});
    g.addEventListener("close",function(){g.remove()});g.showModal()}
  function toast(m,undo){var t=document.getElementById("v2t-toast")||document.createElement("div");t.id="v2t-toast";t.className="v2t-toast";t.setAttribute("role","status");
    t.innerHTML="<span>"+m+"</span>"+(undo?'<button type="button">تراجع</button>':"");document.body.appendChild(t);if(undo)t.querySelector("button").onclick=function(){undo();render();t.remove()};clearTimeout(t._h);t._h=setTimeout(function(){t.remove()},6000)}
  function top(){var h=sec.getBoundingClientRect().top+scrollY-90;if(scrollY>h)scrollTo(0,h)}
  sec.addEventListener("change",function(e){var i=e.target,t=T.filter(function(x){return x.id===S.open})[0];if(!t||!/^q\d+$/.test(i.name))return;
    t.me.ans[+i.name.slice(1)]=+i.value;if(S.err){S.err="";var w=sec.querySelector(".v2t-err");if(w)w.remove()}var c=sec.querySelector(".v2t-send>span");if(c)c.textContent=Object.keys(t.me.ans).length+" من "+t.qs.length+" إجابات"});
  sec.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act,t=T.filter(function(x){return x.id===S.open})[0];
    if(a==="tab"){S.tab=b.dataset.t;S.team=false;return render()}
    if(a==="team"){S.team=true;return render()}
    if(a==="open"){S.open=+b.dataset.id;S.err="";render();top();var bk=sec.querySelector(".v2t-back");if(bk)bk.focus();return}
    if(a==="back"){var id=S.open;S.open=0;render();var c=document.getElementById("v2t-c-"+id);if(c)c.focus();return}
    if(a==="mat"){var i=+b.dataset.i;if(t.mats[i][1]!=="فيديو")window.open(PDF,"_blank","noopener");if(t.me.seen.indexOf(i)<0)t.me.seen.push(i);render();var mb=sec.querySelector('[data-act="mat"][data-i="'+i+'"]');if(mb)mb.focus();
      if(t.mats[i][1]==="فيديو")video(t.mats[i]);return}
    if(a==="send"){var n=Object.keys(t.me.ans).length;if(n<t.qs.length){S.err="أجب عن كل الأسئلة قبل الإرسال ("+(t.qs.length-n)+" بلا إجابة).";render();var fq=sec.querySelector(".v2t-q:not(:has(input:checked)) input");if(fq)fq.focus();return}
      var sc=t.qs.filter(function(x,i){return t.me.ans[i]===x[3]}).length;t.me.tries.push({id:"a"+t.id+(t.me.tries.length+1),score:sc,of:t.qs.length,at:TODAY,answers:t.me.ans});t.me.ans={};S.err="";render();top();
      return toast("أُرسلت إجاباتك: "+sc+" من "+t.qs.length+". تنتظر قرار المدير المباشر.")}
    if(a==="tok"||a==="tredo"){var r=TEAM.filter(function(x){return x.id===b.dataset.n})[0];r.dec=a==="tok"?"ok":"retake";render();
      return toast(a==="tok"?"اعتمدت نتيجة "+r.name+".":"طلبت من "+r.name+" إعادة الاختبار. سيصله إشعار.",function(){delete r.dec})}});
})();
