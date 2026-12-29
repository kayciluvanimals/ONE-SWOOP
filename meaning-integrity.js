/* ONE-SWOOP · MEANING-INTEGRITY LAYER
   Preserves a person's wording and distinctions without treating vocabulary
   as a complete representation of what they mean. Local-first, editable,
   and deliberately honest about unresolved interpretation. */
(()=>{'use strict';
if(window.ONE_SWOOOP_MEANING)return;
const KEY='one-swoop-meaning-integrity-v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s??'').trim();
const now=()=>new Date().toISOString();
let records=[];
try{const saved=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(saved))records=saved}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(records));return true}catch(e){return false}}
function contextSnapshot(){
 const bits=[];
 const q=$('#iw-query');if(q&&clean(q.value))bits.push({source:'immaculate-ways subject and goal',text:clean(q.value)});
 for(const id of ['mainBrief','contextGoal','contextUnknowns','healthDesc','matterDesc']){
  const el=document.getElementById(id);if(el&&clean(el.value))bits.push({source:id,text:clean(el.value).slice(0,3000)});
 }
 const active=document.querySelector('[aria-selected=true]')?.innerText||document.querySelector('h2')?.innerText||document.title;
 return {activeView:clean(active),workspaceText:bits};
}
function signals(text){
 const t=String(text||'');
 const patterns=[
  ['contrast',/\b(?:not|isn't|aren't|doesn't|don't|rather than|instead of|not merely|not just|more than|but)\b/i],
  ['scope',/\b(?:all|every|any|entire|whole|open-ended|infinite|without a ceiling|no fixed)\b/i],
  ['connection',/\b(?:connect|together|simultaneous|interact|feedback|cross-scale|reciprocal|bidirectional)\b/i],
  ['uncertainty in wording',/\b(?:like|sort of|kind of|I mean|hard to explain|can't find the words|not sure how to say)\b/i],
  ['analogy or example',/\b(?:as if|like when|for example|imagine|similar to)\b/i],
  ['priority or preference',/\b(?:best|immaculate|prefer|want|must|should|important|priority)\b/i]
 ];
 return patterns.filter(x=>x[1].test(t)).map(x=>x[0]);
}
function create(original,clarification='',notMeant=''){
 const exact=clean(original);if(!exact)throw new Error('Add the wording you want ONE-SWOOP to preserve.');
 const record={
  id:'meaning-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),
  createdAt:now(),exactWording:exact,
  intendedMeaning:clean(clarification),
  mustNotReduceTo:clean(notMeant),
  context:contextSnapshot(),
  languageSignals:signals(exact+' '+clarification+' '+notMeant),
  status:clean(clarification)?'meaning clarified by user':'original meaning preserved; interpretation remains open',
  revisions:[]
 };
 records.unshift(record);persist();render();document.dispatchEvent(new CustomEvent('one-swoop:analysis-input'));return record;
}
function revise(id,patch){
 const r=records.find(x=>x.id===id);if(!r)return null;
 r.revisions.push({at:now(),previous:{intendedMeaning:r.intendedMeaning,mustNotReduceTo:r.mustNotReduceTo},patch:{...patch}});
 if(Object.prototype.hasOwnProperty.call(patch,'intendedMeaning'))r.intendedMeaning=clean(patch.intendedMeaning);
 if(Object.prototype.hasOwnProperty.call(patch,'mustNotReduceTo'))r.mustNotReduceTo=clean(patch.mustNotReduceTo);
 r.status='meaning refined by user';persist();render();document.dispatchEvent(new CustomEvent('one-swoop:analysis-input'));return r;
}
function get(id){return id?records.find(x=>x.id===id)||null:records.map(x=>({...x}))}
function render(){
 const host=$('#mi-records');if(!host)return;
 host.innerHTML=records.length?records.slice(0,8).map(r=>'<article class="mi-record"><div class="mi-meta">'+esc(new Date(r.createdAt).toLocaleString())+' · '+esc(r.status)+'</div><blockquote>'+esc(r.exactWording)+'</blockquote>'+(r.intendedMeaning?'<p><b>Meaning clarified:</b> '+esc(r.intendedMeaning)+'</p>':'<p class="mi-open">Meaning has not been narrowed to a paraphrase. Add clarification only if and when useful.</p>')+(r.mustNotReduceTo?'<p><b>Must not be reduced to:</b> '+esc(r.mustNotReduceTo)+'</p>':'')+'<div class="mi-signals">'+r.languageSignals.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div></article>').join(''):'<p class="mi-empty">No meaning records yet. Save wording when it feels important to preserve exactly.</p>';
 const count=$('#mi-count');if(count)count.textContent=records.length+' preserved meaning record'+(records.length===1?'':'s');
}
function boot(){
 if($('#meaning-integrity-layer'))return true;
 const host=$('#immaculate-ways-engine')||$('#one-swoop-open-field');if(!host)return false;
 const panel=document.createElement('section');panel.id='meaning-integrity-layer';
 panel.innerHTML='<div class="mi-head"><div><small>ONE-SWOOP · MEANING INTEGRITY</small><h3>The words are not the limit of the meaning.</h3><p>Keep the exact wording, context, distinctions and corrections together. A familiar term is a pointer—not permission to replace the full idea with a narrower definition.</p></div><span id="mi-count">0 preserved meaning records</span></div><label for="mi-original">Say it in your own words</label><textarea id="mi-original" rows="4" placeholder="Write it however it comes out. Incomplete wording, unusual terms, examples and unfinished thoughts are welcome."></textarea><div class="mi-two"><div><label for="mi-clarification">What you mean (optional)</label><textarea id="mi-clarification" rows="3" placeholder="Add nuance if you want. You do not have to translate it into technical language."></textarea></div><div><label for="mi-not-meant">What it must not be reduced to (optional)</label><textarea id="mi-not-meant" rows="3" placeholder="A narrower interpretation, mistaken assumption, excluded meaning, or distinction to preserve."></textarea></div></div><div class="mi-actions"><button type="button" id="mi-save">Preserve this meaning</button><span id="mi-status">Original wording is kept verbatim. Nothing is silently normalized.</span></div><div id="mi-records" aria-live="polite"></div>';
 const style=document.createElement('style');style.textContent='#meaning-integrity-layer{margin:14px 0;padding:18px;border:1px solid #6475a8;border-radius:19px;background:linear-gradient(135deg,#111c37,#192444 60%,#24203e);color:#f3f5ff}#meaning-integrity-layer *{box-sizing:border-box}#meaning-integrity-layer .mi-head{display:flex;gap:14px;justify-content:space-between;align-items:flex-start}#meaning-integrity-layer small{font-size:10px;letter-spacing:.15em;color:#92e8e3;font-weight:800}#meaning-integrity-layer h3{font-size:clamp(18px,2.3vw,25px);margin:7px 0}#meaning-integrity-layer p{font-size:12px;line-height:1.55;color:#c5d2eb;margin:7px 0}#meaning-integrity-layer #mi-count{font-size:10px;color:#b7c7e8;white-space:nowrap}#meaning-integrity-layer label{display:block;font-size:11px;font-weight:700;color:#d6e3ff;margin:12px 0 5px}#meaning-integrity-layer textarea{width:100%;resize:vertical;background:#091329;color:#f4f6ff;border:1px solid #455b87;border-radius:11px;padding:10px;font:inherit;font-size:12px;line-height:1.5}#meaning-integrity-layer textarea:focus{outline:2px solid #83dce8;outline-offset:1px}#meaning-integrity-layer .mi-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}#meaning-integrity-layer .mi-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0}#meaning-integrity-layer button{background:linear-gradient(110deg,#80e1df,#a9b7ff);border:0;border-radius:10px;padding:10px 14px;color:#0b1930;font-weight:800;cursor:pointer}#meaning-integrity-layer .mi-actions span,.mi-meta{font-size:10px;color:#aebfdf}#meaning-integrity-layer .mi-record{border-top:1px solid #3a4c72;padding:12px 2px}#meaning-integrity-layer blockquote{margin:7px 0;padding-left:12px;border-left:2px solid #8be0e2;color:#f1f4ff;font-size:12px;line-height:1.55;white-space:pre-wrap}#meaning-integrity-layer .mi-record p{font-size:11px}#meaning-integrity-layer .mi-open,#meaning-integrity-layer .mi-empty{color:#9eb0d3}#meaning-integrity-layer .mi-signals{display:flex;gap:5px;flex-wrap:wrap}#meaning-integrity-layer .mi-signals span{font-size:9px;border:1px solid #43577f;border-radius:99px;padding:3px 7px;color:#c7d6f2}@media(max-width:620px){#meaning-integrity-layer .mi-head{display:block}#meaning-integrity-layer #mi-count{display:block;margin-top:7px}#meaning-integrity-layer .mi-two{grid-template-columns:1fr}}';
 document.head.append(style);host.insertAdjacentElement('afterend',panel);
 $('#mi-save').addEventListener('click',()=>{
  try{create($('#mi-original').value,$('#mi-clarification').value,$('#mi-not-meant').value);$('#mi-status').textContent='Saved verbatim in this browser. Your original wording remains intact.';$('#mi-original').value='';$('#mi-clarification').value='';$('#mi-not-meant').value='';}
  catch(e){$('#mi-status').textContent=e.message}
 });
 render();return true;
}
window.ONE_SWOOOP_MEANING={
 capture:create,revise,get,
 inspect:()=>({count:records.length,records:get()}),
 signals,
 version:'1.0.0'
};
if(!boot()){let tries=0;const timer=setInterval(()=>{if(boot()||++tries>50)clearInterval(timer)},100)}
})();