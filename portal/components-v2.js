/* «مرجع المكوّنات» (components.html, 2026-12-01). Fills [data-sb=components]: the foundations, then every component in its
   one agreed form (sb-* in components-v2.css) with its states, where it is used, and the variants the pages have today
   (rendered with their real classes). Editing a component = editing components-v2.css part 1; the copy lives here. */
(function(){
  var root=document.querySelector("[data-sb=components]");if(!root)return;
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={plus:I('<path d="M12 5v14M5 12h14"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),ok:I('<path d="m5 12 4 4 10-10"/>'),
    leave:I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),cash:I('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9v.01M17 15v.01"/>'),
    exit:I('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>'),clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    chev:I('<path d="m6 9 6 6 6-6"/>'),back:I('<path d="m9 6 6 6-6 6"/>'),go:I('<path d="m15 6-6 6 6 6"/>'),eye:I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    search:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),doc:I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    up:I('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>'),down:I('<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>'),bell:I('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>'),
    user:I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),users:I('<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/>'),
    info:I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>'),alert:I('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/>'),
    edit:I('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),trash:I('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    mail:I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),star:I('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'),
    sun:I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon:I('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'),inbox:I('<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>'),
    lock:I('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')};
  var PG={"الرئيسية":"home-fixed.html","الأخبار":"news.html","اللحظات":"moments.html","الأنظمة":"apps.html","حسابي":"profile.html","طلباتي":"requests.html",
    "الشكاوى":"complaints.html","المكتبة":"library.html","التدريب":"training.html","السياسات":"policies.html","الشركة":"about-company.html","الزملاء":"colleagues.html","الدخول":"login.html","كل الصفحات":"home-fixed.html"};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function where(list){return '<div class="cl-where">يُستخدم في:'+list.map(function(p){return '<a href="'+(PG[p]||"#")+'">'+p+"</a>"}).join("")+"</div>"}
  /* one state / one variant: what it looks like, its name, its class */
  function cell(name,html,code,o){o=o||{};return '<div class="cl-cell'+(o.pick?" cl-pick":"")+'"'+(o.w?' style="grid-column:span '+o.w+'"':"")+'><div'+(o.l?' class="cl-l"':"")+">"+html+"</div><span>"+name+(code?"<code>"+esc(code)+"</code>":"")+"</span></div>"}
  function grid(cells,w){return '<div class="cl-grid"'+(w?' style="--w:'+w+'px"':"")+">"+cells.join("")+"</div>"}
  function stage(title,spec,body){return '<div class="cl-stage"><p class="cl-stage-h"><b>'+title+"</b>"+(!spec?"":spec.charAt(0)==="<"?"<span>"+spec+"</span>":/[؀-ۿ]/.test(spec)?"<span>"+spec+"</span>":'<span class="cl-spec">'+spec+"</span>")+"</p>"+body+"</div>"}
  /* the agreed form, then (folded) the forms the pages have today and what differs */
  function today(cells,diffs,w){return '<details class="cl-cur"><summary>الأشكال الحالية في الصفحات ('+cells.length+')</summary>'+grid(cells,w)+
    '<div class="cl-diff"><b>الفرق والقرار المقترح</b><ul>'+diffs.map(function(d){return "<li>"+d+"</li>"}).join("")+"</ul></div></details>"}
  var NAV=[],SEC=[];
  function sec(group,id,title,code,desc,pages,body){NAV.push([group,id,title]);
    SEC.push('<section class="cl-sec" id="'+id+'"><div class="cl-hd"><h2>'+title+(code?"<code>"+code+"</code>":"")+"</h2>"+(desc?"<p>"+desc+"</p>":"")+(pages?where(pages):"")+"</div>"+body+"</section>")}
  var OK='<span class="cl-ok">'+IC.ok.replace('aria-hidden','width="12" height="12" aria-hidden')+" الشكل المعتمد</span>";

  /* ===================== الأساسيات ===================== */
  function sw(name,v,css,txt){return '<figure><div style="background:'+css+'"></div><figcaption><b>'+name+"</b><small>"+v+"</small>"+(txt?"<em>"+txt+"</em>":"")+"</figcaption></figure>"}
  sec("الأساسيات","colors","الألوان","--sb-*","ألوان الهوية الرسمية: البحري والفيروزي والليموني والفحمي، ومعها الأزرق البترولي الداكن والبرونزي من البوابة. كل لون له وظيفة ثابتة، ولا يُكتب لون خام في صفحة. الأسطح والنصوص تتبدل تلقائيًا مع الوضع الداكن.",null,
    stage("الهوية","",'<div class="cl-sw">'+sw("البحري","--sb-sea · #0A8BA0","var(--sb-sea)","الإجراءات والروابط")+sw("الزر الأساسي","--sb-sea-btn · #0B7689","var(--sb-sea-btn)","لون الزر (تباين 5:1)")+
      sw("الفيروزي","--sb-aqua · #70CDDD","var(--sb-aqua)","حلقة التركيز، لمسات")+sw("الليموني","--sb-lime · #CFDD28","var(--sb-lime)","لمسة صغيرة فقط، لا سطح")+
      sw("البرونزي","--sb-bronze","rgb(var(--sb-bronze))","تمييز ثانوي (السلفة)")+sw("الفحمي","--sb-char · #383837","var(--sb-char)","")+sw("البترولي","--sb-deep · #08343B","var(--sb-deep)","الهيدر والفوتر")+
      sw("التدرّج","--sb-grad","var(--sb-grad)","السطح الملوّن الوحيد في الصفحة")+"</div>")+
    stage("الأسطح والنصوص والخطوط","تتغير مع الوضع",'<div class="cl-sw">'+sw("الخلفية","--sb-bg","rgb(var(--sb-bg))")+sw("السطح","--sb-surface","rgb(var(--sb-surface))")+sw("السطح الثاني","--sb-surface2","rgb(var(--sb-surface2))","داخل الخانات")+
      sw("الناعم","--sb-soft","var(--sb-soft)","hover، لوحة داخلية")+sw("النص","--sb-ink","rgb(var(--sb-ink))")+sw("النص الثاني","--sb-ink2","rgb(var(--sb-ink2))")+sw("الخافت","--sb-muted","rgb(var(--sb-muted))","الوصف والتواريخ")+
      sw("الخط","--sb-line","var(--sb-line)","حدود الكروت")+sw("الخط الأقوى","--sb-line2","var(--sb-line2)","حدود الخانات والأزرار")+"</div>")+
    stage("ألوان الحالة","لون بالمعنى",'<div class="cl-sw">'+sw("قيد الإجراء","--sb-wait","var(--sb-wait-bg)",'<span style="color:var(--sb-wait)">نص الحالة</span>')+sw("تم / موافق","--sb-ok","var(--sb-ok-bg)",'<span style="color:var(--sb-ok)">نص الحالة</span>')+
      sw("مرفوض / متأخر","--sb-bad","var(--sb-bad-bg)",'<span style="color:var(--sb-bad)">نص الحالة</span>')+sw("تنبيه / قريبًا","--sb-warn","var(--sb-warn-bg)",'<span style="color:var(--sb-warn)">نص الحالة</span>')+
      sw("ينتظرك","--sb-alert · #D65C48","var(--sb-alert)","عدّاد شيء ينتظر قرارك")+"</div>"));

  function ty(name,code,style,text){return "<li><small>"+name+"<code>"+code+'</code></small><span style="'+style+'">'+text+"</span></li>"}
  var D="font-family:Alexandria,sans-serif;";
  sec("الأساسيات","type","الخطوط والأحجام","","خطّان فقط: Alexandria للعناوين والأرقام، وIBM Plex Sans Arabic للنص. الوزن من 300 إلى 500، ولا يُستخدم bold ثقيل. الأرقام الكبيرة خفيفة الوزن. سطر النص 1.7 على الأقل.",null,
    stage("السلّم","","<ul class=\"cl-type\">"+ty("عنوان الصفحة","Alexandria 300 · 48",D+"font-weight:300;font-size:clamp(32px,4vw,48px);line-height:1.2","طلباتي")+
      ty("رقم بارز","Alexandria 300 · 44",D+"font-weight:300;font-size:44px;line-height:1","<bdi>50</bdi> ر.ع")+ty("عنوان حوار","Alexandria 400 · 20",D+"font-size:20px","طلب إجازة جديد")+
      ty("عنوان قسم","Alexandria 400 · 17",D+"font-size:17px",'قيد الإجراء <small style="font-size:13px;font-family:inherit">2</small>')+
      ty("عنوان صف","Plex 500 · 15","font-weight:500;font-size:15px","إجازة سنوية")+ty("نص","Plex 400 · 14.5 / 1.7","font-size:14.5px;line-height:1.7","قدّم طلب إجازة أو سلفة أو انصراف مبكر، وتابع مساره حتى القرار.")+
      ty("وصف","Plex 400 · 13.5 · muted","font-size:13.5px;color:rgb(var(--sb-muted))","تُخصم مرة واحدة من الراتب")+ty("تسمية صغيرة","Plex 400 · 12.5 · muted","font-size:12.5px;color:rgb(var(--sb-muted))","منذ يومين · 14 ديسمبر")+"</ul>"));

  var SP=[4,8,12,16,20,24,32,44,56];
  sec("الأساسيات","space","المسافات والزوايا والظلال","--sb-r-*","المسافات من سلّم واحد (مضاعفات 4). الزوايا: 24 للكارت، 20 للصف والقائمة، 14 للخانة، 12 لمربع الأيقونة، وكبسولة للأزرار والشرايح. الظل للطبقات العائمة فقط (الحوار، الإشعار، السطح الملوّن)، ولا ظل على الأزرار.",null,
    stage("المسافات","px",'<div class="cl-sp">'+SP.map(function(n){return '<div><i style="width:'+n+"px;height:"+n+'px"></i>'+n+"</div>"}).join("")+"</div>")+
    stage("الزوايا","",'<div class="cl-rad">'+[["xs",10,"شارة صغيرة"],["s",12,"مربع أيقونة"],["m",14,"خانة، لوحة"],["l",20,"صف، قائمة"],["xl",24,"كارت"],["2xl",28,"حوار، سطح ملوّن"],["pill",99,"زر، شريحة"]].map(function(r){
      return '<div><i style="border-radius:'+Math.min(r[1],28)+'px"></i>'+r[1]+" · "+r[2]+"</div>"}).join("")+"</div>")+
    stage("الظلال","",grid([cell("بلا ظل",'<div class="sb-card" style="padding:16px;width:100%">كارت</div>',"border: --sb-line",{l:1}),
      cell("طبقة عائمة",'<div class="sb-card" style="padding:16px;width:100%;box-shadow:var(--sb-pop)">حوار</div>',"--sb-pop",{l:1}),
      cell("السطح الملوّن",'<div class="sb-feature" style="padding:16px;width:100%">رصيد الإجازة</div>',".sb-feature",{l:1})],200)));

  var ICN=["plus","x","ok","chev","back","go","search","leave","cash","exit","clock","eye","doc","up","down","bell","user","users","inbox","info","alert","edit","trash","mail","star","lock","sun","moon"];
  sec("الأساسيات","icons","الأيقونات","I()","أيقونات خطية بسُمك 1.8 على مربع 24، بحجم 17 داخل الأزرار و19–22 داخل مربع الأيقونة. الأسهم تنعكس في العربية («رجوع» يشير لليمين و«التالي» لليسار)، والساعة والشعار لا ينعكسان.",["كل الصفحات"],
    stage("المجموعة","stroke 1.8 · 24×24",'<div class="cl-icons">'+ICN.map(function(k){return "<div>"+IC[k]+k+"</div>"}).join("")+"</div>"));

  /* ===================== المكوّنات ===================== */
  function B(cls,txt,ic,extra){return '<button type="button" class="'+cls+'"'+(extra||"")+">"+(ic?IC[ic]:"")+(txt||"")+"</button>"}
  sec("المكوّنات","buttons","الأزرار",".sb-btn","زر أساسي واحد لكل نموذج أو بطاقة، ومعه زر ثانوي محدّد. الزر يحتفظ باسمه في التأكيد والإشعار. الزر غير المتاح يُخفى، أو يُعطَّل مع ذكر السبب.",["طلباتي","الشكاوى","المكتبة","حسابي","التدريب","الأخبار"],
    stage("الأنواع",OK+' <span class="cl-spec">44 · pill · 14/500</span>',grid([cell("أساسي",B("sb-btn","تقديم الطلب","plus"),".sb-btn",{pick:1}),cell("ثانوي",B("sb-btn sb-ghost","إلغاء"),".sb-ghost"),
      cell("ناعم",B("sb-btn sb-soft","تأكيد الاطلاع","eye"),".sb-soft"),cell("حذف / رفض",B("sb-btn sb-danger","رفض الطلب"),".sb-danger"),cell("حذف ثانوي",B("sb-btn sb-danger sb-ghost","سحب الطلب"),".sb-danger.sb-ghost"),
      cell("رابط",B("sb-btn sb-link","عرض التفاصيل"),".sb-link"),cell("أيقونة",B("sb-icon","","x",' aria-label="إغلاق"')+B("sb-icon","","edit",' aria-label="تعديل"'),".sb-icon"),
      cell("مشاركة",'<div class="sb-share">مشاركة'+B("sb-icon","","mail",' aria-label="بالبريد"')+B("sb-icon","","doc",' aria-label="نسخ الرابط"')+"</div>",".sb-share"),cell("على سطح ملوّن",'<div class="sb-feature" style="padding:12px;border-radius:16px;box-shadow:none">'+B("sb-btn sb-on-color","طلب إجازة","plus")+"</div>",".sb-on-color")]))+
    stage("الحالات","مرّر الماوس أو استخدم Tab للتجربة",grid([cell("عادي",B("sb-btn","حفظ")),cell("مرور الماوس",B("sb-btn is-hover","حفظ")),cell("تركيز (لوحة المفاتيح)",B("sb-btn is-focus","حفظ")),
      cell("غير متاح",B("sb-btn","حفظ","",' disabled')+'<small style="flex-basis:100%;text-align:center;font-size:12px;color:rgb(var(--sb-muted))">يوجد طلب سلفة قيد الإجراء</small>'),
      cell("جارٍ الإرسال",B("sb-btn","حفظ","",' aria-busy="true"')),cell("جرّبه: اضغط",B("sb-btn","إرسال","",' data-cl-busy'))],140))+
    stage("الأحجام","34 · 44 · 50",grid([cell("صغير · داخل كارت مضغوط",B("sb-btn sb-btn-s","موافقة","ok")+B("sb-btn sb-ghost sb-btn-s","رفض"),".sb-btn-s"),cell("عادي",B("sb-btn","تقديم الطلب")),
      cell("كبير · زر الحوار الرئيسي",B("sb-btn sb-btn-l","إرسال الطلب"),".sb-btn-l")],220))+
    today([cell("طلباتي · الشكاوى · المكتبة",B("v2r-btn","تقديم الطلب")+B("v2r-ghost","إلغاء"),".v2r-btn / .v2c-btn / .v2l-btn",{pick:1}),
      cell("حسابي",B("v2p-btn","حفظ")+'<button class="v2p-btn v2p-btn-ghost" type="button">إلغاء</button>',".v2p-btn · 38 (الملفات 36، التعديل 40)"),
      cell("زر بطاقة النوع",B("v2r-kb","طلب سلفة","plus"),".v2r-kb · 46px محدّد"),
      cell("تأكيد الاطلاع",B("v2r-seen","تأكيد الاطلاع","eye"),".v2r-seen · 32px · زاوية 10"),
      cell("زر الحوار",'<div class="v2r-dlg" style="position:static;display:block;width:100%;padding:0;border:0;box-shadow:none;background:none"><footer>'+B("v2r-btn","إرسال الطلب")+"</footer></div>","dialog footer · 50px · #0A8BA0",{l:1}),
      cell("تتبّع الشكوى (ليموني)",'<div class="v2c-track" style="padding:10px;border-radius:14px;background:var(--sb-grad)">'+B("v2c-ghost","تتبّع")+"</div>",".v2c-track .v2c-ghost"),
      cell("الأخبار",'<div class="v2nr-foot" style="margin:0"><div class="v2nr-acts" style="margin:0"><a class="v2nr-link" href="#buttons">فتح الرابط</a></div></div>',".v2nr-foot .v2nr-link · 40 · 13/600")],
      ["ثلاث صفحات (طلباتي والشكاوى والمكتبة) متفقة: 44px، #0B7689، hover أغمق. هذا هو الشكل المعتمد.","«حسابي» فيها ثلاثة ارتفاعات (38 للأساسي، 36 للملفات، 40 للتعديل) والـhover يفتح اللون بدل ما يغمّقه، و«الأخبار» 40 بوزن 600، وأزرار الرئيسية البيضاء 44 بوزن 600: الكل يتوحّد على 44 (أو 34 الصغير) وhover أغمق ووزن 500.",
       "زر الحوار الرئيسي بلون #0A8BA0 بدل #0B7689: يصبح .sb-btn-l بنفس لون الأساسي.","«تأكيد الاطلاع» شكله خاص (زاوية 10، 32px): يصبح .sb-btn.sb-soft.sb-btn-s.","الليموني كخلفية زر في ثلاثة أماكن: «تتبّع» في الشكاوى، و«بحث» في هيرو الرئيسية، وhover زر السياسات. القاعدة في sindbad-ui: الليموني لمسة صغيرة لا سطح، فتصبح الثلاثة .sb-on-color (أبيض) على الأسطح الملوّنة. قرارك: لو تحب الليموني يبقى لزر البحث في الهيرو فقط، قل."],230));

  function CH(t,on,n){return '<label class="sb-chip"><input type="radio" name="cl-ch"'+(on?" checked":"")+">"+t+(n!=null?" <small>"+n+"</small>":"")+"</label>"}
  function CB(t,on,n){return '<button type="button" class="sb-chip" aria-pressed="'+!!on+'" data-cl-chip>'+t+(n!=null?" <small>"+n+"</small>":"")+"</button>"}
  sec("المكوّنات","chips","الشرايح والفلاتر",".sb-chip","لاختيار واحد من عدة قيم داخل نموذج (راديو)، أو لتصفية قائمة (زر بحالة مضغوط). العدد بجانب الاسم بلون خافت.",["طلباتي","الشكاوى","المكتبة","الزملاء","التدريب"],
    stage("داخل نموذج: اختيار واحد",OK+' <span class="cl-spec">38 · pill · 13.5</span>','<div class="sb-chips">'+CH("مرضية")+CH("سنوية",1)+CH("طارئة")+CH("بدون راتب")+"</div>")+
    stage("فوق قائمة: تصفية","",'<div class="sb-chips">'+CB("الكل",1,12)+CB("إجازة",0,7)+CB("سلفة",0,3)+CB("انصراف مبكر",0,2)+"</div>")+
    stage("الحالات","",grid([cell("عادي",'<span class="sb-chip">سنوية</span>'),cell("مرور الماوس",'<span class="sb-chip is-hover">سنوية</span>'),cell("مختار",'<span class="sb-chip" aria-pressed="true">سنوية</span>'),
      cell("تركيز",'<span class="sb-chip is-focus">سنوية</span>'),cell("غير متاح",'<label class="sb-chip"><input type="radio" disabled>بدون راتب</label>')]))+
    today([cell("طلباتي · نموذج",'<div class="v2r-chips"><label><input type="radio" name="cl-a" checked><span>سنوية</span></label><label><input type="radio" name="cl-a"><span>مرضية</span></label></div>',".v2r-chips · 40",{pick:1}),
      cell("الشكاوى · نموذج",'<div class="v2c-chips"><label><input type="radio" name="cl-b" checked><span>بيئة العمل</span></label><label><input type="radio" name="cl-b"><span>الرواتب</span></label></div>',".v2c-chips · 38 · padding 14"),
      cell("طلبات الموظفين · تصفية",'<div class="v2r-kf" style="margin:0"><button type="button" aria-pressed="true">الكل <small>12</small></button><button type="button">إجازة <small>7</small></button></div>',".v2r-kf · 36px · زر")],
      ["الثلاثة متشابهة في الفكرة، والفرق في الارتفاع (36 / 38 / 40) والمسافة الداخلية (14 / 16) وغياب hover في طلباتي.","المعتمد: 38px، padding 15، hover ناعم، والمختار حدّ بحري وخلفية بحري 13%، في النموذج والتصفية."]));

  sec("المكوّنات","tabs","التبويبات والتحكم المقسّم",".sb-tabs · .sb-seg","التبويب يغيّر ما تحته فقط، وما فوقه ثابت. العدّاد على التبويب عند وجود عناصر تنتظر. المقسّم لاختيار واحد من 2–4 قيم قصيرة (فاتح / داكن، شبكة / قائمة).",["طلباتي","التدريب","المكتبة","حسابي"],
    stage("تبويبات",OK,'<div class="sb-tabs" role="tablist" data-cl-tabs><button role="tab" aria-selected="true">طلباتي</button><button role="tab" aria-selected="false">فريقي <i class="sb-count">3</i></button><button role="tab" aria-selected="false">السجل</button><button role="tab" aria-selected="false" class="is-focus">تركيز</button></div>')+
    stage("مقسّم","36 داخل 44",grid([cell("نصي",'<div class="sb-seg"><label><input type="radio" name="cl-s1" checked><span>شبكة</span></label><label><input type="radio" name="cl-s1"><span>قائمة</span></label></div>'),
      cell("بأيقونة",'<div class="sb-seg"><label><input type="radio" name="cl-s2" checked><span>'+IC.sun+'فاتح</span></label><label><input type="radio" name="cl-s2"><span>'+IC.moon+"داكن</span></label></div>")],220))+
    stage("العدّاد","20 · pill",grid([cell("عادي",'<i class="sb-count">3</i>',".sb-count"),cell("ينتظرك",'<i class="sb-count sb-count-alert">5</i>',".sb-count-alert"),cell("هادئ",'<i class="sb-count sb-count-quiet">12</i>',".sb-count-quiet")],140))+
    today([cell("حسابي","خط تحت التبويب النشط بالفيروزي، وعدّاد أحمر على «ملفي الوظيفي» و«الإقرارات»","تبويبات حسابي",{pick:1}),
      cell("الشكاوى · فلتر","شرايح 34 والعدد داخلها: «الكل 6 · جديدة 3 · قيد المراجعة 2»","فلتر الشكاوى"),
      cell("المكتبة · شبكة / قائمة",'<div class="sb-seg"><label><input type="radio" name="cl-gl" checked><span>'+IC.star+'شبكة</span></label><label><input type="radio" name="cl-gl"><span>'+IC.doc+"قائمة</span></label></div>","مبدّل العرض → .sb-seg"),
      cell("التدريب · تبويب ككارت",'<div class="v2t-tabs" style="width:100%"><button aria-selected="true"><b>المطلوب</b><small>دورتان</small><i>2</i></button><button><b>المكتمل</b><small>آخرها أمس</small><i>5</i></button></div>',".v2t-tabs",{l:1}),
      cell("نوع الطلب في الحوار",'<div class="v2r-seg" style="margin:0;width:100%"><label><input type="radio" name="cl-sg" checked><span>'+IC.leave+'إجازة</span></label><label><input type="radio" name="cl-sg"><span>'+IC.cash+"سلفة</span></label></div>",".v2r-seg · بطاقات 84px",{l:1})],
      ["تبويبات «حسابي» خط تحت النص، وتبويبات التدريب كروت كبيرة فيها وصف ورقم (الوصف يختفي تحت 640): الاثنان صحيحان لوظيفتين مختلفتين. (تبويبات طلباتي اتشالت من الصفحة، فـ.v2r-tabs كود غير مستخدم.) المقترح: .sb-tabs للتنقل، وكروت التدريب تبقى «بطاقة اختيار» (.sb-tile) لأنها تعرض ملخصًا.",
       "اختيار نوع الطلب في الحوار ببطاقات 84px مناسب (3 أنواع بأيقونات)، فيبقى. أي اختيار نصي قصير غيره يستخدم .sb-seg.","عدّاد «بانتظارك» أحمر (#D65C48) وعدّاد التبويب بحري: يصبحان .sb-count-alert و.sb-count."],260));

  function BD(c,t){return '<span class="sb-badge'+(c?" sb-badge-"+c:"")+'">'+t+"</span>"}
  sec("المكوّنات","badges","شارات الحالة",".sb-badge","كلمة الحالة كما هي في الواقع، بلون معناها: بحري لما يجري، أخضر لما تم، أحمر لما رُفض أو تأخر، برونزي لما يقترب، رمادي لما انتهى أو أُلغي.",["طلباتي","التدريب","المكتبة","السياسات","حسابي"],
    stage("الحالات",OK+' <span class="cl-spec">12.5 · pill · نقطة</span>','<div class="sb-chips">'+BD("","قيد الإجراء")+BD("","بانتظار المدير")+BD("ok","تمت الموافقة")+BD("ok","تم الاطلاع")+BD("bad","مرفوض")+BD("bad","متأخر")+BD("warn","ينتهي قريبًا")+BD("off","ملغى")+BD("off","بدون حساب")+"</div>")+
    stage("بأيقونة · حالات الإقرار","الإقرار والتدريب",'<div class="sb-chips"><span class="sb-badge sb-badge-ack sb-badge-i">'+IC.lock+'مطلوب تأكيد الاطلاع</span><span class="sb-badge sb-badge-i">'+IC.clock+'بانتظار إقرارك · باقي 5 أيام</span><span class="sb-badge sb-badge-ok sb-badge-i">'+IC.ok+'قرأته وأقررت به</span><span class="sb-badge sb-badge-bad sb-badge-i">'+IC.clock+"انتهى الموعد</span></div>")+
    today([cell("طلباتي",'<span class="v2r-st v2r-st-wait">قيد الإجراء</span><span class="v2r-st v2r-st-ok">مقبول</span><span class="v2r-st v2r-st-bad">مرفوض</span>',".v2r-st-*",{pick:1}),
      cell("التدريب",'<span class="v2t-st v2t-done">مكتمل</span><span class="v2t-st v2t-late">متأخر</span><span class="v2t-st v2t-soon">قريبًا</span>',".v2t-st.v2t-*"),
      cell("المكتبة",'<span class="v2l-st v2l-done" style="margin:0">'+IC.ok+"تم الاطلاع</span>",".v2l-st · نص وأيقونة")],
      ["الألوان نفسها في الصفحات الثلاث تقريبًا، والفرق في الحجم (12 / 12.5) والمسافة (3 / 4) وأن المكتبة تضع أيقونة بدل الخلفية.","المعتمد: شارة واحدة 12.5px بخمس درجات معنى، بنقطة في أولها، أو بأيقونة لحالات الإقرار والمواعيد كما في المكتبة والأخبار. «مطلوب تأكيد الاطلاع» وحدها بالليموني لأنها أهم ما يُطلب من الموظف. «قريبًا» موحّد أصلًا في المكتبة والتدريب بلون كهرماني (#A66A12 / #F2C46B)، فاعتمدته لـ.sb-badge-warn."]));

  var KI=function(ic,t){return '<span class="sb-ki'+(t?" sb-ki-"+t:"")+'">'+IC[ic]+"</span>"};
  sec("المكوّنات","cards","الكروت والأسطح",".sb-card · .sb-panel · .sb-tile · .sb-feature","أربعة أسطح فقط: كارت لكل قسم، ولوحة ناعمة داخله، وبطاقة تُضغط لبدء شيء، وسطح ملوّن واحد في الصفحة لأهم رقم. لا كارت داخل كارت بحدّين.",["كل الصفحات"],
    stage("الأسطح",OK,grid([cell("كارت · قسم",'<div class="sb-card" style="width:100%"><div class="sb-card-h"><h3>بياناتي</h3>'+B("sb-btn sb-link","تعديل")+'</div><p class="sb-sub">القسم: المبيعات · الفرع: مسقط</p></div>',".sb-card · 24 · padding 24",{l:1}),
      cell("لوحة داخل كارت",'<div class="sb-card" style="width:100%;padding:16px"><div class="sb-panel"><b>القسط الشهري</b> <span class="sb-fig" style="font-size:15px"><bdi>25</bdi> ر.ع</span></div></div>',".sb-panel · 14",{l:1}),
      cell("بطاقة تُضغط",'<button type="button" class="sb-tile" style="width:100%">'+KI("leave")+"<b>طلب إجازة</b><small>المتاح 7 أيام</small>"+IC.go+"</button>",".sb-tile · 20",{l:1}),
      cell("السطح الملوّن",'<div class="sb-feature" style="width:100%"><small>المتاح لك الآن</small><div style="font-family:Alexandria;font-weight:300;font-size:44px;line-height:1.1">7</div><small>أيام من 30</small></div>',".sb-feature · 28",{l:1})],200))+
    stage("مربع الأيقونة","40 · 12 / صغير 32",grid([cell("بحري · إجازة",KI("leave")),cell("برونزي · سلفة",KI("cash","bronze")),cell("ليموني · انصراف",KI("exit","lime")),cell("صغير",'<span class="sb-ki sb-ki-s">'+IC.doc+"</span>")],140))+
    stage("الحالات","",grid([cell("بطاقة عادية",'<button type="button" class="sb-tile" style="width:100%">'+KI("cash","bronze")+"<b>طلب سلفة</b><small>حتى 3 أشهر</small>"+IC.go+"</button>","",{l:1}),
      cell("مرور الماوس",'<button type="button" class="sb-tile is-hover" style="width:100%">'+KI("cash","bronze")+"<b>طلب سلفة</b><small>حتى 3 أشهر</small>"+IC.go+"</button>","",{l:1}),
      cell("تركيز",'<button type="button" class="sb-tile is-focus" style="width:100%">'+KI("cash","bronze")+"<b>طلب سلفة</b><small>حتى 3 أشهر</small>"+IC.go+"</button>","",{l:1})],250))+
    today([cell("الشكاوى · كارت",'<div class="v2c-card" style="padding:16px;width:100%"><h2 style="font-size:17px">تقديم شكوى</h2></div>',".v2c-card · 24",{pick:1,l:1}),
      cell("طلباتي · صف",'<div class="v2r-item" style="width:100%;padding:14px">صف طلب</div>',".v2r-item · 20",{l:1}),
      cell("طلباتي · بطاقة النوع",'<div class="v2r-kc v2r-kc-1" style="width:100%;padding:16px"><b>السلفة</b></div>',".v2r-kc · 26 · تدرّج",{l:1}),
      cell("طلباتي · كارت اللوحة الجانبية",'<div class="v2r-sc" style="width:100%">كارت مضغوط</div>',".v2r-sc · 16",{l:1})],
      ["الزوايا اليوم: 16 و20 و22 و24 و26 و28 للأسطح نفسها تقريبًا. المعتمد: 24 للكارت، 20 للصف والبطاقة، 16 للكارت المضغوط داخل لوحة، 28 للسطح الملوّن.",
       "بطاقات الأنواع في طلباتي فيها تدرّج لون ونقط خفيفة (اختيار محمد 2026-11-30): تبقى خاصة بطلباتي كـ«بطاقة رصيد»، ولا تتكرر بشكل آخر."],220));

  function ROW(ic,t,b,sub,fig,tone){return '<li><button type="button" class="sb-row">'+KI(ic,tone)+'<span class="sb-row-main"><span class="sb-row-t">'+t+" "+b+"</span><small>"+sub+'</small></span><span class="sb-row-end"><span class="sb-fig">'+fig+"</span>"+IC.chev.replace("<svg",'<svg width="18" height="18" style="color:rgb(var(--sb-muted))"')+"</span></button></li>"}
  sec("المكوّنات","lists","القوائم والصفوف",".sb-list · .sb-row","عناصر من نوع واحد تُعرض في قائمة واحدة بحدّ واحد وخطوط فاصلة رفيعة: أيقونة النوع، ثم العنوان والحالة، ثم الوصف، والرقم المهم في الطرف.",["طلباتي","المكتبة","التدريب","السياسات","الزملاء"],
    stage("قائمة",OK+' <span class="cl-spec">row 14/18 · line --sb-line</span>','<ul class="sb-list">'+ROW("leave","إجازة سنوية",BD("","بانتظار المدير"),"20 ديسمبر – 3 يناير · قُدّم منذ يومين","14 يومًا")+
      ROW("cash","سلفة",BD("ok","تمت الموافقة"),"على 3 أشهر · القسط <bdi>17</bdi> ر.ع شهريًا","<bdi>50</bdi> ر.ع","bronze")+
      ROW("exit","انصراف مبكر",BD("bad","مرفوض"),"9 ديسمبر · السبب: ضغط العمل في الفرع","<bdi dir=\"ltr\">2:30</bdi> م","lime")+"</ul>")+
    stage("الحالات","واحد · نص طويل · مرور",grid([cell("عنصر واحد",'<ul class="sb-list" style="width:100%">'+ROW("doc","سياسة الإجازات",BD("warn","ينتهي قريبًا"),"آخر موعد 15 ديسمبر","")+"</ul>","",{l:1}),
      cell("نص عربي طويل",'<ul class="sb-list" style="width:100%">'+ROW("doc","دليل إجراءات السلامة المهنية في صالات العرض والمستودعات والتركيبات الخارجية",BD("","قيد الاطلاع"),"أُرسل إلى جميع موظفي التركيبات والفروع الخارجية مع طلب تأكيد الاطلاع قبل نهاية الشهر","")+"</ul>","",{l:1}),
      cell("مرور الماوس",'<ul class="sb-list" style="width:100%"><li><div class="sb-row is-hover">'+KI("leave")+'<span class="sb-row-main"><span class="sb-row-t">إجازة مرضية</span><small>يوم واحد</small></span></div></li></ul>',"",{l:1})],300))+
    today([cell("طلباتي · صف مستقل",'<div class="v2r-item" style="width:100%"><div class="v2r-row" style="padding:12px 14px"><span class="v2r-ki">'+IC.leave+'</span><span class="v2r-main"><span class="v2r-tl"><span class="v2r-t">إجازة سنوية</span><span class="v2r-st v2r-st-wait">قيد الإجراء</span></span><small>منذ يومين</small></span><span class="v2r-fig">14 يومًا</span></div></div>',".v2r-item + .v2r-row",{pick:1,l:1}),
      cell("طلباتي · قائمة الموظفين",'<ul class="v2r-all" style="width:100%"><li style="grid-template-columns:36px minmax(0,1fr) auto"><span class="v2r-ai">'+IC.leave+'</span><span class="v2r-aw"><b>سالم الريامي</b><small>المبيعات</small></span><span class="v2r-st v2r-st-ok">مقبول</span></li></ul>',".v2r-all",{l:1})],
      ["الطلبات المفتوحة صفوف مستقلة (كل صف بحدّه)، والسابقة قائمة واحدة بخطوط فاصلة. المعتمد: قائمة واحدة بخطوط فاصلة للكل، والمفتوح يتميّز بقسمه وعنوانه لا بشكل مختلف.",
       "مربع الأيقونة 40 في طلباتي و36 في قائمة الموظفين و30 داخل الكارت المضغوط في اللوحة الجانبية: المعتمد 40، والصغير 32."],300));

  sec("المكوّنات","fields","الخانات",".sb-field · .sb-input","كل خانة: تسمية فوقها، ثم الخانة، ثم سطر مساعدة أو خطأ. ارتفاع واحد 44 وزاوية 14 وحلقة تركيز واحدة. لا شكل متصفح خام: لا أسهم أرقام، والأرقام تبدأ من اليمين، وكل خانة تاريخ أو وقت تظهر قيمتها بالعربية تلقائيًا (nav-v2.js يلفّها في <code>.v2-pk</code>).",["طلباتي","الشكاوى","حسابي","الدخول","المكتبة","الزملاء"],
    stage("الأنواع",OK+' <span class="cl-spec">44 · 14 · 14.5</span>','<div class="sb-two">'+
      '<label class="sb-field"><span class="sb-label">الاسم بالإنجليزية</span><input class="sb-input" dir="ltr" placeholder="Saif Al Balushi"></label>'+
      '<label class="sb-field"><span class="sb-label">المبلغ <small>(ر.ع)</small></span><input class="sb-input" type="number" inputmode="numeric" value="50"></label>'+
      '<label class="sb-field"><span class="sb-label">من تاريخ</span><input class="sb-input" type="date" value="2026-12-20"></label>'+
      '<label class="sb-field"><span class="sb-label">ساعة الانصراف</span><input class="sb-input" type="time"></label>'+
      '<label class="sb-field"><span class="sb-label">مدة السداد</span><select class="sb-input"><option>شهر واحد</option><option>شهران</option><option>3 أشهر</option></select></label>'+
      '<label class="sb-field"><span class="sb-label">البحث</span><span class="sb-search">'+IC.search+'<input class="sb-input" type="search" placeholder="ابحث عن زميل أو قسم"></span></label>'+
      '</div><label class="sb-field"><span class="sb-label">سبب الطلب <small>(اختياري)</small></span><textarea class="sb-input" placeholder="اكتب السبب باختصار"></textarea><span class="sb-hint">يظهر للمدير المباشر فقط.</span></label>')+
    stage("الحالات","",grid([cell("عادي",'<input class="sb-input" placeholder="مثال: 50">',"",{l:1}),cell("مرور الماوس",'<input class="sb-input is-hover" value="50">',"",{l:1}),cell("تركيز",'<input class="sb-input is-focus" value="50">',"",{l:1}),
      cell("خطأ",'<input class="sb-input" aria-invalid="true" value="900"><p class="sb-err">الحد الأعلى للسلفة 300 ر.ع.</p>',"",{l:1}),cell("غير متاح",'<input class="sb-input" disabled value="مسقط">',"",{l:1}),
      cell("مساعدة",'<input class="sb-input" dir="ltr" value="OM12 0000 1234"><p class="sb-hint">يبدأ بـ OM ثم 21 رقمًا.</p>',"",{l:1})],200))+
    stage("الاختيار والملفات والرمز","",grid([cell("اختيار واحد",'<div class="sb-opts"><label class="sb-opt"><input type="radio" name="cl-o" checked><i></i>نعم، اطلعت على السياسة</label><label class="sb-opt"><input type="radio" name="cl-o"><i></i>لم أطلع بعد</label></div>',".sb-opt",{l:1}),
      cell("اختيار متعدد",'<div class="sb-opts"><label class="sb-opt"><input type="checkbox" checked><i></i>إشعار على الجوال</label><label class="sb-opt"><input type="checkbox"><i></i>رسالة واتساب</label></div>',".sb-opt checkbox",{l:1}),
      cell("مفتاح",'<label class="sb-switch"><input type="checkbox" checked><i></i>إظهار اسمي في الشكوى</label>',".sb-switch"),
      cell("رفع ملف",'<label class="sb-file"><input type="file" aria-label="رفع ملف">'+IC.up+"<b>اختر ملفًا أو اسحبه هنا</b><small>PDF أو صورة · حتى 5 ميجابايت</small></label>",".sb-file",{l:1}),
      cell("ملف مرفوع",'<div class="sb-filed">'+KI("doc")+'<span><b><bdi dir="ltr">passport-scan.pdf</bdi></b><small>1.2 ميجابايت · قيد المراجعة</small></span>'+B("sb-icon","","trash",' aria-label="حذف الملف"')+"</div>",".sb-filed",{l:1}),
      cell("كلمة المرور",'<span class="sb-pass"><input class="sb-input" type="password" value="sindbad2026" aria-label="كلمة المرور">'+B("sb-icon","","eye",' aria-label="إظهار كلمة المرور" data-cl-pass')+"</span>",".sb-pass",{l:1}),
      cell("رمز التحقق",'<div class="sb-otp">'+"<input inputmode=\"numeric\" maxlength=\"1\" aria-label=\"رقم\" value=\"4\">".repeat(3)+"<input inputmode=\"numeric\" maxlength=\"1\" aria-label=\"رقم\">".repeat(3)+"</div>",".sb-otp",{l:1})],260))+
    today([cell("طلباتي",'<div class="v2r-f" style="width:100%;margin:0"><span class="v2r-lb">المبلغ</span><input type="number" value="50"></div>',".v2r-f input · 44 / 50 · 14",{pick:1,l:1}),
      cell("الشكاوى",'<div class="v2c-f" style="width:100%;margin:0"><span class="v2c-lb">التفاصيل</span><textarea rows="2"></textarea></div>',".v2c-f textarea · 16",{l:1}),
      cell("المكتبة · بحث 46",'<label class="v2l-search" style="width:100%">'+IC.search+'<input placeholder="ابحث في المستندات"></label>',".v2l-search",{l:1}),
      cell("الزملاء · بحث 52",'<label class="v2g-search" style="width:100%;flex:none">'+IC.search+'<input placeholder="ابحث عن زميل"></label>',".v2g-search",{l:1}),
      cell("طلباتي · تاريخ",'<label class="v2r-pick" style="width:100%">'+IC.leave+'<span class="v2r-pv">20 ديسمبر</span><input type="date"></label>',".v2r-pick · 50",{l:1})],
      ["التاريخ في طلباتي له غلاف خاص (.v2r-pick)، وباقي الصفحات يلفّها nav-v2.js تلقائيًا (.v2-pk): المعتمد هو التلقائي، فيكفي كتابة input type=date بكلاس .sb-input.","الارتفاع 44 في الخانة النصية و50 في التاريخ والرقم داخل الحوار، والزاوية 14 في طلباتي و16 في الشكاوى. المعتمد: 44 و14 للكل.","البحث 46 في المكتبة و52 في الزملاء: المعتمد 44 بنفس شكل الخانة لكن كبسولة.",
       "التسمية 13 في طلباتي و13.5 في الشكاوى: المعتمد 13 خافت."],240));

  sec("المكوّنات","dialogs","الحوار",".sb-dlg","لعمل قصير يحتاج تركيزًا (طلب جديد، تأكيد ما لا يُتراجع عنه). في المنتصف على الكمبيوتر، ومن الأسفل على الجوال. زر رئيسي عريض وزر إلغاء. يُغلق بـ Esc وبزر الإغلاق.",["طلباتي","حسابي","الشكاوى","المكتبة"],
    stage("جرّبه",OK+' <span class="cl-spec">560 · 28 · padding 24/26</span>','<div class="sb-acts">'+B("sb-btn","فتح حوار طلب","plus",' data-cl-open="cl-dlg"')+B("sb-btn sb-danger sb-ghost","حوار تأكيد الحذف","trash",' data-cl-open="cl-dlg2"')+"</div>")+
    today([cell("طلباتي","حوار 580، زاوية 28، بلا رأس ثابت",".v2r-dlg",{pick:1}),cell("حسابي","حوار 480، رأس ثابت بخط فاصل، خلفية ضبابية",".v2p-dlg")],
      ["حوار طلباتي بلا خط تحت العنوان، وحوار حسابي برأس ثابت وخط فاصل وخلفية ضبابية. المعتمد: حوار طلباتي (560)، ورأس ثابت فقط حين يطول المحتوى عن الشاشة."]));

  sec("المكوّنات","sheets","اللوحة الجانبية",".sb-sheet","لعمل ينتمي للصفحة ويحتاج مساحة: طلبات تنتظر قرارك، أو تفاصيل شخص. تفتح من الطرف، والصفحة تبقى خلفها. فيها كروت مضغوطة بأزرار صغيرة.",["طلباتي"],
    stage("جرّبه",OK+' <span class="cl-spec">560 · --sb-bg</span>','<div class="sb-attn"><span class="sb-stack"><span class="sb-av sb-av-s">س</span><span class="sb-av sb-av-s sb-av-b">ح</span><span class="sb-av sb-av-s sb-av-c">ر</span></span><div><b>طلبات بانتظارك <i class="sb-count sb-count-alert">3</i></b><small>إجازتان وسلفة واحدة · أقدمها منذ يومين</small></div>'+B("sb-btn sb-btn-s","مراجعة","",' data-cl-open="cl-sheet"')+"</div>"));

  sec("المكوّنات","toast","الإشعار",".sb-toast","يقول ما حدث بالرقم، بنفس فعل الزر. يظهر أسفل الشاشة 4 ثوانٍ، وفوق شريط التنقل على الجوال. إجراء واحد اختياري (تراجع / عرض).",["طلباتي","حسابي","التدريب","المكتبة"],
    stage("الأنواع",OK,grid([cell("نجاح",'<div class="sb-toast" role="status">'+IC.ok+"تم إرسال الطلب إلى المدير المباشر "+"<button type=\"button\">عرض</button></div>","",{l:1}),
      cell("خطأ",'<div class="sb-toast sb-toast-bad" role="alert">'+IC.alert+"تعذّر الإرسال، تحقق من الاتصال ثم أعد المحاولة</div>","",{l:1})],300)+
      '<div class="sb-acts" style="margin-top:14px">'+B("sb-btn sb-ghost","أظهر إشعارًا","bell",' data-cl-toast')+"</div>")+
    today([cell("طلباتي · التدريب","داكن دائمًا، زر بحري فاتح",".v2r-toast / .v2t-toast",{pick:1}),cell("حسابي","فاتح دائمًا (#E7F1F2)، زر #0B7689 وزن 600",".v2p-toast")],
      ["إشعار حسابي فاتح وإشعار طلباتي والتدريب داكن. المعتمد: الداكن في الوضعين (يظهر فوق أي محتوى)، بأيقونة النتيجة."]));

  sec("المكوّنات","progress","التقدّم والمسار",".sb-prog · .sb-steps · .sb-ring","«7 من 9» مع شريط رفيع: لاكتمال الملف وعدد من اطّلع. المسار يبيّن أين وصل الطلب ومن بيده الآن. الحلقة لرقم واحد (درجة اختبار).",["حسابي","التدريب","المكتبة","طلباتي"],
    stage("الشريط",OK+' <span class="cl-spec">8 · pill</span>',grid([cell("جزئي",'<div class="sb-prog" style="width:100%"><div class="sb-prog-h"><span>اكتمال الملف</span><b>7 من 9</b></div><div class="sb-bar"><i style="width:78%"></i></div></div>',"",{l:1}),
      cell("صفر",'<div class="sb-prog" style="width:100%"><div class="sb-prog-h"><span>اطّلع</span><b>0 من 43</b></div><div class="sb-bar"><i style="width:0"></i></div></div>',"",{l:1}),
      cell("مكتمل",'<div class="sb-prog" style="width:100%"><div class="sb-prog-h"><span>التدريب</span><b>مكتمل</b></div><div class="sb-bar sb-bar-ok"><i style="width:100%"></i></div></div>',"",{l:1}),
      cell("حلقة",'<span class="sb-ring" style="--v:85">85%</span>',".sb-ring")],220))+
    stage("المسار","",'<ol class="sb-steps"><li class="ok"><i></i><b>تقديم الطلب</b><small>18 ديسمبر</small></li><li class="ok"><i></i><b>المدير المباشر</b><small>وافق · 19 ديسمبر</small></li><li class="now"><i></i><b>الموارد البشرية</b><small>قيد المراجعة</small></li><li><i></i><b>القرار</b><small>—</small></li></ol>'+
      '<ol class="sb-steps" style="margin-top:22px"><li class="ok"><i></i><b>تقديم الطلب</b><small>2 ديسمبر</small></li><li class="no"><i></i><b>المدير المباشر</b><small>رفض · ضغط العمل</small></li></ol>')+
    today([cell("حسابي","حلقات SVG للمؤشرات الخمسة، الأحمر للأقل من المطلوب","حلقات الأداء .v2p-rg",{pick:1}),
      cell("طلباتي · رصيد مقسّم",'<div class="sb-feature" style="padding:12px;width:100%;box-shadow:none"><div class="v2r-bar v2r-bar-s"><i class="f" style="flex:7"></i><i class="w" style="flex:3"></i><i class="t" style="flex:20"></i></div></div>',".v2r-bar.v2r-bar-s · 10 مقسّم",{l:1})],
      ["لا يوجد اليوم شريط تقدّم عادي مستخدم: «حسابي» تعرض حلقات، وطلباتي والتدريب شريطًا مقسّمًا (10) على السطح الملوّن. المعتمد: الحلقة لمؤشر واحد، والشريط 8 لـ«N من M» حين يأتي، والمقسّم لرصيد الإجازة والتدريب.","خطوات تتبّع الشكوى (جديدة · قيد المراجعة · مغلقة) هي نفس .sb-steps."],260));

  sec("المكوّنات","avatars","الصورة الشخصية",".sb-av · .sb-stack","صورة الموظف إن وُجدت، وإلا أول حرف من اسمه على تدرّج الهوية. المجموعة تُعرض متداخلة مع «+N».",["طلباتي","الزملاء","حسابي","الرئيسية"],
    stage("الأحجام",OK,grid([cell("32",'<span class="sb-av sb-av-s">س</span>'),cell("40",'<span class="sb-av">س</span>'),cell("56",'<span class="sb-av sb-av-l">س</span>'),
      cell("صورة",'<img class="sb-av sb-av-l" src="static/people_2.jpg" alt="">'),cell("مجموعة",'<span class="sb-stack"><span class="sb-av sb-av-s">س</span><span class="sb-av sb-av-s sb-av-b">ح</span><span class="sb-av sb-av-s sb-av-c">ر</span><span class="sb-av sb-av-s sb-more">+4</span></span>')],130))+
    today([cell("طلباتي · تدرّج",'<span class="v2r-av" style="display:grid;place-items:center;width:40px;height:40px">س</span>',".v2r-av",{pick:1}),
      cell("طلباتي · بانتظارك",'<span class="v2r-wbn"><i>س</i><i>ح</i><i>ر</i></span>',".v2r-wbn · ألوان مصمتة"),cell("الزملاء",'<span class="v2g-av">س</span>',".v2g-av · 44 / 52")],
      ["الأفاتار متدرّج في مكان ومصمت في مكان آخر، وبأحجام 32 و34 و40 و44 و52. المعتمد: ثلاثة أحجام (32 / 40 / 56) وتدرّج دائمًا، والمجموعة تأخذ تدرّجات البحري والبرونزي والرمادي بالترتيب."],150));

  sec("المكوّنات","empty","الحالة الفارغة والخطأ والتحميل",".sb-empty · .sb-skel","القائمة الفارغة تقول لماذا هي فارغة وما الخطوة التالية. الخطأ يقول ما حدث وما المطلوب. أثناء التحميل يظهر هيكل المحتوى لا دائرة دوّارة.",["طلباتي","المكتبة","التدريب","الشكاوى"],
    stage("الحالات",OK,grid([cell("فارغ",'<div class="sb-empty" style="width:100%"><span>'+IC.inbox+"</span><b>لا توجد طلبات بعد</b><p>عندما تقدّم طلب إجازة أو سلفة سيظهر هنا مع مساره.</p>"+B("sb-btn sb-btn-s","طلب جديد","plus")+"</div>","",{l:1}),
      cell("لا نتائج",'<div class="sb-empty" style="width:100%"><span>'+IC.search+"</span><b>لا نتائج لـ «تأمين»</b><p>جرّب كلمة أقصر أو امسح التصفية.</p>"+B("sb-btn sb-ghost sb-btn-s","مسح التصفية")+"</div>","",{l:1}),
      cell("خطأ",'<div class="sb-empty sb-empty-bad" style="width:100%"><span>'+IC.alert+"</span><b>تعذّر تحميل الطلبات</b><p>حدث خطأ في الاتصال. أعد المحاولة بعد قليل.</p>"+B("sb-btn sb-ghost sb-btn-s","إعادة المحاولة")+"</div>","",{l:1}),
      cell("تحميل",'<ul class="sb-list" style="width:100%">'+[1,2,3].map(function(){return '<li><div class="sb-row"><span class="sb-skel" style="width:40px;height:40px;border-radius:12px"></span><span class="sb-row-main"><span class="sb-skel" style="width:60%"></span><span class="sb-skel" style="width:35%;height:10px"></span></span></div></li>'}).join("")+"</ul>","",{l:1})],250))+
    stage("ملاحظة داخل كارت","",grid([cell("معلومة",'<p class="sb-note" style="margin:0">'+IC.info+"<span>تُخصم السلفة من الراتب بعد اعتماد الموارد البشرية.</span></p>","",{l:1}),
      cell("تحذير",'<p class="sb-note sb-note-bad" style="margin:0">'+IC.alert+"<span>المدة المطلوبة أكبر من رصيدك المتاح بيومين.</span></p>","",{l:1})],260))+
    today([cell("طلباتي",'<div class="v2r-nil" style="margin:0;width:100%;padding:24px"><span>'+IC.inbox+"</span><b>لا توجد طلبات</b></div>",".v2r-nil",{pick:1,l:1}),
      cell("المكتبة",'<div class="v2l-nil" style="margin:0;width:100%;padding:24px">'+IC.doc+"<b>لا مستندات</b></div>",".v2l-nil · أيقونة بلا دائرة",{l:1})],
      ["طلباتي تضع الأيقونة في دائرة ناعمة، والمكتبة والتدريب أيقونة مكشوفة. المعتمد: الدائرة، ومعها زر الخطوة التالية إن وُجدت."],220));

  sec("المكوّنات","heads","عناوين الأقسام و«عرض الكل» والملفات",".sb-sec-h · .sb-all · .sb-more · .sb-fi","عنوان القسم 22 خفيف ومعه سطر وصف، و«عرض الكل» رابط بسهم في طرف العنوان ينقل لصفحة القسم. التوسيع داخل نفس المكان بـ«عرض المزيد» يفتح ويغلق. والملف يُعرض بمربع نوعه.",["الرئيسية","طلباتي","حسابي","المكتبة","الأخبار"],
    stage("عنوان قسم في صفحة",OK+' <span class="cl-spec">38/300 · 15.5</span>','<div class="sb-sec-xl"><h2>آخر الأخبار</h2><p>قرارات الإدارة وإعلانات الموارد البشرية والفروع.</p><a class="sb-all" href="#heads">كل الأخبار'+IC.go+'</a></div>')+
    stage("عنوان داخل كارت أو لوحة",'<span class="cl-spec">22/400 · 17/400</span>','<div class="sb-sec-h"><h2>أحدث المستندات</h2><a class="sb-all" href="#heads">عرض الكل'+IC.go+'</a><p>ما نشرته الموارد البشرية خلال آخر 30 يومًا</p></div>'+
      '<h3 class="sb-h">قيد الإجراء <small>2</small></h3>')+
    stage("التوسيع","",'<details class="sb-more"><summary>الطلبات الملغاة (3)'+IC.chev+'</summary><p class="sb-sub">إجازة طارئة · 2 نوفمبر<br>سلفة · 14 أكتوبر<br>انصراف مبكر · 3 أكتوبر</p></details>')+
    stage("مربع الملف","40 × 48",grid([cell("PDF",'<span class="sb-fi sb-fi-pdf">PDF</span>'),cell("Word",'<span class="sb-fi sb-fi-doc">DOC</span>'),cell("Excel",'<span class="sb-fi sb-fi-xls">XLS</span>'),
      cell("في صف",'<div class="sb-filed" style="width:100%"><span class="sb-fi sb-fi-pdf">PDF</span><span><b>سياسة الإجازات 2026</b><small>12 صفحة · 1.4 ميجابايت</small></span>'+B("sb-icon","","down",' aria-label="تنزيل"')+"</div>","",{l:1,w:2})],140))+
    today([cell("طلباتي","عنوان 17 + عدد خافت",".v2r-h",{pick:1}),cell("الرئيسية · الشركة","عنوان قسم 26–38 خفيف + سطر 15.5 + «كل …» 12.5/600","عنوان القسم الكبير"),cell("الشركة · اللحظات","عناوين 24 و24–32 خفيفة",".v2c2-head h2 / .v2m-more h2"),cell("الرئيسية","مربع ملف 48×56، النوع 9.5/700",".v2d-fi"),cell("المكتبة","غلاف 4:3 في الشبكة، 48 في القائمة",".v2l-cov"),cell("حسابي","42×48، و38×42 في قائمة الإقرارات",".v2p-fi")],
      ["مستويان فعليًا: عنوان قسم في الصفحة 26–38 خفيف (الرئيسية والشركة)، وعنوان داخل كارت 17–24. المعتمد: .sb-sec-xl للأول، و22/400 و17/400 للثاني.","«كل طلبات الموظفين» تبدّل محتوى اللوحة، و«الإصدارات السابقة» في المكتبة تتوسّع، و«كل اللحظات» تنقل لصفحة: المعتمد «عرض الكل» = صفحة أو لوحة، و«عرض المزيد» = توسيع في المكان.",
       "مربع الملف بأربعة مقاسات (48×56 و42×48 و38×42 وغلاف 4:3) ووزن 700 في الرئيسية: المعتمد 40×48 ووزن 500، والغلاف الكبير يبقى لشبكة المكتبة فقط."]));

  var P="static/";
  sec("المكوّنات","tags","الوسوم",".sb-tag","الوسم يقول نوع الشيء (عام، شكوى، مقترح، OPPEIN)، والشارة تقول حالته. لا يُخلط بينهما: الوسم بلا نقطة وبلا أيقونة، وعلى الصورة يصبح شفافًا.",["الرئيسية","الأخبار","الشكاوى","التدريب","الزملاء"],
    stage("الأنواع",OK+' <span class="cl-spec">24 · 12/500</span>','<div class="sb-chips"><span class="sb-tag">عام</span><span class="sb-tag sb-tag-bad">شكوى</span><span class="sb-tag">مقترح</span><span class="sb-tag sb-tag-bronze">النماذج</span><span class="sb-tag sb-tag-plain">OPPEIN</span><span class="sb-tag">المدير المباشر</span>'+
      '<span style="display:inline-flex;padding:8px;border-radius:12px;background:url('+P+'news_gen_87.jpg) center/cover"><span class="sb-tag sb-tag-img">عام</span></span></div>')+
    today([cell("الرئيسية · على الصورة",'<span style="display:inline-flex;padding:8px;border-radius:12px;background:#33464a"><span class="sb-tag sb-tag-img" style="font-weight:600;padding:0 11px;min-height:26px">عام</span></span>',"tw · 26 · وزن 600"),
      cell("الشكاوى",'<span class="v2c-kind v2c-k-c">شكوى</span>',".v2c-kind · 24",{pick:1}),cell("الزملاء",'<span class="sb-tag">المدير المباشر</span>',"وسم داخل كارت الزميل")],
      ["الوسم في الرئيسية بوزن 600 وارتفاع 26، وفي الشكاوى 500 و24. المعتمد: 24 ووزن 500.","لم يكن للوسم اسم ثابت؛ كان يُستعار له شكل الشارة. من الآن: .sb-tag للنوع، و.sb-badge للحالة."]));

  sec("المكوّنات","media","بطاقات الصور",".sb-media · .sb-thumb · .sb-course","الصورة بطلة البطاقة: الخبر المميز والصورة في معرض اللحظات بالعنوان فوق الصورة على تدرّج داكن، وخبر القائمة بصورة صغيرة بجانبه، والدورة بصورة على الطرف. الصور حقيقية ومتنوعة وبأبعاد ثابتة.",["الرئيسية","الأخبار","اللحظات","التدريب","الأنظمة"],
    stage("الخبر المميز ومعرض الصور",OK,'<div class="cl-grid" style="--w:260px"><a class="sb-media" href="#media" style="aspect-ratio:4/3;grid-column:span 2"><img src="'+P+'moment_national_day.jpg" alt=""><span class="sb-media-cap"><span class="sb-meta"><span class="sb-tag sb-tag-img">عام</span>23 نوفمبر 2026<span class="sb-badge sb-badge-ack sb-badge-i">'+IC.lock+"مطلوب تأكيد الاطلاع</span></span><b>إعلان إداري بشأن تنظيم إجازة اليوم الوطني</b></span></a>"+
      '<a class="sb-media" href="#media" style="aspect-ratio:3/4"><img src="'+P+'moment_workshop.jpg" alt=""><span class="sb-media-cap"><b>ورشة خدمة العملاء</b><small>6 نوفمبر 2026</small></span></a></div>')+
    stage("خبر في قائمة","150 × 100 · 16",'<a class="sb-thumb" href="#media"><img src="'+P+'news_gen_107.jpg" alt=""><div><span class="sb-meta"><span class="sb-tag">عام</span>25 نوفمبر 2026<span class="sb-badge sb-badge-ok sb-badge-i">'+IC.ok+'تم الاطلاع</span></span><b>تعميم إداري: ضوابط التحول الرقمي لمتابعة التركيبات والصيانات</b></div></a>'+
      '<a class="sb-thumb" href="#media" style="border-top:1px solid var(--sb-line)"><img src="'+P+'news_gen_127.jpg" alt=""><div><span class="sb-meta"><span class="sb-tag">عام</span>19 نوفمبر 2026</span><b>فعّل إشعارات البوابة على جوالك</b></div></a>')+
    stage("دورة تدريبية","",'<div class="cl-grid" style="--w:340px"><div class="sb-course"><img src="'+P+'kitchen.jpg" alt=""><div><b>منتجات مطابخ OPPEIN 2026</b><p>الخامات والتشطيبات والملحقات الجديدة قبل وصولها إلى المعارض.</p><span class="sb-meta"><span class="sb-badge sb-badge-bad sb-badge-i">'+IC.clock+'انتهى الموعد</span>النتيجة 1 من 2</span></div></div>'+
      '<div class="sb-course"><img src="'+P+'wardrobe.jpg" alt=""><div><b>دليل تطبيق OPPEIN Delivery Manager</b><p>متابعة الطلبات من المصنع حتى التسليم.</p><span class="sb-meta"><span class="sb-badge sb-badge-ok">مكتمل</span>النتيجة 2 من 2</span></div></div></div>')+
    today([cell("الرئيسية","خبر مميز 24 + قائمة بصور 168×112",".v2n-*",{pick:1}),cell("الأخبار","شبكة أخبار ومقال مفتوح وأخبار ذات صلة",".v2nr-* / [data-sb=news-grid]"),cell("اللحظات","شبكة صور بعنوان فوق الصورة",".v2m-*"),cell("التدريب","دورة بصورة جانبية",".v2t-*")],
      ["الفكرة واحدة في الصفحات الأربع (صورة + تدرّج + عنوان أبيض)، لكن العنوان بين 18 و26 والزاوية بين 16 و24 والتدرّج مختلف في كل صفحة. المعتمد: زاوية 24، تدرّج واحد من 35%، عنوان 20 (26 للخبر المميز).",
       "وسم «عام» على الصورة بخلفية بيضاء 15%: يصبح .sb-tag-img."],200));

  sec("المكوّنات","people","بطاقات الأشخاص",".sb-person","الزميل في دليل الزملاء والقيادة في «الشركة»: الصورة أو الحرف، ثم الاسم والمسمى والقسم، ووسم العلاقة إن وُجدت، وزر «مراسلة» بالبريد فقط (لا أرقام هواتف). الفهرس الأبجدي على الطرف.",["الزملاء","الشركة","حسابي"],
    stage("الكارت",OK,'<div class="cl-grid" style="--w:330px"><div class="sb-person"><span class="sb-av sb-av-l">ح</span><div><b>حمد بن علي</b><span>مسؤول القياسات</span><small>القياسات · المكتب الرئيسي</small><span class="sb-tag">المدير المباشر</span></div>'+B("sb-btn sb-ghost sb-btn-s","مراسلة","mail")+"</div>"+
      '<div class="sb-person"><img class="sb-av sb-av-l" src="'+P+'people_1.jpg" alt=""><div><b>أسماء الحارثية</b><span>ممثلة خدمة العملاء</span><small>خدمات ما بعد البيع · المكتب الرئيسي</small></div>'+B("sb-btn sb-ghost sb-btn-s","مراسلة","mail")+"</div></div>")+
    stage("الفهرس الأبجدي","",'<div class="sb-az" aria-label="الفهرس"><a href="#people">ا</a><a href="#people">ب</a><span>ت</span><span>ث</span><a href="#people">ح</a><a href="#people">خ</a><span>د</span></div>')+
    today([cell("الزملاء",'<span class="v2g-av">ح</span>',".v2g-* · أفاتار 52/44",{pick:1}),cell("الشركة · القيادة","صف بأفاتار 56 وخط فاصل",".v2c2-*")],
      ["القيادة صفوف داخل كارت، والزملاء كروت مستقلة: الاثنان يأخذان محتوى .sb-person نفسه، والقيادة بلا زر.","زر «مراسلة» محدّد بأيقونة بريد في الزملاء؛ هو نفسه .sb-ghost.sb-btn-s."]));

  sec("المكوّنات","figures","الأرقام والملخصات",".sb-stat · .sb-rings · .sb-info · .sb-check","رقم بارز بخط خفيف وتحته تسميته؛ وصف حلقات لمؤشرات الأداء، والأقل من المطلوب بالأحمر؛ وصفوف بيانات (أيقونة، تسمية، قيمة)؛ وقائمة أهداف بعلامة صح.",["الشركة","حسابي","التدريب","الرئيسية"],
    stage("أرقام بارزة",OK,grid([cell("",'<div class="sb-stat" style="width:100%"><b dir="ltr">+20</b><span>عامًا في السوق العماني</span></div>',"",{l:1}),cell("",'<div class="sb-stat" style="width:100%"><b>7</b><span>فروع ومعارض</span></div>',"",{l:1}),cell("",'<div class="sb-stat" style="width:100%"><b>10</b><span>سنوات ضمان مكتوب</span></div>',"",{l:1})],200))+
    stage("حلقات المؤشرات","",'<div class="sb-rings"><div><span class="sb-ring" style="--v:96">96%</span><b>الالتزام بالحضور</b><small>ضمن الهدف</small></div><div><span class="sb-ring" style="--v:78">78%</span><b>إقرارات القراءة</b><small>7 من 9 · المتبقي 2</small></div><div><span class="sb-ring sb-ring-bad" style="--v:43">43%</span><b>اكتمال الملف</b><small style="color:var(--sb-bad)">3 من 7 · المتبقي 4</small></div></div>')+
    stage("بيانات وأهداف","",grid([cell("صفوف بيانات",'<ul class="sb-info"><li>'+IC.user+'<span>المسمى الوظيفي</span><b>مطور ويب</b></li><li>'+IC.users+'<span>المدير المباشر</span><b>خالد سعيد</b></li><li>'+IC.leave+'<span>تاريخ التعيين</span><b>3 مارس 2024</b></li><li>'+IC.mail+'<span>البريد</span><b dir="ltr" style="color:var(--sb-link)">demo.user@example.com</b></li></ul>',".sb-info",{l:1}),
      cell("قائمة أهداف",'<ul class="sb-check"><li>نمو مستدام للمبيعات في السوق المحلي</li><li>توسيع الانتشار في السلطنة</li><li>نظام إلكتروني متكامل</li></ul>',".sb-check",{l:1}),
      cell("روابط خارجية",'<div class="sb-acts"><a class="sb-pill" href="#figures">'+IC.user+'LinkedIn</a><a class="sb-pill" href="#figures">إضافة معرض الأعمال</a></div>',".sb-pill",{l:1})],260))+
    today([cell("حسابي","حلقات 64 بخط 4، الأحمر للأقل",".v2p-score / #v2p-perf",{pick:1}),cell("الشركة","بلاطة رقم 40 بلون فيروزي",".v2c2-*"),cell("طلباتي","صف أرقام: تسمية فوق رقم 20",".v2r-figs")],
      ["الرقم البارز 40 في الشركة و44 في طلباتي و64 في كارت الرصيد: المعتمد 40 في البلاطة، والكبير خاص بالسطح الملوّن.","رسم الأداء الخطي في «حسابي» يبقى خاصًا بها ولا يتكرر."],220));

  sec("المكوّنات","nav-side","التصنيفات والقوائم الجانبية",".sb-side · .sb-msgs","عمود جانبي بالتصنيفات (لون ونقطة وعدد) يصفّي ما بجانبه، كما في المكتبة. وقائمة رسائل تختار منها واحدة وتقرؤها بجانبها، كما في الشكاوى: النقطة الحمراء = غير مقروءة.",["المكتبة","الشكاوى"],
    stage("تصنيفات",OK,'<div style="max-width:260px"><ul class="sb-side"><li><button type="button" aria-current="true"><i></i>كل المستندات<small>18</small></button></li><li><button type="button" style="--c:#70CDDD"><i></i>اللوائح<small>8</small></button></li><li><button type="button" style="--c:#D09A68"><i></i>النماذج<small>3</small></button></li><li><button type="button" style="--c:#8B7CF6"><i></i>الهوية<small>2</small></button></li><li><button type="button" style="--c:#4CAF50"><i></i>الكتب والمراجع<small>5</small></button></li></ul></div>')+
    stage("قائمة رسائل","",'<ul class="sb-msgs" style="max-width:520px"><li><button type="button" aria-current="true"><b><i></i>بيئة العمل <span class="sb-tag sb-tag-bad">شكوى</span></b><em>جديدة</em><p>التكييف في مكتب العذيبة معطّل منذ أسبوعين، والحرارة تجعل العمل بعد الظهر صعبًا.</p><small>دون اسم · 22 نوفمبر 2026</small></button></li>'+
      '<li><button type="button"><b>الرواتب والمستحقات <span class="sb-tag sb-tag-bad">شكوى</span></b><em style="color:rgb(var(--sb-muted))">قيد المراجعة</em><p>عمولة شهر أكتوبر لم تُحتسب كاملة.</p><small>عمر فاروق · 17 نوفمبر 2026</small></button></li></ul>')+
    today([cell("المكتبة",'<span class="cl-spec">.v2l-cats</span>',"عمود التصنيفات",{pick:1}),cell("الشكاوى",'<span class="cl-spec">.v2c-unread</span>',"عنصر 14 · خلفية فيروزي 10%")],
      ["الشكاوى تكتب الحالة نصًا ملوّنًا بلا خلفية («جديدة»، «قيد المراجعة») بينما باقي الصفحات تستخدم الشارة: المعتمد داخل قائمة الرسائل نص ملوّن صغير لأنه سطر كثيف، وفي أي مكان آخر الشارة."]));

  sec("المكوّنات","slider","السلايدر",".sb-slide","لشرائح الرئيسية فقط: سهمان دائريان، وشرطات تبيّن الشريحة الحالية بالليموني، والعدّاد «01 / 05». يتوقف عند مرور الماوس.",["الرئيسية"],
    stage("التحكم",OK,'<div class="sb-slide">'+B("sb-icon","","back",' aria-label="السابق"')+B("sb-icon","","go",' aria-label="التالي"')+'<span class="sb-slide-n"><b>01</b> / 05</span><span class="sb-dashes"><i aria-current="true"></i><i></i><i></i><i></i><i></i></span></div>'));

  var APPS=[["Sindflow","المهام والمتابعة","#0A8BA0","users"],["Odoo","العملاء والمحاسبة","#8B5A7A","cash"],["مركز التدريب","المنصات والأدلة","#E8742E","star"],["Ayun","سيارات النقل","#3FA45B","exit"],["Dashboard","الإدارة الداخلية","#5E7377","lock"]];
  sec("المكوّنات","apps","بطاقات الأنظمة",".sb-app · .sb-app-l","كل نظام بلونه وأيقونته، بنفس اللون في الرئيسية وصفحة الأنظمة. في الرئيسية مختصرة (أيقونة واسم وسطر)، وفي «الأنظمة» كاملة (وصف، أين يفتح، تثبيت في الرئيسية).",["الرئيسية","الأنظمة"],
    stage("مختصرة · تطبيقاتي",OK,'<div class="cl-grid" style="--w:130px">'+APPS.map(function(a){return '<a class="sb-app" href="#apps" style="--c:'+a[2]+'"><span class="sb-app-i">'+IC[a[3]]+"</span><b>"+a[0]+"</b><small>"+a[1]+"</small></a>"}).join("")+"</div>")+
    stage("كاملة · الأنظمة","",'<div class="cl-grid" style="--w:320px"><div class="sb-app-l" style="--c:#0A8BA0"><span class="sb-app-i">'+IC.users+"</span><b>Sindflow</b><p>تنظيم مهام موظفي الشركة وتوزيعها ومتابعة تنفيذها.</p><small>يفتح في تبويب جديد</small>"+IC.up.replace("<svg",'<svg style="transform:rotate(45deg)"')+B("sb-btn sb-soft sb-btn-s","مثبّت في الرئيسية","ok")+"</div>"+
      '<div class="sb-app-l" style="--c:#B07A4A"><span class="sb-app-i">'+IC.doc+"</span><b>Project Manager</b><p>إدارة مشاريع الشركة ومتابعة سير العمل.</p><small>يفتح في تبويب جديد</small>"+IC.up.replace("<svg",'<svg style="transform:rotate(45deg)"')+B("sb-btn sb-ghost sb-btn-s","تثبيت في الرئيسية","plus")+"</div></div>")+
    today([cell("الرئيسية","مربع أيقونة داكن بلمسة لون خفيفة",".v2s-* / تطبيقاتي",{pick:1}),cell("الأنظمة","مربع أيقونة بلون مصمت مشبع (أخضر، برتقالي، بنفسجي، أزرق)","apps-v2")],
      ["النظام نفسه بلونين مختلفين: خافت في الرئيسية ومصمت مشبع في «الأنظمة». المعتمد: لون النظام بشفافية 16% والأيقونة بلونه، في الصفحتين، حتى لا تتنافس الألوان المشبعة مع ألوان الهوية.",
       "«مثبّت في الرئيسية» ناعم و«تثبيت في الرئيسية» محدّد: صحيح ويبقى (حالة وفعل)."],300));

  var DOCS=[["لائحة الحضور والانصراف","#70CDDD","4","bad","انتهى الموعد","clock"],["سياسة السرية وحماية البيانات","#70CDDD","","","بانتظار إقرارك · باقي 5 أيام","clock"],["دليل الموظف العام","#D09A68","2","ok","قرأته وأقررت به","ok"],["دليل الهوية البصرية","#8B7CF6","","off","بلا إقرار",""]];
  sec("المكوّنات","docs","بطاقات المستندات",".sb-doc","المستند في المكتبة: غلاف بلون تصنيفه، ورقم الإصدار، ونوع الملف، ثم العنوان والتاريخ والحجم، وتحتها حالة الإقرار. في القوائم يصبح صفًا بمربع الملف (.sb-filed).",["المكتبة","الرئيسية","حسابي","السياسات"],
    stage("في الشبكة",OK,'<div class="cl-grid" style="--w:200px">'+DOCS.map(function(d){return '<a class="sb-doc" href="#docs" style="--c:'+d[1]+'"><span class="sb-doc-cov">'+(d[2]?'<span class="sb-tag sb-tag-plain">الإصدار '+d[2]+"</span>":"")+"<em>PDF</em></span><b>"+d[0]+"</b><small>نُشر في 12 نوفمبر 2026 · 412 KB</small>"+
      (d[5]?'<span class="sb-badge sb-badge-i'+(d[3]?" sb-badge-"+d[3]:"")+'">'+IC[d[5]]+d[4]+"</span>":'<span class="sb-badge sb-badge-off">'+d[4]+"</span>")+"</a>"}).join("")+"</div>")+
    today([cell("المكتبة","غلاف 4:3 بورقة مائلة، وسم الإصدار وPDF، حالة بأيقونة",".v2l-cov",{pick:1}),cell("الرئيسية","مستند بارز بمعاينة كبيرة + قائمة بمربع 48×56",".v2d-*"),cell("حسابي","قائمة إقرارات بمربع 38×42",".v2p-acks")],
      ["الفكرة واحدة والمقاسات ثلاثة. المعتمد: الغلاف في شبكة المكتبة فقط، وفي أي قائمة .sb-filed بمربع 40×48، والحالة دائمًا .sb-badge بأيقونة."],220));

  sec("المكوّنات","one-offs","مكوّنات خاصة بصفحة واحدة","","هذه موجودة في صفحة واحدة، فلا تُعمّم كمكوّن عام، لكنها تُبنى من المكوّنات أعلاه (أزرار، شارات، حلقات، خانات) ولا تخترع شكلًا جديدًا. كل بند يفتح صفحته.",null,
    stage("القائمة","",'<ul class="sb-list">'+[["الرئيسية","home-fixed.html","هيرو الترحيب والبحث، كارت «أداؤك» على الهيرو، السلايدر، تكريم الشهر ولوحة الترتيب",".sb-on-color · .sb-ring · .sb-slide"],
      ["الأخبار","news.html","عرض الخبر كاملًا، الأخبار الأخرى، شريط المشاركة ونسخ الرابط، إقرار الخبر",".sb-share · .sb-badge-ack · .sb-thumb"],
      ["الألبوم","album.html","معرض الصور والعارض المكبّر بأسهم وعدّاد",".sb-media · .sb-slide"],
      ["حسابي","profile.html","غلاف الحساب والصورة القابلة للتغيير، شارات الإنجاز، رسم الأداء الخطي، التعديل في نفس الصف",".sb-rings · .sb-info · .sb-field"],
      ["الشكاوى","complaints.html","اختيار «بدون اسم / باسمي»، رمز التتبّع ونسخه والبحث به",".sb-opt · .sb-steps · .sb-on-color"],
      ["المكتبة","library.html","عارض PDF، مسار الإقرار برمز التحقق",".sb-dlg · .sb-otp · .sb-badge-ack"],
      ["التدريب","training.html","سؤال الاختبار والنتيجة والمراجعة، مواد الدورة",".sb-opt · .sb-ring · .sb-course"],
      ["الشركة","about-company.html","الهيكل الإداري، محطات الفروع",".sb-person · .sb-chip"],
      ["الدخول","login.html","نموذج الدخول والتسجيل، إظهار كلمة المرور، رمز التحقق",".sb-pass · .sb-otp"]].map(function(x){
      return '<li><a class="sb-row" href="'+x[1]+'" style="grid-template-columns:minmax(0,1fr) auto"><span class="sb-row-main"><span class="sb-row-t">'+x[0]+'</span><small>'+x[2]+'</small></span><span class="cl-spec">'+x[3]+"</span></a></li>"}).join("")+"</ul>"));

  sec("المكوّنات","attention","شريط «بانتظارك» والأرقام",".sb-attn · .sb-figs","سطر واحد فوق محتوى الصفحة يقول ما ينتظر قرار المستخدم ومن أصحابه، بزر واحد يفتح اللوحة الجانبية. والأرقام المختصرة صف واحد: تسمية خافتة فوق رقم.",["طلباتي","حسابي"],
    stage("الشريط",OK,'<div class="sb-attn"><span class="sb-stack"><span class="sb-av sb-av-s">س</span><span class="sb-av sb-av-s sb-av-b">ح</span></span><div><b>طلبات بانتظارك <i class="sb-count sb-count-alert">2</i></b><small>إجازة وسلفة · أقدمها منذ يومين</small></div>'+B("sb-btn sb-btn-s","مراجعة")+"</div>"+
      '<div class="sb-attn" style="margin-top:10px"><span class="sb-ki" style="color:var(--sb-ok);background:var(--sb-ok-bg)">'+IC.ok+"</span><div><b>لا طلبات بانتظارك</b><small>آخر قرار اتخذته أمس</small></div></div>")+
    stage("الأرقام","",'<dl class="sb-figs"><div><dt>رصيد الإجازة</dt><dd>7 أيام</dd></div><div><dt>السلفة الحالية</dt><dd><bdi>50</bdi> ر.ع</dd></div><div><dt>الانصراف هذا الشهر</dt><dd>مرة واحدة</dd></div></dl>'));

  sec("الهيكل","shell","الهيدر والقوائم والدرج والفوتر وشريط الأدوار","nav-v2 · role-v2","هذه أجزاء مشتركة تُبنى مرة واحدة لكل الصفحات، وهي ظاهرة في هذه الصفحة نفسها: الهيدر بالأعلى بقوائمه المنسدلة (بند + صورة)، والدرج على الجوال، وشريط التنقل السفلي، والفوتر، وشريط الأدوار للعرض أسفل الشاشة.",["كل الصفحات"],
    stage("أين أراها","",'<div class="cl-shell"><p class="sb-note" style="margin:0">'+IC.info+"<span>مرّر الماوس على «مساحتي» أو «الشركة» في الهيدر لرؤية القائمة. على عرض 375 افتح الدرج من زر القائمة. شريط الأدوار أسفل الشاشة يغيّر ما يظهر في «طلباتي» و«التدريب» و«حسابي».</span></p>"+
      '<div class="cl-grid" style="--w:200px">'+[["الهيدر","78px · --sb-deep · nav-v2.css"],["القائمة المنسدلة","بند بأيقونة ملوّنة + بطاقة صورة · nav-v2.js"],["الدرج","الجوال · نفس البنود"],["شريط التنقل السفلي","الجوال · 5 بنود"],["الفوتر","--sb-deep · روابط وشعار"],["شريط الأدوار","للعرض فقط · role-v2.js"],["لوحة الإشعارات","الجرس · غير المقروء بنقطة"],["البحث","نافذة بحث من الهيدر"],["شريط عنوان الصفحة","صورة · مسار · عنوان 48 خفيف · سطر"]].map(function(x){return cell(x[0],'<span class="cl-spec">'+x[1]+"</span>")}).join("")+"</div></div>"));

  /* ===================== the page ===================== */
  var groups=[];NAV.forEach(function(n){var g=groups[groups.length-1];if(!g||g[0]!==n[0])groups.push(g=[n[0],[]]);g[1].push(n)});
  var nav='<nav class="cl-nav" aria-label="أقسام المرجع">'+groups.map(function(g){return "<div><b>"+g[0]+"</b>"+g[1].map(function(n){return '<a href="#'+n[1]+'">'+n[2]+"</a>"}).join("")+"</div>"}).join("")+"</nav>";
  var dark=document.documentElement.dataset.theme!=="light";
  var top='<div class="cl-top"><p>هذه الصفحة هي المرجع الوحيد لشكل البوابة: كل صفحة جديدة أو معدّلة تُبنى من هذه المكوّنات فقط. تحت كل مكوّن شكله المعتمد وحالاته، ثم «الأشكال الحالية» كما هي في الصفحات اليوم، مع الفرق والقرار المقترح.</p>'+
    '<div class="sb-seg" role="radiogroup" aria-label="الوضع"><label><input type="radio" name="cl-theme" value="light"'+(dark?"":" checked")+"><span>"+IC.sun+'فاتح</span></label><label><input type="radio" name="cl-theme" value="dark"'+(dark?" checked":"")+"><span>"+IC.moon+"داكن</span></label></div>"+
    '<ul class="cl-key"><li><span class="cl-ok">الشكل المعتمد</span> ما تُبنى به الصفحات من الآن</li><li><span class="cl-old">الأشكال الحالية</span> ما في الصفحات اليوم، للمقارنة فقط</li><li><span class="cl-spec">.sb-btn</span> اسم الكلاس في components-v2.css</li></ul></div>';
  var how='<div class="cl-how"><h2>التعديل على المرجع</h2><ol><li>قل التعديل بكلامك على أي مكوّن (مثال: «الزرار الأساسي زاويته 12» أو «الشارة من غير نقطة»)، أو علّق على صورة من الصفحة.</li>'+
    "<li>يتغيّر المكوّن هنا أولًا في <code>components-v2.css</code> (الجزء الأول)، وتراه في الوضعين وعلى الجوال.</li><li>عندما تعتمد الصفحة كلها، قل «اشتغل باقي الموقع بناءً عليها» فتُنقل الصفحات إلى هذه المكوّنات صفحة بصفحة دون حذف أي وظيفة.</li></ol></div>";
  root.innerHTML='<div class="cl">'+nav+'<div class="cl-main">'+top+SEC.join("")+how+"</div></div>"+
    '<dialog class="sb-dlg" id="cl-dlg" aria-labelledby="cl-dlg-h"><header><h2 id="cl-dlg-h">طلب سلفة</h2>'+B("sb-icon","","x",' aria-label="إغلاق" data-cl-close')+"</header>"+
      '<div class="sb-two"><label class="sb-field"><span class="sb-label">المبلغ <small>(ر.ع)</small></span><input class="sb-input" type="number" value="50"></label><label class="sb-field"><span class="sb-label">مدة السداد</span><select class="sb-input"><option>شهر واحد</option><option>شهران</option></select></label></div>'+
      '<p class="sb-note" style="margin:0 0 16px">'+IC.info+"<span>تُخصم مرة واحدة من راتب يناير.</span></p>"+
      "<footer>"+B("sb-btn sb-btn-l","إرسال الطلب","",' data-cl-close data-cl-toast')+B("sb-btn sb-ghost sb-btn-l","إلغاء","",' data-cl-close')+"</footer></dialog>"+
    '<dialog class="sb-dlg" id="cl-dlg2" style="width:min(440px,calc(100vw - 32px))" aria-labelledby="cl-dlg2-h"><header><h2 id="cl-dlg2-h">حذف المستند؟</h2>'+B("sb-icon","","x",' aria-label="إغلاق" data-cl-close')+'</header><p class="sb-sub" style="margin:0 0 20px;font-size:14.5px">سيُحذف «passport-scan.pdf» نهائيًا ولا يمكن استرجاعه.</p>'+
      "<footer>"+B("sb-btn sb-danger","حذف المستند","",' data-cl-close')+B("sb-btn sb-ghost","إلغاء","",' data-cl-close')+"</footer></dialog>"+
    '<dialog class="sb-sheet" id="cl-sheet" aria-labelledby="cl-sh-h"><header><h2 id="cl-sh-h">طلبات بانتظارك</h2>'+B("sb-icon","","x",' aria-label="إغلاق" data-cl-close')+'</header><div><div style="display:grid;gap:10px">'+
      [["س","سالم الريامي","المبيعات · منذ يومين","leave","إجازة سنوية","20 – 26 ديسمبر","6 أيام",""],["ح","حمد الكندي","التركيبات · أمس","cash","سلفة","شهر واحد","<bdi>50</bdi> ر.ع","bronze"],["ر","راشد البلوشي","المعرض · اليوم","exit","انصراف مبكر","9 ديسمبر","<bdi dir=\"ltr\">2:30</bdi> م","lime"]].map(function(r,i){
        return '<div class="sb-card" style="padding:12px 14px;border-radius:16px;display:grid;gap:10px"><div style="display:flex;align-items:center;gap:10px"><span class="sb-av sb-av-s'+(i===1?" sb-av-b":i===2?" sb-av-c":"")+'">'+r[0]+'</span><span style="flex:1;display:grid"><b style="font-size:14px">'+r[1]+'</b><small style="font-size:12px;color:rgb(var(--sb-muted))">'+r[2]+"</small></span>"+BD("","بانتظارك")+"</div>"+
          '<div class="sb-panel" style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;padding:8px 10px">'+'<span class="sb-ki sb-ki-s'+(r[7]?" sb-ki-"+r[7]:"")+'">'+IC[r[3]]+'</span><span style="display:grid"><b style="font-size:13.5px">'+r[4]+'</b><small style="font-size:12px;color:rgb(var(--sb-muted))">'+r[5]+'</small></span><span class="sb-fig">'+r[6]+"</span></div>"+
          '<div style="display:flex;align-items:center;gap:6px">'+B("sb-btn sb-link","التفاصيل","",' style="margin-inline-end:auto"')+B("sb-btn sb-btn-s","موافقة","ok")+B("sb-btn sb-ghost sb-btn-s","رفض")+"</div></div>"}).join("")+
      "</div></div></dialog>"+'<div class="sb-toasts" aria-live="polite"></div>';

  root.querySelectorAll("code,.cl-spec,.cl-sw small").forEach(function(e){e.dir="ltr"});
  /* behaviour: theme, dialogs, toast, busy button, chips, tabs, the index following the scroll */
  root.addEventListener("change",function(e){var t=e.target;if(t.name!=="cl-theme")return;document.documentElement.dataset.theme=t.value;try{localStorage.setItem("sb_theme",t.value)}catch(x){}});
  var toasts=root.querySelector(".sb-toasts");
  function toast(){var d=document.createElement("div");d.className="sb-toast";d.setAttribute("role","status");d.innerHTML=IC.ok+"تم إرسال الطلب إلى المدير المباشر";toasts.appendChild(d);setTimeout(function(){d.remove()},4000)}
  root.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.dataset.clOpen){var d=document.getElementById(b.dataset.clOpen);d.showModal();return}
    if(b.hasAttribute("data-cl-close"))b.closest("dialog").close();
    if(b.hasAttribute("data-cl-toast"))toast();
    if(b.hasAttribute("data-cl-busy")){b.setAttribute("aria-busy","true");setTimeout(function(){b.removeAttribute("aria-busy")},1500)}
    if(b.hasAttribute("data-cl-pass")){var i=b.parentNode.querySelector("input");i.type=i.type==="password"?"text":"password"}
    if(b.hasAttribute("data-cl-chip"))b.parentNode.querySelectorAll("[data-cl-chip]").forEach(function(c){c.setAttribute("aria-pressed",String(c===b))});
    if(b.getAttribute("role")==="tab")b.parentNode.querySelectorAll("[role=tab]").forEach(function(c){c.setAttribute("aria-selected",String(c===b))});
  });
  root.querySelectorAll("dialog").forEach(function(d){d.addEventListener("click",function(e){if(e.target===d)d.close()})});
  var links=[].slice.call(root.querySelectorAll(".cl-nav a"));
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;
    links.forEach(function(a){var on=a.hash==="#"+en.target.id;a.setAttribute("aria-current",String(on));
      if(on&&innerWidth<=1000){var n=a.closest("nav"),ar=a.getBoundingClientRect(),nr=n.getBoundingClientRect();n.scrollBy({left:ar.left-nr.left-(nr.width-ar.width)/2,behavior:"smooth"})}})})},{rootMargin:"-30% 0px -65% 0px"});
    root.querySelectorAll(".cl-sec").forEach(function(s){io.observe(s)})}
  console.assert(NAV.length===SEC.length&&NAV.length>=15,"every section is in the index");
})();
