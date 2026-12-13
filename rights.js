(()=>{"use strict";
const l=document.documentElement.lang,t=window.EARLY_ACCESS_V2_COPY?.[l],c=window.ATLAS_EARLY_V2??{};if(!t)return;
const page=document.getElementById("rights"), home={ru:"index.html",en:"en.html",cs:"cz.html"}[l];
const el=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
const back=el("a",t.receipt[3]);back.href="./"+home+"#data-rights";page.append(back,el("h1",t.rightsTitle),el("p",t.rights),el("p",t.contactWarn));
let url;
try{
 const k=new URL(c.rights??"");
 if(c.acceptRights===true&&c.legalReviewed===true&&k.protocol==="https:"&&k.hostname==="2a6cb699.sibforms.com"&&!k.port&&!k.search&&!k.hash&&!k.username&&!k.password&&/^\/serve\/[a-zA-Z0-9_=-]+\/?$/.test(k.pathname))url=k.href;
}catch{}
if(url){const a=el("a",t.rightsLink);a.className="btn primary";a.href=url;a.target="_blank";a.rel="noopener noreferrer";page.append(a);}
else page.append(el("p",t.rightsClosed));
})();
