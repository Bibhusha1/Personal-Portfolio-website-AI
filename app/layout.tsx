import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { BackToTop } from "@/components/ui/back-to-top";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"]
});

const siteUrl = "https://bibhusha.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Digital Bibhusha | AI Marketing Expert & Consultant",
    template: "%s | Digital Bibhusha"
  },
  description:
    "Premium AI-powered digital marketing consulting by Bibhusha Bajracharya in Patan, Lalitpur, Nepal.",
  keywords: [
    "AI marketing consultant Nepal",
    "Digital Bibhusha",
    "SEO Nepal",
    "marketing automation",
    "AI digital marketing"
  ],
  authors: [{ name: "Bibhusha Bajracharya" }],
  creator: "Digital Bibhusha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Digital Bibhusha",
    title: "Digital Bibhusha | AI Marketing Expert & Consultant",
    description:
      "Helping businesses grow with AI-powered digital marketing, automation, SEO, and measurable campaigns."
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Bibhusha | AI Marketing Expert & Consultant",
    description: "AI-first digital marketing consulting for visibility, leads, and growth."
  },
  alternates: {
    canonical: siteUrl
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Digital Bibhusha",
    founder: "Bibhusha Bajracharya",
    email: "info@bibhusha.com.np",
    telephone: "9840255659",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Patan, Lalitpur",
      addressCountry: "NP"
    },
    areaServed: "Nepal",
    serviceType: "AI Digital Marketing Consulting",
    url: siteUrl
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
        <Script
          id="schema-digital-bibhusha"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
