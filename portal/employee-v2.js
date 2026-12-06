/* «ملف الموظف» (v2/employee.html) — what a colleague sees when he opens someone's profile (Mohamed 2026-12-02:
   «اعملى صفحه مشابه بس للاستعراض لو حد فتح بروفايل الموظف … صفحه جديده منفصله»). Read only: the look of «حسابي»
   (profile-v2.css) without anything private: no documents, phone, civil number, bank, performance or activity.
   Shown: photo, name, job, department, branch, direct manager, email, the professional links, and the department's team.
   Data: the colleagues list (colleagues-v2.js → window.SB_PEOPLE), one person by ?n=<name>; ?me=1 is the signed-in employee
   («كيف يراك زملاؤك» on «حسابي»). Names are samples. APEX: EMPLOYEES + DEPARTMENTS (leader) + the employee's links. */
(function(){
  var sec=document.querySelector('[data-sb="employee"]');if(!sec)return;
  var P=window.SB_PEOPLE||[],ME="يوسف ناصر";
  /* sample links (the real ones come from each employee's «روابطي المهنية») */
  var LINKS={"يوسف ناصر":{linkedin:"linkedin.com/in/demo-user"},"ريم البلوشي":{portfolio:"behance.net/reem-design"},
    "خالد سعيد":{linkedin:"linkedin.com/in/mostafa-alaa"},"شيماء الهنائية":{linkedin:"linkedin.com/in/shaima-kitchens",portfolio:"shaima-designs.com"}};
  var PHOTO={"يوسف ناصر":"static/profile_0.jpg"};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={mail:I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),bag:I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>'),
    dep:I('<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2"/>'),pin:I('<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Z"/><circle cx="12" cy="10" r="2"/>'),
    user:I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),team:I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
    edit:I('<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m14 6 4 4"/>'),eye:I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>')};
  var LI={linkedin:["LinkedIn",I('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')],
    portfolio:["معرض الأعمال",I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/>')]};
  /* more than the card (Mohamed 2026-12-02: «مفيش فيها تفاصيل ليه»): what is public about a colleague — since when he is at
     Sindbad, his badges (recognition is public: the portal announces them) and the trainings he completed (no scores).
     Samples, steady per name; «me» mirrors «حسابي». APEX: EMPLOYEES.HIRE_DATE, the badges table, TRAINING_RESULTS (completed). */
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  var TR=[["أساسيات منتجات OPPEIN",0],["المبيعات الاستشارية في المعرض",1],["التعامل مع اعتراضات العملاء",1],["السلامة في التركيب والقياس",0],["البوابة الداخلية للموظفين",0],["خدمة العملاء بعد البيع",0]];
  function seed(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%9973;return h}
  function years(y,m){var t=(2026-y)*12+(11-m);var n=Math.floor(t/12);return n<1?"أقل من سنة":n===1?"سنة واحدة":n===2?"سنتان":n<=10?n+" سنوات":n+" سنة"}
  function details(x){if(x[0]===ME)return {joined:[2024,2],badges:[["eom","موظف الشهر","نوفمبر 2026"],["att","ملتزم بالحضور","نوفمبر 2026"],["yrs","سنتان في السندباد","مارس 2026"],["att","ملتزم بالحضور","أكتوبر 2026"],["eom","موظف الشهر","يونيو 2026"]],
      trainings:[["أساسيات منتجات OPPEIN","أكتوبر 2026"],["البوابة الداخلية للموظفين","سبتمبر 2026"]]};
    var h=seed(x[0]),y=2019+h%6,m=h%12,sales=/مبيعات/.test(x[2]),b=[],n=2026-y;
    if(h%3===0)b.push(["eom","موظف الشهر",MON[(h>>2)%11]+" 2026"]);
    if(sales&&h%4<3)b.push([["s1","s2","s3"][h%3],["الأول","الثاني","الثالث"][h%3]+" في المبيعات",MON[(h>>3)%11]+" 2026"]);
    for(var i=0;i<1+h%3;i++)b.push(["att","ملتزم بالحضور",MON[10-i]+" 2026"]);
    if(n>=1)b.push(["yrs",(n===1?"سنة":n===2?"سنتان":n+" سنوات")+" في السندباد",MON[m]+" 2026"]);
    var t=TR.filter(function(r,i){return (!r[1]||sales)&&(h>>i)%2===0}).map(function(r,i){return [r[0],MON[(10-i*2+12)%12]+" 2026"]});
    return {joined:[y,m],badges:b,trainings:t}}
  var HXO=hx(41),HXI=hx(33),SID=0,RANK={s1:"1",s2:"2",s3:"3"};
  function hx(R){var p=[];for(var i=0;i<6;i++){var a=Math.PI/3*i-Math.PI/2;p.push((50+R*Math.cos(a)).toFixed(2)+","+(50+R*Math.sin(a)).toFixed(2))}return p.join(" ")}
  var BI={eom:I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'),att:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    yrs:I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),star:I('<circle cx="12" cy="9" r="5"/><path d="m9 13.5-2 7 5-2.5 5 2.5-2-7"/>')};
  function seal(k){var id="v2eg"+(++SID);return '<svg class="v2p-seal" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient>'+
    '<clipPath id="'+id+'c"><polygon points="'+HXI+'"/></clipPath></defs><polygon points="'+HXO+'" class="v2p-hxrim" stroke-width="10" stroke-linejoin="round"/>'+
    '<polygon points="'+HXI+'" fill="url(#'+id+')" stroke="url(#'+id+')" stroke-width="6" stroke-linejoin="round"/><rect x="0" y="0" width="100" height="47" fill="#fff" opacity=".16" clip-path="url(#'+id+'c)"/></svg>'}
  function emb(k){return '<span class="v2p-emb v2p-c-'+k+'">'+seal(k)+(RANK[k]?'<i class="v2p-embn">'+RANK[k]+"</i>":BI[k]||BI.star)+"</span>"}
  var q=new URLSearchParams(location.search),me=q.get("me")==="1",name=me?ME:(q.get("n")||"");
  var p=P.filter(function(x){return x[0]===name})[0];
  var D=p?details(p):null;
  function face(n,big){var ph=PHOTO[n];return ph?'<img class="v2p-ph" src="'+ph+'" alt="">':'<span class="v2p-ph v2p-ini" aria-hidden="true">'+esc(n.charAt(0))+"</span>"}
  function link(n){return "employee.html?"+(n===ME?"me=1":"n="+encodeURIComponent(n))}
  /* the direct manager: the department's leader (none when the person leads it) */
  function lead(x){if(x[5])return null;return P.filter(function(y){return y[2]===x[2]&&y[5]})[0]||null}
  function hero(){var h=document.querySelector("#R18999515373606954915 h1"),t=document.querySelector("#R18999515373606954915 h1+p"),b=document.querySelector("#R18999515373606954915 .opacity-75");
    if(h)h.textContent=p?p[0]:"ملف الموظف";if(t)t.textContent=p?p[1]+" · "+p[2]:"";
    if(b)b.innerHTML='<a href="home-fixed.html">الرئيسية</a><span>/</span><a href="colleagues.html">الزملاء</a><span>/</span><span>'+esc(p?p[0]:"ملف الموظف")+"</span>";
    document.title=(p?p[0]:"ملف الموظف")+" · السندباد"}
  function intro(x){var m=lead(x),L=LINKS[x[0]]||{};
    function r(ic,l,v){return '<li><span class="v2p-ii">'+ic+"</span><span><i>"+l+"</i> "+v+"</span></li>"}
    var ks=Object.keys(LI).filter(function(k){return L[k]});
    return '<section class="v2p-card v2p-intro"><h3>نبذة</h3><ul>'+r(IC.bag,"المسمى الوظيفي","<b>"+esc(x[1])+"</b>")+r(IC.dep,"القسم","<b>"+esc(x[2])+"</b>")+r(IC.pin,"الفرع","<b>"+esc(x[3])+"</b>")+
      r(I('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),"تاريخ التعيين","<b>"+MON[D.joined[1]]+" "+D.joined[0]+"</b>")+(m?r(IC.user,"المدير المباشر",'<a class="v2e-a text-inherit no-underline hover:underline hover:[text-underline-offset:3px]" href="'+link(m[0])+'"><b>'+esc(m[0])+"</b></a>"):"")+
      '<li><span class="v2p-ii">'+IC.mail+'</span><span><a href="mailto:'+esc(x[4])+'" dir="ltr">'+esc(x[4])+"</a></span></li></ul>"+
      (ks.length?'<div class="v2p-pl">'+ks.map(function(k){return '<a class="v2p-plk" href="https://'+esc(L[k])+'" target="_blank" rel="noopener" title="'+esc(L[k])+'">'+LI[k][1]+"<span>"+LI[k][0]+"</span></a>"}).join("")+"</div>":"")+"</section>"}
  function team(x){var t=P.filter(function(y){return y[2]===x[2]&&y[0]!==x[0]}).sort(function(a,b){return (b[5]?1:0)-(a[5]?1:0)||a[0].localeCompare(b[0],"ar")});
    return '<section class="v2p-card v2e-team px-6 py-[22px]"><header><span class="v2p-ic">'+IC.team+"</span><div><h3>فريق "+esc(x[2])+"</h3><p>"+(t.length?"زملاؤه في القسم نفسه.":"")+"</p></div></header>"+
      (t.length?'<ul class="v2e-list grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2.5 m-0 p-0 list-none [&_a:hover_b]:underline [&_a:hover_b]:[text-underline-offset:3px]">'+t.map(function(y){return '<li><span class="v2e-av grid place-items-center flex-none w-10 h-10 rounded-full overflow-hidden text-[16px] text-[#0A7F92] bg-[rgba(10,139,160,.12)] [html:not([data-theme=light])_&]:text-aqua" aria-hidden="true">'+(PHOTO[y[0]]?'<img src="'+PHOTO[y[0]]+'" alt="">':esc(y[0].charAt(0)))+'</span><div><a href="'+link(y[0])+'"><b>'+esc(y[0])+"</b></a><small>"+esc(y[1])+"</small></div>"+
        (y[5]?'<i class="v2e-tag [justify-self:start] inline-flex px-2.5 py-[3px] rounded-full not-italic text-[12px] text-[#0A7F92] bg-[rgba(10,139,160,.12)] [html:not([data-theme=light])_&]:text-aqua [html:not([data-theme=light])_&]:bg-[rgba(112,205,221,.12)]">المدير المباشر</i>':"")+"</li>"}).join("")+"</ul>":'<p class="v2e-nil m-0 text-[14px] text-[rgb(var(--sb-muted))]">لا يوجد زملاء آخرون في هذا القسم.</p>')+"</section>"}
  function render(){hero();
    if(!p){sec.innerHTML='<div class="v2e-empty grid [justify-items:center] gap-2 px-4 py-14 text-center"><b>لم نجد هذا الموظف</b><p>ربما تغيّر اسمه أو لم يعد حسابه نشطًا.</p><a class="sb-btn sb-ghost relative inline-flex items-center justify-center gap-2 min-h-[var(--sb-h-m)] px-5 py-0 rounded-[var(--sb-r-pill)] border-t border-solid border-r border-b border-l [font-family:inherit] [font-style:inherit] text-[14px] font-medium leading-none whitespace-nowrap cursor-pointer no-underline [transition:background_.18s,border-color_.18s,color_.18s] focus:[outline:none] focus-visible:[&&]:[outline:2px_solid_var(--sb-focus)] focus-visible:[outline-offset:2px] [&&&.is-focus]:[outline:2px_solid_var(--sb-focus)] [&&.is-focus]:[outline-offset:2px] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none [&&[aria-disabled=true]]:opacity-45 [&&[aria-disabled=true]]:cursor-not-allowed [&&[aria-disabled=true]]:pointer-events-none [&[aria-busy=true]]:!text-transparent [&&&[aria-busy=true]]:pointer-events-none [&[aria-busy=true]]:after:absolute [&[aria-busy=true]]:after:top-0 [&[aria-busy=true]]:after:right-0 [&[aria-busy=true]]:after:bottom-0 [&[aria-busy=true]]:after:left-0 after:[&&[aria-busy=true]]:mt-auto [&[aria-busy=true]]:after:mr-auto [&[aria-busy=true]]:after:mb-auto [&[aria-busy=true]]:after:ml-auto [&[aria-busy=true]]:after:w-[18px] [&[aria-busy=true]]:after:h-[18px] [&[aria-busy=true]]:after:rounded-full [&[aria-busy=true]]:after:border-[2px] [&[aria-busy=true]]:after:border-solid [&[aria-busy=true]]:after:border-t-[var(--sb-sea)] [&[aria-busy=true]]:after:border-r-[var(--sb-sea)] [&[aria-busy=true]]:after:border-b-transparent [&[aria-busy=true]]:after:border-l-transparent text-[rgb(var(--sb-ink))] [background:none] border-[var(--sb-line2)] hover:[background:var(--sb-soft)] [&&.is-hover]:[background:var(--sb-soft)] [.sb-dlg_>_footer_&:first-child]:flex-1 [.sb-empty_&]:mt-2.5 motion-reduce:[&[aria-busy=true]]:after:[animation-duration:3s] max-[640px]:[.sb-attn_&]:[grid-column:1/-1] max-[600px]:[.sb-person_>_&&]:[grid-column:2] max-[600px]:[.sb-person_>_&]:[justify-self:start] [.sb-app-l_&&&]:[grid-column:2] [.sb-app-l_&&]:[justify-self:start] [.sb-app-l_&&]:mt-2" href="colleagues.html">العودة إلى الزملاء</a></div>';return}
    sec.innerHTML=(me?'<p class="sb-note v2e-me flex items-start gap-2.5 px-3.5 py-2.5 rounded-[var(--sb-r-m)] text-[13.5px] leading-[1.7] [background:var(--sb-soft)] mb-[18px] mt-0 mx-0">'+IC.eye+'<span>هكذا يرى زملاؤك ملفك. ما يظهر هنا من «نبذة» و«روابطي المهنية» فقط، وبياناتك الأخرى لا تظهر لأحد.</span></p>':"")+
      '<section class="v2p-head v2e-head pb-6" aria-label="الموظف"><div class="v2p-htop"><div class="v2p-face v2p-face-xl">'+face(p[0])+"</div>"+
      '<div class="v2p-who"><h1 title="'+esc(p[0])+'">'+esc(p[0])+'</h1><p class="v2p-line">'+esc(p[1])+" · "+esc(p[2])+"</p>"+'<p class="v2e-since mb-0 mt-0.5 mx-0 text-[13.5px] text-[rgb(var(--sb-muted))]">في السندباد منذ '+MON[D.joined[1]]+" "+D.joined[0]+" · "+years(D.joined[0],D.joined[1])+"</p>"+(p[5]?'<i class="v2e-tag [justify-self:start] inline-flex px-2.5 py-[3px] rounded-full not-italic text-[12px] text-[#0A7F92] bg-[rgba(10,139,160,.12)] [html:not([data-theme=light])_&]:text-aqua [html:not([data-theme=light])_&]:bg-[rgba(112,205,221,.12)]">المدير المباشر</i>':"")+"</div>"+
      '<div class="v2p-hacts">'+(me?'<a class="v2p-btn v2p-btn-ghost" href="profile.html">'+IC.edit+"تعديل ملفي</a>":'<a class="v2p-btn" href="mailto:'+esc(p[4])+'">'+IC.mail+"مراسلة</a>")+"</div></div></section>"+
      '<div class="v2p-body"><aside class="v2p-aside">'+intro(p)+"</aside><div class=\"v2e-main\">"+badges()+trainings()+team(p)+"</div></div>"}
  function badges(){var b=D.badges;return '<section class="v2p-card v2e-sec px-6 py-[22px]"><header><span class="v2p-ic">'+BI.eom+"</span><div><h3>الشارات</h3><p>"+(b.length?b.length+" "+(b.length<=10?"شارات":"شارة")+" في البوابة.":"")+"</p></div></header>"+
    (b.length?'<ul class="v2e-badges grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2.5 m-0 p-0 list-none">'+b.map(function(x){return "<li>"+emb(x[0])+"<div><b>"+esc(x[1])+"</b><small>"+esc(x[2])+"</small></div></li>"}).join("")+"</ul>":'<p class="v2e-nil m-0 text-[14px] text-[rgb(var(--sb-muted))]">لم يحصل على شارات بعد.</p>')+"</section>"}
  function trainings(){var t=D.trainings;return '<section class="v2p-card v2e-sec px-6 py-[22px]"><header><span class="v2p-ic">'+I('<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>')+"</span><div><h3>التدريبات المكتملة</h3><p></p></div></header>"+
    (t.length?'<ul class="v2e-trn grid gap-0 m-0 p-0 list-none">'+t.map(function(x){return '<li><span class="v2e-ok grid place-items-center flex-none w-7 h-7 rounded-full text-[#2E9E6B] bg-[rgba(46,158,107,.14)]" aria-hidden="true">'+I('<path d="m5 12 5 5 9-10"/>')+"</span><b>"+esc(x[0])+"</b><small>"+esc(x[1])+"</small></li>"}).join("")+"</ul>":'<p class="v2e-nil m-0 text-[14px] text-[rgb(var(--sb-muted))]">لم يُكمل تدريبات بعد.</p>')+"</section>"}
  render();
})();
