import type { Metadata, Viewport } from "next";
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
      <body>{children}</body>
    </html>
  );
}
