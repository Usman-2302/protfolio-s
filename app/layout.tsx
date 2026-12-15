import type { Metadata } from "next";
import { melodrama, switzer, jetbrains } from "./fonts";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${site.name}: ${site.line}`, template: `%s · ${site.name}` },
  description: "Meta ads, reels and content that bring businesses real inquiries. Work by Samra Arshad.",
  icons: { icon: "/brand/favicon.svg" },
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
