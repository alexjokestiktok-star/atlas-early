(()=>{"use strict";
const l=document.documentElement.lang, t=window.EARLY_ACCESS_COPY?.[l]?.rights, c=window.ATLAS_EARLY_ACCESS??{};
if(!t)return;
const page=document.getElementById("rights"), home={ru:"index.html",en:"en.html",cs:"cz.html"}[l];
const element=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
const back=element("a",t[5]);back.href="./"+home+"#data-rights";
page.append(back,element("h1",t[0]),element("p",t[2]),element("p",t[3]));
let url;
try{
  const k=new URL(c.rights?.[l]??"");
  if(c.acceptRights===true&&c.legalApproved===true&&c.legalPublished===true&&k.protocol==="https:"&&k.hostname==="2a6cb699.sibforms.com"&&!k.port&&!k.search&&!k.hash&&!k.username&&!k.password&&/^\/serve\/[a-zA-Z0-9_=-]+\/?$/.test(k.pathname))url=k.href;
}catch{}
if(url){
  const a=element("a",t[1]);a.className="btn primary";a.href=url;a.target="_blank";a.rel="noopener noreferrer";page.append(a);
}else page.append(element("p",t[4]));
})();
