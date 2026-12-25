import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/pixelify-sans";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/silkscreen/400.css";
import "@fontsource/silkscreen/700.css";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { FxLayer } from "@/components/fx";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: `${SITE.name}: ${SITE.tagline}`,
  description: "An open-source 180-day engineering course played like a game: daily missions, exact LeetCode problems, AI briefings, streaks, relics, fantasy titles, a low-poly operator you build yourself, and a squad.",
};
export const viewport: Viewport = { themeColor: "#070b08" };

// Night shift is the default. Daylight (the retro desktop) is one click away.
const themeScript = `try{var t=localStorage.getItem('forge180:theme');if(t!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <StoreProvider>
          {children}
          <FxLayer />
        </StoreProvider>
      </body>
    </html>
  );
}
