import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL after you deploy, so share links point to your domain.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://subashm-r.vercel.app";

const DESCRIPTION =
  "Portfolio of Subash M R, a Full Stack Intern at YS Innovation in Coimbatore. Frontend developer working with React, TypeScript, WordPress, WooCommerce and Shopify.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Subash M R | Frontend Engineer & Designer",
  description: DESCRIPTION,
  icons: {
    icon: "/logo.webp",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Subash M R | Frontend Engineer & Designer",
    description: DESCRIPTION,
    siteName: "Subash M R",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subash M R | Frontend Engineer & Designer",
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
            __html: `(function(){try{if(localStorage.getItem("portfolio-theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
