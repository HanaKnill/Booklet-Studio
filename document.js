/* Pure document generation, independent of the editor and storage. */
(function(root){
  function expand(doc){const byId=new Map(doc.templates.map(t=>[t.id,t])),out=[];for(const q of doc.sequence){const ids=q.type==='page'?[q.id]:q.ids;const n=q.type==='page'?1:Math.max(1,Math.min(52,Number(q.n)||1));for(let r=1;r<=n;r++)for(const id of ids){const t=byId.get(id);if(t)out.push({t,r});}}return out;}
  function dimensions(design){const [w,h]=({letter:[8.5,11],legal:[8.5,14],ledger:[11,17]})[design.paper]||[8.5,11];const half=design.layout==='half';return {w:half?h:w,h:half?w:h,pw:half?h/2:w/2,ph:half?w:h/2,half};}
  root.BookletDocument={expand,dimensions};
})(globalThis);
