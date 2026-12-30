/* Carry recognized assistant attribution across static Clarity pages. No network tracking or calculator input storage. */
(function () {
  "use strict";
  const aliases = Object.freeze({"chatgpt":"chatgpt","chatgpt.com":"chatgpt","chat.openai.com":"chatgpt","claude":"claude","claude.ai":"claude","claude.com":"claude","perplexity":"perplexity","perplexity.ai":"perplexity","gemini":"gemini","gemini.google.com":"gemini","copilot":"copilot","copilot.microsoft.com":"copilot"});
  function known(value) {
    const key=String(value||"").trim().toLowerCase().replace(/^www\./,"");
    return Object.prototype.hasOwnProperty.call(aliases,key)?aliases[key]:"";
  }
  function resolveAssistantSource(search,referrer,stored,mainStored,siteHost) {
    const explicit = new URLSearchParams(search).get("utm_source");
    // An explicit arrival tag must take precedence over stored or inferred sources.
    if(explicit && explicit.trim()) return known(explicit);
    try {
      const url = new URL(referrer);
      if(url.protocol!=="http:"&&url.protocol!=="https:")return "";
      const host=url.hostname.toLowerCase().replace(/^www\./,"");
      const site=String(siteHost||"").toLowerCase().replace(/^www\./,"");
      if(host===site){
        // Use the most recent source from the page family the visitor came from.
        if(url.pathname.startsWith("/clarity/"))return known(stored);
        try{return known(JSON.parse(mainStored||"null")?.utm_source);}catch{return "";}
      }
      for(const domain of ["chatgpt.com","chat.openai.com","claude.ai","claude.com","perplexity.ai","gemini.google.com","copilot.microsoft.com"]){
        if(host===domain||host.endsWith("."+domain))return known(domain);
      }
    }catch{}
    return "";
  }
  if(typeof module==="object"&&module.exports){module.exports={resolveAssistantSource};return;}
  const key="covarum.clarity.assistant.v1";
  let stored=null,mainStored=null;
  try{stored=window.sessionStorage.getItem(key);mainStored=window.sessionStorage.getItem("covarum.attribution.v1");}catch{}
  const source=resolveAssistantSource(window.location.search,document.referrer,stored,mainStored,window.location.hostname);
  window.CovarumClarityAssistantSource=source;
  try{if(source)window.sessionStorage.setItem(key,source);else window.sessionStorage.removeItem(key);}catch{}
})();
