import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import { ThemeScript } from "@/components/ThemeScript";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PixelMart: Creativity, made accessible",
    template: "%s | PixelMart",
  },
  description:
    "Discover UI kits, fonts, icons, templates, 3D and audio made by independent creators.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // ThemeScript sets the theme class before React hydrates.
    <html
      lang="en"
      className={`${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
