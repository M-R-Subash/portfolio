import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { clientConfig } from "@/lib/config";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const DESCRIPTION = `Portfolio of Subash M R, ${
  clientConfig.isWorking ? "currently" : "previously"
} a ${clientConfig.currentRole} at ${
  clientConfig.currentCompany
}. Full Stack & Next.js developer working with Next.js, React, TypeScript, Prisma, SQL, WordPress, WooCommerce and Shopify.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Subash M R | Full Stack & Next.js Developer",
  description: DESCRIPTION,
  icons: {
    icon: "/logo.webp",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Subash M R | Full Stack & Next.js Developer",
    description: DESCRIPTION,
    siteName: "Subash M R",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subash M R | Full Stack & Next.js Developer",
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        {/* Set the saved theme before paint to avoid a light/dark flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("portfolio-theme")==="dark"){document.documentElement.classList.add("dark");}var t=localStorage.getItem("portfolio-preloader-loaded-at");if(t&&Date.now()-parseInt(t,10)<864e5){document.documentElement.classList.add("no-preloader");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#141517] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white dark:focus:bg-[#f2f2ef] dark:focus:text-[#111215]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Subash M R",
              jobTitle: "Full Stack & Next.js Developer",
              url: SITE_URL,
              email: `mailto:${clientConfig.email}`,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Coimbatore",
                addressCountry: "IN",
              },
              sameAs: [
                "https://github.com/M-R-Subash",
                "https://www.linkedin.com/in/subash-m-r/",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
