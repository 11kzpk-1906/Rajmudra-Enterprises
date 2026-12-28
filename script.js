(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const header=$("#header"),progress=$("#progress"),toggle=$("#menuToggle"),nav=$("#nav"),loader=$("#introLoader");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroVideo=$(".hero-video");
if(heroVideo){heroVideo.addEventListener("error",()=>heroVideo.classList.add("video-unavailable"));heroVideo.addEventListener("canplay",()=>document.body.classList.add("has-hero-video"));}
document.documentElement.classList.add("js-motion");
const revealTargets=$$(".section-heading h2,.intro-grid h2,.approach-grid>div:first-child h2,.numbers-heading h2,.about-copy h2,.contact-copy h2,.principles article,.steps article,.service-card,.statement-content,.about-image,.number-grid article,.section-label");
revealTargets.forEach((el,i)=>{el.classList.add("reveal");if(el.matches(".principles article,.steps article,.number-grid article"))el.classList.add("reveal-delay-"+((i%3)+1))});
const revealObserver=!("IntersectionObserver" in window)?null:new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}}),{threshold:.14,rootMargin:"0px 0px -7% 0px"});
if(revealObserver)revealTargets.forEach(el=>revealObserver.observe(el));else revealTargets.forEach(el=>el.classList.add("is-visible"));
const revealHero=()=>document.body.classList.add("motion-ready");
let hasVisited=false;try{hasVisited=localStorage.getItem("rajmudra-intro-seen")==="1"}catch(_){}
if(loader&&!reduceMotion&&!hasVisited){document.body.classList.add("loader-active");setTimeout(()=>{loader.classList.add("is-leaving");document.body.classList.remove("loader-active");revealHero();try{localStorage.setItem("rajmudra-intro-seen","1")}catch(_){}},620)}else{loader?.remove();requestAnimationFrame(revealHero)}
const stats=$$(".count-value");
if(!reduceMotion&&"IntersectionObserver" in window&&stats.length){const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,target=Number(el.dataset.count)||0,start=performance.now(),duration=1450;const tick=now=>{const t=Math.min((now-start)/duration,1),ease=1-Math.pow(1-t,4);el.textContent=Math.round(target*ease).toLocaleString("en-IN");if(t<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);countObserver.unobserve(el)}),{threshold:.7});stats.forEach(el=>countObserver.observe(el))}
const parallaxImages=$$(".about-image img,.service-large .service-image img");
if(!reduceMotion&&parallaxImages.length){let parallaxTick=false;const moveParallax=()=>{if(parallaxTick)return;parallaxTick=true;requestAnimationFrame(()=>{parallaxImages.forEach(img=>{const rect=img.parentElement.getBoundingClientRect(),center=rect.top+rect.height/2-innerHeight/2,shift=Math.max(-12,Math.min(12,-center*.018));img.style.translate="0 "+shift+"px"});parallaxTick=false})};addEventListener("scroll",moveParallax,{passive:true});moveParallax()}
if(!reduceMotion&&window.matchMedia("(pointer:fine)").matches){
 $$(".service-card").forEach(card=>{
  card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="perspective(900px) rotateX("+(-y*3.5)+"deg) rotateY("+(x*4)+"deg) translateY(-3px)"});
  card.addEventListener("pointerleave",()=>card.style.transform="");
 });
}
const closeMenu=()=>{toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");nav?.classList.remove("open")};
toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");nav?.classList.toggle("open",open)});
$$("a",nav||document).forEach(a=>a.addEventListener("click",closeMenu));
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
let ticking=false;const onScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{header?.classList.toggle("scrolled",scrollY>45);const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";ticking=false})};
addEventListener("scroll",onScroll,{passive:true});onScroll();
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const form=$("#enquiryForm"),status=$("#formStatus");
$$(".service-card[data-service]").forEach(card=>card.addEventListener("click",()=>{const select=$('select[name="service"]',form||document);if(select)select.value=card.dataset.service}));
form?.addEventListener("submit",e=>{
 e.preventDefault();let valid=true;
 $$("input,select,textarea",form).forEach(field=>{const error=$(".field-error",field.parentElement);field.removeAttribute("aria-invalid");if(error)error.textContent="";if(!field.checkValidity()){valid=false;field.setAttribute("aria-invalid","true");if(error)error.textContent=field.validationMessage||"Please check this field."}});
 if(!valid){status.textContent="Please correct the highlighted fields and try again.";status.className="form-status is-error";$('[aria-invalid="true"]',form)?.focus();return}
 const data=new FormData(form),name=String(data.get("name")||"").trim(),phone=String(data.get("phone")||"").trim(),email=String(data.get("email")||"").trim(),service=String(data.get("service")||"").trim(),message=String(data.get("message")||"").trim();
 const body=["New project enquiry — Rajmudra Enterprises","","Name: "+name,"Phone: "+phone,"Email: "+email,"Service: "+service,"","Message:",message].join("\n");
 const wa="https://wa.me/919930899853?text="+encodeURIComponent(body),mail="mailto:info@rajmudraent.com?subject="+encodeURIComponent("Website enquiry — "+name)+"&body="+encodeURIComponent(body);
 status.replaceChildren();const intro=document.createElement("span");intro.textContent="Your enquiry is ready. Choose how you'd like to send it:";const links=document.createElement("div");links.className="delivery-links";
 const w=document.createElement("a");w.href=wa;w.target="_blank";w.rel="noopener noreferrer";w.textContent="SEND VIA WHATSAPP ↗";
 const m=document.createElement("a");m.href=mail;m.textContent="SEND VIA EMAIL ↗";links.append(w,m);status.append(intro,links);status.className="form-status is-ready";
});
$$("input,select,textarea",form||document).forEach(field=>field.addEventListener("input",()=>{if(field.checkValidity()){field.removeAttribute("aria-invalid");const error=$(".field-error",field.parentElement);if(error)error.textContent=""}}));
})();

