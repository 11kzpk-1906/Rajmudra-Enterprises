import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rajmudraent.com"),
  title: "Rajmudra Enterprises — Technology, Thoughtfully Connected",
  description: "IT infrastructure, networking, CCTV, access control and fire safety for businesses across Mumbai, Thane and Mira Road.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.rajmudraent.com/",
    title: "Rajmudra Enterprises — Technology, Thoughtfully Connected",
    description: "Connected workplaces. Secure businesses. Practical technology infrastructure.",
    images: ["/og-image.jpg"],
  },
  icons: { icon: "/favicon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#171715",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://cdn.jsdelivr.net/gh/Rokhbin/banna@1/banna.js"
          strategy="beforeInteractive"
          data-speed="1.15"
          data-agents="5"
          data-max-wait="4"
          data-once="session"
          data-colors="#c84336,#e5b6a4,#a9b7a9,#d7d2c8,#8d9b92"
          data-credit="true"
        />
      </body>
    </html>
  );
}
