/* «لحظات من السندباد»: the albums page («كل الصور», v2/moments.html) and one album (v2/album.html?a=<id>).
   Mohamed 2026-11-29: each moment is an album; a press on it opens its own page; more than four on the home lead to
   «كل الصور»; every employee sees them; who adds them is settled with the dashboard's permissions later.
   Data: rows {id, title, date, cover, photos:[src]}, newest first. Mockup: photos GPT made (one cover and four more per album for the first four albums, 2026-11-29: «اعمل مجموعه
   من الصور كدا نجربهم») plus pictures already in the project for the last two, invented titles and dates. Test sets from the address: ?albums=0 | 1 | long (both pages),
   ?a=<id> (album page; an unknown id says so).
   APEX: an albums table (title AR/EN, date, cover, status) and a photos table (album, image BLOB + thumbnail, order);
   the album page reads :P_ALBUM_ID; the images go through an image process the way news covers do. */
(function(){
  var sec=document.querySelector('[data-sb="moments"]');if(!sec)return;
  var P="static/",
      M=function(f){return P+f};
  var ALBUMS=[
    {id:6,title:"احتفال اليوم الوطني",date:"26 نوفمبر 2026",photos:["moment_national_day.jpg","album6_1.jpg","album6_2.jpg","album6_3.jpg","album6_4.jpg"].map(M)},
    {id:5,title:"لقاء فريق المبيعات",date:"20 نوفمبر 2026",photos:["moment_sales_meeting.jpg","album5_1.jpg","album5_2.jpg","album5_3.jpg","album5_4.jpg"].map(M)},
    {id:4,title:"افتتاح صالة العرض الجديدة",date:"14 نوفمبر 2026",photos:["moment_showroom_opening.jpg","album4_1.jpg","album4_2.jpg","album4_3.jpg","album4_4.jpg"].map(M)},
    {id:3,title:"ورشة خدمة العملاء",date:"6 نوفمبر 2026",photos:["moment_workshop.jpg","album3_1.jpg","album3_2.jpg","album3_3.jpg","album3_4.jpg"].map(M)},
    {id:2,title:"إطلاق البوابة الداخلية",date:"5 نوفمبر 2026",photos:["news_gen_87.jpg","banner-systems.webp","workspace.webp","news_gen_107.jpg","moment_workshop.jpg"].map(M)},
    {id:1,title:"فريق التركيبات في الميدان",date:"28 أكتوبر 2026",photos:["news_gen_147.jpg","kitchen.jpg","moment_sales_meeting.jpg"].map(M)}];
  ALBUMS.forEach(function(a){a.cover=a.photos[0]});
  var TEST={"0":[],"1":ALBUMS.slice(0,1),
    "long":[{id:9,title:"عنوان ألبوم طويل جدًا يكتبه المحرر من لوحة التحكم دون أن ينتبه لطوله حتى يتجاوز السطرين في البطاقة",date:"1 ديسمبر 2026",photos:ALBUMS[2].photos.concat(ALBUMS[1].photos,ALBUMS[0].photos)}].concat(ALBUMS.slice(0,2))};
  TEST.long[0].cover=TEST.long[0].photos[0];
  var q=/[?&]albums=([\w]+)/.exec(location.search),LIST=q&&TEST[q[1]]||ALBUMS;
  window.SB_ALBUMS=ALBUMS; /* the home reads the same list in the mockup */

  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function count(n){return n===1?"صورة واحدة":n===2?"صورتان":n<=10?n+" صور":n+" صورة"}
  console.assert(count(1)==="صورة واحدة"&&count(2)==="صورتان"&&count(7)==="7 صور"&&count(24)==="24 صورة");
  var IC={img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.5 8.2c.5 2.8 2.3 4.7 5.2 5.7l1.4-1.4 2 1c-.2 1.3-1.1 2-2.3 2-3.7-.4-7.2-3.9-7.6-7.6 0-1.2.7-2.1 2-2.3l1 2-1.7 1.6Z"/></svg>',
    copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>'};

  /* ---------- «كل الصور»: every album, newest first ---------- */
  function all(){document.title="لحظات من السندباد";
    if(!LIST.length){sec.innerHTML='<p class="v2m-empty">لا توجد ألبومات بعد. ستظهر هنا صور فعاليات الشركة فور نشرها.</p>';return}
    sec.innerHTML='<div class="v2m-grid v2m-n'+Math.min(LIST.length,3)+'">'+LIST.map(function(a){
      return '<a class="v2m-card" href="album.html?a='+a.id+'"><span class="v2m-cov"><img src="'+esc(a.cover)+'" alt="" loading="lazy"><em>'+IC.img+count(a.photos.length)+'</em></span><span class="v2m-bd"><b title="'+esc(a.title)+'">'+esc(a.title)+"</b><small>"+esc(a.date)+"</small></span></a>"}).join("")+"</div>"}

  /* ---------- one album: its title, date and count, the photos, a viewer ---------- */
  function album(){
    var id=+((/[?&]a=(\d+)/.exec(location.search)||[])[1]||(LIST[0]&&LIST[0].id)),a=LIST.filter(function(x){return x.id===id})[0];
    var head=document.querySelector("h1");
    if(!a){sec.innerHTML='<p class="v2m-empty">هذا الألبوم غير موجود أو أُزيل. <a href="moments.html">كل الصور</a></p>';return}
    head.textContent=a.title;document.title=a.title+" — لحظات من السندباد";head.nextElementSibling.textContent=a.date+" · "+count(a.photos.length);
    /* the breadcrumb: الرئيسية / لحظات من السندباد (a link now) / the album */
    var crumb=[].filter.call(head.closest("section").querySelectorAll("span"),function(x){return x.textContent==="لحظات من السندباد"})[0];
    if(crumb)crumb.outerHTML='<a href="moments.html">لحظات من السندباد</a><span>/</span><span>'+esc(a.title)+"</span>";
    var others=ALBUMS.filter(function(x){return x.id!==a.id}).slice(0,3);
    sec.innerHTML='<div class="v2m-bar"><a class="v2m-back" href="moments.html">'+IC.back+'كل الصور</a><div class="v2m-sh"><strong>شارك الألبوم</strong>'+
        '<a class="v2m-ic" target="_blank" rel="noopener noreferrer" href="https://api.whatsapp.com/send?text='+encodeURIComponent(a.title+" — "+location.href)+'" aria-label="واتساب" title="واتساب">'+IC.wa+'</a>'+
        '<button type="button" class="v2m-ic" data-copy aria-label="نسخ الرابط" title="نسخ الرابط">'+IC.copy+'</button><span class="v2m-st" role="status" aria-live="polite"></span></div></div>'+
      '<div class="v2m-photos v2m-p'+Math.min(a.photos.length,5)+'">'+a.photos.map(function(p,i){return '<button type="button" class="v2m-ph" data-i="'+i+'" aria-label="الصورة '+(i+1)+' من '+a.photos.length+'"><img src="'+esc(p)+'" alt="" loading="lazy"></button>'}).join("")+"</div>"+
      (others.length?'<div class="v2m-more"><h2>ألبومات أخرى</h2><div class="v2m-grid v2m-n3">'+others.map(function(o){return '<a class="v2m-card" href="album.html?a='+o.id+'"><span class="v2m-cov"><img src="'+esc(o.cover)+'" alt="" loading="lazy"><em>'+IC.img+count(o.photos.length)+'</em></span><span class="v2m-bd"><b>'+esc(o.title)+"</b><small>"+esc(o.date)+"</small></span></a>"}).join("")+"</div></div>":"");
    var n=a.photos.length,rest=(n+3)%4;
    if(n>=5&&rest){var last=sec.querySelector(".v2m-photos").lastElementChild;last.classList.add("v2m-fill");last.style.setProperty("--span",4-rest+1)}
    /* the viewer: one photo large, previous / next, the count, Esc and the arrow keys */
    var V=document.createElement("dialog");V.className="v2m-view";V.setAttribute("aria-label",a.title);
    V.innerHTML='<div class="v2m-vt"><span data-n></span><button type="button" data-x aria-label="إغلاق">'+IC.x+'</button></div><img alt=""><button type="button" class="v2m-nav" data-d="-1" aria-label="السابقة">'+IC.prev+'</button><button type="button" class="v2m-nav" data-d="1" aria-label="التالية">'+IC.next+"</button>";
    document.body.appendChild(V);var cur=0;
    function show(i){cur=(i+a.photos.length)%a.photos.length;V.querySelector("img").src=a.photos[cur];V.querySelector("[data-n]").textContent=(cur+1)+" من "+a.photos.length}
    sec.addEventListener("click",function(e){var b=e.target.closest(".v2m-ph");if(b){show(+b.dataset.i);V.showModal();return}
      if(e.target.closest("[data-copy]")){var st=sec.querySelector(".v2m-st");if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){st.textContent="تم نسخ الرابط"},function(){st.textContent="تعذّر نسخ الرابط"})}});
    V.addEventListener("click",function(e){var d=e.target.closest("[data-d]");if(d)return show(cur+(+d.dataset.d)*(document.dir==="rtl"?1:1));if(e.target.closest("[data-x]")||e.target===V)V.close()});
    V.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(cur+1);if(e.key==="ArrowRight")show(cur-1)}); /* RTL: left is next */
  }
  if(sec.dataset.mode==="album")album();else all();
})();
