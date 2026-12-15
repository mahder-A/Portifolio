import type { Metadata, Viewport } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/content/site";
import Effects from "@/components/Effects";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader", display: "swap" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

const P = SITE.person;
export const metadata: Metadata = {
  title: `${P.name} — ${P.role}`,
  description: `${P.name} manages technical delivery and builds business systems: Microsoft 365, Airtable, CRM and AI-assisted workflow automation.`,
  openGraph: {
    title: `${P.name} — Technical Project Manager`,
    description: "Project management and business-systems implementation: case studies in delivery, automation and AI-assisted workflows.",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%2318191B'/%3E%3Ctext x='16' y='21' font-family='Georgia' font-size='13' fill='%23F5F2EC' text-anchor='middle'%3EMS%3C/text%3E%3C/svg%3E",
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F4EDE3" };

/* Runs before the page paints: saved theme, JS flag, and page scaling
   (designed for a 1440 × 860 window, grows on big monitors, shrinks a little on small laptops). */
const boot = `
try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}
document.documentElement.classList.remove("no-js");
(function(){var d=document.documentElement;function fit(){var w=innerWidth,h=innerHeight,z=1;
if(w>=900&&window.CSS&&CSS.supports("zoom","1"))z=Math.max(0.82,Math.min(1.45,Math.min(w/1440,h/860)));
d.style.setProperty("--z",z.toFixed(3));d.style.zoom=z===1?"":z.toFixed(3);}fit();addEventListener("resize",fit);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`no-js ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <Effects />
      </body>
    </html>
  );
}
