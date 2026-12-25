(() => {
  "use strict";
  const $ = (selector, scope=document) => scope.querySelector(selector);
  const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Editorial intro loader: never hold the page hostage if an image/font is slow.
  const loader = $("#loader");
  document.body.classList.add("is-loading");
  const dismissLoader = () => {
    if (!loader || loader.classList.contains("is-done")) return;
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
  };
  window.addEventListener("load", () => setTimeout(dismissLoader, 420), { once:true });
  setTimeout(dismissLoader, 2200);

  // Header, scroll progress and gentle hero depth.
  const header = $("#header");
  const progress = $("#scrollProgress");
  let ticking = false;
  const updateScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 35);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? y / max * 100 : 0) + "%";
    const hero = $(".hero-image");
    if (hero && !reducedMotion && y < window.innerHeight) hero.style.transform = "translate3d(0," + (y * .12) + "px,0) scale(1.04)";
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; }
  }, { passive:true });
  updateScroll();

  // Accessible mobile navigation.
  const menuToggle = $("#menuToggle"), mobileMenu = $("#mobileMenu");
  const closeMenu = () => {
    menuToggle?.setAttribute("aria-expanded","false");
    menuToggle?.setAttribute("aria-label","Open menu");
    mobileMenu?.classList.remove("is-open");
  };
  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu?.classList.toggle("is-open", open);
  });
  $$("#mobileMenu a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  // Reveal content on entry; gracefully show all content without IntersectionObserver.
  const revealTargets = $$(".section-meta,.manifesto-label,.manifesto-title,.manifesto-bottom,.section-heading,.system-card,.capabilities-intro,.principle,.focus-heading,.wall-item,.about-stamp,.about-copy,.contact-top,.contact h2,.contact-copy,.brief-form");
  revealTargets.forEach(el => el.setAttribute("data-reveal",""));
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }), { threshold:.12, rootMargin:"0px 0px -35px 0px" });
    revealTargets.forEach(el => revealObserver.observe(el));
  } else revealTargets.forEach(el => el.classList.add("is-visible"));

  // Section-aware nav.
  const navLinks = $$("#nav a");
  const navSections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      });
    }), { rootMargin:"-40% 0px -50% 0px" });
    navSections.forEach(section => navObserver.observe(section));
  }

  // Drag-to-scroll service reel + progress + controls.
  const rail = $("#systemRail"), railProgress = $("#railProgress");
  if (rail) {
    let down=false,startX=0,scrollStart=0,moved=false;
    rail.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch") return;
      down=true;moved=false;startX=event.clientX;scrollStart=rail.scrollLeft;
      rail.classList.add("is-dragging");rail.setPointerCapture(event.pointerId);
    });
    rail.addEventListener("pointermove", event => {
      if (!down) return;
      const dx=event.clientX-startX;
      if (Math.abs(dx)>4) moved=true;
      rail.scrollLeft=scrollStart-dx;
    });
    const stopDrag=()=>{down=false;rail.classList.remove("is-dragging");};
    rail.addEventListener("pointerup",stopDrag);rail.addEventListener("pointercancel",stopDrag);
    rail.addEventListener("click",event=>{if(moved){event.preventDefault();event.stopPropagation();}},{capture:true});
    const updateRail=()=> {
      const max=rail.scrollWidth-rail.clientWidth;
      if(railProgress)railProgress.style.width=(max>0?Math.max(8,rail.scrollLeft/max*100):100)+"%";
    };
    rail.addEventListener("scroll",updateRail,{passive:true});
    window.addEventListener("resize",updateRail);updateRail();
    $(".rail-prev")?.addEventListener("click",()=>rail.scrollBy({left:-rail.clientWidth*.72,behavior:reducedMotion?"auto":"smooth"}));
    $(".rail-next")?.addEventListener("click",()=>rail.scrollBy({left:rail.clientWidth*.72,behavior:reducedMotion?"auto":"smooth"}));
  }

  // Expandable principles: keyboard and pointer accessible.
  const principles = $$(".principle");
  const activatePrinciple = item => {
    principles.forEach(other => {
      const active=other===item;
      other.classList.toggle("is-active",active);
      other.setAttribute("aria-expanded",String(active));
    });
  };
  principles.forEach(item => {
    item.addEventListener("click",()=>activatePrinciple(item));
    item.addEventListener("keydown",event=>{
      if(event.key==="Enter"||event.key===" "){event.preventDefault();activatePrinciple(item);}
    });
  });

  // Image wall lightbox.
  const lightbox=$("#lightbox"), lightboxImage=$("img",lightbox), lightboxCaption=$("p",lightbox);
  let lastFocus=null;
  const closeLightbox=()=>{
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden","true");
    document.body.style.overflow="";
    if(lightboxImage)lightboxImage.src="";
    lastFocus?.focus();
  };
  $$(".wall-item").forEach(item=>item.addEventListener("click",()=>{
    if(!lightbox)return;
    lastFocus=item;
    lightboxImage.src=item.dataset.image;
    lightboxImage.alt=$("img",item)?.alt||"";
    lightboxCaption.textContent=item.dataset.caption||"";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
    $(".lightbox-close",lightbox)?.focus();
  }));
  $(".lightbox-close")?.addEventListener("click",closeLightbox);
  lightbox?.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&lightbox?.classList.contains("is-open"))closeLightbox();});

  // Enquiry hand-off to WhatsApp. No form data is stored or sent to a third party here.
  $("#briefForm")?.addEventListener("submit",event=>{
    event.preventDefault();
    const form=event.currentTarget;
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const message=[
      "Hello Rajmudra Enterprises, I'd like to discuss a project.",
      "",
      "Name: "+data.get("name"),
      "Contact: "+data.get("contact"),
      "Service: "+data.get("service"),
      "Project details: "+(data.get("message")||"Not provided")
    ].join("\n");
    window.open("https://wa.me/919930899853?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
  });

  // Tiny custom cursor on fine pointers only.
  const cursor=$("#cursor");
  if(cursor && matchMedia("(hover:hover) and (pointer:fine)").matches && !reducedMotion) {
    window.addEventListener("mousemove",event=>{
      cursor.style.left=event.clientX+"px";cursor.style.top=event.clientY+"px";cursor.classList.add("is-visible");
    },{passive:true});
    $$("a,button,.system-card").forEach(el=>{
      el.addEventListener("mouseenter",()=>cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave",()=>cursor.classList.remove("is-hover"));
    });
  }
  $("#year").textContent=new Date().getFullYear();
})();