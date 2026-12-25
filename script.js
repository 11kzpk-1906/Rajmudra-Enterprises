(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = $("#header"), progress = $("#scrollProgress");
  let scheduled = false;
  const onScroll = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      header?.classList.toggle("is-scrolled", scrollY > 28);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
      scheduled = false;
    });
  };
  addEventListener("scroll", onScroll, {passive:true}); onScroll();

  const toggle = $("#menuToggle"), menu = $("#mobileMenu");
  const closeMenu = () => { toggle?.setAttribute("aria-expanded","false"); toggle?.setAttribute("aria-label","Open menu"); menu?.classList.remove("is-open"); };
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu?.classList.toggle("is-open", open);
  });
  $$("#mobileMenu a").forEach(a => a.addEventListener("click", closeMenu));
  addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  const reveal = $$(".manifesto,.section-heading,.service-tile,.service-detail,.approach-steps article,.about-story-copy,.about-emblem,.coverage-content,.contact-information,.brief-form,.home-contact,.statement-content");
  if ("IntersectionObserver" in window && !reduce) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), {threshold:.12, rootMargin:"0px 0px -30px 0px"});
    reveal.forEach(el => { el.classList.add("will-reveal"); observer.observe(el); });
  } else reveal.forEach(el => el.classList.add("is-visible"));

  const form = $("#briefForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      "Hello Rajmudra Enterprises, I'd like to discuss a project.",
      "",
      "Name: " + data.get("name"),
      "Contact: " + data.get("contact"),
      "Service: " + data.get("service"),
      "Project details: " + (data.get("message") || "Not provided")
    ];
    const url = "https://wa.me/919930899853?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  });

  const params = new URLSearchParams(location.search);
  const requested = params.get("service");
  const select = $("#serviceSelect");
  if (requested && select) {
    const match = [...select.options].find(o => o.text.toLowerCase().includes(requested.toLowerCase()));
    if (match) select.value = match.value;
  }
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();
})();