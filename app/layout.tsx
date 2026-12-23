import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono, Yatra_One } from "next/font/google";
import Battlefield from "./components/Battlefield";
import Chakra from "./components/Chakra";
import Football from "./components/Football";
import TopBar from "./components/TopBar";
import { THEME_KEY, themes } from "@/data/themes";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });
// Latin and Devanagari cut with the same pen, for the name and the Sanskrit.
const yatra = Yatra_One({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-yatra" });

export const metadata: Metadata = {
  title: { default: "Saurabh Raghuvanshi", template: "%s | Saurabh Raghuvanshi" },
  description:
    "Software engineer and open source maintainer at Meshery. Work, projects, open source and contact for Saurabh Raghuvanshi.",
  icons: { icon: "/fevicon.jpg", shortcut: "/fevicon.jpg", apple: "/fevicon.jpg" },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: themes[0].bg,
};

// Applies the saved theme before first paint. Peacock is the default regardless of system setting.
const themeInit = `try{var t=localStorage.getItem("${THEME_KEY}");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${yatra.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <Chakra />
        <Football />
        <TopBar />
        {children}
        <Battlefield />
      </body>
    </html>
  );
}
