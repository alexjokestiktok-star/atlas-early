(()=>{"use strict";
const langs=["ru","en","cs"], pages={ru:"index.html",en:"en.html",cs:"cz.html"}, cfg=window.ATLAS_EARLY_ACCESS??{};
const l=langs.includes(document.documentElement.lang)?document.documentElement.lang:"ru", t=window.EARLY_ACCESS_COPY[l], f=t.fields;
const esc=v=>String(v??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const p=s=>'<p>'+esc(s)+'</p>', list=(a,k="ul")=>'<'+k+' class="list">'+a.map(x=>'<li>'+esc(x)+'</li>').join("")+'</'+k+'>';
const sec=(id,html,alt=false)=>'<section id="'+id+'" class="sec'+(alt?' alt':'')+'"><div class="wrap">'+html+'</div></section>';
const cards=a=>'<div class="three">'+a.map(([name,body],i)=>'<article class="card"><strong class="num">0'+(i+1)+'</strong><h3>'+esc(name)+'</h3>'+p(body)+'</article>').join("")+'</div>';
const detail=(label,content)=>'<details><summary>'+esc(label)+'</summary>'+content+'</details>';
const realVideo="https://alexjokestiktok-star.github.io/argus-atlas-site/atlas-demo.mp4?v=episode-2";
const siteHome="https://alexjokestiktok-star.github.io/argus-atlas-site/"+pages[l];
const appActive=cfg.acceptApplications===true && cfg.legalApproved===true && cfg.legalPublished===true && Date.now()>=Date.parse("2026-12-12T23:00:00Z");
function brevoURL(input){if(typeof input!=="string"||input.length>2048)return null;try{const u=new URL(input);if(u.protocol!=="https:"||!(u.hostname==="sibforms.com"||u.hostname.endsWith(".sibforms.com"))||u.username||u.password||u.port||u.search||u.hash||!/^\/serve\/[a-zA-Z0-9_=-]+\/?$/.test(u.pathname))return null;return u.href}catch{return null}}
const formURL=appActive?brevoURL(cfg.application?.[l]):null;
const inlineURL=appActive?brevoURL(cfg.inlineApplication?.[l]):null;
const inlineAllowed=inlineURL && new URL(inlineURL).hostname==="2a6cb699.sibforms.com";
const pf=t.inlineFields;
const appInputs=["EA_APP_ALIAS","EMAIL","EA_APP_COUNTRY","EA_APP_LANGUAGE","EA_APP_OS","EA_APP_AGENTS","EA_APP_EXPERIENCE","EA_APP_FREQUENCY","EA_APP_TASKS","EA_APP_GOAL"];
const appChecks=["EA_APP_READY_SCENARIOS","EA_APP_READY_REPORT","EA_APP_ACCEPT_TERMS","EA_APP_READ_NOTICE","EA_APP_NEWS_OPT_IN"];
const publicLegal=cfg.legalApproved===true && cfg.legalPublished===true;
const inlineForm=inlineAllowed&&publicLegal?'<form id="atlas-application" method="POST" action="'+esc(inlineURL)+'" target="_blank" rel="noopener noreferrer" autocomplete="off">'
  +p(pf[16])+'<div class="form-grid">'+appInputs.map((n,i)=>'<label class="field"><span>'+esc(pf[i])+(i===2?"":" *")+'</span><input type="'+(i===1?"email":"text")+'" name="'+n+'" maxlength="200"'+(i===2?"":" required")+'></label>').join("")
  +'<div class="wide">'+appChecks.map((n,i)=>'<label class="check"><input type="checkbox" name="'+n+'" value="1"'+(i===4?"":" required")+'><span>'+esc(pf[i+10])+(i===4?"":" *")+'</span></label>').join("")+'</div></div>'
  +'<input type="text" name="email_address_check" value="" class="sib-hp" autocomplete="off" tabindex="-1" aria-hidden="true"><input type="hidden" name="locale" value="en"><input type="hidden" name="html_type" value="simple">'
  +'<div class="actions"><button type="submit" class="btn primary">'+esc(pf[15])+'</button></div></form>':"";

const reportCandidate=(cfg.acceptReports===true && cfg.legalApproved===true && cfg.legalPublished===true)?brevoURL(cfg.report?.[l]):null;
const reportURL=reportCandidate && new URL(reportCandidate).hostname==="2a6cb699.sibforms.com"?reportCandidate:null;
const reportOnline=reportURL?'<div class="info">'+p(t.contactCopy.onlineInfo)+p(t.contactCopy.fallback)+'</div>':"";
const reportSend=reportURL?'<label class="field" for="report-email"><span>'+esc(t.reportWire[0])+'</span><input id="report-email" autocomplete="off" type="email" maxlength="200"></label><button class="btn" type="button" id="report-send">'+esc(t.reportWire[1])+'</button>':"";

const formHref=formURL?'<a class="btn primary" id="brevo-apply" rel="noopener noreferrer" target="_blank" href="'+esc(formURL)+'">'+esc(t.app[3])+'</a>':'<button class="btn" type="button" disabled>'+esc(t.app[3])+'</button>';
const numericKeys=["successful","unsuccessful","false_blocks","missed_errors","unneeded_owner_prompts"];
const keys=["participant_id","atlas_version","operating_system","agent_model","scenarios",...numericKeys,"elapsed","tokens","latency","connection_issues","ease_of_use","usefulness","defects_or_blockers","steps_to_reproduce","expected","actual","suggestions","continue","redacted_evidence"];
const optional=new Set([20,22]);
const textarea=new Set([13,16,17,18,19,20,22]);
const field=(name,i)=>{
  const k=keys[i], required=!optional.has(i);
  if(i===4)return '<fieldset class="scenarios"><legend>'+esc(name)+'</legend>'+[...t.duties[1],t.other].map((s,j)=>'<label class="check"><input type="checkbox" name="scenarios" value="'+['normal','early_done','evidence','synthetic_policy','continue','other'][j]+'"><span>'+esc(s)+'</span></label>').join("")+'</fieldset>';
  let ctl="", r=required?' required':'';
  if(i===14||i===15||i===21){const vals=i===21?[["undecided",f[23]],["yes",f[24]],["no",f[25]]]:[...Array.from({length:10},(_,k)=>[String(k+1),String(k+1)]),["not_rated",f[27]]];ctl='<select id="'+k+'" name="'+k+'"'+r+'><option value="" selected disabled>'+esc(f[28])+'</option>'+vals.map(([v,s])=>'<option value="'+esc(v)+'">'+esc(s)+'</option>').join("")+'</select>'}
  else if(textarea.has(i)){ctl='<textarea id="'+k+'" name="'+k+'" maxlength="2500"'+r+' placeholder="'+esc(i===22?"":f[29])+'"></textarea>'}
  else if(i>=5 && i<=12){ctl='<input id="'+k+'" name="'+k+'" type="text" maxlength="160"'+r+' placeholder="'+esc(i===5||i===6?"0":f[26])+'">'}
  else ctl='<input id="'+k+'" name="'+k+'" type="text" maxlength="100"'+r+' spellcheck="false">';
  return '<label class="field'+(textarea.has(i)?" wide":"")+'" for="'+k+'"><span>'+esc(name)+(required?" *":"")+'</span>'+ctl+'</label>';
};
const contact="https://t.me/neonpokerCZ";
const nav=langs.map(k=>'<a href="./'+pages[k]+'" hreflang="'+k+'" lang="'+k+'"'+(l===k?' aria-current="page"':'')+'>'+({ru:"RU",en:"EN",cs:"CZ"}[k])+'</a>').join("");
const legal=cfg.legalApproved===true?"":t.legal[2]+" "+t.legal[6];
const legalPanels='<div class="two">'+[0,1].map((i)=>'<article class="panel"><h3>'+esc(t.legal[i])+'</h3>'+t.legal[i+7].map(p).join("")+(publicLegal?'<a href="./'+t.legalPages[i]+'">'+esc(t.legal[i])+'</a>':'')+'</article>').join("")+'</div>';
document.title="ARGUS Atlas | Early Access";
const content=
'<a class="skip" href="#main">'+esc(t.skip)+'</a><header><div class="wrap"><a class="brand" href="'+siteHome+'" aria-label="'+esc(t.home)+'"><img src="./atlas-favicon.svg" width="32" height="32" alt=""><span translate="no">ARGUS <b>ATLAS</b></span></a><nav class="langs" aria-label="RU / EN / CZ">'+nav+'</nav></div></header>'+
'<main id="main"><section class="hero"><div class="wrap"><div class="hero-grid"><div><p class="eyebrow">ARGUS ATLAS / EARLY ACCESS</p><p class="badge"><time datetime="2026-12-13">'+esc(t.date)+'</time></p><h1>'+esc(t.title)+'</h1><p class="lead">'+esc(t.subtitle)+'</p><div class="actions"><a class="btn primary" href="#apply">'+esc(t.apply)+'</a><a class="btn" href="#demo">'+esc(t.watch)+'</a></div></div><figure class="shot"><img src="./atlas-hero.webp" alt="'+esc(t.shot)+'" width="1024" height="444"><figcaption>'+esc(t.shot)+'</figcaption></figure></div><div class="stats">'+t.stats.map(([num,label])=>'<div><strong>'+esc(num)+'</strong><span>'+esc(label)+'</span></div>').join("")+'</div></div></section>'+
sec("problem",'<div class="two"><div><p class="eyebrow">01 / ARGUS ATLAS</p><h2>'+esc(t.pain[0])+'</h2></div><p class="section-copy">'+esc(t.pain[1])+'</p></div>')+
sec("capabilities",'<h2>'+esc(t.features[0])+'</h2>'+cards(t.features.slice(1)),true)+
sec("demo",'<div class="panel demo-box"><div><img class="demo-cover" id="demo-cover" src="./atlas-demo-cover.webp" alt="" width="162" height="288" loading="lazy"><video id="demo-video" controls playsinline preload="none" aria-label="'+esc(t.demo[0])+'" hidden></video></div><div><h2>'+esc(t.demo[0])+'</h2>'+p(t.demo[1])+p(t.demo[4])+'<div class="actions"><button type="button" class="btn primary" id="video-start">'+esc(t.demo[2])+'</button><a class="btn" href="'+realVideo+'" target="_blank" rel="noopener noreferrer">'+esc(t.demo[3])+'</a></div></div></div>')+
sec("program",'<h2>'+esc(t.program)+'</h2>'+cards(t.steps),true)+
sec("selection",'<div class="two"><article class="panel"><h2>'+esc(t.gets[0])+'</h2>'+list(t.gets.slice(1))+'</article><article class="panel"><h2>'+esc(t.criteria[0])+'</h2>'+list(t.criteria.slice(1,6))+'<p class="info">'+esc(t.criteria[6])+'</p></article></div>')+
sec("scenarios",'<div class="two"><article class="panel"><h2>'+esc(t.duties[0])+'</h2>'+list(t.duties[1],"ol")+'<p class="info">'+esc(t.duties[2])+'</p></article><article class="panel"><h2>'+esc(t.safe[0])+'</h2>'+list(t.safe.slice(1))+'</article></div>',true)+
sec("apply",'<div class="panel"><h2>'+esc(t.app[0])+'</h2>'+p(formURL||inlineForm?t.app[1]:t.app[2])+p(t.app[4])+(formURL?p(t.rights[6]):'')+'<div class="link-row"><a href="'+(publicLegal?'./'+t.legalPages[0]:'#legal')+'">'+esc(t.legal[0])+'</a><a href="'+(publicLegal?'./'+t.legalPages[1]:'#legal')+'">'+esc(t.legal[1])+'</a></div>'+(inlineForm||'<div class="actions">'+formHref+'</div>')+((formURL||inlineForm)?p(t.app[5]):'')+detail(t.formPreview,list(t.formFields.map(([category,labels])=>category+": "+labels)))+'</div>')+
sec("report",'<div class="panel"><h2>'+esc(t.report[0])+'</h2>'+p(t.report[1])+p(t.report[2])+reportOnline+'<p class="muted">'+esc(t.report[5])+'</p><form id="report-form" autocomplete="off" novalidate><div class="form-grid">'+f.slice(0,23).map(field).join("")+'</div><p class="info">'+esc(t.report[6])+'</p><div class="actions"><button type="button" class="btn primary" id="report-download">'+esc(t.report[3])+'</button>'+reportSend+'</div><div role="status" class="status" id="report-status" aria-live="polite"></div></form></div>',true)+
sec("faq",'<h2>'+esc(t.faq[0])+'</h2>'+t.faq.slice(1).map(([q,a])=>detail(q,p(a))).join(""))+
sec("data-rights",'<div class="panel"><h2>'+esc(t.rights[0])+'</h2>'+p(t.rights[2])+p(t.rights[3])+(cfg.acceptRights===true&&publicLegal?'<a class="btn" href="./rights-'+l+'.html">'+esc(t.rights[1])+'</a>':p(t.rights[4]))+'</div>')+
sec("legal",'<p class="privacy-badge">'+esc(legal)+'</p>'+legalPanels,true)+'</main>'+
'<footer class="contact"><div class="wrap"><div class="link-row"><span>'+esc(t.legal[5])+': '+esc(t.contactCopy.name)+'</span><a href="'+contact+'" target="_blank" rel="noopener noreferrer">'+esc(t.contactCopy.contact)+'</a><a href="'+siteHome+'">'+esc(t.home)+'</a></div><small>'+esc(t.contactCopy.warn)+'</small></div></footer>';
document.getElementById("app").innerHTML=content;
const video=document.getElementById("demo-video"), videoBtn=document.getElementById("video-start");
videoBtn.addEventListener("click",()=>{video.src=realVideo;video.hidden=false;document.getElementById("demo-cover").hidden=true;videoBtn.hidden=true;video.focus();video.play().catch(()=>{});},{once:true});
const form=document.getElementById("report-form"), status=document.getElementById("report-status");
form.addEventListener("submit",e=>e.preventDefault());
function collectReport(includeEmail){
  status.textContent="";
  const email=document.getElementById("report-email");
  if(email)email.value=email.value.trim();
  if(email&&!includeEmail)email.disabled=true;
  for(const node of form.querySelectorAll("input[type=text],textarea"))node.value=node.value.trim();
  if(email&&includeEmail)email.required=true;
  const valid=form.reportValidity();
  if(email){email.disabled=false;email.required=false;}
  if(!valid)return null;
  const fields=new FormData(form), output={schema:"argus-atlas-early-access-report/v1",language:l};
  for(const k of keys)output[k]=k==="scenarios"?fields.getAll(k):String(fields.get(k)??"").trim();
  if(output.scenarios.length===0&&[f[29].toLowerCase(),"none","no","нет","žádné","-"].includes(output.defects_or_blockers.toLowerCase())){status.textContent=t.reportBad;form.querySelector('[name=scenarios]').focus();return null;}
  return output;
}
document.getElementById("report-download").addEventListener("click",()=>{
  const output=collectReport(false);
  if(!output)return;
  const href=URL.createObjectURL(new Blob([JSON.stringify(output,null,2)+"\n"],{type:"application/json;charset=utf-8"}));
  const link=document.createElement("a");link.href=href;link.download="Atlas-Early-Access-Report.json";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),3000);status.textContent=t.report[4];
});
if(reportURL)document.getElementById("report-send").addEventListener("click",()=>{
  const o=collectReport(true);
  if(!o)return;
  const group=(names)=>names.map(k=>[k,o[k]]).map(([k,v])=>k+": "+v).join("\\n");
  const values={EMAIL:document.getElementById("report-email").value,EA_RPT_ID:o.participant_id,EA_RPT_VERSION:o.atlas_version,EA_RPT_OS:o.operating_system,EA_RPT_AGENT:o.agent_model,EA_RPT_SCENARIOS:o.scenarios.length?o.scenarios.join(", "):(l==="ru"?"См. препятствия":l==="en"?"See blockers":"Viz překážky"),EA_RPT_COUNTS:group(["successful","unsuccessful","false_blocks","missed_errors","unneeded_owner_prompts"]),EA_RPT_METRICS:group(["elapsed","tokens","latency"]),EA_RPT_CONN:o.connection_issues,EA_RPT_RATINGS:group(["ease_of_use","usefulness"]),EA_RPT_DEFECT:o.defects_or_blockers,EA_RPT_STEPS:o.steps_to_reproduce,EA_RPT_RESULT:group(["expected","actual"]),EA_RPT_FEEDBACK:group(["continue","suggestions"]),EA_RPT_EVIDENCE:o.redacted_evidence};
  const limits200=new Set(["EMAIL","EA_RPT_ID","EA_RPT_VERSION","EA_RPT_OS","EA_RPT_AGENT","EA_RPT_RATINGS"]);
  const tooLong=Object.keys(values).filter(k=>values[k].length>(limits200.has(k)?200:500));
  const names={EMAIL:t.reportWire[0],EA_RPT_ID:f[0],EA_RPT_VERSION:f[1],EA_RPT_OS:f[2],EA_RPT_AGENT:f[3],EA_RPT_SCENARIOS:f[4],EA_RPT_COUNTS:[f[5],f[6],f[7],f[8],f[9]].join(" / "),EA_RPT_METRICS:[f[10],f[11],f[12]].join(" / "),EA_RPT_CONN:f[13],EA_RPT_RATINGS:[f[14],f[15]].join(" / "),EA_RPT_DEFECT:f[16],EA_RPT_STEPS:f[17],EA_RPT_RESULT:[f[18],f[19]].join(" / "),EA_RPT_FEEDBACK:[f[20],f[21]].join(" / "),EA_RPT_EVIDENCE:f[22]};
  if(tooLong.length){status.textContent=t.reportWire[2]+tooLong.map(k=>names[k]).join("; ")+". "+t.reportWire[3];return;}
  const post=document.createElement("form");
  post.method="POST";post.action=reportURL;post.target="_blank";post.setAttribute("rel","noopener noreferrer");post.autocomplete="off";post.hidden=true;
  for(const [name,value] of Object.entries({...values,email_address_check:"",locale:"en",html_type:"simple"})){
    const input=document.createElement("input");input.type="hidden";input.name=name;input.value=value;post.append(input);
  }
  document.body.append(post);post.requestSubmit();post.remove();
});
window.addEventListener("pagehide",()=>{form.reset();document.getElementById("atlas-application")?.reset();});
})();
