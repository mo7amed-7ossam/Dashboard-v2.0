/* Home, corrected copy (v2/home-fixed.html): the fixes that need the page's data, on top of home-v2.js.
   1 · the photos section reused two pictures the page already shows (the hero's team, the national day photo of the
       lead story): it gets pictures of its own. Mohamed 2026-11-29 found the stand-ins «مش حلوه» and asked for Canva;
       Canva gave posters and ran out of credit, so GPT made these four (tasks/home-harmony-2026-11-29/MOMENTS_*.md).
   2 · the documents took their category colours from the data, and one is indigo (#6366F1), outside the brand. A colour
       outside the brand palette falls back to sea. APEX: the library categories pick from the brand palette only. */
(function(){
  var P="static/";
  /* each moment is an album (Mohamed 2026-11-29): a photo opens its album page, and with more than four «كل الصور»
     opens the albums page. The same six albums as moments-v2.js, newest first */
  if(!/[?&]moments=/.test(location.search)&&window.sindbadMoments){
    sindbadMoments([[6,"moment_national_day.jpg","احتفال اليوم الوطني","26 نوفمبر 2026"],[5,"moment_sales_meeting.jpg","لقاء فريق المبيعات","20 نوفمبر 2026"],[4,"moment_showroom_opening.jpg","افتتاح صالة العرض الجديدة","14 نوفمبر 2026"],[3,"moment_workshop.jpg","ورشة خدمة العملاء","6 نوفمبر 2026"],[2,"news_gen_87.jpg","إطلاق البوابة الداخلية","5 نوفمبر 2026"],[1,"news_gen_147.jpg","فريق التركيبات في الميدان","28 أكتوبر 2026"]]
      .map(function(r){return {img:P+r[1],title:r[2],date:r[3],href:"album.html?a="+r[0]}}));
    var all=document.querySelector("#R16285275076663821930 .v2x-all");if(all)all.setAttribute("href","moments.html")}
  /* brand: sea, aqua, lime, charcoal; the portal's petrol and bronze; and the greens already used for categories */
  var BRAND=["10, 139, 160","112, 205, 221","207, 221, 40","56, 56, 55","8, 52, 59","176, 122, 74","156, 170, 18","46, 139, 87"];
  function off(rgb){return BRAND.indexOf(rgb)<0}
  [].forEach.call(document.querySelectorAll("#R16285275111142821931 [style]"),function(e){
    e.setAttribute("style",e.getAttribute("style").replace(/rgba?\((\d+), (\d+), (\d+)/g,function(m,r,g,b){var k=r+", "+g+", "+b;return off(k)&&k!=="4, 30, 35"&&k!=="255, 255, 255"?m.replace(k,"10, 139, 160"):m})
      .replace(/#6366F1/gi,"#0A8BA0"))});
  console.assert(!off("10, 139, 160")&&off("99, 102, 241"));
})();
