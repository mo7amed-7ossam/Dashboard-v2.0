/* Home v2. The card that was «دوام اليوم» shows the employee's own performance (Mohamed 2026-11-28: «احصائيات سريعه
   لذيذه … و تقييمه و عنده قصور فين … هو بدأ دوام انهارده الساعه كام»).
   Look: exactly the Live card. Two attempts with rings, tiles and a gauge were rejected («مش لذيذ», then «اتحول للاسوء»;
   he asked for «زي الكارت الأصلي» and against the new colours and shapes). So the card keeps the Live card's own
   classes, read from the page before it is refilled: small title, one large light word, one line under it, a list of
   lines with an icon each, the white button. Only the content changed.
   Data: one object, PERF, shaped like what the database will return for the signed-in employee; sindbadPerf(data)
   redraws the card so any state can be tried. APEX: one JSON from a PL/SQL function for :APP_USER, never another employee's. */
(function(){
  /* score     overall rating 0-100 for the month; null = not rated yet (new employee)
     checkin   "HH:MM" the employee clocked in today; null = not yet; "off" = today is a day off
     items     the measures behind the score: k = which one (picks the icon), n = name, v (a percent) or done/total.
               The card shows the numbers only: the line that named what is missing («درس واحد متبقٍّ…») was removed
               at Mohamed's word on 2026-11-28 («شيل درس واحد متبقى»).
     Five measures, fixed by Mohamed 2026-11-28 («رجّعه، يبقوا خمسة»): attendance + his engagement list of 2026-11-22.
     Attendance and the clock-in time have no source in the portal database yet. */
  /* rank      the employee's place among the rated employees of the company this month (Mohamed 2026-11-28: «انت الاول
               على مستوى الشركه ولا التانى و هكذا»); null = not ranked. Only his own place, never a list of names. */
  var PERF={month:"نوفمبر",score:82,rank:4,checkin:"08:52",items:[
    {k:"att",n:"الالتزام بالحضور",v:96},
    {k:"news",n:"متابعة الأخبار",done:5,total:6},
    {k:"ack",n:"إقرارات القراءة",done:7,total:9},
    {k:"trn",n:"التدريب",done:2,total:3},
    {k:"file",n:"اكتمال الملف",done:window.sbFileCount().done,total:window.sbFileCount().total} /* one source with «حسابي»: role-v2.js SB_FILE */]};
  /* a newly activated account (role-v2.js «new», 2026-12-01): first day, not rated yet, nothing read or done */
  if(window.SB_ROLE==="new"){PERF.score=null;PERF.rank=null;PERF.checkin="08:40";
    PERF.items.forEach(function(i){if(i.total){if(i.k!=="file")i.done=0}else i.v=100})}

  /* the two open acknowledgements of the sample, when made in «المكتبة» (mockup: «sb-v2-acked», as in «حسابي») */
  (function(){var k={};try{k=JSON.parse(localStorage.getItem(window.SB_ACK_KEY||"sb-v2-acked")||"{}")}catch(e){}
    var n=["لائحة الحضور والانصراف#3","سياسة السرية وحماية البيانات#1"].filter(function(x){return k[x]}).length;
    PERF.items.forEach(function(i){if(i.k==="ack")i.done=Math.min(i.total,i.done+n)})})();
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function t12(t){var p=t.split(":"),h=+p[0];return ((h+11)%12+1)+":"+p[1]+(h<12?" ص":" م")}
  function pct(i){return i.total?Math.round(i.done/i.total*100):Math.round(i.v||0)}
  function val(i){return i.total?i.done+" من "+i.total:pct(i)+"%"}
  var GRADES=[[90,"ممتاز"],[75,"جيد جدًا"],[60,"جيد"]];
  function grade(s){for(var i=0;i<GRADES.length;i++)if(s>=GRADES[i][0])return GRADES[i][1];return "يحتاج إلى تحسين"}
  function points(n){return n===1?"نقطة واحدة":n===2?"نقطتان":n<=10?n+" نقاط":n+" نقطة"}
  /* Mohamed 2026-11-28: «متقولش من كذا قول انت الموظف رقم كذا بس الا التلاته الاوائل». The top three are named;
     everyone else gets the number alone, never "of N". */
  var TOP=["الأول","الثاني","الثالث"];
  function place(n){return n<=3?TOP[n-1]:"رقم "+n}
  console.assert(place(1)==="الأول"&&place(3)==="الثالث"&&place(4)==="رقم 4"&&place(39)==="رقم 39");
  /* how far the next grade is */
  function next(s){for(var i=GRADES.length-1;i>=0;i--)if(s<GRADES[i][0])return "باقٍ "+points(GRADES[i][0]-s)+" للوصول إلى «"+GRADES[i][1]+"»";return "أنت في أعلى تقدير"}
  console.assert(t12("08:52")==="8:52 ص"&&t12("13:05")==="1:05 م"&&grade(82)==="جيد جدًا"&&grade(59)==="يحتاج إلى تحسين");
  console.assert(pct({done:7,total:9})===78&&val({done:7,total:9})==="7 من 9"&&val({v:96})==="96%");
  console.assert(next(82)==="باقٍ 8 نقاط للوصول إلى «ممتاز»"&&next(74)==="باقٍ نقطة واحدة للوصول إلى «جيد جدًا»"&&next(95)==="أنت في أعلى تقدير"&&next(40)==="باقٍ 20 نقطة للوصول إلى «جيد»");

  var IC={att:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    news:'<path d="M4 6h13v12H6a2 2 0 0 1-2-2Z"/><path d="M17 9h3v7a2 2 0 0 1-2 2M8 10h5M8 14h5"/>',
    ack:'<path d="M7 3h7l4 4v14H7Z"/><path d="m9.5 14 2 2 3.5-4"/>',
    trn:'<path d="m3 9 9-4 9 4-9 4Z"/><path d="M7 11v4c1.5 1.5 8.5 1.5 10 0v-4"/>',
    file:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.5 3.3-5.5 7-5.5s6.2 2 7 5.5"/>',
    rank:'<circle cx="12" cy="9" r="5"/><path d="m9 13.5-2 7 5-2.5 5 2.5-2-7"/>',
    go:'<path d="M19 12H5M11 6l-6 6 6 6"/>'};

  /* the Live card's own classes, read once before the first redraw */
  var T=null;
  function learn(card){var k=card.children,ul=card.querySelector("ul"),a=card.querySelector("a"),st=card.querySelector("[data-st]");
    function cls(e){return e?(e.getAttribute("class")||""):""}
    T={card:cls(card),h3:cls(card.querySelector("h3")),st:cls(st),dot:cls(st&&st.querySelector("i")),p:cls(card.querySelector("p")),
       ul:cls(ul).replace(/\S*max-\[820px\]\S*/g,"").trim(), /* Live hides the lines on a phone; these lines are the point of the card */
       svg:cls(ul&&ul.querySelector("svg")),a:cls(a),asvg:cls(a&&a.querySelector("svg"))}}
  function svg(d,c){return '<svg class="'+c+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"}
  function line(icon,text,value){return "<li>"+svg(icon,T.svg)+"<span>"+text+"</span>"+(value?'<b class="v2p-v [.v2p_&]:ms-auto [.v2p_&]:ps-2.5 [.v2p_&]:font-medium [.v2p_&]:text-white [.v2p_&]:whitespace-nowrap">'+value+"</b>":"")+"</li>"}

  function draw(d){var card=document.querySelector('aside[data-sb="today"]');if(!card)return;if(!T)learn(card);
    var rated=d.score!==null&&d.score!==undefined,items=d.items||[];
    /* the dot keeps Live's three states: green = good standing, lime = on the way, grey = no rating / needs work */
    var st=!rated?"":d.score>=75?"on":d.score>=60?"soon":"";
    /* today's clock-in sits in the title row, apart from the month's numbers (Mohamed 2026-11-28: «غير مكانها») */
    var h='<div class="v2p-head flex flex-wrap items-center justify-between gap-[4px_12px]"><h3 class="'+T.h3+'">أداؤك في '+esc(d.month)+'</h3><span class="v2p-in inline-flex items-center gap-1.5 text-[12.5px] text-[rgba(255,255,255,.75)] whitespace-nowrap">'+svg(IC.att,"")+
        (d.checkin==="off"?"اليوم عطلة":d.checkin?"بدأت دوامك اليوم "+t12(d.checkin):"لم تسجّل حضورك اليوم بعد")+"</span></div>"+
      '<div class="'+T.st+'" data-st="'+st+'"><i class="'+T.dot+'"></i><span>'+(rated?grade(d.score):"أهلًا بك")+"</span></div>"+ /* unrated: one short word on one line, as the card's big word (Mohamed 2026-12-01: «محتاجه ظبطه») */
      '<p class="'+T.p+'">'+(rated?d.score+" من 100 · "+next(d.score)+".":"لم يكتمل تقييمك بعد، ويظهر هنا بعد أول أسبوع عمل.")+"</p>"+
      '<ul class="'+T.ul+'">'+(rated&&d.rank?line(IC.rank,"ترتيبك على مستوى الشركة",place(d.rank)):"")+items.map(function(i){return line(IC[i.k]||IC.file,esc(i.n),val(i))}).join("")+
        "</ul>"+
      /* the button opens the employee's own profile page, so it is named for where it goes (Mohamed 2026-11-28:
         «تفاصيل ادائى دى هتودى على بروفايل الموظف فغير اسمها»). APEX: the link to page 6 with the session */
      '<a class="'+T.a+'" href="profile.html">'+svg(IC.file,T.asvg)+"ملفي الشخصي</a>";
    card.setAttribute("aria-label","أداؤك");card.classList.add("v2p");card.innerHTML=h}
  window.sindbadPerf=draw;
  /* drawn at once: this script sits right after the card. Waiting for DOMContentLoaded showed the old «دوام اليوم»
     content first and then swapped it (Mohamed saw the change on refresh) */
  draw(PERF);
})();

/* ---------- the reminders in the hero («الواجهة والتذكيرات»), from data ----------
   On Live the five reminders are written in the page. From the dashboard they will be rows: any number, in the saved
   order, each with a title, a line under it, an optional link and an optional photo.
   sindbadSlides(rows) rebuilds the Live slide elements, the progress segments and the counter from those rows, using
   the Live elements themselves as the template, so the look does not change. It has to run before Live's own script
   (main.min.js) reads the slides, so make_home_v2.py calls it right after the hero. With no argument the page keeps the
   reminders it came with, or takes a test set from the address: ?slides=0 | 1 | 8 | long.
   APEX: the region prints these same elements from the slides table; nothing here is needed there except the two
   classes below for "none" and "one". */
(function(){
  var TEST={
    "0":[],
    "1":[{title:"سجّل حضورك بالبصمة أو تطبيق السندباد",sub:"هما الوسيلتان الوحيدتان المعتمدتان لإثبات الحضور والانصراف.",go:"#"}],
    "8":["سجّل حضورك بالبصمة أو تطبيق السندباد","فترة السماح 15 دقيقة، مرة واحدة في الأسبوع","قدّم طلب الإجازة السنوية قبل شهرين","سجّل كل عميل في النظام خلال 30 دقيقة","ردّ على العميل خلال 3 ساعات كحد أقصى","حدّث ملفك الشخصي قبل نهاية الشهر","اقرأ المستندات الجديدة وأقرّ بها","راجع رصيد إجازاتك من صفحة الطلبات"]
      .map(function(t,i){return {title:t,sub:"سطر توضيحي قصير للتذكير رقم "+(i+1)+".",go:i%2?"#":""}}),
    "long":[{title:"عنوان تذكير طويل جدًا يكتبه المحرر من لوحة التحكم دون أن ينتبه لطوله حتى يتجاوز السطر الواحد على الشاشة الصغيرة",
             sub:"وسطر توضيحي طويل كذلك، فيه تفاصيل أكثر من المعتاد عن الإجراء المطلوب من الموظف وموعده والجهة التي يراجعها عند الحاجة.",go:"#"},
            {title:"تذكير قصير",sub:"",go:""}]};
  function two(n){return String(n).padStart(2,"0")}
  console.assert(two(5)==="05"&&two(12)==="12");
  window.sindbadSlides=function(rows){
    if(!rows){var q=/[?&]slides=([\w]+)/.exec(location.search);if(!q||!TEST[q[1]])return;rows=TEST[q[1]]}
    var hero=document.querySelector('[data-sb="hero"]');if(!hero)return;
    var s0=hero.querySelector("[data-slide]"),g0=hero.querySelector("[data-seg]"),num=hero.querySelector("[data-cnum]");if(!s0||!g0)return;
    var stage=s0.parentNode,segs=g0.parentNode,img0=s0.querySelector("img").getAttribute("src"),n=rows.length;
    /* Live's script needs at least one slide to start, so "none" keeps one bare slide (the photo) and hides the bar */
    var list=n?rows:[{title:"",sub:"",go:""}];
    [].slice.call(stage.querySelectorAll("[data-slide]")).forEach(function(e){e.remove()});
    [].slice.call(segs.querySelectorAll("[data-seg]")).forEach(function(e){e.remove()});
    list.forEach(function(r,i){
      var s=s0.cloneNode(true);s.dataset.on=String(i===0);s.dataset.title=r.title||"";s.dataset.sub=r.sub||"";s.dataset.go=r.go||"";
      s.querySelector("img").setAttribute("src",r.img||img0); /* a reminder without a photo uses the hero photo */
      stage.insertBefore(s,stage.querySelector("[data-wipe]"));
      var g=g0.cloneNode(true);g.dataset.seg=i;g.dataset.state=i===0?"on":"";g.setAttribute("aria-label",r.title||"");segs.appendChild(g)});
    if(num&&num.nextSibling)num.nextSibling.textContent=" / "+two(list.length);
    hero.classList.toggle("v2-noslides",n===0);hero.classList.toggle("v2-oneslide",n===1)};
})();

/* ---------- «التطبيقات الأكثر استخدامًا», from data ----------
   On Live the five tiles are written in the page. From the dashboard they are rows of the systems table, either picked
   by hand or the most opened: name, a short line, link, colour, icon. The home shows five at most (house rule: five
   across on a wide screen); the rest are behind «كل الأنظمة».
   sindbadApps(rows) rebuilds the tiles from the first Live tile, so the look is Live's. With no argument the page keeps
   its own tiles, or takes a test set from the address: ?apps=0 | 1 | 3 | 4 | 9 | long.
   APEX: the region prints the same tile per row and sets --v2-n to the number of tiles. */
(function(){
  var NAMES=["Sindflow","Odoo","Project Manager","مركز التدريب","Ayun","البريد","الحضور","المكتبة","الطلبات"],
      COLORS=["#0A8BA0","#714B67","#B07A4A","#CFA72A","#2E8B57","#0A8BA0","#714B67","#B07A4A","#2E8B57"];
  function set(n){return NAMES.slice(0,n).map(function(x,i){return {name:x,desc:"وصف قصير للنظام",href:"#",color:COLORS[i]}})}
  var TEST={"0":[],"1":set(1),"3":set(3),"4":set(4),"9":set(9),
    "long":[{name:"اسم نظام طويل جدًا لا يكفيه سطر واحد في البلاطة",desc:"وصف طويل كذلك يشرح ما يفعله النظام ولمن هو ومتى يُستخدم",href:"#",color:"#0A8BA0"}].concat(set(2))};
  var MAX=5;
  /* «تطبيقاتي» (Mohamed 2026-11-28: «عجبانى فكرة تطبيقاتى بس الشكل مش لذيذ», then «عايزها بوب اب فى نفس الشاشه»).
     The employee keeps his own tiles here. Look: the Live section exactly, plus one pill «تعديل» beside «كل الأنظمة».
     «تعديل» opens a popup on this page that lists every system; a press pins or unpins, five at most. The popup is a
     copy of Live's own search dialog (same classes), so it looks like the portal.
     Tried and dropped: a star on every tile with a dashed «إضافة» tile, × discs in an edit mode, and a separate
     pinning page (v2/apps.html, no longer linked).
     Mockup: the list of systems is read from the pulled systems page and the choice is kept in localStorage
     "sb-my-apps"; reordering is not built.
     APEX: the list is the systems query; one row per employee and system (pinned, position), saved by an Ajax
     process, and the limit of five is checked in PL/SQL too. */
  var KEY="sb-my-apps",T0,ICONS,ADD,ALL,DLG,
      PLUS='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
      CHECK='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  function tiles(sec){return [].slice.call(sec.querySelectorAll(":scope>a:not(.v2a-add)"))}
  function rowOf(t){var b=t.querySelector("b");
    return {name:b.textContent,desc:b.nextElementSibling.textContent,href:t.getAttribute("href"),color:t.style.getPropertyValue("--c"),icon:t.querySelector("svg").outerHTML}}
  /* every system, as rows. Mockup: taken from the pulled systems page; if that cannot be read, his own tiles only */
  function systems(sec){return ALL||(ALL=fetch("apps.html").then(function(r){return r.text()}).then(function(h){
    var d=new DOMParser().parseFromString(h,"text/html");
    return [].map.call(d.querySelectorAll("#R18999516594562954928 .grid>a"),function(c){var ic=c.querySelector("span"),p=c.querySelector("p");
      return {name:c.querySelector("h3").textContent.trim(),desc:p?p.textContent.trim():"",href:c.getAttribute("href"),color:ic.style.background||"#0A8BA0",icon:ic.querySelector("svg").outerHTML}})
  }).catch(function(){return tiles(sec).map(rowOf)}))}

  function draw(sec){var list=DLG._list,pins=tiles(sec).map(function(t){return t.querySelector("b").textContent}),full=pins.length>=MAX,ul=DLG.querySelector("ul");
    DLG.querySelector("[data-n]").textContent=pins.length+" من "+MAX;
    DLG.querySelector("[data-why]").textContent=full?"وصلت إلى الحد الأقصى. أزل تطبيقًا لتثبيت غيره.":"يمكنك تثبيت "+MAX+" تطبيقات على الأكثر.";
    ul.innerHTML=list.map(function(r,i){var on=pins.indexOf(r.name)>=0;
      return '<li><button type="button" role="option" data-i="'+i+'" aria-selected="'+on+'"'+(!on&&full?' aria-disabled="true"':"")+' class="'+DLG._row+'"><span class="'+DLG._ic+'">'+r.icon+'</span><span class="v2m-t grid min-w-0"><b></b><small></small></span><em class="'+DLG._em+'">'+(on?CHECK+"مثبّت":"تثبيت")+"</em></button></li>"}).join("");
    [].forEach.call(ul.querySelectorAll("button"),function(b,i){var r=list[i];b.firstChild.style.background=r.color;b.querySelector("b").textContent=r.name;b.querySelector("small").textContent=r.desc})}

  function picker(sec){
    var src=document.querySelector('[data-sb="search"] dialog');if(!src||!src.showModal)return;
    if(!DLG){var panel=src.firstElementChild,head=panel.firstElementChild,ul=panel.querySelector("ul"),foot=panel.lastElementChild,a=ul.querySelector("a");
      DLG=src.cloneNode(false);DLG.setAttribute("aria-label","اختيار تطبيقاتي");DLG.classList.add("v2m");
      var p=panel.cloneNode(false),h=head.cloneNode(false),x=head.querySelector("[data-x]").cloneNode(true),l=ul.cloneNode(false),f=foot.cloneNode(false);
      h.innerHTML='<b>تطبيقاتي في الرئيسية</b><span data-n></span>';h.appendChild(x);
      l.setAttribute("aria-multiselectable","true");l.setAttribute("aria-label","الأنظمة");
      f.className=f.className.replace("max-[560px]:hidden","");f.innerHTML="<span data-why></span>"; /* Live hides this strip on a phone; here it carries the limit, so it stays */
      var ok=document.createElement("button");ok.type="button";ok.className=sec.querySelector("header a").className;ok.textContent="تم";f.appendChild(ok);
      p.appendChild(h);p.appendChild(l);p.appendChild(f);DLG.appendChild(p);src.parentNode.appendChild(DLG);
      DLG._row=a.className;DLG._ic=a.querySelector("span").className;DLG._em=a.querySelector("em").className;
      x.addEventListener("click",function(){DLG.close()});ok.addEventListener("click",function(){DLG.close()});
      DLG.addEventListener("click",function(e){if(e.target===DLG)DLG.close()}); /* a press on the dimmed page closes it */
      l.addEventListener("click",function(e){var b=e.target.closest("[role=option]");if(!b||b.getAttribute("aria-disabled"))return;
        var r=DLG._list[b.dataset.i],rows=tiles(sec).map(rowOf),i=rows.map(function(o){return o.name}).indexOf(r.name);
        if(i>=0)rows.splice(i,1);else if(rows.length<MAX)rows.push(r);else return;
        console.assert(rows.length<=MAX);
        try{localStorage.setItem(KEY,JSON.stringify(rows))}catch(e){}
        window.sindbadApps(rows,true);draw(sec);
        var again=l.querySelector('[data-i="'+b.dataset.i+'"]');if(again)again.focus()})}
    systems(sec).then(function(list){DLG._list=list;draw(sec);DLG.showModal()})}

  function mine(sec){
    if(!sec.classList.contains("v2a")){var h2=sec.querySelector("h2"),all=sec.querySelector("header a");if(!h2||!all)return;
      sec.classList.add("v2a");h2.textContent="تطبيقاتي";
      var wrap=document.createElement("span");wrap.className="v2a-acts";all.parentNode.insertBefore(wrap,all);
      var edit=document.createElement("button");edit.type="button";edit.className=all.className;edit.textContent="تعديل";edit.setAttribute("aria-haspopup","dialog");
      wrap.appendChild(edit);wrap.appendChild(all);
      all.setAttribute("href","apps.html"); /* mockup: the pulled systems page */
      /* with nothing pinned the section keeps one tile, the way in to the popup */
      ADD=T0.cloneNode(true);ADD.classList.add("v2a-add");ADD.setAttribute("href","#");ADD.removeAttribute("target");ADD.removeAttribute("data-app");ADD.style.setProperty("--c","#8FA3A6");
      ADD.querySelector("svg").outerHTML=PLUS;ADD.querySelector("b").textContent="إضافة تطبيق";ADD.querySelector("b").nextElementSibling.textContent="اختر من كل الأنظمة";
      edit.addEventListener("click",function(){picker(sec)});
      sec.addEventListener("click",function(e){if(e.target.closest(".v2a-add")){e.preventDefault();picker(sec)}})}
    if(tiles(sec).length)ADD.remove();else sec.appendChild(ADD);
    sec.style.setProperty("--v2-n",sec.querySelectorAll(":scope>a").length)}

  /* own = the rows are the employee's own choice (his list being empty keeps the section, with «إضافة تطبيق»);
     otherwise they are the dashboard's list, and an empty one hides the section */
  window.sindbadApps=function(rows,own){
    var reg=document.getElementById("R19709543476693522414"),sec=reg&&reg.querySelector("section"),first=sec&&sec.querySelector(":scope>a");if(!sec||!(T0||first))return;
    if(!T0){T0=first.cloneNode(true);ICONS=[].slice.call(sec.querySelectorAll(":scope>a svg")).map(function(s){return s.outerHTML})} /* Live's own tile and icons, kept as the template */
    if(!rows){var q=/[?&]apps=([\w]+)/.exec(location.search);if(q&&TEST[q[1]])rows=TEST[q[1]];
      else{own=true;try{rows=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
        if(!rows){mine(sec);return}}} /* never chosen: the page's own five */
    [].slice.call(sec.querySelectorAll(":scope>a")).forEach(function(e){e.remove()});
    var list=rows.slice(0,MAX);
    list.forEach(function(r,i){var a=T0.cloneNode(true),b=a.querySelector("b"),sm=b&&b.nextElementSibling,sv=a.querySelector("svg"); /* sm = the short line under the name */
      a.setAttribute("href",r.href||"#");a.style.setProperty("--c",r.color||"#0A8BA0");a.removeAttribute("data-app");
      if(b){b.textContent=r.name;b.title=r.name}
      if(sm){sm.textContent=r.desc||"";sm.hidden=!r.desc}
      if(sv)sv.outerHTML=r.icon||ICONS[i%ICONS.length];
      sec.appendChild(a)});
    sec.style.setProperty("--v2-n",list.length);
    var none=list.length===0&&!own;reg.hidden=none;reg.classList.toggle("v2-noapps",none);
    if(own)mine(sec)};
  console.assert(set(3).length===3&&set(3)[2].name==="Project Manager");
})();

/* ---------- «آخر الأخبار», from data ----------
   On Live the region prints the newest four: one lead story with a photo and three beside it. From the dashboard the
   count can be anything, a headline can be long, and a story can come without a category (never without a photo).
   sindbadNews(rows) redraws the section from rows {title, body, tag, color, date, img, href}, newest first, using Live's
   own two elements as templates. Four at most; the rest are behind «كل الأخبار». With no argument the page keeps its
   own stories, or takes a test set from the address: ?news=0 | 1 | 2 | 9 | long.
   None hides the section; one fills the row; two or three leave the side list shorter.
   APEX: the region prints the same elements per row and sets the classes below; nothing else here is needed there. */
(function(){
  var MAX=4,ID="R16285274821165821928",F0,S0,IMGS;
  var T=["إعلان إداري بشأن تنظيم الإجازة","تعميم بضوابط متابعة التركيبات","الانتقال إلى منصة البريد الجديدة","فعّل إشعارات البوابة","افتتاح فرع جديد","تحديث لائحة الحضور","نتائج الربع الثالث","دورة تدريبية للمبيعات","تهنئة بالعيد الوطني"];
  function mk(n){return T.slice(0,n).map(function(t,i){return {title:t,body:"سطر تمهيدي قصير للخبر رقم "+(i+1)+".",tag:"عام",color:"#0A8BA0",date:(25-i)+" نوفمبر 2026",href:"#"}})}
  var TEST={"0":[],"1":mk(1),"2":mk(2),"3":mk(3),"9":mk(9),
    "long":[{title:"عنوان خبر طويل جدًا يكتبه المحرر من لوحة التحكم دون أن ينتبه لطوله حتى يتجاوز السطرين والثلاثة فوق الصورة ويستمر بعد ذلك بكلمات أخرى كثيرة لا تنتهي",body:"تمهيد طويل كذلك فيه تفاصيل كثيرة عن القرار وموعد تطبيقه والفروع المشمولة به والجهة التي يراجعها الموظف عند الحاجة، ثم تفاصيل أخرى إضافية.",tag:"إعلانات الموارد البشرية والفروع",color:"#B07A4A",date:"25 نوفمبر 2026",href:"#"},
            {title:"عنوان جانبي طويل جدًا لا يكفيه سطران في القائمة الجانبية مهما صغر الخط ويستمر بعد ذلك بكلمات أخرى",tag:"إعلانات الموارد البشرية والفروع",color:"#B07A4A",date:"24 نوفمبر 2026",href:"#"},
            {title:"خبر قصير",tag:"",date:"23 نوفمبر 2026",href:"#"}]};
  function fill(a,r,i){var img=a.querySelector("img"),meta=a.querySelector("div:not([aria-hidden]) span"),h=a.querySelector("h3,h4"),p=a.querySelector("p");
    a.setAttribute("href",r.href||"#");
    img.setAttribute("src",r.img||IMGS[i%IMGS.length]); /* every story has a photo (Mohamed 2026-11-28); the test rows borrow Live's */
    meta.nextElementSibling.textContent=r.date||"";
    /* a story the employee must confirm he has read (Mohamed 2026-11-28: «شارة هذا الخبر مطلوب تأكيد الاطلاع»):
       ack "required" shows «مطلوب تأكيد الاطلاع», "done" shows «تم الاطلاع». Counted in the performance card's
       «إقرارات القراءة». APEX: the news row's acknowledgement flag and this employee's acknowledgement row. */
    if(r.ack==="required"||r.ack==="done"){var k=document.createElement("span");k.className="v2n-ack v2n-ack-"+r.ack;k.innerHTML=r.ack==="done"?ACK_DONE:ACK_REQ;meta.parentNode.appendChild(k)}
    if(!r.tag)meta.remove();else{meta.textContent=r.tag;if(meta.style.color&&r.color){meta.style.background=r.color+"1a";meta.style.color=r.color}} /* only the side stories colour their category */
    h.textContent=r.title;h.title=r.title;
    if(p){p.textContent=r.body||"";p.hidden=!r.body}
    return a}
  /* Layout: Live's lead and side, adapted per count. Mohamed chose it on 2026-11-28 («رئيسي وجانبي») over two others
     shown beside it with a picker, equal cards and rows; those and the picker are gone. */
  /* Mockup: the page's own stories carry posters with their own lettering, which fought the headline laid over them.
     GPT made one photo per story (Mohamed 2026-11-28: «صور الاخبار محتاجه جينيريت بطريقه كويسه»), matched by the
     story's id in its link; a story without one keeps its own picture. Live's pictures are not changed. */
  var GENIDS=[127,147,107,87],
      ACKS={127:"required",147:"required",107:"done"}, /* mockup: which of the page's stories ask for an acknowledgement */
      ACK_REQ='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>مطلوب تأكيد الاطلاع',
      ACK_DONE='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>تم الاطلاع';
  function ACK(href){var m=/p17_news_id=(\d+)/.exec(href||"");return m?ACKS[+m[1]]:undefined}
  function GEN(href){var m=/p17_news_id=(\d+)/.exec(href||"");return m&&GENIDS.indexOf(+m[1])>=0?"static/news_gen_"+m[1]+".jpg":null}
  console.assert(GEN("x?p17_news_id=147&s=0")==="static/news_gen_147.jpg"&&GEN("x?p17_news_id=5")===null);
  window.sindbadNews=function(rows){
    var reg=document.getElementById(ID),f=reg&&reg.querySelector("a:has(h3)");if(!f)return;
    var grid=f.parentNode,side=grid.lastElementChild;
    if(!F0){F0=f.cloneNode(true);S0=side.querySelector("a").cloneNode(true);IMGS=[].map.call(grid.querySelectorAll("img"),function(m){return m.getAttribute("src")})}
    if(!rows){var q=/[?&]news=([\w]+)/.exec(location.search);
      rows=q&&TEST[q[1]]||[].map.call(grid.querySelectorAll(":scope>a,:scope>div>a"),function(a){var m=a.querySelector("div:not([aria-hidden]) span"),p=a.querySelector("p"); /* the page's own stories, as rows */
        return {title:a.querySelector("h3,h4").textContent,body:p?p.textContent:"",tag:m.textContent,color:"#0A8BA0",date:m.nextElementSibling.textContent,img:GEN(a.getAttribute("href"))||a.querySelector("img").getAttribute("src"),ack:ACK(a.getAttribute("href")),href:a.getAttribute("href")}})}
    var list=rows.slice(0,MAX),n=list.length;
    reg.hidden=!n;reg.classList.toggle("v2-nonews",!n);if(!n)return;
    grid.replaceChild(fill(F0.cloneNode(true),list[0],0),f);
    /* two stories: the second is a photo card too (the lead's own element), so the pair is even. Three: the two side
       stories stay Live's side element and the stylesheet grows them to the lead's height. Four is Live's layout. */
    side.textContent="";list.slice(1).forEach(function(r,i){side.appendChild(fill((n===2?F0:S0).cloneNode(true),r,i+1))});
    /* one story: a card as wide as the row cut the photo to a strip (news photos carry their own lettering), so the
       photo keeps the lead's frame and the words sit beside it, in the side story's element without its thumbnail */
    if(n===1){var t=fill(S0.cloneNode(true),list[0],0),box=t.querySelector("h4").parentNode,all=reg.querySelector("a:not(:has(h3,h4))");
      t.querySelector("img").remove();t.classList.add("v2n-txt");
      if(list[0].body){var p=document.createElement("p");p.textContent=list[0].body;box.appendChild(p)}
      var more=document.createElement("span");more.className=all.className;more.innerHTML="اقرأ الخبر"+all.querySelector("svg").outerHTML;box.appendChild(more);
      side.appendChild(t);grid.firstElementChild.setAttribute("aria-label",list[0].title)}
    ["one","two","three","four"].forEach(function(c,i){grid.classList.toggle("v2n-"+c,n===i+1)})};
  console.assert(mk(9).slice(0,MAX).length===4);
})();

/* ---------- «موظف الشهر», from data ----------
   Live prints the neutral state only («سيُعلن قريبًا», task B-40) because nobody has been chosen yet. The filled state
   is the section's original design (photo or initial with a star, name, job and branch, the reason he was chosen, a
   congratulation button, the month). sindbadEotm(row) fills Live's own section with a row
   {name, job, branch, quote, photo, month, year, href}; with no row the neutral state stays as Live prints it.
   Test sets from the address: ?eotm=full | nophoto | noquote | long.
   A missing photo shows the first letter of the name; a missing branch, quote or link drops that part.
   The pieces Live's neutral markup does not carry are styled in home-v2.css (.v2e-*) with the original's values.
   APEX: the region prints the filled markup when the honours table has a row for the month. */
(function(){
  var ID="R19709543555276522415",
      STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/></svg>',
      HEART='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.5-8 11-8 11Z"/></svg>';
  var FULL={name:"يوسف ناصر",job:"مطور ويب",branch:"المكتب الرئيسي",quote:"أطلق بوابة الموظفين الجديدة وطوّرها خطوة بخطوة، فصار كل ما يحتاجه الزملاء في مكان واحد.",month:"نوفمبر",year:"2026",wins:2,href:"#",photo:"static/people_3_suit.jpg"}; /* real person from Live (photo dressed in a suit by GPT at his request; a slightly smaller-head version, people_3_suit2, was tried and he kept this one), invented reason */
  function but(o){var r={},k;for(k in FULL)r[k]=FULL[k];for(k in o)r[k]=o[k];return r}
  var TEST={full:FULL,nophoto:but({photo:""}),noquote:but({quote:"",branch:""}),
    long:but({name:"سيف بن راشد بن حمد البلوشي",job:"مسؤول أول متابعة التركيبات والصيانات وخدمة العملاء",branch:"فرع المعبيلة الجنوبية",
      quote:"سبب اختيار طويل جدًا يكتبه المدير من لوحة التحكم دون أن ينتبه لطوله، فيه تفاصيل كثيرة عن الإنجاز وعن المشاريع التي سلّمها في موعدها وعن رضا العملاء وعن تعاونه مع زملائه في الفروع الأخرى، ثم تفاصيل أخرى إضافية لا تنتهي عن كل ذلك وأكثر."})};
  window.sindbadEotm=function(row){
    /* no row given: the sample employee, like the top three beside it (Mohamed 2026-11-28 saw Live's neutral banner beside
       the honours poster: «تصميمها بعيد عن التصميم … و فى شخص»; a poster-style «سيُعلن قريبًا» was made and dropped:
       «لاء خلاص اعرض موظف») */
    if(!row){var q=/[?&]eotm=([\w]+)/.exec(location.search);row=q&&TEST[q[1]]||FULL}
    var reg=document.getElementById(ID),sec=reg&&reg.querySelector("section");if(!row||!sec||sec.classList.contains("v2e"))return;
    var box=sec.children[1],face=box.querySelector("span"),h=sec.querySelector("h3"),p=sec.querySelector("p"),act=p.nextElementSibling,side=sec.lastElementChild;
    sec.classList.add("v2e");E=row;
    if(row.photo){var im=document.createElement("img");im.className="v2e-ph block w-full h-full [object-fit:cover] rounded-[24px] border-[3px] border-solid border-[#062A30]";im.alt="";im.src=row.photo;box.replaceChild(im,face)}
    else{face.textContent=row.name.trim().charAt(0);face.classList.add("v2e-ini")}
    box.insertAdjacentHTML("beforeend",'<i class="v2e-star absolute -bottom-3.5 -end-3.5 w-[52px] h-[52px] rounded-full grid place-items-center bg-lime text-[#1A1F00] [box-shadow:0_0_0_6px_#08404A] [.v2k-e_&]:bottom-[18px] [.v2k-e_&]:end-[18px] [.v2k-e_&]:[box-shadow:0_0_0_5px_rgba(6,42,48,.55)]" aria-hidden="true">'+STAR+"</i>");
    h.textContent=row.name;h.title=row.name;
    p.textContent=row.job||"";
    if(row.branch){p.insertAdjacentHTML("beforeend",'<span class="v2e-dot text-[12px] text-[rgb(var(--sb-bronze))]" aria-hidden="true">•</span>');p.appendChild(document.createTextNode(row.branch))}
    if(row.quote){var bq=document.createElement("blockquote");bq.className="v2e-q mt-5 ps-[18px] border-s-[2px] [border-inline-start-style:solid] border-s-[rgba(207,221,40,.55)] max-w-[60ch] text-[15.5px] leading-[1.9] text-[rgba(255,255,255,.9)] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] overflow-hidden [.v2k-e_&]:[text-wrap:pretty] max-[600px]:border-0 max-[600px]:border-none max-[600px]:p-0";bq.textContent=row.quote;p.parentNode.insertBefore(bq,act)}
    /* the button is the white one of the performance card, so the two cards agree */
    var white=document.querySelector('aside[data-sb="today"] a[href="profile.html"]');
    if(row.href&&white){var a=document.createElement("a");a.className=white.className+" v2e-go";a.href=row.href;a.innerHTML=HEART+"<span>أرسل تهنئة</span>";act.appendChild(a)}
    side.querySelector("b").textContent=row.month;side.querySelector("span").textContent=row.year;sec.dataset.mo=row.month;
    /* the month again beside «موظف الشهر», shown where the side block is not (980px and under, and the compact look):
       Live hides the side block there and the month was nowhere */
    var mo=document.createElement("span");mo.className="v2e-mo hidden text-[rgba(255,255,255,.7)] font-normal max-[980px]:inline";mo.textContent=" · "+row.month+" "+row.year;sec.children[2].querySelector("span").appendChild(mo);
  };

  /* «الأعلى مبيعًا», the top three in sales (Mohamed 2026-11-28: «احنا عندنا موظف الشهر و عندنا التوب سيلز اعلى تلاته»).
     Not on Live. It sits with «موظف الشهر» as one honours block: the section is wrapped in .v2h and a second card,
     .v2t, lists up to three rows {name, branch, photo} in rank order. sindbadTop(rows, label); with no argument a
     sample three, or a test set from the address: ?top=0 | 1 | 2 | 3 | long.
     Nobody ranked: no card, and «موظف الشهر» keeps the whole row as on Live. Sales figures are not shown (not asked
     for, and they are money). The names here are made up.
     APEX: the dashboard's honours tables give both; the region prints the card when the month has ranked rows. */
  var TOP=[{name:"خالد سعيد",branch:"المكتب الرئيسي",target:128,photo:"static/people_7.jpg"},{name:"سالم الريامي",branch:"عبري",target:112,photo:"static/people_2.jpg"},{name:"عمر فاروق",branch:"المكتب الرئيسي",target:104,photo:"static/people_4.jpg"}], /* real people from Live, invented ranking and shares */
      TTEST={"0":[],"1":TOP.slice(0,1),"2":TOP.slice(0,2),"3":TOP,
        "long":[{name:"سيف بن راشد بن حمد البلوشي",branch:"فرع المعبيلة الجنوبية — صالة العرض الرئيسية"}].concat(TOP.slice(1))};
  /* The honours block as a poster (Mohamed 2026-11-28). He turned down the banner («التصميم كله مش حلو»), the quiet
     cards («فكرته كويسه بس تصميمه مش جذاب») and two richer quiet takes («مش لاقى حاجه كويسه»); asked what was wrong he
     named the letter standing in for a photo, the arrangement itself, and the colours, and chose «بوستر بصور كبيرة».
     So this is its own markup (.v2k), not Live's section restyled: the employee of the month is a card with a large
     photo and the words beside it, and each of the top three is a tall photo card with the rank on it.
     Live's section stays in the page: filled it is hidden, and with nobody chosen it is shown in that place as is.
     Photos: the sample rows point at formal stock portraits on images.unsplash.com (strangers, mockup only; the first
     set was casual close-ups and he found the result «سنمائيه اوى»); in APEX they are
     the employees' profile photos. A row without a photo still falls back to the first letter. */
  var E;
  window.sindbadTop=function(rows,label){
    var reg=document.getElementById(ID),sec=reg&&reg.querySelector("section");if(!sec||reg.querySelector(".v2k"))return;
    if(!rows){var q=/[?&]top=([\w]+)/.exec(location.search);rows=q&&TTEST[q[1]]||TOP}
    var list=rows.slice(0,3),e=E,when=label||(e?e.month+" "+e.year:"نوفمبر 2026");
    if(!e&&!list.length)return; /* neither: Live's neutral banner, untouched */
    var wrap=document.createElement("div");wrap.className="v2k [#R19709543555276522415_&]:grid [#R19709543555276522415_&]:gap-6 [#R19709543555276522415_&]:mt-[26px] min-[981px]:[#R19709543555276522415_&]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] min-[981px]:[#R19709543555276522415_&]:items-stretch"+(list.length?"":" v2k-solo");sec.parentNode.insertBefore(wrap,sec);
    /* the heading every section of the page has (classes of «آخر الأخبار», which is printed later in the page); the month
       is said here once, so the labels inside the cards no longer repeat it */
    var head=document.createElement("div");head.className="v2k-head [#R19709543555276522415_&]:mt-7 tw-flex tw-items-end tw-justify-between tw-gap-4 tw-flex-wrap";
    head.innerHTML='<div><h2 class="tw-font-light tw-text-[clamp(26px,3vw,38px)] tw-leading-tight"></h2><p class="tw-mt-1.5 tw-text-sb-muted tw-max-w-[60ch]">زملاء تميّزوا هذا الشهر، في الأداء والمبيعات.</p></div>';
    head.querySelector("h2").textContent="تكريم "+when.split(" ")[0];wrap.parentNode.insertBefore(head,wrap);
    function face(r,box){var f;if(r.photo){f=document.createElement("img");f.alt="";f.src=r.photo}else{f=document.createElement("span");f.className="v2k-ini absolute top-0 right-0 bottom-0 left-0 w-full h-full [object-fit:cover] [object-position:center_22%] grid place-items-center font-d font-[200] text-[120px] leading-none text-white [background:radial-gradient(120%_90%_at_30%_10%,#1A8A98,#073A42)] [.v2k-t_li_&]:text-[72px]";f.textContent=r.name.trim().charAt(0)}
      box.insertBefore(f,box.firstChild)}
    if(e){sec.style.display="none";
      var a=document.createElement("article");a.className="v2k-e min-[981px]:[#R19709543555276522415_.v2k:not(.v2k-solo)_&]:mt-10 relative isolate overflow-hidden grid grid-cols-[minmax(0,.82fr)_minmax(0,1fr)] min-h-[400px] text-white [background:radial-gradient(70%_110%_at_0%_0%,rgba(207,221,40,.12),transparent_60%),linear-gradient(135deg,#0B4650_0%,#062A30_100%)] [box-shadow:0_30px_60px_-34px_rgba(8,52,59,.7)] [&_figure]:relative [&_figure]:m-0 [&_figure]:min-h-[300px] [&_figure]:bg-[#073A42] [&_>_div]:flex [&_>_div]:flex-col [&_>_div]:justify-center [&_>_div]:min-w-0 [&_>_div]:px-[34px] [&_>_div]:py-8 max-[600px]:grid-cols-[minmax(0,1fr)] max-[600px]:[&_>_div]:pb-[26px] max-[600px]:[&_>_div]:pt-6 max-[600px]:[&_>_div]:px-[22px] !rounded-[24px]";a.setAttribute("aria-label","موظف الشهر");
      a.innerHTML='<figure><i class="v2e-star absolute -bottom-3.5 -end-3.5 w-[52px] h-[52px] rounded-full grid place-items-center bg-lime text-[#1A1F00] [box-shadow:0_0_0_6px_#08404A] [.v2k-e_&]:bottom-[18px] [.v2k-e_&]:end-[18px] [.v2k-e_&]:[box-shadow:0_0_0_5px_rgba(6,42,48,.55)]" aria-hidden="true">'+STAR+'</i></figure><div><span class="v2t-eb"><i></i>موظف الشهر</span><h3></h3><p></p></div>';
      face(e,a.querySelector("figure"));
      var box=a.lastChild,h=box.querySelector("h3"),p=box.querySelector("p");
      h.textContent=e.name;h.title=e.name;p.textContent=e.job||"";
      if(e.branch){p.insertAdjacentHTML("beforeend",'<span class="v2e-dot text-[12px] text-[rgb(var(--sb-bronze))]" aria-hidden="true">•</span>');p.appendChild(document.createTextNode(e.branch))}
      if(e.quote){var bq=document.createElement("blockquote");bq.className="v2e-q mt-5 ps-[18px] border-s-[2px] [border-inline-start-style:solid] border-s-[rgba(207,221,40,.55)] max-w-[60ch] text-[15.5px] leading-[1.9] text-[rgba(255,255,255,.9)] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] overflow-hidden [.v2k-e_&]:[text-wrap:pretty] max-[600px]:border-0 max-[600px]:border-none max-[600px]:p-0";bq.textContent=e.quote;box.appendChild(bq)}
      var white=document.querySelector('aside[data-sb="today"] a[href="profile.html"]');
      if(e.href&&white){var go=document.createElement("a");go.className=white.className+" v2e-go";go.href=e.href;go.innerHTML=HEART+"<span>أرسل تهنئة</span>";box.appendChild(go)}
      wrap.appendChild(a)}
    else wrap.appendChild(sec);
    if(!list.length)return;
    var card=document.createElement("section");card.className="v2k-t flex flex-col gap-3.5 min-w-0 [&_li_>_:is(img,.v2k-ini)]:z-[-2] min-[601px]:[&_li:first-child]:[flex-grow:1.4] min-[601px]:[&_li_+_li]:mt-12";card.setAttribute("aria-label","الأعلى مبيعًا");
    card.innerHTML='<header><span class="v2t-eb"><i></i>الأعلى مبيعًا</span></header><ol></ol>';
    card.querySelector("ol").style.setProperty("--n",list.length);
    list.forEach(function(r,i){var li=document.createElement("li");
      li.innerHTML='<b class="v2k-r [.v2k-t_li_&]:absolute [.v2k-t_li_&]:top-3 [.v2k-t_li_&]:start-4 [.v2k-t_li_&]:font-d [.v2k-t_li_&]:font-[200] [.v2k-t_li_&]:text-[46px] [.v2k-t_li_&]:leading-none [.v2k-t_li_&]:text-white [.v2k-t_li_&]:[text-shadow:0_2px_14px_rgba(0,0,0,.5)] [.v2k-t_li:first-child_&]:text-lime max-[600px]:[.v2k-t_li_&]:text-[34px] max-[600px]:[.v2k-t_li_&]:top-2.5 max-[600px]:[.v2k-t_li_&]:start-3 [.v2k-t.v2k-t_li_&]:top-1 [.v2k-t.v2k-t_li_&]:start-3 [.v2k-t.v2k-t_li_&]:z-[1] [.v2k-t.v2k-t_li_&]:font-bold [.v2k-t.v2k-t_li_&]:text-[80px] [.v2k-t.v2k-t_li_&]:leading-none [.v2k-t.v2k-t_li_&&]:text-[rgba(4,28,33,.45)] [.v2k-t.v2k-t_li_&]:[-webkit-text-stroke:2.5px_#fff] [.v2k-t.v2k-t_li_&]:[text-shadow:none] [.v2k-t.v2k-t_li_&]:[filter:drop-shadow(0_2px_2px_rgba(0,0,0,.5))_drop-shadow(0_6px_18px_rgba(0,0,0,.45))] [.v2k-t.v2k-t_li:first-child_&]:text-[112px] max-[600px]:[.v2k-t.v2k-t_li_&]:text-[40px] max-[600px]:[.v2k-t.v2k-t_li_&]:[-webkit-text-stroke-width:1.5px] max-[600px]:[.v2k-t.v2k-t_li_&]:top-1.5 max-[600px]:[.v2k-t.v2k-t_li_&]:start-2 max-[600px]:[.v2k-t.v2k-t_li:first-child_&]:text-[54px] [.v2k-t.v2k-t_li:first-child_&&]:text-white [.v2k-t.v2k-t_li:first-child_&]:[-webkit-text-stroke-color:#70CDDD]">'+(i+1)+'</b><span class="v2k-n grid min-w-0"><b></b><small></small></span>';face(r,li);
      var nm=li.querySelector(".v2k-n b");nm.textContent=r.name;nm.title=r.name;li.querySelector(".v2k-n small").textContent=r.branch||"";
      /* share of the sales target, a percentage (Mohamed 2026-11-28). The bar runs to 150% with a mark at 100%: on a 100%
         scale every one of the top three filled it and the bars said nothing */
      if(r.target!=null){var tg=document.createElement("span");tg.className="v2k-tg grid gap-1.5 mt-2 text-[12.5px] text-[rgba(255,255,255,.8)] max-[600px]:text-[11px] max-[600px]:gap-1";tg.innerHTML="<span><b></b> من الهدف</span><i><i></i></i>";tg.querySelector("b").textContent=r.target+"%";tg.querySelector("i i").style.width=Math.min(r.target,150)/1.5+"%";tg.lastChild.title="الهدف 100%";li.querySelector(".v2k-n").appendChild(tg)}
      card.querySelector("ol").appendChild(li)});
    wrap.appendChild(card)};

  /* Two details on the honours poster, chosen by Mohamed on 2026-11-28 out of five shown with a toggle bar (a
     congratulations count, the winners of past months and rank change on the top three were left out): a win-record
     badge under the label, and a month seal on the photo in place of the star.
     APEX: the badge counts the employee's wins this year (shown from the second); the seal is the month and year. */
  var ORD={2:"الثانية",3:"الثالثة",4:"الرابعة",5:"الخامسة"};
  function streak(n){return ORD[n]?"المرة "+ORD[n]+" هذا العام":"فاز "+n+" مرات هذا العام"}
  console.assert(streak(2)==="المرة الثانية هذا العام"&&streak(7)==="فاز 7 مرات هذا العام");
  function details(wrap){wrap.dataset.d="1";
    var art=wrap.querySelector(".v2k-e");if(!art||!E)return;
    var eb=art.querySelector(".v2t-eb");
    if(E.wins>1){var st=document.createElement("span");st.className="v2k-streak self-start inline-flex items-center h-[26px] mt-2.5 px-3 py-0 rounded-full text-[12px] font-semibold text-[#E4EE7A] bg-[rgba(207,221,40,.14)]";st.textContent=streak(E.wins);eb.parentNode.insertBefore(st,eb.nextSibling)}
    var star=art.querySelector(".v2e-star");if(star)star.remove();
    var seal=document.createElement("i");seal.className="v2k-seal absolute bottom-4 end-4 w-[92px] h-[92px] rounded-full grid [place-content:center] [justify-items:center] text-center not-italic leading-[1.15] text-[#1A1F00] bg-lime [box-shadow:0_0_0_5px_rgba(6,42,48,.55),inset_0_0_0_4px_#CFDD28,inset_0_0_0_5px_rgba(26,31,0,.35)] max-[600px]:w-[76px] max-[600px]:h-[76px]";seal.setAttribute("aria-hidden","true");seal.innerHTML="<small>موظف</small><b></b><small></small>";
    seal.querySelector("b").textContent=E.month;seal.lastChild.textContent=E.year;art.querySelector("figure").appendChild(seal)}
  var build=window.sindbadTop;
  window.sindbadTop=function(rows,label){build(rows,label);var w=document.querySelector("#"+ID+" .v2k");if(w&&!w.dataset.d)details(w)};
  console.assert(TTEST["2"].length===2&&TTEST.long.length===3);
  console.assert(but({quote:""}).quote===""&&but({}).name===FULL.name);
})();

/* ---------- «لحظات من السندباد», in place of «ابدأ من دورك» ----------
   Mohamed 2026-11-28: the role cards «ملهوش لازمه»; out of eight candidates shown with a picker bar (new colleagues,
   coming dates, training, quick requests, a poll, the company in numbers, no section) he chose «لحظات من السندباد»:
   photos from the company's events. Same region (R16285275076663821930), same heading style; the role cards are gone.
   sindbadMoments(rows) draws rows {title, date, img, href}, newest first: four at most, the first one large; more than
   four adds «كل الصور». Test sets from the address: ?moments=0 | 1 | 2 | 3 | 9 | long.
   None hides the section; one is a single wide photo; two share the row; three are one large and two stacked.
   Mockup: photos already in the project, invented titles and dates.
   APEX: there is no gallery in the portal database yet (no table for event photos); it needs one (title, date, photo,
   optional link to a news story), managed from the dashboard. That is a schema change for Mohamed to approve. */
(function(){
  var ID="R16285275076663821930",MAX=4,P="static/",
      ROWS=[["demo.webp","لقاء فريق المبيعات","20 نوفمبر 2026"],["kitchen.jpg","افتتاح صالة العرض الجديدة","14 نوفمبر 2026"],["banner-people.webp","ورشة خدمة العملاء","6 نوفمبر 2026"],["news_gen_127.jpg","احتفال اليوم الوطني","26 نوفمبر 2026"],
            ["workspace.webp","يوم التدريب على المنتجات","2 نوفمبر 2026"],["news_gen_87.jpg","إطلاق البوابة الداخلية","5 نوفمبر 2026"],["news_gen_147.jpg","فريق التركيبات في الميدان","28 أكتوبر 2026"],["news_gen_107.jpg","الانتقال إلى البريد الجديد","20 أكتوبر 2026"],["banner-systems.webp","تجهيز مكاتب الفرع الجديد","12 أكتوبر 2026"]]
        .map(function(r){return {img:P+r[0],title:r[1],date:r[2],href:"#"}}),
      TEST={"0":[],"1":ROWS.slice(0,1),"2":ROWS.slice(0,2),"3":ROWS.slice(0,3),"9":ROWS,
        "long":[{img:P+"demo.webp",title:"عنوان طويل جدًا لصورة من فعالية يكتبه المحرر من لوحة التحكم دون أن ينتبه لطوله حتى يتجاوز السطرين",date:"20 نوفمبر 2026",href:"#"}].concat(ROWS.slice(1,4))};
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  window.sindbadMoments=function(rows){
    var reg=document.getElementById(ID),sec=reg&&reg.querySelector("section");if(!sec)return;
    if(!rows){var q=/[?&]moments=([\w]+)/.exec(location.search);rows=q&&TEST[q[1]]||ROWS.slice(0,4)}
    var grid=sec.querySelector(".tw-grid-cols-4,.v2x-moments"),head=grid.previousElementSibling,list=rows.slice(0,MAX),n=list.length;
    head.querySelector("h2").textContent="لحظات من السندباد";head.querySelector("p").textContent="صور من فعاليات الشركة ولقاءات الفرق.";
    /* more than four: «كل الصور», in the same link style as «كل الأخبار» */
    var all=head.querySelector(".v2x-all"),news=document.querySelector("#R16285274821165821928 a.tw-inline-flex.tw-font-semibold");
    if(rows.length>MAX&&!all&&news){all=news.cloneNode(true);all.classList.add("v2x-all");all.setAttribute("href","#");all.firstChild.textContent="كل الصور";head.appendChild(all)}
    if(all)all.hidden=rows.length<=MAX;
    var box=document.createElement("div");box.className="v2x-moments grid gap-3.5 grid-cols-[1.4fr_1fr_1fr] [grid-template-rows:200px_200px] max-[600px]:grid-cols-[1fr_1fr] max-[600px]:[grid-template-rows:200px_130px_130px] max-[600px]:gap-2.5 max-[600px]:[&_>_:first-child]:![grid-row:auto] max-[600px]:[&_>_:first-child]:[grid-column:1/-1] [direction:ltr] [&_>_*]:[direction:rtl] v2x-m-"+n;
    box.innerHTML=list.map(function(r){return '<a href="'+esc(r.href||"#")+'" class="v2x-m relative overflow-hidden text-white isolate min-h-[0] after:absolute after:top-0 after:right-0 after:bottom-0 after:left-0 after:z-[-1] after:[background:linear-gradient(to_top,rgba(4,28,33,.85),transparent_60%)] !rounded-[24px]"><img src="'+esc(r.img)+'" alt="" loading="lazy"><span><b title="'+esc(r.title)+'">'+esc(r.title)+"</b><small>"+esc(r.date||"")+"</small></span></a>"}).join("");
    grid.replaceWith(box);
    reg.hidden=!n;reg.classList.toggle("v2-nomoments",!n)};
  console.assert(TEST["9"].length===9&&TEST.long.length===4);
})();

/* ---------- «المستندات الأكثر استخدامًا» («أهم المستندات»), from data ----------
   On Live the region prints four document cards: a cover (the category colour over a photo, the file type, the title),
   a two-line summary, the category and the size. From the library they are rows: any number, a title or summary can
   be long, the summary or size can be missing. sindbadDocs(rows) redraws the cards from rows
   {title, desc, type, cat, color, size, img, href}, most used first, using Live's first card as the template.
   Four at most; the rest are behind «المكتبة كاملة». With no argument the page keeps its own cards, or takes a test set
   from the address: ?docs=0 | 1 | 2 | 3 | 9 | long.
   None hides the section; one lays the cover beside the words; two or three share the row.
   APEX: the region prints the same card per row and sets --v2-n and the classes below. */
(function(){
  var ID="R16285275111142821931",MAX=4,C0;
  var N=[["إدارة الوقت والأولويات","الكتب والمراجع","#6366F1"],["دليل الموظف","الموارد البشرية","#0A8BA0"],["لائحة الحضور والانصراف","اللوائح","#B07A4A"],["نموذج طلب إجازة","النماذج","#2E8B57"],["بروفايل الشركة","الهوية","#9CAA12"],["دليل المبيعات","المبيعات","#6366F1"],["سياسة السرية","اللوائح","#B07A4A"],["نموذج سلفة","النماذج","#2E8B57"],["الهيكل التنظيمي","الموارد البشرية","#0A8BA0"]];
  function mk(n){return N.slice(0,n).map(function(d,i){return {title:d[0],desc:"ملخص قصير للمستند رقم "+(i+1)+" يوضح محتواه ولمن هو.",type:"PDF",cat:d[1],color:d[2],size:(i+1)*640+" KB",href:"#"}})}
  var TEST={"0":[],"1":mk(1),"2":mk(2),"3":mk(3),"9":mk(9),
    "long":[{title:"دليل إجراءات متابعة التركيبات والصيانات وخدمة العملاء في جميع الفروع والمعارض",desc:"ملخص طويل جدًا يكتبه المحرر من لوحة التحكم دون أن ينتبه لطوله، فيه تفاصيل كثيرة عن محتوى المستند ولمن هو ومتى يُستخدم، ثم تفاصيل أخرى إضافية.",type:"DOCX",cat:"إعلانات الموارد البشرية والفروع",color:"#B07A4A",size:"33.8 MB",href:"#"},
            {title:"مستند من غير ملخص ولا حجم",desc:"",type:"PDF",cat:"الهوية",color:"#9CAA12",size:"",href:"#"}].concat(mk(2))};
  function card(r){var a=C0.cloneNode(true),cov=a.firstElementChild,sp=cov.querySelectorAll("span"),p=a.querySelector("p"),chips=a.querySelectorAll("p+div span");
    a.setAttribute("href",r.href||"#");
    var img=/url\(([^)]*)\)/.exec(cov.getAttribute("style")||""),c=r.color||"#0A8BA0";
    cov.style.backgroundImage="linear-gradient(165deg,"+c+"d9 0%,rgba(4,30,35,.88) 100%),url("+(r.img||(img?img[1]:""))+")"; /* a document without a photo keeps Live's */
    sp[0].textContent=r.type||"PDF";sp[1].textContent=r.title;sp[1].title=r.title;
    p.textContent=r.desc||"";p.hidden=!r.desc;
    chips[0].textContent=r.cat||"";chips[0].hidden=!r.cat;chips[0].style.background=c+"1c";chips[0].style.color=c;chips[0].title=r.cat||"";
    chips[1].textContent=r.size||"";chips[1].hidden=!r.size;
    return a}
  window.sindbadDocs=function(rows){
    var reg=document.getElementById(ID),grid=reg&&reg.querySelector('[class*="auto-fill"]');if(!grid||!(C0||grid.firstElementChild))return;
    if(!C0)C0=grid.firstElementChild.cloneNode(true);
    if(!rows){var q=/[?&]docs=([\w]+)/.exec(location.search);if(!q||!TEST[q[1]])return lead(reg,grid);rows=TEST[q[1]]}
    var list=rows.slice(0,MAX),n=list.length;
    reg.hidden=!n;reg.classList.toggle("v2-nodocs",!n);
    grid.textContent="";list.forEach(function(r){grid.appendChild(card(r))});
    grid.style.setProperty("--v2-n",n);lead(reg,grid)};
  /* Look (Mohamed 2026-11-29, out of four shown with a picker bar after «مش عجبانى» on Live's cards): «مستند بارز وقائمة»
     = the first pinned document large with its cover, the others as a list beside it. Dropped: Live's cards, one list, cards
     without photos. Built from the same rows as Live's cards (they stay in the page, hidden, as the template).
     One document: the large card alone, its cover beside its words. */
  var DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/></svg>',
      GO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',LEAD;
  function rowsOf(grid){return [].map.call(grid.children,function(a){var cov=a.firstElementChild,sp=cov.querySelectorAll("span"),ch=a.querySelectorAll("p+div span"),p=a.querySelector("p");
    return {href:a.getAttribute("href"),type:sp[0].textContent,title:sp[1].textContent,desc:p.hidden?"":p.textContent,cat:ch[0].hidden?"":ch[0].textContent,color:ch[0].style.color||"#0A8BA0",size:ch[1].hidden?"":ch[1].textContent,cover:cov.style.backgroundImage}})}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function meta(r){return [r.cat,r.size].filter(Boolean).map(esc).join(" · ")}
  function li(r){return '<a class="v2d-li grid grid-cols-[48px_minmax(0,1fr)_20px] gap-3.5 items-center px-4 py-3.5 rounded-[16px] text-inherit hover:[background:var(--sb-soft)] ltr:[&_>_svg]:[transform:scaleX(-1)] max-[600px]:px-2 max-[600px]:py-3 max-[600px]:gap-3" href="'+esc(r.href)+'" style="--c:'+r.color+'"><span class="v2d-fi relative w-12 h-14 rounded-[12px] grid place-items-center text-[var(--c)] [background:color-mix(in_srgb,var(--c)_14%,transparent)]">'+DOC+"<small>"+esc(r.type)+'</small></span><span class="v2d-tx grid min-w-0"><b title="'+esc(r.title)+'">'+esc(r.title)+"</b><em>"+meta(r)+"</em></span>"+GO+"</a>"}
  /* the section shows the documents the dashboard pins, in the pinned order, not the most opened ones (Mohamed
     2026-11-29: «المستندات الأكثر استخدامًا خليها المثبته»). The first pinned one is the large card.
     APEX: the library's «تثبيت في الرئيسية» flag and its order. */
  function lead(reg,grid){var rows=rowsOf(grid);if(!LEAD){LEAD=document.createElement("div");grid.parentNode.insertBefore(LEAD,grid.nextSibling)}
    var h2=reg.querySelector("h2");if(h2)h2.textContent="المستندات المثبّتة";
    grid.hidden=true;if(!rows.length){LEAD.innerHTML="";return}
    var c=grid.firstElementChild.className,n=rows.length;
    function big(f){return '<a class="'+c+' v2d-big text-inherit min-[601px]:[.v2d-lead-1_&]:flex-row !rounded-[24px] !border-t !border-solid !border-[var(--sb-line)] !border-r !border-b !border-l" href="'+esc(f.href)+'"><span class="v2d-bc flex flex-col justify-between min-h-[220px] p-5 text-white [background-size:cover] [background-position:center] min-[601px]:[.v2d-lead-1_&]:[flex:0_0_min(46%,520px)] max-[600px]:min-h-[180px]" style="background-image:'+f.cover+'"><small>'+esc(f.type)+'</small><b title="'+esc(f.title)+'">'+esc(f.title)+'</b></span><span class="v2d-fb flex flex-col gap-2 pb-[18px] pt-4 px-[18px] flex-1 min-[601px]:[.v2d-lead-1_&]:justify-center min-[601px]:[.v2d-lead-1_&]:px-7 min-[601px]:[.v2d-lead-1_&]:py-6">'+(f.desc?"<p>"+esc(f.desc)+"</p>":"")+"<em>"+meta(f)+"</em></span></a>"}
    LEAD.className="v2d-lead grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[22px] max-md:grid-cols-[minmax(0,1fr)]"+(n<3?" v2d-lead-"+n:"");
    /* two: a list of one beside the large card was mostly empty, so both are large */
    LEAD.innerHTML=n<3?rows.map(big).join(""):big(rows[0])+'<div class="'+c+' v2d-side p-2.5 justify-center max-[600px]:p-1.5 !rounded-[24px] !border-t !border-solid !border-[var(--sb-line)] !border-r !border-b !border-l">'+rows.slice(1).map(li).join("")+"</div>"}
  console.assert(mk(9).slice(0,MAX).length===4&&TEST.long.length===4);
})();
