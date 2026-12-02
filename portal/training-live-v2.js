/* «مركز التدريب» built from the dashboard's training screen only (Mohamed 2026-12-02: «التدريب فى البوابه ملهوش علاقه نهائى بالتدريب
   فى الداشبورد انا عايزك تفهم ان الداشبورد هى اللى هتكون البوابه» → «عادى نغير layout البوابه»). The dashboard decides what is here:
   its field «تبويب مركز التدريب» gives the three tabs (السندباد، OPPEIN، خارجية), and each published training (dashboard v2 ui.js
   TRAIN: name, description, deadline, sections, materials per section — PDF, YouTube, uploaded video with a cover — and questions
   per section) is a card in its tab that opens in Live's side drawer (a course page with its outline). Live's own pieces with no source in the
   dashboard (the OPPEIN platform guide, its news, the sales programme, «كتب ومراجع») are gone; the look is Live's (tab cards,
   program cards, drawer). Drafts never show. Mockup: answers live in this page only.
   APEX: TRAININGS (PUBLISHED, audience includes the employee) + TRAINING_MATERIALS + TRAINING_QUESTIONS + the employee's own
   TRAINING_RESULTS. Test: ?trn=0 (none published). */
(function(){
  /* the dashboard's KINDS, in its order, with Live's tab colours and icons */
  var KINDS=[["تدريبات السندباد","sindbad","#0A8BA0","ورش وتدريبات داخلية لفريق السندباد.",'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.2 2.6 3.5 5.5"/>'],
    ["تدريب OPPEIN","oppein","#F26B21","تدريبات المصنع: المنتجات والخامات والتصميم.",'<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>'],
    ["تدريبات خارجية","external","#7B61C9","دورات وفرص من جهات خارج الشركة.",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>']],TAB=null; /* null = all kinds */
  var TODAY="2026-12-02",IMG="assets/images/",PDF="static/sample-doc.pdf",VID="assets/video/training-sample.mp4";
  /* the dashboard's records, as it saves them (img: assets/news/x → the portal's assets/images/x) */
  var TRAIN=/[?&]trn=0/.test(location.search)?[]:[
    {tab:"تدريبات السندباد",st:"منشور",n:"تهيئة الموظفين الجدد",x:"ما يحتاجه الموظف الجديد في أسبوعه الأول: الشركة، اللوائح، وأنظمة العمل.",due:"2026-12-15",
     cats:["اللوائح والأدلة","أنظمة العمل"],
     mats:[{cv:"onboarding.webp",g:0,k:"ملف PDF",t:"دليل الموظف العام"},{cv:"workspace.webp",g:1,k:"فيديو يوتيوب",t:"جولة في أنظمة العمل: Sindflow و Odoo"},{cv:"leadership.webp",g:1,k:"ملف PDF",t:"دليل استخدام البوابة"}],
     qs:[{g:0,q:"ما الوسيلة المعتمدة لإثبات الحضور والانصراف؟",opts:["التوقيع الورقي","البصمة أو تطبيق السندباد","إبلاغ المدير شفهيًا"],ok:1},
         {g:0,q:"كم مدة فترة السماح في الحضور؟",opts:["5 دقائق","15 دقيقة","30 دقيقة","ساعة"],ok:1},
         {g:1,q:"متى يُقدَّم طلب الإجازة السنوية؟",opts:["قبل أسبوع","قبل شهر","قبل شهرين"],ok:2}]},
    {tab:"تدريب OPPEIN",st:"منشور",n:"منتجات مطابخ OPPEIN 2026",x:"الخامات والتشطيبات والملحقات الجديدة قبل وصولها إلى المعارض.",due:"2026-11-26",
     cats:["التصميم","المبيعات"],
     mats:[{cv:"kitchen.jpg",g:0,k:"فيديو مرفوع",t:"خامات الأبواب والأسطح"},{cv:"living.jpg",g:0,k:"فيديو مرفوع",t:"الألوان والتشطيبات"},{cv:"workspace.webp",g:1,k:"ملف PDF",t:"دليل إجراءات المبيعات والتصميم"}],
     qs:[{g:0,q:"أي خامة تُستخدم لأسطح المطابخ المقاومة للحرارة؟",opts:["الكوارتز","الخشب المضغوط","البلاستيك"],ok:0},
         {g:1,q:"ما أول خطوة في بناء عرض السعر؟",opts:["تحديد الخصم","أخذ قياسات المطبخ","اختيار الإكسسوارات"],ok:1}]},
    {tab:"تدريبات خارجية",st:"مسودة",n:"مهارات خدمة العملاء",x:"دورة خارجية لفريق المبيعات وخدمة العملاء.",due:"",cats:["خدمة العملاء"],
     mats:[{cv:"team.webp",g:0,k:"فيديو يوتيوب",t:"الاستماع والتعامل مع الاعتراض"}],qs:[]}];
  /* the demo's training cycle: what the dashboard saved in this browser («sb-demo-train») replaces the samples, and the answers
     sent here go back to it («sb-demo-train-res»); see the dashboard's forms.js. shortcut: browser storage stands in for APEX. */
  try{var J=localStorage.getItem("sb-demo-train");if(J&&!/[?&]trn=0/.test(location.search))TRAIN=JSON.parse(J).map(function(t){
    t.mats=(t.mats||[]).map(function(m){m.cv=/^(blob|data):/.test(m.cv||"")?"team.webp":String(m.cv||"team.webp").split("/").pop(); /* shortcut: a cover uploaded in the mockup lives only in its own page (blob:), so a stock photo stands in */return m});t.cats=t.cats||[];t.qs=t.qs||[];return t})}catch(e){}
  function resAll(){try{return JSON.parse(localStorage.getItem("sb-demo-train-res")||"{}")}catch(e){return {}}}
  var LIVE=TRAIN.filter(function(t){return t.st==="منشور"});
  LIVE.forEach(function(t,i){var r=resAll()[t.n];t.id="t"+i;t.me={seen:t.n==="تهيئة الموظفين الجدد"&&!r?[0]:[],ans:{},sent:r?[r.sc,r.of]:null,tries:r?r.tries:0}}); /* sample: one already started, so «جارٍ» shows */
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function dmy(d){var p=d.split("-");return +p[2]+" "+MON[p[1]-1]+" "+p[0]}
  function days(d){return Math.round((Date.parse(d)-Date.parse(TODAY))/864e5)}
  function n3(n,one,two,few,many){return n===1?one:n===2?two:n<=10?n+" "+few:n+" "+many}
  function I(d){return '<svg class="w-[15px] h-[15px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={cap:I('<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>'),play:I('<path d="M8 5v14l11-7Z"/>'),doc:I('<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/>'),
    arrow:'<svg class="w-[15px] h-[15px] rtl:-scale-x-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ok:I('<path d="m5 12 4 4 10-10"/>'),cal:I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')};
  /* ---- the page: folders (Mohamed 2026-12-02: «عايزها زى نظام فولدرات كدا بحيث يبقى ال ui ux بتاعها سهل»), like a file manager:
     مركز التدريب ← a folder per kind (the dashboard's «تبويب مركز التدريب») ← a folder per training ← its files and its questions.
     A path bar on top says where you are and goes back; the browser's back button works too (#k= / #t=). Inside a training:
     its deadline and progress, then each section's files (PDF opens, a video plays in a window) and its questions (answered in a
     window), and «أرسل إجاباتك» once every question has an answer. Built from the components reference (.sb-*). */
  var sec=document.querySelector('[data-sb="training"]');
  function steps(t){var o=[];t.cats.forEach(function(c,g){t.mats.forEach(function(m,i){if(m.g===g)o.push({k:"mat",g:g,i:i})});
    if(t.qs.some(function(q){return q.g===g}))o.push({k:"quiz",g:g})});return o}
  function stepDone(t,s){if(s.k==="mat")return t.me.seen.indexOf(s.i)>=0;return t.qs.every(function(q,i){return q.g!==s.g||t.me.ans[i]!=null})}
  function prog(t){var st=steps(t);return t.me.sent?100:Math.round(st.filter(function(s){return stepDone(t,s)}).length/Math.max(1,st.length)*100)}
  function kindOf(t){return KINDS.filter(function(k){return k[0]===t.tab})[0]||KINDS[0]}
  function opened(t){try{var o=JSON.parse(localStorage.getItem("sb-demo-train-open")||"[]");if(o.indexOf(t.n)<0){o.push(t.n);localStorage.setItem("sb-demo-train-open",JSON.stringify(o))}}catch(e){}if(window.sbTrainNotes)window.sbTrainNotes()}
  function SV(d,w){return '<svg width="'+(w||22)+'" height="'+(w||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var FOLDER='<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',PDFI='<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/><path d="M9.5 13h5M9.5 16.5h3.5"/>',
    VIDI='<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9.5 5 2.5-5 2.5Z"/>',QI='<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
    OKI='<path d="m5 12 4 4 10-10"/>',CHEV='<path d="m15 6-6 6 6 6"/>';
  function state(t){if(t.me.sent)return ["ok","أرسلت إجاباتك: "+t.me.sent[0]+" من "+t.me.sent[1]];if(t.due&&days(t.due)<0)return ["bad","انتهى الموعد"];
    if(t.due&&days(t.due)<=7)return ["warn","باقٍ "+n3(days(t.due),"يوم واحد","يومان","أيام","يومًا")];return ["",t.due?"آخر موعد "+dmy(t.due):"بلا موعد"]}
  /* where we are: #k=<kind>&t=<training> */
  function here(){var h=location.hash,k=/[#&]k=([^&]+)/.exec(h),t=/[#&]t=([^&]+)/.exec(h);return {k:k?decodeURIComponent(k[1]):null,t:t?decodeURIComponent(t[1]):null}}
  function goTo(k,t){location.hash=k?("k="+encodeURIComponent(k)+(t?"&t="+encodeURIComponent(t):"")):"";if(!k)render()}
  function crumbs(H){var parts=[['','مركز التدريب']];if(H.k)parts.push([H.k,H.k]);if(H.t)parts.push(['',H.t]);
    return '<nav aria-label="المسار" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:20px;font-size:14px">'+parts.map(function(p,i){var last=i===parts.length-1;
      return (i?'<span style="color:rgb(var(--sb-muted));transform:scaleX(1)">'+SV(CHEV,16)+"</span>":"")+(last?'<b style="font-weight:500">'+esc(p[1])+"</b>":
        '<button type="button" class="sb-link" style="padding:4px 6px;font-size:14px" data-go-k="'+esc(i===0?"":p[0])+'">'+esc(p[1])+"</button>")}).join("")+"</nav>"}
  function tile(attr,color,icon,title,meta,extra){return '<button type="button" '+attr+' class="hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-22px_rgba(8,52,59,.5)]" style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;padding:16px;border-radius:18px;border:1px solid var(--sb-line);background:rgb(var(--sb-surface));color:inherit;font:inherit;text-align:start;cursor:pointer;transition:transform .18s,box-shadow .18s">'+
    '<span style="display:grid;place-items:center;width:48px;height:48px;border-radius:14px;color:'+color+';background:color-mix(in srgb,'+color+' 13%,transparent)">'+icon+"</span>"+
    '<span style="display:grid;gap:3px;min-width:0"><b style="font-weight:500;font-size:15px;line-height:1.5">'+esc(title)+'</b><small style="font-size:12.5px;color:rgb(var(--sb-muted))">'+meta+"</small>"+(extra||"")+"</span>"+
    '<span style="color:rgb(var(--sb-muted))">'+SV(CHEV,18)+"</span></button>"}
  function grid(html){return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:12px">'+html+"</div>"}
  /* level 1: one folder per kind */
  /* (Mohamed 2026-12-02 on the plain rows: «بسيطه زياده عن اللزوم») each kind is a real folder: a tab on top, the kind's icon,
     what it holds, three figures (تدريبات، مطلوب منك، مكتمل), overall progress and the nearest deadline. */
  function kindsView(){return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:30px 18px;padding-top:14px">'+KINDS.map(function(k){
    var L=LIVE.filter(function(t){return t.tab===k[0]}),todo=L.filter(function(t){return !t.me.sent}),done=L.length-todo.length,
      p=L.length?Math.round(L.reduce(function(a,t){return a+prog(t)},0)/L.length):0,
      next=todo.filter(function(t){return t.due}).sort(function(a,b){return a.due<b.due?-1:1})[0],c=k[2],
      tint="color-mix(in srgb,"+c+" 11%,rgb(var(--sb-surface)))";
    function fig(n,l,warn){return '<div style="display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,'+c+' 6%,transparent)"><b style="font-family:Alexandria,sans-serif;font-weight:400;font-size:22px;line-height:1.2'+(warn&&n?";color:"+c:"")+'">'+n+'</b><small style="font-size:12px;color:rgb(var(--sb-muted))">'+l+"</small></div>"}
    return '<button type="button" data-go-k="'+esc(k[0])+'" class="hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-22px_rgba(8,52,59,.5)]" style="position:relative;display:grid;gap:16px;padding:20px;border-radius:20px;border-start-start-radius:4px;border:1px solid color-mix(in srgb,'+c+' 30%,var(--sb-line));background:linear-gradient(180deg,'+tint+',rgb(var(--sb-surface)) 70%);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:transform .18s,box-shadow .18s">'+
      '<span aria-hidden="true" style="position:absolute;bottom:100%;inset-inline-start:-1px;width:42%;height:14px;border:1px solid color-mix(in srgb,'+c+' 30%,var(--sb-line));border-bottom:0;border-radius:12px 12px 0 0;background:'+tint+'"></span>'+
      '<span style="display:flex;align-items:center;gap:14px"><span style="display:grid;place-items:center;flex:none;width:54px;height:54px;border-radius:16px;color:'+c+';background:color-mix(in srgb,'+c+' 14%,transparent)">'+SV(k[4],26)+"</span>"+
        '<span style="display:grid;gap:3px;min-width:0"><b style="font-weight:500;font-size:17px;line-height:1.5">'+esc(k[0])+'</b><small style="font-size:13px;line-height:1.6;color:rgb(var(--sb-muted))">'+esc(k[3])+"</small></span></span>"+
      '<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+fig(L.length,"تدريبات")+fig(todo.length,"مطلوب منك",1)+fig(done,"مكتمل")+"</span>"+
      (L.length?'<span class="sb-prog"><span class="sb-prog-h"><span>إنجازك في هذا المجلد</span><b>'+p+'%</b></span><span class="sb-bar"><i style="width:'+p+"%;background:"+c+'"></i></span></span>':"")+
      '<span style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--sb-line);font-size:13px;color:rgb(var(--sb-muted))"><span>'+
        (next?(days(next.due)<0?'<span style="color:var(--sb-bad)">انتهى موعد «'+esc(next.n)+"»</span>":"أقرب موعد: "+dmy(next.due)):L.length?"لا شيء مطلوب منك هنا":"لا توجد تدريبات بعد")+
        '</span><span style="display:inline-flex;align-items:center;gap:4px;color:'+c+';font-weight:500">افتح المجلد'+SV(CHEV,16)+"</span></span></button>"}).join("")+"</div>"}
  /* level 2: one folder per training of that kind, the most urgent first */
  function trainingsView(k){var kk=KINDS.filter(function(x){return x[0]===k})[0]||KINDS[0],L=LIVE.filter(function(t){return t.tab===k}).sort(function(a,b){return (!!a.me.sent-!!b.me.sent)||((a.due||"9")<(b.due||"9")?-1:1)});
    if(!L.length)return '<div class="sb-empty"><span>'+SV(FOLDER,24)+"</span><b>لا توجد تدريبات في «"+esc(k)+"»</b><p>تظهر هنا عندما تنشرها الإدارة لك.</p></div>";
    return grid(L.map(function(t){var s=state(t),p=prog(t);
      return tile('data-go-t="'+esc(t.n)+'"',kk[2],SV(FOLDER,24),t.n,n3(t.mats.length,"ملف واحد","ملفان","ملفات","ملفًا")+" · "+n3(t.qs.length,"سؤال واحد","سؤالان","أسئلة","سؤالًا"),
        '<span style="display:flex;align-items:center;gap:8px;margin-top:6px"><span class="sb-badge'+(s[0]?" sb-badge-"+s[0]:"")+'">'+s[1]+'</span>'+(t.me.sent?"":'<span class="sb-bar" style="flex:1;max-width:120px"><i style="width:'+p+'%"></i></span><small style="font-size:12px;color:rgb(var(--sb-muted))">'+p+"%</small>")+"</span>")}).join(""))}
  /* level 3: inside a training — its files and its questions, section by section */
  function insideView(t){var m=t.me,k=kindOf(t),s=state(t),p=prog(t),all=Object.keys(m.ans).length===t.qs.length;opened(t);
    function item(attr,color,icon,title,meta,done){return '<button type="button" '+attr+' style="display:grid;justify-items:center;gap:8px;padding:18px 12px 14px;border-radius:16px;border:1px solid var(--sb-line);background:rgb(var(--sb-surface));color:inherit;font:inherit;text-align:center;cursor:pointer;position:relative" class="hover:border-[color:var(--sb-link)]">'+
      (done?'<span style="position:absolute;top:10px;inset-inline-end:10px;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;color:#fff;background:#2E9E6B">'+SV(OKI,14)+"</span>":"")+
      '<span style="display:grid;place-items:center;width:56px;height:56px;border-radius:16px;color:'+color+';background:color-mix(in srgb,'+color+' 12%,transparent)">'+icon+"</span>"+
      '<b style="font-weight:500;font-size:14px;line-height:1.5">'+esc(title)+'</b><small style="font-size:12px;color:rgb(var(--sb-muted))">'+meta+"</small></button>"}
    var head='<div class="sb-card" style="display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;padding:18px 22px;margin-bottom:18px">'+
      '<div style="flex:1;min-width:220px"><p style="margin:0 0 4px;font-size:13.5px;color:rgb(var(--sb-muted))">'+esc(t.x)+'</p><span class="sb-badge'+(s[0]?" sb-badge-"+s[0]:"")+'">'+s[1]+"</span></div>"+
      '<div class="sb-prog" style="width:min(260px,100%)"><div class="sb-prog-h"><span>تقدّمك</span><b>'+p+'%</b></div><div class="sb-bar"><i style="width:'+p+'%"></i></div></div>'+
      (t.qs.length&&!m.sent?'<button type="button" class="sb-btn" data-send'+(all?"":' aria-disabled="true" title="أجب عن كل الأسئلة أولًا"')+">أرسل إجاباتك</button>":"")+"</div>"+
      (m.sent?'<p class="sb-note" style="margin:0 0 18px"><span>أرسلت إجاباتك: '+m.sent[0]+" من "+m.sent[1]+" صحيحة. افتح الأسئلة لترى الإجابة الصحيحة.</span></p>":"");
    var body=t.cats.map(function(c,g){var mats=t.mats.map(function(x,i){return [x,i]}).filter(function(x){return x[0].g===g}),qn=t.qs.filter(function(q){return q.g===g}).length,
        qdone=t.qs.every(function(q,i){return q.g!==g||m.ans[i]!=null});
      return '<section style="margin-bottom:22px"><h3 style="display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:15px;font-weight:500">'+SV(FOLDER,18)+esc(c)+"</h3>"+
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(170px,calc(50% - 5px)),1fr));gap:10px">'+
        mats.map(function(x){var vid=/فيديو/.test(x[0].k);return item('data-mat="'+x[1]+'"',vid?"#7B61C9":"#C4503E",SV(vid?VIDI:PDFI,26),x[0].t,vid?"فيديو":"ملف PDF",m.seen.indexOf(x[1])>=0)}).join("")+
        (qn?item('data-quiz="'+g+'"',"#0A8BA0",SV(QI,26),"الأسئلة",n3(qn,"سؤال واحد","سؤالان","أسئلة","سؤالًا")+(m.sent?" · الإجابات":qdone?" · أجبت":""),qdone):"")+"</div></section>"}).join("");
    return head+'<p class="sb-err" data-err role="alert" style="margin:-8px 0 14px"></p>'+body}
  function render(){if(!sec)return;var H=here(),t=H.t&&LIVE.filter(function(x){return x.n===H.t})[0];
    if(!LIVE.length){sec.innerHTML='<div class="sb-empty"><b>لا توجد تدريبات منشورة لك الآن</b><p>التدريبات التي تنشرها الإدارة لك تظهر هنا مع موعدها.</p></div>';return}
    sec.innerHTML=crumbs(H)+(t?insideView(t):H.k?trainingsView(H.k):kindsView())}
  window.addEventListener("hashchange",render);
  /* the windows: a video plays, a section's questions are answered (or, once sent, shown with the right answer) */
  function win(title,html,foot){var g=document.createElement("dialog");g.className="sb-dlg";g.style.width="min(760px,calc(100vw - 32px))";g.setAttribute("aria-labelledby","trn-dh");
    g.innerHTML='<header><h2 id="trn-dh">'+esc(title)+'</h2><button type="button" class="sb-icon" data-x aria-label="إغلاق">'+SV('<path d="M6 6l12 12M18 6 6 18"/>',18)+"</button></header>"+html+(foot?'<footer style="margin-top:16px">'+foot+"</footer>":"");
    document.body.appendChild(g);g.addEventListener("click",function(e){if(e.target===g||e.target.closest("[data-x]"))g.close()});g.addEventListener("close",function(){g.remove();render()});g.showModal();return g}
  function quiz(t,g){var m=t.me,qs=t.qs.map(function(q,i){return [q,i]}).filter(function(x){return x[0].g===g});
    var html=qs.map(function(x,n){var q=x[0],i=x[1];return '<fieldset class="sb-field" style="margin-bottom:18px"><legend style="margin-bottom:10px;font-size:15px;color:rgb(var(--sb-ink))">'+(n+1)+". "+esc(q.q)+'</legend><div style="display:grid;gap:8px">'+
      q.opts.map(function(o,j){var mark=m.sent?(j===q.ok?' <span class="sb-badge sb-badge-ok" style="margin-inline-start:auto">الإجابة الصحيحة</span>':m.ans[i]===j?' <span class="sb-badge sb-badge-bad" style="margin-inline-start:auto">إجابتك</span>':""):"";
        return '<label class="sb-opt"><input type="radio" name="q'+i+'" value="'+j+'"'+(m.ans[i]===j?" checked":"")+(m.sent?" disabled":"")+"><i></i>"+esc(o)+mark+"</label>"}).join("")+"</div></fieldset>"}).join("");
    var w=win("الأسئلة · "+t.cats[g],html,m.sent?'<button type="button" class="sb-btn sb-ghost" data-x>إغلاق</button>':'<button type="button" class="sb-btn sb-btn-l" data-x>حفظ إجاباتي</button>');
    w.addEventListener("change",function(e){var r=e.target;if(r.name&&r.name.charAt(0)==="q")m.ans[+r.name.slice(1)]=+r.value})}
  if(sec)sec.addEventListener("click",function(e){var H=here(),t=H.t&&LIVE.filter(function(x){return x.n===H.t})[0],b;
    if((b=e.target.closest("[data-go-k]"))){var k=b.dataset.goK;return goTo(k||null)}
    if((b=e.target.closest("[data-go-t]")))return goTo(H.k,b.dataset.goT);
    if(!t)return;var m=t.me;
    if((b=e.target.closest("[data-mat]"))){var i=+b.dataset.mat,x=t.mats[i];if(m.seen.indexOf(i)<0)m.seen.push(i);
      if(/فيديو/.test(x.k))win(x.t,'<video controls autoplay playsinline src="'+VID+'" poster="'+IMG+x.cv+'" style="display:block;width:100%;aspect-ratio:16/9;border-radius:16px;background:#000"></video>');
      else{window.open(PDF,"_blank","noopener");render()}return}
    if((b=e.target.closest("[data-quiz]")))return quiz(t,+b.dataset.quiz);
    if(e.target.closest("[data-send]")){var left=t.qs.length-Object.keys(m.ans).length;
      if(left>0){sec.querySelector("[data-err]").textContent="أجب عن كل الأسئلة قبل الإرسال (باقٍ "+n3(left,"سؤال واحد","سؤالان","أسئلة","سؤالًا")+").";return}
      m.sent=[t.qs.filter(function(q,i){return m.ans[i]===q.ok}).length,t.qs.length];m.tries=(m.tries||0)+1;
      try{var all=resAll();all[t.n]={sc:m.sent[0],of:m.sent[1],tries:m.tries,at:new Date().toISOString()};localStorage.setItem("sb-demo-train-res",JSON.stringify(all))}catch(_){}
      render()}});
  /* the page's subtitle; and from the bell: training.html#trn=<name> opens that training's folder */
  var hp=document.querySelector("#R18999515373606954915 h1+p");if(hp)hp.textContent="تدريباتك كما تنشرها الإدارة: افتح النوع، ثم التدريب، تجد ملفاته وأسئلته.";
  function start(){var h=/[#&]trn=([^&]+)/.exec(location.hash);if(h){var n=decodeURIComponent(h[1]),t=LIVE.filter(function(x){return x.n===n})[0];if(t){location.replace("#k="+encodeURIComponent(t.tab)+"&t="+encodeURIComponent(t.n));return render()}}render()}
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start();
})();
