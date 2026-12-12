import { Red_Hat_Display, DM_Sans } from "next/font/google";
export const displayFont = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  variable: "--cr-font-display",
  display: "swap",
  fallback: ["Arial Black", "system-ui", "sans-serif"],
});

export const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--cr-font-body",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "Arial", "sans-serif"],
});
