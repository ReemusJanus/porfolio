import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile, siteUrl } from "./data";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const title = "Reemus Janus J | DevOps & Cloud Engineer (AWS · Kubernetes · Terraform)";
const description =
  "DevOps & Cloud Engineer with 4.5+ years running production AWS, Amazon EKS, Terraform and CI/CD for multi-tenant SaaS. Open to relocation to the EU, GCC, Singapore and Malaysia. Available from 2 January 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "DevOps Engineer", "Cloud Engineer", "Site Reliability", "AWS", "Amazon EKS", "Kubernetes",
    "Terraform", "CI/CD", "DevSecOps", "Platform Engineer", "relocation", "EU Blue Card",
    "UAE", "Dubai", "Saudi Arabia", "Singapore", "Malaysia",
  ],
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    title,
    description,
    siteName: profile.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B1324",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedinUrl],
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Sodisys" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Anna University" },
    { "@type": "CollegeOrUniversity", name: "Manonmaniam Sundaranar University" },
  ],
  knowsAbout: ["AWS", "Amazon EKS", "Kubernetes", "Terraform", "CI/CD", "DevSecOps", "Prometheus", "Grafana", "Linux"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="bg-onyx font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
