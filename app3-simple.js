"use strict";const SBS_LOOK={light:"light",white:"light",dusk:"dusk"};function sbsRoad(s){const t=window.SB_TRAIL_FRONT&&SB_TRAIL_FRONT(()=>window.SB_TRAIL||window.SB_TRAIL_HOME);if(!t||!s)return null;const e=state.trailCourse;state.trailCourse="honey";try{const a=t.seq(s),n=t.reachIn(s,a),r=t.frontier(s),l=t.actsOf("honey")||[];return{nodes:a.map((p,h)=>{const d=p.kind==="unit"?String(p.u.title||""):"Checkpoint",b=d.indexOf(" — ");return{k:h,act:p.act,kind:p.kind,id:p.kind==="unit"?p.u.id:p.id,title:b>0?d.slice(0,b):d,sub:p.kind==="chk"?"a mixed quiz":b>0?d.slice(b+3):"",walked:t.passedNode(s,p),open:h<=n,now:h===r}}),acts:l,fr:r,rc:n}}catch{return null}finally{state.trailCourse=e}}const sbsActName=s=>String(s&&s.title||"").replace(/^Act [IVX]+ · /,""),sbsIc=(s,t,e)=>{try{return iconSVG(s,t||20,e)}catch{return""}};function sbsGo(s,t,e,a){return`<button class="sbs-go" data-act="${t}"${e!=null?` data-arg="${escA(String(e))}"`:""}${a?` aria-label="${escA(a)}"`:""}>${esc(s)}</button>`}function sbsBtn(s,t,e,a){return`<button class="sbs-btn" data-act="${t}"${e!=null?` data-arg="${escA(String(e))}"`:""}>${a?sbsIc(a,18):""}<span>${esc(s)}</span></button>`}const sbsStat=(s,t)=>`<div class="sbs-stat"><b>${esc(String(s))}</b><span>${esc(t)}</span></div>`,sbsArt=(s,t)=>`<img class="sbs-art${t?" dim":""}" src="app-art/map-${escA(s)}.webp" alt="" loading="lazy" decoding="async">`;function sbsToday(s){const t=s.today&&s.today.d===todayKey()?s.today:null,e=t?(t.res||[]).length:0,a=t?(t.res||[]).filter(c=>c.ok).length:0,n=!!(t&&t.done),r=(()=>{try{return firstDay(s)}catch{return!1}})(),l=(()=>{try{return window.SB_NEXT_STEP?SB_NEXT_STEP():null}catch{return null}})(),o=oneLevel(s),p=homeDueWords(s).length,h=weekProgress(s).words,d=sbsHalf(s),b=!!d||(()=>{try{return!!(window.SB_RESUME&&SB_RESUME())}catch{return!1}})(),x=b?"Carry on":"Start",u=!r&&!n,i=r?`<section class="sbs-block"><div class="sbs-num">10</div><div class="sbs-bt"><b>Today's ten</b><span>Starts tomorrow</span></div></section>`:`<section class="sbs-block${u?" sbs-now":""}">
        <div class="sbs-num">${n?a:e||10}</div>
        <div class="sbs-bt"><b>Today's ten</b><span>${n?"spelled right today":e?"words done":"words · about 5 min"}</span></div>
        ${n?sbsBtn("See it","openToday"):u?sbsGo(e?"Carry on":"Start","openToday",null,"Today's ten: "+(e?"carry on":"start")):""}</section>`,g=l&&l.ready&&!l.allDone?`<section class="sbs-block sbs-learn${u?"":" sbs-now"}">
      ${sbsArt(l.actId)}
      <div class="sbs-learn-t"><span class="sbs-tag">${d?"You are half way through":"Up next to learn"}</span><b>${esc(d?d.title:l.title)}</b><span>${esc(sbsActName({title:l.act}))}</span></div>
      ${u?sbsBtn(x,"simpleGo"):sbsGo(x,"simpleGo",null,x+": "+(d?d.title:l.title))}</section>`:"";return`<div class="sbs-page">
    <p class="sbs-tag">Hi, ${esc(s.name||"speller")}</p>
    <h1 class="sbs-h">Today</h1>
    ${i}${sbsHomework(s)}${g}
    <section class="sbs-stats">${sbsStat(h,"mastered this week")}${sbsStat(p,p===1?"word to revise":"words to revise")}${sbsStat(o.level,"your level")}</section>
  </div>`}function sbsHomework(s){return(s.hw&&s.hw.items||[]).filter(e=>e&&!e.done).length?`<section class="sbs-list">${sbsBtn("My homework","openHomework",null,"pencil")}</section>`:""}const sbsQuizAct=()=>{const s=sbsRoad(active()),t=state.trailChk||state.trailUnit,e=s&&s.nodes.find(a=>a.id===t);return e&&e.act||"meadow"},sbsQuizBar=()=>{const s=state.tq,t=(s.items||[]).length||1,e=s.over?t:s.i;return`<div class="sbs-qbar" role="progressbar" aria-label="How far you are" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${e}"><i style="width:${Math.round(e/t*100)}%"></i></div>`},SBS_STEP=124,sbsHex=(s,t)=>`<span class="sbs-hex ${s}"><svg viewBox="0 0 76 86" aria-hidden="true"><path d="M38 6 70 24.5v37L38 80 6 61.5v-37z"/></svg><span class="sbs-hi">${t}</span></span>`,sbsRoadName=s=>{let t=String(s||"");const e=t.indexOf(": ");t.length>30&&e>13&&(t=t.slice(0,e));const a=t.split(" / ");return stopName(a.length>3?a.slice(0,3).join(" / ")+" …":t)},sbsLearnHead=()=>`<div class="sbs-hrow"><h1 class="sbs-h">Learn</h1>${sbsBtn("My lists","openMyLists",null,"cards")}</div>`;function sbsLearn(s){const t=sbsRoad(s);if(!t)return`<div class="sbs-page">${sbsLearnHead()}<section class="sbs-block"><div class="sbs-bt"><b>The road is still arriving</b></div></section></div>`;const e=(t.nodes[Math.min(t.fr,t.nodes.length-1)]||{}).act,a=t.acts.some(i=>i.id===state.sRegion)?state.sRegion:e,n=t.acts.find(i=>i.id===a)||t.acts[0]||{},r=t.nodes.filter(i=>i.act===n.id),l=sbsHalf(s),o=i=>i%2?80:20,p=i=>SBS_STEP*(i+.5),h=SBS_STEP*r.length,d=i=>r.slice(0,i+1).map((g,c)=>c?`C${o(c-1)} ${p(c-1)+SBS_STEP*.62} ${o(c)} ${p(c)-SBS_STEP*.62} ${o(c)} ${p(c)}`:`M${o(0)} ${p(0)}`).join(" ");let b=-1;r.forEach((i,g)=>{(i.walked||i.now)&&b===g-1&&(b=g)});const x=r.map((i,g)=>{const c=i.kind==="chk",f=sbsRoadName(i.title),w=g%2?" r":"",v=i.now?sbsHex("now",`<span class="sbs-hav">${(()=>{try{return avatarSVG(s.avatar,46)}catch{return""}})()}</span>`):sbsHex(i.walked?"walked":i.open?c?"chk":"open":"locked",i.walked?sbsIc("check",30,3):i.open?c?sbsIc("flag",26,2.2):`<b>${g+1}</b>`:sbsIc("lock",24,2.2));if(i.now){const m=l&&l.uid===i.id;return`<div class="sbs-row sbs-now${w}" data-k="${i.k}">
      <button class="sbs-cell" data-act="simpleStop" data-arg="${i.k}" tabindex="-1" aria-hidden="true">${v}</button>
      <div class="sbs-name"><b>${esc(f)}</b>${sbsGo(m?"Carry on":"Start","simpleStop",i.k,(m?"Carry on: ":"Start: ")+f)}</div></div>`}const k=f+(i.walked?" — walked. Walk it again":i.open?"":" — opens when the stop before it is walked");return`<button class="sbs-row${w}${i.open?"":" locked"}" data-act="simpleStop" data-arg="${i.k}" data-k="${i.k}"${i.open?"":' aria-disabled="true"'} aria-label="${escA(k)}"><span class="sbs-cell">${v}</span><span class="sbs-name"><b>${esc(f)}</b></span></button>`}).join(""),u=t.acts.map((i,g)=>{const c=t.nodes.filter(m=>m.act===i.id),f=c.filter(m=>m.walked).length,w=i.id===e,v=c.some(m=>m.open),k=c.length&&f===c.length?"Walked":w?"You are here":f?f+(f===1?" stop walked":" stops walked"):v?"Open":"Ahead";return`<button class="sbs-region${i.id===a?" on":""}" data-act="simpleRegion" data-arg="${escA(i.id)}" aria-pressed="${i.id===a}">
      ${sbsArt(i.id,!v)}<span class="sbs-rt"><span class="sbs-rk">Region ${g+1}</span><b>${esc(sbsActName(i))}</b><span>${esc(k)}</span></span></button>`}).join("");return state.sSpot!==!1&&(state.sSpot=!1,Promise.resolve().then(sbsSpot)),`<div class="sbs-page">
    ${sbsLearnHead()}
    <section class="sbs-road" aria-label="${escA("The road through "+sbsActName(n))}" data-region="${escA(n.id||"")}">
      <div class="sbs-paint"><img src="app-art/map-${escA(n.id||"meadow")}.webp" alt="" loading="lazy" decoding="async"></div>
      <p class="sbs-place"><b>${esc(sbsActName(n))}</b></p>
      <div class="sbs-path" style="height:${h}px"><svg viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path class="bed" d="${d(r.length-1)}"/>${b>0?`<path class="gold" d="${d(b)}"/>`:""}</svg>${x}</div>
    </section>
    <h2 class="sbs-h2">Every region</h2>
    <section class="sbs-regions">${u}</section>
    <section class="sbs-list">${sbsBtn("See the painted map","openTrail",null,"flag")}</section>
  </div>`}function sbsSpot(){try{const s=document.querySelector(".sbs-row.sbs-now");if(!s||state.nav!=="simple"||state.sTab!=="learn")return;const t=s.getBoundingClientRect(),e=window.innerHeight;if(t.top>=80&&t.bottom<=e-90)return;window.scrollTo(0,Math.max(0,window.scrollY+t.top-e*.38))}catch{}}const sbsHalf=s=>{const t=s&&s.walk;return t&&!t.done&&Array.isArray(t.steps)&&t.i>0&&Date.now()-(t.at||0)<14*864e5?t:null};function sbsReview(s){const t=homeDueWords(s),e=864e5,a=Date.now(),n=new Set(t),r=(s.missed||[]).filter(o=>o&&o.w&&o.ts&&a-o.ts<e&&!n.has(nkey(o.w))).map(o=>nkey(o.w)),l=o=>`<button class="sbs-chip" data-act="say" data-arg="${escA(o)}" aria-label="${escA("Hear "+o)}">${sbsIc("volume",16)}<span>${esc(o)}</span></button>`;return`<div class="sbs-page">
    <h1 class="sbs-h">Review</h1>
    <section class="sbs-block${t.length?" sbs-now":""}">
      <div class="sbs-num">${t.length}</div>
      <div class="sbs-bt"><b>${t.length===1?"Word to revise":"Words to revise"}</b><span>${t.length?"missed on an earlier day":"nothing due today"}</span></div>
      ${t.length?sbsGo("Revise","openRevisions",null,"Revise "+t.length+(t.length===1?" word":" words")):""}</section>
    ${t.length?`<section class="sbs-chips">${t.slice(0,30).map(l).join("")}</section>`:""}
    ${r.length?`<h2 class="sbs-h2">Back tomorrow</h2><section class="sbs-chips">${[...new Set(r)].slice(0,30).map(l).join("")}</section>`:""}
    <section class="sbs-list">${sbsBtn("More practice in the Word Gym","openCoach",null,"pencil")}</section>
  </div>`}function sbsTile(s){const t=!!s.lock,e=window.SB_ASSET_V?"?v="+window.SB_ASSET_V:"",a=s.pic?`<img src="${escA(s.pic.indexOf("?")<0?s.pic+e:s.pic)}" alt="" loading="lazy" decoding="async">`:`<span class="sbs-face" style="background:${escA(s.grad||"var(--s-surf2)")}">${s.face||""}</span>`,n=t?"Family plan":s.sub||"";return`<button class="sbs-tile${t?" locked":""}" data-act="${s.act}"${s.arg?` data-arg="${escA(s.arg)}"`:""} data-door="${escA(s.k)}"${t?` aria-label="${escA(s.name+" — comes with the family plan")}"`:""}>
    <span class="sbs-tp" aria-hidden="true">${a}</span><span class="sbs-tt"><b>${esc(s.name)}</b>${n?`<span>${t?sbsIc("lock",14):""}${esc(n)}</span>`:""}</span></button>`}function sbsExplore(){const s=a=>{try{return!window.SB_ENT||SB_ENT.has(a)}catch{return!0}},t=playCardsShown().map(a=>{const n=playCardPicture(a,!1),r=playCardLive(a);return sbsTile({k:a.k,name:playCardName(a.k),act:"playCard",arg:a.k,sub:r?a.tag:"Coming",pic:n,grad:(PLAY_ART[a.k]||{}).grad,face:n?"":playCardFace(a,76,64)})}).join(""),e=LIB_DOORS.map(([a,n,r,l,o])=>sbsTile({k:"lib-"+l,name:a,act:n,arg:r,pic:"app-art/lib-"+l+".webp",lock:!!o&&!s("trainTools")}));return e.push(sbsTile({k:"books",name:"The Book Series",act:"openBooks",pic:"app-art/lib-books.webp",lock:!s("books")})),anlOpen()&&e.push(sbsTile({k:"analogy",name:"Analogies",act:"setNav",arg:"analogy",pic:"app-art/anl-ponds.webp"})),`<div class="sbs-page">
    <h1 class="sbs-h">Explore</h1>
    <section class="sbs-list">${sbsBtn("Look up any word","openFinder",null,"search")}${state.feedOff?"":sbsBtn("My Feed","setNav","feed","feed")}</section>
    <h2 class="sbs-h2">Games</h2>
    <section class="sbs-tiles" data-shelf="games">${t}</section>
    <h2 class="sbs-h2">Library</h2>
    <section class="sbs-tiles" data-shelf="library">${e.join("")}</section>
  </div>`}function sbsMe(s){const t=oneLevel(s),e=state.children||[];let a=0;try{a=window.SB_TRAIL_STOPS?SB_TRAIL_STOPS(s):0}catch{}const n=e.map((r,l)=>l===state.activeIdx?"":`<button class="sbs-btn" data-act="famSwitch" data-arg="${l}">${sbsIc("user",18)}<span>${esc(r.name||"Speller")}</span></button>`).join("");return`<div class="sbs-page">
    <h1 class="sbs-h">Me</h1>
    <section class="sbs-block sbs-me">
      <div class="sbs-av">${(()=>{try{return avatarSVG(s.avatar,72)}catch{return""}})()}</div>
      <div class="sbs-bt"><b>${esc(s.name||"Speller")}</b><span>${esc(t.label)}</span></div></section>
    <section class="sbs-stats">${sbsStat(masteredCount(),"words mastered")}${sbsStat(a,a===1?"stop walked":"stops walked")}${sbsStat(s.coins||0,"coins")}</section>
    ${n?`<h2 class="sbs-h2">Switch speller</h2><section class="sbs-list">${n}</section>`:""}
    <h2 class="sbs-h2">My things</h2>
    <section class="sbs-list">
      ${sbsBtn("Avatars","drawer","collection","user")}
      ${sbsBtn("Medals","drawer","medals","medal")}
      ${sbsBtn("Shop","setNav","shop","shop")}
    </section>
    <h2 class="sbs-h2">Settings</h2>
    <section class="sbs-list">
      ${sbsBtn("Sound, look and comfort","openSettings",null,"gear")}
      ${sbsBtn("Grown-ups","setNav","parent","lock")}
      ${sbsBtn("Use the full Bizzing Bee","simpleOff",null,"home")}
    </section>
  </div>`}function viewSimple(){const s=active();if(!s)return"";const t=state.sTab;return t==="learn"?sbsLearn(s):t==="review"?sbsReview(s):t==="explore"?sbsExplore():t==="me"?sbsMe(s):sbsToday(s)}const sbsOwn=()=>state.nav==="walk"&&(state.wkAsk?/^list:/.test(state.wkAsk):!!state.wkOwn)||state.nav==="builder"&&!!state.mlBld;function viewSimpleShell(s,t){sbsCss(),Promise.resolve().then(sbsFit);const e=state,a=e.sTab||"today",n=SBS_LOOK[e.mode]||"light",r=`<span class="sbs-brand"><span class="sbs-logo">${(()=>{try{return mascotSVG("happy")}catch{return""}})()}</span><span><i>Bizzing</i> Bee</span></span>`;if(e.nav!=="simple"){const o=sbsOwn()?"My lists":(SIMPLE_TABS.find(b=>b[0]===a)||SIMPLE_TABS[0])[1],p="Close — back to "+o,h=e.nav==="firstword",d=e.nav==="trail"&&e.trailView==="quiz"&&!!e.tq;return`<div class="sbs sbs-focus" data-sbs-look="${n}">${t||""}${SB_SHELL.demoBar()}
      ${h?"":`<div class="sbs-fbar"><button class="sbs-x" data-act="simpleBack" aria-label="${escA(e.nav==="walk"&&window.SB_WALK?SB_WALK.clear(p,"Exit"):p)}">${sbsIc("close",22,2.4)}</button>${e.nav==="walk"&&window.SB_WALK?SB_WALK.bar():d?sbsQuizBar():""}</div>`}${d?`<img class="sbs-bg" src="app-art/map-${escA(sbsQuizAct())}.webp" alt="" loading="lazy" decoding="async">`:""}
      <div class="sb-content sbs-main sbs-mainf">${s}</div></div>`}const l=SIMPLE_TABS.map(([o,p,h])=>`<button class="sbs-tab" data-act="simpleTab" data-arg="${o}" aria-current="${o===a?"page":"false"}">${sbsIc(h,22,o===a?2.4:2)}<span>${p}</span></button>`).join("");return`<div class="sbs" data-sbs-look="${n}">${t||""}${SB_SHELL.demoBar()}
    <aside class="sbs-rail">${r}<nav class="sbs-tabs" aria-label="Primary">${l}</nav></aside>
    <div class="sbs-top">${r}</div>
    <div class="sb-content sbs-main" data-swipe="simple">${s}</div>
    <nav class="sbs-bar" aria-label="Primary">${l}</nav></div>`}function sbsCss(){if(document.getElementById("sbs-css"))return;const s=document.createElement("style");s.id="sbs-css",s.textContent=`
.sbs{--s-bg:#F4F5F7;--s-rail:#FFFFFF;--s-surf:#FFFFFF;--s-surf2:#E9ECF0;--s-ink:#15171B;--s-muted:#596170;--s-acc:#F5B01A;--s-acc-ink:#15171B;--s-tint:#FFF3D2;--s-good:#1F8A4C;
  --s-text:'Hanken Grotesk',system-ui,sans-serif;--s-display:var(--s-text);--s-word:var(--s-text);--display:var(--s-display);
  position:relative;z-index:1;min-height:100dvh;background:var(--s-bg);color:var(--s-ink);font-family:var(--s-text);font-size:17px;line-height:1.5}
.sbs[data-sbs-look="dusk"]{--s-bg:#0B0D10;--s-rail:#000000;--s-surf:#15181D;--s-surf2:#1F232A;--s-ink:#F4F5F6;--s-muted:#A6ADB8;--s-acc:#FFC233;--s-acc-ink:#0B0D10;--s-tint:#2A2310;--s-good:#5BD08A}
/* THE FONTS: one family in three roles, so a child sees one a, one g and one l everywhere — titles and numbers (Hanken 900,
   set tight), text (400–800), spelled words (700, open spacing). Sono stays for the miss panel's letter-by-letter compare,
   where equal widths line the letters up. The easy-to-read font (Settings) wins over all three, as in the full app. */
:root[data-font="easy"] .sbs{--s-text:var(--body)}
.sbs *{box-sizing:border-box}
.sbs .sbs-main{max-width:1000px;margin:0 auto;padding:20px 20px 110px}
.sbs-page{display:flex;flex-direction:column;gap:14px}
.sbs-h{margin:2px 0 6px;font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:clamp(40px,10vw,60px);line-height:1;color:var(--s-ink)}
.sbs-hrow{position:sticky;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-8px 0;padding:8px 0;background:var(--s-bg)}.sbs-hrow .sbs-h{margin:0}.sbs-hrow .sbs-btn{flex:0 1 auto;min-width:0;background:var(--s-surf)}@media (max-width:380px){.sbs-hrow{gap:8px}.sbs-hrow .sbs-btn{padding:0 12px;gap:7px}}
.sbs-h2{margin:18px 0 0;font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:26px;line-height:1.05;color:var(--s-ink)}
.sbs-tag{margin:0;font-size:15px;line-height:1.3;font-weight:700;color:var(--s-muted)}
.sbs-block{display:flex;align-items:center;gap:16px;padding:18px 20px;border-radius:18px;background:var(--s-surf);min-height:96px}
.sbs-block.sbs-now{background:var(--s-tint)}
.sbs-num{font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:56px;line-height:.9;min-width:1.2em;color:var(--s-ink)}
.sbs-now .sbs-num{color:var(--s-ink)}
.sbs-bt{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}.sbs-bt b{font-size:20px;line-height:1.2}.sbs-bt span{color:var(--s-muted);font-size:15px}
.sbs-go{flex-shrink:0;min-height:52px;padding:0 26px;border:0;border-radius:14px;background:var(--s-acc);color:var(--s-acc-ink);font:800 17px/1 var(--s-text);cursor:pointer}
.sbs-go:focus-visible,.sbs-btn:focus-visible,.sbs-tab:focus-visible,.sbs-region:focus-visible,.sbs-chip:focus-visible,.sbs-tile:focus-visible,.sbs-x:focus-visible,.sbs .td-tool:focus-visible,.sbs .td-check:focus-visible,.sbs .td-next:focus-visible{outline:3px solid var(--s-acc);outline-offset:2px}
.sbs-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;flex-shrink:0;min-height:48px;padding:0 18px;border:0;border-radius:14px;background:var(--s-surf2);color:var(--s-ink);font:700 16px/1.1 var(--s-text);cursor:pointer}
.sbs-learn{padding:0;overflow:hidden;align-items:stretch;min-height:132px}
.sbs-learn .sbs-art{width:38%;max-width:260px;object-fit:cover;flex-shrink:0}
.sbs-learn-t{display:flex;flex-direction:column;justify-content:center;gap:3px;flex:1;min-width:0;padding:16px 0}.sbs-learn-t b{font-size:21px;line-height:1.2}.sbs-learn-t>span:last-child{color:var(--s-muted);font-size:15px}
.sbs-learn>.sbs-go,.sbs-learn>.sbs-btn{align-self:center;margin-right:18px}
.sbs-stats{display:flex;flex-wrap:wrap;gap:10px}.sbs-stats>*{flex:1 1 86px}
.sbs-stat{display:flex;flex-direction:column;gap:2px;padding:16px;border-radius:18px;background:var(--s-surf)}
.sbs-stat b{font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:44px;line-height:1}.sbs-stat span{color:var(--s-muted);font-size:15px;line-height:1.3}
.sbs-road{position:relative;border-radius:26px;background:var(--s-surf2);overflow:clip}
.sbs-paint{position:absolute;inset:0}.sbs-paint img{position:sticky;top:0;display:block;width:100%;height:min(100%,100dvh);object-fit:cover}
.sbs[data-sbs-look="dusk"] .sbs-paint img{filter:brightness(.55) saturate(.9)}
.sbs-place{position:relative;display:flex;justify-content:center;margin:0;padding:18px 16px 4px}.sbs-place b{max-width:100%;padding:9px 18px;border-radius:14px;background:var(--s-surf);font-family:var(--s-display);font-weight:900;letter-spacing:-.02em;font-size:21px;line-height:1.15;text-align:center}
.sbs-path{container-type:inline-size;position:relative;max-width:560px;margin:0 auto 14px}.sbs-path>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.sbs-path path{fill:none;stroke-linecap:round;vector-effect:non-scaling-stroke}.sbs-path .bed{stroke:#fff;stroke-opacity:.82;stroke-width:15}.sbs[data-sbs-look="dusk"] .sbs-path .bed{stroke:#2A2E37;stroke-opacity:.9}.sbs-path .gold{stroke:var(--s-acc);stroke-width:9}
.sbs-row{position:relative;display:flex;align-items:center;gap:8px;width:100%;height:124px;padding:0 10px 0 calc(20% - 42px);border:0;background:none;color:var(--s-ink);font:inherit;text-align:left;cursor:pointer}
.sbs-row.r{flex-direction:row-reverse;padding:0 calc(20% - 42px) 0 10px;text-align:right}
.sbs-cell{flex-shrink:0;display:block;padding:0;border:0;background:none;color:inherit;cursor:pointer}
.sbs-hex{position:relative;display:block;width:84px;height:95px}.sbs-hex svg{display:block;width:100%;height:100%}.sbs-hex>svg path{fill:var(--s-surf);stroke:var(--s-surf);stroke-width:9;stroke-linejoin:round;vector-effect:none}
.sbs-hi{position:absolute;inset:0;display:grid;place-items:center;color:var(--s-ink)}.sbs-hi svg{width:auto;height:auto}.sbs-hi b{font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:30px;line-height:1}
.sbs-hex.walked>svg path{fill:#F5B01A;stroke:#F5B01A}.sbs-hex.walked .sbs-hi{color:#3A2100}
.sbs-hex.chk>svg path{fill:#4A35B8;stroke:#4A35B8}.sbs-hex.chk .sbs-hi{color:#fff}
.sbs-hex.locked>svg path{fill:#D9DDE4;stroke:#D9DDE4}.sbs-hex.locked .sbs-hi{color:#5A6270}.sbs[data-sbs-look="dusk"] .sbs-hex.locked>svg path{fill:#2A2E37;stroke:#2A2E37}.sbs[data-sbs-look="dusk"] .sbs-hex.locked .sbs-hi{color:#A6ADB8}
.sbs-hex.now{width:94px;height:106px}.sbs-now .sbs-cell{margin:0 -5px}.sbs-hex.now>svg path{fill:var(--s-surf);stroke:var(--s-acc)}.sbs-hav{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;overflow:hidden}.sbs-hav svg,.sbs-hav img{width:100%;height:100%}
.sbs-name{display:block;min-width:0;padding:9px 14px;border-radius:14px;background:var(--s-surf)}.sbs-name b{display:block;text-wrap:balance;font-size:17px;line-height:1.2;font-weight:800}
@container (max-width:290px){.sbs-row:not(.sbs-now) .sbs-name{padding:8px 9px}}
.sbs-row.locked{cursor:default}.sbs-row.locked .sbs-name{background:color-mix(in srgb,var(--s-surf) 88%,var(--s-surf2))}.sbs-row.locked .sbs-name b{color:var(--s-muted);font-weight:700}
.sbs-row.sbs-now{cursor:default;z-index:2}.sbs-row.sbs-now .sbs-name{display:flex;flex-direction:column;gap:9px;padding:12px 12px 12px;border-radius:18px;text-align:left;box-shadow:0 6px 20px rgba(20,14,40,.18)}.sbs-row.sbs-now .sbs-name b{font-size:19px}
.sbs-row.sbs-now .sbs-go{min-height:50px;padding:0 24px}
.sbs-row:focus-visible{outline:none}.sbs-row:focus-visible .sbs-name{outline:3px solid var(--s-acc);outline-offset:3px}
@media (min-width:700px){.sbs-name b{font-size:19px}.sbs-row.sbs-now .sbs-name b{font-size:22px}}
@media (prefers-reduced-motion:no-preference){:root:not([data-motion="off"]) .sbs-hex.now{animation:sbs-hop 2.4s ease-in-out infinite}}@keyframes sbs-hop{50%{transform:translateY(-6px)}}
.sbs-regions{display:grid;grid-template-columns:1fr;gap:10px}
.sbs-region{position:relative;display:flex;align-items:center;gap:14px;min-height:92px;padding:0 16px 0 0;border:0;border-radius:18px;overflow:hidden;background:var(--s-surf);color:var(--s-ink);text-align:left;font:inherit;cursor:pointer}
.sbs-region.on{box-shadow:inset 0 0 0 3px var(--s-acc)}
.sbs-region .sbs-art{width:34%;min-width:84px;max-width:150px;align-self:stretch;height:auto;object-fit:cover;flex-shrink:0}
.sbs-art.dim{filter:saturate(.45) brightness(.86)}
.sbs-rt{display:flex;flex-direction:column;gap:1px;min-width:0;padding:12px 0}.sbs-rt b{font-size:18px;line-height:1.2}.sbs-rt span{font-size:15px;color:var(--s-muted)}.sbs-rt .sbs-rk{font-weight:700}
.sbs-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (min-width:600px){.sbs-tiles{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}}
.sbs-tile{display:flex;flex-direction:column;padding:0;border:0;border-radius:18px;overflow:hidden;background:var(--s-surf);color:var(--s-ink);text-align:left;font:inherit;cursor:pointer}
.sbs-tp{display:block;width:100%;aspect-ratio:16/9;background:var(--s-surf2);overflow:hidden}.sbs-tp img{display:block;width:100%;height:100%;object-fit:cover}
.sbs-tp{position:relative}.sbs-face{position:absolute;inset:0;display:grid;place-items:center}.sbs-tp .sbs-face img{position:absolute;inset:6px 0;height:calc(100% - 12px);object-fit:contain}.sbs-tile.locked .sbs-tp{filter:saturate(.45) brightness(.86)}
.sbs-tt{display:flex;flex-direction:column;gap:2px;padding:11px 12px 13px}.sbs-tt b{font-size:16px;line-height:1.2;font-weight:800}
.sbs-tt span{display:flex;align-items:center;gap:5px;color:var(--s-muted);font-size:14px;line-height:1.3}
.sbs-chips{display:flex;flex-wrap:wrap;gap:8px}
.sbs-chip{display:inline-flex;align-items:center;gap:7px;min-height:46px;padding:0 16px;border:0;border-radius:999px;background:var(--s-surf);color:var(--s-ink);font:700 17px/1 var(--s-text);text-transform:lowercase;cursor:pointer}
.sbs-list{display:flex;flex-direction:column;gap:8px}.sbs-list .sbs-btn{justify-content:flex-start;min-height:56px;background:var(--s-surf)}
.sbs-me .sbs-av{width:72px;height:72px;flex-shrink:0;border-radius:50%;overflow:hidden;background:var(--s-surf2);display:grid;place-items:center}
.sbs-me .sbs-av svg,.sbs-me .sbs-av img{width:100%;height:100%}
.sbs-brand{display:flex;align-items:center;gap:10px;font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:22px;line-height:1;color:var(--s-ink)}
.sbs-brand i{font-style:normal;color:var(--s-ink)}.sbs-brand>span:last-child{white-space:nowrap}
.sbs-logo{display:block;width:32px;height:36px;flex-shrink:0}.sbs-logo svg{width:100%;height:100%}
.sbs-top{display:none}
.sbs-rail{display:none}
.sbs-bar{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;padding:6px 6px calc(6px + env(safe-area-inset-bottom));background:var(--s-rail);box-shadow:0 -1px 0 var(--s-surf2)}
.sbs-tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:56px;border:0;border-radius:12px;background:transparent;color:var(--s-muted);font:700 13px/1.1 var(--s-text);cursor:pointer}
.sbs-tab[aria-current="page"]{color:var(--s-ink)}
.sbs-tab[aria-current="page"] svg{color:var(--s-acc)}
.sbs[data-sbs-look="light"] .sbs-tab[aria-current="page"] svg{color:#B57900}
.sbs-bg{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none}.sbs[data-sbs-look="dusk"] .sbs-bg{filter:brightness(.55) saturate(.9)}
.sbs-qbar{flex:1;height:14px;max-width:420px;margin:0 auto;border-radius:999px;background:color-mix(in srgb,var(--s-muted) 30%,transparent);overflow:hidden}.sbs-qbar i{display:block;height:100%;border-radius:999px;background:var(--s-acc);transition:width .3s}
.sbs .tq{--bg2:var(--s-surf);--surface:var(--s-surf2);--surface2:var(--s-surf2);--text:var(--s-ink);--muted:var(--s-muted);--good:var(--s-good);--accent:#4A35B8;--chip:var(--s-surf);--line:transparent;--display:var(--s-display);position:relative;z-index:1;max-width:620px!important;padding-top:20px;color:var(--s-ink);font-family:var(--s-text)}
.sbs[data-sbs-look="dusk"] .tq{--accent:#6B55DA}
.sbs .tq .tq-top,.sbs .tq .tq-keys{display:none!important}
.sbs .tq .tq-card{border-radius:26px!important;padding:26px 22px!important;box-shadow:none!important}
.sbs .tq .tq-kind{font-family:var(--s-text)!important;font-size:21px!important;letter-spacing:0!important;text-transform:none!important;font-weight:800!important;color:var(--s-ink)!important;margin-bottom:16px!important}
.sbs .tq .tq-say{min-height:64px;padding:0 28px!important;font-size:19px!important;box-shadow:none!important}.sbs .tq .tq-d{font-size:18px!important;line-height:1.4;font-weight:500!important;color:var(--s-ink)!important;margin:18px 0 6px!important}
.sbs .tq .tq-in{max-width:none!important;min-height:72px;font-family:var(--s-word);font-size:30px!important;font-weight:700!important;border-radius:16px!important;border-color:transparent!important}.sbs .tq .tq-in:focus{box-shadow:0 0 0 3px var(--s-acc)}
.sbs .tq .tq-in::placeholder{font-size:19px;letter-spacing:.02em}
.sbs .tq .tq-q{font-size:20px!important;line-height:1.35!important;font-weight:700!important}.sbs .tq .tq-opt{min-height:60px;padding:14px 16px!important;border-radius:16px!important;align-items:center!important;font-size:17px!important}
.sbs .tq .tq-go{width:100%;min-height:60px;border-radius:16px!important;background:var(--s-acc)!important;color:var(--s-acc-ink)!important;border:0!important;font-size:19px!important;font-weight:800!important;box-shadow:none!important}
.sbs .tq-over button{min-height:56px;font-size:17px!important}.sbs .tq-over h2{font-size:28px!important}.sbs .tq-over p{font-size:17px!important;line-height:1.4}
.sbs .fw-card{margin:max(24px,9dvh) auto 0!important;padding:28px 22px!important;border-radius:26px!important;box-shadow:none!important;background:var(--s-surf)!important}
.sbs .fw-card h1{font-family:var(--s-display)!important;font-weight:900;letter-spacing:-.03em;font-size:34px!important;line-height:1.05}
.sbs .fw-say{background:var(--s-surf2)!important;color:var(--s-ink)!important}.sbs .fw-row{flex-direction:column;gap:12px!important}
.sbs .fw-in{width:100%!important;min-height:72px;border:0!important;border-radius:16px!important;background:var(--s-surf2)!important;color:var(--s-ink)!important;font-family:var(--s-word);font-size:30px!important;font-weight:700;letter-spacing:.06em}
.sbs .fw-in:focus,.sbs .fw-in:focus-visible{outline:3px solid var(--s-acc)!important;outline-offset:2px}
.sbs .fw-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:60px!important;border-radius:16px!important;background:var(--s-acc)!important;color:var(--s-acc-ink)!important;font-size:19px!important;box-shadow:none!important}.sbs .fw-skip{font-size:16px!important;color:var(--s-muted)!important}
.sbs-focus .sbs-fbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;padding:10px 14px;background:color-mix(in srgb,var(--s-bg) 88%,transparent);backdrop-filter:blur(8px)}
.sbs-x{width:48px;height:48px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--s-surf2);color:var(--s-ink);cursor:pointer}
.sbs .sbs-mainf{padding-top:4px;padding-bottom:40px}
.sbs .fw-in::placeholder{font-size:19px;letter-spacing:.02em}
/* ?demo's label (family-shell demoBar): one short line above everything. In the desktop grid it spans both columns — left to
   itself it took the rail's column and squeezed the page into a strip */
.sbs>.sb-demo-bar{position:relative;z-index:31;grid-column:1/-1;min-height:44px;padding:0 14px;gap:0 10px;background:var(--s-tint);color:var(--s-ink);font-size:13px}
.sbs>.sb-demo-bar .sb-demo-x{display:none}.sbs>.sb-demo-bar b{letter-spacing:0;text-transform:none}.sbs>.sb-demo-bar a{display:inline-flex;align-items:center;justify-content:center;min-width:52px;min-height:44px}
/* the X already closes to the tab: a pill back to a full-app front page (Home, Play, the Library) would be a second way to the same place */
.sbs-mainf [data-act="goHome"][aria-label^="Back to"],.sbs-mainf [data-act="openGames"][aria-label^="Back to"],.sbs-mainf [data-act="setNav"][data-arg="explore"][aria-label^="Back to"]{display:none!important}
.sbs-main[data-swipe]{touch-action:pan-y pinch-zoom;overflow-x:clip}
/* a finger sliding right on a page that cannot scroll sideways is the browser's Back on a touch-screen laptop: it threw a child out of a word */
html:has(.sbs-focus){overscroll-behavior-x:none}
@media (prefers-reduced-motion:no-preference){:root:not([data-motion="off"]) .sbs-in-r{animation:sbs-r .18s ease-out}:root:not([data-motion="off"]) .sbs-in-l{animation:sbs-l .18s ease-out}}
@keyframes sbs-r{from{transform:translateX(32px);opacity:.3}}@keyframes sbs-l{from{transform:translateX(-32px);opacity:.3}}
@media (max-width:560px){.sbs-block{flex-wrap:wrap}.sbs-block>.sbs-go,.sbs-block>.sbs-btn{width:100%}
  .sbs-learn{flex-direction:column;gap:0}.sbs-learn .sbs-art{width:100%;max-width:none;height:112px}.sbs-learn-t{padding:14px 18px 12px}
  .sbs-block.sbs-learn>.sbs-go,.sbs-block.sbs-learn>.sbs-btn{width:auto;align-self:stretch;margin:0 18px 18px}.sbs-stat{padding:12px}.sbs-stat b{font-size:36px}.sbs-stat span{font-size:14px}}
/* Today's ten inside the frame: today.js draws it, unchanged; only its look is the simple one. The X is its way out, so its own
   back pill and head step aside; the pips are the progress bar; the check is the one honey button. */
.sbs .td-page .sb-phead,.sbs .td-page .sb-phead+p{display:none!important}
.sbs .td-pips{gap:6px;margin:6px 0 16px}.sbs .td-pips i{height:10px;border:0;background:var(--s-surf2)}.sbs .td-pips i.now{background:var(--s-acc)}.sbs .td-pips i.ok{background:var(--s-good)}
.sbs .td-card,.sbs .td-fin{border:0;box-shadow:none;border-radius:20px;background:var(--s-surf);padding:22px 20px}.sbs .td-card::before,.sbs .td-card::after,.sbs .td-fin::before,.sbs .td-fin::after{display:none}
.sbs .td-meta{color:var(--s-muted);font-size:15px}.sbs .td-due{background:var(--s-tint);color:var(--s-ink)}
.sbs .td-tool{border:0;border-radius:14px;background:var(--s-surf2);color:var(--s-ink);min-height:48px}
.sbs .td-mean{font-size:17px;color:var(--s-ink);margin:4px 0 16px}
.sbs .td-in{min-height:64px;border:0;border-radius:16px;background:var(--s-surf2);color:var(--s-ink);font-family:var(--s-word);font-weight:700;font-size:30px;letter-spacing:.06em}
.sbs .td-check kbd,.sbs .td-next kbd,.sbs .td-tool kbd{font-family:var(--s-text)}@media (hover:none),(max-width:560px){.sbs .td-page kbd{display:none}}
.sbs .td-in:focus,.sbs .td-in:focus-visible{outline:3px solid var(--s-acc)!important;outline-offset:2px;box-shadow:none!important}
.sbs .td-check,.sbs .td-next{min-height:60px;border:0;border-radius:16px;background:var(--s-acc);color:var(--s-acc-ink);font-size:17px}
.sbs .td-yes{min-height:60px;border-radius:16px;font-size:18px}
.sbs .sb-miss{border:0!important;border-radius:16px!important;background:var(--s-surf2)!important}.sbs .sb-mdl{font-size:13px!important;letter-spacing:0!important;text-transform:none!important}
.sbs .sb-mwhy>span+span{font-size:16px!important}.sbs .sb-miss>div:first-child{font-size:17px!important}.sbs .sb-mwhy+div{font-size:14px!important}
.sbs .td-fh{font-family:var(--s-display);font-weight:900;letter-spacing:-.03em;font-size:32px;line-height:1.05;color:var(--s-ink)}
.sbs-chip,.sbs .td-chip{max-width:100%;white-space:nowrap}.sbs .td-chip{border:0;background:var(--s-surf2);color:var(--s-ink);font-family:var(--s-text);font-size:16px}.sbs .td-chip.ok{box-shadow:inset 0 0 0 2px var(--s-good)}.sbs .td-chip.no{box-shadow:inset 0 0 0 2px var(--s-muted)}
@media (min-width:900px){
  .sbs{display:grid;grid-template-columns:240px 1fr}
  .sbs.sbs-focus{display:block}
  .sbs-rail{display:flex;flex-direction:column;gap:22px;position:sticky;top:0;height:100dvh;padding:24px 16px;background:var(--s-rail)}
  .sbs-tabs{display:flex;flex-direction:column;gap:4px}
  .sbs-rail .sbs-tab{flex:none;flex-direction:row;justify-content:flex-start;gap:12px;min-height:48px;padding:0 14px;font-size:16px}
  .sbs-rail .sbs-tab[aria-current="page"]{background:var(--s-surf2)}
  .sbs-bar{display:none}
  .sbs .sbs-main{width:100%;padding:36px 44px 60px}
  .sbs-regions{grid-template-columns:1fr 1fr}
}`,document.head.appendChild(s)}let _sbsCx=null;const SBS_FIT=".sbs-place b,.sbs-name b,.wk-word,.wk-h,.wk-h3,.wk-do,.wk-opt,.wk-tile,.wk-slot,.wk-soft span,.wk-soft,.wk-yes b,.wk-cap,.wk-mean,.tq-opt span,.tq-q,.tq-go,.sbs-h,.sbs-h2,.sbs-go,.sbs-btn,.sbs-page b,.sbs-page .sbs-num,.sbs-tag,.ml-w,.ml-ask,.sbs-bt span,.sbs-learn-t span,.sbs-stat span,.sbs-st span,.sbs-rt span,.sbs-tt span,.sbs-chip,.sbs-tab span,.sbs .td-chip";function sbsFit(){try{[...document.querySelectorAll(".sbs")].flatMap(t=>[...t.querySelectorAll(SBS_FIT)]).filter(t=>(t.style.fontSize="",!0)).filter(t=>t.clientWidth>0&&t.scrollWidth>t.clientWidth).forEach(t=>{let e=parseFloat(getComputedStyle(t).fontSize);for(;e>13&&t.scrollWidth>t.clientWidth;)e=Math.max(13,e-.5),t.style.fontSize=e+"px"}),sbsFitWord(document.querySelector(".sbs .td-in"))}catch{}}try{document.fonts.ready.then(sbsFit),document.fonts.addEventListener("loadingdone",sbsFit)}catch{}window.addEventListener("resize",()=>{state.simple&&sbsFit()});function sbsFitWord(s){if(!s||(s.style.fontSize=s.style.letterSpacing="",!s.value))return;const t=getComputedStyle(s),e=parseFloat(t.fontSize)||30,a=(parseFloat(t.letterSpacing)||0)/e,n=s.value.length,r=s.clientWidth-parseFloat(t.paddingLeft)-parseFloat(t.paddingRight)-4;_sbsCx=_sbsCx||document.createElement("canvas").getContext("2d"),_sbsCx.font=`${t.fontWeight} ${e}px ${t.fontFamily}`;const l=_sbsCx.measureText(s.value).width,o=b=>Math.floor(e*r/(l+b*e*n)*10)/10;if(r<=0||l+a*e*n<=r)return;const p=parseFloat(getComputedStyle(document.getElementById("root")).zoom)||1,h=Math.max(13,16/p);let d=o(a);d<20&&(s.style.letterSpacing=".01em",d=Math.min(20,o(.01))),s.style.fontSize=Math.max(h,d)+"px"}document.addEventListener("input",s=>{s.target&&s.target.matches&&s.target.matches(".sbs .td-in")&&sbsFitWord(s.target)}),window.addEventListener("keydown",s=>{try{if(s.key!=="ArrowLeft"&&s.key!=="ArrowRight"||s.metaKey||s.ctrlKey||s.altKey||!state.simple||state.nav!=="simple"||state.screen!=="app"||document.querySelector("[data-trap],.arc-play,.arc-menu")||s.target&&s.target.closest&&s.target.closest("input,textarea,select"))return;s.preventDefault(),app.simpleSwipe(s.key==="ArrowRight"?1:-1)}catch{}}),Object.assign(app,{simpleTab:s=>{state.sTab=SIMPLE_TABS.some(t=>t[0]===s)?s:"today",s!=="learn"&&(state.sRegion=null),state.sSpot=!0,set({nav:"simple",screen:"app"});try{window.scrollTo(0,0)}catch{}},simpleSwipe:s=>{const t=SIMPLE_TABS.findIndex(n=>n[0]===(state.sTab||"today")),e=SIMPLE_TABS[t+ +s];if(!e)return;app.simpleTab(e[0]);const a=document.querySelector(".sbs-page");a&&a.classList.add(+s>0?"sbs-in-r":"sbs-in-l")},simpleBack:()=>{try{SB_SHELL.leaveDrill()}catch{}try{window.SB_WALK&&SB_WALK.hush()}catch{}if(sbsOwn()){state.mlBld=0,app.openMyLists();return}state.mlBld=0,state.sSpot=!0,set({nav:"simple",screen:"app",game:null})},simpleRegion:s=>{state.sRegion=String(s||""),render()},simpleStop:s=>{const t=sbsRoad(active()),e=t&&t.nodes[+s];if(!e||!e.open){try{flash("That stop opens when the one before it is walked.")}catch{}return}if(state.trailCourse="honey",e.kind==="unit"){state.wkAsk=e.id,set({nav:"walk",screen:"app"});try{window.scrollTo(0,0)}catch{}}else app.trailChk("honey|"+e.id)},simpleGo:()=>{const s=sbsHalf(active()),t=(()=>{try{return SB_NEXT_STEP()}catch{return null}})(),e=a=>{state.wkAsk=a,set({nav:"walk",screen:"app"});try{window.scrollTo(0,0)}catch{}};if(s){e(s.uid);return}try{if(window.SB_RESUME&&SB_RESUME()&&app.resumeDrill){app.resumeDrill();return}}catch{}t&&t.ready&&!t.allDone&&t.kind==="unit"&&t.crs==="honey"?e(t.arg):app.goStep()},simpleOff:()=>{state.simple=!1;try{SB_STORE.set("simple","0")}catch{}state.sTab=null,app.setNav("home")}});
