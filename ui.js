/* Shared shell, helpers and SAMPLE data for the dashboard v2.0 mockups. Nothing here comes from the database. */
/* Navigation (Mohamed, 2026-11-23: the flat strip, then grouped menus, were both rejected): a fixed side list where every
   page is always visible, grouped, and can fold to icons. Phones and tablets open the same list from one button.
   Each page: [file, title, what it is for, icon]. */
var NAV=[["index.html","نظرة عامة","","grid","الرئيسية"],
  {t:"الأشخاص",items:[["employees.html","الموظفون","الحسابات والبيانات والصلاحيات","users"],["reminders.html","تذكير الموظفين","كل ما ينتظر الموظفين في مكان واحد","clock","التذكير"],["alerts.html","التنبيهات","رسالة أو تذكير بإشعار أو واتساب","send"],["requests.html","الطلبات","الإجازات والسلف والانصراف المبكر","doc"],["acks.html","إقرارات القراءة","من قرأ المستندات ومن لم يقرأ","check","الإقرارات"],["honors.html","التكريم","موظف الشهر والأعلى مبيعًا","star"],["engagement.html","التفاعل","من يفتح الأخبار ويقرأ ويكمل حسابه","chart"],["complaints.html","الشكاوى والمقترحات","رسائل الموظفين المجهولة","mail"]]},
  {t:"الهيكل",items:[["branches.html","الفروع","فروع الشركة وعناوينها","pin"],["depts.html","الأقسام","أقسام الشركة ومديروها المباشرون","build"],["jobs.html","الوظائف","الوظائف ونوع القسم لكل وظيفة","list"]]},
  {t:"المحتوى",items:[["homeset.html","إعدادات الرئيسية","أقسام الرئيسية وصورتها والدوام","image","الرئيسية"],["slides.html","تذكيرات الرئيسية","الشريط المتحرك في رئيسية البوابة","bell","التذكيرات"],["news.html","الأخبار والإعلانات","ما يُنشر في رئيسية البوابة","doc","الأخبار"],["library.html","المكتبة","ملفات PDF وإصداراتها","folder"],["training.html","التدريب","الملفات والفيديوهات والأسئلة في مركز التدريب","cap"],["systems.html","الأنظمة والروابط","روابط الأنظمة وتطبيقات الجوال","link","الأنظمة"]]}];
var ICONS={send:"M21 3L3 10.5l7 2.5 2.5 7zM10 13L21 3",image:"M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M8.5 9.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2",grid:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",folder:"M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z",mail:"M3 6h18v12H3zM3 7l9 6 9-6",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",chart:"M4 20V10M10 20V4M16 20v-8M21 20H3",pin:"M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",cap:"M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5",list:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",build:"M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3",bell:"M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0",users:"M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-1a4 4 0 0 0-3-3.8M15.5 4.2a3.5 3.5 0 0 1 0 6.6",check:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 2",doc:"M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19",moon:"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",plus:"M12 5v14M5 12h14",link:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",phone:"M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2"};
function $(id){return document.getElementById(id)}
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML.replace(/"/g,"&quot;")}
function ltr(s){return '<span class="ltr">'+esc(s)+'</span>'}
function pc(a,b){return b?Math.round(a/b*100):0}
var ICON_MAP={"شبكة":"grid","قائمة":"list","مبنى":"build","مجلد":"folder","رسم بياني":"chart","موقع":"pin","تعليم":"cap","بريد":"mail","موقع ويب":"globe","موظفون":"users","ملف":"doc","ساعة":"clock","حماية":"check","نجمة":"star","رابط":"link","هاتف":"phone"};
function icName(n){return ICON_MAP[n]||"link"}
function ic(n,s){return '<svg width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>'}
function av(name){return '<span class="av" aria-hidden="true">'+esc(name.charAt(0))+'</span>'}
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove("on")},3200)}

/* ---------- sample data ---------- */
var D={
  stats:{emps:24,docs:82,news:4},
  depts:[
    {name:"العمليات",lead:"أحمد عدنان",read:22,pend:10,late:8,people:4},
    {name:"العذيبة",lead:"محمد نجيب",read:30,pend:12,late:6,people:5},
    {name:"صلالة",lead:"عمر صادق",read:15,pend:10,late:3,people:3},
    {name:"عبري",lead:"عماد درويش",read:10,pend:11,late:1,people:3},
    {name:"التسويق",lead:"مصطفى علاء",read:28,pend:4,late:0,people:2},
    {name:"الموارد البشرية",lead:"أحمد صالح",read:16,pend:0,late:0,people:0}
  ],
  reqs:[
    {name:"سالم الحارثي",meta:"العمليات · فرع صلالة"},
    {name:"ريم البلوشي",meta:"التسويق · المكتب الرئيسي"}
  ]
};
/* Employee requests: this dashboard follows them; the one decision taken here is HR's on advances (Mohamed, 2026-11-23).
   Path: the team leader decides a leave or an early leave in the portal; an advance (سلفة) goes to HR only, no team leader
   (Mohamed 2026-12-01: «المدير المباشر اى علاقته بالسلفه»). lead / hr = that step's decision once taken. */
