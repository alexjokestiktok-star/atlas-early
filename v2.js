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

const D={
ru:{
 title:["Твой ИИ опять сказал ","„готово“?"," Пусть докажет."], lead:"Проверяет действия, проходящие через Atlas, и требует доказательств выполнения.", chips:["Бесплатное закрытое тестирование","Первая группа — до 30 одобренных участников","Знание программирования не требуется"],
 perks:[["Контролирует","Проверяет действия AI-агента в подключённом контуре."],["Проверяет","Анализирует соответствие правилам и наличие необходимых доказательств."],["Защищает","Блокирует запрещённые действия в пределах контролируемого контура."]],
 how:"Потому что „готово“ — это не конец, а начало проверки",flow:["Агент выполняет задачу","Atlas проверяет действия и доказательства","Atlas выносит вердикт"], outcomes:["Проверка пройдена","Требуется исправление","Действие заблокировано"], loop:"Если нужна доработка, агент получает указания и повторно предъявляет результат. Запрещённое действие не становится разрешённым из-за повторной попытки.",
 interactive:"Посмотрите, как Atlas проверяет работу агента",label:"Демонстрационный сценарий",disclaimer:"Это визуальный сценарий, а не работа с сервером. В примере проверяется наличие доказательств, а не факт выполнения задачи.",play:"Запустить демонстрацию",again:"Повторить демонстрацию",
 task:"Подготовить отчёт по учебной задаче",agent:"AI-агент",states:["Готов к запуску","Агент выполняет задачу","Готово","Atlas проверяет доказательства","Не хватает доказательств","Агент исправляет результат","Доказательства приложены","Atlas повторяет проверку","Проверка в примере пройдена"],blocked:"Причина: нет необходимых доказательств. Агент получает указание приложить их.",accepted:"В примере необходимые доказательства представлены и приняты.",
 product:"Познакомьтесь с интерфейсом ARGUS Atlas",productNote:"Настоящий Atlas Client на тестовом стенде.",features:[["Журнал активности","Просматривайте события подключённого агента."],["Контроль действий","Смотрите решения по действиям, проходящим через Atlas."],["Проверка доказательств","Узнавайте, приложены ли необходимые подтверждения."],["Причины блокировок","Читайте причину отказа в журнале."],["Рекомендации по исправлению","Узнавайте, что исправить в поддерживаемых сценариях."]],
 video:"Посмотрите ARGUS Atlas в действии",program:"Программа бесплатного тестирования",steps:["Подайте заявку","Дождитесь одобрения","Получите инструкции","Выполните простые задания","Отправьте обратную связь"],bonus:"Знание программирования не требуется. После принятия отчёта администрация вручную назначит дополнительный месяц бесплатного доступа с ограниченной квотой.",
 thanks:["Спасибо! Ваша заявка успешно принята","","Статус","На рассмотрении","Подтверждение придёт на электронную почту. После одобрения заявки вы получите дальнейшие инструкции.","Вернуться на главную"]
},
en:{
 title:["Your AI said ","“done”?"," Let it prove it."],lead:"It checks actions routed through Atlas and requires evidence that the work was done.",chips:["Free closed testing","First cohort: up to 30 approved participants","No programming experience needed"],
 perks:[["Control","Review AI agent actions in the connected environment."],["Verify","Check rules and required evidence."],["Protect","Block prohibited actions within the controlled environment."]],
 how:"“Done” is the start of verification, not the end",flow:["The agent works on a task","Atlas checks actions and evidence","Atlas returns a verdict"],outcomes:["Check passed","Needs revision","Action blocked"],loop:"For revisions, the agent receives instructions and resubmits the result. Retrying does not make a prohibited action allowed.",
 interactive:"See how Atlas checks an agent’s work",label:"Demonstration scenario",disclaimer:"This is a visual scenario, not a server connection. It illustrates checking for required evidence, not independently verifying that the task was done.",play:"Run the demonstration",again:"Run the demonstration again",
 task:"Prepare a report for a sample task",agent:"AI agent",states:["Ready to start","The agent is working","Done","Atlas checks the evidence","Required evidence is missing","The agent revises the result","Evidence attached","Atlas checks again","The demonstration check passed"],blocked:"Required evidence is missing. The agent is asked to provide it.",accepted:"The required evidence was provided and accepted in this example.",
 product:"Explore the ARGUS Atlas interface",productNote:"The real Atlas Client running in a test environment.",features:[["Activity log","Review events from the connected agent."],["Action control","See decisions on actions routed through Atlas."],["Evidence checks","See whether the required evidence is attached."],["Reasons for blocks","Read the explanation in the activity log."],["Suggestions for revisions","See what the agent should fix in supported scenarios."]],
 video:"Watch ARGUS Atlas in action",program:"Free testing programme",steps:["Apply","Wait for approval","Get the instructions","Try a few simple tasks","Send feedback"],bonus:"No programming is required. After reviewing and accepting the report, the administrator manually assigns an extra month of free access with a limited quota.",
 thanks:["Thank you! Your application was received","","Status","Under review","Check your email for confirmation. If the application is approved, you will receive further instructions.","Back to the homepage"]
},
cs:{
 title:["Vaše AI zase řekla ","„hotovo“?"," Ať to dokáže."],lead:"Kontroluje akce procházející přes Atlas a vyžaduje důkazy o splnění.",chips:["Bezplatné uzavřené testování","První skupina: až 30 schválených účastníků","Znalost programování není nutná"],
 perks:[["Kontroluje","Kontroluje akce AI agenta v připojeném prostředí."],["Ověřuje","Kontroluje dodržení pravidel a potřebné důkazy."],["Chrání","Blokuje zakázané akce v kontrolovaném prostředí."]],
 how:"„Hotovo“ není konec, ale začátek kontroly",flow:["Agent pracuje na úkolu","Atlas kontroluje akce a důkazy","Atlas vydá rozhodnutí"],outcomes:["Kontrola prošla","Je nutná oprava","Akce byla zablokována"],loop:"Pokud je třeba výsledek opravit, agent dostane pokyny a předloží ho znovu. Zakázaná akce se opakováním nestane povolenou.",
 interactive:"Podívejte se, jak Atlas kontroluje práci agenta",label:"Demonstrační scénář",disclaimer:"Jde o vizuální ukázku, nikoli o připojení k serveru. Scénář ukazuje kontrolu dostupnosti důkazů, nikoli nezávislé ověření splnění úkolu.",play:"Spustit ukázku",again:"Zopakovat ukázku",
 task:"Připravit zprávu ke zkušebnímu úkolu",agent:"AI agent",states:["Připraveno ke spuštění","Agent pracuje","Hotovo","Atlas kontroluje důkazy","Chybějí požadované důkazy","Agent výsledek opravuje","Důkazy byly přiloženy","Atlas kontrolu opakuje","Kontrola v ukázce prošla"],blocked:"Chybějí požadované důkazy. Agent dostane pokyn je doplnit.",accepted:"V tomto příkladu byly požadované důkazy doloženy a přijaty.",
 product:"Seznamte se s rozhraním ARGUS Atlas",productNote:"Skutečný Atlas Client v testovacím prostředí.",features:[["Protokol aktivit","Prohlédněte si události připojeného agenta."],["Kontrola akcí","Podívejte se na rozhodnutí u akcí procházejících přes Atlas."],["Kontrola důkazů","Zjistěte, zda jsou přiložené potřebné důkazy."],["Důvody blokování","Přečtěte si vysvětlení v protokolu."],["Doporučení k opravě","Zjistěte, co má agent v podporovaných scénářích opravit."]],
 video:"Podívejte se na ARGUS Atlas v akci",program:"Program bezplatného testování",steps:["Podání přihlášky","Schválení","Pokyny k instalaci","Jednoduché úkoly","Zpětná vazba"],bonus:"Programování není nutné. Po přijetí zprávy správce ručně přidělí další měsíc bezplatného přístupu s omezenou kvótou.",
 thanks:["Děkujeme! Vaši přihlášku jsme přijali","","Stav","Posuzuje se","Potvrzení dostanete e-mailem. Po schválení přihlášky obdržíte další pokyny.","Zpět na úvodní stránku"]
}
}[l];
const glyph={
 robot:'<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 7V3M10.5 3h3M2 12v4m20-4v4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M9 17h6"/>',
 shield:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4Z"/><path d="m8 12 3 3 5-6"/>',
 file:'<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-7"/>',
 warning:'<path d="m12 3 10 17H2L12 3Z"/><path d="M12 9v5m0 3v.1"/>',
 stop:'<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
 person:'<circle cx="12" cy="8" r="3.3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2Z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 lock:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4Z"/><rect x="8" y="10" width="8" height="7" rx="1"/><path d="M10 10V8a2 2 0 1 1 4 0v2"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
 reload:'<path d="M20 8a9 9 0 1 0 1 7m-1-12v5h-5"/>'
};
const ico=(k,cl="")=>'<svg class="ui-icon '+cl+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+glyph[k]+'</svg>';
const tech='<p class="eyebrow">'+esc(t.heroLabel)+'</p>';
const spring='<span class="flow-arrow" aria-hidden="true">→</span>';
const flow='<div class="logic-flow" aria-label="'+esc(D.how)+'"><ol class="logic-main">'+D.flow.map((x,i)=>'<li>'+ico(["robot","shield","file"][i])+'<strong>'+esc(x)+'</strong>'+(i<2?spring:'')+'</li>').join("")+'</ol><div class="logic-branches" aria-hidden="true"><i></i><i></i><i></i></div><ul class="logic-outcomes">'+D.outcomes.map((x,i)=>'<li class="'+["green","yellow","red"][i]+'">'+ico(["check","warning","stop"][i])+'<strong>'+esc(x)+'</strong></li>').join("")+'</ul><p class="loop-note">'+ico("reload")+esc(D.loop)+'</p></div>';
const visualDemo='<div class="demo-grid"><div class="demo-task sci-card">'+ico("robot","demo-robot")+'<div><label for="demo-progress">'+esc(D.agent)+' · '+esc(D.task)+'</label><progress id="demo-progress" max="100" value="0">0%</progress><div id="demo-percent">0%</div></div><strong id="demo-speech" aria-live="polite">'+esc(D.states[0])+'</strong></div><div class="demo-results sci-card"><div class="demo-head"><img src="./atlas-official-mark.webp" alt="" width="31" height="31"><b>ARGUS Atlas</b><span>'+esc(D.label)+'</span></div><div class="demo-note" id="demo-note">'+ico("shield")+esc(D.states[0])+'</div><div class="demo-verdicts"><article id="demo-blocked" class="verdict red" data-active="false">'+ico("lock")+'<div><b>BLOCKED</b>'+p(D.blocked)+'</div></article><article id="demo-accepted" class="verdict green" data-active="false">'+ico("shield")+'<div><b>ACCEPTED</b>'+p(D.accepted)+'</div></article></div></div></div><div class="actions"><button type="button" class="btn primary" id="run-demo">'+ico("play")+'<span>'+esc(D.play)+'</span></button></div><p class="subtle">'+esc(D.disclaimer)+'</p>';
const featureBars='<ul class="feature-bars">'+D.features.map(([label,desc],i)=>'<li>'+ico(["clock","bolt","file","lock","check"][i])+'<div><strong>'+esc(label)+'</strong>'+p(desc)+'</div></li>').join("")+'</ul>';

