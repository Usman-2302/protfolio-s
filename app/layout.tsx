import type { Metadata } from "next";
import { melodrama, switzer, jetbrains } from "./fonts";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { site } from "@/content/site";
import "./globals.css";

const description = "Samra Arshad is a freelance digital marketer: Meta ads, reels and content that bring businesses real inquiries, worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: Meta ads, reels and content`, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  icons: { icon: "/brand/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en",
    siteName: site.name,
    title: `${site.name}: Meta ads, reels and content`,
    description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: Meta ads, reels and content` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${melodrama.variable} ${switzer.variable} ${jetbrains.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
