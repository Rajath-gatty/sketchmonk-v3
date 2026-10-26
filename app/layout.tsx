import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { JsonLd } from "./components/page-sections";
import { SiteFooter, SiteNav } from "./components/site-chrome";
import { ThemeProvider } from "./components/theme-provider";
import { company, shareImage, siteUrl } from "./content/site";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sketchmonk | Mission-Critical Product Engineering & AI Automation",
  description:
    "Sketchmonk builds serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, fintech, healthcare, manufacturing, and retail.",
  icons: {
    apple: company.logo,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sketchmonk | Mission-Critical Product Engineering & AI Automation",
    description:
      "Serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, and enterprise systems.",
    url: siteUrl,
    siteName: "Sketchmonk",
    images: [shareImage],
    type: "website",
  },
  twitter: {
    card: "summary",
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <head>
        {/* eslint-disable-next-line @next/next/next-script-for-ga */}
        <script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K3V8XDLC');`,
          }}
        />
        {/* Google tag (gtag.js) */}
        {/* eslint-disable-next-line @next/next/next-script-for-ga */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18536849900" />
        <script
          id="google-gtag"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'AW-18536849900');
            `,
          }}
        />
        <meta name="theme-color" content="#e4dbff" />
        <link rel="alternate" type="text/plain" href="/llms.txt" />
        <link rel="alternate" type="text/markdown" href="/static-content.md" />
        <link rel="alternate" type="text/markdown" href="/ai-services.md" />
        <link rel="alternate" type="text/markdown" href="/ai-portfolio.md" />
        <link rel="alternate" type="text/markdown" href="/ai-faq.md" />
      </head>
      <body className="flex min-h-full flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K3V8XDLC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <ThemeProvider>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${siteUrl}/#organization`,
              name: company.name,
              legalName: company.legalName,
              url: siteUrl,
              logo: `${siteUrl}${company.logo}`,
              foundingDate: company.founded,
              email: company.email,
              telephone: company.phone,
              address: company.address,
              description: company.description,
            }}
          />
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              name: company.name,
              url: siteUrl,
              publisher: {
                "@id": `${siteUrl}/#organization`,
              },
            }}
          />
          <SiteNav />
          {children}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
