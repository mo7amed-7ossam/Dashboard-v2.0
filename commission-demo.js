/* Commission maths for the two prototypes (portal/commissions.html and commissions.html), 2026-12-24.
   Rules: tasks/2026-12-24-commissions/RULES.md. Demo data only: every name and number here is invented. */
(function(w){
  var TIERS=[[0,0],[.75,.005],[.9,.0075],[1,.01],[1.25,.015]];
  function tier(a){var i=0;TIERS.forEach(function(t,k){if(a>=t[0])i=k});return i}
  /* the tier is picked on the exact ratio, never on the rounded one shown */
  function rate(a,prev){var i=tier(a);return i===4&&prev<.75?.01:TIERS[i][1]}
  /* m: {target, prev, listed, signed, listValue, contracts:[{v, off (old client not listed), fresh (new client within 7 days)}]} */
  function calc(m){
    var sales=m.contracts.reduce(function(s,c){return s+c.v},0),a=sales/m.target,r=rate(a,m.prev),base=sales*r;
    var cut=m.contracts.reduce(function(s,c){return s+(c.off?c.v*r*.1:0)},0);
    var hit=m.listed?m.signed/m.listed:0,b=m.listValue>m.target?(hit>=1?.1:hit>=.8?.05:0):0,bonus=(base-cut)*b;
    var fresh=a>=1?m.contracts.reduce(function(s,c){return s+(c.fresh?c.v*r*.05:0)},0):0;
    return {sales:sales,a:a,tier:tier(a),rate:r,capped:tier(a)===4&&r===.01,base:base,cut:cut,hit:hit,b:b,bonus:bonus,fresh:fresh,total:base-cut+bonus+fresh};
  }
  function f(n,d){return Number(n).toLocaleString("en-US",{minimumFractionDigits:d||0,maximumFractionDigits:d||0})}
  function money(n){return f(n,3)}
  function pct(x){return f(Math.floor(x*1000+1e-9)/10,1).replace(".0","")+"%"} /* rounds down, so 99.96% never reads 100% */
  function rt(r){return (r*100).toFixed(2).replace(/0$/,"").replace(/\.0$/,"")+"%"}
  /* the policy's own examples */
  function ex(t,v,p){return Math.round(calc({target:t,prev:p,contracts:[{v:v}]}).total)}
  console.assert(ex(28700,33000,1)===330&&ex(28700,37000,.7)===370&&ex(28700,37000,1)===555&&ex(28700,20000,1)===0,"policy examples 2, 3, 11");
  console.assert(Math.abs(calc({target:30000,prev:1,listed:5,signed:5,listValue:31000,contracts:[{v:26000},{v:4000,off:1}]}).total-325.6)<1e-6,"policy example 6");
  /* a percentage inside an Arabic sentence flips to «%80»: isolate it */
  function iso(el){var t,k=document.createTreeWalker(el,4);while(t=k.nextNode())if(/\d%/.test(t.data)&&!t.parentNode.closest("bdi,.n"))t.data=t.data.replace(/\d+(\.\d+)?%/g,"\u2066$&\u2069")}
  w.COMM={iso:iso,calc:calc,TIERS:TIERS,tier:tier,f:f,money:money,pct:pct,rt:rt};
})(window);
