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
  /* shared pieces: steps, progress, icons, state, the card */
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
  /* ---- the page as steps (Mohamed 2026-12-02: «عايزها steps … دخلت تدريب السندباد شوفت عندهم كام تدريب دخلت شوفت التدريب و محتواه
     و بعد كدا … يفتح شاشة التدريب بتعد وقت خلص التدريب تديله تفاصيل اداؤه»):
     1 الأنواع ← 2 تدريبات النوع ← 3 التدريب ومحتواه ← 4 جلسة التدريب (one step at a time, a running clock) ← 5 أداؤك
     (score, time, each section, each question). A stepper on top says where you are and goes back. #k= #t= #v=s|r */
  LIVE.forEach(function(t){var r=resAll()[t.n];t.me.acc=0;t.me.t0=null;t.me.cur=0;if(r){t.me.ans=r.ans||{};t.me.time=r.sec||0;t.me.at=r.at;t.me.seen=t.mats.map(function(m,i){return i})}});
  function here2(){var H=here(),v=/[#&]v=([sr])/.exec(location.hash);H.v=v?v[1]:null;return H}
  function go2(k,t,v){var h=[k?"k="+encodeURIComponent(k):"",t?"t="+encodeURIComponent(t):"",v?"v="+v:""].filter(Boolean).join("&");if(location.hash.slice(1)===h)return render(1);location.hash=h;if(!h)render(1)}
  function clock(ms){var s=Math.round(ms/1000),m=Math.floor(s/60);return (m<10?"0":"")+m+":"+(s%60<10?"0":"")+s%60}
  function elapsed(m){return m.acc+(m.t0?Date.now()-m.t0:0)}
  function pause(){LIVE.forEach(function(t){if(t.me.t0){t.me.acc+=Date.now()-t.me.t0;t.me.t0=null}})}
  function stepper(H,t){var n=H.v==="r"?5:H.v==="s"?4:H.t?3:H.k?2:1,done=t&&t.me.sent;
    var L=[["الأنواع",function(){return ""}],["التدريبات",function(){return H.k}],["التدريب",function(){return H.t}],["الجلسة",function(){return H.t&&!done}],["أداؤك",function(){return done}]];
    return '<ol aria-label="خطوات التدريب" style="list-style:none;display:flex;align-items:center;gap:6px;margin:0 0 24px;padding:12px 14px;overflow-x:auto;scrollbar-width:none;border:1px solid var(--sb-line);border-radius:18px;background:rgb(var(--sb-surface))">'+L.map(function(s,i){var k=i+1,cur=k===n,past=k<n,can=past&&(k===1||s[1]());
      var dot='<span style="display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;font-size:13px;'+(cur?"color:#fff;background:var(--sb-link)":past?"color:#fff;background:#2E9E6B":"color:rgb(var(--sb-muted));border:1.5px solid var(--sb-line2)")+'">'+(past?SV(OKI,14):k)+"</span>";
      var inner=dot+'<span'+(cur?"":' class="max-[700px]:hidden"')+' style="white-space:nowrap;font-size:14px;'+(cur?"font-weight:600":past?"":muted)+'">'+s[0]+"</span>";
      return (i?'<li aria-hidden="true" style="flex:1;min-width:18px;height:2px;border-radius:2px;background:'+(past||cur?"var(--sb-link)":"var(--sb-line2)")+'"></li>':"")+
        "<li"+(cur?' aria-current="step"':"")+">"+(can?'<button type="button" data-step="'+k+'" style="display:flex;align-items:center;gap:8px;padding:2px;border:0;background:none;color:inherit;font:inherit;cursor:pointer">'+inner+"</button>":'<span style="display:flex;align-items:center;gap:8px">'+inner+"</span>")+"</li>"}).join("")+"</ol>"}
  function title(t,sub){return '<div style="margin:0 0 18px"><h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(21px,2.3vw,27px);line-height:1.4">'+t+"</h2>"+(sub?'<p style="margin:4px 0 0;font-size:14px;'+muted+'">'+sub+"</p>":"")+"</div>"}
  /* 1 — the kinds */
  function kindsStep(){return title("اختر نوع التدريب","تدريباتك كما تنشرها الإدارة، مقسّمة حسب نوعها.")+'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px">'+KINDS.map(function(k){
      var L=LIVE.filter(function(t){return t.tab===k[0]}),td=L.filter(function(t){return !t.me.sent}).length,c=k[2],img=L[0]?cover(L[0]):"";
      return '<button type="button" data-go-k="'+esc(k[0])+'" class="sb-card hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-24px_rgba(8,52,59,.55)]" style="display:grid;padding:0;overflow:hidden;color:inherit;font:inherit;text-align:start;cursor:pointer;transition:transform .18s,box-shadow .18s">'+
        '<span style="position:relative;display:block;height:130px;background:linear-gradient(135deg,'+c+",color-mix(in srgb,"+c+' 55%,#000))">'+(img?'<img src="'+img+'" alt="" style="width:100%;height:100%;object-fit:cover;opacity:.35;mix-blend-mode:luminosity">':"")+
          '<span style="position:absolute;inset-inline-start:20px;bottom:-26px;display:grid;place-items:center;width:56px;height:56px;border-radius:16px;color:'+c+';background:rgb(var(--sb-surface));box-shadow:0 8px 20px -10px rgba(0,0,0,.4)">'+SV(k[4],26)+"</span></span>"+
        '<span style="display:grid;gap:6px;padding:36px 20px 20px"><b style="font-weight:500;font-size:17px">'+esc(k[0])+'</b><small style="font-size:13px;line-height:1.6;'+muted+'">'+esc(k[3])+"</small>"+
          '<span style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding-top:12px;border-top:1px solid var(--sb-line)"><span style="font-size:13.5px"><b style="font-weight:600">'+L.length+"</b> "+(L.length===1?"تدريب":"تدريبات")+(td?' · <span style="color:'+c+'">'+td+" مطلوب منك</span>":"")+'</span><span style="display:inline-flex;align-items:center;gap:4px;font-size:13.5px;font-weight:500;color:'+c+'">ادخل'+SV(CHEV,16)+"</span></span></span></button>"}).join("")+"</div>"}
  /* 2 — that kind's trainings */
  function trainingsStep(K){var k=KINDS.filter(function(x){return x[0]===K})[0]||KINDS[0],L=LIVE.filter(function(t){return t.tab===k[0]}).sort(byDue);
    return '<div style="display:flex;align-items:center;gap:14px;margin:0 0 20px"><span style="display:grid;place-items:center;flex:none;width:52px;height:52px;border-radius:15px;color:'+k[2]+";background:color-mix(in srgb,"+k[2]+' 13%,transparent)">'+SV(k[4],24)+"</span>"+
      '<div><h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(21px,2.3vw,27px)">'+esc(k[0])+'</h2><p style="margin:2px 0 0;font-size:14px;'+muted+'">'+esc(k[3])+" · عندهم "+n3(L.length,"تدريب واحد","تدريبان","تدريبات","تدريبًا")+"</p></div></div>"+
      (L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:18px">'+L.map(card).join("")+"</div>":'<div class="sb-empty"><b>لا توجد تدريبات في «'+esc(k[0])+'» الآن</b><p>تظهر هنا عندما تنشرها الإدارة لك.</p></div>')}
  /* 3 — the training and what it holds */
  function itemsOf(t,g){return t.mats.map(function(x,i){return [x,i]}).filter(function(x){return x[0].g===g})}
  function overviewStep(t){var m=t.me,p=prog(t),vids=t.mats.filter(function(x){return /فيديو/.test(x.k)}).length;
    var cta=m.sent?'<button type="button" class="sb-btn sb-btn-l" style="width:100%;justify-content:center" data-view="r">عرض أدائك</button>':
      '<button type="button" class="sb-btn sb-btn-l" style="width:100%;justify-content:center" data-view="s">'+(p||m.acc?"أكمل التدريب":"ابدأ التدريب")+"</button>"+'<small style="margin-top:-6px;text-align:center;font-size:12px;'+muted+'">يُحسب وقتك من بدء الجلسة</small>';
    var side='<aside class="sb-card min-[901px]:sticky" style="top:92px;display:grid;gap:14px;padding:22px"><div style="display:flex;align-items:center;gap:14px">'+ringBox(p,84)+'<div style="display:grid;gap:6px">'+badge(t)+kindTag(t)+"</div></div>"+
      '<dl style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0;text-align:center">'+[[t.mats.length-vids,"ملفات"],[vids,"فيديو"],[t.qs.length,"أسئلة"]].map(function(x){return '<div style="padding:10px 4px;border-radius:12px;background:color-mix(in srgb,rgb(var(--sb-ink)) 5%,transparent)"><dd style="margin:0;font-family:Alexandria,sans-serif;font-size:20px">'+x[0]+'</dd><dt style="font-size:12px;'+muted+'">'+x[1]+"</dt></div>"}).join("")+"</dl>"+cta+"</aside>";
    var body='<section class="sb-card" style="padding:8px 10px 10px"><h3 style="margin:0;padding:14px 12px 6px;font-size:16px;font-weight:500">محتوى التدريب</h3>'+t.cats.map(function(c,g){var qn=t.qs.filter(function(q){return q.g===g}).length;
        return '<div style="padding:8px 12px 4px"><p style="display:flex;align-items:center;gap:8px;margin:8px 0;font-size:14.5px;font-weight:500"><span style="display:grid;place-items:center;width:24px;height:24px;border-radius:8px;font-size:12px;color:var(--sb-link);background:color-mix(in srgb,var(--sb-link) 12%,transparent)">'+(g+1)+"</span>"+esc(c)+"</p>"+
          '<ul style="list-style:none;margin:0 0 6px;padding:0;display:grid;gap:2px">'+itemsOf(t,g).map(function(x){var vid=/فيديو/.test(x[0].k),ok=m.seen.indexOf(x[1])>=0;
            return '<li style="display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:12px;padding:8px 4px"><span style="display:grid;place-items:center;width:40px;height:40px;border-radius:11px;color:'+(vid?"#7B61C9":"#C4503E")+";background:color-mix(in srgb,"+(vid?"#7B61C9":"#C4503E")+' 12%,transparent)">'+SV(vid?VIDI:PDFI,20)+'</span><span style="display:grid"><b style="font-weight:400;font-size:14.5px">'+esc(x[0].t)+'</b><small style="font-size:12px;'+muted+'">'+(vid?"فيديو":"ملف PDF")+"</small></span>"+(ok?'<span style="color:#2E9E6B">'+SV(OKI,18)+"</span>":"<span></span>")+"</li>"}).join("")+
          (qn?'<li style="display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:12px;padding:8px 4px"><span style="display:grid;place-items:center;width:40px;height:40px;border-radius:11px;color:#0A8BA0;background:color-mix(in srgb,#0A8BA0 12%,transparent)">'+SV(QI,20)+'</span><span style="display:grid"><b style="font-weight:400;font-size:14.5px">أسئلة «'+esc(c)+'»</b><small style="font-size:12px;'+muted+'">'+n3(qn,"سؤال واحد","سؤالان","أسئلة","سؤالًا")+"</small></span><span></span></li>":"")+"</ul></div>"}).join("")+"</section>";
    return '<section class="sb-card" style="position:relative;padding:0;overflow:hidden;margin-bottom:18px;height:clamp(170px,20vw,230px);background:#0d2a30"><img src="'+cover(t)+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block"><span style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,26,30,.9),rgba(6,26,30,.5) 45%,rgba(6,26,30,.05) 80%)"></span>'+
      '<div style="position:absolute;inset-inline:26px;bottom:20px;display:grid;gap:6px;color:#fff"><h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(21px,2.4vw,29px);line-height:1.4">'+esc(t.n)+'</h2><p style="margin:0;font-size:14px;opacity:.85;max-width:720px">'+esc(t.x)+"</p></div></section>"+
      '<div style="display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:18px;align-items:start" class="max-[900px]:!grid-cols-1"><div class="max-[900px]:order-2">'+body+'</div><div class="max-[900px]:order-1">'+side+"</div></div>"}
  /* 4 — the session: one step at a time, the clock running */
  function sessionStep(t){var m=t.me,st=steps(t),N=st.length+1,i=Math.min(m.cur,N-1),s=st[i];if(!m.t0)m.t0=Date.now();
    var rail='<ol style="list-style:none;margin:0;padding:0;display:grid;gap:2px">'+st.map(function(x,j){var ok=stepDone(t,x),on=j===i,lbl=x.k==="mat"?t.mats[x.i].t:"أسئلة «"+t.cats[x.g]+"»";
        return '<li><button type="button" data-cur="'+j+'" style="display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:10px;width:100%;padding:9px 8px;border:0;border-radius:10px;background:'+(on?"color-mix(in srgb,var(--sb-link) 12%,transparent)":"none")+';color:inherit;font:inherit;text-align:start;cursor:pointer">'+
          (ok?'<span style="display:grid;place-items:center;width:22px;height:22px;border-radius:50%;color:#fff;background:#2E9E6B">'+SV(OKI,12)+"</span>":'<span style="display:grid;place-items:center;width:22px;height:22px;border-radius:50%;font-size:11px;border:1.5px solid '+(on?"var(--sb-link)":"var(--sb-line2)")+'">'+(j+1)+"</span>")+
          '<span style="font-size:13.5px;line-height:1.5;'+(on?"font-weight:500":"")+'">'+esc(lbl)+"</span></button></li>"}).join("")+
        '<li><button type="button" data-cur="'+(N-1)+'" style="display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:10px;width:100%;padding:9px 8px;border:0;border-radius:10px;background:'+(i===N-1?"color-mix(in srgb,var(--sb-link) 12%,transparent)":"none")+';color:inherit;font:inherit;text-align:start;cursor:pointer"><span style="display:grid;place-items:center;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--sb-line2)">'+SV('<path d="M4 12 20 4l-6 16-3-7Z"/><path d="m11 13 9-9"/>',12)+'</span><span style="font-size:13.5px">إنهاء وإرسال</span></button></li></ol>';
    var main,next='<button type="button" class="sb-btn" data-next>'+(i<N-2?"التالي":"إلى الإنهاء")+"</button>";
    if(i===N-1){var left=t.qs.length-Object.keys(m.ans).length,unseen=t.mats.length-m.seen.length;
      main='<div style="display:grid;justify-items:center;gap:12px;padding:30px 10px;text-align:center"><span style="color:var(--sb-link)">'+SV('<path d="M4 12 20 4l-6 16-3-7Z"/><path d="m11 13 9-9"/>',40)+'</span><h3 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:22px">جاهز للإنهاء؟</h3>'+
        '<p style="margin:0;font-size:14px;'+muted+'">أجبت عن '+Object.keys(m.ans).length+" من "+t.qs.length+" أسئلة"+(unseen?" · لم تفتح "+n3(unseen,"مادة واحدة","مادتين","مواد","مادة"):"")+"</p>"+
        (left?'<p class="sb-err" style="margin:0">أجب عن كل الأسئلة قبل الإرسال (باقٍ '+n3(left,"سؤال واحد","سؤالان","أسئلة","سؤالًا")+").</p>":"")+
        '<button type="button" class="sb-btn sb-btn-l" data-finish'+(left?' aria-disabled="true"':"")+">إنهاء التدريب وإرسال الإجابات</button></div>"}
    else if(s.k==="mat"){var x=t.mats[s.i],vid=/فيديو/.test(x.k);if(m.seen.indexOf(s.i)<0)m.seen.push(s.i);
      main='<small style="font-size:12.5px;color:'+(vid?"#7B61C9":"#C4503E")+'">'+(vid?"فيديو":"ملف PDF")+" · "+esc(t.cats[s.g])+'</small><h3 style="margin:2px 0 14px;font-size:19px;font-weight:500">'+esc(x.t)+"</h3>"+
        (vid?'<video controls playsinline src="'+VID+'" poster="'+IMG+x.cv+'" style="display:block;width:100%;aspect-ratio:16/9;border-radius:16px;background:#000"></video>':'<iframe src="'+PDF+'#view=FitH" title="'+esc(x.t)+'" style="display:block;width:100%;height:min(62vh,560px);border:1px solid var(--sb-line);border-radius:14px;background:#fff"></iframe>')+
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px">'+(i?'<button type="button" class="sb-btn sb-ghost" data-prev>السابق</button>':"<span></span>")+next+"</div>"}
    else{var qs=t.qs.map(function(q,j){return [q,j]}).filter(function(x){return x[0].g===s.g});
      main='<small style="font-size:12.5px;color:#0A8BA0">أسئلة · '+esc(t.cats[s.g])+'</small><h3 style="margin:2px 0 16px;font-size:19px;font-weight:500">أجب عن '+n3(qs.length,"السؤال","السؤالين","الأسئلة","الأسئلة")+"</h3>"+qs.map(function(x,n){var q=x[0],j=x[1];
          return '<fieldset class="sb-field" style="margin:0 0 18px"><legend style="margin-bottom:10px;font-size:15px;color:rgb(var(--sb-ink))">'+(n+1)+". "+esc(q.q)+'</legend><div style="display:grid;gap:8px">'+q.opts.map(function(o,k){return '<label class="sb-opt"><input type="radio" name="q'+j+'" value="'+k+'"'+(m.ans[j]===k?" checked":"")+"><i></i>"+esc(o)+"</label>"}).join("")+"</div></fieldset>"}).join("")+
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">'+(i?'<button type="button" class="sb-btn sb-ghost" data-prev>السابق</button>':"<span></span>")+next+"</div>"}
    var pct=Math.round(i/(N-1)*100);
    return '<section class="sb-card" style="padding:0;overflow:hidden"><header style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding:16px 20px;border-bottom:1px solid var(--sb-line)">'+
        '<div style="flex:1;min-width:200px"><small style="font-size:12px;'+muted+'">جلسة التدريب</small><b style="display:block;font-weight:500;font-size:16px">'+esc(t.n)+"</b></div>"+
        '<span style="font-size:13px;'+muted+'">الخطوة '+(i+1)+" من "+N+"</span>"+
        '<span style="display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:99px;font-family:Alexandria,sans-serif;font-size:16px;font-variant-numeric:tabular-nums;color:var(--sb-link);background:color-mix(in srgb,var(--sb-link) 12%,transparent)" aria-label="الوقت المنقضي">'+SV('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',17)+'<span data-clock>'+clock(elapsed(m))+"</span></span>"+
        '<button type="button" class="sb-btn sb-btn-s sb-ghost" data-view="">خروج مؤقت</button></header>'+
      '<div class="sb-bar" style="border-radius:0;height:4px"><i style="width:'+pct+'%;border-radius:0"></i></div>'+
      '<div style="display:grid;grid-template-columns:280px minmax(0,1fr);align-items:start" class="max-[900px]:!grid-cols-1"><nav aria-label="خطوات الجلسة" class="max-[900px]:hidden" style="padding:12px;border-inline-end:1px solid var(--sb-line);min-height:100%">'+rail+'</nav><div style="padding:22px 24px">'+main+"</div></div></section>"}
  /* 5 — how you did */
  function resultStep(t){var m=t.me,sc=m.sent[0],of=m.sent[1],p=of?Math.round(sc/of*100):100,sec=m.time||0;
    function kpi(v,l){return '<div style="padding:14px 16px;border-radius:14px;background:color-mix(in srgb,rgb(var(--sb-ink)) 5%,transparent)"><b style="display:block;font-family:Alexandria,sans-serif;font-weight:400;font-size:22px">'+v+'</b><small style="font-size:12.5px;'+muted+'">'+l+"</small></div>"}
    var head='<section class="sb-card" style="display:flex;flex-wrap:wrap;align-items:center;gap:22px 30px;padding:26px 28px;margin-bottom:18px">'+ringBox(p,130,"الدرجة")+
      '<div style="flex:1;min-width:240px;display:grid;gap:12px"><div><small style="font-size:13px;'+muted+'">أداؤك في</small><h2 style="margin:0;font-family:Alexandria,sans-serif;font-weight:400;font-size:clamp(21px,2.3vw,27px)">'+esc(t.n)+"</h2></div>"+
        '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px" class="max-[700px]:!grid-cols-2">'+kpi(sc+" من "+of,"إجابات صحيحة")+kpi(clock(sec*1000),"وقت التدريب")+kpi(m.seen.length+" من "+t.mats.length,"مواد اطّلعت عليها")+kpi(m.tries||1,"رقم المحاولة")+"</div></div></section>";
    var bySec='<section class="sb-card" style="padding:20px 22px;margin-bottom:18px;display:grid;gap:14px"><b style="font-weight:500;font-size:16px">حسب القسم</b>'+t.cats.map(function(c,g){var Q=t.qs.map(function(q,j){return [q,j]}).filter(function(x){return x[0].g===g}),ok=Q.filter(function(x){return m.ans[x[1]]===x[0].ok}).length,pp=Q.length?Math.round(ok/Q.length*100):null;
        return '<div style="display:grid;grid-template-columns:minmax(120px,200px) minmax(0,1fr) 70px;align-items:center;gap:14px;font-size:14px"><span>'+esc(c)+'</span><span class="sb-bar"><i style="width:'+(pp==null?100:pp)+"%;background:"+(pp==null?"var(--sb-line2)":pp>=60?"#2E9E6B":"var(--sb-bad)")+'"></i></span><small style="'+muted+'">'+(pp==null?"بلا أسئلة":ok+" من "+Q.length)+"</small></div>"}).join("")+"</section>";
    var review='<section class="sb-card" style="padding:20px 22px;display:grid;gap:14px"><b style="font-weight:500;font-size:16px">مراجعة إجاباتك</b>'+t.qs.map(function(q,j){var a=m.ans[j],ok=a===q.ok;
        return '<div style="display:grid;grid-template-columns:30px minmax(0,1fr);gap:12px;padding:14px;border-radius:14px;border:1px solid '+(ok?"color-mix(in srgb,#2E9E6B 35%,transparent)":"color-mix(in srgb,var(--sb-bad) 35%,transparent)")+'"><span style="display:grid;place-items:center;width:28px;height:28px;border-radius:50%;color:#fff;background:'+(ok?"#2E9E6B":"var(--sb-bad)")+'">'+SV(ok?OKI:'<path d="M6 6l12 12M18 6 6 18"/>',14)+"</span>"+
          '<div style="display:grid;gap:6px"><b style="font-weight:500;font-size:14.5px">'+(j+1)+". "+esc(q.q)+'</b><span style="font-size:13.5px">إجابتك: <b style="font-weight:500;color:'+(ok?"#2E9E6B":"var(--sb-bad)")+'">'+(a==null?"—":esc(q.opts[a]))+"</b></span>"+(ok?"":'<span style="font-size:13.5px">الإجابة الصحيحة: <b style="font-weight:500;color:#2E9E6B">'+esc(q.opts[q.ok])+"</b></span>")+"</div></div>"}).join("")+"</section>";
    return head+bySec+(t.qs.length?review:"")+'<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px"><button type="button" class="sb-btn" data-go-k="'+esc(t.tab)+'">العودة إلى '+esc(t.tab)+'</button><button type="button" class="sb-btn sb-ghost" data-step="1">كل الأنواع</button></div>'}
  var TICK=null;
  function render(sc){if(!sec)return;var H=here2(),t=H.t&&LIVE.filter(function(x){return x.n===H.t})[0];clearInterval(TICK);
    if(!LIVE.length){sec.innerHTML='<div class="sb-empty"><b>لا توجد تدريبات منشورة لك الآن</b><p>التدريبات التي تنشرها الإدارة لك تظهر هنا مع موعدها.</p></div>';return}
    if(t&&!H.k)H.k=t.tab;if(H.v!=="s")pause();if(t&&H.v==="r"&&!t.me.sent)H.v=null;if(t&&H.v==="s"&&t.me.sent)H.v="r";
    if(t)opened(t);
    sec.innerHTML=stepper(H,t)+(t?(H.v==="s"?sessionStep(t):H.v==="r"?resultStep(t):overviewStep(t)):H.k?trainingsStep(H.k):kindsStep());
    if(t&&H.v==="s")TICK=setInterval(function(){var c=sec.querySelector("[data-clock]");if(c)c.textContent=clock(elapsed(t.me))},1000);
    if(sc)window.scrollTo({top:sec.getBoundingClientRect().top+scrollY-96})}
  window.addEventListener("hashchange",function(){render(1)});
  if(sec){sec.addEventListener("change",function(e){var r=e.target,H=here2(),t=H.t&&LIVE.filter(function(x){return x.n===H.t})[0];if(t&&r.name&&r.name.charAt(0)==="q")t.me.ans[+r.name.slice(1)]=+r.value});
    sec.addEventListener("click",function(e){var H=here2(),t=H.t&&LIVE.filter(function(x){return x.n===H.t})[0],b,k=H.k||(t&&t.tab);
    if((b=e.target.closest("[data-step]"))){var n=+b.dataset.step;return n===1?go2():n===2?go2(k):n===3?go2(k,H.t):n===4?go2(k,H.t,"s"):go2(k,H.t,"r")}
    if((b=e.target.closest("[data-go-k]")))return go2(b.dataset.goK||null);
    if((b=e.target.closest("[data-go-t]"))){var tt=LIVE.filter(function(x){return x.n===b.dataset.goT})[0];return go2(tt?tt.tab:k,b.dataset.goT)}
    if(!t)return;var m=t.me;
    if((b=e.target.closest("[data-view]")))return go2(k,t.n,b.dataset.view||null);
    if((b=e.target.closest("[data-cur]"))){m.cur=+b.dataset.cur;return render()}
    if(e.target.closest("[data-prev]")){m.cur=Math.max(0,m.cur-1);return render(1)}
    if(e.target.closest("[data-next]")){var s=steps(t)[m.cur];if(s&&s.k==="quiz"&&!stepDone(t,s)){var er=sec.querySelector(".sb-err[data-q]")||document.createElement("p");er.className="sb-err";er.setAttribute("data-q","");er.textContent="أجب عن أسئلة هذا القسم أولًا.";e.target.closest("[data-next]").parentNode.before(er);return}
      m.cur++;return render(1)}
    if(e.target.closest("[data-finish]")){if(t.qs.length-Object.keys(m.ans).length>0)return;pause();
      m.sent=[t.qs.filter(function(q,i){return m.ans[i]===q.ok}).length,t.qs.length];m.tries=(m.tries||0)+1;m.time=Math.round(m.acc/1000);m.at=new Date().toISOString();
      try{var all=resAll();all[t.n]={sc:m.sent[0],of:m.sent[1],tries:m.tries,at:m.at,sec:m.time,ans:m.ans};localStorage.setItem("sb-demo-train-res",JSON.stringify(all))}catch(_){}
      return go2(k,t.n,"r")}})}
  /* the page's subtitle; and from the bell: training.html#trn=<name> opens that training */
  var hp=document.querySelector("#R18999515373606954915 h1+p");if(hp)hp.textContent="اختر النوع، ثم التدريب؛ ابدأ الجلسة ويُحسب وقتك، وفي النهاية ترى أداءك.";
  function start(){var h=/[#&]trn=([^&]+)/.exec(location.hash);if(h){var n=decodeURIComponent(h[1]),t=LIVE.filter(function(x){return x.n===n})[0];if(t){location.replace("#k="+encodeURIComponent(t.tab)+"&t="+encodeURIComponent(t.n));return render()}}render()}
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start();
})();
