# Bot 4 — Retention / Comeback Audit & Design
**Sell Profit Tools (sellprofittools.com, not live) · 13 Dec 2026 · Audit + design only, no site files edited**

Owner priority: *user comeback korbe kina* — will the user come back? This report audits what exists, ranks a comeback system by impact/effort, and gives ready-to-paste snippets for the top 5 (+ 2 bonuses). Constraints honoured: static site, no backend, no accounts, no tracking beyond `localStorage` on the user's own device.

---

## 1. Audit — what exists today

Read: `index.html` (1,247 lines) + `tools/*/index.html` (18 pages). **Architecture fact that drives everything:** each tool page is a near-identical copy of the homepage (only `<title>`, meta, `og:url`, and the initial `state.tool` differ). All 18 calculators live in one `TOOLS` array; `renderCalc()` re-renders the entire `#calc` section on **every keystroke**.

| Feature | Status | Evidence / gap |
|---|---|---|
| Share result | ✅ Exists | WhatsApp / Facebook / X / Telegram + "Copy tool URL" under every result (`shareRowHtml`, ~L990–1005), also on Live Product Check. Share text carries only the headline number. |
| Copy result | ✅ Exists | "Copy result summary" (`#copyBtn`) copies headline + breakdown + tool URL. Good. |
| Related tools | ⚠️ Weak | 4 same-category-first buttons, but buried in the SEO column of `.calc-foot`, below the fold, generic ("Related tools"), no reason to click, no values carried over. |
| Site-level share row | ❌ Dead code | JS targets `#site-share`, but no such element exists in the body (0 matches) — it silently does nothing. |
| Save calculation / history | ❌ Absent | **Zero `localStorage` anywhere.** Reload = all inputs reset to example values, currency resets to $. The user's own work evaporates — the single biggest comeback killer. |
| Recently used / favourites | ❌ Absent | Returning user lands on Amazon calculator (homepage) or a bare tool page with no memory of them. |
| Bookmark / add-to-home-screen prompt | ❌ Absent | No prompt, no `beforeinstallprompt`, favicon is empty (`<link rel="icon" href="data:,">`). |
| Deep-link with inputs | ❌ Absent | Shared/copied links open the tool with example values — recipient can't see the result that was shared, sender can't revisit their own numbers. |
| Print / PDF | ❌ Absent | No `@media print`, no print button. Printing today prints hero + grid + ads. |
| PWA manifest / service worker | ❌ Absent | No manifest, no icons (192/512), no `theme-color`. |
| Email capture | ❌ Absent | Correctly absent for now — needs owner approval (design in §6). |
| Return-visit hook / streak | ❌ Absent | Daily Profit Goal tool exists (`dailygoal`) but remembers nothing between visits. |
| Privacy page | ⚠️ Needs 1 line | Says "Calculations run in your browser. We do not collect the numbers you enter." Still true with localStorage, but add: "Saved calculations are stored only on your device." |

**Verdict:** the site is built to be *shared* but not to be *returned to*. Sharing brings a new visitor once; nothing gives either person a reason or an easy path back. The fix is memory: the site must remember the user's numbers, tools, and goal — on their device, no account needed.

## 2. Psychology — why these features work

- **Endowment / IKEA effect:** numbers a user typed feel like *their* work. If the site keeps them, leaving feels like losing something (loss aversion); returning feels like resuming, not restarting. Autosave + saved history is therefore #1.
- **Habit loop (cue → routine → reward):** sellers already have a daily cue (checking orders/ads). Attach the routine "check my profit numbers" to that cue; reward = verdict + goal progress bar. Streak + daily-goal persistence makes the loop visible.
- **Zeigarnik / open loop:** an unfinished goal ("+3.2 sales/day to hit $3,000") nags until closed. Persisting the goal keeps the loop open between visits.
- **Goal-gradient:** progress bars (already in results) pull harder as they fill — but only if progress survives a reload.
- **Commitment & consistency:** bookmarking / installing / saving is a tiny public-to-self commitment; people return to tools they deliberately kept.
- **Variable reward:** each product check gives a verdict (good/warn/bad) — inherently re-checkable with new products. Recents + cross-sell lower the cost of the next check.
- **Anti-patterns to avoid:** exit-intent popups, fake countdowns, account walls, prompt on first paint, streak-shaming copy. Trust is the brand ("every line of the maths shown"); retention tricks that feel like traps will cost more than they gain. Every prompt below is frequency-capped and dismissible.

