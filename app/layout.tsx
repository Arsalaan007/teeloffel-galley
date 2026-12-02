import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.teeloffelgalley.com"),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description:
    "Chef Jasirah Dalvi's Teeloffel Galley — restaurant consultation, private dining and catering in Mumbai.",
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: "Restaurant consultation, private dining and catering by Chef Jasirah Dalvi.",
    images: ["/images/chef-hazelnut.jpg"],
    type: "website",
  },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = { themeColor: "#000000" };

// Runs before first paint: skip the preloader on repeat visits in a session,
// or when the visitor prefers reduced motion. Prevents any flash.
const boot = `try{var d=document.documentElement;if(sessionStorage.getItem('tg-loaded')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('ready')}}catch(e){document.documentElement.classList.add('ready')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="preload" as="image" href="/logo-mark.png" />
        <link rel="preload" as="image" href="/logo-word.png" />
        <noscript>
          <style>{`.preloader{display:none!important}.reveal{opacity:1!important;transform:none!important}.hero .line>span{transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Preloader />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
