(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const header=$("#header"),progress=$("#progress"),toggle=$("#menuToggle"),nav=$("#nav");
const closeMenu=()=>{toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");nav?.classList.remove("open")};
toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");nav?.classList.toggle("open",open)});
$$("a",nav||document).forEach(a=>a.addEventListener("click",closeMenu));
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
let ticking=false;const onScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{header?.classList.toggle("scrolled",scrollY>45);const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";ticking=false})};
addEventListener("scroll",onScroll,{passive:true});onScroll();
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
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