import type { Metadata, Viewport } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tarz — Furniture, in architectural form.",
    template: "%s — Tarz",
  },
  description:
    "Tarz is a furniture studio building pieces with the precision of architecture and the warmth of craft. Browse the collection with prices in PKR and the interactive 3D catalogue.",
  keywords: [
    "Tarz",
    "furniture Lahore",
    "furniture catalogue",
    "luxury furniture Pakistan",
    "walnut furniture",
    "3D catalogue",
  ],
  openGraph: {
    title: "Tarz — Furniture, in architectural form.",
    description:
      "Furniture listing + interactive 3D catalogue. Prices in PKR, built in Lahore.",
    images: ["/images/site/cover-hero.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#14110d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="bg-ink font-body text-bone antialiased">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="tarz-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
