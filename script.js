(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const intro = $("#intro");
  if (intro && !reduce) {
    if (sessionStorage.getItem("rajmudra-intro-seen")) intro.classList.add("hide");
    else {
      sessionStorage.setItem("rajmudra-intro-seen","1");
      window.setTimeout(() => intro.classList.add("hide"), 1550);
      window.setTimeout(() => intro.remove(), 2450);
    }
  } else intro?.remove();

  const header = $("#siteHeader"), progress = $("#scrollLine");
  let queued = false;
  const updateScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      header?.classList.toggle("scrolled", window.scrollY > 35);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
      queued = false;
    });
  };
  addEventListener("scroll", updateScroll, {passive:true});
  updateScroll();

  const menuButton = $("#menuButton"), mobileNav = $("#mobileNav");
  const closeMenu = () => {
    mobileNav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded","false");
    menuButton?.setAttribute("aria-label","Open navigation");
  };
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    mobileNav?.classList.toggle("open", open);
  });
  $$("#mobileNav a").forEach(link => link.addEventListener("click", closeMenu));
  addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  const targets = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), {threshold:.12,rootMargin:"0px 0px -35px 0px"});
    targets.forEach(target => observer.observe(target));
  } else targets.forEach(target => target.classList.add("visible"));

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Subtle hero parallax, disabled on touch and reduced-motion devices.
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    const hero = $(".hero-photo");
    addEventListener("scroll", () => {
      if (!hero) return;
      const offset = Math.min(window.scrollY * .12, 90);
      hero.style.transform = "scale(1.07) translateY(" + offset + "px)";
    }, {passive:true});
  }
})();