(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const header=$("#siteHeader"),line=$("#scrollLine");let busy=false;
const scroll=()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{header?.classList.toggle("scrolled",scrollY>32);const max=document.documentElement.scrollHeight-innerHeight;if(line)line.style.width=(max>0?scrollY/max*100:0)+"%";busy=false})};
addEventListener("scroll",scroll,{passive:true});scroll();
const toggle=$("#navToggle"),nav=$("#mobileNav");
const close=()=>{toggle?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");nav?.classList.remove("open")};
toggle?.addEventListener("click",()=>{const open=!nav?.classList.contains("open");nav?.classList.toggle("open",open);toggle.classList.toggle("open",open);toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
$$("a",nav||document).forEach(a=>a.addEventListener("click",close));addEventListener("keydown",e=>{if(e.key==="Escape")close()});
const form=$("#enquiryForm");form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const msg=["Hello Rajmudra Enterprises, I'd like to discuss a project.","","Name: "+d.get("name"),"Phone: "+d.get("phone"),"Email: "+d.get("email"),"Service: "+d.get("service"),"Project details: "+(d.get("message")||"Not provided")].join("\n");window.open("https://wa.me/919930899853?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer")});
const requested=new URLSearchParams(location.search).get("service"),select=$("#serviceSelect");if(requested&&select){const o=[...select.options].find(x=>x.text.toLowerCase().includes(requested.toLowerCase()));if(o)select.value=o.value}
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
})();