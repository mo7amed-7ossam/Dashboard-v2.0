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
  sec.innerHTML='<div class="v2p-card relative grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-7 px-[30px] py-7 rounded-[28px] text-white overflow-hidden [background:radial-gradient(90%_120%_at_100%_0%,rgba(112,205,221,.55)_0%,rgba(112,205,221,0)_55%),linear-gradient(150deg,#0C97AD_0%,#0A7F92_45%,#075965_100%)] [box-shadow:0_24px_48px_-28px_rgba(10,139,160,.7)] after:absolute after:left-[-70px] after:bottom-[-120px] after:w-[280px] after:h-[280px] after:rounded-full after:border-t after:border-solid after:border-[rgba(255,255,255,.14)] after:border-r after:border-b after:border-l after:pointer-events-none max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:gap-5 max-[900px]:p-[22px]"><div class="v2p-doc relative z-[1] grid [align-content:start] [justify-items:start] gap-2.5 [&_h2]:font-d [&_h2]:font-[300] [&_h2]:text-[34px] [&_h2]:leading-[1.25] max-[900px]:[&_h2]:text-[28px]"><span class="v2p-k text-[14px] text-[rgba(255,255,255,.8)]">المرجع المعتمد</span><h2>'+DOC.n+'</h2>'+
    '<p>الإصدار '+DOC.v+' · نُشر في '+DOC.up+' · <bdi dir="ltr">'+DOC.size+'</bdi></p>'+
    (DOC.done?'<span class="v2p-st inline-flex items-center gap-1.5 px-3 py-[5px] rounded-full text-[13px] text-[#073A42] bg-white">'+ok+'قرأته وأقررت به</span>':'<span class="v2p-st v2p-wait inline-flex items-center gap-1.5 px-3 py-[5px] rounded-full text-[13px] [background:repeating-linear-gradient(135deg,#CFDD28_0_3px,#DCE85A_3px_6px)] text-[#1A1F00]">بانتظار إقرارك</span>')+
    '<a class="v2p-open mt-1.5 inline-flex items-center h-11 px-[22px] py-0 rounded-full bg-white text-[#073A42] text-[14px] font-medium [transition:background_.2s] hover:[background:#CFDD28] hover:text-[#1A1F00] focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:2px]" href="library.html?doc='+DOC.id+'">افتح الدليل كاملًا</a></div>'+
    '<nav class="v2p-parts relative z-[1] [&_ol]:grid [&_ol]:grid-cols-[repeat(2,minmax(0,1fr))] [&_ol]:gap-2 [&_ol]:m-0 [&_ol]:p-0 [&_ol]:list-none [&&_i]:grid [&_i]:place-items-center [&_i]:w-[30px] [&_i]:h-[30px] [&_i]:rounded-full [&_i]:not-italic [&_i]:text-[13px] [&_i]:bg-[rgba(255,255,255,.16)] [&&&_span]:grid [&_span]:min-w-0 max-[600px]:hidden" aria-label="أبواب اللوائح"><ol>'+PARTS.map(function(p,i){return '<li><button type="button" data-tab="'+p[0]+'"><i>'+(i+1)+'</i><span><b>'+p[1]+'</b><small>'+p[2]+'</small></span>'+go+'</button></li>'}).join("")+'</ol></nav></div>';
  sec.addEventListener("click",function(e){var b=e.target.closest("button[data-tab]");if(!b)return;
    var t=document.querySelector('[data-sb="pol-tabs"] [role="tab"][data-tab="'+b.dataset.tab+'"]');if(!t)return;
    t.click();t.focus({preventScroll:true});/* focus first: a focus after a smooth scroll cancels it */
    var box=document.querySelector('[data-sb="pol-tabs"]');window.scrollTo({top:box.getBoundingClientRect().top+scrollY-88,behavior:"smooth"})});
  /* policies.html#penalty (the menus' «حاسبة التأخير والجزاءات», 2026-12-01) opens that tab on arrival */
  window.addEventListener("load",function(){var h=location.hash.slice(1),t=h&&document.querySelector('[data-sb="pol-tabs"] [role="tab"][data-tab="'+h+'"]');
    if(!t)return;t.click();var box=document.querySelector('[data-sb="pol-tabs"]');window.scrollTo({top:box.getBoundingClientRect().top+scrollY-88})});
})();
