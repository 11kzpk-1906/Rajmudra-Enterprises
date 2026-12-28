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
const parallaxImages=$(".about-image img,.service-large .service-image img");
if(!reduceMotion&&parallaxImages.length){let parallaxTick=false;const moveParallax=()=>{if(parallaxTick)return;parallaxTick=true;requestAnimationFrame(()=>{parallaxImages.forEach(img=>{const rect=img.parentElement.getBoundingClientRect(),center=rect.top+rect.height/2-innerHeight/2,shift=Math.max(-12,Math.min(12,-center*.018));img.style.translate="0 "+shift+"px"});parallaxTick=false})};addEventListener("scroll",moveParallax,{passive:true});moveParallax()}
if(!reduceMotion&&window.matchMedia("(pointer:fine)").matches){
 $(".service-card").forEach(card=>{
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
$$(".service-card[data-service]").forEach(card=>card.addEventListener("click",()=>{const select=$('select[name="service"]',form||document);if(select)select.value=card.dataset.service}));
const form=$("#enquiryForm"),status=$("#formStatus");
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