/* Portal v2: the parts of the home that the dashboard v2 now controls.
   SECS and HOURS mirror HOME.secs / HOME.hours in the dashboard mockup (dashboard v2.0/02-mockups/v2/ui.js).
   In APEX these come from the settings tables; here they are constants so the effect can be seen. */
(function(){
  /* [key, shown] in the order the dashboard saved */
  var SECS=[["hero",1],["hours",1],["need",1],["news",1],["most",1],["docs",1],["eom",1],["paths",0]];
  var IDS={hero:"sb-home-hero",need:"sb-home-ack",news:"sb-home-news",most:"sb-home-apps",docs:"sb-home-docs",eom:"sb-home-eotm",paths:"sb-home-roles"};
  /* index = Date.getDay(): Sunday 0 ... Saturday 6. null = day off */
  var HOURS=[["08:00","17:00"],["08:00","17:00"],["08:00","17:00"],["08:00","17:00"],["08:00","14:00"],null,["08:00","17:00"]];

  function t12(t){var p=t.split(":"),h=+p[0];return ((h+11)%12+1)+":"+p[1]+(h<12?" ص":" م")}
  function mins(t){var p=t.split(":");return p[0]*60+ +p[1]}
  function left(m){var h=Math.floor(m/60),r=m%60;return ((h?h+" س ":"")+(r||!h?r+" د":"")).trim()}
  /* what the «دوام اليوم» card says at a given moment */
  function hoursState(d){
    var h=HOURS[d.getDay()],now=d.getHours()*60+d.getMinutes();
    if(!h)return {st:"",title:"اليوم عطلة",sub:"لا يوجد دوام اليوم.",line:""};
    var a=mins(h[0]),b=mins(h[1]),range="من "+t12(h[0])+" إلى "+t12(h[1]);
    if(now<a)return {st:"soon",title:"يبدأ الدوام "+t12(h[0]),sub:"دوام اليوم "+range+".",line:range};
    if(now<b)return {st:"on",title:"الدوام جارٍ",sub:"ينتهي "+t12(h[1])+"، بعد "+left(b-now)+".",line:range};
    return {st:"",title:"انتهى دوام اليوم",sub:"كان "+range+".",line:range};
  }
  console.assert(t12("08:00")==="8:00 ص"&&t12("14:00")==="2:00 م"&&left(80)==="1 س 20 د"&&left(45)==="45 د"&&left(120)==="2 س");
  console.assert(hoursState(new Date(2026,10,26,12,40)).sub==="ينتهي 2:00 م، بعد 1 س 20 د."); /* Thursday */
  console.assert(hoursState(new Date(2026,10,27,10,0)).title==="اليوم عطلة");                 /* Friday */
  console.assert(hoursState(new Date(2026,10,28,7,0)).st==="soon"&&hoursState(new Date(2026,10,28,18,0)).title==="انتهى دوام اليوم");

  function $(id){return document.getElementById(id)}
  function start(){
    var hero=$("sb-home-hero");if(!hero)return;
    var home=hero.parentNode,on={},order=[];
    SECS.forEach(function(s){on[s[0]]=!!s[1];if(IDS[s[0]])order.push(s[0])});

    /* order and visibility. «مساحة عملي» and the tools band are not in the dashboard list: they keep their place */
    var end=$("sb-home-guest"),ws=$("sb-home-workspace"),tools=$("sb-home-tools");
    order.forEach(function(k){var el=$(IDS[k]);if(!el)return;el.hidden=!on[k];home.insertBefore(el,end);
      if((k==="need"||(k==="hero"&&!on.need))&&ws)home.insertBefore(ws,end)});
    if(tools)home.insertBefore(tools,end);

    /* دوام اليوم */
    var card=hero.querySelector('[data-sb="today"]');
    if(card){
      if(!on.hours){card.parentNode.hidden=true;card.parentNode.parentNode.classList.add("v2-nohours")}
      else{var s=hoursState(new Date()),st=card.querySelector("[data-st]"),li=card.querySelector("li span");
        st.dataset.st=s.st;st.querySelector("span").textContent=s.title;
        card.querySelector("p").textContent=s.sub;
        if(li){if(s.line)li.textContent="ساعات العمل اليوم "+s.line;else li.parentNode.hidden=true}}
    }

    /* مطلوب منك: «تأكيد الاطلاع» runs on click and reports the result */
    var need=$("sb-home-ack");
    if(need)need.addEventListener("click",function(e){
      var b=e.target.closest("[data-seen]");if(!b)return;
      b.closest(".v2-task").remove();
      var n=need.querySelectorAll(".v2-task").length;
      need.querySelector("[data-need-count]").textContent=n===0?"":n===1?"مهمة واحدة":n===2?"مهمتان":n+" مهام";
      need.querySelector(".v2-need-done").hidden=n>0;
      if(window.sbToast)window.sbToast("تم تأكيد الاطلاع");
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
