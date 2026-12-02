/* «مركز التدريب» on Live's own page, fed by the dashboard's training screen (Mohamed 2026-12-02: «التدريب المفروض يتناغم شكلها مع
   الداتا اللى هتيجى من شاشة التدريب بتاعت الداشبورد»). The dashboard defines each training (dashboard v2 ui.js TRAIN): its tab
   (the same four tabs as Live), name, description, deadline, sections (cats), materials per section (PDF, uploaded video, YouTube)
   and multiple-choice questions per section. Here every published one appears in its tab as Live's own program card, and opens
   in Live's side drawer (window.sbDrawer): the materials and the questions of each section, then «أرسل إجاباتك».
   Drafts never show. A tab with nothing keeps Live's own empty text. Mockup: answers live in this page only.
   APEX: TRAININGS (status PUBLISHED, audience includes the employee) + TRAINING_MATERIALS + TRAINING_QUESTIONS + the employee's
   TRAINING_RESULTS. Test: ?trn=0 (none published). */
(function(){
  var KEY={"تدريب OPPEIN":"oppein","تدريبات السندباد":"sindbad","تدريبات خارجية":"external","كتب ومراجع":"references"};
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
  var LIVE=TRAIN.filter(function(t){return t.st==="منشور"});
  LIVE.forEach(function(t,i){t.id="t"+i;t.me={seen:[],ans:{},sent:null}});
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function dmy(d){var p=d.split("-");return +p[2]+" "+MON[p[1]-1]+" "+p[0]}
  function days(d){return Math.round((Date.parse(d)-Date.parse(TODAY))/864e5)}
  function n3(n,one,two,few,many){return n===1?one:n===2?two:n<=10?n+" "+few:n+" "+many}
  function I(d){return '<svg class="w-[15px] h-[15px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={cap:I('<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>'),play:I('<path d="M8 5v14l11-7Z"/>'),doc:I('<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/>'),
    arrow:'<svg class="w-[15px] h-[15px] rtl:-scale-x-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ok:I('<path d="m5 12 4 4 10-10"/>'),cal:I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')};
  /* what the employee sees on the card: where he is with it, in words */
  function state(t){var m=t.me;if(m.sent)return ["أرسلت إجاباتك: "+m.sent[0]+" من "+m.sent[1],"عرض نتيجتك"];
    var late=t.due&&days(t.due)<0;if(m.seen.length||Object.keys(m.ans).length)return [late?"انتهى الموعد":"بدأت التدريب","أكمل التدريب"];
    return [t.due?(late?"انتهى الموعد في "+dmy(t.due):"آخر موعد "+dmy(t.due)):"بلا موعد محدد","ابدأ التدريب"]}
  function card(t,lead){var s=state(t);
    return '<article class="group/it cursor-pointer flex flex-col rounded-[20px] overflow-hidden bg-[color:rgb(var(--sb-surface))] border border-[color:var(--sb-line)] transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_22px_40px_-28px_rgba(8,52,59,.45)] data-[lead=true]:col-span-3 data-[lead=true]:flex-row max-[1100px]:data-[lead=true]:col-span-2 max-[640px]:data-[lead=true]:col-span-1 max-[640px]:data-[lead=true]:flex-col" data-lead="'+lead+'" data-trn="'+t.id+'" tabindex="0" role="button" aria-label="'+esc(t.n)+'">'+
      '<div class="aspect-[16/10] overflow-hidden bg-[color:rgb(var(--sb-surface2))] group-data-[lead=true]/it:basis-[46%] group-data-[lead=true]/it:shrink-0 group-data-[lead=true]/it:aspect-auto group-data-[lead=true]/it:min-h-[240px] max-[640px]:group-data-[lead=true]/it:min-h-0 max-[640px]:group-data-[lead=true]/it:aspect-[16/10]"><img class="w-full h-full object-cover transition-transform duration-500 group-hover/it:scale-[1.04]" src="'+IMG+(t.mats[0]?t.mats[0].cv:"team.webp")+'" alt=""></div>'+
      '<div class="flex flex-col gap-2 pt-4 px-[18px] pb-[18px] flex-1 group-data-[lead=true]/it:py-[26px] group-data-[lead=true]/it:px-7 group-data-[lead=true]/it:justify-center">'+
      '<span class="inline-flex items-center gap-1.5 text-xs text-[color:rgb(var(--sb-muted))]">'+IC.cap+n3(t.cats.length,"قسم واحد","قسمان","أقسام","قسمًا")+" · "+n3(t.mats.length,"مادة واحدة","مادتان","مواد","مادة")+(t.qs.length?" · "+n3(t.qs.length,"سؤال واحد","سؤالان","أسئلة","سؤالًا"):"")+"</span>"+
      '<h3 class="text-base font-medium leading-normal group-data-[lead=true]/it:font-[family-name:Alexandria,IBM_Plex_Sans_Arabic,system-ui,sans-serif] group-data-[lead=true]/it:font-normal group-data-[lead=true]/it:text-2xl max-[640px]:group-data-[lead=true]/it:text-[19px]">'+esc(t.n)+"</h3>"+
      '<p class="text-[13.5px] leading-[1.7] text-[color:rgb(var(--sb-muted))]">'+esc(t.x)+"</p>"+
      '<span class="inline-flex items-center gap-1.5 text-[12.5px] text-[color:rgb(var(--sb-muted))]">'+(t.me.sent?IC.ok:IC.cal)+esc(s[0])+"</span>"+
      '<span class="mt-auto pt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[color:rgb(var(--sb-soft-ink))]">'+s[1]+IC.arrow+"</span></div></article>"}
  /* one section per tab that has trainings, placed right under Live's tab picker (Live's own script shows it with its tab) */
  function sections(){var pick=document.querySelector('[data-sb="tr-picker"]');if(!pick)return;
    var old=document.querySelectorAll("[data-trn-sec]");[].forEach.call(old,function(x){x.remove()});
    var cur=(pick.querySelector('[aria-selected=true]')||{}).dataset;cur=cur&&cur.tab||"oppein";
    Object.keys(KEY).forEach(function(tab){var k=KEY[tab],ts=LIVE.filter(function(t){return t.tab===tab});if(!ts.length)return;
      var s=document.createElement("section");s.className="sb w-full max-w-[1280px] mx-auto px-6 max-[600px]:px-4 mb-10";s.dataset.trTabs=k;s.dataset.trnSec="";s.hidden=k!==cur;
      s.innerHTML='<div class="flex items-baseline justify-between gap-3 mb-4"><h2 class="font-normal text-[22px]">تدريباتك</h2><span class="text-[13px] text-[color:rgb(var(--sb-muted))]">'+n3(ts.length,"تدريب واحد","تدريبان","تدريبات","تدريبًا")+"</span></div>"+
        '<div class="grid grid-cols-3 gap-4 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">'+ts.map(function(t){return card(t,ts.length===1)}).join("")+"</div>";
      pick.parentNode.insertBefore(s,pick.nextSibling)});
    /* the tab's number counts its trainings too, and an empty tab's «nothing here» text goes when it has one */
    [].forEach.call(pick.querySelectorAll("[data-tab]"),function(b){var n=LIVE.filter(function(t){return KEY[t.tab]===b.dataset.tab}).length,em=b.querySelector("em");
      if(!em||!n)return;if(em.dataset.live==null)em.dataset.live=em.textContent.trim();var base=parseInt(em.dataset.live,10)||0;em.textContent=String(base+n)})}
  /* the training in Live's drawer: each section's materials, then its questions; the answers are sent once, at the end */
  function open(t){var m=t.me,done=!!m.sent;
    var html='<p class="text-[14px] leading-[1.8] text-[color:rgb(var(--sb-muted))] mb-5">'+esc(t.x)+(t.due?' <b class="font-medium text-[color:rgb(var(--sb-ink))]">'+(days(t.due)<0?"انتهى الموعد في ":"آخر موعد ")+dmy(t.due)+"</b>":"")+"</p>"+
      (done?'<p class="sb-note" style="margin:0 0 18px">'+IC.ok+"<span>أرسلت إجاباتك: "+m.sent[0]+" من "+m.sent[1]+" صحيحة.</span></p>":"")+
      t.cats.map(function(c,g){var ms=t.mats.filter(function(x){return x.g===g}),qs=t.qs.map(function(q,i){return [q,i]}).filter(function(x){return x[0].g===g});
        return '<section class="mb-7"><h3 class="font-[family-name:Alexandria,IBM_Plex_Sans_Arabic,system-ui,sans-serif] font-normal text-[18px] mb-3">'+(g+1)+". "+esc(c)+"</h3>"+
          (ms.length?'<ul class="sb-list" style="margin-bottom:14px">'+ms.map(function(x){var i=t.mats.indexOf(x),vid=/فيديو/.test(x.k),seen=m.seen.indexOf(i)>=0;
            return '<li><button type="button" class="sb-row" data-mat="'+i+'"><span class="sb-ki">'+(vid?IC.play:IC.doc)+'</span><span class="sb-row-main"><span class="sb-row-t">'+esc(x.t)+(seen?' <span class="sb-badge sb-badge-ok">'+(vid?"شوهد":"قُرئ")+"</span>":"")+"</span><small>"+esc(x.k)+'</small></span><span class="sb-row-end">'+(vid?"تشغيل":"فتح")+"</span></button></li>"}).join("")+"</ul>":"")+
          qs.map(function(x){var q=x[0],i=x[1];return '<fieldset class="sb-field" style="margin-bottom:14px"><legend style="margin-bottom:8px;font-size:14.5px;color:rgb(var(--sb-ink))">'+esc(q.q)+'</legend><div class="sb-opts">'+
            q.opts.map(function(o,j){return '<label class="sb-opt"><input type="radio" name="q'+i+'" value="'+j+'"'+(m.ans[i]===j?" checked":"")+(done?" disabled":"")+"><i></i>"+esc(o)+"</label>"}).join("")+"</div></fieldset>"}).join("")+"</section>"}).join("")+
      '<div data-vid></div><p class="sb-err" data-err role="alert"></p>';
    var foot=t.qs.length&&!done?'<button type="button" class="sb-btn sb-btn-l sb-btn-wide" data-send>أرسل إجاباتك</button>':"";
    window.sbDrawer.open({title:t.n,html:html,foot:foot,wide:true});
    var b=window.sbDrawer.body,f=window.sbDrawer.foot;
    b.onchange=function(e){var r=e.target;if(r.name&&r.name.charAt(0)==="q"){m.ans[+r.name.slice(1)]=+r.value;b.querySelector("[data-err]").textContent=""}};
    b.onclick=function(e){var x=e.target.closest("[data-mat]");if(!x)return;var i=+x.dataset.mat,mat=t.mats[i];if(m.seen.indexOf(i)<0)m.seen.push(i);
      if(/فيديو/.test(mat.k)){var v=b.querySelector("[data-vid]");v.innerHTML='<video controls autoplay playsinline src="'+VID+'" poster="'+IMG+mat.cv+'" style="display:block;width:100%;aspect-ratio:16/9;border-radius:16px;background:#000;margin-bottom:18px"></video>';
        x.closest("section").before(v);v.querySelector("video").focus()}else window.open(PDF,"_blank","noopener");
      var bd=x.querySelector(".sb-row-t");if(bd&&!bd.querySelector(".sb-badge"))bd.insertAdjacentHTML("beforeend",' <span class="sb-badge sb-badge-ok">'+(/فيديو/.test(mat.k)?"شوهد":"قُرئ")+"</span>");sections()};
    f.onclick=function(e){if(!e.target.closest("[data-send]"))return;var left=t.qs.length-Object.keys(m.ans).length;
      if(left>0){b.querySelector("[data-err]").textContent="أجب عن كل الأسئلة قبل الإرسال (باقٍ "+n3(left,"سؤال واحد","سؤالان","أسئلة","سؤالًا")+").";return}
      var ok=t.qs.filter(function(q,i){return m.ans[i]===q.ok}).length;m.sent=[ok,t.qs.length];sections();open(t)}}
  document.addEventListener("click",function(e){var c=e.target.closest("[data-trn]");if(!c)return;var t=LIVE.filter(function(x){return x.id===c.dataset.trn})[0];if(t)open(t)});
  document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.matches&&e.target.matches("[data-trn]"))e.target.click()});
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",sections):sections();
})();
