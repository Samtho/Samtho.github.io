import type { Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { defaultLocale } from "@/i18n/config";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });

// Solo para cifras y fechas: trae el cero cruzado.
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: "500",
  // Es secundaria: que no compita con la letra del titular.
  preload: false,
});

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

/**
 * Corrige el lang antes de pintar: las dos rutas de idioma comparten este
 * layout, asi que el HTML servido siempre dice "es". Para los rastreadores lo
 * resuelve el hreflang de alternates.languages.
 */
const langScript = `if (location.pathname.indexOf("/en") === 0) document.documentElement.lang = "en";`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      suppressHydrationWarning
      className={`${onest.variable} ${jetbrains.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        {children}
      </body>
    </html>
  );
}
