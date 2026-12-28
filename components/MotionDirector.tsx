"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function MotionDirector() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | undefined;
    let ticker: ((time: number) => void) | undefined;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.15,
        anchors: true,
      });
      lenis.on("scroll", () => ScrollTrigger.update());
      ticker = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.from(".hero-copy > *", {
          y: 42, opacity: 0, duration: 1.05, stagger: 0.13,
          ease: "power3.out", delay: 0.2,
        });
        gsap.to(".hero-visual", {
          scale: 1.08, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        });
        gsap.utils.toArray<HTMLElement>(
          ".section-top, .intro-layout > div, .principle-grid article, .section-heading, .service-card, .statement-copy, .approach-layout > *, .numbers-grid article, .about-copy, .contact-copy, .enquiry-form",
        ).forEach((el) => {
          gsap.from(el, {
            y: 38, opacity: 0, duration: 0.85, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.to(".statement-monogram", {
          yPercent: -12, rotate: 8, ease: "none",
          scrollTrigger: { trigger: ".statement-section", start: "top bottom", end: "bottom top", scrub: 1 },
        });
      }

      const progress = document.querySelector<HTMLElement>(".reading-progress");
      if (progress && !reduced) {
        gsap.to(progress, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.2 },
        });
      }
      gsap.to(".site-header", {
        backgroundColor: "rgba(20,20,18,.94)",
        scrollTrigger: { trigger: "body", start: "80px top", end: "81px top", toggleActions: "play none reverse none" },
      });
    });

    return () => {
      ctx.revert();
      if (ticker) gsap.ticker.remove(ticker);
      lenis?.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