var TODAY="2026-11-22";
var REQS=[
  {no:"REQ-1048",name:"أحمد عدنان",type:"إجازة",at:"2026-11-22 08:12",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-11-29",to:"2026-12-03",days:5,bal:18},why:"سفر عائلي."},
  {no:"REQ-1047",name:"عمر صادق",type:"سلفة",at:"2026-11-21 15:40",st:"قيد الإجراء",d:{amount:50,months:1},why:"مصاريف طارئة لصيانة السيارة."},
  {no:"REQ-1046",name:"مصطفى علاء",type:"انصراف مبكر",at:"2026-11-21 10:05",st:"قيد الإجراء",d:{date:"2026-11-24",time:"13:30"},why:"موعد في المستشفى."},
  {no:"REQ-1044",name:"أحمد صالح",type:"إجازة",at:"2026-11-17 09:30",st:"قيد الإجراء",d:{kind:"سنوية",from:"2026-12-06",to:"2026-12-17",days:11,bal:6},why:"زيارة الأهل خارج السلطنة."},
  {no:"REQ-1043",name:"محمد حسام",type:"إجازة",at:"2026-11-16 11:20",st:"معتمد",d:{kind:"سنوية",from:"2026-11-25",to:"2026-11-26",days:2,bal:14},why:"ظرف شخصي.",lead:{ok:true,at:"2026-11-16 14:02"}},
  {no:"REQ-1041",name:"خالد المعمري",type:"سلفة",at:"2026-11-12 13:15",st:"مرفوض",d:{amount:150,months:2},why:"التزامات مالية.",hr:{ok:false,at:"2026-11-13 09:10",note:"المبلغ يتجاوز الحد المسموح به، ويمكن تقديم طلب بمبلغ أقل."}},
  {no:"REQ-1039",name:"عمر صادق",type:"انصراف مبكر",at:"2026-11-10 08:50",st:"معتمد",d:{date:"2026-11-10",time:"14:00"},why:"مراجعة جهة حكومية.",lead:{ok:true,at:"2026-11-10 09:05"}},
  {no:"REQ-1036",name:"مصطفى علاء",type:"سلفة",at:"2026-11-05 12:00",st:"معتمد",d:{amount:60,months:1},why:"رسوم دراسية.",hr:{ok:true,at:"2026-11-06 10:30"}},
  {no:"REQ-1033",name:"أحمد عدنان",type:"إجازة",at:"2026-11-02 16:45",st:"ملغى",d:{kind:"مرضية",from:"2026-11-03",to:"2026-11-03",days:1,bal:18},why:"وعكة صحية."}
];
/* Anonymous complaints and suggestions (page name set by Mohamed 2026-11-23); kind is absent for a complaint. No sender field exists on purpose. code = the follow-up code the employee keeps. */
var COMPL=[
  {code:"SH-4821",cat:"بيئة العمل",at:"2026-11-22 07:55",st:"جديدة",x:"التكييف في مكتب العذيبة معطّل منذ أسبوعين، والحرارة تجعل العمل بعد الظهر صعبًا. بلّغنا المشرف أكثر من مرة ولم يتغيّر شيء."},
  {code:"SH-4817",cat:"الإدارة",at:"2026-11-20 14:10",st:"جديدة",x:"توزيع المناوبات في نهاية الأسبوع غير عادل، ونفس الأشخاص يأخذون المناوبة كل مرة."},
  {code:"SH-4812",kind:"مقترح",by:"هدى الكندي",cat:"بيئة العمل",at:"2026-11-19 11:05",st:"جديدة",x:"أقترح تخصيص ساعة أسبوعية لتدريب فريق المبيعات على منتجات OPPEIN الجديدة قبل وصولها للمعارض."},
  {code:"SH-4809",by:"عمر صادق",cat:"الرواتب والمستحقات",at:"2026-11-17 10:30",st:"قيد المراجعة",x:"عمولة شهر أكتوبر لم تُحتسب كاملة مع أن الهدف تحقق.",note:"تُراجع مع الحسابات."},
  {code:"SH-4796",cat:"الزملاء",at:"2026-11-11 16:45",st:"قيد المراجعة",x:"أحد الزملاء يتحدث مع العملاء بأسلوب غير لائق أمام بقية الفريق.",reply:"وصلت شكواك ونتابعها مع مدير الفرع. شكرًا لتنبيهك."},
  {code:"SH-4770",cat:"بيئة العمل",at:"2026-11-03 09:20",st:"مغلقة",x:"لا توجد مواقف كافية للموظفين في فرع صلالة.",reply:"تم الاتفاق مع إدارة المبنى على 6 مواقف إضافية تبدأ من 15 نوفمبر."}
];
/* Notifications for the person using the dashboard, newest first. tone: "" info, "ok" done, "bad" problem.
   Read state is kept per browser in localStorage "sb-read"; the first three start unread. */
var NOTES=[
  {id:"n8",ic:"cap",tone:"bad",t:"ينتهي موعد تدريب «منتجات مطابخ OPPEIN 2026» بعد 4 أيام",x:"لم يُجب عن أسئلته نصف الموجَّه لهم.",at:"اليوم 08:50",go:"training.html"},
  {id:"n7",ic:"users",t:"سجّل سالم الحارثي حسابًا جديدًا",x:"العمليات، فرع صلالة. بانتظار اعتمادك.",at:"اليوم 08:41",go:"employees.html",live:function(){return D.reqs.some(function(r){return r.name==="سالم الحارثي"})}},
  {id:"n6",ic:"doc",t:"طلب سلفة جديد من عمر صادق",x:"50 ر.ع على قسط واحد. بانتظار قرارك.",at:"أمس 15:40",go:"requests.html",live:function(){return REQS.some(function(r){return r.no==="REQ-1047"&&r.st==="قيد الإجراء"&&!r.hr})}},
  {id:"n5",ic:"users",t:"سجّلت ريم البلوشي حسابًا جديدًا",x:"التسويق، المكتب الرئيسي. بانتظار اعتمادك.",at:"أمس 16:05",go:"employees.html",live:function(){return D.reqs.some(function(r){return r.name==="ريم البلوشي"})}},
  /* counts come from the acknowledgements themselves (QA2 L-13), worked out when the bell is drawn */
  {id:"n4",ic:"clock",tone:"bad",at:"أمس 09:00",go:"acks.html",read:1,live:function(){var l=ACKS.reduce(function(n,a){return n+a.late},0);if(!l)return false;
    var top=D.depts.filter(function(d){return d.late}).sort(function(a,b){return b.late-a.late}).slice(0,2).map(function(d){return d.name});
    this.t=pl(l,"إقرار قراءة واحد تجاوز آخر موعد له","إقرارا قراءة تجاوزا آخر موعد لهما","إقرارات قراءة تجاوزت آخر موعد لها","إقرارًا تجاوزت آخر موعد لها");this.x=(top.length>1?"أكثرها في "+top.join(" و"):"كلها في "+top[0])+".";return true}},
  {id:"n3",ic:"check",tone:"ok",t:"اكتملت إقرارات الموارد البشرية",at:"2026-11-20",go:"acks.html",read:1,live:function(){var d=D.depts.filter(function(x){return x.name==="الموارد البشرية"})[0];if(!d||d.pend||!d.read)return false;
    this.x=d.read+" من "+d.read+" إقرارات مطلوبة قُرئت.";return true}},
  {id:"n2",ic:"bell",t:"نُشر خبر «إجازة اليوم الوطني العماني»",x:"يظهر لجميع الموظفين ويتطلب تأكيد الاطلاع.",at:"2026-11-12",go:"news.html",read:1}
];
function noteRead(){var r={};try{r=JSON.parse(localStorage.getItem("sb-read")||"{}")}catch(e){}NOTES.forEach(function(n){if(n.read&&r[n.id]==null)r[n.id]=1});return r}
function markRead(ids){var r=noteRead();ids.forEach(function(i){r[i]=1});try{localStorage.setItem("sb-read",JSON.stringify(r))}catch(e){}}
/* Recognition shown on the portal home (Mohamed's vision 2026-11-22: موظف الشهر والتوب سيلز).
   top.amt is the sales figure in OMR; it reaches employees only when showAmt is on. */
var MONTHS=["نوفمبر 2026","أكتوبر 2026","سبتمبر 2026","أغسطس 2026"];
var HONOR={
  eom:{name:"أحمد صالح",month:"نوفمبر 2026",why:"أنهى مراجعة ملفات جميع الموظفين قبل موعدها، ودعم الفروع في تسجيل الموظفين الجدد.",en:"",show:true},
  top:{month:"نوفمبر 2026",show:true,showAmt:false,list:[{name:"هدى الكندي",amt:18400},{name:"عماد درويش",amt:15250},{name:"عمر صادق",amt:12900}]},
  hist:[
    {kind:"eom",month:"أكتوبر 2026",name:"عمر صادق",why:"افتتاح معرض صلالة الجديد في موعده."},
    {kind:"top",month:"أكتوبر 2026",list:[{name:"عماد درويش",amt:16800},{name:"هدى الكندي",amt:14100},{name:"عمر صادق",amt:11300}]},
    {kind:"eom",month:"سبتمبر 2026",name:"مصطفى علاء",why:"حملة العودة للمدارس وأثرها على زيارات المعارض."},
    {kind:"top",month:"سبتمبر 2026",list:[{name:"هدى الكندي",amt:13900},{name:"عمر صادق",amt:12050}]}
  ]
};
/* the only decision taken in this dashboard: HR on an advance the team leader already approved (Mohamed, 2026-11-23) */
function hrQueue(){return REQS.filter(function(r){return r.type==="سلفة"&&r.st==="قيد الإجراء"&&!r.hr}).length}
/* a registration decided anywhere leaves the waiting list by name, not by position (QA2 H-01) */
function dropReq(name){D.reqs=D.reqs.filter(function(r){return r.name!==name})}
var EMPS=[
  {name:"محمد حسام",mail:"mohamed.hegazy@sindbad.om",no:142,dept:"التسويق",job:"مطور ويب",branch:"المكتب الرئيسي",role:"مدير النظام",st:"نشط",last:"2026-11-22 09:58"},
  {name:"مصطفى علاء",mail:"info@sindbad.om",no:21,dept:"التسويق",job:"مدير التسويق",branch:"المكتب الرئيسي",role:"مدير النظام",st:"نشط",last:"2026-11-15 18:01"},
  {name:"أحمد عدنان",mail:"ahmed.adnan@sindbad.om",no:179,dept:"العمليات",job:"مدير العمليات",branch:"المكتب الرئيسي",role:"الإدارة",lead:true,st:"نشط",last:"2026-11-21 11:32"},
  {name:"أحمد صالح",mail:"ahmed.saleh@sindbad.om",no:183,dept:"الموارد البشرية",job:"مدير الموارد البشرية",branch:"المكتب الرئيسي",role:"الموارد البشرية",st:"نشط",last:"2026-11-22 08:10"},
  {name:"عمر صادق",mail:"omar.sadek@sindbad.om",no:166,dept:"صلالة",job:"مدير الفرع",branch:"صلالة",role:"الإدارة",st:"نشط",last:"2026-11-21 18:20"},
  {name:"سالم الحارثي",mail:"salim.h@sindbad.om",no:201,dept:"العمليات",job:"فني تركيب",branch:"صلالة",role:"—",st:"بانتظار التفعيل",last:"—"},
  {name:"ريم البلوشي",mail:"reem.b@sindbad.om",no:202,dept:"التسويق",job:"مصممة",branch:"المكتب الرئيسي",role:"—",st:"بانتظار التفعيل",last:"—"},
  {name:"خالد المعمري",mail:"khalid.m@sindbad.om",no:158,dept:"العمليات",job:"مشرف توصيل",branch:"العذيبة",role:"—",st:"موقوف",last:"2026-10-30 14:02"},
  {name:"فهد الغافري",mail:"fahad.g@sindbad.om",no:203,dept:"عبري",job:"مبيعات",branch:"عبري",role:"—",st:"مرفوض",last:"—"},
  {name:"هدى الكندي",mail:"huda.k@sindbad.om",no:171,dept:"صلالة",job:"مبيعات",branch:"صلالة",role:"—",st:"نشط",last:"2026-11-20 09:12"},
  {name:"محمد نجيب",mail:"mohamed.najeeb@sindbad.om",no:112,dept:"العذيبة",job:"مدير الفرع",branch:"العذيبة",role:"الإدارة",st:"نشط",last:"2026-11-21 16:40"},
  {name:"عماد درويش",mail:"emad.darwish@sindbad.om",no:127,dept:"عبري",job:"مدير الفرع",branch:"عبري",role:"الإدارة",st:"نشط",last:"2026-11-20 10:15"}
];
/* active = the one scope every count uses (QA 2026-12-05): suspended, rejected and pending-activation staff are not counted or reminded */
function actives(){return EMPS.filter(function(e){return e.st==="نشط"})}
/* sample acknowledgements per active employee: [read, overdue, last reminder]; ACKS and D.depts are built from it after DOCS */
var ACK_SEED={"محمد حسام":[4,0],"مصطفى علاء":[5,0],"أحمد عدنان":[3,1],"أحمد صالح":[5,0],"عمر صادق":[4,0,"منذ 5 ساعات"],"هدى الكندي":[2,2],"محمد نجيب":[3,0],"عماد درويش":[1,3]};
var ACKS=[];
/* home: the three "last 10" lists of the current dashboard */
var REG=[["سالم الحارثي","العمليات","بانتظار الاعتماد","2026-11-22 08:41"],["ريم البلوشي","التسويق","بانتظار الاعتماد","2026-11-21 16:05"],["محمد حسام","التسويق","معتمد","2026-11-12 10:09"],["مصطفى علاء","التسويق","معتمد","2026-11-03 18:59"]];
var READS=[["مصطفى علاء","دليل إجراءات المبيعات والتصميم","الإصدار 2","2026-11-22 09:58"],["عمر صادق","دليل الموظف العام","الإصدار 3","2026-11-21 18:20"],["أحمد عدنان","دليل استخدام البوابة","الإصدار 2","2026-11-21 11:32"]];
var UNREAD=[["عماد درويش","دليل الموظف العام","الإصدار 3","2026-11-05"],["أحمد عدنان","دليل إجراءات المبيعات والتصميم","الإصدار 2","2026-11-05"],["هدى الكندي","دليل استخدام البوابة","الإصدار 2","2026-11-05"],["محمد نجيب","برنامج تدريب فريق المبيعات","الإصدار 1","2026-11-16"]];
/* img = sample cover in 03-assets/news (demo photos from the portal design folder); a real cover is uploaded in the news form */
var NEWS=[
  {ack:true,seen:6,img:"team.webp",t:"إجازة اليوم الوطني العماني",x:"تقرر إعطاء كامل الشركة إجازة مدتها أسبوع كامل للاحتفال باليوم الوطني العماني.",cat:"عام",date:"2026-11-12",main:true,st:"منشور"},
  {u:"https://sindbadportal.com/requests",ub:"تقديم طلب إجازة",img:"onboarding.webp",t:"تحديث نظام الإجازات",x:"تغيّرت طريقة تقديم طلب الإجازة: أصبح الطلب من البوابة مباشرة ويصل إلى المدير.",cat:"الموارد البشرية",date:"2026-11-11",st:"منشور"},
  {img:"kitchen.jpg",t:"افتتاح معرض صلالة الجديد",x:"المعرض الجديد في صلالة فتح أبوابه بتشكيلة مطابخ OPPEIN الكاملة.",cat:"المبيعات",date:"2026-11-08",st:"منشور"},
  {img:"leadership.webp",t:"دورة تدريب فريق المبيعات",x:"البرنامج التدريبي للربع القادم: المواعيد وطريقة التسجيل.",cat:"التدريب",date:"2026-11-05",st:"مسودة"}
];
/* Reminders strip on the portal home (the "slides"), in portal order; texts copied from the live home 2026-11-23.
   tag = the small label above the title, n title, x the one line under it, u = where «التفاصيل» goes (none = no button). */
var SLIDES=[
  {tag:"تذكير من اللائحة",n:"سجّل حضورك بالبصمة أو تطبيق السندباد",x:"هما الوسيلتان الوحيدتان المعتمدتان لإثبات الحضور والانصراف.",u:"https://sindbadportal.com/policies",st:"ظاهر"},
  {tag:"تذكير من اللائحة",n:"فترة السماح 15 دقيقة، مرة واحدة في الأسبوع",x:"المرة الثانية في الأسبوع نفسه تُحسب تأخيرًا.",u:"https://sindbadportal.com/policies",st:"ظاهر"},
  {tag:"تذكير من اللائحة",n:"قدّم طلب الإجازة السنوية قبل شهرين",x:"بدون موافقة نهائية مسبقة تُحسب أيام الإجازة انقطاعًا عن العمل.",u:"https://sindbadportal.com/policies",st:"ظاهر"},
  {tag:"تذكير من اللائحة",n:"سجّل كل عميل في CRM خلال 30 دقيقة",x:"العميل غير المسجّل يُحسب للفرع الذي يبدأ معه المعاملة.",u:"https://sindbadportal.com/policies",st:"ظاهر"},
  {tag:"تذكير من اللائحة",n:"ردّ على العميل خلال 3 ساعات كحد أقصى",x:"الرد خلال أول 15 دقيقة يرفع فرصة تحويل العميل حتى 5 أضعاف.",u:"https://sindbadportal.com/policies",st:"ظاهر"}
];
/* Training shown in the portal «مركز التدريب» (Mohamed 2026-11-24): name, description, files and videos (mats),
   a deadline (due), multiple-choice questions (qs: q text, opts, ok = index of the right one) and who it is for (aud).
   done = sample count of employees who finished it. */
var TRAIN=[
  {tab:"تدريبات السندباد",st:"منشور",n:"تهيئة الموظفين الجدد",x:"ما يحتاجه الموظف الجديد في أسبوعه الأول: الشركة، اللوائح، وأنظمة العمل.",due:"2026-12-15",done:6,
   cats:["اللوائح والأدلة","أنظمة العمل"],
   mats:[{cv:"assets/news/onboarding.webp",g:0,k:"ملف PDF",t:"دليل الموظف العام",imp:true,pf:"employee-guide.pdf"},{cv:"assets/news/workspace.webp",g:1,k:"فيديو يوتيوب",t:"جولة في أنظمة العمل: Sindflow و Odoo",src:"https://youtu.be/aqz-KE-bpKQ"},{cv:"assets/news/leadership.webp",g:1,k:"ملف PDF",t:"دليل استخدام البوابة",pf:"portal-guide.pdf"}],
   qs:[{g:0,q:"ما الوسيلة المعتمدة لإثبات الحضور والانصراف؟",opts:["التوقيع الورقي","البصمة أو تطبيق السندباد","إبلاغ المدير شفهيًا"],ok:1},
       {g:0,q:"كم مدة فترة السماح في الحضور؟",opts:["5 دقائق","15 دقيقة","30 دقيقة","ساعة"],ok:1},
       {g:1,q:"متى يُقدَّم طلب الإجازة السنوية؟",opts:["قبل أسبوع","قبل شهر","قبل شهرين"],ok:2},{g:0,q:"أين تجد لائحة الحضور والانصراف المعتمدة؟",opts:["في «المكتبة» على البوابة","لدى زميلك في القسم","في البريد الشخصي"],ok:0},{g:0,q:"من يعتمد طلب الإجازة أولًا؟",opts:["الموارد البشرية","المدير المباشر","مدير الفرع"],ok:1},{g:0,q:"ماذا تفعل إذا تأخرت عن موعد الدوام؟",opts:["لا شيء","تبلغ مديرك المباشر قبل الموعد","تعوّض الوقت دون إبلاغ"],ok:1},{g:0,q:"متى يُطلب منك الإقرار بقراءة مستند؟",opts:["عند صدور مستند مهم أو تحديثه","مرة واحدة في السنة","عند طلب الزملاء"],ok:0},{g:0,q:"أين تُقدَّم الشكاوى والمقترحات؟",opts:["في «الشكاوى والمقترحات» على البوابة","في مجموعة واتساب القسم","شفهيًا فقط"],ok:0},{g:0,q:"هل يمكن إرسال شكوى دون ذكر اسمك؟",opts:["لا","نعم، وتتابعها بالرمز","فقط عبر المدير"],ok:1},{g:1,q:"ما الغرض من نظام Sindflow؟",opts:["متابعة أسطول النقل","تنظيم مهام الموظفين ومتابعتها","إدارة الرواتب"],ok:1},{g:1,q:"أين تحدّث بياناتك الشخصية؟",opts:["في «حسابي» على البوابة","في Sindflow","بإرسال بريد للإدارة"],ok:0},{g:1,q:"كيف تصلك رموز التحقق في البوابة؟",opts:["رسالة بريد","واتساب","مكالمة"],ok:1},{g:1,q:"أين تجد أرقام تواصل زملائك؟",opts:["في «الزملاء» على البوابة","في Odoo","لا توجد"],ok:0},{g:1,q:"ماذا تفعل عند وصول تدريب جديد لك؟",opts:["تتجاهله حتى يُذكَّر بك","تفتحه من الجرس وتنهيه قبل موعده","تطلب إلغاءه"],ok:1},{g:1,q:"ما الذي يحدث بعد إرسال إجابات الاختبار؟",opts:["تظهر النتيجة للجميع","يعتمد المدير المباشر النتيجة","لا يحدث شيء"],ok:1}]},
  {tab:"تدريب OPPEIN",st:"منشور",n:"منتجات مطابخ OPPEIN 2026",x:"الخامات والتشطيبات والملحقات الجديدة قبل وصولها إلى المعارض.",due:"2026-11-26",done:3,aud:{on:["dept:التسويق","dept:العمليات"],plus:[],minus:[]},
   cats:["التصميم","المبيعات"],
   mats:[{cv:"assets/news/kitchen.jpg",g:0,k:"فيديو مرفوع",t:"خامات الأبواب والأسطح",vf:"oppein-materials.mp4"},{cv:"assets/news/living.jpg",g:0,k:"فيديو مرفوع",t:"الألوان والتشطيبات",vf:"oppein-finishes.mp4"},{cv:"assets/news/workspace.webp",g:1,k:"ملف PDF",t:"دليل إجراءات المبيعات والتصميم",imp:true,pf:"sales-design-procedures.pdf"}],
   qs:[{g:0,q:"أي خامة تُستخدم لأسطح المطابخ المقاومة للحرارة؟",opts:["الكوارتز","الخشب المضغوط","البلاستيك"],ok:0},
       {g:1,q:"ما أول خطوة في بناء عرض السعر؟",opts:["تحديد الخصم","أخذ قياسات المطبخ","اختيار الإكسسوارات"],ok:1}]},
  {tab:"تدريبات خارجية",st:"مسودة",n:"مهارات خدمة العملاء",x:"دورة خارجية لفريق المبيعات وخدمة العملاء.",due:"",done:0,
   cats:["خدمة العملاء"],
   mats:[{cv:"assets/news/team.webp",g:0,k:"فيديو يوتيوب",t:"الاستماع والتعامل مع الاعتراض",src:"https://www.youtube.com/watch?v=aqz-KE-bpKQ"}],qs:[]},
  /* more samples (Mohamed 2026-12-02: «ضيف تدريبات كتير و مختلفه») */
  {"tab": "تدريبات السندباد", "st": "منشور", "n": "خدمة العملاء في المعرض", "x": "كيف تستقبل العميل في المعرض، تفهم حاجته، وتتابعه بعد الزيارة حتى يقرر.", "due": "2026-12-05", "done": 9, "cats": ["استقبال العميل", "المتابعة بعد الزيارة"], "mats": [{"cv": "assets/news/team.webp", "g": 0, "k": "فيديو مرفوع", "t": "أول دقيقتين مع العميل", "vf": "training.mp4"}, {"cv": "assets/news/sb-sales.webp", "g": 0, "k": "ملف PDF", "t": "أسئلة فهم حاجة العميل", "pf": "training.pdf"}, {"cv": "assets/news/demo.webp", "g": 1, "k": "فيديو مرفوع", "t": "متابعة العميل عبر الهاتف وواتساب", "vf": "training.mp4"}], "qs": [{"g": 0, "q": "ما أول ما تفعله عند دخول العميل المعرض؟", "opts": ["تعرض عليه أغلى منتج", "ترحّب به وتسأله عن مشروعه", "تعطيه الكتالوج وتتركه"], "ok": 1}, {"g": 0, "q": "متى تسأل العميل عن ميزانيته؟", "opts": ["في أول جملة", "بعد فهم المساحة واحتياجه", "لا تسأل أبدًا"], "ok": 1}, {"g": 1, "q": "متى تكون أول متابعة بعد الزيارة؟", "opts": ["خلال 24 ساعة", "بعد أسبوع", "عندما يتصل هو"], "ok": 0}, {"g": 1, "q": "ما الذي تسجّله بعد كل اتصال؟", "opts": ["لا شيء", "ملاحظة في Sindflow بما اتُّفق عليه", "رسالة لزميلك"], "ok": 1}]},
  {"tab": "تدريبات السندباد", "st": "منشور", "n": "السلامة المهنية في المستودع", "x": "معدات الحماية وطرق التخزين والرفع الآمن لفريق المستودع والتركيب.", "due": "2026-11-28", "done": 14, "cats": ["معدات الحماية", "التخزين الآمن"], "mats": [{"cv": "assets/news/shelves.jpg", "g": 0, "k": "ملف PDF", "t": "دليل معدات الحماية الشخصية", "imp": true, "pf": "training.pdf"}, {"cv": "assets/news/workspace.webp", "g": 1, "k": "فيديو مرفوع", "t": "الرفع والتخزين الصحيح", "vf": "training.mp4"}], "qs": [{"g": 0, "q": "متى يجب لبس حذاء السلامة؟", "opts": ["عند التركيب فقط", "طوال الوجود في المستودع", "عند حمل الألواح الكبيرة فقط"], "ok": 1}, {"g": 1, "q": "أين توضع الألواح الثقيلة؟", "opts": ["في الرفوف العليا", "في الرفوف السفلى", "على الأرض في الممر"], "ok": 1}, {"g": 1, "q": "ما الحد الأقصى للوزن الذي يرفعه شخص واحد؟", "opts": ["25 كجم", "50 كجم", "لا حد"], "ok": 0}]},
  {"tab": "تدريبات السندباد", "st": "منشور", "n": "استخدام نظام Sindflow للمهام", "x": "إنشاء المهام وتوزيعها ومتابعتها وإخراج تقاريرها في Sindflow.", "due": "", "done": 21, "cats": ["إنشاء المهام", "المتابعة والتقارير"], "mats": [{"cv": "assets/news/workspace.webp", "g": 0, "k": "فيديو مرفوع", "t": "إنشاء مهمة وتعيينها", "vf": "training.mp4"}, {"cv": "assets/news/demo.webp", "g": 1, "k": "فيديو مرفوع", "t": "لوحة المتابعة اليومية", "vf": "training.mp4"}, {"cv": "assets/news/leadership.webp", "g": 1, "k": "ملف PDF", "t": "دليل التقارير", "pf": "training.pdf"}], "qs": [{"g": 0, "q": "من يحدد موعد تسليم المهمة؟", "opts": ["منشئ المهمة", "النظام تلقائيًا", "أي موظف"], "ok": 0}, {"g": 1, "q": "أين ترى المهام المتأخرة؟", "opts": ["في البريد", "في لوحة المتابعة", "لا تظهر"], "ok": 1}]},
  {"tab": "تدريبات السندباد", "st": "منشور", "n": "الهوية البصرية للسندباد", "x": "الشعار والألوان والخطوط، وكيف تستخدمها في العروض والرسائل للعملاء.", "due": "2027-01-10", "done": 4, "cats": ["الشعار والألوان"], "mats": [{"cv": "assets/news/sb-brand.webp", "g": 0, "k": "ملف PDF", "t": "دليل الهوية البصرية", "imp": true, "pf": "training.pdf"}], "qs": [{"g": 0, "q": "ما اللون الأساسي في هوية السندباد؟", "opts": ["الأحمر", "الأزرق المخضر", "الأصفر"], "ok": 1}, {"g": 0, "q": "هل يجوز تغيير ألوان الشعار؟", "opts": ["نعم حسب الخلفية", "لا، يُستخدم كما هو", "فقط في العروض"], "ok": 1}]},
  {"tab": "تدريب OPPEIN", "st": "منشور", "n": "تصميم غرف الملابس OPPEIN", "x": "أنظمة الخزائن والقياسات والإكسسوارات في مجموعة OPPEIN لغرف الملابس.", "due": "2026-12-20", "done": 5, "cats": ["الأنظمة والقياسات", "الإكسسوارات"], "mats": [{"cv": "assets/news/wardrobe.jpg", "g": 0, "k": "فيديو مرفوع", "t": "أنظمة الخزائن المفتوحة والمغلقة", "vf": "training.mp4"}, {"cv": "assets/news/wardrobe.jpg", "g": 0, "k": "ملف PDF", "t": "جدول القياسات القياسية", "pf": "training.pdf"}, {"cv": "assets/news/bedroom.jpg", "g": 1, "k": "فيديو مرفوع", "t": "الإضاءة والأدراج والمرايا", "vf": "training.mp4"}], "qs": [{"g": 0, "q": "ما العمق القياسي لخزانة الملابس؟", "opts": ["40 سم", "60 سم", "90 سم"], "ok": 1}, {"g": 0, "q": "أي نظام يناسب الغرف الصغيرة؟", "opts": ["الأبواب المنزلقة", "الأبواب المفصلية الواسعة", "بدون أبواب دائمًا"], "ok": 0}, {"g": 1, "q": "ما فائدة الإضاءة الداخلية؟", "opts": ["الزينة فقط", "رؤية المحتوى بسهولة", "لا فائدة"], "ok": 1}]},
  {"tab": "تدريب OPPEIN", "st": "منشور", "n": "برنامج التصميم ثلاثي الأبعاد", "x": "رسم المطبخ أو الخزانة بالبرنامج وعرضه على العميل قبل عرض السعر.", "due": "2026-12-08", "done": 2, "cats": ["الأساسيات", "العرض على العميل"], "mats": [{"cv": "assets/news/design.webp", "g": 0, "k": "فيديو مرفوع", "t": "واجهة البرنامج ورسم المساحة", "vf": "training.mp4"}, {"cv": "assets/news/living.jpg", "g": 1, "k": "فيديو يوتيوب", "t": "تحضير عرض ثلاثي الأبعاد للعميل", "src": "https://youtu.be/aqz-KE-bpKQ"}, {"cv": "assets/news/design.webp", "g": 1, "k": "ملف PDF", "t": "قائمة مراجعة قبل العرض", "pf": "training.pdf"}], "qs": [{"g": 0, "q": "ما أول خطوة في الرسم؟", "opts": ["اختيار الألوان", "إدخال قياسات المساحة", "طباعة العرض"], "ok": 1}, {"g": 1, "q": "متى تعرض التصميم على العميل؟", "opts": ["قبل عرض السعر", "بعد التركيب", "لا يُعرض"], "ok": 0}]},
  {"tab": "تدريب OPPEIN", "st": "منشور", "n": "التركيب والتسليم للعميل", "x": "ما يجب التأكد منه قبل التركيب، وكيف يكون يوم التسليم وتوقيع العميل.", "due": "2026-11-30", "done": 7, "cats": ["قبل التركيب", "يوم التسليم"], "mats": [{"cv": "assets/news/kitchen.jpg", "g": 0, "k": "ملف PDF", "t": "قائمة فحص الموقع", "pf": "training.pdf"}, {"cv": "assets/news/shelves.jpg", "g": 1, "k": "فيديو مرفوع", "t": "خطوات التسليم وتوقيع الاستلام", "vf": "training.mp4"}], "qs": [{"g": 0, "q": "متى يُفحص الموقع؟", "opts": ["يوم التركيب", "قبل التركيب بأيام", "بعد التسليم"], "ok": 1}, {"g": 1, "q": "ما آخر خطوة يوم التسليم؟", "opts": ["مغادرة الموقع", "توقيع العميل على محضر الاستلام", "إرسال الفاتورة"], "ok": 1}]},
  {"tab": "تدريبات خارجية", "st": "منشور", "n": "التفاوض وإغلاق الصفقات", "x": "دورة خارجية: أساسيات التفاوض والرد على الاعتراضات وإغلاق البيع.", "due": "2026-12-18", "done": 3, "cats": ["أساسيات التفاوض", "التعامل مع الاعتراضات"], "mats": [{"cv": "assets/news/leadership.webp", "g": 0, "k": "فيديو يوتيوب", "t": "التحضير للتفاوض", "src": "https://youtu.be/aqz-KE-bpKQ"}, {"cv": "assets/news/sb-sales.webp", "g": 0, "k": "ملف PDF", "t": "ملخص الدورة", "pf": "training.pdf"}, {"cv": "assets/news/team.webp", "g": 1, "k": "فيديو يوتيوب", "t": "الرد على «السعر غالٍ»", "src": "https://youtu.be/aqz-KE-bpKQ"}], "qs": [{"g": 0, "q": "ما أهم ما تعرفه قبل التفاوض؟", "opts": ["حدّك الأدنى للخصم", "اسم المنافس فقط", "لا شيء"], "ok": 0}, {"g": 1, "q": "عندما يقول العميل «السعر غالٍ» تبدأ بـ", "opts": ["خصم فوري", "فهم ما يقارن به", "إنهاء المكالمة"], "ok": 1}, {"g": 1, "q": "متى تطلب قرار العميل؟", "opts": ["بعد الرد على اعتراضاته", "قبل أن يسأل", "لا تطلبه"], "ok": 0}]},
  {"tab": "تدريبات خارجية", "st": "منشور", "n": "Excel للأعمال اليومية", "x": "دورة خارجية قصيرة: الجداول والصيغ الأساسية للتقارير اليومية.", "due": "", "done": 11, "cats": ["الجداول والصيغ"], "mats": [{"cv": "assets/news/workspace.webp", "g": 0, "k": "فيديو يوتيوب", "t": "الجداول والفرز والتصفية", "src": "https://youtu.be/aqz-KE-bpKQ"}], "qs": [{"g": 0, "q": "أي صيغة تجمع عمودًا؟", "opts": ["SUM", "COUNT", "IF"], "ok": 0}, {"g": 0, "q": "كيف تثبّت صف العناوين؟", "opts": ["تجميد الأجزاء", "الدمج", "الإخفاء"], "ok": 0}]},
  {"tab": "تدريبات خارجية", "st": "منشور", "n": "القيادة الفعالة للمشرفين", "x": "دورة خارجية للمشرفين: إدارة الفريق، وتوزيع العمل، والتغذية الراجعة.", "due": "2027-01-05", "done": 1, "aud": {"on": ["dept:المبيعات", "dept:العمليات"], "plus": [], "minus": []}, "cats": ["إدارة الفريق", "التغذية الراجعة"], "mats": [{"cv": "assets/news/leadership.webp", "g": 0, "k": "فيديو يوتيوب", "t": "توزيع العمل حسب نقاط القوة", "src": "https://youtu.be/aqz-KE-bpKQ"}, {"cv": "assets/news/team.webp", "g": 1, "k": "ملف PDF", "t": "نموذج جلسة التغذية الراجعة", "pf": "training.pdf"}], "qs": [{"g": 0, "q": "ما أساس توزيع المهام؟", "opts": ["الأقدمية", "نقاط قوة كل موظف", "القرعة"], "ok": 1}, {"g": 1, "q": "متى تكون التغذية الراجعة أنفع؟", "opts": ["قريبًا من الموقف", "في نهاية السنة", "أمام الفريق"], "ok": 0}, {"g": 1, "q": "بماذا تبدأ جلسة التغذية الراجعة؟", "opts": ["الخطأ مباشرة", "ما أحسن فيه الموظف", "المقارنة بزملائه"], "ok": 1}]}
];
var SYS=[
  {n:"Sindflow",x:"تنظيم مهام موظفي الشركة وتوزيعها ومتابعة تنفيذها.",u:"https://oracleapex.com/ords/r/sindbad_sal",icon:"قائمة",color:"#0A8BA0",st:"ظاهر"},
  {n:"Ayun",x:"متابعة سيارات النقل وحركة أسطول الشركة.",u:"https://server.ayunts.com/",icon:"موقع",color:"#383837",st:"ظاهر"},
  {n:"Dashboard",x:"نظام الإدارة الداخلية للشركة.",u:"https://www.sindbadom.work/admin/login",icon:"مبنى",color:"#0A8BA0",st:"ظاهر"},
  {n:"Project Manager",x:"إدارة مشاريع الشركة ومتابعة سير العمل.",u:"https://sindbadom.work/pm/login",icon:"مجلد",color:"#383837",st:"ظاهر"},
  {n:"Odoo",x:"تسجيل العملاء ومتابعتهم وإدارة المحاسبة.",u:"https://sindbad-home.odoo.com/odoo",icon:"رسم بياني",color:"#0A8BA0",st:"ظاهر"},
  {n:"مركز التدريب",x:"المنصات والأدلة وأخبار التدريب والمساعدة.",u:"",inner:true,icon:"تعليم",color:"#70CDDD",st:"ظاهر"}
];
var APPS=[{n:"Sindbad Care",who:"للعملاء والفنيين",x:"",gp:"https://play.google.com/",s:"Google Play",color:"#0A8BA0",st:"ظاهر"}];
var LINKS=[
  {n:"بريد السندباد",x:"بريدك الرسمي @sindbad.om داخل البوابة.",u:"",inner:true,icon:"بريد",color:"#0A8BA0",st:"ظاهر"},
  {n:"موقع السندباد",x:"الموقع الرسمي للعملاء والمنتجات.",u:"https://sindbadom.com/",icon:"موقع ويب",color:"#383837",st:"ظاهر"},
  {n:"خريطة الفروع",x:"مواقع الفروع لمشاركتها مع العملاء.",u:"https://www.google.com/maps/d/viewer",icon:"موقع",color:"#70CDDD",st:"ظاهر"}
];
var DOCS=[
  {n:"دليل الموظف العام",due:"2026-11-19",c:"اللوائح",v:3,ack:true,read:19,all:24,up:"2026-11-05"},
  {n:"دليل إجراءات المبيعات والتصميم",due:"2026-11-19",c:"المبيعات",v:2,ack:true,read:9,all:14,up:"2026-11-05"},
  {n:"دليل استخدام البوابة",due:"2026-11-26",c:"اللوائح",v:2,ack:true,read:4,all:6,up:"2026-11-05"},
  {n:"برنامج تدريب فريق المبيعات",due:"2026-11-30",c:"التدريب",v:1,ack:true,read:6,all:14,up:"2026-11-16"},
  {n:"دليل تطبيق OPPEIN Delivery Manager",due:"2026-12-07",c:"التدريب",v:1,ack:true,read:3,all:9,up:"2026-11-16"},
  {n:"سياسة الإجازات",c:"اللوائح",v:4,ack:false,read:0,all:0,up:"2026-10-20"},
  {n:"نموذج طلب عهدة",c:"النماذج",v:1,ack:false,read:0,all:0,up:"2026-09-14"},
  {n:"أساسيات تصميم المطابخ الحديثة",c:"كتب ومراجع",v:1,ack:false,read:0,all:24,up:"2026-11-18",author:"م. خالد الرواحي",bx:"مرجع عملي في توزيع المساحات واختيار الخامات، مع أمثلة مصوّرة لمطابخ منفّذة.",by:"أحمد صالح"},
  {n:"دليل القياسات القياسية للمطابخ",c:"كتب ومراجع",v:1,ack:false,read:0,all:24,up:"2026-11-23",author:"فريق OPPEIN الفني",bx:"جداول الارتفاعات والأعماق المعتمدة للخزائن والأسطح والأجهزة.",by:"عمر صادق"}
];
/* sample version history for the mockup */
var VNOTES=["أول إصدار.","تحديث سياسة الحضور والانصراف.","إضافة قسم البوابة الداخلية وتعديل أرقام التواصل.","مراجعة سنوية."];
function pdfMeta(k,v){return {file:"sindbad-doc-"+(k+1)+"-v"+v+".pdf",size:((k*37+v*53)%40/10+0.6).toFixed(1)+" MB",pages:(k*7+v*5)%28+4}}
/* a real upload has no page count until the server reads it, so the pages part is left out then */
function pgTxt(p){return p?' · '+p+' صفحة':''}
function pdfChip(m){return '<span class="pdfrow"><span class="pdf" aria-hidden="true">PDF</span><span><span class="ltr">'+esc(m.file)+'</span><small>'+m.size.replace(" MB"," ميغابايت")+pgTxt(m.pages)+'</small></span></span>'}
DOCS.forEach(function(d,k){d.note=VNOTES[Math.min(d.v,VNOTES.length)-1];var m=pdfMeta(k,d.v);d.file=m.file;d.size=m.size;d.pages=m.pages;d.hist=[];
  for(var i=1;i<d.v;i++){var h=pdfMeta(k,i);d.hist.push({v:i,up:"2026-0"+(5+i)+"-1"+i,note:VNOTES[i-1],file:h.file,size:h.size,pages:h.pages})}});
(function(){var all=DOCS.filter(function(d){return d.ack}).length;
  actives().forEach(function(e){var s=ACK_SEED[e.name]||[0,0];ACKS.push({name:e.name,dept:e.dept,done:Math.min(s[0],all),all:all,late:s[1],rem:s[2]||""})});
  D.depts.forEach(function(d){var A=ACKS.filter(function(a){return a.dept===d.name});
    d.read=A.reduce(function(n,a){return n+a.done},0);d.pend=A.reduce(function(n,a){return n+a.all-a.done},0);
    d.late=A.reduce(function(n,a){return n+a.late},0);d.people=A.filter(function(a){return a.all>a.done}).length});
  /* who read each document, seeded once from the same sample (QA2 M-11): the library and the acknowledgements count the same people.
     shortcut: a document read by the first n of its list; in APEX both read DOCUMENT_READ_CONFIRMATIONS */
  DOCS.filter(function(d){return d.ack}).forEach(function(d,k){d.readers=ACKS.filter(function(a){return a.done>k}).map(function(a){return a.name})})})();
/* Arabic number agreement: 1 one, 2 two (the caller's case), 3–10 many (plural), 11+ sing (accusative singular) */
function pl(n,one,two,many,sing){return n===0?"لا "+many:n===1?one:n===2?two:n+" "+(n%100>=3&&n%100<=10?many:sing||many)}
function nEmp(n){return pl(n,"موظف واحد","موظفَين","موظفين","موظفًا")}
/* one spelling for search and duplicate checks (QA2 L-03, L-07): hamza forms, taa marbuta, diacritics, tatweel, case, spaces */
function norm(s,h){s=String(s==null?"":s);if(h&&window.sbTr&&/[؀-ۿ]/.test(s))s+=" "+sbTr(s); /* English mode searches the shown English too */return s.replace(/[ً-ٰٟـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase().replace(/\s+/g," ").trim()}
console.assert(norm(" أحمَد  ") ===norm("احمد")&&norm("MOHAMED")==="mohamed"&&norm("البشريـة")===norm("البشريه"));
/* «تصدير CSV» on every list (Mohamed 2026-12-05): one button <button class="btn" data-csv="page">تصدير CSV</button>, last in the
   list's .bar. It saves the rows on screen now (after tabs, filters and search), UTF-8 with BOM so Excel reads Arabic, and cells
   that start with = + - @ get an apostrophe so a spreadsheet never runs them. A page with cards, or with its own columns, sets
   CSV[page]=function(){return [head,row,...]}; otherwise the button reads the table in its own section, columns as shown. */
var CSV={};
function csvCell(v){v=String(v==null?"":v);return '"'+(/^[=+\-@\t\r]/.test(v)?"'":"")+v.replace(/"/g,'""')+'"'}
console.assert(csvCell('=1+1')==='"\'=1+1"'&&csvCell('a"b,c')==='"a""b,c"'&&csvCell("أ\nب")==='"أ\nب"');
function csvText(td){if(td.dataset.csv!=null)return td.dataset.csv;var g=td.querySelector(".pgx[title]");if(g)return g.title;
  var c=td.cloneNode(true);c.querySelectorAll("button:not(.lnk),input,select,details,[aria-hidden=true]").forEach(function(x){x.remove()});
  c.querySelectorAll("a[href^=http]").forEach(function(a){a.textContent=a.getAttribute("href")}); /* «فتح الموقع» is worthless in a file */
  c.querySelectorAll("small,div,p,li,br,.chip,.st").forEach(function(x){x.before("\n")}); /* a name and the line under it, or two chips, become «a · b» */
  return c.textContent.split("\n").map(function(s){return s.replace(/\s+/g," ").trim()}).filter(Boolean).join(" · ")}
function csvTable(t){var keep=[],head=[];
  Array.prototype.forEach.call(t.tHead.rows[0].cells,function(th,i){var h=th.textContent.trim();if(h){keep.push(i);head.push(h)}});
  return [head].concat(Array.prototype.filter.call(t.tBodies[0].rows,function(r){return !r.classList.contains("det")&&!r.querySelector(".empty")&&r.cells.length>=keep.length})
    .map(function(r){return keep.map(function(i){return csvText(r.cells[i])})}))}
function csvSave(page,rows){var n=rows.length-1;
  if(!n){toast("لا توجد صفوف ظاهرة للتصدير. غيّر البحث أو التصفية.");return}
  var f=page+"-"+new Date().toLocaleDateString("en-CA")+".csv",a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob(["﻿"+rows.map(function(r){return r.map(csvCell).join(",")}).join("\r\n")],{type:"text/csv;charset=utf-8"}));
  a.download=f;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
  toast("تم تصدير "+pl(n,"صف واحد","صفَّين","صفوف","صفًّا")+" إلى "+f+".")}
document.addEventListener("click",function(e){var b=e.target.closest("[data-csv]");if(!b||b.tagName!=="BUTTON")return;var p=b.dataset.csv;
  csvSave(p,CSV[p]?CSV[p]():csvTable(b.closest("section").querySelector("table")))});
function totals(){
  var t={read:0,pend:0,late:0,people:0};
  D.depts.forEach(function(d){t.read+=d.read;t.pend+=d.pend;t.late+=d.late;if(!d.sent)t.people+=d.people});
  t.all=t.read+t.pend;t.pct=pc(t.read,t.all);
  console.assert(D.depts.every(function(d){return d.late<=d.pend}),"late must be part of pending");
  return t;
}

/* ---------- shell ---------- */
function setTheme(dark){
  if(dark)document.documentElement.setAttribute("data-theme","dark");else document.documentElement.removeAttribute("data-theme");
  try{localStorage.setItem("sb-theme",dark?"dark":"light")}catch(e){}
  var b=$("themeBtn");if(b){b.innerHTML=ic(dark?"sun":"moon");b.setAttribute("aria-label",dark?"المظهر الفاتح":"المظهر الغامق");b.title=b.getAttribute("aria-label")}
  var ti=$("themeItem");if(ti)ti.textContent=dark?"الوضع الفاتح":"الوضع الداكن";
}
try{if(localStorage.getItem("sb-theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}
function shell(){
  var here=location.pathname.split("/").pop()||"index.html";here={"employee.html":"employees.html"}[here]||here; /* a page under another one shows as that one in the menu and the crumb */
  var CHEV='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  /* what waits for the person using the dashboard, shown next to the page that holds it */
  function count(f){return f==="employees.html"?D.reqs.length:f==="requests.html"?hrQueue():f==="complaints.html"?COMPL.filter(function(c){return c.st==="جديدة"}).length:0}
  function link(p){return '<a class="navl" href="'+p[0]+'"'+(p[0]===here?' aria-current="page"':'')+'><span><b>'+p[1]+'</b>'+(p[2]?'<small>'+p[2]+'</small>':'')+'</span>'+(count(p[0])?'<i>'+count(p[0])+'</i>':'')+'</a>'}
  function sideLink(p){return '<a href="'+p[0]+'" title="'+p[1]+'"'+(p[0]===here?' aria-current="page"':'')+'><em>'+ic(p[3],18)+'</em><span>'+p[1]+'</span>'+(count(p[0])?'<i>'+count(p[0])+'</i>':'')+'</a>'}
  var all=NAV.reduce(function(a,g){return a.concat(g.items||[g])},[]),title=(all.filter(function(p){return p[0]===here})[0]||all[0])[1],total=all.reduce(function(t,p){return t+count(p[0])},0);
  var grp=NAV.filter(function(g){return g.items&&g.items.some(function(p){return p[0]===here})})[0];
  var NL=NOTES.filter(function(n){return !n.live||n.live()}),rd=noteRead(),unread=NL.filter(function(n){return !rd[n.id]}).length;
  $("top").className="top";
  $("top").innerHTML='<a class="pill brand" href="index.html" aria-label="السندباد — نظرة عامة"><span class="logo"></span></a>'+
    '<button class="pill navbtn" type="button" data-navsheet>'+ic("list",18)+'<span>'+title+'</span>'+(total?'<b>'+total+'</b>':'')+CHEV+'</button>'+
    '<div class="crumb">'+(grp?'<span>'+grp.t+'</span><i>/</i>':'')+'<b>'+title+'</b></div>'+
    '<div class="pop-w gsw"><label class="gs"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="gq" type="search" autocomplete="off" placeholder="ابحث عن موظف أو مستند أو طلب أو خبر" aria-label="بحث في لوحة التحكم"></label><div class="pop gres" id="gres" hidden></div></div>'+
    '<button class="pill tool" id="themeBtn" type="button"></button>'+
    '<div class="pop-w"><button class="pill tool" type="button" data-pop="bellPop" aria-label="التنبيهات'+(unread?"، "+unread+" غير مقروءة":"")+'" title="التنبيهات">'+ic("bell")+(unread?'<i class="dot n">'+unread+'</i>':'')+'</button>'+
      '<div class="pop bell" id="bellPop" hidden><header><h3>التنبيهات</h3>'+(unread?'<span class="unc"><span class="n">'+unread+'</span> غير مقروءة</span><button type="button" class="lnk" data-readall>تعليم الكل كمقروء</button>':'<span class="unc">كلها مقروءة</span>')+'</header>'+
      '<div class="nlist">'+NL.map(function(n){var u=!rd[n.id];return '<a class="al'+(u?' un':'')+(n.tone?' '+n.tone:'')+'" href="'+n.go+'" data-note="'+n.id+'"><em>'+ic(n.ic,17)+'</em><span><b>'+n.t+'</b><small>'+n.x+'</small><time>'+n.at+'</time></span>'+(u?'<i class="und" title="غير مقروء"></i>':'')+'</a>'}).join("")+'</div></div></div>'+
    '<div class="pop-w"><button class="pill user" type="button" data-pop="userPop" aria-label="حسابي"><span class="av" aria-hidden="true">م</span><div><b>محمد حسام</b><small>مدير النظام</small></div></button>'+
      '<div class="pop" id="userPop" hidden><b>محمد حسام</b><div class="m">'+ltr("mohamed.hegazy@sindbad.om")+'</div><div class="menu"><a href="portal/">عرض البوابة <span class="m">نسخة العرض</span></a><button type="button" id="themeItem">الوضع الداكن</button><button type="button" id="langItem">'+(window.SB_LANG==="en"?"العربية":"English")+'</button><button type="button" data-mock="تسجيل الخروج من لوحة التحكم">تسجيل الخروج</button></div></div></div>';
  /* Side navigation, fifth pass (checked in Mohamed's own Chrome, 1536x826 at 125%): the icon rail was cut off at the
     bottom and its 11px names were hard to read. Full names again; only the list of pages scrolls, the foot stays in view. */
  var sd=$("side");if(!sd){sd=document.createElement("aside");sd.id="side";sd.className="side";document.body.insertBefore(sd,document.body.firstChild)}
  function raw(d,n){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'}
  function sideLink(p){return '<a href="'+p[0]+'"'+(p[0]===here?' aria-current="page"':'')+'>'+ic(p[3],20)+'<span>'+p[1]+'</span>'+(count(p[0])?'<i>'+count(p[0])+'</i>':'')+'</a>'}
  sd.innerHTML='<a class="sbrand" href="index.html" aria-label="السندباد — نظرة عامة"><span class="logo"></span><small>لوحة التحكم</small></a>'+
    '<nav aria-label="الأقسام">'+NAV.map(function(g){return g.items?'<h3>'+g.t+'</h3>'+g.items.map(sideLink).join(""):sideLink(g)}).join("")+'</nav>'+
    '<div class="sfoot"><a class="sportal" href="portal/">'+raw("M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",18)+'<span>عرض البوابة</span></a>'+
      '<div class="sme"><span class="av" aria-hidden="true">م</span><div><b>محمد حسام</b><small>مدير النظام</small></div>'+
      '<button type="button" data-mock="تسجيل الخروج من لوحة التحكم" aria-label="تسجيل الخروج" title="تسجيل الخروج">'+raw("M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4",18)+'</button></div></div>';
  var cur=sd.querySelector("[aria-current]");if(cur)cur.scrollIntoView({block:"nearest"});
  var old=$("navPick");if(old)old.remove();
  var oldT=$("tilePick");if(oldT)oldT.remove();delete document.body.dataset.tiles;
  /* small screens: the teal side list itself is the menu, sliding in from the side (look 1 of 3, chosen by Mohamed 2026-11-26) */
  var B=document.body;B.classList.remove("navopen");
  if(!$("navShade")){var shd=document.createElement("div");shd.id="navShade";shd.className="navshade";shd.onclick=function(){B.classList.remove("navopen")};B.appendChild(shd);
    document.addEventListener("keydown",function(e){if(e.key==="Escape")B.classList.remove("navopen")})}
  var nb=$("top").querySelector("[data-navsheet]");nb.setAttribute("aria-label","القائمة");nb.onclick=function(){B.classList.toggle("navopen")};
  /* search across what the dashboard holds; a result opens the page that lists it */
  $("gq").oninput=function(){
    var q=this.value.trim().toLowerCase(),box=$("gres");if(q.length<2){box.hidden=true;return}
    var hit=[];function add(list,text,sub,page,kind){list.forEach(function(x){if(hit.length<8&&text(x).toLowerCase().indexOf(q)>-1)hit.push('<a class="navl" href="'+(typeof page==="function"?page(x):page)+'"><span><b>'+esc(text(x))+'</b><small>'+esc(sub(x))+'</small></span><i>'+kind+'</i></a>')})}
    add(all,function(p){return p[1]},function(p){return p[2]||"الصفحة الرئيسية للوحة"},"","صفحة");
    hit=hit.map(function(h,i){return h.replace('href=""','href="'+all.filter(function(p){return p[1].toLowerCase().indexOf(q)>-1})[i][0]+'"')});
    add(EMPS,function(e){return e.name},function(e){return e.dept+" — "+e.job},function(e){return "employee.html?no="+e.no},"موظف"); /* a person opens on their own page */
    add(DOCS,function(d){return d.n},function(d){return d.c},"library.html","مستند");
    add(COMPL,function(c){return c.code},function(c){return (c.kind||"شكوى")+" — "+c.cat+" — "+c.st},"complaints.html","رسالة");
    add(REQS,function(r){return r.no+" "+r.name},function(r){return r.type+" — "+r.st},"requests.html","طلب");
    add(NEWS,function(n){return n.t},function(n){return n.cat||"خبر"},"news.html","خبر");
    add(TRAIN,function(p){return p.n},function(p){return p.tab+" — "+p.st},"training.html","تدريب");
    add(SLIDES,function(x){return x.n},function(x){return x.tag},"slides.html","تذكير");
    box.innerHTML=hit.length?hit.join(""):'<p class="m" style="padding:10px 14px">لا توجد نتائج لهذا البحث.</p>';box.hidden=false};
  /* opening a notification marks it read; "mark all" keeps the menu open so the change is seen */
  $("bellPop").addEventListener("click",function(e){
    var n=e.target.closest("[data-note]");if(n)markRead([n.dataset.note]);
    if(e.target.closest("[data-readall]")){markRead(NL.map(function(x){return x.id}));shell();$("bellPop").hidden=false}});
  setTheme(document.documentElement.getAttribute("data-theme")==="dark");
  $("themeBtn").addEventListener("click",function(){setTheme(document.documentElement.getAttribute("data-theme")!=="dark")});
  $("themeItem").addEventListener("click",function(){setTheme(document.documentElement.getAttribute("data-theme")!=="dark")});
  $("langItem").addEventListener("click",function(){window.sbLang&&sbLang(window.SB_LANG==="en"?"ar":"en")});
}
document.addEventListener("click",function(e){
  var pb=e.target.closest("[data-pop]"),inside=e.target.closest(".pop");
  document.querySelectorAll(".pop").forEach(function(p){if(pb&&p.id===pb.dataset.pop)p.hidden=!p.hidden;else if(!inside)p.hidden=true});
  var m=e.target.closest("[data-mock]");if(m){e.preventDefault();toast("في النموذج فقط: "+m.dataset.mock)}
});
document.addEventListener("DOMContentLoaded",function(){
  var t=document.createElement("div");t.className="toast";t.id="toast";t.setAttribute("role","status");document.body.appendChild(t);
  shell();if(window.render)render();
});

/* the one counter (see .pgx in ui.css): done of all, what is counted, percentage, bar */
function prog(done,all,label){var p=pc(done,all);
  return '<div class="pgx" title="'+done+' من '+all+' '+label+'"><div class="t"><span><b class="n">'+done+'</b> من <b class="n">'+all+'</b></span><small>'+label+'</small></div><span class="pcx">'+p+'%</span><div class="track thin"><i style="width:'+p+'%"></i></div></div>'}

/* the empty state (see .nil in ui.css) */
function nil(title,sub,icon){return '<div class="nil"><i>'+ic(icon||"check",20)+'</i><b>'+title+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</div>'}

/* alerts sent from the dashboard (Mohamed 2026-11-25): anything, to anyone, by portal notification and/or WhatsApp.
   kind = one of AKINDS, ref = the linked document / news item / training when the kind has one, ch = channels, seen = how many opened it */
var AKINDS=["رسالة","تذكير بمستند","تذكير بخبر","تذكير بتدريب","تذكير باستكمال الملف الشخصي"];
var ALERTS=[
  {t:"اجتماع عام يوم الخميس",x:"ندعوكم لحضور الاجتماع العام يوم الخميس الساعة 10 صباحًا في المكتب الرئيسي.",xen:"You are invited to the general meeting on Thursday at 10 AM in the head office.",kind:"رسالة",ch:{push:true,wa:true},st:"مجدول",at:"2026-11-25 08:00"},
  {t:"تذكير بقراءة مستند",x:"نذكّركم بقراءة «دليل الموظف العام» والإقرار به من مكتبة البوابة.",kind:"تذكير بمستند",ref:"دليل الموظف العام",ch:{push:true,wa:true},st:"أُرسل",at:"2026-11-21 09:30",seen:7},
  {t:"صيانة البوابة مساء الجمعة",x:"ستتوقف البوابة للصيانة يوم الجمعة من 10 إلى 11 مساءً.",xen:"The portal will be down for maintenance on Friday from 10 to 11 PM.",kind:"رسالة",ch:{push:true,wa:false},st:"أُرسل",at:"2026-11-19 14:05",seen:9},
  {t:"تذكير بإتمام تدريب",x:"نذكّركم بإتمام تدريب «منتجات مطابخ OPPEIN 2026» والإجابة عن أسئلته قبل موعده.",kind:"تذكير بتدريب",ref:"منتجات مطابخ OPPEIN 2026",ch:{push:false,wa:true},st:"أُرسل",at:"2026-11-18 11:00",seen:4,aud:{on:["dept:العذيبة","dept:صلالة"]}},
  {t:"استكمال الملف الشخصي",x:"نرجو استكمال بيانات ومستندات ملفكم الشخصي من صفحة «حسابي» في البوابة.",kind:"تذكير باستكمال الملف الشخصي",ch:{push:true,wa:true},st:"مسودة"}
];

/* every document that needs an acknowledgement carries its own deadline (Mohamed 2026-11-25), instead of one fixed 14 days */
function dueTxt(due){var d=Math.round((new Date(due)-new Date(TODAY))/864e5);
  return d<0?'<span class="chip bad">انتهى الموعد</span>':'<span class="chip s">'+(d===0?'ينتهي اليوم':d===1?'باقٍ يوم واحد':d===2?'باقٍ يومان':'باقٍ '+d+(d<=10?' أيام':' يومًا'))+'</span>'}

/* portal home settings (Mohamed 2026-11-25): the parts of the home that had no control in the dashboard.
   secs = the home sections in their order (st ظاهر/مخفي, go = the page that manages the content); hours = one row per day */
var HOME={img:"kitchen.jpg",
  secs:[{k:"hero",n:"الواجهة والتذكيرات",x:"الصورة والتحية وشريط التذكيرات المتحرك.",go:"slides.html",gl:"التذكيرات",st:"ظاهر",s:1,fix:1},
    {k:"hours",n:"دوام اليوم",x:"بطاقة تعرض ساعات العمل اليوم.",st:"ظاهر",s:1},
    {k:"need",n:"مطلوب منك",x:"المستندات التي تنتظر إقرار الموظف.",go:"acks.html",gl:"إقرارات القراءة",st:"ظاهر",s:1},
    {k:"news",n:"آخر الأخبار",x:"الخبر الرئيسي وأحدث الأخبار.",go:"news.html",gl:"الأخبار",st:"ظاهر",s:1},
    {k:"most",n:"الأكثر استخدامًا",x:"اختصارات الأنظمة التي يفتحها الموظفون كثيرًا.",go:"systems.html",gl:"الأنظمة",st:"ظاهر",s:1},
    {k:"docs",n:"أهم المستندات",x:"أحدث مستندات المكتبة الموجَّهة للموظف.",go:"library.html",gl:"المكتبة",st:"ظاهر",s:1},
    {k:"eom",n:"موظف الشهر",x:"بطاقة موظف الشهر والأعلى مبيعًا.",go:"honors.html",gl:"التكريم",st:"ظاهر",s:1},
    {k:"paths",n:"مسارات الأدوار",x:"بطاقات تختصر الطريق لكل دور: مبيعات، تصميم، تركيب.",st:"مخفي",s:1}],
  hours:[["السبت",1,"08:00","17:00"],["الأحد",1,"08:00","17:00"],["الاثنين",1,"08:00","17:00"],["الثلاثاء",1,"08:00","17:00"],["الأربعاء",1,"08:00","17:00"],["الخميس",1,"08:00","14:00"],["الجمعة",0,"",""]].map(function(d){return {d:d[0],on:!!d[1],from:d[2],to:d[3]}}),
  most:{auto:false,list:["Sindflow","Ayun","Dashboard","Project Manager"]}};

var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
function dmy(s){var p=String(s).slice(0,10).split("-");return (+p[2])+" "+MON[p[1]-1]+" "+p[0]}
console.assert(dmy("2026-11-06")==="6 نوفمبر 2026");

/* every file and every video carries a cover picture (Mohamed 2026-11-25: «cover صوره لكل ملف عندنا او فيديو لازم يترفع»).
   shortcut: sample covers come from the news pictures; a picked file is shown through an object URL, nothing is uploaded */
var COVERS=["onboarding.webp","kitchen.jpg","workspace.webp","team.webp","leadership.webp","living.jpg"].map(function(n){return "assets/news/"+n});
DOCS.forEach(function(d,i){d.cv=d.cv||COVERS[i%COVERS.length]});
function cover(src,cls){return src?'<img class="cvr'+(cls?' '+cls:'')+'" src="'+esc(src)+'" alt="" loading="lazy">':'<span class="cvr none'+(cls?' '+cls:'')+'" aria-hidden="true"></span>'}
