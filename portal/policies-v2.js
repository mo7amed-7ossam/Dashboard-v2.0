/* «اللوائح» v2 (autopilot 2026-11-30): one sea card on top, the library's acknowledgement card pattern.
   The guide: its version, when it was published, and your acknowledgement (read from «sb-v2-acked» like the library);
   the page's six sections as rows that switch Live's tab below and scroll to it. On the portal: GET_LIBRARY_DOCUMENT / DOCUMENT_READ_CONFIRMATIONS. */
(function(){
  var sec=document.querySelector('[data-sb="policies"]');if(!sec)return;
  var DOC={id:3,n:"دليل الموظف العام",v:3,up:"5 نوفمبر 2026",size:"871 KB",done:"14 نوفمبر 2026"};
  if(window.SB_ROLE==="new")DOC.done=""; /* a newly activated account has not acknowledged it yet; its own key (role-v2.js) */
  try{var a=JSON.parse(localStorage.getItem(window.SB_ACK_KEY||"sb-v2-acked")||"{}");if(a[DOC.n+"#"+DOC.v])DOC.done=DOC.done||a[DOC.n+"#"+DOC.v]}catch(e){}
  var PARTS=[["hours","الدوام والحضور","ساعات العمل، البصمة، فترة السماح"],["penalty","حاسبة الجزاءات","احسب أثر التأخير أو الغياب"],
    ["leave","الإجازات","الأنواع، ومتى تقدّم الطلب"],["conduct","السلوك والانضباط","السرية والمظهر والتعامل"],
    ["perf","الأداء والتقييم","المؤشرات، والتقييم، والزيادة السنوية"],["exit","إنهاء الخدمة","فترة الإخطار والمستحقات"]];
  var ok='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
      go='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  sec.innerHTML='<div class="v2p-card"><div class="v2p-doc"><span class="v2p-k">المرجع المعتمد</span><h2>'+DOC.n+'</h2>'+
    '<p>الإصدار '+DOC.v+' · نُشر في '+DOC.up+' · <bdi dir="ltr">'+DOC.size+'</bdi></p>'+
    (DOC.done?'<span class="v2p-st">'+ok+'قرأته وأقررت به</span>':'<span class="v2p-st v2p-wait">بانتظار إقرارك</span>')+
    '<a class="v2p-open" href="library.html?doc='+DOC.id+'">افتح الدليل كاملًا</a></div>'+
    '<nav class="v2p-parts" aria-label="أبواب اللوائح"><ol>'+PARTS.map(function(p,i){return '<li><button type="button" data-tab="'+p[0]+'"><i>'+(i+1)+'</i><span><b>'+p[1]+'</b><small>'+p[2]+'</small></span>'+go+'</button></li>'}).join("")+'</ol></nav></div>';
  sec.addEventListener("click",function(e){var b=e.target.closest("button[data-tab]");if(!b)return;
    var t=document.querySelector('[data-sb="pol-tabs"] [role="tab"][data-tab="'+b.dataset.tab+'"]');if(!t)return;
    t.click();t.focus({preventScroll:true});/* focus first: a focus after a smooth scroll cancels it */
    var box=document.querySelector('[data-sb="pol-tabs"]');window.scrollTo({top:box.getBoundingClientRect().top+scrollY-88,behavior:"smooth"})});
  /* policies.html#penalty (the menus' «حاسبة التأخير والجزاءات», 2026-12-01) opens that tab on arrival */
  window.addEventListener("load",function(){var h=location.hash.slice(1),t=h&&document.querySelector('[data-sb="pol-tabs"] [role="tab"][data-tab="'+h+'"]');
    if(!t)return;t.click();var box=document.querySelector('[data-sb="pol-tabs"]');window.scrollTo({top:box.getBoundingClientRect().top+scrollY-88})});
})();
