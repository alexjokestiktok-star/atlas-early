(()=>{"use strict";
const langs=["ru","en","cs"], pages={ru:"index.html",en:"en.html",cs:"cz.html"}, cfg=window.ATLAS_EARLY_V2??{}, l=langs.includes(document.documentElement.lang)?document.documentElement.lang:"ru", t=window.EARLY_ACCESS_V2_COPY[l];
const esc=v=>String(v??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const p=s=>'<p>'+esc(s)+'</p>', btn=(href,s,k="")=>'<a class="btn '+k+'" href="'+esc(href)+'">'+esc(s)+'</a>';
const section=(id,c,cls="")=>'<section id="'+id+'" class="sec '+cls+'"><div class="wrap">'+c+'</div></section>';
const lead=(title,text="")=>'<h2>'+esc(title)+'</h2>'+(text?'<p class="subtle">'+esc(text)+'</p>':"");
const tiles=(a,n)=>'<div class="'+n+'">'+a.map(([name,desc],i)=>'<article class="card"><strong class="num">0'+(i+1)+'</strong><h3>'+esc(name)+'</h3>'+p(desc)+'</article>').join("")+'</div>';
const home='https://alexjokestiktok-star.github.io/argus-atlas-site/'+pages[l];
const videoSource='https://alexjokestiktok-star.github.io/argus-atlas-site/atlas-demo.mp4?v=episode-2';
const contact='https://t.me/neonpokerCZ';
const flag=cfg.legalReviewed===true&&cfg.acceptApplications===true;
function approvedBrevo(raw){
 if(typeof raw!=="string"||raw.length>2048)return null;
 try{const u=new URL(raw);return u.protocol==="https:"&&u.hostname==="2a6cb699.sibforms.com"&&!u.port&&!u.username&&!u.password&&!u.search&&!u.hash&&/^\/serve\/[a-zA-Z0-9_=-]+\/?$/.test(u.pathname)?u.href:null}catch{return null}
}
const apply=flag?approvedBrevo(cfg.shortApplication):null;
const hostedApply=flag?approvedBrevo(cfg.shortHostedFallback):null;
const rights=cfg.legalReviewed===true&&cfg.acceptRights===true?approvedBrevo(cfg.rights):null;
const safeVideoNote=t.video[3];
const f=t.form,q=t.feedback;
const validateMap=cfg.verifiedMap===true&&cfg.mapSource==="atlas-map.webp";
const clientHome={
 ru:["Главный экран Atlas Client","Здесь можно подключить агента и открыть журнал. Кадр из демонстрации на тестовом стенде."],
 en:["Atlas Client home screen","Connect an agent and open its activity log here. Frame from a test-environment demo."],
 cs:["Hlavní obrazovka Atlas Client","Zde můžete připojit agenta a otevřít protokol. Záběr z ukázky v testovacím prostředí."]
}[l];
const images=[{src:"atlas-client-home.webp",w:800,h:948,text:clientHome},{src:"atlas-hero.webp",w:1024,h:444,text:t.shots[3]},{src:"atlas-poster.webp",w:952,h:615,text:t.shots[4]}];
if(validateMap)images.push({src:"atlas-map.webp",w:cfg.mapWidth||1130,h:cfg.mapHeight||650,text:t.shots[5]});
const nav=langs.map(k=>'<a href="./'+pages[k]+'" hreflang="'+k+'" lang="'+k+'"'+(l===k?' aria-current="page"':'')+'>'+({ru:"RU",en:"EN",cs:"CZ"}[k])+'</a>').join("");
const terms="./terms-"+l+".html", privacy="./privacy-"+l+".html";

const linkedTerms='<div class="link-row subtle"><a href="'+terms+'">'+esc(f[8])+'</a><a href="'+privacy+'">'+esc(f[9])+'</a></div>';
const onlyNative=apply?'<form id="signup-form" method="post" action="'+esc(apply)+'" autocomplete="off"><div class="form-grid"><label class="field"><span>'+esc(f[1])+' *</span><input type="text" name="EA_APP_ALIAS" maxlength="200" required></label><label class="field"><span>'+esc(f[2])+' *</span><input type="email" name="EMAIL" maxlength="200" required></label></div><div class="check"><input id="signup-agree" type="checkbox" name="EA_APP_ACCEPT_TERMS" value="1" required><label for="signup-agree">'+esc(f[3])+'</label></div>'+linkedTerms+'<input type="text" name="email_address_check" value="" class="sib-hp" autocomplete="off" tabindex="-1" aria-hidden="true"><input type="hidden" name="locale" value="en"><input type="hidden" name="html_type" value="simple"><div class="actions"><button type="submit" class="btn primary">'+esc(f[4])+'</button></div></form>':'<p class="info" id="signup-closed">'+esc(f[6])+'</p>'+linkedTerms;
const receiptCopy={
 ru:["Отправляем заявку…","Спасибо! Ваша заявка на тестирование ARGUS Atlas получена.","Проверьте электронную почту. Письмо с подтверждением может прийти через несколько минут. Заявку рассмотрит администратор.","Не удалось отправить заявку. Проверьте данные и попробуйте ещё раз.","Не удалось подтвердить отправку. Проверьте почту, включая спам. Если подтверждение уже пришло, повторно отправлять заявку не нужно."],
 en:["Submitting your application…","Thank you! Your ARGUS Atlas testing application was received.","Check your email. The confirmation may take a few minutes. An administrator will review your application.","The application was not submitted. Check the details and try again.","We could not confirm submission. Check your email, including spam. If the confirmation arrived, do not submit again."],
 cs:["Odesíláme přihlášku…","Děkujeme! Vaši přihlášku k testování ARGUS Atlas jsme přijali.","Zkontrolujte e-mail. Potvrzení může dorazit za několik minut. Přihlášku posoudí správce.","Přihlášku se nepodařilo odeslat. Zkontrolujte údaje a zkuste to znovu.","Odeslání se nepodařilo potvrdit. Zkontrolujte e-mail včetně spamu. Pokud vám potvrzení přišlo, přihlášku znovu neodesílejte."]
}[l];
const receiptDesign={
 ru:["Спасибо за вашу заявку!","Вы успешно подали заявку на закрытое тестирование ARGUS Atlas.","Статус заявки","На рассмотрении","Проверьте электронную почту. Если заявку одобрят, мы пришлём приглашение и инструкции.","Вернуться на главную"],
 en:["Thank you for applying!","You’ve applied to the ARGUS Atlas closed test.","Application status","Under review","Check your email. If your application is approved, we’ll send you an invitation and instructions.","Back to the homepage"],
 cs:["Děkujeme za přihlášku!","Přihlásili jste se do uzavřeného testování ARGUS Atlas.","Stav přihlášky","Posuzuje se","Zkontrolujte e-mail. Pokud přihlášku schválíme, pošleme vám pozvánku a pokyny.","Zpět na úvodní stránku"]
}[l];
const signupNotice=apply?'<div id="signup-status" role="status" aria-live="polite"></div><div id="signup-receipt" class="signup-receipt" tabindex="-1" aria-labelledby="signup-thanks" hidden><div class="receipt-brand"><img src="./atlas-favicon.svg" alt="" width="24" height="24">ARGUS ATLAS</div><div class="receipt-check" aria-hidden="true">✓</div><h2 id="signup-thanks">'+esc(receiptDesign[0])+'</h2><p class="receipt-intro">'+esc(receiptDesign[1])+'</p><div class="receipt-badge"><span>'+esc(receiptDesign[2])+'</span><strong>'+esc(receiptDesign[3])+'</strong></div>'+p(receiptDesign[4])+btn("#hero",receiptDesign[5],"primary receipt-back")+'</div>':"";
const fallback=hostedApply?'<p id="signup-fallback" class="subtle"><a href="'+esc(hostedApply)+'" rel="noopener noreferrer" target="_blank">'+esc({ru:"Не получается отправить заявку?",en:"Having trouble submitting your application?",cs:"Nedaří se vám odeslat přihlášku?"}[l])+'</a></p>':"";
const gallery='<div class="gallery '+(images.length===3?"three":"two")+'">'+images.map((a,i)=>'<figure class="shot"><button type="button" class="gallery-trigger" data-index="'+i+'" aria-label="'+esc(t.shots[1]+": "+a.text[0])+'"><img loading="lazy" decoding="async" src="./'+a.src+'" alt="'+esc(a.text[0])+'" width="'+a.w+'" height="'+a.h+'"></button><figcaption><b>'+esc(a.text[0])+'</b>'+esc(a.text[1])+'</figcaption></figure>').join("")+'</div><dialog class="dialog" id="zoom" aria-labelledby="zoom-label"><form method="dialog"><button class="btn" aria-label="'+esc(t.shots[2])+'">'+esc(t.shots[2])+'</button></form><img alt=""><p id="zoom-label"></p></dialog>';
const feedbackKeys=["name","email","install","connect","log","demo","clarity","usefulness","issue","improvement","continue"];
function feedbackField(k,i){
 let name=[f[1],f[2],...q.slice(5,14)][i], req=i<=1?' required':'';
 if(i===0||i===1)return '<label class="field"><span>'+esc(name)+' *</span><input name="'+k+'" type="'+(i===1?"email":"text")+'" maxlength="200"'+req+'></label>';
 if(i===8||i===9)return '<label class="field wide"><span>'+esc(name)+'</span><textarea name="'+k+'" maxlength="2000"></textarea></label>';
 const selections=i===6||i===7?[["not_rated",q[17]],...Array.from({length:10},(_,i)=>[String(i+1),String(i+1)])]:[["yes",q[14]],["no",q[15]],[i===10?"undecided":"not_run",q[i===10?18:16]]];
 return '<label class="field"><span>'+esc(name)+'</span><select name="'+k+'"><option value="">'+esc(q[19])+'</option>'+selections.map(([v,s])=>'<option value="'+esc(v)+'">'+esc(s)+'</option>').join("")+'</select></label>';
}
const feedback='<details class="disclosure" id="feedback"><summary>'+esc(q[0])+'</summary><div class="panel">'+p(q[1])+p(q[2])+'<form id="feedback-form" autocomplete="off"><div class="form-grid">'+feedbackKeys.map(feedbackField).join("")+'</div><div class="actions"><button class="btn" id="feedback-download" type="button">'+esc(q[3])+'</button></div><div role="status" id="feedback-status"></div></form></div></details>';
const app=document.getElementById("app");
app.innerHTML='<a class="skip" href="#main">'+esc(t.skip)+'</a><header><div class="wrap"><a class="brand" translate="no" href="'+home+'" aria-label="'+esc(t.home)+'"><img src="./atlas-favicon.svg" alt="" width="26" height="26"><span>ARGUS ATLAS</span></a><nav class="nav" aria-label="Atlas">'+['how','programme','faq'].map((k,i)=>'<a href="#'+k+'">'+esc(t.nav[i])+'</a>').join("")+'</nav><nav class="langs" aria-label="RU / EN / CZ">'+nav+'</nav></div></header>'+
 '<main id="main"><section class="hero" id="hero"><div class="wrap hero-grid"><div><p class="eyebrow">'+esc(t.heroLabel)+'</p><p class="badge">'+esc(t.date)+'</p><h1>'+esc(t.title)+'</h1><p class="lead">'+esc(t.subtitle)+'</p><p class="hero-note">'+esc(t.lead)+'</p><div class="actions">'+btn("#apply",t.cta,"primary")+btn("#demo",t.look)+'</div><ul class="chips">'+t.chips.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul><p class="subtle">' +esc(t.siteDate)+'</p></div><figure class="shot"><div class="shot-top"><b>ATLAS CLIENT</b><span>'+esc(clientHome[0])+'</span></div><img class="hero-client-home" src="./atlas-client-home.webp" alt="'+esc(clientHome[0])+'" width="800" height="948"><figcaption>'+esc(clientHome[1])+'</figcaption></figure></div></section>'+
 section("how",lead(t.how[0],t.how[1])+'<ol class="proof proof-compact">'+t.how[2].map((c,i)=>'<li><b>0'+(i+1)+'</b>'+esc(c)+'</li>').join("")+'</ol>')+
 section("demo",lead(t.video[0],t.video[1])+'<div class="video-stage"><div class="video-shell" id="video-shell"><img id="video-poster" src="./atlas-demo-cover.webp" alt="" width="540" height="960" loading="lazy"><video id="video" playsinline controls muted preload="none" aria-label="'+esc(t.video[0])+'" hidden></video><button type="button" id="video-load" class="btn primary video-load">'+esc(t.video[2])+'</button></div><p class="subtle" id="video-consent">'+esc(safeVideoNote)+'</p><div class="media-controls"><button type="button" class="btn" id="video-sound" hidden>'+esc(t.video[4])+'</button><button type="button" class="btn" id="video-full" hidden>'+esc(t.video[6])+'</button><a class="btn" href="'+videoSource+'" target="_blank" rel="noopener noreferrer">'+esc(t.video[7])+'</a></div><p class="status" id="video-status" aria-live="polite"></p></div>',"alt video-section")+
 section("gallery",lead(t.shots[0])+gallery)+
 section("benefits",lead(t.cards[0])+tiles(t.cards.slice(1),"four"),"alt")+
 section("programme",lead(t.path[0])+tiles(t.path.slice(1),"four"))+
 section("tasks",'<div class="panel">'+lead(t.tasks[0],t.tasks[1])+'<ol class="list">'+t.tasks[2].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div>',"alt")+
 section("apply",'<div class="panel form-area" aria-label="'+esc(f[0])+'">'+lead(f[0])+onlyNative+signupNotice+fallback+'<p id="signup-explain" class="subtle">'+esc(f[5])+'</p><p class="subtle">'+esc(f[10])+'</p></div>')+
 section("tester-feedback",feedback,"alt")+
 section("faq",lead(t.faq[0])+'<div class="faq">'+t.faq.slice(1).map(([a,b])=>'<details><summary>'+esc(a)+'</summary>'+p(b)+'</details>').join("")+'</div>')+
 section("data-rights",'<div class="panel">'+lead(t.rightsTitle,t.rights)+(rights?btn("./rights-"+l+".html",t.rightsLink):p(t.rightsClosed))+'</div>',"alt")+
 '</main><footer class="contact"><div class="wrap"><div class="link-row"><span>'+esc(t.owner)+'</span><a href="'+privacy+'">'+esc(f[9])+'</a><a href="'+terms+'">'+esc(f[8])+'</a><a href="'+contact+'" target="_blank" rel="noopener noreferrer">'+esc(t.contact)+'</a><a href="'+home+'">'+esc(t.home)+'</a></div><small>'+esc(t.contactWarn)+'</small></div></footer><div class="sticky" id="sticky" hidden>'+btn("#apply",t.cta,"primary")+'</div>';
const signup=document.getElementById("signup-form");
if(signup){
 const submit=signup.querySelector('button[type="submit"]'), status=document.getElementById("signup-status"), receipt=document.getElementById("signup-receipt");
 let pendingSignup=false, completedSignup=false;
 signup.addEventListener("submit",async event=>{
  if(!window.fetch||!window.FormData||!window.AbortController)return;
  event.preventDefault();
  if(pendingSignup||completedSignup)return;
  const name=signup.elements.namedItem("EA_APP_ALIAS");
  name.value=name.value.trim();
  if(!signup.reportValidity())return;
  pendingSignup=true;submit.disabled=true;
  signup.setAttribute("aria-busy","true");status.textContent=receiptCopy[0];
  const timeout=new AbortController(), timer=setTimeout(()=>timeout.abort(),18000);
  try{
   const url=new URL(apply);url.searchParams.set("isAjax","1");
   const data=new FormData(signup);data.delete("html_type");
   const response=await fetch(url,{method:"POST",body:data,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",signal:timeout.signal});
   if(!response.ok||!(response.headers.get("content-type")||"").includes("application/json"))throw new Error("unconfirmed");
   const result=await response.json();
   if(result?.success===false){status.textContent=receiptCopy[3];return;}
   if(result?.success!==true)throw new Error("unconfirmed");
   completedSignup=true;
   signup.reset();signup.hidden=true;status.textContent="";signup.closest(".form-area")?.classList.add("confirmed");
   document.getElementById("signup-explain")?.setAttribute("hidden","");
   document.getElementById("signup-fallback")?.setAttribute("hidden","");
   receipt.hidden=false;receipt.focus();
   receipt.scrollIntoView({block:"center",behavior:"instant"});
  }catch{status.textContent=receiptCopy[4];}
  finally{clearTimeout(timer);pendingSignup=false;submit.disabled=completedSignup;signup.removeAttribute("aria-busy");}
 });
}
const video=document.getElementById("video"), load=document.getElementById("video-load"), shell=document.getElementById("video-shell"),
poster=document.getElementById("video-poster"), sound=document.getElementById("video-sound"), full=document.getElementById("video-full"), videoStatus=document.getElementById("video-status");
let mediaLoaded=false, requested=false, seenEnough=false;
const sameOrigin=new URL(videoSource).origin===location.origin, canAuto=sameOrigin&&!("connection" in navigator&&navigator.connection?.saveData)&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
function play(){if(seenEnough&&!document.hidden)video.play().catch(()=>{});}
function showVideo(manual){
 if(mediaLoaded)return;
 mediaLoaded=true;requested=manual;video.muted=true;
 video.src=videoSource;video.hidden=false;poster.hidden=true;load.hidden=true;sound.hidden=false;full.hidden=false;document.getElementById("video-consent").hidden=true;
 if(manual)seenEnough=true;play();
}
load.addEventListener("click",()=>showVideo(true));
video.addEventListener("error",()=>{videoStatus.textContent=t.video[10];});
sound.addEventListener("click",()=>{video.muted=!video.muted;});
video.addEventListener("volumechange",()=>{sound.textContent=video.muted?t.video[4]:t.video[5];});
full.addEventListener("click",()=>{if(video.requestFullscreen)video.requestFullscreen().catch(()=>{if(typeof video.webkitEnterFullscreen==="function")video.webkitEnterFullscreen();});else if(typeof video.webkitEnterFullscreen==="function")video.webkitEnterFullscreen();});
if("IntersectionObserver" in window){
 new IntersectionObserver(([entry])=>{
   const was=seenEnough;seenEnough=entry.isIntersecting&&entry.intersectionRatio>=.55;
   if(!seenEnough){if(mediaLoaded)video.pause();return;}
   if(canAuto&&!mediaLoaded)showVideo(false);
   else if(mediaLoaded&&!was&&canAuto&&!requested)play();
 },{threshold:[0,.55]}).observe(shell);
}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&mediaLoaded)video.pause();});
const zoom=document.getElementById("zoom");
app.querySelectorAll(".gallery-trigger").forEach(button=>button.addEventListener("click",()=>{
 const a=images[Number(button.dataset.index)];if(!a)return;
 if(typeof zoom.showModal!=="function"){window.open("./"+a.src,"_blank","noopener,noreferrer");return;}
 const img=zoom.querySelector("img");img.src="./"+a.src;img.alt=a.text[0];document.getElementById("zoom-label").textContent=a.text.join(": ");zoom.showModal();
}));
zoom.addEventListener("click",e=>{if(e.target===zoom)zoom.close();});
const feedbackForm=document.getElementById("feedback-form");
feedbackForm.addEventListener("submit",e=>e.preventDefault());
document.getElementById("feedback-download").addEventListener("click",()=>{
 for(const a of feedbackForm.querySelectorAll('input, textarea'))a.value=a.value.trim();
 if(!feedbackForm.reportValidity())return;
 const values=new FormData(feedbackForm), body={schema:"argus-atlas-feedback/v2",language:l};for(const k of feedbackKeys)body[k]=values.get(k)??"";
 const u=URL.createObjectURL(new Blob([JSON.stringify(body,null,2)+"\n"],{type:"application/json;charset=utf-8"}));
 const a=document.createElement("a");a.href=u;a.download="ARGUS-Atlas-Feedback-Draft.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2500);
 document.getElementById("feedback-status").textContent=q[4];
});
window.addEventListener("pagehide",()=>{feedbackForm.reset();document.getElementById("signup-form")?.reset();});
const sticky=document.getElementById("sticky"), protection=["hero","demo","apply","tester-feedback"].map(id=>document.getElementById(id));
let pending=false;
function stickyState(){
 pending=false;
 if(!apply||!matchMedia("(max-width:530px)").matches||zoom.open){sticky.hidden=true;return;}
 const first=protection[0].getBoundingClientRect().bottom<=56;
 const safe=protection.slice(1).every(e=>{const b=e.getBoundingClientRect();return b.bottom<=0||b.top>=window.innerHeight;});
 sticky.hidden=!(first&&safe);
}
function tick(){if(!pending){pending=true;requestAnimationFrame(stickyState);}}
addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);zoom.addEventListener("close",tick);tick();
})();
