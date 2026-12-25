/* Live accent palette, section-aware navigation and accessible gallery viewer */
(() => {
 const root=document.documentElement;
 const hues=[0,18,205,145,265,42];
 const labels=["Rajmudra red","Copper","Electric blue","Emerald","Violet","Amber"];
 let active=Number(localStorage.getItem("rajmudra-accent-index")||0)%hues.length;
 const apply=()=>{root.style.setProperty("--live-hue",hues[active]);document.querySelectorAll(".live-palette span").forEach(x=>x.textContent=labels[active]);};
 const button=document.createElement("button");
 button.className="live-palette";button.type="button";button.setAttribute("aria-label","Change live accent colour");
 button.innerHTML='<i aria-hidden="true"></i><span>Rajmudra red</span>';
 button.addEventListener("click",()=>{active=(active+1)%hues.length;localStorage.setItem("rajmudra-accent-index",String(active));apply();});
 document.body.appendChild(button);apply();
 const links=[...document.querySelectorAll('.desktop-nav a[href^="#"],.mobile-nav a[href^="#"]')];
 const sections=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
 if("IntersectionObserver"in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>{if(a.getAttribute("href")==="#"+e.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}}),{rootMargin:"-35% 0px -55% 0px"});
  [...new Set(sections)].forEach(s=>observer.observe(s));
 }
 const box=document.createElement("div");box.className="gallery-lightbox";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Gallery image preview");box.innerHTML='<button type="button" aria-label="Close image preview">×</button><img alt="">';document.body.appendChild(box);
 const preview=box.querySelector("img"),close=()=>{box.classList.remove("open");preview.src="";document.body.style.overflow="";};
 box.querySelector("button").addEventListener("click",close);
 box.addEventListener("click",e=>{if(e.target===box)close();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
 document.querySelectorAll(".gallery-item").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();preview.src=a.href;preview.alt=a.querySelector("img")?.alt||"Rajmudra project image";box.classList.add("open");document.body.style.overflow="hidden";box.querySelector("button").focus();}));
})();
