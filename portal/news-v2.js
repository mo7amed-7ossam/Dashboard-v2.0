/* News page v2 (Live /news, page 14). The Live markup and look are kept; what changes:
   - the stories are drawn from data: window.sindbadNewsPage(rows), rows {id, title, body, tag, cat, color, date, img,
     ack, feat}, newest first; the first is the featured one. Test sets from the address: ?news=0 | 1 | 2 | 5 | long | cats.
     None shows an empty state; a category with nothing in it shows a line under the tabs instead of a blank grid.
   - the category tabs are drawn from the categories the stories have; with one category they are not shown.
   - every picture is 3:2 (Mohamed 2026-11-28: «ابعاد صور الاخبار لازم تتوحد»), the stories that have one use the photo
     GPT made for them, and a story that asks for an acknowledgement says so («مطلوب تأكيد الاطلاع» / «تم الاطلاع»).
   APEX: the region prints the same article per row; the acknowledgement flag and the employee's own acknowledgement
   come with the row. Live's pictures are not changed. */
(function(){
  var grid=document.querySelector('[data-sb="news-grid"]'),tabs=document.querySelector('[data-sb="news-tabs"]');if(!grid)return;
  var wrap=grid.querySelector("div"),arts=[].slice.call(wrap.querySelectorAll("article"));if(!arts.length)return;
  var F0=arts.filter(function(a){return a.dataset.feat==="true"})[0]||arts[0],S0=arts.filter(function(a){return a.dataset.feat!=="true"})[0]||arts[0];
  F0=F0.cloneNode(true);S0=S0.cloneNode(true);
  var GEN=[127,147,107,87],ACKS={127:"required",147:"required",107:"done"},
      /* the dashboard v2 form has «رابط مع الخبر (اختياري)» and «نص زر الرابط» (default «فتح الرابط»); mockup: one story has one */
      LINKS={107:["https://mail.zoho.com","الدخول إلى Zoho Mail"]},
      ACK_REQ='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>مطلوب تأكيد الاطلاع',
      ACK_DONE='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>تم الاطلاع';
  function nid(a){var m=/^n(\d+)$/.exec(a.dataset.news||"");return m?+m[1]:null}
  /* the page's own stories, read back as rows */
  var PAGE=arts.map(function(a){var id=nid(a),row=a.lastElementChild.firstElementChild,sp=row.querySelectorAll("span"),body=a.querySelector("[data-body]");
    return {id:id,title:a.querySelector("h3").textContent,body:body?body.textContent:a.querySelector("p").textContent,tag:sp[0].textContent,cat:a.dataset.cat,
      color:sp[0].style.color||"",date:sp[sp.length-1].textContent,img:GEN.indexOf(id)>=0?"static/news_gen_"+id+".jpg":a.querySelector("img").getAttribute("src"),
      ack:ACKS[id],link:(LINKS[id]||[])[0],linkText:(LINKS[id]||[])[1]}});
  function test(n){var t=["إعلان إداري بشأن إجازة اليوم الوطني","تعميم بضوابط متابعة التركيبات","الانتقال إلى منصة البريد الجديدة","فعّل إشعارات البوابة","افتتاح فرع جديد في صلالة","تحديث لائحة الحضور والانصراف","دورة تدريبية لفريق المبيعات","نتائج الربع الثالث"];
    return t.slice(0,n).map(function(x,i){var p=PAGE[i%PAGE.length];return {id:900+i,title:x,body:"نص تمهيدي قصير للخبر رقم "+(i+1)+" يوضح ما فيه في سطرين.",tag:"عام",cat:"general",color:"#0A8BA0",date:(25-i)+" نوفمبر 2026",img:p.img}})}
  var TEST={"0":[],"1":test(1),"2":test(2),"5":test(5),
    "long":[{id:990,title:"عنوان خبر طويل جدًا يكتبه المحرر من لوحة التحكم دون أن ينتبه لطوله حتى يتجاوز السطرين والثلاثة ويستمر بعد ذلك بكلمات أخرى كثيرة لا تنتهي",body:"تمهيد طويل كذلك فيه تفاصيل كثيرة عن القرار وموعد تطبيقه والفروع المشمولة به والجهة التي يراجعها الموظف عند الحاجة، ثم تفاصيل أخرى إضافية.",tag:"إعلانات الموارد البشرية والفروع",cat:"hr",color:"#B07A4A",date:"25 نوفمبر 2026",img:PAGE[0].img,ack:"required"}].concat(test(3)),
    "cats":test(4).map(function(r,i){if(i%2){r.tag="الموارد البشرية";r.cat="hr";r.color="#B07A4A"}return r}).concat([{id:999,title:"تعميم من إدارة المبيعات",body:"تمهيد قصير.",tag:"المبيعات",cat:"sales",color:"#6366F1",date:"10 نوفمبر 2026",img:PAGE[1].img}])};
  console.assert(TEST["5"].length===5&&TEST.cats.some(function(r){return r.cat==="hr"}));

  function fill(a,r,feat){var row=a.lastElementChild.firstElementChild,sp=row.querySelectorAll("span"),tag=sp[0],date=sp[sp.length-1],p=a.querySelector("p"),body=a.querySelector("[data-body]");
    a.dataset.news="n"+r.id;a.dataset.cat=r.cat||"general";a.dataset.feat=String(!!feat);
    a.querySelector("img").setAttribute("src",r.img||"");
    tag.textContent=r.tag||"";tag.hidden=!r.tag;if(r.color){tag.style.color=r.color;tag.style.background=r.color+"1a"}
    date.textContent=r.date||"";
    a.querySelector("h3").textContent=r.title;a.querySelector("h3").title=r.title;
    if(p){p.textContent=(r.body||"").slice(0,300);p.hidden=!r.body}
    if(body)body.textContent=r.body||"";
    [].forEach.call(row.querySelectorAll(".v2n-ack"),function(k){k.remove()});
    if(r.ack==="required"||r.ack==="done"){var k=document.createElement("span");k.className="v2n-ack v2n-ack-"+r.ack;k.innerHTML=r.ack==="done"?ACK_DONE:ACK_REQ;row.appendChild(k)}
    return a}

  var EMPTY=document.createElement("p");EMPTY.className="v2np-empty",
      NONE="لا توجد أخبار بعد. ستظهر هنا قرارات الإدارة وإعلانات الموارد البشرية فور نشرها.";
  function filter(cat){var any=false;
    if(!wrap.querySelector("article")){EMPTY.textContent=NONE;EMPTY.hidden=false;return} /* no stories at all: that message, not the category one */
    [].forEach.call(wrap.querySelectorAll("article"),function(a){var on=cat==="all"||a.dataset.cat===cat;a.hidden=!on;if(on)any=true});
    EMPTY.textContent="لا توجد أخبار في هذا التصنيف بعد.";EMPTY.hidden=any;
    if(tabs)[].forEach.call(tabs.querySelectorAll("[role=tab]"),function(b){b.setAttribute("aria-selected",String(b.dataset.cat===cat))})}

  window.sindbadNewsPage=function(rows){
    if(!rows){var q=/[?&]news=([\w]+)/.exec(location.search);rows=q&&TEST[q[1]]||PAGE}
    wrap.textContent="";
    rows.forEach(function(r,i){wrap.appendChild(fill((i?S0:F0).cloneNode(true),r,!i))});
    grid.classList.toggle("v2np-none",!rows.length);
    EMPTY.textContent=NONE;EMPTY.hidden=!!rows.length;
    if(!EMPTY.parentNode)grid.appendChild(EMPTY);
    /* tabs from the categories the stories have; with one category or none there is nothing to choose */
    if(tabs){var list=tabs.querySelector("[role=tablist]"),b0=list.querySelector("[role=tab]"),cats=[];
      rows.forEach(function(r){if(r.cat&&!cats.some(function(c){return c[0]===r.cat}))cats.push([r.cat,r.tag||r.cat])});
      [].slice.call(list.querySelectorAll("[role=tab]")).forEach(function(b){if(b!==b0)b.remove()});
      b0.dataset.cat="all";b0.textContent="الكل";
      cats.forEach(function(c){var b=b0.cloneNode(true);b.dataset.cat=c[0];b.textContent=c[1];list.appendChild(b)});
      tabs.hidden=cats.length<2;filter("all")}};
  if(tabs)tabs.addEventListener("click",function(e){var b=e.target.closest("[role=tab]");if(b)filter(b.dataset.cat)});
  /* Reading happens on this page (Mohamed 2026-11-28: «عايز صفحة الاخبار هى هى صفحة القراءه»). Live opens a separate
     story page (f?p=89940:17); here a press on a story swaps the cards for the story in full, with the other stories
     beside it and a way back. The address carries the story (#n147) so it can be shared and the back button works.
     APEX: the region shows one story when the page item holds its id; the acknowledgement button calls a process. */
  var R=document.createElement("section");R.className="sb v2nr"; /* .sb is what gives Live's font and colours; without it the story was black system-ui text */R.hidden=true;R.setAttribute("aria-label","قراءة الخبر");
  R.innerHTML='<div class="v2nr-in">'+
    '<div class="v2nr-grid"><article class="v2nr-main"><header class="v2nr-head"><div class="v2nr-meta"></div><h2></h2></header><figure><img alt=""></figure><div class="v2nr-body"></div><footer class="v2nr-foot"><div class="v2nr-ack" hidden></div><div class="v2nr-sh"><strong>شارك الخبر</strong><a class="v2nr-ic" data-sh="wa" target="_blank" rel="noopener noreferrer" aria-label="واتساب" title="واتساب"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.5 8.2c.5 2.8 2.3 4.7 5.2 5.7l1.4-1.4 2 1c-.2 1.3-1.1 2-2.3 2-3.7-.4-7.2-3.9-7.6-7.6 0-1.2.7-2.1 2-2.3l1 2-1.7 1.6Z"/></svg></a><button type="button" class="v2nr-ic" data-sh="copy" aria-label="نسخ الرابط" title="نسخ الرابط"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg></button><button type="button" class="v2nr-ic" data-sh="native" aria-label="مشاركة" title="مشاركة"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2m-6.6 7 6.6 4.2"/></svg></button><span class="v2nr-st" role="status" aria-live="polite"></span></div><div class="v2nr-acts"></div></footer></article>'+
    '<aside class="v2nr-more"><h3>أخبار أخرى</h3><ul></ul></aside></div></div>';
  grid.parentNode.insertBefore(R,grid);
  /* The headline and its chips sit on the picture (Mohamed 2026-11-28: «حطهم فوق الصوره او تحتها», «بالعنوان كمان», then
     «على الصورة»; «تحت الصورة» was shown beside it and dropped). Moved once: open() refills them in place. */
  R.querySelector(".v2nr-main figure").appendChild(R.querySelector(".v2nr-head"));R.dataset.meta="on";
  /* Look (Mohamed 2026-11-28): the layout kept («التقسيمه الحاليه تمام»), the story on a soft card («بطاقات هادئه تمام»),
     the other stories beside it without one («بس عمود الاخبار يبقى من غير»). Two other looks (magazine, brand band)
     were shown with a picker bar and dropped. */
  var CUR=PAGE,TODAY="28 نوفمبر 2026";
  /* reading time, from the word count at about 180 Arabic words a minute */
  function mins(t){var n=Math.max(1,Math.round(((t||"").trim().split(/\s+/).length)/180));return n===1?"دقيقة قراءة":n===2?"دقيقتان للقراءة":n<=10?n+" دقائق للقراءة":n+" دقيقة للقراءة"}
  console.assert(mins("a b")==="دقيقة قراءة"&&mins(Array(400).join("x "))==="دقيقتان للقراءة");
  function chips(r){var h='<span class="v2nr-tag"></span><span class="v2nr-date"></span><span class="v2nr-time">'+mins(r.body)+"</span>";return h+(r.ack==="required"?'<span class="v2n-ack v2n-ack-required">'+ACK_REQ+"</span>":r.ack==="done"?'<span class="v2n-ack v2n-ack-done">'+ACK_DONE+"</span>":"")}
  function open(id,push,stay){var r=CUR.filter(function(x){return x.id===id})[0];if(!r)return close();
    R.querySelector("img").src=r.img||"";
    var m=R.querySelector(".v2nr-meta");m.innerHTML=chips(r);m.querySelector(".v2nr-tag").textContent=r.tag||"";m.querySelector(".v2nr-tag").hidden=!r.tag;
    if(r.color){m.querySelector(".v2nr-tag").style.color=r.color;m.querySelector(".v2nr-tag").style.background=r.color+"1a"}
    m.querySelector(".v2nr-date").textContent=r.date||"";
    R.querySelector("h2").textContent=r.title;
    /* the body as paragraphs: Live keeps the editor's blank lines */
    var b=R.querySelector(".v2nr-body");b.textContent="";(r.body||"").split(/\n\s*\n/).forEach(function(t){t=t.trim();if(t){var p=document.createElement("p");p.textContent=t;b.appendChild(p)}});
    /* the story's own link, then sharing (Live page 18 makes the WhatsApp preview: cover and title) */
    var acts=R.querySelector(".v2nr-acts");acts.textContent="";
    if(r.link){var L=document.createElement("a");L.className="v2nr-link";L.href=r.link;L.target="_blank";L.rel="noopener";L.textContent=r.linkText||"فتح الرابط";acts.appendChild(L)}
    /* the share row and «الرجوع للأخبار» are Live's (page 17, nav «إجراءات الخبر»): WhatsApp, copy the link, the phone's
       own share sheet, and a status line. Live's «الرجوع للأخبار» was dropped (Mohamed 2026-11-28: «مش منطقى ملوش استخدام»)
       and the share row took its place at the end of the row. Mockup: the link is this page's address; APEX: page 18's share link. */
    R.querySelector('[data-sh="wa"]').href="https://api.whatsapp.com/send?text="+encodeURIComponent(r.title+" — "+location.href.split("#")[0]+"#n"+id);
    R.querySelector(".v2nr-st").textContent="";
    var k=R.querySelector(".v2nr-ack");k.hidden=!r.ack;
    /* one button in the footer row, no box (Mohamed 2026-11-28: «حط زر الاطلاع بطريقه ابسط»); the chip at the top already
       says the story needs it. Done: the same place says so */
    if(r.ack==="required")k.innerHTML='<button type="button" aria-label="تأكيد الاطلاع على الخبر">'+ACK_DONE.replace("تم الاطلاع","اطّلعت")+"</button>";
    else if(r.ack==="done")k.innerHTML='<p class="v2nr-done">'+ACK_DONE.replace("تم الاطلاع","تم تأكيد اطّلاعك")+"</p>";
    var ul=R.querySelector(".v2nr-more ul");ul.textContent="";
    CUR.filter(function(x){return x.id!==id}).forEach(function(x){var li=document.createElement("li");
      /* a few details per story (Mohamed 2026-11-28: «محتاج يبقى فيه شوية تفاصيل»): its category and whether it asks for
         an acknowledgement, the title, the first line of the text, then date and reading time */
      li.innerHTML='<button type="button"><img alt=""><span><i class="v2nr-mt"><em class="v2nr-tag"></em></i><b></b><span class="v2nr-ex"></span><small></small></span></button>';li.querySelector("button").dataset.id=x.id;
      li.querySelector("img").src=x.img||"";li.querySelector("b").textContent=x.title;
      var tg=li.querySelector(".v2nr-tag");tg.textContent=x.tag||"";tg.hidden=!x.tag;if(x.color){tg.style.color=x.color;tg.style.background=x.color+"1a"}
      if(x.ack==="required"||x.ack==="done")li.querySelector(".v2nr-mt").insertAdjacentHTML("beforeend",'<em class="v2n-ack v2n-ack-'+x.ack+'">'+(x.ack==="done"?ACK_DONE:ACK_REQ.replace("مطلوب تأكيد الاطلاع","مطلوب اطّلاعك"))+"</em>");
      li.querySelector(".v2nr-ex").textContent=(x.body||"").split(String.fromCharCode(10))[0];
      li.querySelector("small").textContent=(x.date?x.date+" · ":"")+mins(x.body);ul.appendChild(li)});
    R.querySelector(".v2nr-more h3").textContent="أخبار أخرى ("+ul.children.length+")";
    R.querySelector(".v2nr-more").hidden=!ul.children.length;
    R.dataset.id=id;R.hidden=false;grid.hidden=true;if(tabs)tabs.dataset.read="1";
    if(push!==false)history.pushState({n:id},"","#n"+id);
    if(!stay){R.scrollIntoView({block:"start"});window.scrollBy(0,-90)}}
  function close(push){R.hidden=true;grid.hidden=false;if(tabs)delete tabs.dataset.read;
    if(push!==false&&location.hash)history.pushState({},"",location.pathname+location.search);
    grid.scrollIntoView({block:"start"});window.scrollBy(0,-150)}
  function pick(e){var a=e.target.closest("article");if(!a)return;if(e.type==="keydown"&&e.key!=="Enter")return;
    e.preventDefault();e.stopImmediatePropagation(); /* before Live's own handler, which would leave for the story page */
    open(+a.dataset.news.slice(1))}
  grid.addEventListener("click",pick,true);grid.addEventListener("keydown",pick,true);
  R.addEventListener("click",function(e){
    var o=e.target.closest(".v2nr-more button");if(o)return open(+o.dataset.id);
    var sh=e.target.closest("[data-sh]"),st=R.querySelector(".v2nr-st"),u=location.href,t=R.querySelector("h2").textContent;
    if(sh&&sh.dataset.sh==="copy"){if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){st.textContent="تم نسخ الرابط"},function(){st.textContent="تعذّر نسخ الرابط"});return}
    if(sh&&sh.dataset.sh==="native"){if(navigator.share)navigator.share({title:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){st.textContent="تم نسخ الرابط"});return}
    if(e.target.closest(".v2nr-ack button")){var id=+R.dataset.id,r=CUR.filter(function(x){return x.id===id})[0];r.ack="done"; /* mockup: not saved */
      var card=wrap.querySelector('[data-news="n'+id+'"]');if(card)fill(card,r,card.dataset.feat==="true");open(id,false,true); /* stays where it is: the button is at the end of the story */if(window.sbToast)sbToast("تم تأكيد اطّلاعك")}});
  window.addEventListener("popstate",function(){var m=/^#n(\d+)$/.exec(location.hash);if(m)open(+m[1],false);else close(false)});
  var SET=window.sindbadNewsPage;window.sindbadNewsPage=function(rows){SET(rows);if(!rows){var q=/[?&]news=([\w]+)/.exec(location.search);CUR=q&&TEST[q[1]]||PAGE}else CUR=rows};
  CUR=(function(){var q=/[?&]news=([\w]+)/.exec(location.search);return q&&TEST[q[1]]||PAGE})();
  /* the page opens on the featured story (Mohamed 2026-11-28: «صفحة الاخبار تلقائيا بتعرض الخبر الرئيسي لحد متختار خبر
     بعينه فى اللينك»); a link with #n<id> opens that story instead. «كل الأخبار» still shows every card.
     Opened in place, without scrolling: the page header stays in view. APEX: the page item defaults to the featured id. */
  var h0=/^#n(\d+)$/.exec(location.hash);if(h0)open(+h0[1],false);else if(CUR.length)open(CUR[0].id,false,true);
  window.sindbadNewsPage();
})();
