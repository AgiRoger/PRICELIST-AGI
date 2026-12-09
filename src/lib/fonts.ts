import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";

// Self-hosted at build time, so the browser no longer waits on the Google Fonts
// stylesheet before it can paint text.
export const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans-next",
});

export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif-next",
});
