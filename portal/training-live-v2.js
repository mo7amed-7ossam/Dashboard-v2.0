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
  function goTo(k,t){var h=[k?"k="+encodeURIComponent(k):"",t?"t="+encodeURIComponent(t):""].filter(Boolean).join("&");if(location.hash.slice(1)===h)return render();location.hash=h;if(!h)render()}
  /* ---- the page (research 2026-12-02: research/training-moodboard.html — Training Library, Scholarly, EduSphere, Quest):
     the hub shows what is asked of you first («أكمل من حيث توقفت» with the training's cover, and «مسارك»: a ring and the list of
     required trainings with their state), the kinds as a filter strip, then every training as a card with its cover. A training
     opens as a course page: wide cover, ring, then its sections, each item a row (cover/icon, kind, ✓, open/watch/answer). */
  function cover(t){return IMG+(t.mats[0]?t.mats[0].cv:"team.webp")}
  function ring(p,size,c){var r=(size-8)/2,L=2*Math.PI*r;return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+" "+size+'" aria-hidden="true" style="transform:rotate(-90deg)"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="var(--sb-line)" stroke-width="7"/>'+
    '<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(c||"var(--sb-link)")+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+L+'" stroke-dashoffset="'+L*(1-p/100)+'"/></svg>'}
  function ringBox(p,size,label){return '<span style="position:relative;display:grid;place-items:center;flex:none;width:'+size+"px;height:"+size+'px">'+ring(p,size)+
    '<span style="position:absolute;display:grid;justify-items:center;line-height:1.2"><b style="font-family:Alexandria,sans-serif;font-weight:400;font-size:'+Math.round(size/4.2)+'px">'+p+'%</b>'+(label?'<small style="font-size:11.5px;color:rgb(var(--sb-muted))">'+label+"</small>":"")+"</span></span>"}
  function nextStep(t){var st=steps(t),s=st.filter(function(x){return !stepDone(t,x)})[0];if(!s)return t.qs.length&&!t.me.sent?"أرسل إجاباتك":"";return s.k==="mat"?t.mats[s.i].t:"أسئلة «"+t.cats[s.g]+"»"}
  function kindTag(t){var k=kindOf(t);return '<span class="sb-tag" style="color:'+k[2]+";background:color-mix(in srgb,"+k[2]+' 13%,transparent)">'+esc(t.tab)+"</span>"}
  function badge(t){var s=state(t);return '<span class="sb-badge'+(s[0]?" sb-badge-"+s[0]:"")+'">'+s[1]+"</span>"}
  function byDue(a,b){return (!!a.me.sent-!!b.me.sent)||((a.due||"9")<(b.due||"9")?-1:1)}
  var muted="color:rgb(var(--sb-muted))";
  function card(t){var p=prog(t),n=nextStep(t);
    return '<button type="button" data-go-t="'+esc(t.n)+'" class="sb-card hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-24px_rgba(8,52,59,.55)]" style="display:grid;grid-template-rows:auto 1fr;padding:0;overflow:hidden;color:inherit;font:inherit;text-align:start;cursor:pointer;transition:transform .18s,box-shadow .18s">'+
      '<span style="position:relative;display:block;aspect-ratio:16/8.5;background:#0d2a30"><img src="'+cover(t)+'" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">'+
        '<span style="position:absolute;inset-inline-start:12px;top:12px">'+kindTag(t).replace('class="sb-tag" style="','class="sb-tag" style="backdrop-filter:blur(6px);background:rgba(255,255,255,.9) !important;')+"</span>"+
        (t.me.sent?'<span style="position:absolute;inset-inline-end:12px;top:12px;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;color:#fff;background:#2E9E6B">'+SV(OKI,16)+"</span>":"")+"</span>"+
      '<span style="display:grid;align-content:start;gap:8px;padding:16px 18px 18px"><b style="font-weight:500;font-size:16px;line-height:1.55">'+esc(t.n)+"</b>"+
        '<small style="font-size:12.5px;'+muted+'">'+n3(t.mats.length,"ملف واحد","ملفان","ملفات","ملفًا")+" · "+n3(t.qs.length,"سؤال واحد","سؤالان","أسئلة","سؤالًا")+"</small>"+
        '<span style="display:flex;flex-wrap:wrap;gap:6px">'+badge(t)+"</span>"+
        (t.me.sent?"":'<span class="sb-prog" style="margin-top:4px"><span class="sb-prog-h"><span>'+(p&&n?"التالي: "+esc(n):"لم تبدأ بعد")+"</span><b>"+p+'%</b></span><span class="sb-bar"><i style="width:'+p+'%"></i></span></span>')+"</span></button>"}
  var PC;
  function hubView(K){var todo=LIVE.filter(function(t){return !t.me.sent}).sort(byDue),go=todo.filter(function(t){return prog(t)>0&&(!t.due||days(t.due)>=0)})[0]||todo.filter(function(t){return !t.due||days(t.due)>=0})[0]||todo[0],
      sent=LIVE.filter(function(t){return t.me.sent}).length,all=LIVE.slice().sort(byDue),pall=Math.round(sent/Math.max(1,LIVE.length)*100);
    var hero=go?'<section class="sb-card max-[700px]:!grid-cols-1" style="display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);padding:0;overflow:hidden" data-hero>'+
        '<div class="max-[700px]:!p-5" style="display:grid;align-content:center;gap:12px;padding:28px 30px"><span style="font-size:13px;'+muted+'">'+(prog(go)?"أكمل من حيث توقفت":"التالي لك")+"</span>"+
        '<h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(21px,2.2vw,27px);line-height:1.45">'+esc(go.n)+"</h2>"+
        '<span style="display:flex;flex-wrap:wrap;gap:6px">'+kindTag(go)+badge(go)+"</span>"+
        '<span class="sb-prog"><span class="sb-prog-h"><span>'+(prog(go)?"التالي: "+esc(nextStep(go)):"لم تبدأ بعد")+"</span><b>"+prog(go)+'%</b></span><span class="sb-bar"><i style="width:'+prog(go)+'%"></i></span></span>'+
        '<span><button type="button" class="sb-btn sb-btn-l" data-go-t="'+esc(go.n)+'">'+(prog(go)?"أكمل التدريب":"ابدأ التدريب")+"</button></span></div>"+
        '<img src="'+cover(go)+'" alt="" class="max-[700px]:order-first max-[700px]:!min-h-0 max-[700px]:!h-[170px]" style="width:100%;height:100%;min-height:250px;object-fit:cover;display:block"></section>':
        '<section class="sb-card" style="display:grid;place-items:center;gap:6px;padding:40px 24px;text-align:center"><span style="color:#2E9E6B">'+SV(OKI,34)+'</span><b style="font-weight:500;font-size:18px">أكملت كل تدريباتك</b><span style="font-size:13.5px;'+muted+'">التدريبات الجديدة تظهر هنا عندما تنشرها الإدارة.</span></section>';
    var path='<aside class="sb-card" style="display:grid;align-content:start;gap:14px;padding:22px"><div style="display:flex;align-items:center;gap:16px">'+ringBox(pall,96)+
        '<div style="display:grid;gap:2px"><b style="font-weight:500;font-size:16px">مسارك</b><span style="font-size:13px;'+muted+'">أكملت '+sent+" من "+LIVE.length+"</span>"+
        (todo.length?'<span style="font-size:13px;'+muted+'">'+todo.length+" مطلوب منك</span>":"")+"</div></div>"+
      '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:2px">'+all.map(function(t){var s=state(t),cur=go&&t===go,
          dot=t.me.sent?'<span style="display:grid;place-items:center;width:22px;height:22px;border-radius:50%;color:#fff;background:#2E9E6B">'+SV(OKI,13)+"</span>":
            '<span style="width:22px;height:22px;border-radius:50%;box-sizing:border-box;border:2px solid '+(s[0]==="bad"?"var(--sb-bad)":cur?"var(--sb-link)":"var(--sb-line2)")+(cur?";background:color-mix(in srgb,var(--sb-link) 25%,transparent)":"")+'"></span>';
        return '<li><button type="button" data-go-t="'+esc(t.n)+'" style="display:grid;grid-template-columns:22px minmax(0,1fr);align-items:center;gap:10px;width:100%;padding:8px 6px;border:0;border-radius:10px;background:'+(cur?"color-mix(in srgb,var(--sb-link) 9%,transparent)":"none")+';color:inherit;font:inherit;text-align:start;cursor:pointer">'+dot+
          '<span style="display:grid;min-width:0"><span style="font-size:14px;'+(cur?"font-weight:500":"")+';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.n)+'</span><small style="font-size:12px;'+(s[0]==="bad"?"color:var(--sb-bad)":muted)+'">'+s[1]+"</small></span></button></li>"}).join("")+"</ol></aside>";
    /* (Mohamed 2026-12-02: «اعمل الtaps side bar») the kinds are a side bar of tabs, «مسارك» under them; the page itself is the hero and the cards */
    var tabs=[["","كل التدريبات",'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',"#0A8BA0",""]].concat(KINDS.map(function(k){return [k[0],k[0],k[4],k[2],k[3]]}));
    var nav='<nav class="sb-card max-[900px]:!p-2" aria-label="أنواع التدريب" style="padding:10px;grid-column:1;grid-row:1"><p class="max-[900px]:hidden" style="margin:6px 10px 8px;font-size:12.5px;'+muted+'">أنواع التدريب</p>'+
      '<ul class="max-[900px]:!flex max-[900px]:overflow-x-auto max-[900px]:[scrollbar-width:none]" style="list-style:none;margin:0;padding:0;display:grid;gap:4px">'+tabs.map(function(c){var on=(K||"")===c[0],L=LIVE.filter(function(t){return !c[0]||t.tab===c[0]}),td=L.filter(function(t){return !t.me.sent}).length;
        return '<li class="max-[900px]:flex-none"><button type="button" data-go-k="'+esc(c[0])+'"'+(on?' aria-current="page"':"")+' style="display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:12px;'+
          (on?"background:color-mix(in srgb,"+c[3]+" 12%,transparent);box-shadow:inset -3px 0 0 "+c[3]:"background:none")+';color:inherit;font:inherit;text-align:start;cursor:pointer;white-space:nowrap" class="hover:bg-[color:rgba(127,127,127,.07)]">'+
          '<span style="display:grid;place-items:center;width:38px;height:38px;border-radius:11px;color:'+c[3]+";background:color-mix(in srgb,"+c[3]+' 13%,transparent)">'+SV(c[2],19)+"</span>"+
          '<span style="display:grid;min-width:0"><b style="font-weight:'+(on?600:500)+';font-size:14px">'+esc(c[1])+'</b><small style="font-size:12px;'+(td?"color:"+c[3]:muted)+'">'+(L.length?(td?td+" مطلوب منك":"أكملتها كلها"):"فارغ")+"</small></span>"+
          '<span class="max-[900px]:hidden" style="min-width:24px;padding:1px 8px;border-radius:99px;font-size:12px;text-align:center;background:color-mix(in srgb,rgb(var(--sb-ink)) 7%,transparent)">'+L.length+"</span></button></li>"}).join("")+"</ul></nav>";
    var L=all.filter(function(t){return !K||t.tab===K}),kk=K&&KINDS.filter(function(k){return k[0]===K})[0];
    var head='<div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin:28px 0 14px"><h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:20px">'+esc(K||"كل التدريبات")+'</h2><small style="font-size:13px;'+muted+'">'+(kk?esc(kk[3])+" · ":"")+n3(L.length,"تدريب واحد","تدريبان","تدريبات","تدريبًا")+"</small></div>";
    var list=L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:18px">'+L.map(card).join("")+"</div>":
      '<div class="sb-empty"><b>لا توجد تدريبات في «'+esc(K)+'» الآن</b><p>تظهر هنا عندما تنشرها الإدارة لك.</p></div>';
    PC={hero:hero,path:path,L:L,head:head};
    return '<div style="display:grid;grid-template-columns:280px minmax(0,1fr);grid-template-rows:auto 1fr;gap:18px 22px;align-items:start" class="max-[900px]:!grid-cols-1">'+nav+
      '<div style="grid-column:2;grid-row:1 / span 2;min-width:0" class="max-[900px]:![grid-column:auto] max-[900px]:![grid-row:auto]">'+hero+head+list+"</div>"+
      path.replace('<aside class="sb-card" style="','<aside class="sb-card max-[900px]:![grid-column:auto] max-[900px]:![grid-row:auto]" style="grid-column:1;grid-row:2;')+"</div>"}
  /* a training as a course page */
  function insideView(t,K){var m=t.me,s=state(t),p=prog(t),all=Object.keys(m.ans).length===t.qs.length,n=nextStep(t);opened(t);
    var back='<button type="button" class="sb-link" data-go-k="'+esc(K||"")+'" style="display:inline-flex;align-items:center;gap:4px;margin-bottom:14px;padding:4px 0;font-size:14px"><span style="transform:scaleX(-1);display:inline-flex">'+SV(CHEV,16)+"</span>كل التدريبات</button>";
    var head='<section class="sb-card" style="position:relative;padding:0;overflow:hidden;margin-bottom:18px;height:clamp(170px,22vw,240px);background:#0d2a30"><img src="'+cover(t)+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block">'+
        '<span style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,26,30,.9),rgba(6,26,30,.55) 45%,rgba(6,26,30,.05) 80%)"></span>'+
        '<div style="position:absolute;inset-inline:26px;bottom:20px;display:grid;gap:6px;color:#fff"><span style="display:flex;flex-wrap:wrap;gap:6px">'+kindTag(t).replace('class="sb-tag" style="','class="sb-tag" style="background:rgba(255,255,255,.92) !important;')+"</span>"+
        '<h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(21px,2.4vw,29px);line-height:1.4">'+esc(t.n)+'</h2><p style="margin:0;font-size:14px;opacity:.85;max-width:720px">'+esc(t.x)+"</p></div></section>";
    var side='<aside class="sb-card min-[901px]:sticky" style="top:92px;display:grid;gap:16px;padding:22px"><div style="display:flex;align-items:center;gap:16px">'+ringBox(p,96)+
        '<div style="display:grid;gap:6px"><b style="font-weight:500;font-size:16px">تقدّمك</b>'+badge(t)+"</div></div>"+
        (n&&!m.sent?'<p style="margin:0;font-size:13.5px;'+muted+'">التالي: <b style="font-weight:500;color:rgb(var(--sb-ink))">'+esc(n)+"</b></p>":"")+
        '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:4px">'+t.cats.map(function(c,g){var mats=t.mats.map(function(x,i){return i}).filter(function(i){return t.mats[i].g===g}),qn=t.qs.some(function(q){return q.g===g}),
            qdone=t.qs.every(function(q,i){return q.g!==g||m.ans[i]!=null}),tot=mats.length+(qn?1:0),dn=mats.filter(function(i){return m.seen.indexOf(i)>=0}).length+(qn&&qdone?1:0),ok=dn===tot;
          return '<li style="display:grid;grid-template-columns:22px minmax(0,1fr) auto;align-items:center;gap:10px;padding:7px 2px;font-size:14px">'+(ok?'<span style="display:grid;place-items:center;width:22px;height:22px;border-radius:50%;color:#fff;background:#2E9E6B">'+SV(OKI,13)+"</span>":
            '<span style="width:22px;height:22px;border-radius:50%;box-sizing:border-box;border:2px solid '+(dn?"var(--sb-link)":"var(--sb-line2)")+'"></span>')+"<span>"+esc(c)+'</span><small style="font-size:12px;'+muted+'">'+dn+" من "+tot+"</small></li>"}).join("")+"</ol>"+
        (t.qs.length&&!m.sent?'<button type="button" class="sb-btn sb-btn-l" style="width:100%;justify-content:center" data-send'+(all?"":' aria-disabled="true" title="أجب عن كل الأسئلة أولًا"')+">أرسل إجاباتك</button>"+
          (all?"":'<small style="margin-top:-8px;font-size:12px;text-align:center;'+muted+'">يُفعَّل بعد الإجابة عن كل الأسئلة</small>'):"")+
        '<p class="sb-err" data-err role="alert" style="margin:0"></p>'+
        (m.sent?'<p class="sb-note" style="margin:0"><span>أرسلت إجاباتك: '+m.sent[0]+" من "+m.sent[1]+" صحيحة. افتح الأسئلة لترى الإجابة الصحيحة.</span></p>":"")+"</aside>";
    function row(attr,img,icon,color,kind,title,meta,done,act){return '<li><button type="button" '+attr+' style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;width:100%;padding:12px;border:0;border-radius:14px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer" class="hover:bg-[color:var(--sb-hover,rgba(127,127,127,.07))]">'+
      (img?'<span style="position:relative;display:block;width:88px;height:56px;border-radius:10px;overflow:hidden;background:#0d2a30"><img src="'+img+'" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"><span style="position:absolute;inset:0;display:grid;place-items:center;color:#fff;background:rgba(0,0,0,.28)">'+SV(icon,22)+"</span></span>":
        '<span style="display:grid;place-items:center;width:88px;height:56px;border-radius:10px;color:'+color+";background:color-mix(in srgb,"+color+' 12%,transparent)">'+SV(icon,24)+"</span>")+
      '<span style="display:grid;gap:3px;min-width:0"><small style="font-size:12px;color:'+color+'">'+kind+'</small><b style="font-weight:500;font-size:14.5px;line-height:1.5">'+esc(title)+"</b>"+(meta?'<small style="font-size:12px;'+muted+'">'+meta+"</small>":"")+"</span>"+
      (done?'<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#2E9E6B">'+SV(OKI,16)+'<span class="max-[600px]:hidden">'+done+"</span></span>":'<span class="sb-btn sb-btn-s sb-ghost">'+act+"</span>")+"</button></li>"}
    var body=t.cats.map(function(c,g){var mats=t.mats.map(function(x,i){return [x,i]}).filter(function(x){return x[0].g===g}),qn=t.qs.filter(function(q){return q.g===g}).length,
        qdone=t.qs.every(function(q,i){return q.g!==g||m.ans[i]!=null}),items=mats.length+(qn?1:0),dn=mats.filter(function(x){return m.seen.indexOf(x[1])>=0}).length+(qn&&qdone?1:0);
      return '<section class="sb-card" style="padding:8px 10px 10px;margin-bottom:16px"><h3 style="display:flex;align-items:center;gap:10px;margin:0;padding:12px 12px 8px;font-size:16px;font-weight:500"><span style="display:grid;place-items:center;width:28px;height:28px;border-radius:9px;font-size:13px;color:var(--sb-link);background:color-mix(in srgb,var(--sb-link) 12%,transparent)">'+(g+1)+"</span>"+esc(c)+
          '<small style="margin-inline-start:auto;font-size:12.5px;font-weight:400;'+muted+'">'+dn+" من "+items+"</small></h3>"+
        '<ul style="list-style:none;margin:0;padding:0;display:grid">'+
        mats.map(function(x){var vid=/فيديو/.test(x[0].k);return row('data-mat="'+x[1]+'"',vid?IMG+x[0].cv:"",vid?VIDI:PDFI,vid?"#7B61C9":"#C4503E",vid?"فيديو":"ملف PDF",x[0].t,"",m.seen.indexOf(x[1])>=0?(vid?"شاهدته":"قرأته"):"",vid?"شاهد":"افتح")}).join("")+
        (qn?row('data-quiz="'+g+'"',"",QI,"#0A8BA0","أسئلة","أسئلة «"+c+"»",n3(qn,"سؤال واحد","سؤالان","أسئلة","سؤالًا"),m.sent?"الإجابات":qdone?"أجبت":"",m.sent?"":"أجب"):"")+"</ul></section>"}).join("");
    return back+head+'<div style="display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:18px;align-items:start" class="max-[900px]:!grid-cols-1"><div>'+body+"</div>"+side+"</div>"}
  /* ---- 15 ideas for the hub, to choose from (Mohamed 2026-12-02: «اعملى 15 فكره للشاشه دى و اعملى توجل اغير منه»).
     A strip on top switches them (remembered in this browser; ?idea=N opens one). All read the same data; the training page is shared.
     Once he picks one, the strip and the other fourteen go. */
  var IDEA=(function(){var m=/[?&]idea=(\d+)/.exec(location.search),v=m?+m[1]:0;try{if(m)localStorage.setItem("sb-trn-idea",v);else v=+(localStorage.getItem("sb-trn-idea")||1)}catch(e){v=v||1}return Math.min(15,Math.max(1,v||1))})();
  function hubParts(K){hubView(K);return PC}
  function chipsBar(K,mt){return '<div class="sb-chips" role="group" aria-label="نوع التدريب" style="margin:'+(mt==null?24:mt)+'px 0 16px">'+[["","كل التدريبات",LIVE.length,""]].concat(KINDS.map(function(k){return [k[0],k[0],LIVE.filter(function(t){return t.tab===k[0]}).length,k[4]]})).map(function(c){
    return '<label class="sb-chip"><input type="radio" name="trn-k" value="'+esc(c[0])+'"'+((K||"")===c[0]?" checked":"")+">"+(c[3]?SV(c[3],16):"")+esc(c[1])+" <small>"+c[2]+"</small></label>"}).join("")+"</div>"}
  function h2(txt,sub){return '<h2 style="display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:26px 0 12px;font-family:Alexandria,sans-serif;font-weight:400;font-size:19px">'+txt+(sub!=null?'<small style="font-family:inherit;font-size:13px;'+muted+'">'+sub+"</small>":"")+"</h2>"}
  function act(t){return t.me.sent?"عرض نتيجتك":prog(t)?"أكمل":"ابدأ"}
  function mini(t){var p=prog(t);return t.me.sent?'<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#2E9E6B">'+SV(OKI,15)+t.me.sent[0]+" من "+t.me.sent[1]+"</span>":
    '<span style="display:flex;align-items:center;gap:8px"><span class="sb-bar" style="flex:1;min-width:70px"><i style="width:'+p+'%"></i></span><small style="font-size:12px;'+muted+'">'+p+"%</small></span>"}
  function row(t,opt){opt=opt||{};var p=prog(t);
    return '<li><button type="button" data-go-t="'+esc(t.n)+'" style="display:grid;grid-template-columns:'+(opt.noimg?"":"72px ")+'minmax(0,1fr) auto;align-items:center;gap:14px;width:100%;padding:12px 14px;border:0;border-radius:14px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer" class="hover:bg-[color:rgba(127,127,127,.07)]">'+
      (opt.noimg?"":'<img src="'+cover(t)+'" alt="" loading="lazy" style="width:72px;height:52px;border-radius:10px;object-fit:cover">')+
      '<span style="display:grid;gap:5px;min-width:0"><b style="font-weight:500;font-size:15px;line-height:1.5">'+esc(t.n)+'</b><span style="display:flex;flex-wrap:wrap;gap:6px">'+kindTag(t)+badge(t)+"</span>"+(opt.bar?mini(t):"")+"</span>"+
      '<span class="sb-btn sb-btn-s'+(t.me.sent?" sb-ghost":"")+'">'+act(t)+"</span></button></li>"}
  function rows(L,opt){return L.length?'<ul class="sb-card" style="list-style:none;margin:0;padding:6px;display:grid;gap:2px">'+L.map(function(t){return row(t,opt)}).join("")+"</ul>":'<p style="margin:0;padding:18px;border:1px dashed var(--sb-line2);border-radius:16px;font-size:13px;'+muted+'">لا شيء هنا.</p>'}
  function cards(L,min){return L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min('+(min||260)+'px,100%),1fr));gap:18px">'+L.map(card).join("")+"</div>":'<div class="sb-empty"><b>لا توجد تدريبات هنا الآن</b><p>تظهر عندما تنشرها الإدارة لك.</p></div>'}
  function stage(t){return t.me.sent?"done":prog(t)?"doing":"new"}
  function when(t){if(t.me.sent)return "done";if(!t.due)return "later";var d=days(t.due);return d<0?"late":d<=7?"week":"later"}
  function kindL(K){return LIVE.slice().sort(byDue).filter(function(t){return !K||t.tab===K})}
  var PICK=null;
  var IDEAS=[
    ["سايدبار التبويبات",function(K){return hubView(K)}],
    ["تبويبات فوق",function(K){var P=hubParts(K);return '<div style="display:grid;grid-template-columns:minmax(0,2.1fr) minmax(260px,1fr);gap:18px" class="max-[900px]:!grid-cols-1">'+P.hero+P.path.replace(/grid-column:1;grid-row:2;/,"")+"</div>"+chipsBar(K,30)+P.head.replace("margin:28px 0 14px","margin:0 0 14px")+cards(P.L,290)}],
    ["مسار زمني",function(K){var L=kindL(K);return chipsBar(K,0)+'<ol style="list-style:none;margin:0;padding:0;position:relative">'+L.map(function(t,i){var s=stage(t),c=s==="done"?"#2E9E6B":state(t)[0]==="bad"?"var(--sb-bad)":"var(--sb-link)";
        return '<li style="display:grid;grid-template-columns:120px 34px minmax(0,1fr);gap:0 14px" class="max-[700px]:!grid-cols-[34px_minmax(0,1fr)]"><div class="max-[700px]:hidden" style="padding-top:18px;text-align:end;font-size:13px;'+muted+'">'+(t.due?dmy(t.due):"بلا موعد")+"</div>"+
          '<div style="display:grid;justify-items:center;grid-template-rows:auto 1fr"><span style="display:grid;place-items:center;width:34px;height:34px;margin-top:12px;border-radius:50%;font-size:13px;color:#fff;background:'+c+'">'+(s==="done"?SV(OKI,16):i+1)+"</span>"+(i<L.length-1?'<span style="width:2px;background:var(--sb-line2);margin-top:4px"></span>':"")+"</div>"+
          '<div style="padding-bottom:18px">'+rows([t],{bar:1})+"</div></li>"}).join("")+"</ol>"}],
    ["لوحة كانبان",function(K){var L=kindL(K);return chipsBar(K,0)+'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start" class="max-[900px]:!grid-cols-1">'+[["new","لم تبدأ","var(--sb-line2)"],["doing","جارٍ","var(--sb-link)"],["done","مكتمل","#2E9E6B"]].map(function(c){var X=L.filter(function(t){return stage(t)===c[0]});
        return '<section style="padding:12px;border-radius:20px;background:color-mix(in srgb,rgb(var(--sb-ink)) 4%,transparent)"><h3 style="display:flex;align-items:center;gap:8px;margin:2px 4px 12px;font-size:15px;font-weight:500"><span style="width:9px;height:9px;border-radius:50%;background:'+c[2]+'"></span>'+c[1]+' <small style="'+muted+'">'+X.length+"</small></h3>"+
          (X.length?'<div style="display:grid;gap:12px">'+X.map(card).join("")+"</div>":'<p style="margin:0;padding:18px;border:1px dashed var(--sb-line2);border-radius:14px;font-size:13px;'+muted+'">لا شيء هنا.</p>')+"</section>"}).join("")+"</div>"}],
    ["حسب الموعد",function(K){var L=kindL(K);return chipsBar(K,0)+[["late","متأخر","var(--sb-bad)"],["week","هذا الأسبوع","#C98A12"],["later","لاحقًا","var(--sb-link)"],["done","مكتمل","#2E9E6B"]].map(function(g){var X=L.filter(function(t){return when(t)===g[0]});
        return X.length?h2('<span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+g[2]+'"></span> '+g[1],X.length)+rows(X,{bar:1}):""}).join("")}],
    ["قائمة مهام",function(K){var L=kindL(K),todo=L.filter(function(t){return !t.me.sent}),done=L.filter(function(t){return t.me.sent});
      return chipsBar(K,0)+h2("المطلوب منك",todo.length+" · الأقرب موعدًا أولًا")+'<ul class="sb-card" style="list-style:none;margin:0;padding:6px">'+(todo.length?todo.map(function(t){return '<li style="display:grid;grid-template-columns:26px minmax(0,1fr);align-items:center;gap:6px;padding-inline-start:12px"><span style="width:22px;height:22px;border-radius:7px;border:2px solid var(--sb-line2)"></span><ul style="list-style:none;margin:0;padding:0">'+row(t,{noimg:1,bar:1})+"</ul></li>"}).join(""):'<li style="padding:18px;'+muted+'">لا شيء مطلوب منك الآن.</li>')+"</ul>"+
        (done.length?'<details style="margin-top:16px"><summary style="cursor:pointer;font-size:14px;'+muted+'">أكملت '+n3(done.length,"تدريبًا واحدًا","تدريبين","تدريبات","تدريبًا")+'</summary><div style="margin-top:10px">'+rows(done)+"</div></details>":"")}],
    ["رفوف",function(K){var P=hubParts(K);return P.hero+KINDS.filter(function(k){return !K||k[0]===K}).map(function(k){var X=kindL(k[0]);
        return h2('<span style="color:'+k[2]+'">'+SV(k[4],20)+"</span> "+esc(k[0]),esc(k[3])+" · "+X.length)+(X.length?'<div style="display:grid;grid-auto-flow:column;grid-auto-columns:min(300px,82%);gap:16px;overflow-x:auto;padding-bottom:8px">'+X.map(card).join("")+"</div>":'<p style="margin:0;padding:18px;border:1px dashed var(--sb-line2);border-radius:16px;font-size:13px;'+muted+'">لا توجد تدريبات في هذا النوع بعد.</p>')}).join("")}],
    ["بنتو",function(K){var P=hubParts(K),todo=LIVE.filter(function(t){return !t.me.sent}),late=todo.filter(function(t){return t.due&&days(t.due)<0}).length,sent=LIVE.length-todo.length;
      function tile(n,l,c){return '<div class="sb-card" style="display:grid;align-content:center;gap:4px;padding:20px"><b style="font-family:Alexandria,sans-serif;font-weight:400;font-size:34px;line-height:1;'+(c?"color:"+c:"")+'">'+n+'</b><span style="font-size:13px;'+muted+'">'+l+"</span></div>"}
      return '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(120px,auto);gap:16px" class="max-[900px]:!grid-cols-2">'+
        '<div style="grid-column:span 2;grid-row:span 2" class="max-[900px]:![grid-column:span_2]">'+P.hero.replace("grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)","grid-template-columns:1fr;height:100%").replace("width:100%;height:100%;min-height:250px;object-fit:cover;display:block","width:100%;height:200px;object-fit:cover;display:block;order:-1")+"</div>"+
        '<div class="sb-card" style="grid-column:span 2;display:flex;align-items:center;justify-content:center;gap:22px;padding:20px">'+ringBox(Math.round(sent/Math.max(1,LIVE.length)*100),100)+'<div style="display:grid;gap:4px"><b style="font-weight:500;font-size:16px">مسارك</b><span style="font-size:13px;'+muted+'">أكملت '+sent+" من "+LIVE.length+"</span></div></div>"+
        tile(todo.length,"مطلوب منك")+tile(late,"متأخر",late?"var(--sb-bad)":"")+
        KINDS.map(function(k){var X=LIVE.filter(function(t){return t.tab===k[0]});return '<button type="button" data-go-k="'+esc(k[0])+'" class="sb-card" style="display:grid;align-content:space-between;gap:10px;padding:18px;color:inherit;font:inherit;text-align:start;cursor:pointer;'+((K===k[0])?"box-shadow:inset 0 0 0 2px "+k[2]:"")+'"><span style="display:grid;place-items:center;width:40px;height:40px;border-radius:12px;color:'+k[2]+";background:color-mix(in srgb,"+k[2]+' 13%,transparent)">'+SV(k[4],20)+'</span><span><b style="display:block;font-weight:500;font-size:14.5px">'+esc(k[0])+'</b><small style="font-size:12px;'+muted+'">'+n3(X.length,"تدريب واحد","تدريبان","تدريبات","تدريبًا")+"</small></span></button>"}).join("")+
        tile(sent,"مكتمل","#2E9E6B")+"</div>"+P.head+cards(P.L,260)}],
    ["مجلة",function(K){var L=kindL(K),f=L.filter(function(t){return !t.me.sent})[0]||L[0];if(!f)return chipsBar(K,0)+cards([]);var rest=L.filter(function(t){return t!==f});
      return chipsBar(K,0)+'<div style="display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:22px;align-items:start" class="max-[900px]:!grid-cols-1">'+
        '<button type="button" data-go-t="'+esc(f.n)+'" class="sb-card" style="padding:0;overflow:hidden;color:inherit;font:inherit;text-align:start;cursor:pointer"><img src="'+cover(f)+'" alt="" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover"><span style="display:grid;gap:10px;padding:22px 24px"><span style="display:flex;gap:6px;flex-wrap:wrap">'+kindTag(f)+badge(f)+'</span><b style="font-family:Alexandria,sans-serif;font-weight:400;font-size:25px;line-height:1.4">'+esc(f.n)+'</b><span style="font-size:14px;'+muted+'">'+esc(f.x)+"</span>"+mini(f)+'<span><span class="sb-btn">'+act(f)+" التدريب</span></span></span></button>"+
        "<div>"+h2("تدريبات أخرى",rest.length).replace("margin:26px 0 12px","margin:0 0 12px")+rows(rest,{bar:1})+"</div></div>"}],
    ["مجلدات مصوّرة",function(K){var k0=K||KINDS[0][0];
      return '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-bottom:8px" class="max-[700px]:!grid-cols-1">'+KINDS.map(function(k){var X=LIVE.filter(function(t){return t.tab===k[0]}),on=k[0]===k0;
        return '<button type="button" data-go-k="'+esc(k[0])+'" style="display:grid;gap:10px;padding:16px;border:0;border-radius:20px;background:'+(on?"color-mix(in srgb,"+k[2]+" 10%,transparent)":"none")+';color:inherit;font:inherit;text-align:center;cursor:pointer" class="hover:bg-[color:rgba(127,127,127,.07)]">'+
          '<span style="position:relative;display:block;height:150px;margin:0 auto;width:min(230px,100%)"><span style="position:absolute;inset-inline-start:0;top:0;width:42%;height:30px;border-radius:12px 12px 0 0;background:color-mix(in srgb,'+k[2]+' 70%,#000)"></span>'+
            X.slice(0,2).map(function(t,i){return '<img src="'+cover(t)+'" alt="" style="position:absolute;inset-inline:'+(14+i*16)+"px;top:"+(16-i*6)+'px;height:90px;width:calc(100% - '+(28+i*32)+'px);object-fit:cover;border-radius:10px;border:3px solid #fff;transform:rotate('+(i?3:-3)+'deg)">'}).join("")+
            '<span style="position:absolute;inset-inline:0;bottom:0;height:105px;border-radius:6px 16px 16px 16px;background:linear-gradient(180deg,'+k[2]+",color-mix(in srgb,"+k[2]+' 75%,#000));box-shadow:0 18px 30px -20px '+k[2]+'"></span>'+
            '<span style="position:absolute;inset-inline-start:16px;bottom:14px;color:#fff;opacity:.9">'+SV(k[4],26)+"</span></span>"+
          '<b style="font-weight:500;font-size:15.5px">'+esc(k[0])+'</b><small style="font-size:12.5px;'+muted+'">'+n3(X.length,"تدريب واحد","تدريبان","تدريبات","تدريبًا")+" · "+X.filter(function(t){return !t.me.sent}).length+" مطلوب منك</small></button>"}).join("")+"</div>"+
        h2(esc(k0),"الملفات داخل المجلد")+rows(kindL(k0),{bar:1})}],
    ["جدول",function(K){var L=kindL(K);return chipsBar(K,0)+'<div class="sb-card" style="padding:0;overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px;min-width:720px"><thead><tr>'+["التدريب","النوع","الموعد","المحتوى","التقدّم",""].map(function(h){return '<th style="padding:14px 16px;text-align:start;font-weight:500;font-size:12.5px;'+muted+';border-bottom:1px solid var(--sb-line)">'+h+"</th>"}).join("")+"</tr></thead><tbody>"+
        L.map(function(t){return '<tr style="border-bottom:1px solid var(--sb-line)"><td style="padding:12px 16px"><span style="display:flex;align-items:center;gap:12px"><img src="'+cover(t)+'" alt="" style="width:52px;height:38px;border-radius:8px;object-fit:cover"><b style="font-weight:500">'+esc(t.n)+'</b></span></td><td style="padding:12px 16px">'+kindTag(t)+'</td><td style="padding:12px 16px">'+badge(t)+'</td><td style="padding:12px 16px;'+muted+'">'+t.mats.length+" ملفات · "+t.qs.length+' أسئلة</td><td style="padding:12px 16px;min-width:140px">'+mini(t)+'</td><td style="padding:12px 16px"><button type="button" class="sb-btn sb-btn-s'+(t.me.sent?" sb-ghost":"")+'" data-go-t="'+esc(t.n)+'">'+act(t)+"</button></td></tr>"}).join("")+"</tbody></table></div>"}],
    ["أرقام أولًا",function(K){var todo=LIVE.filter(function(t){return !t.me.sent}),late=todo.filter(function(t){return t.due&&days(t.due)<0}).length,sent=LIVE.length-todo.length,soon=todo.filter(function(t){return t.due&&days(t.due)>=0}).sort(byDue)[0];
      function kpi(n,l,sub,c){return '<div class="sb-card" style="display:grid;gap:6px;padding:20px"><span style="font-size:13px;'+muted+'">'+l+'</span><b style="font-family:Alexandria,sans-serif;font-weight:400;font-size:30px;line-height:1.1;'+(c?"color:"+c:"")+'">'+n+'</b><small style="font-size:12px;'+muted+'">'+sub+"</small></div>"}
      return '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px" class="max-[900px]:!grid-cols-2">'+kpi(todo.length,"مطلوب منك","من "+LIVE.length+" تدريبات")+kpi(late,"متأخر",late?"انتهى موعده":"لا شيء متأخر",late?"var(--sb-bad)":"")+kpi(sent,"مكتمل","أرسلت إجاباتك","#2E9E6B")+kpi(soon?dmy(soon.due).replace(/ \d{4}$/,""):"—","أقرب موعد",soon?esc(soon.n):"لا مواعيد قادمة")+"</div>"+
        '<div class="sb-card" style="margin-top:16px;padding:20px 22px;display:grid;gap:14px">'+'<b style="font-weight:500;font-size:15px">إنجازك حسب النوع</b>'+KINDS.map(function(k){var X=LIVE.filter(function(t){return t.tab===k[0]}),p=X.length?Math.round(X.reduce(function(a,t){return a+prog(t)},0)/X.length):0;
          return '<button type="button" data-go-k="'+esc(k[0])+'" style="display:grid;grid-template-columns:160px minmax(0,1fr) 44px;align-items:center;gap:14px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer" class="max-[600px]:!grid-cols-[110px_minmax(0,1fr)_40px]"><span style="display:flex;align-items:center;gap:8px;font-size:14px;'+(K===k[0]?"font-weight:600":"")+'"><span style="color:'+k[2]+'">'+SV(k[4],17)+"</span>"+esc(k[0])+'</span><span class="sb-bar"><i style="width:'+p+"%;background:"+k[2]+'"></i></span><small style="font-size:12.5px;'+muted+'">'+(X.length?p+"%":"—")+"</small></button>"}).join("")+"</div>"+
        h2(esc(K||"كل التدريبات"),kindL(K).length)+rows(kindL(K),{bar:1})}],
    ["قائمة وتفاصيل",function(K){var L=kindL(K),t=L.filter(function(x){return x.n===PICK})[0]||L.filter(function(x){return !x.me.sent})[0]||L[0];if(!t)return chipsBar(K,0)+cards([]);
      var list='<ul class="sb-card" style="list-style:none;margin:0;padding:6px;display:grid;gap:2px">'+L.map(function(x){var on=x===t;return '<li><button type="button" data-pick="'+esc(x.n)+'" style="display:grid;grid-template-columns:56px minmax(0,1fr);align-items:center;gap:12px;width:100%;padding:10px;border:0;border-radius:12px;background:'+(on?"color-mix(in srgb,var(--sb-link) 12%,transparent)":"none")+';color:inherit;font:inherit;text-align:start;cursor:pointer"><img src="'+cover(x)+'" alt="" style="width:56px;height:42px;border-radius:9px;object-fit:cover"><span style="display:grid;gap:3px;min-width:0"><b style="font-weight:500;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(x.n)+'</b><small style="font-size:12px;'+muted+'">'+state(x)[1]+"</small></span></button></li>"}).join("")+"</ul>";
      var det='<article class="sb-card" style="padding:0;overflow:hidden"><img src="'+cover(t)+'" alt="" style="display:block;width:100%;height:220px;object-fit:cover"><div style="display:grid;gap:14px;padding:22px 24px"><span style="display:flex;gap:6px;flex-wrap:wrap">'+kindTag(t)+badge(t)+'</span><h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:24px">'+esc(t.n)+'</h2><p style="margin:0;font-size:14px;'+muted+'">'+esc(t.x)+"</p>"+
        '<div style="display:flex;align-items:center;gap:16px">'+ringBox(prog(t),80)+'<ol style="list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:14px">'+t.cats.map(function(c,g){return "<li>"+(g+1)+". "+esc(c)+' <small style="'+muted+'">· '+t.mats.filter(function(m){return m.g===g}).length+" ملفات</small></li>"}).join("")+"</ol></div>"+
        '<span><button type="button" class="sb-btn sb-btn-l" data-go-t="'+esc(t.n)+'">'+act(t)+" التدريب</button></span></div></article>";
      return chipsBar(K,0)+'<div style="display:grid;grid-template-columns:340px minmax(0,1fr);gap:20px;align-items:start" class="max-[900px]:!grid-cols-1">'+list+det+"</div>"}],
    ["خطوة واحدة",function(K){var L=kindL(K),todo=L.filter(function(t){return !t.me.sent}),t=todo.filter(function(x){return !x.due||days(x.due)>=0})[0]||todo[0];
      var focus=t?'<section class="sb-card" style="display:grid;justify-items:center;gap:14px;padding:40px 24px;text-align:center"><span style="font-size:13px;'+muted+'">خطوتك التالية</span>'+ringBox(prog(t),120)+
        '<h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(22px,2.6vw,30px);line-height:1.4">'+esc(nextStep(t)||t.n)+'</h2><span style="font-size:14px;'+muted+'">من تدريب «'+esc(t.n)+"» · "+state(t)[1]+'</span><button type="button" class="sb-btn sb-btn-l" data-go-t="'+esc(t.n)+'">'+(prog(t)?"أكمل الآن":"ابدأ الآن")+"</button></section>":
        '<section class="sb-card" style="display:grid;justify-items:center;gap:8px;padding:40px 24px;text-align:center"><span style="color:#2E9E6B">'+SV(OKI,40)+'</span><b style="font-weight:500;font-size:20px">لا شيء مطلوب منك الآن</b></section>';
      var rest=L.filter(function(x){return x!==t});return chipsBar(K,0)+focus+(rest.length?'<details style="margin-top:18px"><summary style="cursor:pointer;font-size:14px;'+muted+'">باقي تدريباتك ('+rest.length+')</summary><div style="margin-top:12px">'+rows(rest,{bar:1})+"</div></details>":"")}],
    ["معرض صور",function(K){var L=kindL(K);return chipsBar(K,0)+(L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(420px,100%),1fr));gap:20px">'+L.map(function(t){var p=prog(t);
        return '<button type="button" data-go-t="'+esc(t.n)+'" style="position:relative;display:block;height:320px;padding:0;border:0;border-radius:22px;overflow:hidden;color:#fff;font:inherit;text-align:start;cursor:pointer;background:#0d2a30" class="hover:-translate-y-0.5"><img src="'+cover(t)+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'+
          '<span style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,26,30,.92),rgba(6,26,30,.2) 60%,rgba(6,26,30,0))"></span><span style="position:absolute;inset-inline:22px;bottom:20px;display:grid;gap:10px"><span style="display:flex;gap:6px;flex-wrap:wrap">'+kindTag(t).replace('class="sb-tag" style="','class="sb-tag" style="background:rgba(255,255,255,.92) !important;')+'</span><b style="font-family:Alexandria,sans-serif;font-weight:400;font-size:24px;line-height:1.35">'+esc(t.n)+'</b><span style="font-size:13.5px;opacity:.85">'+state(t)[1]+" · "+t.mats.length+" ملفات · "+t.qs.length+" أسئلة</span>"+
          (t.me.sent?"":'<span style="display:flex;align-items:center;gap:10px"><span style="flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.25)"><i style="display:block;height:100%;width:'+p+'%;border-radius:9px;background:#fff"></i></span><small>'+p+"%</small></span>")+"</span></button>"}).join("")+"</div>":cards([]))}]];
  function ideaBar(){return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:22px;padding:10px 12px;border:1.5px dashed var(--sb-line2);border-radius:16px">'+
    '<span style="font-size:12.5px;'+muted+'">فكرة الشاشة:</span><button type="button" class="sb-btn sb-btn-s sb-ghost" data-idea-step="-1" aria-label="الفكرة السابقة">السابقة</button>'+
    '<select name="trn-idea" aria-label="اختر الفكرة" style="min-width:210px;padding:7px 12px;border-radius:10px;border:1px solid var(--sb-line2);background:rgb(var(--sb-surface));color:inherit;font:inherit;font-size:14px">'+IDEAS.map(function(d,i){return '<option value="'+(i+1)+'"'+(IDEA===i+1?" selected":"")+">"+(i+1)+" · "+d[0]+"</option>"}).join("")+"</select>"+
    '<button type="button" class="sb-btn sb-btn-s sb-ghost" data-idea-step="1" aria-label="الفكرة التالية">التالية</button></div>'}
  function setIdea(n){IDEA=((n-1+15)%15)+1;try{localStorage.setItem("sb-trn-idea",IDEA)}catch(e){}render()}
  if(sec){sec.addEventListener("change",function(e){if(e.target.name==="trn-idea")setIdea(+e.target.value)});
    sec.addEventListener("click",function(e){var b=e.target.closest("[data-idea-step]");if(b)return setIdea(IDEA+ +b.dataset.ideaStep);b=e.target.closest("[data-pick]");if(b){PICK=b.dataset.pick;render()}})}
  function render(sc){if(!sec)return;var H=here(),t=H.t&&LIVE.filter(function(x){return x.n===H.t})[0];
    if(!LIVE.length){sec.innerHTML='<div class="sb-empty"><b>لا توجد تدريبات منشورة لك الآن</b><p>التدريبات التي تنشرها الإدارة لك تظهر هنا مع موعدها.</p></div>';return}
    sec.innerHTML=t?insideView(t,H.k):ideaBar()+IDEAS[IDEA-1][1](H.k);if(sc&&t)window.scrollTo({top:sec.getBoundingClientRect().top+scrollY-96})}
  if(sec)sec.addEventListener("change",function(e){if(e.target.name==="trn-k")goTo(e.target.value||null)});
  window.addEventListener("hashchange",function(){render(1)});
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
  var hp=document.querySelector("#R18999515373606954915 h1+p");if(hp)hp.textContent="تدريباتك كما تنشرها الإدارة: ما المطلوب منك، وأين وصلت، وكل تدريب بملفاته وأسئلته.";
  function start(){var h=/[#&]trn=([^&]+)/.exec(location.hash);if(h){var n=decodeURIComponent(h[1]),t=LIVE.filter(function(x){return x.n===n})[0];if(t){location.replace("#t="+encodeURIComponent(t.n));return render()}}render()}
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start();
})();
