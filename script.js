(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader=$(".loader");
if(loader&&!reduce){document.body.classList.add("is-loading");addEventListener("load",()=>setTimeout(()=>{loader.classList.add("is-done");document.body.classList.remove("is-loading");setTimeout(()=>loader.remove(),1200)},1350),{once:true});setTimeout(()=>{loader.classList.add("is-done");document.body.classList.remove("is-loading")},3500)}else loader?.remove();
const header=$("#siteHeader"),line=$("#scrollLine");let busy=false;
const scroll=()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{header?.classList.toggle("scrolled",scrollY>32);const max=document.documentElement.scrollHeight-innerHeight;if(line)line.style.width=(max>0?scrollY/max*100:0)+"%";busy=false})};
addEventListener("scroll",scroll,{passive:true});scroll();
const toggle=$("#navToggle"),nav=$("#mobileNav");
const close=()=>{toggle?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");nav?.classList.remove("open")};
toggle?.addEventListener("click",()=>{const open=!nav?.classList.contains("open");nav?.classList.toggle("open",open);toggle.classList.toggle("open",open);toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
$$("a",nav||document).forEach(a=>a.addEventListener("click",close));addEventListener("keydown",e=>{if(e.key==="Escape")close()});
if(!reduce){const wipe=$(".page-wipe");document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute("download"))return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||!u.pathname.endsWith(".html")||u.pathname===location.pathname)return;e.preventDefault();wipe?.classList.add("active");setTimeout(()=>location.href=u.href,680)})}
const reveal=$$(".intro-grid,.intro-foot,.section-top,.expertise-card,.interlude-copy,.principle-grid,.closing-content,.service-row,.story-grid,.values-heading,.values-grid article,.reach-copy,.simple-cta,.contact-details,.enquiry-form,.payment-heading,.payment-card,.services-intro");
if("IntersectionObserver"in window&&!reduce){const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add("visible");io.unobserve(x.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});reveal.forEach(el=>{el.classList.add("reveal");io.observe(el)})}else reveal.forEach(el=>el.classList.add("visible"));
const form=$("#enquiryForm");form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const msg=["Hello Rajmudra Enterprises, I'd like to discuss a project.","","Name: "+d.get("name"),"Contact: "+d.get("contact"),"Service: "+d.get("service"),"Project details: "+(d.get("message")||"Not provided")].join("\n");window.open("https://wa.me/919930899853?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer")});
const requested=new URLSearchParams(location.search).get("service"),select=$("#serviceSelect");if(requested&&select){const o=[...select.options].find(x=>x.text.toLowerCase().includes(requested.toLowerCase()));if(o)select.value=o.value}
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
})();