import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

// Melodrama and Switzer: Fontshare, ITF Free Font License (commercial use allowed). Files in app/fonts/.
export const melodrama = localFont({
  src: [
    { path: "./fonts/melodrama-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/melodrama-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-melodrama",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const switzer = localFont({
  src: [
    { path: "./fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/switzer-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/switzer-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});