/* COLD OPEN + LIQUID GLASS EXPERIENCE */
(()=>{"use strict";
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero=document.querySelector(".hero");
if(!hero)return;
const style=document.createElement("style");
style.textContent=`
.cold-open{position:fixed;inset:0;z-index:5000;display:grid;place-items:center;overflow:hidden;background:#11120f;color:#f4f5f2;isolation:isolate;transition:clip-path 1.15s cubic-bezier(.77,0,.175,1),opacity .6s ease;clip-path:inset(0)}
.cold-open:before{content:"";position:absolute;inset:-30%;opacity:.18;background:repeating-linear-gradient(112deg,transparent 0 70px,rgba(255,255,255,.12) 71px,transparent 72px 140px);transform:translateX(-8%);animation:cold-lines 2.8s ease-out both}
.cold-open:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,transparent 0 15%,rgba(0,0,0,.35) 78%);pointer-events:none}
.cold-open-inner{position:relative;z-index:1;width:min(1100px,84vw);text-align:left}
.cold-open-kicker{display:flex;align-items:center;gap:12px;color:rgba(244,245,242,.58);font:9px/1.2 Manrope,Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase}
.cold-open-kicker:before{content:"";width:28px;height:1px;background:#c84336}
.cold-open-title{margin:38px 0 28px;font:500 clamp(3.7rem,10vw,9rem)/.88 "Playfair Display",Georgia,serif;letter-spacing:-.065em}
.cold-open-title span{display:block;overflow:hidden}
.cold-open-title i{display:block;font-style:normal;transform:translateY(115%);animation:cold-word 1s cubic-bezier(.2,.75,.25,1) forwards}
.cold-open-title span:nth-child(2) i{animation-delay:.16s}
.cold-open-title span:nth-child(3) i{animation-delay:.32s;color:#c84336}
.cold-open-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;max-width:720px;color:rgba(244,245,242,.52);font:9px Manrope,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;opacity:0;animation:cold-fade .7s .75s ease forwards}
.cold-open-signal{position:absolute;left:0;bottom:-34px;width:100%;height:1px;background:rgba(255,255,255,.16);overflow:hidden}
.cold-open-signal:after{content:"";display:block;width:22%;height:100%;background:#c84336;animation:cold-signal 1.9s .4s cubic-bezier(.2,.75,.25,1) forwards}
.cold-open-skip{position:absolute;z-index:3;right:6vw;bottom:34px;border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:11px 16px;background:rgba(255,255,255,.06);color:#fff;font:9px Manrope,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
.cold-open.is-exiting{clip-path:inset(0 0 100% 0);pointer-events:none}
.hero-glass{position:absolute;z-index:3;right:var(--gutter);bottom:clamp(110px,16vh,180px);display:flex;align-items:center;gap:15px;padding:17px 20px;border:1px solid rgba(255,255,255,.2);border-radius:2px;background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.045));backdrop-filter:blur(22px) saturate(135%);-webkit-backdrop-filter:blur(22px) saturate(135%);box-shadow:0 18px 55px rgba(0,0,0,.18);color:#faf9f5;opacity:0;transform:translateY(18px);transition:opacity .8s .55s,transform .8s .55s cubic-bezier(.2,.75,.25,1)}
body.motion-ready .hero-glass{opacity:1;transform:translateY(0)}
.hero-glass strong{font:500 31px/.95 "Playfair Display",Georgia,serif;letter-spacing:-.04em}
.hero-glass span{display:block;max-width:130px;color:rgba(255,255,255,.68);font:8px/1.6 Manrope,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase}
@keyframes cold-word{to{transform:translateY(0)}}
@keyframes cold-fade{to{opacity:1}}
@keyframes cold-signal{to{width:100%}}
@keyframes cold-lines{to{transform:translateX(8%);opacity:.06}}
@media(max-width:760px){.cold-open-inner{width:88vw}.cold-open-title{font-size:clamp(3.4rem,13vw,5.4rem)}.cold-open-foot{font-size:7px}.cold-open-skip{right:6vw;bottom:22px}.hero-glass{right:6vw;bottom:88px;padding:12px 14px}.hero-glass strong{font-size:25px}.hero-glass span{font-size:7px;max-width:112px}}
@media(prefers-reduced-motion:reduce){.cold-open,.cold-open *,.hero-glass{animation:none!important;transition:none!important}.cold-open-title i,.cold-open-foot{transform:none!important;opacity:1!important}}
`;
document.head.append(style);
const panel=document.createElement("section");
panel.className="cold-open";panel.setAttribute("aria-label","Rajmudra introduction");
panel.innerHTML='<div class="cold-open-inner"><div class="cold-open-kicker">RAJMUDRA ENTERPRISES / AN INTRODUCTION</div><h2 class="cold-open-title"><span><i>YOUR BUSINESS</i></span><span><i>DOESN’T RUN</i></span><span><i>ON SCREENS.</i></span></h2><div class="cold-open-foot"><span>TECHNOLOGY · PEOPLE · PROGRESS</span><span>EST. FOR WHAT’S NEXT</span></div><div class="cold-open-signal"></div></div><button class="cold-open-skip" type="button">Skip introduction ↗</button>';
const seen=sessionStorage.getItem("rajmudra-cold-open-seen")==="1";
if(!seen&&!reduce){
 document.body.append(panel);document.body.style.overflow="hidden";
 const finish=()=>{if(!panel.isConnected)return;panel.classList.add("is-exiting");document.body.style.overflow="";sessionStorage.setItem("rajmudra-cold-open-seen","1");setTimeout(()=>panel.remove(),1250)};
 panel.querySelector(".cold-open-skip").addEventListener("click",finish);
 window.setTimeout(finish,3100);
}else panel.remove();
const glass=document.createElement("aside");
glass.className="hero-glass";glass.setAttribute("aria-label","Support response commitment");
glass.innerHTML='<strong>24<span style="font:500 11px Manrope,Arial,sans-serif;letter-spacing:.04em"> HRS</span></strong><span>Response commitment<br>Clear support, when it matters.</span>';
hero.append(glass);
})();