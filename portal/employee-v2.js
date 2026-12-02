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
    "خالد سعيد":{linkedin:"linkedin.com/in/khalid-saeed"},"شيماء الهنائية":{linkedin:"linkedin.com/in/shaima-kitchens",portfolio:"shaima-designs.com"}};
  var PHOTO={"يوسف ناصر":"static/profile_0.jpg"};
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  var IC={mail:I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),bag:I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>'),
    dep:I('<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2"/>'),pin:I('<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Z"/><circle cx="12" cy="10" r="2"/>'),
    user:I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),team:I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
    edit:I('<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m14 6 4 4"/>'),eye:I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>')};
  var LI={linkedin:["LinkedIn",I('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')],
    portfolio:["معرض الأعمال",I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/>')]};
  var q=new URLSearchParams(location.search),me=q.get("me")==="1",name=me?ME:(q.get("n")||"");
  var p=P.filter(function(x){return x[0]===name})[0];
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
      (m?r(IC.user,"المدير المباشر",'<a class="v2e-a" href="'+link(m[0])+'"><b>'+esc(m[0])+"</b></a>"):"")+
      '<li><span class="v2p-ii">'+IC.mail+'</span><span><a href="mailto:'+esc(x[4])+'" dir="ltr">'+esc(x[4])+"</a></span></li></ul>"+
      (ks.length?'<div class="v2p-pl">'+ks.map(function(k){return '<a class="v2p-plk" href="https://'+esc(L[k])+'" target="_blank" rel="noopener" title="'+esc(L[k])+'">'+LI[k][1]+"<span>"+LI[k][0]+"</span></a>"}).join("")+"</div>":"")+"</section>"}
  function team(x){var t=P.filter(function(y){return y[2]===x[2]&&y[0]!==x[0]}).sort(function(a,b){return (b[5]?1:0)-(a[5]?1:0)||a[0].localeCompare(b[0],"ar")});
    return '<section class="v2p-card v2e-team"><header><span class="v2p-ic">'+IC.team+"</span><div><h3>فريق "+esc(x[2])+"</h3><p>"+(t.length?"زملاؤه في القسم نفسه.":"")+"</p></div></header>"+
      (t.length?'<ul class="v2e-list">'+t.map(function(y){return '<li><span class="v2e-av" aria-hidden="true">'+(PHOTO[y[0]]?'<img src="'+PHOTO[y[0]]+'" alt="">':esc(y[0].charAt(0)))+'</span><div><a href="'+link(y[0])+'"><b>'+esc(y[0])+"</b></a><small>"+esc(y[1])+"</small></div>"+
        (y[5]?'<i class="v2e-tag">المدير المباشر</i>':"")+"</li>"}).join("")+"</ul>":'<p class="v2e-nil">لا يوجد زملاء آخرون في هذا القسم.</p>')+"</section>"}
  function render(){hero();
    if(!p){sec.innerHTML='<div class="v2e-empty"><b>لم نجد هذا الموظف</b><p>ربما تغيّر اسمه أو لم يعد حسابه نشطًا.</p><a class="sb-btn sb-ghost" href="colleagues.html">العودة إلى الزملاء</a></div>';return}
    sec.innerHTML=(me?'<p class="sb-note v2e-me">'+IC.eye+'<span>هكذا يرى زملاؤك ملفك. ما يظهر هنا من «نبذة» و«روابطي المهنية» فقط، وبياناتك الأخرى لا تظهر لأحد.</span></p>':"")+
      '<section class="v2p-head v2e-head" aria-label="الموظف"><div class="v2p-htop"><div class="v2p-face v2p-face-xl">'+face(p[0])+"</div>"+
      '<div class="v2p-who"><h1 title="'+esc(p[0])+'">'+esc(p[0])+'</h1><p class="v2p-line">'+esc(p[1])+" · "+esc(p[2])+"</p>"+(p[5]?'<i class="v2e-tag">المدير المباشر</i>':"")+"</div>"+
      '<div class="v2p-hacts">'+(me?'<a class="v2p-btn v2p-btn-ghost" href="profile.html">'+IC.edit+"تعديل ملفي</a>":'<a class="v2p-btn" href="mailto:'+esc(p[4])+'">'+IC.mail+"مراسلة</a>")+"</div></div></section>"+
      '<div class="v2p-body"><aside class="v2p-aside">'+intro(p)+"</aside><div>"+team(p)+"</div></div>"}
  render();
})();
