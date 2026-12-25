(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader=$("#siteLoader");
if(loader&&document.documentElement.classList.contains("show-loader")&&!reduce){
  let finished=false;
  const finish=()=>{if(finished)return;finished=true;loader.classList.add("is-done");try{localStorage.setItem("rajmudra-loader-seen","1")}catch(e){};setTimeout(()=>{loader.remove();document.documentElement.classList.remove("show-loader")},420)};
  if(document.readyState==="complete")setTimeout(finish,820);else addEventListener("load",()=>setTimeout(finish,820),{once:true});
  setTimeout(finish,1000);
}
const header=$("#siteHeader"),progress=$("#scrollProgress");let ticking=false;
const updateScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{header?.classList.toggle("scrolled",scrollY>80);const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";ticking=false})};
addEventListener("scroll",updateScroll,{passive:true});updateScroll();
const toggle=$("#navToggle"),menu=$("#fullMenu"),menuLinks=$$(".menu-links a",menu||document);
const closeMenu=()=>{toggle?.classList.remove("is-open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open menu");menu?.classList.remove("is-open");menu?.setAttribute("aria-hidden","true");document.body.classList.remove("menu-open")};
const openMenu=()=>{toggle?.classList.add("is-open");toggle?.setAttribute("aria-expanded","true");toggle?.setAttribute("aria-label","Close menu");menu?.classList.add("is-open");menu?.setAttribute("aria-hidden","false");document.body.classList.add("menu-open");if(window.gsap&&!reduce)gsap.fromTo(menuLinks,{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:.55,stagger:.08,ease:"power3.out",overwrite:true});else menuLinks.forEach(a=>{a.style.opacity="1";a.style.transform="none"})};
toggle?.addEventListener("click",()=>menu?.classList.contains("is-open")?closeMenu():openMenu());
menuLinks.forEach(a=>a.addEventListener("click",closeMenu));addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
$$("#[data-year]").forEach(el=>el.textContent=new Date().getFullYear());

const form=$("#enquiryForm"),status=$("#formStatus");
form?.addEventListener("submit",e=>{
 e.preventDefault();let valid=true;
 $$("input,select,textarea",form).forEach(field=>{
  const error=$(".field-error",field.parentElement);field.removeAttribute("aria-invalid");
  if(error)error.textContent="";
  if(!field.checkValidity()){valid=false;field.setAttribute("aria-invalid","true");if(error)error.textContent=field.validationMessage||"Please check this field."}
 });
 if(!valid){status.textContent="Please correct the highlighted fields and try again.";status.className="form-status is-error";const first=$('[aria-invalid="true"]',form);first?.focus();return}
 const data=new FormData(form);
 const name=String(data.get("name")||"").trim();
 const phone=String(data.get("phone")||"").trim();
 const email=String(data.get("email")||"").trim();
 const service=String(data.get("service")||"").trim();
 const message=String(data.get("message")||"").trim();
 const body=[
  "New project enquiry — Rajmudra Enterprises",
  "",
  "Name: "+name,
  "Phone: "+phone,
  "Email: "+email,
  "Service: "+service,
  "",
  "Message:",
  message
 ].join("\n");
 const whatsappUrl="https://wa.me/919930899853?text="+encodeURIComponent(body);
 const emailUrl="mailto:info@rajmudraent.com?subject="+encodeURIComponent("Website enquiry — "+name)+"&body="+encodeURIComponent(body);
 status.replaceChildren();
 const intro=document.createElement("span");
 intro.textContent="Your enquiry is ready. Please send it through both channels:";
 const links=document.createElement("div");
 links.className="delivery-links";
 const whatsapp=document.createElement("a");
 whatsapp.href=whatsappUrl;whatsapp.target="_blank";whatsapp.rel="noopener noreferrer";
 whatsapp.textContent="SEND VIA WHATSAPP ↗";
 const emailLink=document.createElement("a");
 emailLink.href=emailUrl;emailLink.textContent="SEND VIA EMAIL ↗";
 links.append(whatsapp,emailLink);
 status.append(intro,links);
 status.className="form-status is-ready";
});
$$("input,select,textarea",form||document).forEach(field=>field.addEventListener("input",()=>{if(field.checkValidity()){field.removeAttribute("aria-invalid");const error=$(".field-error",field.parentElement);if(error)error.textContent=""}}));

if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 const mm=gsap.matchMedia();
 mm.add("(prefers-reduced-motion: no-preference)",()=>{
  const intro=gsap.timeline({defaults:{ease:"power3.out"}});
  intro.from(".hero-line > span",{yPercent:110,duration:1,stagger:.12,delay:.12});
  intro.to(".hero-button",{autoAlpha:1,y:0,duration:.65},"-=.32");
  gsap.to(".hero-image",{scale:1,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  gsap.to(".manifesto-word",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:".manifesto",start:"top 78%",end:"bottom 38%",scrub:true}});
  gsap.utils.toArray(".service-panel").forEach((panel)=>{
   const img=$(".service-visual img",panel);
   gsap.to(img,{scale:1,scrollTrigger:{trigger:panel,start:"top bottom",end:"bottom top",scrub:true}});
  });
  gsap.from(".about-reasons article",{y:24,autoAlpha:0,duration:.65,stagger:.12,ease:"power3.out",scrollTrigger:{trigger:".about-reasons",start:"top 82%"}});
  gsap.utils.toArray(".figure strong").forEach(el=>{
   const raw=el.getAttribute("data-count");
   if(raw&&Number.isFinite(Number(raw))){const target=Number(raw),obj={value:0};gsap.to(obj,{value:target,duration:2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%",once:true},onUpdate:()=>{el.textContent=Math.round(obj.value).toLocaleString()}})}
   else gsap.from(el,{y:16,autoAlpha:0,duration:.7,scrollTrigger:{trigger:el,start:"top 88%",once:true}});
  });
  gsap.utils.toArray(".process-icon path").forEach(path=>gsap.to(path,{strokeDashoffset:0,duration:1.4,ease:"power2.out",scrollTrigger:{trigger:path,start:"top 88%",once:true}}));
  gsap.utils.toArray(".project-card").forEach(card=>gsap.from(card,{y:28,autoAlpha:0,duration:.7,scrollTrigger:{trigger:card,start:"top 88%",once:true}}));
  return()=>{ScrollTrigger.getAll().forEach(t=>t.kill())};
 });
 mm.add("(max-width: 700px)",()=>{gsap.set(".service-panel",{clearProps:"position,top,minHeight"});});
}
})();