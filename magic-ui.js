/* Rajmudra Theme Studio + active navigation + accessible gallery viewer */
(() => {
  "use strict";
  const root = document.documentElement;
  const safeGet = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const palettes = [
    { id: "crimson", label: "Crimson", color: "#cf233d" },
    { id: "gold", label: "Champagne", color: "#c69a3a" },
    { id: "blue", label: "Electric", color: "#3478db" },
    { id: "violet", label: "Violet", color: "#8955d8" },
    { id: "emerald", label: "Emerald", color: "#229b70" }
  ];
  let mode = safeGet("rajmudra-theme-mode") || safeGet("rajmudra-theme") || "system";
  if (!["dark", "light", "system"].includes(mode)) mode = "system";
  let accent = safeGet("rajmudra-accent") || "crimson";
  if (!palettes.some(p => p.id === accent)) accent = "crimson";

  const systemPreference = window.matchMedia("(prefers-color-scheme: light)");
  const applyTheme = (persist = true) => {
    const resolved = mode === "system" ? (systemPreference.matches ? "light" : "dark") : mode;
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved;
    root.dataset.themeMode = mode;
    if (persist) {
      safeSet("rajmudra-theme-mode", mode);
      if (mode === "dark" || mode === "light") safeSet("rajmudra-theme", mode);
      else safeSet("rajmudra-theme", "");
    }
    document.querySelectorAll(".theme-studio-mode").forEach(btn =>
      btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode)));
    document.querySelectorAll(".theme-toggle").forEach(btn => {
      const next = resolved === "light" ? "dark" : "light";
      btn.setAttribute("aria-label", "Switch to " + next + " mode");
      btn.setAttribute("aria-pressed", String(resolved === "light"));
      const label = btn.querySelector("[data-theme-label]");
      if (label) label.textContent = next === "light" ? "Light mode" : "Dark mode";
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = resolved === "light" ? "#f5f4f2" : "#070708";
  };
  const applyAccent = (persist = true) => {
    root.dataset.accent = accent;
    const selected = palettes.find(p => p.id === accent);
    root.style.setProperty("--live-hue", ({crimson:350,gold:42,blue:211,violet:270,emerald:153})[accent]);
    if (persist) safeSet("rajmudra-accent", accent);
    document.querySelectorAll(".theme-studio-color").forEach(btn =>
      btn.setAttribute("aria-pressed", String(btn.dataset.accent === accent)));
    const label = document.querySelector("[data-current-accent]");
    if (label && selected) label.textContent = selected.label;
    const dot = document.querySelector(".theme-studio-dot");
    if (dot && selected) dot.style.background = selected.color;
  };

  // The header's compact toggle remains available; the studio adds System + accent presets.
  document.querySelectorAll(".theme-toggle").forEach(btn => btn.addEventListener("click", event => {
    event.stopImmediatePropagation();
    mode = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme();
  }, true));
  systemPreference.addEventListener?.("change", () => { if (mode === "system") applyTheme(false); });

  const studio = document.createElement("aside");
  studio.className = "theme-studio";
  studio.innerHTML = `
    <button class="theme-studio-trigger" type="button" aria-expanded="false" aria-controls="themeStudioPanel">
      <i class="theme-studio-dot" aria-hidden="true"></i><span>Customize theme</span>
    </button>
    <section class="theme-studio-panel" id="themeStudioPanel" aria-label="Theme settings">
      <div class="theme-studio-heading"><strong>Appearance studio</strong><button class="theme-studio-close" type="button" aria-label="Close theme settings">×</button></div>
      <span class="theme-studio-label">Display mode</span>
      <div class="theme-studio-modes">
        <button class="theme-studio-mode" type="button" data-mode="dark">Dark</button>
        <button class="theme-studio-mode" type="button" data-mode="light">Light</button>
        <button class="theme-studio-mode" type="button" data-mode="system">System</button>
      </div>
      <span class="theme-studio-label">Brand accent · <span data-current-accent>Crimson</span></span>
      <div class="theme-studio-colors">
        ${palettes.map(p => `<button class="theme-studio-color" type="button" data-accent="${p.id}" aria-label="${p.label} accent" title="${p.label}"><i class="theme-studio-swatch" style="--swatch:${p.color}"></i><span>${p.label}</span></button>`).join("")}
      </div>
    </section>`;
  document.body.appendChild(studio);
  const trigger = studio.querySelector(".theme-studio-trigger");
  const close = () => { studio.classList.remove("open"); trigger.setAttribute("aria-expanded", "false"); };
  trigger.addEventListener("click", () => {
    const open = studio.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
  });
  studio.querySelector(".theme-studio-close").addEventListener("click", close);
  studio.querySelectorAll("[data-mode]").forEach(btn => btn.addEventListener("click", () => {
    mode = btn.dataset.mode; applyTheme();
  }));
  studio.querySelectorAll("[data-accent]").forEach(btn => btn.addEventListener("click", () => {
    accent = btn.dataset.accent; applyAccent();
  }));
  document.addEventListener("click", e => { if (!studio.contains(e.target)) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // Section-aware navigation, including mobile navigation.
  const links = [...document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]')];
  const sections = [...new Set(links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean))];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => {
        if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }), { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }

  // Lightweight image viewer for the project gallery.
  const box = document.createElement("div");
  box.className = "gallery-lightbox";
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Gallery image preview");
  box.innerHTML = '<button type="button" aria-label="Close image preview">×</button><img alt="">';
  document.body.appendChild(box);
  const preview = box.querySelector("img");
  const closeViewer = () => { box.classList.remove("open"); preview.removeAttribute("src"); document.body.style.overflow = ""; };
  box.querySelector("button").addEventListener("click", closeViewer);
  box.addEventListener("click", e => { if (e.target === box) closeViewer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeViewer(); });
  document.querySelectorAll(".gallery-item").forEach(link => link.addEventListener("click", e => {
    e.preventDefault(); preview.src = link.href;
    preview.alt = link.querySelector("img")?.alt || "Rajmudra project image";
    box.classList.add("open"); document.body.style.overflow = "hidden"; box.querySelector("button").focus();
  }));

  applyTheme(false); applyAccent(false);
})();