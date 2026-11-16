import localFont from "next/font/local";

export const inter = localFont({
  src: [
    { path: "../assets/fonts/Inter-400.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/Inter-500.ttf", weight: "500", style: "normal" },
    { path: "../assets/fonts/Inter-600.ttf", weight: "600", style: "normal" },
    { path: "../assets/fonts/Inter-700.ttf", weight: "700", style: "normal" },
    { path: "../assets/fonts/Inter-800.ttf", weight: "800", style: "normal" },
    { path: "../assets/fonts/Inter-900.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  preload: true,
});
