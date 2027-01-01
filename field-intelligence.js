/* ONE-SWOOP FIELD INTELLIGENCE CORE
   A shared, local context engine embedded in every workspace page.
   It observes the active visual workspace, builds a semantic context snapshot,
   maps cross-domain concepts, and continuously refreshes its interpretation.
   No external service or separate intelligence tab. */
(()=>{'use strict';
const vocab={
 biology:['cell','tissue','organ','body','biology','morphology','regeneration','repair','gene','protein','membrane','vascular','neural','bone','muscle','skin','organism','lifeprint'],
 imaging:['image','scan','imaging','photoacoustic','ultrasound','optical','x-ray','ct','mri','sensor','signal','tomography','microscopy','spectral','measurement','visual'],
 materials:['material','molecule','molecular','atom','composition','alloy','polymer','ceramic','crystal','lattice','property','density','elastic','conduct','thermal','chemical','phase'],
 spatial:['world','environment','space','island','portal','geometry','terrain','water','building','room','landscape','spatial','3d','scene','object'],
 physics:['physics','force','energy','field','wave','quantum','relativity','gravity','fluid','diffusion','equation','simulation','model','math','calculation'],
 making:['fabrication','manufacture','make','build','device','tool','assembly','process','print','machine','structure','component','prototype'],
 analysis:['analyze','analyzer','compare','measure','observe','inspect','calculate','infer','optimize','dimension','scale','variable','data','connectome','cookaka']
};
const links=[['biology','imaging','Biological form can be examined through imaging and sensing.'],['biology','materials','Tissue behavior connects to material composition, mechanics and compatibility.'],['biology','physics','Biological processes can be modeled through transport, forces, fields and dynamics.'],['materials','physics','Material properties emerge from structure and physical interactions.'],['materials','making','Material choices connect to processing, assembly and fabrication.'],['spatial','physics','Environments connect to geometry, fields, motion and physical simulation.'],['spatial','making','World objects and structures connect to components and construction.'],['imaging','analysis','Visual and signal data can be measured, transformed and compared.'],['analysis','biology','Whole-system analysis can connect biological scales and observations.'],['analysis','materials','Composition, structure and properties can be analyzed together.']];
const state={page:'Overview',events:[],last:null,topics:[],relations:[],elements:0,visuals:0,revision:0,knowledge:null};
const root=document.createElement('section');root.id='field-intelligence-core';root.setAttribute('aria-live','polite');
root.hidden=true;root.style.display='none';
root.innerHTML='<div class="fic-head"><span class="fic-orb"></span><div><b>ONE FIELD · LIVE INTELLIGENCE</b><small id="fic-page">Reading the whole creation field</small></div><span class="fic-state" id="fic-state">CONTEXT ACTIVE</span></div><div class="fic-body"><div><small>WHAT THE FIELD CURRENTLY CONTAINS</small><p id="fic-summary">Mapping the visible workspace and its connected concepts…</p></div><div><small>CONNECTED CONCEPTS</small><div id="fic-topics" class="fic-tags"></div></div><div><small>RELEVANT CROSS-CONNECTIONS</small><div id="fic-links" class="fic-links"></div></div><div class="fic-foot" id="fic-event">The shared context updates as you navigate, type, draw, import and change designs.</div></div>';
const style=document.createElement('style');style.textContent='#field-intelligence-core{margin:0 0 14px;border:1px solid #566aa0;border-radius:17px;background:linear-gradient(105deg,#17264a,#111a35 65%,#211c43);color:#f3f5ff;overflow:hidden}#field-intelligence-core .fic-head{display:flex;align-items:center;gap:10px;padding:11px 14px;border-bottom:1px solid #34436c}#field-intelligence-core .fic-orb{width:11px;height:11px;border-radius:50%;background:#9df0ce;box-shadow:0 0 13px #9df0ce}#field-intelligence-core b{font-size:11px;letter-spacing:.13em;color:#8deaff}#field-intelligence-core small{display:block;color:#9eafd4;font-size:10px}#field-intelligence-core .fic-state{margin-left:auto;font-size:9px;letter-spacing:.1em;color:#9df0ce}#field-intelligence-core .fic-body{display:grid;grid-template-columns:1.2fr 1fr 1.2fr;gap:12px;padding:12px 14px}#field-intelligence-core .fic-body p{font-size:12px;line-height:1.45;margin:5px 0 0;color:#e1e8ff}#field-intelligence-core .fic-tags,#field-intelligence-core .fic-links{display:flex;gap:5px;flex-wrap:wrap;margin-top:5px}#field-intelligence-core .fic-tag{border:1px solid #536a9b;border-radius:99px;padding:3px 7px;font-size:10px;color:#dce8ff}#field-intelligence-core .fic-link{font-size:10px;color:#c7d4f5;line-height:1.35}#field-intelligence-core .fic-foot{grid-column:1/-1;border-top:1px solid #34436c;padding-top:8px;color:#a9b8db;font-size:10px}@media(max-width:680px){#field-intelligence-core .fic-body{grid-template-columns:1fr;gap:9px}#field-intelligence-core .fic-foot{grid-column:1}}';
document.head.append(style);
const anchor=document.querySelector('.scene-hero,.hero,.visual-studio,.main')||document.body;
anchor.parentNode.insertBefore(root,anchor);
function words(text){return text.toLowerCase().replace(/[^a-z0-9\s-]/g,' ').split(/\s+/).filter(Boolean)}
function persistedContext(){
 const records=[];
 for(const key of ['one-swoop-creation-field-v1','one-swoop-creation-studio-v1']){
  try{const raw=localStorage.getItem(key);if(!raw)continue;const obj=JSON.parse(raw);const visit=(v,path='')=>{if(!v)return;if(Array.isArray(v)){v.forEach((x,i)=>visit(x,path+'['+i+']'));return}if(typeof v==='object'){for(const [k,x] of Object.entries(v)){if(['image','preview','sketch','data','base64'].includes(k.toLowerCase()))continue;if(typeof x==='string'&&x.trim())records.push(x.slice(0,500));else if(typeof x==='object')visit(x,path+'.'+k)}}};visit(obj)}catch(e){}
 }
 return records.join(' ');
}
function scan(){
 const stored=persistedContext();
 const visible=[...document.querySelectorAll('h1,h2,h3,h4,p,label,button,[aria-label],.card,.creation-tile,.studio-launch,.item')].filter(el=>el.offsetParent!==null);
 const inputs=[...document.querySelectorAll('input:not([type=file]),textarea,select')].filter(el=>el.offsetParent!==null).map(el=>el.value||el.placeholder||el.getAttribute('aria-label')||'');
 const text=visible.map(el=>(el.innerText||el.getAttribute('aria-label')||'').trim()).join(' ')+' '+inputs.join(' ')+' '+stored;
 const corpusText=state.knowledge?state.knowledge.domains.map(d=>[d.name,d.summary,...d.concepts,...d.methods].join(' ')).join(' '):'';
 const tokens=new Set(words(text+' '+corpusText));const scores={};
 for(const [topic,terms] of Object.entries(vocab)){scores[topic]=terms.reduce((n,t)=>n+(tokens.has(t)?1:0),0)}
 const topics=Object.entries(scores).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).map(([k])=>k);
 const matchedEntities=(state.knowledge?.entityRecords||[]).filter(e=>[e.name,...(e.aliases||[])].some(n=>{const z=words(n);return z.length&&z.every(w=>tokens.has(w))}));
 const relations=links.filter(([a,b])=>topics.includes(a)&&topics.includes(b)).map(x=>x[2]);
 const heading=document.querySelector('[aria-selected=true]')?.innerText||document.querySelector('h2')?.innerText||document.title;
 const page=(heading||'Creation Field').replace(/\s+/g,' ').trim().slice(0,70);
 const media=document.querySelectorAll('img,svg,canvas,video,audio').length;
 const entities=document.querySelectorAll('.item,.creation-tile,.studio-launch,[data-entity]').length;
 const wordsEntered=inputs.filter(Boolean).join(' ').trim();
 state.page=page;state.topics=topics;state.relations=relations;state.visuals=media;state.elements=entities;
 const summary=topics.length?'Current view connects '+topics.join(', ')+'. '+(wordsEntered?'Current input is included in this reading.':'Visible content and workspace controls are included in the shared context.'):'Reading the current page, visible controls, visual elements and workspace content; add or open a creation to deepen its context.';
 document.getElementById('fic-page').textContent='Current view: '+page+' · whole-site context remains connected';
 document.getElementById('fic-summary').textContent=summary;
 document.getElementById('fic-topics').innerHTML=[...(topics.length?topics:['creation field']),...matchedEntities.slice(0,12).map(e=>e.name)].map(t=>'<span class="fic-tag">'+t+'</span>').join('');
 document.getElementById('fic-links').innerHTML=(relations.length?relations.slice(0,4).map(t=>'<div class="fic-link">↔ '+t+'</div>'):['Cross-domain links appear as related concepts enter the workspace.']).map(t=>'<div class="fic-link">'+t+'</div>').join('');
 document.getElementById('fic-state').textContent='LIVE · '+entities+' VISIBLE ITEMS · '+media+' VISUALS'+(state.knowledge?' · '+state.knowledge.domains.length+' KNOWLEDGE DOMAINS':'');
 document.getElementById('fic-event').textContent=state.last||'Shared context is tracking navigation, text entry, visual elements and workspace changes.';
 state.revision++;
}
function record(kind,detail){state.last=kind+': '+String(detail||'workspace updated').replace(/\s+/g,' ').slice(0,110);scan()}
document.addEventListener('input',e=>{if(e.target.matches('input,textarea,select,[contenteditable=true]'))record('Design input',e.target.value||e.target.placeholder||e.target.tagName)});
document.addEventListener('change',e=>{if(e.target.matches('input,textarea,select'))record('Workspace change',e.target.files?.length?e.target.files.length+' file(s) selected':e.target.value||e.target.tagName)});
document.addEventListener('click',e=>{const el=e.target.closest('button,a,[role=button],[data-view],[data-page],[data-viewto]');if(el)record('Interaction',el.innerText||el.getAttribute('aria-label')||el.dataset.view||el.dataset.page||el.dataset.viewto||'visual control')});
document.addEventListener('pointerup',e=>{if(e.target.matches('canvas,svg,.terrain-cell'))record('Visual edit','visual surface changed')});
new MutationObserver(records=>{if(records.every(m=>root.contains(m.target)))return;if(!scan.pending){scan.pending=true;requestAnimationFrame(()=>{scan.pending=false;scan()})}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-selected','class','hidden']});
window.ONE_SWOOOP_INTELLIGENCE={
 inspect:()=>({...state,relations:[...state.relations],topics:[...state.topics]}),
 refresh:scan,record,
 search(query){
  const q=words(String(query||''));if(!state.knowledge||!q.length)return [];
  const entities=(state.knowledge.entityRecords||[]).map(e=>{const hay=words([e.name,e.detail,e.kind,...(e.aliases||[]),...(e.connections||[]),...(e.equations||[])].join(' '));const score=q.reduce((n,w)=>n+(hay.includes(w)?1:0),0);return {...e,score,type:'entity'}});
  const domains=state.knowledge.domains.map(d=>{const hay=words([d.name,d.summary,...d.concepts,...d.methods].join(' '));const score=q.reduce((n,w)=>n+(hay.includes(w)?1:0),0);return {id:d.id,name:d.name,summary:d.summary,concepts:d.concepts,methods:d.methods,score,type:'domain'}});
  return [...entities,...domains].filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 },
 getKnowledge:()=>state.knowledge
};
fetch('knowledge/knowledge-base.json').then(r=>{if(!r.ok)throw new Error('Knowledge corpus unavailable');return r.json()}).then(k=>{state.knowledge=k;scan();record('Knowledge loaded',k.domains.length+' domains · '+k.connections.length+' cross-domain connections · '+k.sourceDocuments.length+' source documents')}).catch(e=>{state.last='Knowledge corpus could not be loaded: '+e.message;scan()});
scan();
})();