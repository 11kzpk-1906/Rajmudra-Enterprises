# Rajmudra Enterprises

Cinematic, responsive website for Rajmudra Enterprises — IT hardware, networking, CCTV surveillance, access control, fire safety systems and technical support for businesses across Mumbai, Thane and Mira Road.

## Stack
- Next.js + React + TypeScript
- GSAP + ScrollTrigger for entrance choreography and scroll-linked motion
- Three.js + a custom GLSL shader for a lightweight, low-power hero signal field
- Banna for cursor-built page reveals (MIT-licensed; attribution retained)
- CSS for layout, responsive behavior, glass treatment and reduced-motion fallbacks
- Static export for GitHub Pages hosting

## Local development
```bash
npm install
npm run dev
```

Build the static website with `npm run build`; the deployable site is written to `out/`.

## Banna page construction
The site loads [Banna](https://github.com/Rokhbin/banna), an MIT-licensed cursor-driven page construction script, from jsDelivr. The integration uses a short session-scoped reveal, a restrained Rajmudra palette, and the upstream attribution link in Banna's status bar. Banna automatically respects reduced-motion preferences, supports Escape and a skip button, and leaves the underlying page content intact. Add `?nobanna` to the URL to disable it for a visit.

## Business information retained
- 6+ years of experience
- 100+ projects
- 225+ clients
- 24 hrs response commitment
- Phone: +91 99308 99853
- Email: info@rajmudraent.com
- Location: Mira Road, Maharashtra, India
- Service area: Mumbai, Thane and Mira Road

## Enquiry flow
The enquiry form validates details in the browser and prepares a message for the visitor to send through WhatsApp or email. It does not transmit data to a server.

## Media
The existing logo, favicon, hero poster, service images and Open Graph image are copied into Next.js `public/` during the Pages build. The hero video path `public/media/rajmudra-showreel.mp4` remains optional; when absent, the generated WebGL field and poster image provide the visual fallback.

## Deployment
The GitHub Actions workflow builds Next.js as a static export and deploys the `out/` directory to GitHub Pages. The custom domain is retained through `public/CNAME`. Keep the repository Pages source set to GitHub Actions.