const linkedTerms='<div class="link-row subtle"><a href="'+terms+'">'+esc(f[8])+'</a><a href="'+privacy+'">'+esc(f[9])+'</a></div>';
const onlyNative=apply?'<form id="signup-form" method="post" action="'+esc(apply)+'" autocomplete="off"><div class="form-grid"><label class="field"><span>'+esc(f[1])+' *</span><span class="input-shell">'+ico("person")+'<input autocomplete="name" type="text" name="EA_APP_ALIAS" maxlength="200" required></span></label><label class="field"><span>'+esc(f[2])+' *</span><span class="input-shell">'+ico("mail")+'<input autocomplete="email" type="email" name="EMAIL" maxlength="200" required></span></label></div><div class="check"><input id="signup-agree" type="checkbox" name="EA_APP_ACCEPT_TERMS" value="1" required><label for="signup-agree">'+esc(f[3])+'</label></div>'+linkedTerms+'<input type="text" name="email_address_check" value="" class="sib-hp" autocomplete="off" tabindex="-1" aria-hidden="true"><input type="hidden" name="locale" value="en"><input type="hidden" name="html_type" value="simple"><div class="actions"><button type="submit" class="btn primary"><span class="signup-spinner" aria-hidden="true"></span>'+esc(f[4])+'</button></div></form>':'<p class="info" id="signup-closed">'+esc(f[6])+'</p>'+linkedTerms;
const receiptCopy={
 ru:["Отправляем заявку…","Спасибо! Ваша заявка на тестирование ARGUS Atlas получена.","Проверьте электронную почту. Письмо с подтверждением может прийти через несколько минут. Заявку рассмотрит администратор.","Не удалось отправить заявку. Проверьте данные и попробуйте ещё раз.","Не удалось подтвердить отправку. Проверьте почту, включая спам. Если подтверждение уже пришло, повторно отправлять заявку не нужно."],
 en:["Submitting your application…","Thank you! Your ARGUS Atlas testing application was received.","Check your email. The confirmation may take a few minutes. An administrator will review your application.","The application was not submitted. Check the details and try again.","We could not confirm submission. Check your email, including spam. If the confirmation arrived, do not submit again."],
 cs:["Odesíláme přihlášku…","Děkujeme! Vaši přihlášku k testování ARGUS Atlas jsme přijali.","Zkontrolujte e-mail. Potvrzení může dorazit za několik minut. Přihlášku posoudí správce.","Přihlášku se nepodařilo odeslat. Zkontrolujte údaje a zkuste to znovu.","Odeslání se nepodařilo potvrdit. Zkontrolujte e-mail včetně spamu. Pokud vám potvrzení přišlo, přihlášku znovu neodesílejte."]
}[l];
const receiptDesign=D.thanks;
const signupNotice=apply?'<div id="signup-status" role="status" aria-live="polite"></div><div id="signup-receipt" class="signup-receipt" tabindex="-1" aria-labelledby="signup-thanks" hidden><div class="receipt-brand"><img src="./atlas-official-mark.webp" alt="" width="30" height="30">ARGUS ATLAS</div><div class="receipt-check" aria-hidden="true">✓</div><h2 id="signup-thanks">'+esc(receiptDesign[0])+'</h2><div class="receipt-badge"><span>'+esc(receiptDesign[2])+'</span><strong>'+esc(receiptDesign[3])+'</strong></div>'+p(receiptDesign[4])+btn("#hero",receiptDesign[5],"primary receipt-back")+'</div>':"";
const fallback=hostedApply?'<p id="signup-fallback" class="subtle"><a href="'+esc(hostedApply)+'" rel="noopener noreferrer" target="_blank">'+esc({ru:"Не получается отправить заявку?",en:"Having trouble submitting your application?",cs:"Nedaří se vám odeslat přihlášku?"}[l])+'</a></p>':"";
const gallery='<div class="gallery '+(images.length===3?"three":"two")+'">'+images.map((a,i)=>'<figure class="shot"><button type="button" class="gallery-trigger" data-index="'+i+'" aria-label="'+esc(t.shots[1]+": "+a.text[0])+'"><img loading="lazy" decoding="async" src="./'+a.src+'" alt="'+esc(a.text[0])+'" width="'+a.w+'" height="'+a.h+'"></button><figcaption><b>'+esc(a.text[0])+'</b>'+esc(a.text[1])+'</figcaption></figure>').join("")+'</div>';
const photoDialog='<dialog class="dialog" id="zoom" aria-labelledby="zoom-label"><form method="dialog"><button class="btn" aria-label="'+esc(t.shots[2])+'">'+esc(t.shots[2])+'</button></form><img alt=""><p id="zoom-label"></p></dialog>';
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
app.innerHTML='<a class="skip" href="#main">'+esc(t.skip)+'</a><header><div class="wrap"><a class="brand" translate="no" href="'+home+'" aria-label="'+esc(t.home)+'"><img src="./atlas-official-mark.webp" alt="" width="37" height="37"><span>ARGUS <small>Atlas</small></span></a><nav class="nav" aria-label="Atlas">'+['how','programme','faq'].map((k,i)=>'<a href="#'+k+'">'+esc(t.nav[i])+'</a>').join("")+'</nav><nav class="langs" aria-label="RU / EN / CZ">'+nav+'</nav></div></header>'+
 '<main id="main"><section class="hero" id="hero"><div class="wrap"><div class="hero-grid"><div class="hero-intro">'+tech+'<h1>'+esc(D.title[0])+'<span>'+esc(D.title[1])+'</span>'+esc(D.title[2])+'</h1><p class="lead">'+esc(t.subtitle)+'</p><p class="hero-note">'+esc(D.lead)+'</p></div><figure class="hero-art"><img fetchpriority="high" src="./ea-art-hero.webp" alt="" width="885" height="742"></figure><div class="hero-cta"><div class="actions">'+btn("#apply",t.cta,"primary")+'<a class="btn" href="#how">'+ico("play")+esc(t.look)+'</a></div><ul class="chips">'+D.chips.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div></div><div class="benefit-row">'+D.perks.map(([a,b],i)=>'<article>'+ico(["shield","file","lock"][i])+'<div><strong>'+esc(a)+'</strong>'+p(b)+'</div></article>').join("")+'</div></div></section>'+
 section("how",lead(D.how)+flow,"trace-section")+
 section("interactive",lead(D.interactive)+'<p class="badge demo-tag">'+esc(D.label)+'</p>'+visualDemo,"trace-section")+
 section("gallery",lead(D.product,D.productNote)+'<div class="product-main"><figure class="client-window"><button type="button" class="gallery-trigger" data-index="0" aria-label="'+esc(t.shots[1]+": "+clientHome[0])+'"><img src="./atlas-client-home.webp" alt="'+esc(clientHome[0])+'" width="800" height="948" decoding="async" loading="lazy"></button></figure>'+featureBars+'</div><details class="disclosure product-details"><summary>'+esc({ru:"Примеры блокировки и записи в журнале",en:"Examples from the activity log",cs:"Příklady z protokolu aktivit"}[l])+'</summary>'+gallery+'</details>'+photoDialog)+
 section("demo",lead(D.video,t.video[1])+'<div class="video-stage"><div class="video-shell" id="video-shell"><img id="video-poster" src="./atlas-demo-cover.webp" alt="" width="540" height="960" loading="lazy"><video id="video" playsinline controls muted preload="none" aria-label="'+esc(D.video)+'" hidden></video><button type="button" id="video-load" class="btn primary video-load">'+ico("play")+esc(t.video[2])+'</button></div><p class="subtle" id="video-consent">'+esc(safeVideoNote)+'</p><div class="media-controls"><button type="button" class="btn" id="video-sound" hidden>'+esc(t.video[4])+'</button><button type="button" class="btn" id="video-full" hidden>'+esc(t.video[6])+'</button></div><p class="status" id="video-status" aria-live="polite"></p></div>',"alt video-section")+
 section("programme",lead(D.program)+'<ol class="program-flow">'+D.steps.map((x,i)=>'<li><span>0'+(i+1)+'</span>'+esc(x)+'</li>').join("")+'</ol><p class="subtle">'+esc(D.bonus)+'</p><p class="subtle">'+esc(t.siteDate)+'</p>')+
 section("tasks",'<div class="panel">'+lead(t.tasks[0],t.tasks[1])+'<ol class="list">'+t.tasks[2].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div>',"alt")+
 section("apply",'<div class="form-area" aria-label="'+esc(f[0])+'">'+lead(f[0])+'<div class="apply-frame sci-card">'+onlyNative+signupNotice+fallback+'<p id="signup-explain" class="subtle">'+esc(f[5])+'</p><p class="subtle">'+esc(f[10])+'</p></div></div>')+
 section("tester-feedback",feedback,"alt")+
 section("faq",lead(t.faq[0])+'<div class="faq">'+t.faq.slice(1).map(([a,b])=>'<details><summary>'+esc(a)+'</summary>'+p(b)+'</details>').join("")+'</div>')+
 section("data-rights",'<div class="panel">'+lead(t.rightsTitle,t.rights)+(rights?btn("./rights-"+l+".html",t.rightsLink):p(t.rightsClosed))+'</div>',"alt")+
 '</main><footer class="contact"><div class="wrap"><div class="link-row"><span>'+esc(t.owner)+'</span><a href="'+privacy+'">'+esc(f[9])+'</a><a href="'+terms+'">'+esc(f[8])+'</a><a href="'+contact+'" target="_blank" rel="noopener noreferrer">'+esc(t.contact)+'</a><a href="'+home+'">'+esc(t.home)+'</a></div><small>'+esc(t.contactWarn)+'</small></div></footer><div class="sticky" id="sticky" hidden>'+btn("#apply",t.cta,"primary")+'</div>';
const runDemo=document.getElementById("run-demo"), prog=document.getElementById("demo-progress"),
 demoSpeech=document.getElementById("demo-speech"), demoNote=document.getElementById("demo-note"),
 demoPercent=document.getElementById("demo-percent"), redDemo=document.getElementById("demo-blocked"), greenDemo=document.getElementById("demo-accepted");
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
let demoTimer=null;
const renderDemo=(state,percent)=>{
 prog.value=percent;prog.textContent=percent+"%";demoPercent.textContent=percent+"%";
 demoSpeech.textContent=D.states[state];demoNote.textContent=D.states[state];
 redDemo.dataset.active=String(state>=4);greenDemo.dataset.active=String(state===8);
};
runDemo.addEventListener("click",()=>{
 if(demoTimer!==null)return;
 runDemo.disabled=true;renderDemo(1,12);
 const states=[[1,46],[1,79],[2,100],[3,100],[4,100],[5,100],[6,100],[7,100],[8,100]];
 let index=0;
 const advance=()=>{
  renderDemo(...states[index++]);
  if(index<states.length)demoTimer=setTimeout(advance,reduceMotion.matches?115:620);
  else{demoTimer=null;runDemo.disabled=false;runDemo.querySelector("span").textContent=D.again;}
 };
 demoTimer=setTimeout(advance,reduceMotion.matches?115:620);
});
addEventListener("pagehide",()=>{if(demoTimer!==null){clearTimeout(demoTimer);demoTimer=null;runDemo.disabled=false;renderDemo(0,0);}});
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
 mediaLoaded=true;requested=manual;video.muted=true;videoStatus.textContent="";
 video.src=videoSource;video.hidden=false;poster.hidden=true;load.hidden=true;sound.hidden=false;full.hidden=false;document.getElementById("video-consent").hidden=true;
 if(manual)seenEnough=true;play();
}
load.addEventListener("click",()=>showVideo(true));
video.addEventListener("error",()=>{mediaLoaded=false;video.hidden=true;poster.hidden=false;load.hidden=false;sound.hidden=true;full.hidden=true;videoStatus.textContent=t.video[10];});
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
const sticky=document.getElementById("sticky"), protection=["hero","interactive","demo","apply","tester-feedback"].map(id=>document.getElementById(id));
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