## 3. Ranked comeback system (impact / effort, 1–5)

| # | Feature | Impact | Effort | Why |
|---|---|---|---|---|
| 1 | **Autosave inputs + currency, restore on return; named Saved Calculations history** | 5 | 2 | Removes re-typing friction; creates endowment. Foundation for everything else. |
| 2 | **"Continue where you left off" + Recently used + ★ Favourites strip** | 5 | 2 | Returning user is recognised in 1 second, one tap back into their tool. |
| 3 | **Deep-link share/copy "with my numbers" + native share sheet** | 4 | 2 | Shared link reproduces the exact result; sender's own saved/shared links become comeback paths. Opt-in only (numbers visible to recipient). |
| 4 | **Bookmark / Add-to-home-screen prompt (engagement-triggered, capped)** | 4 | 1 | Cheapest permanent cue on the user's device. Only after real engagement, snooze 30 days on dismiss. |
| 5 | **Next-step cross-sell after verdict (reason + values carried over)** | 4 | 2 | Turns one calculation into a session; teaches the other 17 tools in context. Upgrades buried Related Tools. |
| 6 | Daily profit-goal check-in streak (bonus snippet) | 3 | 2 | Daily cue + loss aversion; only works once #1 persists the goal. Gentle copy, no shaming. |
| 7 | Print / Save-as-PDF result (bonus snippet) | 3 | 1 | Sellers file/share PDFs with partners & accountants; printed sheet carries URL back. |
| 8 | PWA manifest + icons (+ optional network-first SW) | 3 | 2 | Enables real install prompt (#4) and home-screen icon. Needs 192/512 icons designed. SW caution: stale fee presets — network-first for HTML, never cache-first. |
| 9 | Email capture: "Fee-change alerts + monthly profit checklist" | 4 | 4 | Strongest owned channel long-term, but **owner approval + provider + GDPR/double-opt-in** required. Design only (§6). |
| 10 | Fee-preset "what changed" note on return | 2 | 2 | Later, once presets actually update: "Etsy preset updated since your last visit" is a genuine reason to re-check numbers. |

**Ship order:** 1 → 2 → 4 → 3 → 5 in one release; 6+7 same release if time; 8 with icon design; 9 only after owner decision.

## 4. Coordinator implementation notes (read before pasting)

1. **Do not paste into 19 files by hand if avoidable.** Extract snippets into `/assets/retention.css` + `/assets/retention.js` and add two tags to each page — otherwise every future fix is 19 edits and pages will drift. If pasting inline, the identical block goes in all 19 files.
2. **Paste JS just before `</body>`, after the main `<script>`** — snippets use existing globals: `TOOLS`, `state`, `renderCalc()`, `openTool()`, `toolById()`, `toolUrl()`, `copyText()`, `CUR`. CSS goes at the end of the existing `<style>`.
3. **`renderCalc()` wipes `#calc` on every keystroke.** Anything injected inside `#calc` (buttons, next-step card) must re-inject after each render — the core snippet's `MutationObserver` + idempotent injectors handle this. Panels that must persist (history, strip, streak) mount **outside** `#calc`.
4. **Tool landing pages must not be hijacked:** autosave restores inputs/currency, but never auto-switches the tool on a `/tools/.../` page. The Continue strip offers the jump instead. (Deep-link `?t=` is the one exception — the user explicitly followed that link.)
5. **Privacy:** everything stays in `localStorage` under `spt:` keys; add the one line to the privacy page (§1) and keep the "Clear saved data" button. No analytics added by these snippets — measuring return rate needs a separate owner decision (privacy-respecting analytics).
6. **Test checklist:** type → reload → numbers restored; save → reload → history present, restore works; open 3 tools → strip shows recents, prompt appears once, dismiss → gone on reload; copy deep-link → private window → exact numbers; print preview shows only calculator; mobile: prompt shows Add-to-Home-Screen steps; dark mode check.

## 5. Snippets — Top 5 (+ bonuses)

### Snippet 0 — Core CSS + JS (paste once; all features depend on it)

```css
/* retention */
.spt-strip{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 16px}
.spt-strip .spt-lab{font-weight:700;font-size:.9rem}
.spt-chip{border:1px solid var(--line);background:var(--surface);color:var(--accent);border-radius:999px;padding:6px 14px;font-weight:600;cursor:pointer}
.spt-panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:18px 22px;margin:18px 0 8px}
.spt-panel h3{font-size:1.05rem;margin-bottom:6px}
.spt-panel .spt-sub{color:var(--muted);font-size:.9rem;margin:0 0 12px}
.spt-item{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;border-bottom:1px dashed var(--line);padding:9px 0}
.spt-item:last-child{border-bottom:0}
.spt-item .spt-name{font-weight:700}
.spt-item .spt-meta{color:var(--muted);font-size:.86rem}
.spt-item .spt-sp{margin-left:auto;display:flex;gap:8px}
.spt-mini{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:8px;padding:4px 12px;font-weight:600;cursor:pointer;font-size:.88rem}
.spt-mini:hover{border-color:var(--accent);color:var(--accent)}
.spt-next{margin-top:14px;background:var(--accent-soft);border-radius:12px;padding:14px}
.spt-next b{display:block;margin-bottom:2px}
.spt-next p{margin:0 0 10px;font-size:.93rem}
.spt-prompt{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:520px;margin:0 auto;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:16px 18px}
.spt-prompt b{display:block;margin-bottom:4px}
.spt-prompt p{margin:0 0 12px;color:var(--muted);font-size:.93rem}
.spt-prompt .spt-row{display:flex;gap:8px;flex-wrap:wrap}
.spt-dots{display:flex;gap:6px;margin:8px 0}
.spt-dot{width:26px;height:26px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:.68rem;font-weight:700;color:var(--muted)}
.spt-dot.on{background:var(--accent);border-color:var(--accent);color:#fff}
@media print{
  .strip,.hero,.adslot,footer,#product-check,.section,.share-row,.result-actions,.related,.spt-strip,.spt-panel,.spt-prompt,.spt-next{display:none!important}
  body{background:#fff}.calc{box-shadow:none;border:0;margin:0}
  .calc::after{content:"Calculated free at sellprofittools.com — estimates only, confirm current fees.";display:block;padding:16px 26px;color:#555;font-size:.85rem}
}
```

```js
/* SPT retention core — paste before </body>, AFTER the main script */
(function(){
"use strict";
window.SPT=window.SPT||{};
SPT.ls={
  get:function(k,d){try{var v=localStorage.getItem("spt:"+k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set:function(k,v){try{localStorage.setItem("spt:"+k,JSON.stringify(v));}catch(e){}},
  del:function(k){try{localStorage.removeItem("spt:"+k);}catch(e){}}
};
SPT.esc=function(s){return String(s).replace(/[&<>"']/g,function(c){
  return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
SPT.injectors=[];
SPT.onCalc=function(fn){SPT.injectors.push(fn);};
function runInjectors(){SPT.injectors.forEach(function(f){try{f();}catch(e){}});}
SPT.runInjectors=runInjectors;
var calc=document.getElementById("calc");
if(calc&&window.MutationObserver){
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(runInjectors,60);})
    .observe(calc,{childList:true});
}
})();
```

### Snippet 1 — Autosave + restore + Saved Calculations history (#1)

```js
/* SPT-1 autosave/restore + saved calculations */
(function(){
"use strict";
/* restore currency + inputs (never switch tool on a tool landing page) */
var cur=SPT.ls.get("cur",null);
if(cur&&["$","€","£"].indexOf(cur)>-1){
  window.CUR=cur;
  var sel=document.getElementById("currency"); if(sel)sel.value=cur;
  Array.prototype.forEach.call(document.querySelectorAll(".curSym"),function(s){s.textContent=cur;});
}
var savedVals=SPT.ls.get("vals",null);
if(savedVals)TOOLS.forEach(function(t){
  if(!savedVals[t.id])return;
  t.inputs.forEach(function(i){
    var v=parseFloat(savedVals[t.id][i[0]]);
    if(isFinite(v))state.vals[t.id][i[0]]=v;
  });
});
renderCalc();
if(window.renderProductCheck)renderProductCheck();

/* autosave on any calculator input / currency change (debounced) */
var saveT;
function autosave(){clearTimeout(saveT);saveT=setTimeout(function(){
  SPT.ls.set("vals",state.vals);SPT.ls.set("cur",window.CUR);
  SPT.ls.set("lastTool",state.tool);
},400);}
document.addEventListener("input",function(e){
  if(e.target.matches&&e.target.matches("#calc input[data-key]"))autosave();
});
var curSel=document.getElementById("currency");
if(curSel)curSel.addEventListener("change",autosave);

/* saved-calculations panel (outside #calc so re-renders can't wipe it) */
var calc=document.getElementById("calc");
var panel=document.createElement("section");
panel.className="spt-panel";panel.id="spt-history";
calc.parentNode.insertBefore(panel,calc.nextSibling);
function history(){return SPT.ls.get("history",[]);}
function renderHistory(){
  var h=history();
  var items=h.map(function(x){
    var d=new Date(x.ts);
    return '<div class="spt-item"><span class="spt-name">'+SPT.esc(x.name)+'</span>'
      +'<span class="spt-meta">'+SPT.esc(x.toolName)+" · "+SPT.esc(x.head)+" · "
      +d.toLocaleDateString()+'</span><span class="spt-sp">'
      +'<button class="spt-mini" data-spt-restore="'+x.id+'">Restore</button>'
      +'<button class="spt-mini" data-spt-del="'+x.id+'" aria-label="Delete saved calculation">✕</button>'
      +'</span></div>';
  }).join("");
  panel.innerHTML="<h3>Your saved calculations</h3>"
    +'<p class="spt-sub">Stored only on this device — no account, nothing uploaded. '
    +(h.length?"Pick up any check exactly where you left it."
              :"Use “Save this calculation” under any result to keep it here for next time.")
    +"</p>"+items
    +(h.length?'<p style="margin:12px 0 0"><button class="spt-mini" id="spt-clear">Clear all saved data</button></p>':"");
}
renderHistory();
panel.addEventListener("click",function(e){
  var r=e.target.getAttribute&&e.target.getAttribute("data-spt-restore");
  var del=e.target.getAttribute&&e.target.getAttribute("data-spt-del");
  if(r){
    var x=history().filter(function(i){return String(i.id)===r;})[0];
    if(!x)return;
    var t=toolById(x.tool);if(!t)return;
    t.inputs.forEach(function(i){
      var v=parseFloat(x.vals[i[0]]);if(isFinite(v))state.vals[t.id][i[0]]=v;
    });
    if(x.cur)window.CUR=x.cur;
    openTool(t.id,true);autosave();
  }
  if(del){
    SPT.ls.set("history",history().filter(function(i){return String(i.id)!==del;}));
    renderHistory();
  }
  if(e.target.id==="spt-clear"){
    ["history","vals","cur","lastTool","recent","favs","streak"].forEach(function(k){SPT.ls.del(k);});
    renderHistory();
  }
});

/* "Save this calculation" button, re-injected after every renderCalc */
SPT.onCalc(function(){
  var row=document.querySelector("#calc .result-actions");
  if(!row||document.getElementById("spt-save"))return;
  var b=document.createElement("button");
  b.className="btn";b.id="spt-save";b.type="button";b.textContent="Save this calculation";
  b.onclick=function(){
    var t=toolById(state.tool);
    var big=document.querySelector("#calc .headline .big");
    var head=big?big.textContent.replace(/\s+/g," ").trim():"";
    var name=prompt("Name this calculation (e.g. Blue mug — Etsy)",t.name);
    if(name===null)return;
    var h=history();
    h.unshift({id:Date.now(),name:name||t.name,tool:t.id,toolName:t.name,head:head,
      vals:JSON.parse(JSON.stringify(state.vals[t.id])),cur:window.CUR,ts:Date.now()});
    SPT.ls.set("history",h.slice(0,20));
    renderHistory();
    b.textContent="Saved ✓ — find it below the calculator";
    setTimeout(function(){b.textContent="Save this calculation";},2200);
  };
  row.appendChild(b);
});
SPT.runInjectors();
})();
```

### Snippet 2 — Continue / Recently used / ★ Favourites strip (#2)

```js
/* SPT-2 continue + recents + favourites */
(function(){
"use strict";
var grid=document.getElementById("grid");if(!grid)return;
var strip=document.createElement("div");
strip.className="spt-strip";strip.id="spt-strip";
grid.parentNode.insertBefore(strip,grid);
function recent(){return SPT.ls.get("recent",[]);}
function favs(){return SPT.ls.get("favs",[]);}
function chip(id,label){
  var t=toolById(id);if(!t)return "";
  return '<button class="spt-chip" data-spt-open="'+id+'">'+SPT.esc(label||t.name)+"</button>";
}
function renderStrip(){
  var last=SPT.ls.get("lastTool",null);
  var rec=recent().filter(function(id){return id!==last;}).slice(0,4);
  var fv=favs();
  if(!last&&!rec.length&&!fv.length){strip.innerHTML="";return;}
  strip.innerHTML=(last?'<span class="spt-lab">Continue:</span>'+chip(last,"↩ "+toolById(last).name):"")
    +(rec.length?'<span class="spt-lab">Recent:</span>'+rec.map(function(id){return chip(id);}).join(""):"")
    +(fv.length?'<span class="spt-lab">★ Favourites:</span>'+fv.map(function(id){return chip(id);}).join(""):"");
}
renderStrip();
strip.addEventListener("click",function(e){
  var id=e.target.getAttribute&&e.target.getAttribute("data-spt-open");
  if(id)openTool(id,true);
});
/* record recents + open-count by wrapping the existing openTool */
var origOpen=window.openTool;
window.openTool=function(id,scroll){
  var rec=[id].concat(recent().filter(function(x){return x!==id;})).slice(0,6);
  SPT.ls.set("recent",rec);
  SPT.ls.set("lastTool",id);
  SPT.ls.set("opens",SPT.ls.get("opens",0)+1);
  origOpen(id,scroll);
  renderStrip();
};
/* favourite toggle under the result */
SPT.onCalc(function(){
  var row=document.querySelector("#calc .result-actions");
  if(!row||document.getElementById("spt-fav"))return;
  var b=document.createElement("button");
  b.className="btn";b.id="spt-fav";b.type="button";
  function label(){b.textContent=(favs().indexOf(state.tool)>-1?"★ Favourited":"☆ Favourite tool");}
  label();
  b.onclick=function(){
    var f=favs(),i=f.indexOf(state.tool);
    if(i>-1)f.splice(i,1);else f.push(state.tool);
    SPT.ls.set("favs",f);label();renderStrip();
  };
  row.appendChild(b);
});
SPT.runInjectors();
})();
```

### Snippet 3 — Deep-link "copy/share with my numbers" + native share (#3)

Explicit opt-in only: the generic share row stays as-is; these buttons warn that anyone with the link sees the numbers (costs included). Only non-default inputs are encoded, so links stay short.

```js
/* SPT-3 deep-link with inputs + native share */
(function(){
"use strict";
function enc(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))))
  .replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function dec(s){s=s.replace(/-/g,"+").replace(/_/g,"/");
  while(s.length%4)s+="=";
  return JSON.parse(decodeURIComponent(escape(atob(s))));}
function deepLink(){
  var t=toolById(state.tool),diff={};
  t.inputs.forEach(function(i){
    if(state.vals[t.id][i[0]]!==i[3])diff[i[0]]=state.vals[t.id][i[0]];
  });
  return toolUrl(t)+"?t="+t.id+"&c="+encodeURIComponent(window.CUR)
    +(Object.keys(diff).length?"&v="+enc(diff):"");
}
/* apply an incoming deep link (explicit user intent — may switch tool) */
try{
  var q=new URLSearchParams(location.search),tid=q.get("t");
  if(tid&&toolById(tid)){
    var t=toolById(tid),vals=q.get("v")?dec(q.get("v")):{};
    t.inputs.forEach(function(i){
      var v=parseFloat(vals[i[0]]);if(isFinite(v))state.vals[t.id][i[0]]=v;
    });
    if(q.get("c"))window.CUR=q.get("c");
    openTool(t.id,false);
    document.getElementById("calc").scrollIntoView({block:"start"});
  }
}catch(e){}
SPT.onCalc(function(){
  var row=document.querySelector("#calc .result-actions");
  if(!row||document.getElementById("spt-link"))return;
  var b=document.createElement("button");
  b.className="btn";b.id="spt-link";b.type="button";
  b.textContent="Copy link with my numbers";
  b.title="Anyone with this link sees the numbers you entered, including costs.";
  b.onclick=function(){
    copyText(deepLink(),function(){
      b.textContent="Link copied ✓ — it shows your numbers";
      setTimeout(function(){b.textContent="Copy link with my numbers";},2600);
    });
  };
  row.appendChild(b);
  if(navigator.share){
    var s=document.createElement("button");
    s.className="btn";s.id="spt-share";s.type="button";s.textContent="Share result…";
    s.onclick=function(){
      var t=toolById(state.tool);
      var big=document.querySelector("#calc .headline .big");
      navigator.share({title:t.name+" — Sell Profit Tools",
        text:(big?big.textContent.replace(/\s+/g," ").trim()+" · ":"")+"Checked free with Sell Profit Tools:",
        url:deepLink()}).catch(function(){});
    };
    row.appendChild(s);
  }
});
SPT.runInjectors();
})();
```

### Snippet 4 — Bookmark / Add-to-home-screen prompt (#4)

Shows only after engagement (≥3 tool opens, or a save/copy), never on first paint, dismiss = 30-day snooze, hidden when already installed (standalone).

```js
/* SPT-4 bookmark / install prompt (engagement-triggered, capped) */
(function(){
"use strict";
var deferred=null;
window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault();deferred=e;
});
function engaged(){
  return SPT.ls.get("opens",0)>=3
      || SPT.ls.get("history",[]).length>=1
      || SPT.ls.get("copied",0)>=1;
}
document.addEventListener("click",function(e){
  if(e.target.id==="copyBtn"||e.target.id==="pc-copy"){
    SPT.ls.set("copied",SPT.ls.get("copied",0)+1);
  }
  maybeShow();
});
function maybeShow(){
  if(document.getElementById("spt-prompt"))return;
  if(window.matchMedia("(display-mode: standalone)").matches)return;
  var dismissed=SPT.ls.get("promptDismissed",0);
  if(Date.now()-dismissed<30*24*3600*1000)return;
  if(!engaged())return;
  var ua=navigator.userAgent;
  var isIOS=/iPhone|iPad|iPod/.test(ua), isMac=/Macintosh/.test(ua);
  var how=deferred?"Install it as an app — one tap from your home screen, your saved calculations included."
    :isIOS?"Tap Share, then “Add to Home Screen” — your saved calculations will be one tap away."
    :"Press "+(isMac?"⌘D":"Ctrl+D")+" to bookmark it — your saved calculations will be waiting when you come back.";
  var box=document.createElement("div");
  box.className="spt-prompt";box.id="spt-prompt";box.setAttribute("role","dialog");
  box.innerHTML="<b>Keep Sell Profit Tools handy?</b><p>"+how+"</p>"
    +'<div class="spt-row">'
    +(deferred?'<button class="btn primary" id="spt-install">Install app</button>':"")
    +'<button class="btn" id="spt-prompt-ok">Got it</button>'
    +'<button class="btn" id="spt-prompt-no">Not now</button></div>';
  document.body.appendChild(box);
  function close(){SPT.ls.set("promptDismissed",Date.now());box.remove();}
  document.getElementById("spt-prompt-ok").onclick=close;
  document.getElementById("spt-prompt-no").onclick=close;
  var inst=document.getElementById("spt-install");
  if(inst)inst.onclick=function(){
    deferred.prompt();
    deferred.userChoice.then(function(){deferred=null;close();});
  };
}
setTimeout(maybeShow,1500);
})();
```

### Snippet 5 — Next-step cross-sell after the verdict, values carried over (#5)

Replaces the *job* of the buried Related Tools (keep those for SEO/internal links). One suggested next step, with a reason, at the moment of peak engagement — right under the verdict.

```js
/* SPT-5 next-step cross-sell with value carry-over */
(function(){
"use strict";
var NEXT={
  amazon:["profitscore","Score this product 0–100 before you reorder or scale ads."],
  etsy:["pricing","Work backwards from the margin you want to the price you should charge."],
  ebay:["feecompare","See what the same product keeps on Amazon, Etsy and Shopify."],
  margin:["pricing","Turn this margin into a selling price for your next product."],
  landed:["feecompare","Now check which marketplace keeps the most of that landed cost."],
  breakeven:["dailygoal","Turn break-even into a daily sales target."],
  roas:["adbreakeven","Find the ROAS below which your ads start losing money."],
  pricing:["pricepsych","Test whether a charm price lifts conversion without killing margin."],
  discount:["bundle","Bundles often beat discounts — check the profit difference."],
  dimweight:["landed","Add dimensional weight into your full landed cost."],
  feecompare:["winner","Run the winning channel through the Product Winner Checker."],
  profitscore:["dailygoal","Set the daily sales pace this score deserves."],
  winner:["dailygoal","Turn a winning product into a daily profit goal."],
  pricepsych:["discount","Check what a sale price does to this margin."],
  bundle:["profitscore","Score the bundle as its own product."],
  returns:["margin","See your true margin after returns are priced in."],
  adbreakeven:["roas","Check your current ROAS against that break-even line."],
  dailygoal:["bundle","Bundles raise profit per order — fewer sales to hit the goal."]
};
var CARRY=["price","cost","ads","returns","shipCost","shipCharged","goal","perSale"];
SPT.onCalc(function(){
  var verdict=document.querySelector("#calc .verdict");
  if(!verdict||document.getElementById("spt-next"))return;
  var next=NEXT[state.tool];if(!next)return;
  var target=toolById(next[0]);if(!target||target.id===state.tool)return;
  var box=document.createElement("div");
  box.className="spt-next";box.id="spt-next";
  box.innerHTML="<b>Next step: "+SPT.esc(target.name)+"</b><p>"+SPT.esc(next[1])
    +" Your numbers carry over.</p>"
    +'<button class="btn primary" type="button">Open '+SPT.esc(target.name)+" →</button>";
  verdict.parentNode.insertBefore(box,verdict.nextSibling);
  box.querySelector("button").onclick=function(){
    var from=state.vals[state.tool];
    target.inputs.forEach(function(i){
      if(CARRY.indexOf(i[0])>-1&&isFinite(from[i[0]]))state.vals[target.id][i[0]]=from[i[0]];
    });
    openTool(target.id,true);
  };
});
SPT.runInjectors();
})();
```

### Bonus A — Daily profit-goal check-in streak (#6)

Mounts above the tool grid. Pairs with the existing Daily Profit Goal tool; goal inputs already persist via Snippet 1. Copy is encouraging, never shaming; missing a day just restarts the count.

```js
/* SPT-6 daily check-in streak */
(function(){
"use strict";
var grid=document.getElementById("grid");if(!grid)return;
function dayKey(d){return d.getFullYear()+"-"
  +String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function days(){return SPT.ls.get("streak",[]);}
function streak(){
  var set={},n=0,d=new Date();
  days().forEach(function(k){set[k]=1;});
  if(!set[dayKey(d)])d.setDate(d.getDate()-1); /* today not yet checked: count to yesterday */
  while(set[dayKey(d)]){n++;d.setDate(d.getDate()-1);}
  return n;
}
var box=document.createElement("div");
box.className="spt-panel";box.id="spt-streak";
grid.parentNode.insertBefore(box,grid);
function render(){
  var set={},labels=["S","M","T","W","T","F","S"],dots="";
  days().forEach(function(k){set[k]=1;});
  for(var i=6;i>=0;i--){
    var d=new Date();d.setDate(d.getDate()-i);
    dots+='<span class="spt-dot'+(set[dayKey(d)]?" on":"")+'">'+labels[d.getDay()]+"</span>";
  }
  var n=streak(),done=!!set[dayKey(new Date())];
  box.innerHTML="<h3>Daily profit check-in"+(n?" — "+n+"-day streak":"")+"</h3>"
    +'<p class="spt-sub">Two minutes a day: check yesterday’s sales against your profit goal.</p>'
    +'<div class="spt-dots">'+dots+"</div>"
    +'<div style="display:flex;gap:8px;flex-wrap:wrap">'
    +'<button class="btn primary" id="spt-checkin" type="button">'
    +(done?"Checked in today ✓":"I checked my numbers today")+"</button>"
    +'<button class="btn" id="spt-goal" type="button">Open Daily Profit Goal</button></div>';
  document.getElementById("spt-checkin").onclick=function(){
    var arr=days(),today=dayKey(new Date());
    if(arr.indexOf(today)===-1){arr.push(today);SPT.ls.set("streak",arr.slice(-60));}
    render();
  };
  document.getElementById("spt-goal").onclick=function(){openTool("dailygoal",true);};
}
render();
})();
```

### Bonus B — Print / Save-as-PDF button (#7; print CSS already in Snippet 0)

```js
/* SPT-7 print / PDF */
SPT.onCalc(function(){
  var row=document.querySelector("#calc .result-actions");
  if(!row||document.getElementById("spt-print"))return;
  var b=document.createElement("button");
  b.className="btn";b.id="spt-print";b.type="button";b.textContent="Print / Save PDF";
  b.onclick=function(){window.print();};
  row.appendChild(b);
});
SPT.runInjectors();
```

## 6. Design-only: PWA (#8) and email capture (#9)

**PWA manifest** — add `/manifest.webmanifest`, link it + `<meta name="theme-color" content="#0c2233">` in every `<head>`, design 192×192 and 512×512 icons (current favicon is empty; `og-image.svg` is the starting artwork). This is what makes Snippet 4's real install prompt fire on Android/Chrome.

```json
{
  "name": "Sell Profit Tools",
  "short_name": "Profit Tools",
  "description": "Free profit calculators for Amazon, Etsy, eBay and Shopify sellers.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0c2233",
  "theme_color": "#0c2233",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ]
}
```

Service worker: optional phase 2. If added, **network-first for HTML** (fee presets must never go stale silently), cache-first only for icons/fonts. A stale-preset PWA would damage the trust the whole site is built on.

**Email capture — needs owner approval before any build.** Design: one offer, *"Fee-change alerts + a monthly profit checklist. One email a month, no spam."* Placement: under Saved Calculations panel and in footer — **never** a popup, never gating a calculator. Requirements before launch: owner chooses provider (e.g. Buttondown/MailerLite/ConvertKit), double opt-in, GDPR-compliant consent text + privacy page update, unsubscribe in every mail, and a real first checklist to send (don't collect emails with nothing to deliver). Value exchange is genuine: marketplace fees *do* change, and "your saved Etsy calculation may be out of date" is the strongest legitimate comeback email this site can send.

## 7. What success looks like (measure later, owner decision)

No tracking is added by these snippets. When the owner approves privacy-respecting analytics, measure: return-visitor share, saves per 100 sessions, deep-links created, prompt install/bookmark rate, next-step click rate, streak day-7 retention. Until then, the local counters (`spt:opens`, history length) exist only to time prompts on-device.

**Bottom line for Masum:** today a user who calculates, leaves, and returns finds example numbers and no memory of them — comeback depends on Google sending them again. With Snippets 1+2+4 alone (one release, no backend, no accounts), the site remembers their numbers, greets them with their tools, and sits on their home screen. That is the difference between a calculator people *found once* and a tool sellers *keep*.
